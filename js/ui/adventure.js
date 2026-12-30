// Tab „Abenteuer“ (Abschnitt 9): Figur, Kampf, Feldkarte, Truhen, Klassen, Wachfeuer, Beutel.
// Der Spielstand wird aus dem Verlauf berechnet (js/game/engine.js); gespeichert werden nur Entscheidungen.

import { h, svg, fold, more, keepOpen, sections } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { simulate, levelFromXp } from '../game/engine.js';
import {
  CLASSES, CLASS_ORDER, GROUP_LABEL, CHESTS, RARITY, GEAR, MATERIAL_NAMES, CONSUMABLES, PEASANT_TALENTS, REGIONS,
  SLOTS, GENERAL_NAMES, SET_PIECES, SHOP, SELL, BREW, smithCost, N, titleFigure,
} from '../game/world.js';
import { gymSeals } from '../logic/gymgoals.js';
import { isoWeek, fmtDate } from '../logic/misc.js';
import { onSessionSaved } from '../session.js';
import { ask, toast } from './dialog.js';
import { treeCard, treeTodo } from './skilltree.js';
import { artifactPic, ringPic, openRunesmith } from './runesmith.js';
import { battlefield } from './battlefield.js';
import { unitReplay, nightReplay } from '../battle/replay.js';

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
  return simulate({ sessions, plan: S.plan, meta: S.meta, ladders: S.ladders, game: S.game ?? {}, now, gym: (list) => gymSeals(list, S.plan) });
}

function setGame(patch) {
  startGame(); // nach Import oder Zurücksetzen fehlt der Stand sonst noch
  S.game = { ...(S.game ?? {}), ...patch };
  save('game');
  render();
}

/** Merkt sich den Beginn des Kampfs und den Stand bei Einführung des neuen Skilltrees (alte Titel und Talente bleiben). */
function startGame() {
  if (!S.plan?.game) return;
  const patch = {};
  if (!S.game?.startedAt) patch.startedAt = nowIso();
  if (!S.game?.tree) patch.tree = { from: nowIso(), floor: gameState().oldTitles };
  if (!Object.keys(patch).length) return;
  S.game = { ...(S.game ?? {}), ...patch };
  save('game');
}

/** Beim Start: Kampf ab heute (Erfahrung zählt rückwirkend), Bericht nach jeder Einheit. */
export function installGame() {
  startGame();
  ui.summaryExtra = (session) => (S.plan?.game ? battleReport(session) : null);
  onSessionSaved(() => {
    startGame();
  });
}

function bar(value, max, cls, label) {
  const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;
  const fill = h('span', { class: ['gbar-fill', cls] });
  queueMicrotask(() => { fill.style.width = `${pct}%`; });
  return h('div', { class: 'gbar', role: 'meter', 'aria-valuemin': '0', 'aria-valuemax': String(Math.round(max)), 'aria-valuenow': String(Math.round(value)), 'aria-label': label }, fill);
}

function figureKey(g) {
  if (g.special && ART?.figures[`sonder:${g.special.id}`]) return `sonder:${g.special.id}`;
  if (g.named) return titleFigure(g.named, g.classes[g.named].titleIdx);
  if (g.stand === 0) return g.level >= 2 || prologueDone() ? 'stand:bauer-gabel' : 'stand:bauer';
  return `stand:${g.standId}`;
}

function prologueDone() {
  return Object.values(S.placement ?? {}).filter((p) => p?.done).length >= 6;
}

// ---------- Kampf ansehen ----------
/** Spielstand kurz nach einer Einheit, mit und ohne sie. */
function around(session) {
  const now = new Date(Date.parse(session.endedAt) + 1000);
  const list = S.sessions.filter((s) => Date.parse(s.endedAt) <= Date.parse(session.endedAt));
  return [gameState(now, list.filter((s) => s.id !== session.id)), gameState(now, list)];
}
function fightOf(session, [before, after] = around(session)) {
  const script = unitReplay(session, before, after);
  return script && { ...script, hero: figureKey(before) };
}

/** Lebendes Bild im Abenteuer: Figur gegen Monster, dazu ungesehene Angriffe und der letzte Kampf. */
function battleView(g) {
  const m = g.monster;
  const hero = figureKey(g);
  const now = { hero, scene: g.region.id, heroHp: g.hpMax ? g.hp / g.hpMax : 1, foe: { id: m.id, name: m.name, hp: m.hp / m.hpMax } };
  const hits = new Set(g.events.filter((e) => e.type === 'hit' && e.damage > 0).map((e) => e.at));
  const last = S.sessions.filter((s) => hits.has(s.endedAt)).sort((a, b) => Date.parse(a.endedAt) - Date.parse(b.endedAt)).at(-1);
  const seen = S.game?.animSeenAt ?? null;
  const key = [hero, m.id, g.region.id, m.hp, g.hp, last?.id].join('|');
  return battlefield('abenteuer', key, () => {
    const script = nightReplay(g, seen, seen ? 3 : 1);
    return {
      ...now, script, rest: now,
      again: last ? () => fightOf(last) : null, againLabel: 'Letzter Kampf',
      onSeen: () => { S.game = { ...(S.game ?? {}), animSeenAt: script.until }; save('game'); },
    };
  });
}

// ---------- Bericht nach der Einheit ----------
function battleReport(session) {
  const [before, after] = around(session);
  const fight = fightOf(session, [before, after]);
  const xp = Math.round(after.xp - before.xp);
  const hits = after.events.filter((e) => e.at === session.endedAt);
  const dmg = hits.filter((e) => e.type === 'hit' || e.type === 'arrow' || e.type === 'special').reduce((m, e) => m + e.damage, 0);
  const wins = hits.filter((e) => e.type === 'win');
  const classGain = CLASS_ORDER.map((c) => [c, Math.round(after.classes[c].xp - before.classes[c].xp)]).filter(([, v]) => v > 0);
  return h('section', { class: 'card adv-report' },
    h('span', { class: 'eyebrow soft' }, 'Abenteuer'),
    fight ? battlefield('bericht', session.id, () => ({ ...fight, script: fight })) : null,
    dmg ? h('p', null, `${dmg} Schaden${wins.length ? ` · ${wins.map((w) => `${w.monster} besiegt`).join(', ')}` : before.monster ? ` gegen ${before.monster.name}` : ''}.`) : null,
    h('p', { class: 'small' }, `+${xp} XP${after.level > before.level ? ` · Level ${after.level}!` : ''} · ${classGain.map(([c, v]) => `${CLASSES[c].name} +${v}`).join(' · ')}`),
    hits.filter((e) => e.type === 'special').map((e) => h('p', { class: 'small' }, `✦ ${e.name}${e.note ? ` (${e.note})` : ''}${e.damage ? `: ${e.damage} Schaden` : ''}`)),
    hits.filter((e) => e.type === 'fragment').map((e) => h('p', { class: 'small' }, `Bruchstück gefunden: ${e.name} (${e.n} von 5).${e.n === 5 ? ' Der Runenmeister wartet auf der Karte.' : ''}`)),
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
      ? h('p', { class: ['loot-line', `rar-${it.rarity}`] }, `${gearName(it)} (${rarName(it)}): ${GEAR[it.slot].text(it.pct)}`)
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
  return h('section', { class: 'card adv-battle' },
    battleView(g),
    h('div', { class: 'battle-top' },
      h('div', { class: 'battle-info' },
        h('span', { class: 'eyebrow' }, `${g.region.name}${m.type === 'boss' ? ' · Endboss' : m.type === 'elite' ? ' · Elite' : ''}`),
        h('h2', { class: 'card-title' }, m.name),
        bar(m.hp, m.hpMax, 'gb-monster', `Lebenspunkte ${m.name}`),
        h('span', { class: 'muted small' }, `${m.hp} / ${m.hpMax}`),
        h('span', { class: 'small' }, `Verwundbar: ${GROUP_LABEL[m.weak]}-Übungen (× 1,5)`))),
    guardLine(g),
    h('p', { class: 'small' }, `Greift heute Abend mit ${g.attackTonight} an.`),
    more('kampf-hilfe', 'So läuft der Kampf', h('p', { class: 'muted small' }, `Das Monster greift jeden Abend an, an Ruhetagen halb so stark. Ein Training am selben Tag blockt die Hälfte, deine Rüstung ${String(g.armor).replace('.', ',')} zusätzlich.`)));
}

function guardLine(g) {
  const f = g.guards;
  const list = [
    f.standN ? `Standhaft (${f.standN} Angriffe)` : null, f.dodgeN ? `Ausweichen (${f.dodgeN})` : null, f.umkehr ? 'Umkehrzauber' : null,
    f.bann ? 'Bannpfeil' : null, f.sturm ? 'Sturmbanner' : null, f.gegen ? 'Gegenstrom' : null, f.bollwerk ? 'Bollwerk' : null,
    f.burn ? 'Brandmal' : null, f.wall ? 'Schildstoß' : null,
  ].filter(Boolean);
  return list.length ? h('p', { class: 'small' }, `Wirkt gerade: ${list.join(' · ')}`) : null;
}

const FIELD_ICON = { monster: 'feld_monster', elite: 'feld_elite', schatz: 'feld_schatz', lager: 'feld_lager', boss: 'feld_endboss' };
const FIELD_NAME = { monster: 'Monster', elite: 'Elite-Route', schatz: 'Schatz', lager: 'Lagerfeuer', boss: 'Endboss' };

/** Feld des Runenmeisters hinter dem Endboss. ready = vollständiges Artefakt, das auf ihn wartet. */
function runeField(ready) {
  if (ready === undefined) return null;
  return h('div', { class: ['map-col', ready ? 'mc-now' : 'mc-next'], role: 'listitem' },
    h('button', { type: 'button', class: ['map-field', 'rune-field', 'on'], disabled: !ready, 'aria-label': ready ? 'Runenmeister besuchen' : 'Runenmeister hinter dem Endboss', onclick: ready ? () => visitRunesmith(ready) : null },
      svg('svg', { viewBox: '0 0 16 16', width: 32, height: 32, 'shape-rendering': 'crispEdges', 'aria-hidden': 'true' }, svg('path', { d: 'M5 2h2v12h-2zM7 2h2v2h-2zM9 4h2v3h-2zM7 7h2v2h-2zM9 9h2v3h-2zM11 12h1v2h-1z' }))));
}

function mapCard(g) {
  const choose = (col, i) => setGame({ path: { ...(S.game?.path ?? {}), [`${g.regionIdx}:${g.lap}:${col}`]: i } });
  return h('section', { class: 'card' },
    h('div', { class: 'inline between' }, h('h2', { class: 'card-title' }, `Karte: ${g.region.name}`), h('span', { class: 'muted small' }, `Region ${g.regionIdx + 1} von ${REGIONS.length}`)),
    h('div', { class: 'map-row', role: 'list' },
      runeField(g.artifacts.find((a) => a.full && !a.merged)),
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
      }), g.lap ? null : runeField(null)),
    h('p', { class: 'muted small' }, 'Bei zwei Feldern wählst du den Weg: Elite gibt eine Goldtruhe, das Lagerfeuer heilt 30 %.'));
}

function chestCard(g) {
  if (!g.unopened.length) return null;
  return h('section', { class: 'card adv-chests' },
    h('h2', { class: 'card-title' }, g.unopened.length === 1 ? 'Eine Truhe wartet' : `${g.unopened.length} Truhen warten`),
    h('div', { class: 'chest-row' }, g.unopened.slice(0, 4).map((c) =>
      h('button', { type: 'button', class: 'chest-btn', 'aria-label': `${CHESTS[c.type].name} öffnen`, onclick: () => openChest(c) }, pix(ART?.items[CHESTS[c.type].icon], 3, CHESTS[c.type].name)))),
    h('p', { class: 'muted small' }, g.unopened.length > 4 ? `Antippen zum Öffnen. ${g.unopened.length - 4} weitere rücken nach.` : 'Tippe auf eine Truhe, um sie zu öffnen.'),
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

const nowIso = () => new Date().toISOString();
const rarName = (it) => RARITY.find((r) => r.id === it.rarity)?.name ?? it.rarity;
function gearName(it) {
  if (it.set) {
    const k = gameCache?.classes[it.set];
    const title = k?.title ?? CLASSES[it.set].titles[0];
    return `${title}-${SET_PIECES[it.slot]}`;
  }
  return GENERAL_NAMES[it.slot];
}
let gameCache = null;
const addGame = (key, entry) => setGame({ [key]: [...(S.game?.[key] ?? []), entry] });
const trade = (entry, msg) => { addGame('trades', { ...entry, at: nowIso() }); if (msg) toast(msg); };

// ---------- Spezialattacken ----------
function specialsCard(g) {
  if (!g.learned.length) return null;
  const ready = (S.game?.ready ?? []).at(-1);
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Spezialattacken'),
    h('ul', { class: 'plain special-list' }, g.learned.map((l) => {
      const isReady = ready?.ladder === l.ladder && !g.events.some((e) => e.type === 'special' && Date.parse(e.at) > Date.parse(ready.at));
      return h('li', { class: 'special-row' },
        h('div', null,
          h('strong', null, `${'✦'.repeat(Math.max(1, l.charges))} ${l.name}`),
          h('span', { class: 'muted small' }, ` Rang ${l.rank} · ${l.charges ? `${l.charges} geladen` : 'nicht geladen'}`),
          h('p', { class: 'small' }, l.text)),
        h('button', { class: ['btn', 'btn-small', isReady ? 'btn-primary' : 'btn-ghost-line'], type: 'button', 'aria-pressed': String(isReady),
          onclick: () => { addGame('ready', { ladder: l.ladder, at: nowIso() }); toast(`${l.name} liegt für die nächste Einheit bereit.`); } }, isReady ? 'Bereit' : 'Bereitlegen'));
    })),
    more('spezial-hilfe', 'Wie werden sie geladen?', h('p', { class: 'muted small' }, `Geladen, wenn du den Skill in einer Einheit trainierst. Ein Lauf gibt Mana (${g.mana} von 3), das lädt eine beliebige. Nach jeder Einheit wird eine eingesetzt: die bereitgelegte, sonst die passendste.`)));
}

// ---------- Klassen ----------
/** Klassenlevel als Übersicht unter dem Skilltree. */
function levelsCard(g) {
  const lv = CLASS_ORDER.map((c) => g.classes[c].level);
  const respec = async () => {
    const ok = await ask('Trank des Vergessens', 'Alle Klassen-Talente werden zurückgesetzt, die Punkte sind wieder frei. Siegel, Titel und Bauern-Talente bleiben.', { ok: 'Trinken', danger: true });
    if (ok) addGame('respec', { at: nowIso() });
  };
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Klassenlevel'),
    radar(lv, CLASS_ORDER.map((c) => CLASSES[c].name), Math.max(5, ...lv)),
    h('div', { class: 'class-levels' }, CLASS_ORDER.map((c) => {
      const k = g.classes[c];
      return h('div', { class: 'class-row' },
        h('span', { class: 'class-name' }, k.title ?? CLASSES[c].name),
        h('span', { class: 'muted small' }, `${GROUP_LABEL[CLASSES[c].group]} · Level ${k.level}`),
        bar(k.into, k.need, 'gb-class', `${CLASSES[c].name} Erfahrung`));
    })),
    g.consumables.vergessen ? h('button', { class: 'btn btn-ghost-line', type: 'button', onclick: respec }, `Trank des Vergessens trinken (${g.consumables.vergessen})`) : null);
}

// ---------- Bruchstücke und Runenmeister ----------
function visitRunesmith(a) {
  const idx = g0().artifacts.findIndex((x) => x.region === a.region);
  openRunesmith(idx, {
    onMerge: () => addGame('merges', { region: a.region, at: nowIso() }),
    onClose: () => render(),
  });
}
const g0 = () => gameCache ?? gameState();
function runeCard(g) {
  if (g.level < 2) return null;
  const wait = g.artifacts.filter((a) => a.full && !a.merged);
  const here = g.artifacts[g.regionIdx];
  const show = !here.merged && !here.full && !g.lap ? here : null;
  if (!wait.length && !show && !g.rings) return null;
  const pic = (a) => h('div', { class: 'rune-art' }, artifactPic(g.artifacts.indexOf(a), a.have));
  return h('section', { class: 'card rune-card' },
    wait.map((a) => h('div', { class: 'rune-row' }, pic(a), h('div', null, h('h2', { class: 'card-title' }, a.name), h('p', { class: 'small' }, 'Vollständig. Der Runenmeister macht daraus einen Siegelring.'),
      h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => visitRunesmith(a) }, 'Zum Runenmeister')))),
    show ? h('div', { class: 'rune-row' }, pic(show), h('div', null, h('h2', { class: 'card-title' }, show.name), h('p', { class: 'small' }, `${show.have.length} von 5 Bruchstücken`), h('p', { class: 'muted small' }, 'Monster lassen sie fallen, das letzte Teil hat der Endboss.'))) : null,
    g.rings ? h('div', { class: 'rune-row rings' }, ringPic(), h('p', { class: 'small' }, `${g.rings} ${g.rings === 1 ? 'Siegelring' : 'Siegelringe'}: ersetzt im Skilltree ein fehlendes Siegel.`)) : null);
}

// ---------- Beutel ----------
function bagCard(g) {
  const drink = async (kind) => {
    const ok = await ask(CONSUMABLES[kind], kind === 'heiltrank' ? 'Heilt 40 % deiner Lebenspunkte.' : 'Doppelte XP für die nächste Einheit.', { ok: 'Trinken' });
    if (!ok) return;
    setGame({ used: [...(S.game?.used ?? []), { kind, at: nowIso() }] });
    toast(`${CONSUMABLES[kind]} getrunken.`);
  };
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Beutel'),
    h('div', { class: 'bag-grid' },
      Object.entries(g.consumables).map(([k, n]) =>
        h('div', { class: 'bag-item' }, pix(ART?.items[k], 2, CONSUMABLES[k]), h('span', { class: 'small' }, `${CONSUMABLES[k]} × ${n}`),
          n && (k === 'heiltrank' || k === 'xptrank') ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => drink(k) }, 'Trinken') : null)),
      Object.entries(g.materials).map(([k, n]) =>
        h('div', { class: 'bag-item' }, pix(ART?.items[k], 2, MATERIAL_NAMES[k]), h('span', { class: 'small' }, `${MATERIAL_NAMES[k]} × ${n}`)))),
    h('p', { class: 'muted small' }, `Bauern-Talente: ${PEASANT_TALENTS.map((t) => `${g.talents.includes(t.id) ? '✓' : '○'} ${t.name}`).join(' · ')}`));
}

// ---------- Ausrüstung ----------
function gearCard(g) {
  if (!g.gear.length) return null;
  const eq = g.equipped;
  const wear = (it) => setGame({ equip: { ...(S.game?.equip ?? {}), [it.slot]: it.id } });
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Ausrüstung'),
    g.fullSet ? h('p', { class: 'small set-bonus' }, `Set komplett: ${CLASSES[g.fullSet].name} + 10 % Schaden und + 10 % XP.`) : null,
    h('ul', { class: 'plain gear-list' }, SLOTS.map((slot) => {
      const own = g.gear.filter((x) => x.slot === slot);
      if (!own.length) return h('li', { class: 'gear-row muted small' }, `${GEAR[slot].name}: –`);
      return h('li', { class: 'gear-row' },
        h('span', { class: 'small' }, h('strong', null, `${GEAR[slot].name}: `),
          eq[slot] ? h('span', { class: `rar-${eq[slot].rarity}` }, `${gearName(eq[slot])} (${rarName(eq[slot])}, ${GEAR[slot].text(eq[slot].pct)})`) : '–'),
        own.length > 1 ? h('details', { class: 'gear-more' }, h('summary', { class: 'small' }, `${own.length - 1} weitere`),
          h('ul', { class: 'plain' }, own.filter((x) => x.id !== eq[slot]?.id).map((x) =>
            h('li', { class: 'small inline between' }, h('span', { class: `rar-${x.rarity}` }, `${gearName(x)} (${rarName(x)})`),
              h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => wear(x) }, 'Anlegen'))))) : null);
    })),
    h('p', { class: 'muted small' }, g.stand >= 3 ? 'Truhen geben jetzt auch Teile aus dem Set deines Charakternamens. Mit allen 8 Teilen eines Sets gibt es den Set-Bonus.' : 'Bis einschließlich Waffenträger gibt es aus Truhen nur allgemeine Teile. Danach fallen Set-Teile deines Titels.'));
}

// ---------- Händler, Tauschhändler, Schmied, Magierhütte ----------
function townCard(g) {
  if (g.level < 2) return null;
  const worn = new Set(Object.values(g.equipped).map((x) => x.id));
  const spare = g.gear.filter((x) => !worn.has(x.id));
  const byRar = {};
  for (const x of spare) (byRar[x.rarity] ??= []).push(x);
  const buy = async (item) => {
    const ok = await ask(`${CONSUMABLES[item]} kaufen`, `Kostet ${SHOP[item]} Gold. Du hast ${g.gold}.`, { ok: 'Kaufen' });
    if (ok) trade({ type: 'buy', item }, `${CONSUMABLES[item]} gekauft.`);
  };
  const sell = async (x) => {
    const ok = await ask('Verkaufen', `${gearName(x)} (${rarName(x)}) für ${SELL[x.rarity]} Gold verkaufen?`, { ok: 'Verkaufen' });
    if (ok) trade({ type: 'sell', id: x.id }, `Verkauft für ${SELL[x.rarity]} Gold.`);
  };
  const swap = async (list) => {
    const three = list.slice(0, 3);
    const next = RARITY[RARITY.findIndex((r) => r.id === three[0].rarity) + 1];
    const ok = await ask('Tauschhändler', `${three.map(gearName).join(', ')} gegen ein Teil der Seltenheit „${next.name}“ (Platz ${GEAR[three[0].slot].name}).`, { ok: 'Tauschen' });
    if (ok) trade({ type: 'swap', ids: three.map((x) => x.id) }, 'Getauscht.');
  };
  const smith = async (x) => {
    const ri = RARITY.findIndex((r) => r.id === x.rarity);
    const cost = smithCost(ri);
    const ok = await ask('Schmied', `${gearName(x)} von „${rarName(x)}“ auf „${RARITY[ri + 1].name}“ verbessern. Kostet ${Object.entries(cost).map(([k, v]) => `${v} ${MATERIAL_NAMES[k]}`).join(', ')}.`, { ok: 'Schmieden' });
    if (ok) trade({ type: 'smith', id: x.id }, 'Der Schmied hat das Teil verbessert.');
  };
  const canPay = (cost) => Object.entries(cost).every(([k, v]) => (g.materials[k] ?? 0) >= v);
  return h('section', { class: 'card' },
    h('div', { class: 'inline between' }, h('h2', { class: 'card-title' }, 'Dorf und Burg'), h('span', { class: 'fire-badge' }, `${g.gold} Gold`)),
    keepOpen('dorf-haendler', h('details', { class: 'town' }, h('summary', null, h('strong', null, 'Händler')),
      h('ul', { class: 'plain' }, Object.entries(SHOP).map(([item, price]) =>
        h('li', { class: 'inline between small' }, h('span', null, `${CONSUMABLES[item]} · ${price} Gold`),
          h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', disabled: g.gold < price, onclick: () => buy(item) }, 'Kaufen')))),
      spare.length ? h('p', { class: 'small' }, 'Verkaufen (nicht angelegt):') : null,
      h('ul', { class: 'plain' }, spare.slice(0, 12).map((x) =>
        h('li', { class: 'inline between small' }, h('span', { class: `rar-${x.rarity}` }, `${gearName(x)} (${rarName(x)})`),
          h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => sell(x) }, `${SELL[x.rarity]} Gold`)))))),
    keepOpen('dorf-tausch', h('details', { class: 'town' }, h('summary', null, h('strong', null, 'Tauschhändler')),
      h('p', { class: 'muted small' }, '3 Teile gleicher Seltenheit gegen 1 Teil der nächsten Seltenheit.'),
      Object.entries(byRar).filter(([r, l]) => l.length >= 3 && r !== 'legendaer').map(([, l]) =>
        h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', onclick: () => swap(l) }, `3 × ${rarName(l[0])} tauschen`)),
      Object.values(byRar).some((l) => l.length >= 3) ? null : h('p', { class: 'small' }, 'Noch keine 3 freien Teile gleicher Seltenheit.'))),
    keepOpen('dorf-schmied', h('details', { class: 'town' }, h('summary', null, h('strong', null, 'Schmied'), g.shops.schmied ? null : h('span', { class: 'muted small' }, '\u00a0· ab dem ersten Endboss')),
      g.shops.schmied
        ? h('ul', { class: 'plain' }, Object.values(g.equipped).filter((x) => x.rarity !== 'legendaer').map((x) => {
            const cost = smithCost(RARITY.findIndex((r) => r.id === x.rarity));
            return h('li', { class: 'inline between small' }, h('span', { class: `rar-${x.rarity}` }, `${gearName(x)} (${rarName(x)})`),
              h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', disabled: !canPay(cost), onclick: () => smith(x) }, 'Verbessern'));
          }))
        : h('p', { class: 'small' }, 'Die Burg liegt hinter dem Wolfskönig.'))),
    keepOpen('dorf-magier', h('details', { class: 'town' }, h('summary', null, h('strong', null, 'Magierhütte'), g.shops.magier ? null : h('span', { class: 'muted small' }, '\u00a0· ab Knappe')),
      g.shops.magier
        ? h('div', null,
            h('p', { class: 'small' }, `Trank des Vergessens brauen: ${Object.entries(BREW).map(([k, v]) => `${v} ${MATERIAL_NAMES[k]}`).join(', ')}.`),
            h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', disabled: !canPay(BREW), onclick: () => trade({ type: 'brew' }, 'Trank des Vergessens gebraut.') }, 'Brauen'))
        : null)));
}

// ---------- Schatzkammer ----------
const SIZE_NAME = { klein: 'klein', mittel: 'mittel', gross: 'groß' };
function treasuryCard(g) {
  const list = S.game?.treasury ?? [];
  const input = h('input', { type: 'text', class: 'input', maxlength: '60', placeholder: 'z. B. neue Laufschuhe', 'aria-label': 'Belohnung' });
  let size = 'klein';
  const add = () => {
    const name = input.value.trim();
    if (!name) return;
    setGame({ treasury: [...list, { id: `t${Date.now()}`, name, size }] });
  };
  const unlock = async (x) => {
    const ok = await ask('Schatzkammer', `„${x.name}“ für ${N.treasury[x.size]} Gold freischalten?`, { ok: 'Freischalten' });
    if (ok) trade({ type: 'treasure', id: x.id }, `Gönn dir: ${x.name}!`);
  };
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Schatzkammer'),
    h('p', { class: 'muted small' }, `Echte Belohnungen, die du dir selbst setzt. Klein ${N.treasury.klein}, mittel ${N.treasury.mittel}, groß ${N.treasury.gross} Gold.`),
    h('ul', { class: 'plain' }, list.map((x) => {
      const done = g.treasury.includes(x.id);
      return h('li', { class: 'inline between small' }, h('span', null, `${done ? '✓ ' : ''}${x.name} · ${SIZE_NAME[x.size]}`),
        done ? h('span', { class: 'muted' }, 'freigeschaltet')
          : h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', disabled: g.gold < N.treasury[x.size], onclick: () => unlock(x) }, `${N.treasury[x.size]} Gold`));
    })),
    h('div', { class: 'inline treasury-add' }, input,
      h('select', { class: 'sel', 'aria-label': 'Größe', onchange: (e) => { size = e.target.value; } },
        Object.keys(N.treasury).map((k) => h('option', { value: k }, SIZE_NAME[k]))),
      h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: add }, 'Hinzufügen')));
}

const EVENT_TEXT = {
  win: (e) => `${e.monster} besiegt${e.boss ? ' (Endboss)' : ''}`,
  attack: (e) => `${e.monster} griff an: − ${e.damage}${e.missed ? ' (Training verpasst)' : ''}`,
  defeat: () => 'Niederlage: zurück an den Anfang der Karte',
  region: (e) => `${e.region} geschafft`,
  camp: () => 'Am Lagerfeuer ausgeruht',
  potion: (e) => `${CONSUMABLES[e.kind]} getrunken`,
  special: (e) => `✦ ${e.name}${e.note ? ` (${e.note})` : ''}${e.damage ? `: ${e.damage} Schaden` : ''}`,
  counter: (e) => `${e.name}: ${e.damage} Schaden zurück`,
  dodge: (e) => `${e.monster} ausgewichen`,
  guard: (e) => `${e.name}: Angriff fällt aus`,
  save: (e) => `${e.name}: vor der Niederlage gerettet`,
  talent: (e) => `Talent ${e.name} (Rang ${e.rank})`,
  respec: () => 'Trank des Vergessens: Klassen-Talente zurückgesetzt',
  seal: (e) => `${e.name}: ${['I', 'II', 'III', 'IV'][e.k - 1]}. Prüfung bestanden`,
  fragment: (e) => `Bruchstück gefunden: ${e.name} (${e.n} von 5)`,
  merge: (e) => `Runenmeister: ${e.name} zum Siegelring verschmolzen`,
  ring: (e) => `Siegelring eingesetzt: ${e.name}`,
  treasure: (e) => `Schatzkammer: ${e.name} freigeschaltet`,
  vow: (e) => `Gelübde gehalten: + ${e.xp} Paladin-XP`,
};
function logCard(g) {
  const list = g.events.filter((e) => EVENT_TEXT[e.type]).slice(-8).reverse();
  if (!list.length) return null;
  return fold({ key: 'chronik', title: 'Chronik', sub: 'die letzten Ereignisse' },
    h('ul', { class: 'history' }, list.map((e) => h('li', null, h('span', { class: 'muted small' }, fmtDate(e.at)), h('span', null, EVENT_TEXT[e.type](e))))));
}

export function renderAdventure() {
  loadArt();
  const g = gameState();
  gameCache = g;
  return h('div', { class: 'page adv' },
    h('header', { class: 'title-block' }, h('h1', null, 'Abenteuer')),
    S.meta.pause?.active ? h('div', { class: 'banner banner-soft' }, h('span', null, 'Im Kloster gesund pflegen: Monster greifen nicht an, das Wachfeuer ruht.')) : null,
    sections('Bereich im Abenteuer', [
      { id: 'kampf', label: 'Kampf', count: g.unopened.length },
      { id: 'klassen', label: 'Klassen', count: treeTodo(g) },
      { id: 'beutel', label: 'Beutel' },
      { id: 'dorf', label: 'Dorf' },
    ], ui.advPart, (id) => { ui.advPart = id; render(); }),
    ui.advPart === 'kampf' ? [
      g.jokerPrompt ? fireCard(g) : null, // Entscheidung von heute zuerst
      heroCard(g),
      chestCard(g),
      battleCard(g),
      specialsCard(g),
      g.level >= 2 ? mapCard(g) : null,
      runeCard(g),
      g.jokerPrompt ? null : fireCard(g),
      logCard(g),
    ] : null,
    ui.advPart === 'klassen' ? [treeCard({ g, state: gameState, setGame, addGame, pix, art: ART }), levelsCard(g)] : null,
    ui.advPart === 'beutel' ? [gearCard(g), bagCard(g)] : null,
    ui.advPart === 'dorf' ? [townCard(g) ?? h('p', { class: 'muted' }, 'Das Dorf öffnet mit Level 2, nach deiner ersten Einheit.'), treasuryCard(g)] : null,
    h('p', { class: 'muted small center' }, 'Das Spiel belohnt nur. Es ändert nie Sätze, Stufen oder Gewichte.'));
}

export { levelFromXp };
