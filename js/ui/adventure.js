// Tab „Abenteuer“ (Abschnitt 9): Figur, Kampf, Feldkarte, Truhen, Klassen, Wachfeuer, Beutel.
// Der Spielstand wird aus dem Verlauf berechnet (js/game/engine.js); gespeichert werden nur Entscheidungen.

import { h, svg } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { simulate, levelFromXp } from '../game/engine.js';
import { CLASSES, CLASS_ORDER, GROUP_LABEL, CHESTS, RARITY, GEAR, MATERIAL_NAMES, CONSUMABLES, PEASANT_TALENTS, REGIONS } from '../game/world.js';
import { isoWeek, fmtDate } from '../logic/misc.js';
import { onSessionSaved } from '../session.js';
import { ask, toast } from './dialog.js';

let ART = null;
let artLoading = false;
function loadArt() {
  if (ART || artLoading) return;
  artLoading = true;
  import('../art.js').then((m) => { ART = m.ART; render(); }).catch(() => { artLoading = false; });
}

/** Pixel-Grafik als SVG (ganzzahlig skaliert). */
export function pix(entry, scale = 3, label = '') {
  if (!entry) return h('span', { class: 'pix-empty', 'aria-hidden': 'true' });
  return svg('svg', { viewBox: `0 0 ${entry.w} ${entry.h}`, width: entry.w * scale, height: entry.h * scale, 'shape-rendering': 'crispEdges', role: 'img', 'aria-label': label || entry.name || '', class: 'pix' },
    entry.p.map(([fill, d]) => svg('path', { d, fill })));
}

export function gameState(now = new Date(), sessions = S.sessions) {
  return simulate({ sessions, plan: S.plan, meta: S.meta, ladders: S.ladders, game: S.game ?? {}, now });
}

function setGame(patch) {
  S.game = { ...(S.game ?? {}), ...patch };
  save('game');
  render();
}

/** Beim Start: Kampf ab heute (Erfahrung zählt rückwirkend), Bericht nach jeder Einheit. */
export function installGame() {
  if (S.plan?.game && !S.game?.startedAt) {
    S.game = { ...(S.game ?? {}), startedAt: new Date().toISOString() };
    save('game');
  }
  ui.summaryExtra = (session) => (S.plan?.game ? battleReport(session) : null);
  onSessionSaved(() => {
    if (S.plan?.game && !S.game?.startedAt) { S.game = { ...(S.game ?? {}), startedAt: new Date().toISOString() }; save('game'); }
  });
}

function bar(value, max, cls, label) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;
  const fill = h('span', { class: ['gbar-fill', cls] });
  queueMicrotask(() => { fill.style.width = `${pct}%`; });
  return h('div', { class: 'gbar', role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': String(Math.round(max)), 'aria-valuenow': String(Math.round(value)), 'aria-label': label }, fill);
}

function figureKey(g) {
  if (g.named) return `titel:${g.named}:${g.classes[g.named].titleIdx}`;
  if (g.stand === 0) return g.level >= 2 || prologueDone() ? 'stand:bauer-gabel' : 'stand:bauer';
  return `stand:${g.standId}`;
}

function prologueDone() {
  return Object.values(S.placement ?? {}).filter((p) => p?.done).length >= 6;
}

// ---------- Bericht nach der Einheit ----------
function battleReport(session) {
  const now = new Date(Date.parse(session.endedAt) + 1000);
  const before = gameState(now, S.sessions.filter((s) => s.id !== session.id));
  const after = gameState(now);
  const xp = Math.round(after.xp - before.xp);
  const hits = after.events.filter((e) => e.at === session.endedAt);
  const dmg = hits.filter((e) => e.type === 'hit' || e.type === 'arrow').reduce((m, e) => m + e.damage, 0);
  const wins = hits.filter((e) => e.type === 'win');
  const classGain = CLASS_ORDER.map((c) => [c, Math.round(after.classes[c].xp - before.classes[c].xp)]).filter(([, v]) => v > 0);
  return h('section', { class: 'card adv-report' },
    h('span', { class: 'eyebrow soft' }, 'Abenteuer'),
    dmg ? h('p', null, `${dmg} Schaden${wins.length ? ` · ${wins.map((w) => `${w.monster} besiegt`).join(', ')}` : before.monster ? ` gegen ${before.monster.name}` : ''}.`) : null,
    h('p', { class: 'small' }, `+${xp} XP${after.level > before.level ? ` · Level ${after.level}!` : ''} · ${classGain.map(([c, v]) => `${CLASSES[c].name} +${v}`).join(' · ')}`),
    after.unopened.length > before.unopened.length ? h('p', { class: 'small' }, `Neue Truhe im Abenteuer.`) : null,
    after.hp > before.hp ? h('p', { class: 'muted small' }, `Lebenspunkte geheilt: ${after.hp} von ${after.hpMax}.`) : null);
}

// ---------- Truhe öffnen ----------
function openChest(c) {
  const root = document.getElementById('dialog');
  const close = () => { root.hidden = true; root.replaceChildren(); setGame({ opened: [...(S.game?.opened ?? []), c.id] }); };
  const chest = h('div', { class: 'chest-anim' }, pix(ART?.items[CHESTS[c.type].icon], 5, CHESTS[c.type].name));
  const reveal = h('div', { class: 'chest-loot', hidden: true },
    h('div', { class: 'loot-ray', 'aria-hidden': 'true' }),
    h('p', { class: 'loot-line' }, pix(ART?.items.gold, 2, 'Gold'), `${c.gold} Gold`),
    c.items.map((it) => it.kind === 'gear'
      ? h('p', { class: ['loot-line', `rar-${it.rarity}`] }, `${GEAR[it.slot].name} (${RARITY.find((r) => r.id === it.rarity).name}): + ${it.pct} % ${it.slot === 'amulett' ? 'XP' : 'Rüstung'}`)
      : h('p', { class: 'loot-line' }, pix(ART?.items[it.kind], 2, CONSUMABLES[it.kind]), CONSUMABLES[it.kind])));
  const btn = h('button', { class: 'btn btn-primary', type: 'button' }, 'Öffnen');
  btn.addEventListener('click', () => {
    if (reveal.hidden) {
      chest.classList.add('open');
      setTimeout(() => { reveal.hidden = false; btn.textContent = 'Einpacken'; }, window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : 700);
    } else close();
  });
  root.replaceChildren(h('div', { class: 'dialog-backdrop' }),
    h('div', { class: 'dialog-box sheet chest-box', role: 'dialog', 'aria-modal': 'true', 'aria-label': CHESTS[c.type].name },
      h('h2', null, CHESTS[c.type].name), h('p', { class: 'muted small' }, c.why ? `Für: ${c.why}` : ''), chest, reveal,
      h('div', { class: 'dialog-actions' }, btn)));
  root.hidden = false;
}

// ---------- Teile der Seite ----------
function heroCard(g) {
  const fig = ART?.figures[figureKey(g)];
  return h('section', { class: 'card adv-hero' },
    h('div', { class: 'hero-fig' }, pix(fig, 3, g.name)),
    h('div', { class: 'hero-info' },
      h('span', { class: 'eyebrow' }, `${g.standName}${g.specials.length ? ` · ${g.specials.map((x) => x.name).join(', ')}` : ''}`),
      h('h2', { class: 'hero-name' }, g.name),
      h('span', { class: 'small' }, `Level ${g.level}`),
      bar(g.into, g.need, 'gb-xp', 'Erfahrung'),
      h('span', { class: 'muted small' }, `${Math.round(g.into)} / ${g.need} XP`),
      h('span', { class: 'small' }, `Lebenspunkte ${g.hp} / ${g.hpMax}`),
      bar(g.hp, g.hpMax, 'gb-hp', 'Lebenspunkte'),
      h('span', { class: 'muted small' }, `Rüstung ${String(g.armor).replace('.', ',')} · Gold ${g.gold}${g.mana ? ` · Mana ${g.mana}` : ''}`)));
}

function fireCard(g) {
  const w = g.thisWeek;
  return h('section', { class: 'card adv-fire' },
    h('div', { class: 'inline between' },
      h('h2', { class: 'card-title' }, 'Wachfeuer'),
      h('span', { class: 'fire-badge' }, g.streak ? `${g.streak} ${g.streak === 1 ? 'Woche' : 'Wochen'} · + ${Math.round(g.wachBonus * 100)} % XP` : 'aus')),
    h('p', { class: 'small' }, w.planned ? `Diese Woche ${w.done} von ${w.need} Trainings für das Feuer (geplant ${w.planned}).` : 'Keine Trainings geplant.'),
    h('p', { class: 'muted small' }, `Joker übrig: ${g.jokerLeft} (1 je Monat${g.consumables.jokeramulett ? `, ${g.consumables.jokeramulett} Amulett` : ''}).`),
    g.jokerPrompt
      ? h('div', { class: 'joker' },
          h('p', null, 'Heute ist Sonntag und die Marke fehlt noch. Joker einsetzen?'),
          h('div', { class: 'grid-2' },
            h('button', { class: 'btn btn-primary', type: 'button', onclick: () => setGame({ joker: { ...(S.game?.joker ?? {}), [isoWeek(new Date())]: 'use' } }) }, 'Joker einsetzen'),
            h('button', { class: 'btn btn-ghost-line', type: 'button', onclick: () => setGame({ joker: { ...(S.game?.joker ?? {}), [isoWeek(new Date())]: 'burn' } }) }, 'Ausgehen lassen')),
          h('p', { class: 'muted small' }, 'Ohne Antwort setzt die App den Joker automatisch ein.'))
      : null);
}

function battleCard(g) {
  if (g.level < 2) {
    const n = Object.values(S.placement ?? {}).filter((p) => p?.done).length;
    return h('section', { class: 'card' },
      h('span', { class: 'eyebrow' }, 'Prolog'),
      h('h2', { class: 'card-title' }, 'Der Dorfälteste prüft den Neuen'),
      h('p', { class: 'small' }, `Jede Einstufung ist eine kleine Prüfung. Bisher bestanden: ${n}. Nach der ersten Einheit wirst du Freibauer, dann wartet das erste Monster.`));
  }
  const m = g.monster;
  if (!m) return null;
  const sprite = ART?.monsters[m.id];
  return h('section', { class: 'card adv-battle' },
    h('div', { class: 'battle-top' },
      h('div', { class: 'battle-info' },
        h('span', { class: 'eyebrow' }, `${g.region.name}${m.type === 'boss' ? ' · Endboss' : m.type === 'elite' ? ' · Elite' : ''}`),
        h('h2', { class: 'card-title' }, m.name),
        bar(m.hp, m.hpMax, 'gb-monster', `Lebenspunkte ${m.name}`),
        h('span', { class: 'muted small' }, `${m.hp} / ${m.hpMax}`),
        h('span', { class: 'small' }, `Verwundbar: ${GROUP_LABEL[m.weak]}-Übungen (× 1,5)`)),
      h('div', { class: 'battle-sprite' }, pix(sprite, sprite?.w > 40 ? 2 : 3, m.name))),
    h('p', { class: 'muted small' }, `Greift jeden Abend mit ${g.attackTonight} an, an Ruhetagen halb so stark. Ein Training am selben Tag blockt die Hälfte, deine Rüstung ${String(g.armor).replace('.', ',')} zusätzlich.`));
}

const FIELD_ICON = { monster: 'feld_monster', elite: 'feld_elite', schatz: 'feld_schatz', lager: 'feld_lager', boss: 'feld_endboss' };
const FIELD_NAME = { monster: 'Monster', elite: 'Elite-Route', schatz: 'Schatz', lager: 'Lagerfeuer', boss: 'Endboss' };

function mapCard(g) {
  const choose = (col, i) => setGame({ path: { ...(S.game?.path ?? {}), [`${g.regionIdx}:${g.lap}:${col}`]: i } });
  return h('section', { class: 'card' },
    h('div', { class: 'inline between' }, h('h2', { class: 'card-title' }, `Karte: ${g.region.name}`), h('span', { class: 'muted small' }, `Region ${g.regionIdx + 1} von ${REGIONS.length}`)),
    h('div', { class: 'map-row', role: 'list' },
      g.map.cols.map((c, col) => {
        const pick = g.choices[`${g.regionIdx}:${g.lap}:${col}`] ?? 0;
        const state = col < g.col ? 'past' : col === g.col ? 'now' : 'next';
        return h('div', { class: ['map-col', `mc-${state}`], role: 'listitem' },
          c.fields.map((f, i) => {
            const on = i === Math.min(pick, c.fields.length - 1);
            const can = state === 'next' && c.fields.length > 1;
            return h('button', {
              type: 'button', class: ['map-field', on && 'on'], disabled: !can,
              'aria-pressed': String(on), 'aria-label': `${FIELD_NAME[f.type]}${can ? ', wählbar' : ''}`,
              onclick: can ? () => choose(col, i) : null,
            }, pix(ART?.items[FIELD_ICON[f.type]], 2, FIELD_NAME[f.type]));
          }));
      })),
    h('p', { class: 'muted small' }, 'Bei zwei Feldern wählst du den Weg: Elite gibt eine Goldtruhe, das Lagerfeuer heilt 30 %.'));
}

function chestCard(g) {
  if (!g.unopened.length) return null;
  return h('section', { class: 'card adv-chests' },
    h('h2', { class: 'card-title' }, g.unopened.length === 1 ? 'Eine Truhe wartet' : `${g.unopened.length} Truhen warten`),
    h('div', { class: 'chest-row' }, g.unopened.slice(0, 8).map((c) =>
      h('button', { type: 'button', class: 'chest-btn', 'aria-label': `${CHESTS[c.type].name} öffnen`, onclick: () => openChest(c) }, pix(ART?.items[CHESTS[c.type].icon], 3, CHESTS[c.type].name)))),
    h('p', { class: 'muted small' }, 'Tippe auf eine Truhe, um sie zu öffnen.'),
    g.unopened.length > 1 ? h('button', { class: 'link-btn small', type: 'button', onclick: () => setGame({ opened: [...(S.game?.opened ?? []), ...g.unopened.map((c) => c.id)] }) }, 'Alle einpacken') : null);
}

/** Netzdiagramm mit sechs Achsen (Klassenlevel bzw. Sätze). */
export function radar(values, labels, max) {
  const R = 70;
  const cx = 110;
  const cy = 95;
  const pt = (i, r) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / values.length;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };
  const m = Math.max(1, max);
  return svg('svg', { viewBox: '-45 0 310 190', class: 'radar', role: 'img', 'aria-label': labels.map((l, i) => `${l} ${Math.round(values[i])}`).join(', ') },
    [0.33, 0.66, 1].map((f) => svg('polygon', { points: values.map((_, i) => pt(i, R * f).join(',')).join(' '), class: 'radar-grid' })),
    svg('polygon', { points: values.map((v, i) => pt(i, (R * Math.min(v, m)) / m).join(',')).join(' '), class: 'radar-area' }),
    labels.map((l, i) => {
      const [x, y] = pt(i, R + 14);
      return svg('text', { x, y: y + 4, 'text-anchor': x < cx - 5 ? 'end' : x > cx + 5 ? 'start' : 'middle', class: 'radar-label' }, l);
    }));
}

function classesCard(g) {
  const lv = CLASS_ORDER.map((c) => g.classes[c].level);
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Klassen'),
    radar(lv, CLASS_ORDER.map((c) => CLASSES[c].name), Math.max(5, ...lv)),
    CLASS_ORDER.map((c) => {
      const k = g.classes[c];
      return h('details', { class: 'class-row' },
        h('summary', null,
          h('span', { class: 'class-name' }, CLASSES[c].name),
          h('span', { class: 'muted small' }, `Lv ${k.level}${k.title ? ` · ${k.title}` : ''}`),
          bar(k.into, k.need, 'gb-class', `${CLASSES[c].name} Erfahrung`)),
        h('p', { class: 'small' }, `${GROUP_LABEL[CLASSES[c].group]} · ${CLASSES[c].role} · ${Math.round(k.into)} / ${k.need} XP · ${k.points} Skillpunkte`),
        k.gate
          ? h('ul', { class: 'plain small' }, k.branches.map((b) =>
              h('li', null, h('span', { class: 'seals', 'aria-label': `${b.seals} von 4 Siegeln` }, '●'.repeat(b.seals) + '○'.repeat(4 - b.seals)), ` ${b.name} · Stufe ${b.level || '–'} von ${b.max}`)))
          : h('p', { class: 'muted small' }, 'Das Klassentor wird mit dem Stand Knappe sichtbar. Skillpunkte sammeln sich schon und warten dort.'));
    }),
    h('p', { class: 'muted small' }, 'Talente und Spezialattacken kommen in einem späteren Schritt. Siegel brechen bei 25, 50, 75 und 100 % der Leiter und bleiben offen.'));
}

function bagCard(g) {
  const drink = async (kind) => {
    const ok = await ask(CONSUMABLES[kind], kind === 'heiltrank' ? 'Heilt 40 % deiner Lebenspunkte.' : 'Doppelte XP für die nächste Einheit.', { ok: 'Trinken' });
    if (!ok) return;
    setGame({ used: [...(S.game?.used ?? []), { kind, at: new Date().toISOString() }] });
    toast(`${CONSUMABLES[kind]} getrunken.`);
  };
  const eq = g.equipped;
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Beutel'),
    h('div', { class: 'bag-grid' },
      Object.entries(g.consumables).map(([k, n]) =>
        h('div', { class: 'bag-item' }, pix(ART?.items[k], 2, CONSUMABLES[k]), h('span', { class: 'small' }, `${CONSUMABLES[k]} × ${n}`),
          n && k !== 'jokeramulett' ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => drink(k) }, 'Trinken') : null)),
      Object.entries(g.materials).map(([k, n]) =>
        h('div', { class: 'bag-item' }, pix(ART?.items[k], 2, MATERIAL_NAMES[k]), h('span', { class: 'small' }, `${MATERIAL_NAMES[k]} × ${n}`)))),
    h('p', { class: 'small' }, `Angelegt: ${['amulett', 'umhang'].map((s) => (eq[s] ? `${GEAR[s].name} ${RARITY.find((r) => r.id === eq[s].rarity).name} (+ ${eq[s].pct} %)` : `kein ${GEAR[s].name}`)).join(' · ')}`),
    h('p', { class: 'muted small' }, `Bauern-Talente: ${PEASANT_TALENTS.map((t) => `${g.talents.includes(t.id) ? '✓' : '○'} ${t.name}`).join(' · ')}`));
}

const EVENT_TEXT = {
  win: (e) => `${e.monster} besiegt${e.boss ? ' (Endboss)' : ''}`,
  attack: (e) => `${e.monster} griff an: − ${e.damage}${e.missed ? ' (Training verpasst)' : ''}`,
  defeat: () => 'Niederlage: zurück an den Anfang der Karte',
  region: (e) => `${e.region} geschafft`,
  camp: () => 'Am Lagerfeuer ausgeruht',
  potion: (e) => `${CONSUMABLES[e.kind]} getrunken`,
};
function logCard(g) {
  const list = g.events.filter((e) => EVENT_TEXT[e.type]).slice(-8).reverse();
  if (!list.length) return null;
  return h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Chronik'),
    h('ul', { class: 'history' }, list.map((e) => h('li', null, h('span', { class: 'muted small' }, fmtDate(e.at)), h('span', null, EVENT_TEXT[e.type](e))))));
}

export function renderAdventure() {
  loadArt();
  const g = gameState();
  return h('div', { class: 'page adv' },
    h('header', { class: 'title-block' }, h('h1', null, 'Abenteuer')),
    S.meta.pause?.active ? h('div', { class: 'banner banner-soft' }, h('span', null, 'Im Kloster gesund pflegen: Monster greifen nicht an, das Wachfeuer ruht.')) : null,
    heroCard(g),
    chestCard(g),
    battleCard(g),
    fireCard(g),
    g.level >= 2 ? mapCard(g) : null,
    classesCard(g),
    bagCard(g),
    logCard(g),
    h('p', { class: 'muted small center' }, 'Das Spiel belohnt nur. Es ändert nie Sätze, Stufen oder Gewichte.'));
}

export { levelFromXp };
