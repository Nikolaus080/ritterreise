// Tab „Fortschritt“: Wochenvolumen mit Zielband, Verlauf je Übung, Läufe, Rekorde, Monatsrückblick.
// Eigenes SVG, keine Bibliothek. Ruhig: kein Rot, keine Serien, keine Abzeichen.

import { h, svg, select, more, sections } from './dom.js';
import { ui, render } from './core.js';
import { S } from '../store.js';
import { MUSCLES, GROUPS, GROUP_ORDER, LOCATIONS } from '../catalog.js';
import { weeklyVolume, bandState, BAND, exerciseList, exerciseSeries, recentRecords, monthReview } from '../logic/stats.js';
import { weekStart, fmtDate, isRun, isStrength } from '../logic/misc.js';
import { pace, fmtPace, fmtKm, monthKm } from '../logic/runs.js';
import { sortSessions } from '../logic/history.js';
import { toast } from './dialog.js';
import { radar } from './adventure.js';
import { weeklyVolume as wv } from '../logic/stats.js';
import { gymGoals, GYM_LEVELS, DEFAULT_GYM_LEVEL, MAX_GOALS } from '../logic/gymgoals.js';
import { LADDERS } from '../catalog.js';
import { save } from '../store.js';
import { fmtNum, fmtLoad } from '../logic/loads.js';

const W = 340;
const H = 180;
const PAD = { l: 34, r: 10, t: 12, b: 22 };
const RANGES = { '12w': ['12 Wochen', 84], '6m': ['6 Monate', 183], all: ['Alles', null] };
const fmt1 = (v) => String(Math.round(v * 10) / 10).replace('.', ',');

function sinceFor(range, now) {
  const days = RANGES[range]?.[1];
  return days ? now.getTime() - days * 864e5 : 0;
}

function rangePick(key) {
  ui[key] ??= '12w';
  return h('div', { class: 'seg', role: 'group', 'aria-label': 'Zeitraum' },
    Object.entries(RANGES).map(([k, [label]]) =>
      h('button', { type: 'button', class: ['seg-btn', ui[key] === k && 'on'], 'aria-pressed': String(ui[key] === k), onclick: () => { ui[key] = k; render(); } }, label)));
}

/**
 * Linien-Diagramm. pts: [{ t, y, shape: 'dot'|'square'|'ring'|'triangle', info, mark? }] (mark = senkrechte Marke davor).
 * invert: kleiner ist besser (Pace).
 */
function lineChart(pts, { unit = '', invert = false, label = 'Verlauf', yFmt = fmt1 } = {}) {
  if (!pts.length) return h('p', { class: 'muted small' }, 'Noch keine Daten in diesem Zeitraum.');
  const ts = pts.map((p) => p.t);
  const ys = pts.map((p) => p.y);
  let t0 = Math.min(...ts);
  let t1 = Math.max(...ts);
  if (t0 === t1) { t0 -= 864e5; t1 += 864e5; }
  let y0 = Math.min(...ys);
  let y1 = Math.max(...ys);
  if (y0 === y1) { y0 -= 1; y1 += 1; }
  const span = y1 - y0;
  y0 = Math.max(0, y0 - span * 0.15);
  y1 += span * 0.15;
  const x = (t) => PAD.l + ((t - t0) / (t1 - t0)) * (W - PAD.l - PAD.r);
  const y = (v) => {
    const f = (v - y0) / (y1 - y0);
    return PAD.t + (invert ? f : 1 - f) * (H - PAD.t - PAD.b);
  };
  const segs = [];
  let cur = [];
  for (const p of pts) {
    if (p.mark && cur.length) { segs.push(cur); cur = []; }
    cur.push(p);
  }
  if (cur.length) segs.push(cur);
  const ticks = [y0, (y0 + y1) / 2, y1];
  const shape = (p) => {
    const cx = x(p.t);
    const cy = y(p.y);
    const tap = () => toast(p.info, { ms: 4000 });
    if (p.shape === 'square') return svg('rect', { x: cx - 4, y: cy - 4, width: 8, height: 8, class: 'pt', tabindex: 0, role: 'button', 'aria-label': p.info, onclick: tap });
    if (p.shape === 'triangle') return svg('path', { d: `M${cx} ${cy - 5}L${cx + 5} ${cy + 4}H${cx - 5}Z`, class: 'pt', tabindex: 0, role: 'button', 'aria-label': p.info, onclick: tap });
    if (p.shape === 'ring') return svg('circle', { cx, cy, r: 4, class: 'pt pt-ring', tabindex: 0, role: 'button', 'aria-label': p.info, onclick: tap });
    return svg('circle', { cx, cy, r: 4.5, class: 'pt', tabindex: 0, role: 'button', 'aria-label': p.info, onclick: tap });
  };
  const el = svg('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart', role: 'img', 'aria-label': label },
    ticks.map((v) => [
      svg('line', { x1: PAD.l, x2: W - PAD.r, y1: y(v), y2: y(v), class: 'grid' }),
      svg('text', { x: PAD.l - 4, y: y(v) + 4, class: 'axis', 'text-anchor': 'end' }, yFmt(v)),
    ]),
    svg('text', { x: PAD.l, y: H - 6, class: 'axis' }, fmtDate(new Date(t0).toISOString())),
    svg('text', { x: W - PAD.r, y: H - 6, class: 'axis', 'text-anchor': 'end' }, fmtDate(new Date(t1).toISOString())),
    pts.filter((p) => p.mark).map((p) => svg('line', { x1: x(p.t) - 3, x2: x(p.t) - 3, y1: PAD.t, y2: H - PAD.b, class: 'mark' })),
    segs.map((s) => svg('polyline', { points: s.map((p) => `${x(p.t)},${y(p.y)}`).join(' '), class: 'line' })),
    segs.map((s) => s.at(-1)?.label ? svg('text', { x: Math.min(W - PAD.r, x(s.at(-1).t)), y: y(s.at(-1).y) - 8, class: 'axis lbl', 'text-anchor': 'end' }, s.at(-1).label) : null),
    pts.map(shape),
  );
  return h('div', { class: 'chart-wrap' }, el, unit ? h('span', { class: 'muted small' }, unit) : null);
}

// ---------- ① Wochenvolumen ----------

function volumeCard(now) {
  ui.volWeek ??= 0;
  const d = new Date(weekStart(now));
  d.setDate(d.getDate() + 7 * ui.volWeek);
  const vol = weeklyVolume(S.sessions, d);
  const max = Math.max(BAND[1] + 4, ...Object.values(vol));
  const bar = (m) => {
    const v = vol[m];
    const st = bandState(v);
    return h('div', { class: 'vbar-row' },
      h('span', { class: 'vbar-name' }, MUSCLES[m].name),
      h('span', { class: 'vbar', 'aria-hidden': 'true' },
        h('span', { class: 'vbar-band' }),
        h('span', { class: ['vbar-fill', `vb-${st}`], dataset: { w: Math.round((v / max) * 100) } })),
      h('span', { class: 'vbar-val' }, `${Math.round(v)}${st === 'im' ? ' ✓' : ''}`));
  };
  const card = h('section', { class: 'card' },
    h('div', { class: 'inline between' },
      h('h2', { class: 'card-title' }, 'Wochenvolumen'),
      h('div', { class: 'inline' },
        h('button', { class: 'icon-btn small', type: 'button', 'aria-label': 'Woche davor', onclick: () => { ui.volWeek--; render(); } }, '‹'),
        h('span', { class: 'small' }, ui.volWeek === 0 ? 'diese Woche' : `ab ${fmtDate(d.toISOString())}`),
        h('button', { class: 'icon-btn small', type: 'button', disabled: ui.volWeek >= 0, 'aria-label': 'Woche danach', onclick: () => { ui.volWeek++; render(); } }, '›'))),
    h('p', { class: 'muted small' }, `Ziel: ${BAND[0]}–${BAND[1]} harte Sätze je Muskel (helles Band).`),
    GROUP_ORDER.map((g) => {
      const ms = Object.keys(MUSCLES).filter((m) => MUSCLES[m].group === g);
      return h('div', { class: 'vgroup' }, h('span', { class: 'eyebrow' }, GROUPS[g].name), ms.map(bar));
    }),
    more('volumen-hilfe', 'Was zählt als harter Satz?', h('p', { class: 'muted small' }, 'Sätze mit höchstens 3 Wiederholungen in Reserve (RIR ≤ 3). Der Hauptmuskel zählt 1, Hilfsmuskeln zählen ½.')),
  );
  // Breiten über CSS-Variablen setzen geht wegen CSP nicht inline; daher per JS nach dem Bauen.
  queueMicrotask(() => {
    for (const f of card.querySelectorAll('.vbar-fill')) f.style.width = `${f.dataset.w}%`;
    for (const b of card.querySelectorAll('.vbar-band')) {
      b.style.left = `${(BAND[0] / max) * 100}%`;
      b.style.width = `${((BAND[1] - BAND[0]) / max) * 100}%`;
    }
  });
  return card;
}

// ---------- ② Verlauf je Übung ----------

const SHAPE = { home: 'dot', park: 'ring', gym: 'square', pilates: 'triangle' };

function exerciseCard(now) {
  const list = exerciseList(S.sessions);
  if (!list.length) return null;
  if (!list.some((x) => x.key === ui.exKey)) ui.exKey = list[0].key;
  const series = exerciseSeries(S.sessions, ui.exKey, sinceFor(ui.exRange ?? '12w', now));
  const pts = series.map((p, i) => ({
    t: Date.parse(p.at),
    y: p.value,
    shape: SHAPE[p.location] ?? 'dot',
    mark: i > 0 && p.stage !== series[i - 1].stage,
    label: i === series.length - 1 || series[i + 1]?.stage !== p.stage ? p.stageName : '',
    info: `${fmtDate(p.at)} · ${p.stageName} · ${p.sets}${p.kg > 0 ? ` @ ${p.loadMode === 'band' ? fmtLoad(p.kg, 'band') : `${fmt1(p.kg)} kg`}` : ''} · ${LOCATIONS[p.location] ?? ''}`,
  }));
  const unit = series[0]?.estimated ? 'kg, geschätztes 1RM' : series[0]?.unit === 's' ? 'Sekunden, bester Satz' : 'Wdh., bester Satz';
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Verlauf je Übung'),
    select({ value: ui.exKey, label: 'Übung', options: list.map((x) => ({ value: x.key, label: x.name })), onChange: (v) => { ui.exKey = v; render(); } }),
    rangePick('exRange'),
    lineChart(pts, { unit, label: 'Verlauf der gewählten Übung' }),
    more('verlauf-hilfe', 'Zeichen im Diagramm', h('p', { class: 'muted small' }, 'Punkt = zuhause, Ring = Park, Quadrat = Gym, Dreieck = Pilates. Senkrechte Linie = neue Stufe. Antippen zeigt Details.')));
}

// ---------- ③ Läufe ----------

function runCard(now) {
  const runs = sortSessions(S.sessions).filter(isRun);
  if (!runs.length) return null;
  const since = sinceFor(ui.runRange ?? '12w', now);
  const inRange = runs.filter((r) => Date.parse(r.endedAt) >= since).reverse();
  const easy = inRange.filter((r) => r.runType === 'easy' && r.talk && pace(r.durationSec, r.distanceM));
  const easyPts = easy.map((r) => ({ t: Date.parse(r.endedAt), y: pace(r.durationSec, r.distanceM) / 60, info: `${fmtDate(r.endedAt)} · ${fmtKm(r.distanceM)} · ${fmtPace(pace(r.durationSec, r.distanceM))}` }));
  const iv = inRange.filter((r) => r.runType === 'intervals' && r.intervals?.avgSec);
  const dists = [...new Set(iv.map((r) => r.intervals.distanceM))];
  ui.ivDist = dists.includes(ui.ivDist) ? ui.ivDist : dists[0];
  const ivPts = iv.filter((r) => r.intervals.distanceM === ui.ivDist).map((r) => ({ t: Date.parse(r.endedAt), y: r.intervals.avgSec, info: `${fmtDate(r.endedAt)} · ${r.intervals.count} × ${r.intervals.distanceM} m · Ø ${r.intervals.avgSec} s` }));
  const paceFmt = (v) => fmtPace(v * 60).replace(' /km', '');
  return h('section', { class: 'card' },
    h('div', { class: 'inline between' }, h('h2', { class: 'card-title' }, 'Laufen'), h('span', { class: 'small' }, `${fmtKm(monthKm(S.sessions, now) * 1000)} diesen Monat`)),
    rangePick('runRange'),
    h('h3', { class: 'h-small' }, 'Locker (Sprechen möglich), Pace'),
    lineChart(easyPts, { unit: 'min/km, oben ist schneller', invert: true, label: 'Pace der lockeren Läufe', yFmt: paceFmt }),
    iv.length ? [
      h('h3', { class: 'h-small' }, 'Intervalle, Ø Zeit je Intervall'),
      dists.length > 1 ? select({ value: ui.ivDist, label: 'Intervall-Strecke', options: dists.map((m) => ({ value: m, label: `${m} m` })), onChange: (v) => { ui.ivDist = Number(v); render(); } }) : null,
      lineChart(ivPts, { unit: `Sekunden je ${ui.ivDist} m, oben ist schneller`, invert: true, label: 'Intervallzeiten' }),
    ] : null,
    h('ul', { class: 'history' }, runs.slice(0, 12).map((r) =>
      h('li', null,
        h('span', { class: 'tag tag-soft' }, r.runType === 'intervals' ? 'Intervall' : 'Locker'),
        h('span', null, `${fmtDate(r.endedAt)} · ${r.planned === false ? 'freiwillig' : 'geplant'}`),
        h('span', { class: 'muted' }, `${Math.round(r.durationSec / 60)} Min.${r.distanceM ? ` · ${fmtKm(r.distanceM)} · ${fmtPace(pace(r.durationSec, r.distanceM))}` : ''}`)))));
}

// ---------- Rekorde und Rückblick ----------

function reviewCard(now) {
  const m = monthReview(S.sessions, S.meta.levelLog, now);
  const recs = recentRecords(S.sessions, now.getTime() - 90 * 864e5).slice(0, 8);
  const recLine = (r) => h('li', null,
    h('span', { class: 'tag tag-soft' }, r.type === 'stage' ? 'Stufe' : r.type === 'kg' ? 'Gewicht' : r.type === 'hold' ? 'Halten' : 'Wdh.'),
    h('span', null, `${r.name}: ${r.text}`),
    h('span', { class: 'muted' }, fmtDate(r.at)));
  const total = S.sessions.filter(isStrength).length;
  const parts = [];
  if (m.strength) parts.push(`${m.strength} Krafteinheiten`);
  if (m.runs) parts.push(`${m.runs} Läufe (${fmt1(m.km)} km)`);
  for (const u of m.levelUps) parts.push(`${u.name} Stufe ${u.from} → ${u.to}`);
  if (m.records) parts.push(`${m.records} Rekorde`);
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Letzte 30 Tage'),
    h('p', null, parts.length ? parts.join(' · ') : 'Noch nichts eingetragen.'),
    recs.length
      ? [h('h3', { class: 'h-small' }, 'Rekorde (90 Tage)'),
         h('ul', { class: 'history' }, recs.slice(0, 3).map(recLine)),
         recs.length > 3 ? more('rekorde', `${recs.length - 3} weitere Rekorde`, h('ul', { class: 'history' }, recs.slice(3).map(recLine))) : null]
      : null,
    h('p', { class: 'muted small' }, `Insgesamt ${total} Krafteinheiten.`));
}

// ---------- Gym-Rekordziele (9.4) ----------

const goalKg = (id, kg) => (id === 'dips-station' || id === 'klimmzug-schulterbreit' ? (kg > 0 ? `+ ${fmtNum(kg)} kg` : 'ohne Zusatzgewicht') : `${fmtNum(kg)} kg`);

function gymGoalCard() {
  const places = S.plan.places ?? [];
  const goals = gymGoals(S.sessions, S.plan);
  const used = goals.filter((g) => g.history.length);
  if (!used.length && !places.includes('gym')) return null;
  const game = !!S.plan.game;
  const level = S.plan.gymLevel ?? DEFAULT_GYM_LEVEL;
  const setLevel = (v) => { S.plan = { ...S.plan, gymLevel: v }; save('plan'); render(); };
  const item = (g) => {
    const seals = h('span', { class: 'gg-seals', 'aria-label': `${g.reached.length} von ${MAX_GOALS} Zielen` },
      Array.from({ length: MAX_GOALS }, (_, k) => h('span', { class: ['gg-seal', k < g.reached.length && 'on'] })));
    const fill = h('div', { class: 'gg-fill' });
    fill.style.width = `${Math.round(g.progress * 100)}%`;
    const best = g.last ? `zuletzt ${goalKg(g.id, g.last.kg)} × ${g.last.reps}` : '';
    return h('li', { class: 'gg-item' },
      h('div', { class: 'gg-top' }, h('span', { class: 'gg-name' }, g.name), seals),
      g.goal
        ? [
            h('span', { class: 'small' }, `Ziel ${g.goal.n}: ${goalKg(g.id, g.goal.kg)} × ${g.goal.reps} Wdh. oder gleichwertig · ${best}`),
            h('div', { class: 'gg-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(g.progress * 100), 'aria-label': `${g.name}: Weg zu Ziel ${g.goal.n}` }, fill),
          ]
        : h('span', { class: 'small ok-text' }, `Alle ${MAX_GOALS} Ziele geschafft · ${best}`),
      game ? h('span', { class: 'muted small' }, `zählt für den Ast ${LADDERS[g.ladder]?.name ?? g.ladder}${g.goal ? `: Ziel ${g.goal.n} bricht Siegel ${g.goal.n}` : ''}`) : null);
  };
  return h('section', { class: 'card' },
    h('h2', { class: 'card-title' }, 'Gym-Rekordziele'),
    h('div', { class: 'se-block' },
      h('span', { class: 'se-label' }, 'Deine Erfahrung beim Start'),
      h('div', { class: 'seg', role: 'group', 'aria-label': 'Erfahrung' },
        GYM_LEVELS.map((l) => h('button', { type: 'button', class: ['seg-btn', level === l.id && 'on'], 'aria-pressed': String(level === l.id), onclick: () => setLevel(l.id) }, l.name))),
      h('span', { class: 'muted small' }, GYM_LEVELS.find((l) => l.id === level)?.text ?? '')),
    used.length ? h('ul', { class: 'gg-list' }, used.map(item)) : null,
    goals.length > used.length
      ? h('p', { class: 'muted small' }, `${used.length ? 'Noch ohne Gym-Einheit' : 'Ziele erscheinen nach der ersten Gym-Einheit mit'}: ${goals.filter((g) => !g.history.length).map((g) => g.name).join(', ')}.`)
      : null,
    more('gymziele-hilfe', 'So entstehen die Ziele', h('p', { class: 'muted small' }, 'Jedes Ziel liegt ein Stück über deiner letzten Leistung, Richtwert 6–10 Wochen. Wiederholungen in Reserve zählen mit: 6 Wdh. mit RIR 2 gelten wie 8. Nach je 2 Zielen werden die Schritte kleiner.')));
}

/** Bei „Spiel aus“: Netzdiagramm aus harten Sätzen je Muskelgruppe der letzten 4 Wochen (Konsistenz A1). */
function groupRadar(now) {
  const sum = Object.fromEntries(GROUP_ORDER.map((g) => [g, 0]));
  for (let i = 0; i < 4; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - 7 * i);
    for (const [m, v] of Object.entries(wv(S.sessions, d))) sum[MUSCLES[m].group] += v;
  }
  const vals = GROUP_ORDER.map((g) => sum[g]);
  return h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Harte Sätze je Muskelgruppe (4 Wochen)'),
    radar(vals, GROUP_ORDER.map((g) => GROUPS[g].name), Math.max(10, ...vals)));
}

const PARTS = [
  { id: 'ueberblick', label: 'Überblick' },
  { id: 'muskeln', label: 'Muskeln' },
  { id: 'uebungen', label: 'Übungen' },
  { id: 'laufen', label: 'Laufen' },
];

export function renderProgress() {
  const now = new Date();
  const empty = !S.sessions.length;
  const part = empty ? null : ui.progPart;
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'title-block' }, h('h1', null, 'Fortschritt')),
    empty ? h('p', { class: 'muted' }, 'Nach der ersten Einheit erscheinen hier Volumen, Verläufe und Rekorde.') : null,
    empty ? null : sections('Bereich im Fortschritt', PARTS, ui.progPart, (id) => { ui.progPart = id; render(); }),
    part === 'ueberblick' ? [reviewCard(now), S.plan.game ? null : groupRadar(now)] : null,
    part === 'muskeln' ? volumeCard(now) : null,
    part === 'uebungen' ? [exerciseCard(now), gymGoalCard()] : null,
    part === 'laufen' ? runCard(now) ?? h('p', { class: 'muted' }, 'Noch kein Lauf eingetragen. Das geht im Tab „Heute“.') : null,
  );
}
