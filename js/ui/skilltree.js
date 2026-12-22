// Skilltree im Abenteuer (Abschnitt 9.4 und 13): Stamm mit Bauern-Talenten, sechs Klassen links und rechts,
// je Klasse die Leitern senkrecht nebeneinander. Antippen öffnet ein Blatt mit genau dem, was nötig ist.

import { h, svg } from './dom.js';
import { render } from './core.js';
import { S } from '../store.js';
import { toast } from './dialog.js';
import { LINKS } from '../links.js';
import { LADDERS, EXERCISES } from '../catalog.js';
import { CLASSES, CLASS_ORDER, GROUP_LABEL, PEASANT_TALENTS, SPECIAL, SLOTS, GEAR, SET_PIECES, titleFigure } from '../game/world.js';
import { GATES, talentText } from '../game/talents.js';
import { ROMAN, SEALS, sealStage, stageGoal } from '../game/skilltree.js';
import { GYM_BRANCH } from '../logic/gymgoals.js';
import { RITUALS } from '../logic/rituals.js';

const SIDES = [['paladin', 'ritter'], ['assassine', 'bogenschuetze'], ['magier', 'moench']];
const zum = (c) => `Prüfung zum ${/e$/.test(CLASSES[c].name) ? `${CLASSES[c].name}n` : CLASSES[c].name}`;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const still = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
/** Kurzer Name einer Leiter, damit er im Baum in eine Spalte passt. */
const SHORT = { hspu: 'HSPU', pseudoplanche: 'Pseudo-Planche', pistol: 'Pistol', shrimp: 'Shrimp Squat', einarmls: 'Einarmiger Liegestütz', handstand: 'Handstand frei' };
const nameOf = (id) => SHORT[id] ?? LADDERS[id].name;

const view = { focus: null, all: false, sel: null };
let seen = null; // schon gezeigte Knoten, neue wachsen kurz auf
let ctx = null; // { g, state(), setGame, addGame, pix, art }

// ---------- Zustand ----------
/** Alles freigeschaltet, nur zum Ansehen. */
function fullState(g) {
  const classes = {};
  for (const c of CLASS_ORDER) {
    const k = g.classes[c];
    classes[c] = {
      ...k, gate: true, open: true, free: 0, stage: SEALS, missing: [], titleIdx: 5, title: CLASSES[c].titles[4],
      branches: k.branches.map((b) => ({ ...b, seals: SEALS, done: b.max, ready: false, waits: false, lent: false, ring: false, talents: b.talents.map((t) => ({ ...t, rank: t.max, can: false, sealed: false })) })),
    };
  }
  return { ...g, stand: Math.max(2, g.stand), talents: PEASANT_TALENTS.map((t) => t.id), classes, rings: 0 };
}
const cur = () => (view.all ? fullState(ctx.g) : ctx.g);
const branchOf = (g, id) => CLASS_ORDER.flatMap((c) => g.classes[c].branches).find((b) => b.id === id);
const classOf = (id) => CLASS_ORDER.find((c) => CLASSES[c].branches.includes(id));

/** Knoten, an dem es in einer Leiter weitergeht. */
function spot(b) {
  const k = b.seals;
  if (k > 0 && b.talents[k - 1].rank < 1) return `t:${b.id}:${k - 1}`;
  return k >= SEALS ? `t:${b.id}:3` : `s:${b.id}:${k}`;
}
function nextText(b) {
  const k = b.seals;
  if (k > 0 && b.talents[k - 1].rank < 1) return `Erst einen Punkt in „${b.talents[k - 1].name}“ setzen`;
  if (b.ready) return `${ROMAN[k]}. Prüfung ablegen`;
  return b.toGo > 0 ? `${ROMAN[k]}. Prüfung: noch ${plural(b.toGo, 'Übung', 'Übungen')}` : `${ROMAN[k]}. Prüfung: noch 1 Voraussetzung`;
}
/** Etwas zu tun in dieser Klasse? */
const active = (k) => k.gate && (!k.open || k.branches.some((b) => b.ready || b.talents.some((t) => t.can)));
/** Zahl der Klassen, in denen gerade etwas geht (für einen Hinweis außerhalb des Baums). */
export const treeTodo = (g) => CLASS_ORDER.filter((c) => active(g.classes[c])).length;

// ---------- Zeichnen ----------
const el = (tag, props, ...kids) => svg(tag, props, ...kids);
const txt = (cls, x, y, text, extra = {}) => el('text', { class: cls, x, y, ...extra }, text);
const LOCK = (d) => el('g', { class: 'st-badge', transform: `translate(${d} ${d})` }, el('circle', { r: 9 }), el('rect', { x: -4, y: -1, width: 8, height: 6, rx: 1 }), el('path', { d: 'M-2.5 -1 v-2 a2.5 2.5 0 0 1 5 0 v2' }));
const CROWN = () => el('path', { class: 'st-crown', d: 'M-10 6 L-10 -3 L-5 1.5 L0 -7 L5 1.5 L10 -3 L10 6 Z' });

function lines(s) {
  if (!s) return [];
  if (s.length <= 11 || !s.includes(' ')) return [s];
  const i = s.indexOf(' ', Math.floor(s.length / 2) - 3);
  const cut = i > 0 ? i : s.indexOf(' ');
  return [s.slice(0, cut), s.slice(cut + 1)];
}

/** n: { id, kind: big|seal|small|talent, cls, st: on|can|idle|locked, more, inner, crown, glyph, special, lock, label, sub, name } */
function node(n, x, y) {
  const R = n.kind === 'big' ? 26 : n.kind === 'talent' ? 21 : 17;
  const fresh = seen && !view.all && !seen.has(n.id);
  const body = n.kind === 'seal'
    ? el('rect', { class: 'body', x: -R * 0.78, y: -R * 0.78, width: R * 1.56, height: R * 1.56, rx: 3, transform: 'rotate(45)' })
    : el('circle', { class: 'body', r: R });
  const label = lines(n.label);
  const go = () => pick(n.id);
  return el('g', {
    class: ['st-n', n.st, n.cls && `c-${n.cls}`, n.more && 'more', fresh && 'new', view.sel === n.id && 'sel'].filter(Boolean).join(' '),
    'data-id': n.id, transform: `translate(${x} ${y})`, tabindex: 0, role: 'button', 'aria-label': [n.name, n.sub].filter(Boolean).join(', '),
    onclick: (e) => { e.stopPropagation(); go(); },
    onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } },
  },
  el('circle', { class: 'hit', r: Math.max(24, R + 8) }),
  el('g', { class: 'pop' },
    el('circle', { class: 'halo', r: R + 8 }), el('circle', { class: 'ring', r: R + 6 }),
    n.special ? el('circle', { class: 'spring', r: R + 4 }) : null, body,
    n.crown ? CROWN() : el('text', { class: `inner${n.glyph ? ' gl' : ''} k-${n.kind}` }, n.inner),
    n.lock ? LOCK(R * 0.8) : null),
  label.map((l, i) => txt('name', 0, R + 16 + i * 14, l)),
  n.sub ? txt('sub', 0, R + 16 + label.length * 14, n.sub) : null);
}

const gateNode = (g, c) => {
  const k = g.classes[c];
  return { id: `g:${c}`, kind: 'big', cls: c, st: k.open ? 'on' : 'locked', lock: !k.open, more: active(k), inner: CLASSES[c].name[0], glyph: true, name: k.open ? CLASSES[c].name : zum(c) };
};

function drawTrunk(g) {
  const open = g.stand >= 2;
  const W = 400;
  const X = 200;
  const H = open ? 846 : 560;
  const by = (i) => H - 44 - i * 52;
  const hub = by(5) - 14;
  const cy = (r) => hub - 106 - r * 158;
  const have = PEASANT_TALENTS.map((t) => g.talents.includes(t.id));
  const grown = have.filter(Boolean).length;
  const top = open ? cy(2) + 6 : hub;
  const o = [
    el('path', { class: 'bark w20', d: `M${X} ${H + 10} L${X} ${top}` }),
    el('path', { class: 'bark w9', d: `M${X} ${H} Q${X - 30} ${H - 6} ${X - 62} ${H + 8} M${X} ${H} Q${X + 30} ${H - 6} ${X + 62} ${H + 8}` }),
    el('path', { class: 'sap', d: `M${X} ${by(0)} L${X} ${open ? top : by(grown)}` }),
  ];
  if (!open) SIDES.forEach((_, i) => { const y = hub - 6 - i * 62; o.push(el('path', { class: 'veil', d: `M${X} ${hub + 10} C${X} ${y} ${X - 60} ${y} ${X - 110 + i * 26} ${y - 26} M${X} ${hub + 10} C${X} ${y} ${X + 60} ${y} ${X + 110 - i * 26} ${y - 26}` })); });
  const side = (name, i, on) => txt(`st-side${i % 2 ? ' l' : ''}${on ? '' : ' off'}`, i % 2 ? X - 32 : X + 32, by(i) + 4, name);
  o.push(side('Bauer', 0, true), node({ id: 'start', kind: 'big', st: 'on', inner: 'B', glyph: true, name: 'Bauer' }, X, by(0)));
  PEASANT_TALENTS.forEach((t, i) => {
    if (have[i] || i === grown) o.push(side(t.name, i + 1, have[i]), node({ id: `p:${i}`, kind: 'small', st: have[i] ? 'on' : 'idle', inner: have[i] ? '1/1' : '0/1', name: t.name }, X, by(i + 1)));
    else o.push(el('circle', { class: 'fog', cx: X, cy: by(i + 1), r: 13 }), txt('fogt', X, by(i + 1), '?'));
  });
  if (!open) return { W, H, o };
  o.push(node({ id: 'hub', kind: 'big', st: 'on', inner: '✦', glyph: true, name: 'Wegkreuzung' }, X, hub));
  SIDES.forEach((pair, row) => pair.forEach((c, sd) => {
    const k = g.classes[c];
    const l = sd === 0;
    const y = cy(row);
    const gx = l ? 146 : 254;
    const lx = l ? gx - 37 : gx + 37;
    const an = l ? 'end' : 'start';
    const d = `M${X} ${y + 44} Q${X} ${y + 4} ${gx} ${y}`;
    o.push(el('path', { class: 'bark w11', d }), k.open ? el('path', { class: `sap c-${c}`, d }) : null,
      el('g', { class: `st-cls c-${c}`, onclick: () => pick(`g:${c}`) },
        el('rect', { class: 'hit', x: l ? 4 : 226, y: y - 30, width: 170, height: 60 + k.branches.length * 17 }),
        txt('big', lx, y, CLASSES[c].name, { 'text-anchor': an }),
        txt('small', lx, y + 15, !k.open ? 'Prüfung steht an' : k.free > 0 ? `${plural(k.free, 'Punkt', 'Punkte')} frei` : `Level ${k.level}`, { 'text-anchor': an }),
        k.branches.map((b, bi) => {
          const yy = y + 42 + bi * 17;
          return [0, 1, 2, 3].map((i) => {
            const x = (l ? 126 : 232) + i * 13;
            const cls = b.seals > i ? 'on' : b.seals === i && b.lent ? 'lent' : b.seals === i && b.ready ? 'can' : '';
            return el('rect', { class: `pip ${cls}`, x: x - 3.6, y: yy - 3.6, width: 7.2, height: 7.2, transform: `rotate(45 ${x} ${yy})` });
          }).concat(txt('lad', l ? 113 : 284, yy + 4, nameOf(b.id), { 'text-anchor': an }));
        })),
      node(gateNode(g, c), gx, y));
  }));
  o.push(el('path', { class: 'sap', d: `M${X} ${hub - 28} L${X} ${top}` }));
  return { W, H, o };
}

function drawClass(g, c) {
  const cl = CLASSES[c];
  const k = g.classes[c];
  const nb = k.branches.length;
  const W = 400;
  const H = 902;
  const gy = H - 74;
  const cx = (bi) => (nb === 4 ? 53 + bi * 98 : 78 + bi * 122);
  const sy = (i) => gy - 118 - i * 188;
  const ty = (i) => sy(i) - 102;
  const o = [el('path', { class: 'bark w20', d: `M200 ${H + 10} L200 ${gy}` })];
  for (let i = 0; i < SEALS; i++) o.push(el('rect', { class: `band${k.open && i === k.stage ? ' now' : ''}`, x: 6, y: sy(i) - 26, width: 388, height: 52, rx: 12 }));
  k.branches.forEach((b, bi) => {
    const x = cx(bi);
    const d = `M200 ${gy} C200 ${gy - 64} ${x} ${gy - 46} ${x} ${sy(0)}`;
    let end = null;
    for (let i = 0; i < b.seals; i++) { end = sy(i); if (b.talents[i].rank < 1) break; end = ty(i); }
    o.push(el('path', { class: 'bark w10', d }), el('path', { class: 'veil', d: `M${x} ${sy(0)} L${x} ${ty(3)}` }));
    if (end !== null) o.push(el('path', { class: `sap c-${c}`, d }), el('path', { class: `sap c-${c}`, d: `M${x} ${sy(0)} L${x} ${end}` }));
  });
  for (let i = 0; i < SEALS; i++) o.push(txt(`bandt${k.open && i === k.stage ? ' now' : ''}`, 12, sy(i) - 32, `${k.open && k.stage > i ? '✓ ' : ''}Siegel ${ROMAN[i]} · ${cl.titles[i + 1]}`));
  const hot = k.missing[0];
  k.branches.forEach((b, bi) => {
    const x = cx(bi);
    for (let i = 0; i < SEALS; i++) {
      const on = b.seals > i;
      const here = b.seals === i && k.open && (i === 0 || b.talents[i - 1].rank > 0);
      const first = here && b.id === hot;
      if (on || here) {
        const lent = here && b.lent;
        o.push(node({
          id: `s:${b.id}:${i}`, kind: 'seal', cls: c, st: on ? 'on' : b.ready ? 'can' : 'locked', more: first, lock: !on && !b.ready, crown: i === 3, inner: ROMAN[i], glyph: true,
          label: i === 0 ? nameOf(b.id) : '', name: `${b.name}: ${ROMAN[i]}. Prüfung`,
          sub: on ? '' : b.ready ? 'Prüfung bereit' : lent ? 'geliehen' : b.waits ? 'wartet' : first ? 'als Nächstes' : '',
        }, x, sy(i)));
      } else {
        o.push(el('rect', { class: 'fog', x: x - 10, y: sy(i) - 10, width: 20, height: 20, rx: 2, transform: `rotate(45 ${x} ${sy(i)})` }), txt('fogt', x, sy(i), ROMAN[i]));
        if (i === 0) o.push(el('g', { class: 'st-n idle' }, lines(nameOf(b.id)).map((l, j) => txt('name', x, sy(0) + 33 + j * 14, l))));
      }
      const t = b.talents[i];
      if (on) {
        o.push(node({ id: `t:${b.id}:${i}`, kind: 'talent', cls: c, st: t.rank ? 'on' : t.can ? 'can' : 'idle', more: t.rank > 0 && t.can, special: !!t.special, inner: t.master ? '★' : `${t.rank}/${t.max}`, label: t.name, name: `Talent ${t.name}`, sub: b.id === hot && !t.rank ? 'als Nächstes' : '' }, x, ty(i)));
      } else o.push(el('circle', { class: 'fog', cx: x, cy: ty(i), r: 13 }), txt('fogt', x, ty(i), '?'));
    }
  });
  o.push(node({ ...gateNode(g, c), more: !k.open, label: cl.name, sub: k.open ? `Level ${k.level}${k.free > 0 ? ` · ${k.free} frei` : ''}` : 'Prüfung antippen' }, 200, gy));
  return { W, H, o };
}

function drawing(g) {
  if (!view.all) return view.focus ? drawClass(g, view.focus) : drawTrunk(g);
  const a = drawTrunk(g);
  const gap = 982;
  return {
    W: 400, H: a.H + 40 + CLASS_ORDER.length * gap,
    o: [a.o, CLASS_ORDER.map((c, i) => el('g', { 'data-part': c, transform: `translate(0 ${a.H + 40 + i * gap})` },
      el('line', { class: 'st-rule', x1: 20, x2: 380, y1: -6, y2: -6 }), txt(`st-head c-${c}`, 200, 30, CLASSES[c].name), el('g', { transform: 'translate(0 40)' }, drawClass(g, c).o)))],
  };
}

// ---------- Karte ----------
const goRow = (b, no, first, lead = '') => h('button', { class: ['st-go', first && 'first'], type: 'button', onclick: () => jump(spot(b)) },
  h('span', { class: 'no', 'aria-hidden': 'true' }, String(no)), h('span', null, h('b', null, nameOf(b.id)), h('small', null, lead + nextText(b))), h('span', { 'aria-hidden': 'true' }, '›'));

function nextBar(g, c) {
  const k = g.classes[c];
  if (!k.open) {
    return h('button', { class: 'st-go first', type: 'button', onclick: () => jump(`g:${c}`) },
      h('span', { class: 'no', 'aria-hidden': 'true' }, '1'), h('span', null, h('b', null, zum(c)), h('small', null, 'Als Nächstes')), h('span', { 'aria-hidden': 'true' }, '›'));
  }
  if (!k.missing.length) return h('div', { class: 'st-go ok' }, h('span', { class: 'no', 'aria-hidden': 'true' }, '✓'), h('b', null, 'Alle Prüfungen bestanden'));
  return goRow(branchOf(g, k.missing[0]), 1, true, 'Als Nächstes: ');
}

/** Karte mit dem Skilltree. c = { g, state, setGame, addGame, pix, art } */
export function treeCard(c) {
  ctx = c;
  const g = cur();
  if (g.stand < 2) view.focus = null;
  const d = drawing(g);
  const pic = el('svg', { class: 'st-tree', viewBox: `0 0 ${d.W} ${d.H}`, 'aria-label': 'Skilltree' }, d.o);
  if (!view.all) seen = new Set([...(seen ?? []), ...[...pic.querySelectorAll('[data-id]')].map((x) => x.dataset.id)]);
  const back = () => { const f = view.focus; view.focus = null; render(); toProgress(f); };
  return h('section', { class: 'card st-card' },
    h('div', { class: 'st-top' },
      h('div', { class: 'st-bar' }, h('h2', { class: 'card-title' }, view.focus ? `Skilltree · ${CLASSES[view.focus].name}` : 'Skilltree'),
        view.focus ? h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', onclick: back }, 'Ganzer Baum') : null),
      view.focus ? nextBar(g, view.focus) : null),
    view.focus ? null : h('div', { class: 'st-full' }, h('button', { class: 'btn btn-secondary btn-block', type: 'button', 'aria-pressed': String(view.all), onclick: () => { view.all = !view.all; render(); } }, view.all ? 'Zurück zu meinem Stand' : 'Kompletten Skilltree zeigen')),
    pic,
    h('div', { class: 'st-legend', 'aria-hidden': 'true' },
      [['can', 'Punkt möglich'], ['on', 'aktiv'], ['idle', 'sichtbar, noch nicht möglich'], ['sp', 'Spezialattacke'], ['seal', 'Siegel (Prüfung)']].map(([k, t]) => h('span', null, h('i', { class: `l-${k}` }), t))));
}

/** Zum eigenen Fortschritt der Klasse scrollen. */
function toProgress(c) {
  const root = document.querySelector('.st-tree');
  if (!root || !c) return;
  const k = ctx.g.classes[c];
  const id = view.focus && k.open && k.missing.length ? spot(branchOf(ctx.g, k.missing[0])) : `g:${c}`;
  const at = root.querySelector(`[data-id="${id}"]`);
  if (!at) return;
  const r = at.getBoundingClientRect();
  window.scrollTo({ top: Math.max(0, window.scrollY + r.top + r.height / 2 - window.innerHeight * 0.55), behavior: still() ? 'auto' : 'smooth' });
}

function pick(id) {
  const [kind, x] = id.split(':');
  if (!view.all && kind === 'g' && view.focus !== x) { view.focus = x; render(); toProgress(x); return; }
  openSheet(id);
}
/** Aus einer Liste direkt zur Leiter: Klasse zeigen und das Blatt öffnen. */
function jump(id) {
  const [kind, x] = id.split(':');
  const c = kind === 'g' ? x : classOf(x);
  if (!view.all && view.focus !== c) { view.focus = c; render(); }
  openSheet(id);
}

// ---------- Blatt ----------
function closeSheet() {
  const root = document.getElementById('dialog');
  root.hidden = true;
  root.replaceChildren();
  document.removeEventListener('keydown', onKey);
  document.querySelector('.st-n.sel')?.classList.remove('sel');
  view.sel = null;
}
function onKey(e) { if (e.key === 'Escape') closeSheet(); }

function openSheet(id) {
  const root = document.getElementById('dialog');
  document.removeEventListener('keydown', onKey);
  document.addEventListener('keydown', onKey);
  document.querySelector('.st-n.sel')?.classList.remove('sel');
  view.sel = id;
  document.querySelector(`.st-n[data-id="${id}"]`)?.classList.add('sel');
  const box = h('div', { class: 'dialog-box sheet st-sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'st-title' },
    sheet(id), h('button', { class: 'btn btn-ghost-line btn-block', type: 'button', onclick: closeSheet }, 'Schließen'));
  root.replaceChildren(h('div', { class: 'dialog-backdrop', onclick: closeSheet }), box);
  root.hidden = false;
  box.querySelector('.btn')?.focus({ preventScroll: true });
}

/** Entscheidung speichern, in der Klasse bleiben, neuen Titel vorstellen. */
function act(save, message) {
  const before = ctx.g;
  closeSheet();
  save();
  const g = ctx.state();
  toast(message(g));
  const c = CLASS_ORDER.find((x) => g.classes[x].titleIdx > before.classes[x].titleIdx);
  if (c) setTimeout(() => openSheet(`set:${c}:${g.classes[c].titleIdx}`), still() ? 0 : 320);
}
const now = () => new Date().toISOString();
const primary = (label, onclick) => h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick }, label);

const head = (c, eyebrow, title) => [h('span', { class: ['eyebrow', c && `st-ink c-${c}`] }, eyebrow), h('h2', { id: 'st-title' }, title)];

/** Name der Übung, mit ⓘ zum Aufklappen (Technik-Punkte und geprüfter Link). */
function withInfo(name, link) {
  if (!link || (!link.url && !link.points?.length)) return name;
  return h('details', { class: 'st-ex' }, h('summary', null, name, h('span', { class: 'i' }, ' ⓘ')),
    link.points?.length ? h('ul', { class: 'points' }, link.points.map((p) => h('li', null, p))) : null,
    link.url ? h('a', { href: link.url, target: '_blank', rel: 'noopener noreferrer', referrerpolicy: 'no-referrer' }, 'Technik ansehen ↗') : null);
}
const todo = (ok, goal, what) => h('li', { class: ok && 'done' }, h('span', { class: 'box', role: 'img', 'aria-label': ok ? 'geschafft' : 'offen' }, ok ? '✓' : ''), h('div', null, h('div', { class: 'st-num' }, goal), h('div', { class: 'st-what' }, what)));

function useRing(b) {
  const n = ctx.g.rings;
  return h('button', { class: 'btn btn-ghost-line btn-block', type: 'button', onclick: () => act(() => ctx.addGame('ringLog', { ladder: b.id, at: now() }), () => `Siegelring eingesetzt: ${nameOf(b.id)}`) }, `Siegelring bei ${nameOf(b.id)} einsetzen${n > 1 ? ` (${n})` : ''}`);
}

/** Leitern, die für den nächsten Titel fehlen, der Reihe nach zum Antippen. all = auch die fertigen zeigen. */
function hint(g, c, own = null, all = false) {
  const k = g.classes[c];
  if (!k.open || !k.missing.length) return null;
  const title = CLASSES[c].titles[k.stage + 1];
  const has = k.titleIdx >= k.stage + 2; // Titel aus der alten Regel
  const at = branchOf(g, k.missing.includes(own) ? own : k.missing[0]);
  const n = k.missing.length;
  return [
    h('h3', { class: 'st-h' }, has ? `Für Siegel ${ROMAN[k.stage]} ${n === 1 ? 'fehlt noch diese Leiter' : `fehlen noch ${n} Leitern`}` : `Für ${title} ${n === 1 ? 'fehlt noch diese Leiter' : `fehlen noch ${n} Leitern`}`),
    h('div', { class: 'st-list' }, k.missing.map((id, i) => goRow(branchOf(g, id), i + 1, i === 0)),
      all ? k.branches.filter((b) => !k.missing.includes(b.id)).map((b) => h('div', { class: 'st-go ok' }, h('span', { class: 'no', 'aria-hidden': 'true' }, '✓'), h('b', null, `${nameOf(b.id)}${b.lent ? ' (geliehen)' : ''}`))) : null),
    !view.all && at.ring ? useRing(at) : null,
  ];
}

function setSheet(c, idx) {
  const name = CLASSES[c].titles[idx - 1];
  return [head(c, 'Neuer Titel · neues Klassenset', name),
    h('div', { class: 'st-fig' }, ctx.pix(ctx.art?.figures[titleFigure(c, idx)], 3, name)),
    h('p', null, ctx.g.stand >= 3 ? 'Ab jetzt können Truhen Teile dieses Sets enthalten.' : 'Truhen enthalten Teile dieses Sets, sobald du Waffenträger bist.'),
    h('dl', { class: 'st-kv' }, SLOTS.map((s) => [h('dt', null, GEAR[s].name), h('dd', null, `${name}-${SET_PIECES[s]}`)])),
    h('p', { class: 'muted small' }, 'Alle 8 Teile: + 10 % Schaden und + 10 % XP.')];
}

function classSheet(g, c) {
  const cl = CLASSES[c];
  const k = g.classes[c];
  const rit = RITUALS[c];
  return [
    head(c, k.open ? 'Klasse' : 'Prüfung', k.open ? k.title : zum(c)),
    k.open
      ? hint(g, c, null, true) ?? h('p', null, 'Alle Prüfungen bestanden.')
      : h('ul', { class: 'st-todo' }, GATES[c].map((p) => todo(false, p.goal, withInfo(p.what, p.link ? LINKS[`root:${c}`] : null)))),
    k.open || view.all ? null : primary('Prüfung bestanden', () => act(() => ctx.setGame({ gates: { ...(S.game?.gates ?? {}), [c]: now() } }), () => `${zum(c)} bestanden`)),
    h('details', { class: 'st-more' }, h('summary', null, 'ⓘ Klasse im Überblick'),
      h('dl', { class: 'st-kv' },
        h('dt', null, 'Muskeln'), h('dd', null, `${GROUP_LABEL[cl.group]} · Level ${k.level} (${Math.round(k.into)} / ${k.need} XP)`),
        h('dt', null, 'Leitern'), h('dd', null, k.branches.map((b) => `${nameOf(b.id)} (${b.done} von ${b.max})`).join(' · ')),
        h('dt', null, 'Titel'), h('dd', null, cl.titles.map((t, i) => (k.titleIdx > i ? `✓ ${t}` : t)).join(' → ')),
        rit ? [h('dt', null, 'Ritual'), h('dd', null, rit.name)] : null)),
  ];
}

function sealSheet(g, id, i) {
  const b = branchOf(g, id);
  const c = classOf(id);
  const k = g.classes[c];
  const top = head(c, `${CLASSES[c].name} · ${nameOf(id)}`, `${ROMAN[i]}. Prüfung${b.seals > i ? ' bestanden ✓' : ''}`);
  if (b.seals > i) return [top, i >= k.stage ? hint(g, c, id) : h('p', null, `Titel: ${CLASSES[c].titles[i + 1]}`)];
  if (b.waits) return [top, h('p', null, 'Diese Leiter ist schon weiter und wartet auf die anderen.'), hint(g, c, id)];
  // Nur was zum Bestehen nötig ist: die Übungen zwischen dem vorigen und diesem Siegel.
  const L = LADDERS[id];
  const from = i > 0 ? sealStage(id, i - 1) : 0;
  const other = b.possible > i; // im Gym oder mit Pilates schon geschafft
  const items = L.stages.slice(from, sealStage(id, i)).map((st, j) => todo(other || b.done > from + j, stageGoal(id, from + j), withInfo(st.name, LINKS[`${id}/${st.id}`] ?? LINKS[`${id}/${st.id}@park`])));
  if (i === 0 && b.cross) items.push(todo(b.cross.ok, b.cross.name, `mindestens Level ${b.cross.level} beim ${CLASSES[b.cross.cls].name}`));
  const gym = Object.keys(GYM_BRANCH).find((x) => GYM_BRANCH[x] === id);
  return [
    top,
    b.lent ? h('p', null, 'Ein Siegelring ersetzt diese Prüfung gerade. Bestehst du sie selbst, öffnet sich auch das Talent.') : null,
    h('ul', { class: 'st-todo' }, items),
    gym && !b.ready ? h('p', { class: 'muted small' }, `Oder im Gym: ${i + 1}. Rekordziel ${EXERCISES[gym]?.name ?? ''}`) : null,
    b.ready
      ? primary('Prüfung ablegen', () => act(() => ctx.addGame('sealLog', { ladder: id, at: now() }), (n) => {
          const m = n.classes[c];
          return `${nameOf(id)}: ${ROMAN[i]}. Prüfung bestanden${m.stage <= i ? ` · noch ${m.missing.length} bis ${CLASSES[c].titles[i + 1]}` : ''}`;
        }))
      : h('p', { class: 'muted small' }, 'Die Haken setzen sich beim Training von selbst.'),
    b.ring && !b.ready ? useRing(b) : null,
  ];
}

function talentSheet(g, id, i) {
  const b = branchOf(g, id);
  const c = classOf(id);
  const t = b.talents[i];
  const free = g.classes[c].free;
  return [
    head(c, `${CLASSES[c].name} · ${nameOf(id)} · ${t.special ? 'Spezialattacke' : t.master ? 'Meistertalent' : `Talent ${i + 1}`}`, t.name),
    view.all ? null : h('p', { class: 'muted small' }, `Rang ${t.rank} von ${t.max} · ${plural(free, 'Punkt', 'Punkte')} frei`),
    t.special ? h('p', { class: 'small' }, `Lädt sich auf, wenn du ${nameOf(id)} trainierst. Ein Lauf gibt Mana für eine beliebige.`) : null,
    h('ul', { class: 'st-ranks' }, Array.from({ length: t.max }, (_, r) => h('li', { class: r + 1 === t.rank ? 'cur' : r === t.rank ? 'next' : null }, h('span', null, t.master ? '★' : `Rang ${r + 1}`), h('span', null, talentText(t, r + 1))))),
    t.can ? primary(t.rank ? `Rang ${t.rank + 1} setzen` : 'Punkt setzen', () => act(() => ctx.addGame('talentLog', { key: t.key, at: now() }), () => `${t.name}: Rang ${t.rank + 1}`)) : null,
    !t.can && !view.all && t.rank < t.max ? h('p', { class: 'muted small' }, free < 1 ? `Kein Punkt frei. Trainiere ${GROUP_LABEL[CLASSES[c].group]} bis zum nächsten Klassenlevel.` : 'Erst das Talent davor lernen.') : null,
  ];
}

function sheet(id) {
  const g = cur();
  const [kind, x, y] = id.split(':');
  if (kind === 'set') return setSheet(x, +y);
  if (kind === 'g') return classSheet(g, x);
  if (kind === 's') return sealSheet(g, x, +y);
  if (kind === 't') return talentSheet(g, x, +y);
  if (kind === 'p') {
    const t = PEASANT_TALENTS[+x];
    const on = g.talents.includes(t.id);
    return [head(null, `Bauern-Talent ${+x + 1} von 4`, t.name), h('p', null, t.text), on ? null : h('p', { class: 'muted small' }, `Kommt von selbst mit Level ${+x + 2}.`)];
  }
  if (kind === 'hub') {
    return [head(null, 'Stand · Knappe', 'Wegkreuzung'), h('p', null, 'Tippe auf eine Klasse und lege ihre Prüfung ab. Alle sechs sammeln schon seit dem ersten Training Erfahrung.'),
      h('details', { class: 'st-more' }, h('summary', null, 'ⓘ Sonderklassen'), h('dl', { class: 'st-kv' }, SPECIAL.map((s) => [h('dt', null, s.name), h('dd', null, `${s.classes.map((c) => CLASSES[c].name).join(' + ')} · ${s.bridge}${g.specials.some((q) => q.id === s.id) ? ' ✓' : ''}`)])))];
  }
  return [head(null, 'Start', 'Bauer'), h('p', null, g.stand >= 2 ? 'Hier hat deine Reise begonnen.' : 'Darüber liegen vier Bauern-Talente, je eins mit Level 2 bis 5. Hast du alle, wirst du Knappe und die sechs Klassen erscheinen.')];
}
