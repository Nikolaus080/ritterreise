// Laufende Einheit: Sätze eintragen, Pausen- und Halte-Timer, Umstufen.

import { h, stepper, select } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { unitById, LOCATIONS, LADDERS } from '../plan.js';
import { restFor } from '../logic/resolve.js';
import { fmtNum } from '../logic/loads.js';
import { HOLD_TOTAL_SECONDS, HOLD_MAX_SETS } from '../logic/progression.js';
import { slotLoads, nextSetLabel, rebuildSlot, finishSession, discardSession, setLadderLevel } from '../session.js';
import { startRest, stopRest, holdTimer } from './timers.js';
import { ask, choose } from './dialog.js';
import { setAwake } from '../device.js';

const MAX_SETS = 8;
const persist = () => save('active');

function rangeText(sl) {
  const u = sl.mode === 'time' ? ' s' : ' Wdh.';
  const [a, b] = sl.setsRange;
  return `${a === b ? a : `${a}–${b}`} × ${sl.range[0]}–${sl.range[1]}${u}${sl.perSide ? ' pro Seite' : ''}`;
}

function propagateKg(sl, i) {
  for (let j = i + 1; j < sl.sets.length; j++) if (!sl.sets[j].done) sl.sets[j].kg = sl.sets[i].kg;
}

function toggleDone(sl, idx, i) {
  const set = sl.sets[i];
  set.done = !set.done;
  if (set.done) {
    propagateKg(sl, i);
    startRest(restFor(sl, S.settings), nextSetLabel(idx));
  }
  persist();
  render();
}

async function runHold(sl, idx, i) {
  const secs = await holdTimer({ title: `${sl.label} · ${sl.name}`, target: sl.targetValue });
  if (secs == null) return;
  sl.sets[i].value = secs;
  if (!sl.sets[i].done) toggleDone(sl, idx, i);
  else {
    persist();
    render();
  }
}

async function changeLevel(sl, idx, level) {
  const stage = LADDERS[sl.ladder].stages[level - 1];
  const hasDone = sl.sets.some((s) => s.done);
  const ok = await ask(
    `Stufe ${level}: ${stage.name}`,
    `${sl.ladderName} auf Stufe ${level} setzen? Gilt ab sofort.${hasDone ? ' Die schon eingetragenen Sätze dieser Übung werden verworfen.' : ''}`,
    { ok: 'Umstufen' },
  );
  if (!ok || !S.active) return;
  setLadderLevel(sl.ladder, level, 'manuell', { location: S.active.location, rucksack: S.active.rucksack });
  rebuildSlot(idx);
  persist();
  render();
}

function setRow(sl, idx, i) {
  const set = sl.sets[i];
  const loads = slotLoads(sl);
  const n = i + 1;
  return h(
    'div',
    { class: ['set-row', set.done && 'done'] },
    h('span', { class: 'set-no' }, String(n)),
    stepper({
      value: set.value,
      max: 999,
      label: `Satz ${n} ${sl.mode === 'time' ? 'Sekunden' : 'Wiederholungen'}`,
      onChange: (v) => {
        set.value = v;
        persist();
      },
    }),
    loads.length > 1
      ? select({
          value: set.kg,
          cls: 'kg',
          label: `Satz ${n} Gewicht in kg`,
          options: loads.map((l) => ({ value: l.kg, label: fmtNum(l.kg) })),
          onChange: (v) => {
            set.kg = Number(v);
            propagateKg(sl, i);
            persist();
            render();
          },
        })
      : null,
    select({
      value: set.rir,
      cls: 'rir',
      label: `Satz ${n} RIR, Wiederholungen in Reserve`,
      options: [0, 1, 2, 3, 4].map((r) => ({ value: r, label: String(r) })),
      onChange: (v) => {
        set.rir = Number(v);
        persist();
      },
    }),
    sl.mode === 'time'
      ? h('button', { class: 'icon-btn play', type: 'button', 'aria-label': `Satz ${n} mit Halte-Timer`, onclick: () => runHold(sl, idx, i) }, '▶')
      : null,
    h(
      'button',
      {
        class: ['icon-btn', 'check', set.done && 'on'],
        type: 'button',
        'aria-pressed': String(!!set.done),
        'aria-label': set.done ? `Satz ${n} wieder öffnen` : `Satz ${n} eintragen`,
        onclick: () => toggleDone(sl, idx, i),
      },
      '✓',
    ),
  );
}

function setsHeader(sl) {
  const weighted = slotLoads(sl).length > 1;
  return h(
    'div',
    { class: 'set-row set-head', 'aria-hidden': 'true' },
    h('span', { class: 'set-no' }, '#'),
    h('span', { class: 'col-val' }, sl.mode === 'time' ? 'Sekunden' : 'Wdh.'),
    weighted ? h('span', { class: 'col-kg' }, 'kg') : null,
    h('span', { class: 'col-rir' }, 'RIR'),
    sl.mode === 'time' ? h('span', { class: 'col-btn' }) : null,
    h('span', { class: 'col-btn' }),
  );
}

function restControl(sl) {
  const cur = restFor(sl, S.settings);
  const set = (v) => {
    S.settings.restBySlot = { ...S.settings.restBySlot, [sl.slotId]: Math.max(15, Math.min(600, v)) };
    save('settings');
    render();
  };
  return h(
    'div',
    { class: 'rest-ctl' },
    h('span', { class: 'muted small' }, `Pause ${cur} s`),
    h('button', { class: 'icon-btn small', type: 'button', 'aria-label': 'Pause dieser Übung 15 Sekunden kürzer', onclick: () => set(cur - 15) }, '−'),
    h('button', { class: 'icon-btn small', type: 'button', 'aria-label': 'Pause dieser Übung 15 Sekunden länger', onclick: () => set(cur + 15) }, '+'),
  );
}

function addSet(sl) {
  if (sl.sets.length >= MAX_SETS) return;
  const last = sl.sets.at(-1) ?? { value: sl.targetValue, kg: 0, rir: 2 };
  sl.sets.push({ value: last.value, kg: last.kg, rir: last.rir, done: false });
  persist();
  render();
}

function removeSet(sl) {
  if (sl.sets.length > 1 && !sl.sets.at(-1).done) {
    sl.sets.pop();
    persist();
    render();
  }
}

function slotCard(sl, idx) {
  const done = sl.sets.filter((s) => s.done).length;
  const skillHold = sl.mode === 'time' && sl.kind === 'skill';
  return h(
    'section',
    { class: ['card', 'ex', done && done === sl.sets.length && 'complete'], id: `slot-${sl.slotId}` },
    h(
      'div',
      { class: 'ex-head' },
      h('span', { class: 'tag' }, sl.label),
      h('div', { class: 'ex-title' }, h('h3', null, sl.name), h('p', { class: 'muted small' }, [sl.hint, rangeText(sl)].filter(Boolean).join(' · '))),
    ),
    sl.ladder
      ? h(
          'div',
          { class: 'ladder-row' },
          h('button', { class: 'icon-btn small', type: 'button', disabled: sl.level <= 1, 'aria-label': 'Eine Stufe tiefer', onclick: () => changeLevel(sl, idx, sl.level - 1) }, '‹'),
          h('span', { class: 'small' }, `${sl.ladderName} · Stufe ${sl.level} von ${sl.maxLevel}${sl.target ? ` · Ziel ${sl.target} s` : ''}`),
          h('button', { class: 'icon-btn small', type: 'button', disabled: sl.level >= sl.maxLevel, 'aria-label': 'Eine Stufe höher', onclick: () => changeLevel(sl, idx, sl.level + 1) }, '›'),
        )
      : null,
    sl.tempo ? h('p', { class: 'badge' }, 'Tempo: 3 s absenken oder Pause in der Dehnung') : null,
    h('p', { class: 'target' }, sl.targetText),
    skillHold ? h('p', { class: 'muted small' }, `Sätze mit 50–80 % deiner Maximalzeit, zusammen etwa ${HOLD_TOTAL_SECONDS} s, höchstens ${HOLD_MAX_SETS} Sätze.`) : null,
    sl.kind === 'skill' && !skillHold ? h('p', { class: 'muted small' }, 'Skill: saubere Technik, RIR ≥ 2, nie bis zum Versagen.') : null,
    h('div', { class: 'sets' }, setsHeader(sl), sl.sets.map((_, i) => setRow(sl, idx, i))),
    h(
      'div',
      { class: 'ex-foot' },
      sl.sets.length < MAX_SETS ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => addSet(sl) }, '+ Satz') : null,
      sl.sets.length > 1 && !sl.sets.at(-1).done ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => removeSet(sl) }, '− Satz') : null,
      restControl(sl),
    ),
  );
}

async function finish() {
  const a = S.active;
  const done = a.slots.reduce((n, sl) => n + sl.sets.filter((s) => s.done).length, 0);
  const total = a.slots.reduce((n, sl) => n + sl.sets.length, 0);
  if (!done) {
    const ok = await ask('Noch kein Satz eingetragen', 'Einheit ohne Speichern verwerfen?', { ok: 'Verwerfen', danger: true });
    if (ok) end(null);
    return;
  }
  const v = await choose('Einheit beenden?', `${done} von ${total} Sätzen eingetragen. Offene Sätze werden nicht gespeichert.`, [
    { label: 'Weiter trainieren', value: null },
    { label: 'Speichern', value: 'save', kind: 'primary' },
  ]);
  if (v !== 'save') return;
  end(finishSession());
}

function end(session) {
  if (!session) discardSession();
  stopRest();
  setAwake('workout', false);
  ui.screen = session ? 'summary' : null;
  ui.summaryId = session?.id ?? null;
  window.scrollTo(0, 0);
  render();
}

async function discard() {
  const ok = await ask('Einheit verwerfen?', 'Alle Sätze dieser Einheit gehen verloren.', { ok: 'Verwerfen', danger: true });
  if (ok) end(null);
}

export function renderWorkout() {
  const a = S.active;
  const unit = unitById(a.unit);
  const mins = Math.max(0, Math.round((Date.now() - Date.parse(a.startedAt)) / 60000));
  const done = a.slots.reduce((n, sl) => n + sl.sets.filter((s) => s.done).length, 0);
  const total = a.slots.reduce((n, sl) => n + sl.sets.length, 0);
  const place = `${LOCATIONS[a.location]}${a.location === 'park' ? (a.rucksack ? ' mit Rucksack' : ', ohne Gewicht') : ''}`;

  // Skill zuerst, dann Hypertrophie; Supersatz-Partner zusammen.
  const blocks = [];
  a.slots.forEach((sl, idx) => {
    const card = slotCard(sl, idx);
    const prev = blocks.at(-1);
    if (sl.group && prev?.group === sl.group) prev.cards.push(card);
    else blocks.push({ group: sl.group, kind: sl.kind, cards: [card] });
  });
  const skill = blocks.filter((b) => b.kind === 'skill');
  const rest = blocks.filter((b) => b.kind !== 'skill');
  const blockEl = (b) =>
    b.group && b.cards.length > 1
      ? h('div', { class: 'superset' }, h('div', { class: 'superset-label small' }, `Supersatz ${b.group}: abwechselnd, Pause dazwischen`), b.cards)
      : b.cards;

  return h(
    'div',
    { class: 'page workout' },
    h(
      'header',
      { class: 'wk-head' },
      h('div', null, h('div', { class: 'muted small' }, `${place} · seit ${mins} Min. · ${done}/${total} Sätze`), h('h1', null, `Einheit ${a.unit}`), h('div', { class: 'muted small' }, unit.title)),
      h('button', { class: 'btn btn-primary', type: 'button', onclick: finish }, 'Beenden'),
    ),
    h('h2', { class: 'section-title' }, 'Skill · frisch und sauber'),
    skill.map(blockEl),
    h('h2', { class: 'section-title' }, 'Hypertrophie · RIR 1–2'),
    rest.map(blockEl),
    h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: finish }, 'Einheit beenden'),
    h('button', { class: 'btn btn-ghost btn-block danger-text', type: 'button', onclick: discard }, 'Einheit verwerfen'),
  );
}
