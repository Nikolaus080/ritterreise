import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  topReached, isBelow, evaluate, dayTarget, setCount, prefillSets, targetText, timeStep, suggestionText,
} from '../js/logic/progression.js';

const RUCKSACK = [0, 2, 4, 11, 13, 15];

const sets = (values, rir = 1, kg = 0) => values.map((value) => ({ value, rir, kg }));

const entry = (over = {}) => ({
  exKey: 'liegestuetz.1@home',
  mode: 'reps',
  range: [6, 12],
  target: null,
  kind: 'compound',
  setsMin: 3,
  criterion: null,
  kg: 0,
  tempo: false,
  sets: sets([12, 12, 12]),
  ...over,
});

describe('Steigerung (doppelte Progression)', () => {
  test('alle Sätze oben mit RIR ≥ 1 → nächstes verfügbares Gewicht', () => {
    const e = entry({ kg: 11, sets: sets([12, 12, 12], 1, 11) });
    assert.deepEqual(evaluate({ entry: e, loads: RUCKSACK, ladder: { level: 1, max: 3 } }), { type: 'weight-up', kg: 13 });
  });

  test('ein Satz mit RIR 0 → noch keine Steigerung', () => {
    const e = entry({ sets: [{ value: 12, rir: 1 }, { value: 12, rir: 1 }, { value: 12, rir: 0 }] });
    assert.equal(topReached(e), false);
    assert.equal(evaluate({ entry: e, loads: RUCKSACK }), null);
  });

  test('ein Satz unter dem oberen Ende → keine Steigerung', () => {
    assert.equal(topReached(entry({ sets: sets([12, 12, 11]) })), false);
  });

  test('zu wenige Sätze → keine Steigerung', () => {
    assert.equal(topReached(entry({ sets: sets([12, 12]) })), false);
  });

  test('kein höheres Gewicht → Tempo-Variante', () => {
    const e = entry({ kg: 15, sets: sets([12, 12, 12], 2, 15) });
    assert.deepEqual(evaluate({ entry: e, loads: RUCKSACK, ladder: { level: 1, max: 3 } }), { type: 'tempo' });
  });

  test('Tempo ausgereizt → Level-up', () => {
    const e = entry({ kg: 15, tempo: true, sets: sets([12, 12, 12], 2, 15) });
    assert.deepEqual(evaluate({ entry: e, loads: RUCKSACK, ladder: { level: 1, max: 3 } }), { type: 'level-up', level: 2 });
  });

  test('Körpergewichts-Stufe einer Leiter → direkt Level-up', () => {
    const e = entry({ exKey: 'dips.2@home' });
    assert.deepEqual(evaluate({ entry: e, loads: [0], ladder: { level: 2, max: 3 } }), { type: 'level-up', level: 3 });
  });

  test('Park ohne Rucksack zählt als Körpergewicht', () => {
    const e = entry();
    assert.deepEqual(evaluate({ entry: e, loads: [0], ladder: { level: 1, max: 3 } }), { type: 'level-up', level: 2 });
  });

  test('Körpergewichtsübung ohne Leiter → Tempo, danach Hinweis', () => {
    const e = entry({ exKey: 'sissy@home', range: [8, 15], sets: sets([15, 15, 15]) });
    assert.deepEqual(evaluate({ entry: e, loads: [0] }), { type: 'tempo' });
    assert.deepEqual(evaluate({ entry: { ...e, tempo: true }, loads: [0] }), { type: 'max' });
  });

  test('Halteübung ohne Leiter oben → nur Hinweis, kein Tempo', () => {
    const e = entry({ exKey: 'hollow@home', mode: 'time', range: [30, 45], setsMin: 2, kind: 'isolation', sets: sets([45, 46]) });
    assert.deepEqual(evaluate({ entry: e, loads: [0] }), { type: 'max' });
  });

  test('letzte Stufe einer Leiter → Hinweis', () => {
    const e = entry({ exKey: 'liegestuetz.3@home' });
    assert.deepEqual(evaluate({ entry: e, loads: [0], ladder: { level: 3, max: 3 } }), { type: 'max' });
  });
});

describe('Level-up-Kriterien für Skills', () => {
  const hspu = (values, rir = 2) =>
    entry({ exKey: 'hspu.2@home', kind: 'skill', range: [3, 6], criterion: { reps: 5, sets: 3 }, sets: sets(values, rir) });

  test('dynamischer Skill: 3 × 5 sauber → Level-up', () => {
    assert.deepEqual(evaluate({ entry: hspu([5, 5, 5]), loads: [0], ladder: { level: 2, max: 9 } }), { type: 'level-up', level: 3 });
    assert.deepEqual(evaluate({ entry: hspu([6, 5, 5, 3]), loads: [0], ladder: { level: 2, max: 9 } }), { type: 'level-up', level: 3 });
  });

  test('dynamischer Skill: 5/5/4 reicht nicht', () => {
    assert.equal(evaluate({ entry: hspu([5, 5, 4]), loads: [0], ladder: { level: 2, max: 9 } }), null);
  });

  test('Skills brauchen RIR ≥ 2 (sauber, nie bis zum Versagen)', () => {
    assert.equal(topReached(hspu([6, 6, 6], 1)), false);
  });

  test('Halte-Skill: Zielzeit in allen Sätzen → Level-up', () => {
    const plan = (values, rir = 2) =>
      entry({ exKey: 'planche.3@home', kind: 'skill', mode: 'time', range: [8, 15], target: 15, sets: sets(values, rir) });
    assert.deepEqual(evaluate({ entry: plan([15, 16, 15]), loads: [0], ladder: { level: 3, max: 5 } }), { type: 'level-up', level: 4 });
    assert.equal(evaluate({ entry: plan([15, 16, 14]), loads: [0], ladder: { level: 3, max: 5 } }), null);
    assert.equal(evaluate({ entry: plan([15, 15, 15], 1), loads: [0], ladder: { level: 3, max: 5 } }), null);
  });
});

describe('Downgrade', () => {
  const bad = (over = {}) => entry({ exKey: 'nordic.3@home', range: [3, 6], sets: sets([2, 2, 3]), ...over });

  test('mehr als die Hälfte der Sätze unter dem Bereich = schlechte Einheit', () => {
    assert.equal(isBelow(entry({ sets: sets([5, 5, 7]) })), true);
    assert.equal(isBelow(entry({ sets: sets([5, 6, 7]) })), false);
    assert.equal(isBelow(entry({ sets: [] })), false);
  });

  test('eine einzelne schlechte Einheit zählt nicht', () => {
    assert.equal(evaluate({ entry: bad(), prev: null, loads: [0], ladder: { level: 3, max: 4 } }), null);
    const good = bad({ sets: sets([4, 4, 4]) });
    assert.equal(evaluate({ entry: bad(), prev: good, loads: [0], ladder: { level: 3, max: 4 } }), null);
  });

  test('zwei schlechte Einheiten nacheinander → eine Stufe tiefer', () => {
    assert.deepEqual(evaluate({ entry: bad(), prev: bad(), loads: [0], ladder: { level: 3, max: 4 } }), { type: 'level-down', level: 2 });
  });

  test('mit Gewicht → erst ein Gewicht tiefer', () => {
    const e = bad({ kg: 11, sets: sets([2, 2, 3], 1, 11) });
    assert.deepEqual(evaluate({ entry: e, prev: e, loads: RUCKSACK, ladder: { level: 1, max: 3 } }), { type: 'weight-down', kg: 4 });
  });

  test('mit Tempo → Tempo weglassen', () => {
    const e = bad({ tempo: true });
    assert.deepEqual(evaluate({ entry: e, prev: e, loads: [0], ladder: { level: 3, max: 4 } }), { type: 'tempo-off' });
  });

  test('Stufe 1 ohne Gewicht → kein Vorschlag', () => {
    const e = bad({ exKey: 'nordic.1@home' });
    assert.equal(evaluate({ entry: e, prev: e, loads: [0], ladder: { level: 1, max: 4 } }), null);
  });

  test('nicht vergleichbar (anderes Gewicht) → kein Vorschlag', () => {
    const now = bad({ kg: 13, sets: sets([2, 2, 3], 1, 13) });
    const before = bad({ kg: 11, sets: sets([2, 2, 3], 1, 11) });
    assert.equal(evaluate({ entry: now, prev: before, loads: RUCKSACK, ladder: { level: 1, max: 3 } }), null);
  });

  test('Halte-Stufe: unter 50 % der Zielzeit zweimal → Stufe tiefer', () => {
    const e = entry({ exKey: 'lsit.3@home', kind: 'skill', mode: 'time', range: [10, 20], target: 20, sets: sets([8, 9, 12], 2) });
    assert.deepEqual(evaluate({ entry: e, prev: e, loads: [0], ladder: { level: 3, max: 5 } }), { type: 'level-down', level: 2 });
  });
});

describe('Tagesziel und Vorbefüllung', () => {
  const spec = { mode: 'reps', range: [6, 12], setsRange: [3, 3], kind: 'compound' };

  test('letztes Mal 3 × 9 → heute 10', () => {
    const last = entry({ kg: 10, sets: sets([9, 9, 9], 2, 10) });
    const t = dayTarget({ spec, last, kg: 10 });
    assert.deepEqual(t, { value: 10, kg: 10, basis: 'letztes' });
    assert.equal(targetText({ spec, last, target: t }), 'Letztes Mal 3 × 9 @ 10 kg → heute 10');
  });

  test('ungleiche Sätze: Ziel richtet sich nach dem schwächsten', () => {
    const last = entry({ sets: sets([10, 9, 8]) });
    assert.equal(dayTarget({ spec, last }).value, 9);
    assert.equal(targetText({ spec, last, target: dayTarget({ spec, last }), lastWhere: 'Park' }), 'Letztes Mal (Park) 10/9/8 → heute 9');
  });

  test('nie über das obere Ende', () => {
    assert.equal(dayTarget({ spec, last: entry() }).value, 12);
  });

  test('erstes Mal → unteres Ende', () => {
    const t = dayTarget({ spec, last: null });
    assert.deepEqual(t, { value: 6, kg: 0, basis: 'neu' });
    assert.match(targetText({ spec, target: t }), /Erstes Mal: Bereich 6–12/);
  });

  test('neues Gewicht oder Tempo → Start am unteren Ende', () => {
    const last = entry({ kg: 11, sets: sets([12, 12, 12], 1, 11) });
    assert.deepEqual(dayTarget({ spec, last, kg: 13 }), { value: 6, kg: 13, basis: 'wechsel' });
    assert.equal(dayTarget({ spec, last, kg: 11, tempo: true }).basis, 'wechsel');
    assert.equal(targetText({ spec, last, target: dayTarget({ spec, last, kg: 13 }) }), 'Neu: 13 kg → Start mit 6');
  });

  test('Startziel aus dem Einstufungstest, solange es keinen Verlauf gibt', () => {
    const t = dayTarget({ spec, last: null, kg: 4, start: 8 });
    assert.deepEqual(t, { value: 8, kg: 4, basis: 'start' });
    assert.equal(targetText({ spec, target: t }), 'Startziel aus dem Test: 8 @ 4 kg');
    assert.equal(dayTarget({ spec, last: null, start: 30 }).value, 12);
    assert.equal(dayTarget({ spec, last: entry({ sets: sets([9, 9, 9]) }), start: 8 }).basis, 'letztes');
    assert.deepEqual(prefillSets({ spec, last: null, start: 8 }).map((s) => s.value), [8, 8, 8]);
  });

  test('Halteübung steigt in Sekunden-Schritten', () => {
    const hold = { mode: 'time', range: [10, 20], setsRange: [3, 5], kind: 'skill' };
    assert.equal(timeStep(20), 2);
    assert.equal(timeStep(45), 5);
    assert.equal(dayTarget({ spec: hold, last: entry({ sets: sets([12, 12, 13]) }) }).value, 14);
  });

  test('Satzzahl: Halte-Skills nach der 60-s-Regel, höchstens 5', () => {
    const lsit = { mode: 'time', range: [10, 20], setsRange: [3, 5], kind: 'skill' };
    const planche = { ...lsit, setsRange: [3, 4] };
    assert.equal(setCount({ spec: lsit, last: entry({ sets: sets([10, 10, 10]) }) }), 5);
    assert.equal(setCount({ spec: lsit, last: entry({ sets: sets([15, 15, 15]) }) }), 4);
    assert.equal(setCount({ spec: lsit, last: entry({ sets: sets([30, 30, 30]) }) }), 3);
    assert.equal(setCount({ spec: planche, last: entry({ sets: sets([10, 10]) }) }), 4);
    assert.equal(setCount({ spec: lsit, last: null }), 3);
  });

  test('Satzzahl sonst wie letztes Mal im erlaubten Bereich', () => {
    const skill = { mode: 'reps', range: [3, 6], setsRange: [3, 4], kind: 'skill' };
    assert.equal(setCount({ spec: skill, last: entry({ sets: sets([4, 4, 4, 4]) }) }), 4);
    assert.equal(setCount({ spec: skill, last: entry({ sets: sets([4, 4, 4, 4, 4]) }) }), 4);
    assert.equal(setCount({ spec, last: null }), 3);
  });

  test('Vorbefüllung mit den Werten vom letzten Mal', () => {
    const last = entry({ kg: 10, sets: [{ value: 10, rir: 2, kg: 10 }, { value: 9, rir: 1, kg: 10 }, { value: 8, rir: 1, kg: 10 }] });
    assert.deepEqual(prefillSets({ spec, last, kg: 10 }), [
      { value: 10, kg: 10, rir: 2, done: false },
      { value: 9, kg: 10, rir: 1, done: false },
      { value: 8, kg: 10, rir: 1, done: false },
    ]);
  });

  test('Vorbefüllung bei neuem Gewicht mit dem Tagesziel', () => {
    const last = entry({ kg: 11, sets: sets([12, 12, 12], 1, 11) });
    const pre = prefillSets({ spec, last, kg: 13 });
    assert.deepEqual(pre.map((s) => [s.value, s.kg]), [[6, 13], [6, 13], [6, 13]]);
  });

  test('Vorbefüllung ohne Verlauf', () => {
    assert.deepEqual(prefillSets({ spec, last: null, count: 2 }), [
      { value: 6, kg: 0, rir: 2, done: false },
      { value: 6, kg: 0, rir: 2, done: false },
    ]);
  });
});

test('Vorschlagstexte', () => {
  assert.equal(suggestionText({ type: 'weight-up', kg: 13 }, { combo: 'Kurzhantel 2 kg + Wasserflasche 11 kg' }),
    'Steigerung bereit: nächstes Mal 13 kg (Kurzhantel 2 kg + Wasserflasche 11 kg).');
  assert.equal(suggestionText({ type: 'level-up', level: 4 }, { stageName: 'Wand-Handstand' }), 'Level-up: Stufe 4 – Wand-Handstand.');
  assert.match(suggestionText({ type: 'weight-down', kg: 0 }), /ohne Gewicht/);
  assert.match(suggestionText({ type: 'max' }, { hold: true }), /Variante erschweren/);
  assert.match(suggestionText({ type: 'max' }), /Inventar erweitern/);
});
