// Laufende Einheit: eine Übung aufgeklappt, Satz eintragen, Timer, Einstufung beim ersten Mal.

import { h, svg, stepper, select, more } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { LOCATIONS, LADDERS, optionName } from '../catalog.js';
import { WARMUP } from '../splits.js';
import { restFor } from '../logic/resolve.js';
import { fmtNum, fmtLoad, BAND_LEVELS } from '../logic/loads.js';
import { PILATES, QUALITY } from '../logic/pilates.js';
import { fmtClock, isoWeek, weekStart } from '../logic/misc.js';
import { RITUALS, VOWS, vowInfo, vowProgress, activeRitual, ritualApplies, ritualOutcome, runes, lastArmSet } from '../logic/rituals.js';
import { gameState } from './adventure.js';
import { HOLD_TOTAL_SECONDS, HOLD_MAX_SETS } from '../logic/progression.js';
import {
  slotLoads, nextIndex, nextSetLabel, rebuildSlot, finishSession, discardSession, setLadderLevel,
  submitTest, skipTest, retest, testLevelSpec, slotDef, swapOptions,
} from '../session.js';
import { infoButton } from './info.js';
import { startRest, stopRest, holdTimer } from './timers.js';
import { ask, choose, toast } from './dialog.js';
import { setAwake } from '../device.js';

const MAX_SETS = 8;
const persist = () => save('active');
let scrollToFocus = false;

const unitOf = (sl) => (sl.mode === 'time' ? ' s' : ' Wdh.');

function rangeText(sl) {
  const [a, b] = sl.setsRange;
  return `${a === b ? a : `${a}–${b}`} × ${sl.range[0]}–${sl.range[1]}${unitOf(sl)}${sl.perSide ? ' pro Seite' : ''}`;
}

function setSummary(sl, s) {
  const kg = slotLoads(sl).length > 1 ? ` · ${sl.loadMode === 'band' ? BAND_LEVELS[s.kg - 1] : fmtLoad(s.kg)}` : '';
  const quality = s.done && s.quality ? ` · ${QUALITY[s.quality]}` : '';
  return `${s.value}${unitOf(sl)}${kg} · RIR ${s.rir >= 4 ? '4+' : s.rir}${quality}`;
}

const checkIcon = () =>
  svg('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svg('polyline', { points: '5 12 10 17 19 7' }));

const chevron = () =>
  svg('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svg('polyline', { points: '9 5 16 12 9 19' }));

/** Auswahl-Knöpfe (Gewicht, RIR). options: [{ value, label }] */
function chips({ options, value, onPick, label, cls = '' }) {
  return h(
    'div',
    { class: ['chips', cls], role: 'group', 'aria-label': label },
    options.map((o) =>
      h('button', { type: 'button', class: ['chip', o.value === value && 'on'], 'aria-pressed': String(o.value === value), onclick: () => onPick(o.value) }, o.label),
    ),
  );
}

/** Gewichts-Auswahl: bis 6 Lasten als Knöpfe, sonst die Nachbarn plus Liste mit allen. */
function kgPicker(loads, value, onPick, label, loadMode = null) {
  if (loadMode === 'band') return chips({ options: loads.map((l) => ({ value: l.kg, label: BAND_LEVELS[l.kg - 1] })), value, onPick, label, cls: 'chips-2' });
  const opts = loads.map((l) => ({ value: l.kg, label: `${fmtNum(l.kg)} kg` }));
  if (opts.length <= 6) return chips({ options: opts, value, onPick, label, cls: 'chips-kg' });
  const i = Math.max(0, loads.findIndex((l) => l.kg === value));
  const from = Math.max(0, Math.min(i - 1, opts.length - 4));
  const near = opts.slice(from, from + 4);
  return h(
    'div',
    { class: 'kg-wrap' },
    chips({ options: near, value, onPick, label, cls: 'chips-kg4' }),
    select({ value, label: `${label}: alle Lasten`, cls: 'sel-all', options: opts.map((o) => ({ value: o.value, label: o.label })), onChange: (v) => onPick(Number(v)) }),
  );
}

const QUALITY_OPTIONS = Object.entries(QUALITY).map(([value, label]) => ({ value, label }));

const RIR_OPTIONS = [0, 1, 2, 3, 4].map((r) => ({ value: r, label: r === 4 ? '4+' : String(r) }));

function focusSlot(idx) {
  const a = S.active;
  a.focus = a.slots[idx].slotId;
  scrollToFocus = true;
  persist();
  render();
}

function logSet(sl, idx, i) {
  const a = S.active;
  const set = sl.sets[i];
  set.done = true;
  set.at = new Date().toISOString();
  for (let j = i + 1; j < sl.sets.length; j++) if (!sl.sets[j].done) sl.sets[j].kg = set.kg;
  sl.edit = null;
  if (set.quality && a.ritual?.cls === 'ritter') set.clean = set.quality === 'sauber';
  const monk = a.ritual?.cls === 'moench';
  if (monk) a.ritual.rests = (a.ritual.rests ?? 0) + 1;
  startRest(restFor(sl, S.settings), nextSetLabel(idx), monk ? { breath: true, onBreath: () => { if (S.active?.ritual) { S.active.ritual.breaths = (S.active.ritual.breaths ?? 0) + 1; persist(); } } } : {});
  const n = nextIndex(idx);
  if (n >= 0 && n !== idx) {
    a.focus = a.slots[n].slotId;
    scrollToFocus = true;
  }
  persist();
  render();
}

async function runHold(sl, idx, set, onDone) {
  const mage = S.active?.ritual?.cls === 'magier' && ritualApplies('magier', sl);
  const secs = await holdTimer({ title: `${sl.label} · ${sl.name}`, target: sl.targetValue, runes: mage });
  if (secs == null) return;
  set.value = secs;
  onDone();
}

// ---------------- Rituale (9.8) ----------------

/** Aktives Ritual der Einheit einmal beim Öffnen festlegen (Klasse des Charakternamens). */
function ensureRitual(a) {
  if (a.ritual !== undefined) return;
  let cls = null;
  try {
    cls = S.plan?.game ? activeRitual(gameState()) : null;
  } catch (e) {
    console.error(e);
  }
  a.ritual = cls ? { cls, rests: 0, breaths: 0 } : null;
  persist();
}

function ritualChip(on, label, onToggle) {
  return h('button', { type: 'button', class: ['ritual-chip', on && 'on'], 'aria-pressed': String(!!on), onclick: onToggle }, on ? `✦ ${label}` : label);
}

/** Ritual-Teil im Satz-Editor. */
function setRitual(sl, i) {
  const cls = S.active?.ritual?.cls;
  if (!cls || !ritualApplies(cls, sl)) return null;
  const set = sl.sets[i];
  const toggle = (key) => () => { set[key] = !set[key]; persist(); render(); };
  if (cls === 'ritter') {
    if (set.quality) return null; // Pilates: „sauber“ steht schon in der Bewertung
    return h('div', { class: 'se-block' }, h('span', { class: 'se-label' }, 'Ehrenkodex: War der Satz sauber?'), ritualChip(set.clean, 'Sauber', toggle('clean')));
  }
  if (cls === 'assassine') {
    return h('div', { class: 'se-block' }, h('span', { class: 'se-label' }, 'Lautlose Präzision'), ritualChip(set.full, 'Volle Bewegung, kein Schwung', toggle('full')));
  }
  if (cls === 'bogenschuetze') {
    if (i !== sl.sets.length - 1) return null;
    return h('p', { class: 'small ritual-state' }, 'Spannung: Ist das dein letzter Arm-Satz heute, geh bis RIR 0–1. RIR 0 zählt dann für die Steigerung wie RIR 1.');
  }
  if (cls === 'magier' && sl.mode !== 'time') {
    const r = runes(set.value, sl.targetValue);
    return h('div', { class: 'se-block' },
      h('span', { class: 'se-label' }, r.full ? 'Halte-Zauber: gewirkt' : `Halte-Zauber: ${r.lit} von ${r.total} Runen`),
      h('div', { class: 'runes runes-inline', 'aria-hidden': 'true' }, Array.from({ length: r.total }, (_, k) => h('span', { class: ['rune', k < r.lit && 'on'] }))));
  }
  return null;
}

function ritualStatus(a) {
  const cls = a.ritual.cls;
  const slots = a.slots.map((sl) => ({ ...sl, goal: sl.targetValue ?? sl.target, sets: sl.sets.filter((x) => x.done) }));
  const out = ritualOutcome(cls, slots, a.ritual);
  const rel = slots.filter((sl) => ritualApplies(cls, sl));
  const n = rel.reduce((m, sl) => m + sl.sets.length, 0);
  if (cls === 'ritter') return [`${rel.flatMap((sl) => sl.sets).filter((x) => x.clean).length} von ${n} Sätzen sauber`, out.kept];
  if (cls === 'assassine') return [n ? `${rel.flatMap((sl) => sl.sets).filter((x) => x.full).length} von ${n} Rücken-Sätzen bestätigt` : 'heute noch kein Rücken-Satz', out.kept];
  if (cls === 'magier') return [n ? `${rel.reduce((m, sl) => m + sl.sets.filter((x) => runes(x.value, sl.goal).full).length, 0)} von ${n} Sätzen mit vollen Runen` : 'heute noch kein Halte- oder Drück-Satz', out.kept];
  if (cls === 'moench') return [`Atem in ${a.ritual.breaths ?? 0} von ${a.ritual.rests ?? 0} Pausen`, out.kept];
  if (cls === 'bogenschuetze') {
    const last = lastArmSet(slots);
    return [last ? `letzter Arm-Satz: RIR ${slots[last.slot].sets[last.set].rir}` : 'heute noch kein Arm-Satz', out.kept];
  }
  return ['', false];
}

function chooseVow(id) {
  const wk = isoWeek(new Date());
  S.game = { ...(S.game ?? {}), vows: { ...(S.game?.vows ?? {}), [wk]: { id, at: new Date().toISOString() } } };
  save('game');
  render();
}

function vowBlock() {
  const now = new Date();
  const vow = S.game?.vows?.[isoWeek(now)];
  if (!vow) {
    return [
      h('p', { class: 'small' }, 'Wähle dein Gelübde für diese Woche. Hältst du es bis Sonntag, gibt es + 10 % auf die Paladin-XP der Woche.'),
      h('div', { class: 'vow-list' }, VOWS.map((v) => h('button', { type: 'button', class: 'vow-btn', onclick: () => chooseVow(v.id) }, h('strong', null, v.name), h('span', null, v.text)))),
    ];
  }
  const start = weekStart(now).getTime();
  const week = S.sessions.filter((x) => { const t = Date.parse(x.endedAt ?? x.startedAt ?? 0); return t >= start && t < start + 7 * 864e5; });
  const p = vowProgress(vow, week, S.plan);
  return h('p', { class: ['small', 'ritual-state', p.ok && 'ok'] }, `Gelübde: ${vowInfo(vow.id)?.name ?? vow.id} · ${p.ok ? 'erfüllt' : p.need > 1 ? `${p.done} von ${p.need}` : 'noch offen'}`);
}

function ritualCard(a) {
  if (!a.ritual) return null;
  const R = RITUALS[a.ritual.cls];
  if (a.ritual.cls === 'paladin') {
    return h('section', { class: 'ritual', 'aria-label': 'Ritual' },
      h('div', { class: 'ritual-head' }, h('span', { class: 'ritual-name' }, `Ritual · ${R.name}`)),
      vowBlock());
  }
  const [text, kept] = ritualStatus(a);
  return h('section', { class: 'ritual', 'aria-label': 'Ritual' },
    h('div', { class: 'ritual-head' }, h('span', { class: 'ritual-name' }, `Ritual · ${R.name}`), h('span', { class: ['ritual-state', kept && 'ok'] }, kept ? 'gehalten ✦' : text)),
    more('ritual-how', 'So geht das Ritual', h('p', { class: 'small muted' }, R.how)));
}

function setEditor(sl, idx, i) {
  const set = sl.sets[i];
  const loads = slotLoads(sl);
  const time = sl.mode === 'time';
  const commit = () => logSet(sl, idx, i);
  return h(
    'li',
    { class: 'set-edit' },
    h('div', { class: 'se-title' }, `Satz ${i + 1}${set.done ? ' bearbeiten' : ''}`),
    h(
      'div',
      { class: 'se-row' },
      h('span', { class: 'se-label' }, time ? 'Sekunden' : sl.perSide ? 'Wiederholungen pro Seite' : 'Wiederholungen'),
      stepper({ value: set.value, max: 999, label: time ? 'Sekunden' : 'Wiederholungen', onChange: (v) => { set.value = v; persist(); if (S.active?.ritual?.cls === 'magier' && ritualApplies('magier', sl)) render(); } }),
    ),
    time
      ? h('button', { class: 'btn btn-soft btn-block', type: 'button', onclick: () => runHold(sl, idx, set, () => (set.done ? (persist(), render()) : commit())) }, '▶ Halte-Timer starten')
      : null,
    loads.length > 1
      ? h(
          'div',
          { class: 'se-block' },
          h('span', { class: 'se-label' }, sl.loadMode === 'band' ? 'Bandstärke' : sl.loadMode === 'einhand' || sl.loadMode === 'kurzhantel' ? 'Gewicht pro Hand' : ['seilzug', 'beidhand', 'langhantel', 'sz', 'kabel', 'maschine'].includes(sl.loadMode) ? 'Gewicht' : 'Zusatzgewicht'),
          kgPicker(loads, set.kg, (v) => { set.kg = v; persist(); render(); }, sl.loadMode === 'band' ? 'Bandstärke' : 'Gewicht', sl.loadMode),
        )
      : null,
    h(
      'div',
      { class: 'se-block' },
      h('span', { class: 'se-label' }, time ? 'Reserve: Wie viel länger wäre noch gegangen?' : 'Reserve: Wie viele wären noch gegangen?'),
      chips({ options: RIR_OPTIONS, value: set.rir, label: 'RIR, Wiederholungen in Reserve', cls: 'chips-rir', onPick: (v) => { set.rir = v; persist(); render(); } }),
    ),
    set.quality
      ? h('div', { class: 'se-block' }, h('span', { class: 'se-label' }, 'Wie war die Ausführung?'),
          chips({ options: QUALITY_OPTIONS, value: set.quality, label: 'Ausführung', cls: 'chips-3', onPick: (v) => { set.quality = v; if (set.done && S.active.ritual?.cls === 'ritter') set.clean = v === 'sauber'; persist(); render(); } }))
      : null,
    setRitual(sl, i),
    set.done
      ? h(
          'div',
          { class: 'grid-2' },
          h('button', { class: 'btn btn-secondary', type: 'button', onclick: () => { set.done = false; sl.edit = null; persist(); render(); } }, 'Wieder öffnen'),
          h('button', { class: 'btn btn-primary', type: 'button', onclick: () => { sl.edit = null; persist(); render(); } }, 'Fertig'),
        )
      : h('button', { class: 'btn btn-primary btn-block btn-lg', type: 'button', onclick: commit }, 'Satz eintragen'),
  );
}

function setLine(sl, i, editIdx) {
  const set = sl.sets[i];
  return h(
    'li',
    null,
    h(
      'button',
      { class: ['set-line', set.done && 'done'], type: 'button', 'aria-label': `Satz ${i + 1} ${set.done ? 'bearbeiten' : 'auswählen'}`, onclick: () => { sl.edit = i === editIdx ? null : i; persist(); render(); } },
      set.done ? h('span', { class: 'sl-icon ok' }, checkIcon()) : h('span', { class: 'sl-icon' }, String(i + 1)),
      h('span', { class: 'sl-no' }, `Satz ${i + 1}`),
      h('span', { class: 'sl-val' }, set.done ? setSummary(sl, set) : `geplant ${setSummary(sl, set)}`,
        set.done && (set.clean || set.full) ? h('span', { class: 'set-ritual', 'aria-label': 'Ritual bestätigt' }, '✦') : null),
    ),
  );
}

function testPanel(sl, idx) {
  const t = sl.test;
  const loads = slotLoads(sl);
  const spec = testLevelSpec(sl, t.level);
  const time = spec.mode === 'time';
  const u = time ? ' s' : ' Wdh.';
  const submit = () => {
    const msg = submitTest(idx);
    startRest(restFor(sl, S.settings), sl.label);
    toast(msg, { ms: 6000 });
    render();
  };
  return h(
    'div',
    { class: 'test' },
    h('span', { class: 'eyebrow soft' }, 'Erstes Mal · Einstufung'),
    t.results.length
      ? h('ul', { class: 'plog small' }, t.results.map((r, k) => h('li', null, `Test ${k + 1}: ${t.mode === 'ladder' ? `Stufe ${r.level}` : t.mode === 'load' ? fmtLoad(r.kg, sl.loadMode) : ''} – ${r.value}${u}`)))
      : null,
    t.note ? h('p', { class: 'goal' }, t.note) : null,
    t.mode === 'ladder'
      ? h(
          'label',
          { class: 'se-block' },
          h('span', { class: 'se-label' }, t.results.length ? 'Jetzt diese Stufe testen' : '1. Stufe, die du ungefähr kannst'),
          select({
            value: t.level,
            label: 'Stufe zum Testen',
            options: LADDERS[sl.ladder].stages.map((s, k) => ({ value: k + 1, label: `${k + 1}. ${s.name}` })),
            onChange: (v) => { t.level = Number(v); const sp = testLevelSpec(sl, t.level); t.value = sp.mode === 'time' ? 0 : sp.range[1]; persist(); render(); },
          }),
        )
      : null,
    (t.mode === 'load' || (t.mode === 'ladder' && loads.length > 1 && stageLoad(sl, t.level)))
      ? h(
          'div',
          { class: 'se-block' },
          h('span', { class: 'se-label' }, sl.loadMode === 'band' ? 'Bandstärke für den Test' : 'Gewicht für den Test'),
          kgPicker(loads, t.mode === 'load' ? loads[t.level - 1].kg : t.kg, (v) => {
            if (t.mode === 'load') t.level = loads.findIndex((l) => l.kg === v) + 1;
            else t.kg = v;
            persist();
            render();
          }, 'Testgewicht', sl.loadMode),
        )
      : null,
    h(
      'p',
      { class: 'small' },
      time
        ? `Erst kurz aufwärmen. Dann so lange halten, wie es sauber geht. Bereich der Stufe: ${spec.range[0]}–${spec.range[1]} s.`
        : `Erst ein leichter Aufwärmsatz. Dann ein Testsatz bis RIR 0–1 mit sauberer Technik, Abbruch sobald sie bricht. Bereich: ${spec.range[0]}–${spec.range[1]} Wdh.`,
    ),
    h(
      'div',
      { class: 'se-row' },
      h('span', { class: 'se-label' }, time ? 'Gehaltene Sekunden' : 'Wiederholungen im Testsatz'),
      stepper({ value: t.value, max: 999, label: time ? 'Sekunden im Test' : 'Wiederholungen im Test', onChange: (v) => { t.value = v; persist(); } }),
    ),
    time
      ? h('button', { class: 'btn btn-soft btn-block', type: 'button', onclick: async () => {
          const secs = await holdTimer({ title: `Test · ${sl.name}`, target: spec.range[1] });
          if (secs != null) { t.value = secs; persist(); render(); }
        } }, '▶ Halte-Timer starten')
      : h('div', { class: 'se-block' }, h('span', { class: 'se-label' }, 'Reserve im Testsatz'), chips({ options: [0, 1].map((r) => ({ value: r, label: String(r) })), value: t.rir, label: 'RIR im Testsatz', cls: 'chips-2', onPick: (v) => { t.rir = v; persist(); render(); } })),
    h('button', { class: 'btn btn-primary btn-block btn-lg', type: 'button', onclick: submit }, 'Test eintragen'),
    h('button', { class: 'btn btn-ghost btn-block', type: 'button', onclick: () => { skipTest(idx); render(); } }, 'Ohne Test starten'),
    canSwap(sl)
      ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { ui.swap = idx; window.scrollTo(0, 0); render(); } }, 'Übung tauschen')
      : null,
  );
}

function canSwap(sl) {
  return swapOptions(slotDef(sl.slotId), S.active.location).length > 1;
}

function stageLoad(sl, level) {
  return !!LADDERS[sl.ladder].stages[level - 1].load;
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

function restControl(sl) {
  const cur = restFor(sl, S.settings);
  const set = (v) => {
    S.settings.restByExercise = { ...(S.settings.restByExercise ?? {}), [sl.optionId]: Math.max(15, Math.min(600, v)) };
    save('settings');
    render();
  };
  return h(
    'div',
    { class: 'rest-ctl' },
    h('span', { class: 'muted small' }, `Pause ${fmtClock(cur)}`),
    h('button', { class: 'icon-btn small', type: 'button', 'aria-label': 'Pause dieser Übung 15 Sekunden kürzer', onclick: () => set(cur - 15) }, '−'),
    h('button', { class: 'icon-btn small', type: 'button', 'aria-label': 'Pause dieser Übung 15 Sekunden länger', onclick: () => set(cur + 15) }, '+'),
  );
}

function warmupBlock(sl) {
  const ws = sl.warmupSets ?? [];
  // Weg, sobald alles abgehakt ist oder der erste Arbeitssatz steht.
  if (!ws.some((w) => w.state === 'open') || sl.sets.some((x) => x.done)) return null;
  const mark = (w, state) => { w.state = state; persist(); render(); };
  return h(
    'div',
    { class: 'warmup-sets' },
    h('span', { class: 'eyebrow soft' }, 'Aufwärmsatz · zählt nicht'),
    h(
      'ul',
      { class: 'wu-list' },
      ws.map((w) =>
        h(
          'li',
          { class: ['wu', w.state !== 'open' && 'wu-done'] },
          h('span', { class: 'wu-text' }, `${w.name}: ${w.value} ${w.unit}${w.kg > 0 ? ` @ ${fmtNum(w.kg)} kg` : ''}${w.how === 'stage-down' ? ' (eine Stufe leichter)' : ''}`),
          w.state === 'open'
            ? h('span', { class: 'wu-btns' },
                h('button', { class: 'btn btn-small btn-soft', type: 'button', onclick: () => mark(w, 'done') }, 'Erledigt'),
                h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => mark(w, 'skipped') }, 'Überspringen'))
            : h('span', { class: 'muted small' }, w.state === 'done' ? 'erledigt' : 'übersprungen'),
        ),
      ),
    ),
  );
}

function checklist(w, title) {
  if (!w || w.skipped || w.closed) return null;
  const items = WARMUP[w.list] ?? [];
  if (!items.length) return null;
  const all = items.every((_, i) => w.done.includes(i));
  return h(
    'section',
    { class: 'card warmup' },
    h('div', { class: 'inline between' }, h('h3', { class: 'card-title' }, title),
      h('button', { class: 'link-btn small', type: 'button', onclick: () => { w.skipped = !all; w.closed = true; persist(); render(); } }, all ? 'Schließen' : 'Überspringen')),
    h(
      'ul',
      { class: 'checks' },
      items.map((t, i) =>
        h('li', null, h('label', { class: 'switch' },
          h('input', { type: 'checkbox', checked: w.done.includes(i), onchange: (e) => { w.done = e.target.checked ? [...w.done, i] : w.done.filter((x) => x !== i); if (items.every((_, k) => w.done.includes(k))) w.closed = true; persist(); render(); } }),
          h('span', null, t))),
      ),
    ),
  );
}

function collapsedCard(sl, idx) {
  const done = sl.sets.filter((s) => s.done).length;
  const complete = !sl.test && done === sl.sets.length;
  const status = sl.test ? 'Test' : complete ? 'fertig' : `${done}/${sl.sets.length}`;
  return h(
    'section',
    { class: ['card', 'ex', 'collapsed', complete && 'complete'], id: `slot-${sl.slotId}` },
    h(
      'button',
      { class: 'ex-row', type: 'button', onclick: () => focusSlot(idx), 'aria-label': `${sl.label} ${sl.name} öffnen, ${status}` },
      h('span', { class: ['tag', sl.kind === 'skill' && 'tag-soft'] }, sl.label),
      h('span', { class: 'ex-row-name' }, sl.name),
      h('span', { class: ['ex-row-status', complete && 'ok-text'] }, complete ? checkIcon() : status),
      chevron(),
    ),
  );
}

function focusCard(sl, idx) {
  const skillHold = sl.mode === 'time' && sl.kind === 'skill';
  const openIdx = sl.sets.findIndex((s) => !s.done);
  const editIdx = sl.edit ?? openIdx;
  const meta = [sl.ladder ? `Stufe ${sl.level} von ${sl.maxLevel}` : null, sl.hint, rangeText(sl), sl.kind === 'skill' ? 'RIR ≥ 2' : 'RIR 1–2']
    .filter(Boolean)
    .join(' · ');
  return h(
    'section',
    { class: ['card', 'ex', 'focus'], id: `slot-${sl.slotId}` },
    h(
      'div',
      { class: 'ex-head' },
      h('span', { class: ['tag', sl.kind === 'skill' && 'tag-soft'] }, sl.label),
      h('h2', null, sl.name),
      infoButton(sl),
    ),
    h('p', { class: 'ex-meta' }, meta),
    sl.related ? h('p', { class: 'muted small' }, `Verwandt mit ${optionName(sl.related, S.custom)}, der Fortschritt zählt getrennt.`) : null,
    sl.test
      ? testPanel(sl, idx)
      : [
          warmupBlock(sl),
          h('div', { class: 'goal' }, h('span', null, sl.targetText)),
          sl.tempo ? h('p', { class: 'badge' }, 'Tempo: 3 s absenken oder Pause in der Dehnung') : null,
          h(
            'ol',
            { class: 'setlist' },
            sl.sets.map((_, i) => (i === editIdx ? setEditor(sl, idx, i) : setLine(sl, i, editIdx))),
          ),
          // Alles, was nicht für den nächsten Satz nötig ist, liegt einen Tipp entfernt.
          more(`anpassen-${sl.slotId}`, 'Übung anpassen',
          skillHold ? h('p', { class: 'muted small' }, `Sätze mit 50–80 % deiner Maximalzeit, zusammen etwa ${HOLD_TOTAL_SECONDS} s, höchstens ${HOLD_MAX_SETS} Sätze.`) : null,
          sl.ladder
            ? h(
                'div',
                { class: 'ladder-row' },
                h('button', { class: 'icon-btn small', type: 'button', disabled: sl.level <= 1, 'aria-label': 'Eine Stufe tiefer', onclick: () => changeLevel(sl, idx, sl.level - 1) }, '‹'),
                h('span', { class: 'small' }, `${sl.ladderName}: Stufe ${sl.level} von ${sl.maxLevel}${sl.target ? ` · Ziel ${sl.target} s` : ''}`),
                h('button', { class: 'icon-btn small', type: 'button', disabled: sl.level >= sl.maxLevel, 'aria-label': 'Eine Stufe höher', onclick: () => changeLevel(sl, idx, sl.level + 1) }, '›'),
              )
            : null,
          h(
            'div',
            { class: 'ex-foot' },
            sl.sets.length < MAX_SETS ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => addSet(sl) }, '+ Satz') : null,
            sl.sets.length > 1 && !sl.sets.at(-1).done ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => removeSet(sl) }, '− Satz') : null,
            restControl(sl),
          ),
          h(
            'div',
            { class: 'ex-links' },
            canSwap(sl)
              ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { ui.swap = idx; window.scrollTo(0, 0); render(); } }, 'Übung tauschen')
              : null,
            h('button', { class: 'link-btn small', type: 'button', onclick: () => { retest(idx); render(); } }, 'Neu einstufen'),
          )),
        ],
  );
}

function addSet(sl) {
  if (sl.sets.length >= MAX_SETS) return;
  const last = sl.sets.at(-1) ?? { value: sl.targetValue, kg: 0, rir: 2 };
  sl.sets.push({ value: last.value, kg: last.kg, rir: last.rir, done: false, ...(S.active.location === PILATES ? { quality: 'sauber' } : {}) });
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

async function finish() {
  const a = S.active;
  const done = a.slots.reduce((n, sl) => n + sl.sets.filter((s) => s.done).length, 0);
  const tests = a.slots.reduce((n, sl) => n + (sl.testSets?.length ?? 0), 0);
  const total = a.slots.reduce((n, sl) => n + sl.sets.length, 0);
  if (!done && !tests) {
    const ok = await ask('Noch kein Satz eingetragen', 'Einheit ohne Speichern verwerfen?', { ok: 'Verwerfen', danger: true });
    if (ok) end(null);
    return;
  }
  const v = await choose('Einheit beenden?', `${done} von ${total} Sätzen eingetragen${tests ? `, dazu ${tests} Testsätze` : ''}. Offene Sätze werden nicht gespeichert.`, [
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

// Laufende Uhr oben (nur der Text, kein Neuzeichnen).
let clockTimer = null;
function tickClock() {
  const el = document.querySelector('.wk-clock');
  if (!el || !S.active) {
    clearInterval(clockTimer);
    clockTimer = null;
    return;
  }
  el.textContent = fmtClock((Date.now() - Date.parse(S.active.startedAt)) / 1000);
}

export function renderWorkout() {
  const a = S.active;
  ensureRitual(a);
  if (!a.slots.some((sl) => sl.slotId === a.focus)) a.focus = a.slots[0].slotId;
  const done = a.slots.reduce((n, sl) => n + sl.sets.filter((s) => s.done).length, 0);
  const total = a.slots.reduce((n, sl) => n + sl.sets.length, 0);
  const allDone = total > 0 && done === total && !a.slots.some((sl) => sl.test); // erst dann ist „Beenden“ der Hauptknopf
  const place = `${LOCATIONS[a.location]}${a.location === 'park' ? (a.rucksack ? ' mit Rucksack' : '') : ''}`;
  const fill = h('div', { class: 'bar-fill' });
  fill.style.width = `${total ? Math.round((done / total) * 100) : 0}%`;

  const blocks = [];
  a.slots.forEach((sl, idx) => {
    const card = sl.slotId === a.focus ? focusCard(sl, idx) : collapsedCard(sl, idx);
    const prev = blocks.at(-1);
    if (sl.group && prev?.group === sl.group) prev.cards.push(card);
    else blocks.push({ group: sl.group, kind: sl.kind, cards: [card] });
  });
  const blockEl = (b) =>
    b.group && b.cards.length > 1 ? h('div', { class: 'superset' }, h('div', { class: 'superset-label' }, `Supersatz ${b.group} · abwechselnd`), b.cards) : b.cards;

  const page = h(
    'div',
    { class: 'page workout' },
    h(
      'header',
      { class: 'wk-head' },
      h(
        'div',
        { class: 'wk-line' },
        h('div', { class: 'wk-title' }, h('strong', null, `${a.title ?? `Einheit ${a.unit}`} · ${place}`), h('span', { class: 'muted small' }, a.light ? 'Leichte Woche: RIR 3–4, keine Level-ups' : '')),
        h('span', { class: 'wk-clock', 'aria-label': 'Dauer der Einheit' }, fmtClock((Date.now() - Date.parse(a.startedAt)) / 1000)),
        h('button', { class: ['btn', 'btn-small', allDone ? 'btn-primary' : 'btn-secondary'], type: 'button', onclick: finish }, 'Beenden'),
      ),
      h('div', { class: 'wk-progress' }, h('div', { class: 'bar', 'aria-hidden': 'true' }, fill), h('span', { class: 'muted small' }, `${done} von ${total} Sätzen`)),
    ),
    a.light ? h('div', { class: 'banner banner-soft' }, h('span', null, 'Diese Woche leichter: Sätze normal, RIR 3–4, keine Level-ups. Gilt bis Sonntag.')) : null,
    ritualCard(a),
    checklist(a.warmup, a.location === PILATES ? 'Einstimmen · ca. 3 Min.' : 'Aufwärmen · ca. 3 Min.'),
    blocks.some((b) => b.kind === 'skill') ? h('h3', { class: 'section-title' }, 'Skill · frisch und sauber') : null,
    blocks.filter((b) => b.kind === 'skill').map(blockEl),
    h('h3', { class: 'section-title' }, a.location === PILATES ? 'Pilates · ruhig und kontrolliert' : 'Hypertrophie · Supersätze'),
    blocks.filter((b) => b.kind !== 'skill').map(blockEl),
    checklist(a.cooldown, 'Ausklang · ca. 2 Min.'),
    h('button', { class: ['btn', 'btn-block', 'btn-lg', allDone ? 'btn-primary' : 'btn-secondary'], type: 'button', onclick: finish }, 'Einheit beenden'),
    h('button', { class: 'btn btn-ghost btn-block danger-text', type: 'button', onclick: discard }, 'Einheit verwerfen'),
  );

  if (!clockTimer) clockTimer = setInterval(tickClock, 1000);
  if (scrollToFocus) {
    scrollToFocus = false;
    requestAnimationFrame(() => document.getElementById(`slot-${a.focus}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }));
  }
  return page;
}
