import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placementNext, placementVerdict, quickPlacement, startTarget } from '../js/logic/placement.js';
import { stageSpec } from '../js/logic/resolve.js';
import { LADDERS } from '../js/catalog.js';

const rangesOf = (id) => LADDERS[id].stages.map((_, i) => stageSpec(id, i + 1).range);
const HSPU = rangesOf('hspu');

test('HSPU-Bereiche: Stufe 4 ist eine Halteübung', () => {
  assert.deepEqual(HSPU[0], [3, 6]);
  assert.deepEqual(HSPU[3], [30, 60]); // Wand-Handstand halten, Ziel 60 s
});

test('ohne Ergebnis wird die Startstufe getestet', () => {
  assert.deepEqual(placementNext(HSPU, []), { done: false, test: 1 });
  assert.deepEqual(placementNext(HSPU, [], 3), { done: false, test: 3 });
});

test('Maximalleistung im Bereich → Stufe gesetzt', () => {
  assert.deepEqual(placementNext(HSPU, [{ level: 1, value: 5 }]), { done: true, level: 1 });
});

test('über dem Bereich → nächste Stufe testen', () => {
  assert.deepEqual(placementNext(HSPU, [{ level: 1, value: 12 }]), { done: false, test: 2 });
  assert.deepEqual(placementNext(HSPU, [{ level: 1, value: 12 }, { level: 2, value: 6 }]), { done: true, level: 2 });
});

test('unter dem Bereich auf Stufe 1 → Stufe 1', () => {
  assert.deepEqual(placementNext(HSPU, [{ level: 1, value: 1 }]), { done: true, level: 1 });
});

test('unter dem Bereich → eine Stufe tiefer testen', () => {
  const r = [{ level: 5, value: 0 }];
  assert.deepEqual(placementNext(HSPU, r), { done: false, test: 4 });
  r.push({ level: 4, value: 10 });
  assert.deepEqual(placementNext(HSPU, r), { done: false, test: 3 });
  r.push({ level: 3, value: 4 });
  assert.deepEqual(placementNext(HSPU, r), { done: true, level: 3 });
});

test('zwischen zwei Stufen → die leichtere', () => {
  assert.deepEqual(placementNext(HSPU, [{ level: 3, value: 1 }, { level: 2, value: 8 }]), { done: true, level: 2 });
  assert.deepEqual(placementNext(HSPU, [{ level: 2, value: 8 }, { level: 3, value: 1 }]), { done: true, level: 2 });
});

test('über dem Bereich auf der letzten Stufe → letzte Stufe', () => {
  const dips = rangesOf('dips');
  assert.deepEqual(placementNext(dips, [{ level: 6, value: 30 }]), { done: true, level: 6 });
});

test('Halte-Stufen: Bereich ist 50–100 % der Zielzeit', () => {
  const lsit = rangesOf('lsit');
  assert.deepEqual(lsit[0], [10, 20]);
  assert.deepEqual(placementNext(lsit, [{ level: 1, value: 25 }]), { done: false, test: 2 });
  assert.deepEqual(placementNext(lsit, [{ level: 1, value: 25 }, { level: 2, value: 12 }]), { done: true, level: 2 });
});

test('Urteil zum Testsatz', () => {
  assert.equal(placementVerdict([3, 6], 7), 'über dem Bereich');
  assert.equal(placementVerdict([3, 6], 6), 'im Bereich');
  assert.equal(placementVerdict([3, 6], 2), 'unter dem Bereich');
});

// ---- Einstufung beim ersten Mal jeder Übung (höchstens 2 Testsätze) ----

test('Einstufung: im Bereich nach dem ersten Testsatz → fertig', () => {
  assert.deepEqual(quickPlacement(HSPU, [{ level: 2, value: 5 }], 2), { done: true, level: 2 });
});

test('Einstufung: über dem Bereich → zweiter Test eine Stufe höher', () => {
  assert.deepEqual(quickPlacement(HSPU, [{ level: 2, value: 9 }], 2), { done: false, test: 3 });
});

test('Einstufung: nach 2 Testsätzen ist Schluss', () => {
  // zweimal darüber → zuletzt getestete Stufe
  assert.deepEqual(quickPlacement(HSPU, [{ level: 1, value: 12 }, { level: 2, value: 9 }], 1), { done: true, level: 2, forced: true });
  // zweimal darunter → eine Stufe unter der zuletzt getesteten
  assert.deepEqual(quickPlacement(HSPU, [{ level: 5, value: 1 }, { level: 4, value: 10 }], 5), { done: true, level: 3, forced: true });
  // dazwischen → die leichtere, wie beim normalen Test
  assert.deepEqual(quickPlacement(HSPU, [{ level: 3, value: 1 }, { level: 2, value: 8 }], 3), { done: true, level: 2 });
});

test('Einstufung über Gewichte: Stufen = verfügbare Lasten', () => {
  const ranges = [0, 2, 4, 11, 13, 15].map(() => [6, 12]);
  assert.deepEqual(quickPlacement(ranges, [{ level: 2, value: 15 }], 2), { done: false, test: 3 });
  assert.deepEqual(quickPlacement(ranges, [{ level: 2, value: 15 }, { level: 3, value: 10 }], 2), { done: true, level: 3 });
});

test('Startziel: Testergebnis minus 2, bei Halteübungen 65 %', () => {
  assert.equal(startTarget({ mode: 'reps', range: [6, 12] }, 10), 8);
  assert.equal(startTarget({ mode: 'reps', range: [6, 12] }, 20), 12);
  assert.equal(startTarget({ mode: 'reps', range: [3, 6] }, 2), 1);
  assert.equal(startTarget({ mode: 'time', range: [10, 20] }, 20), 13);
  assert.equal(startTarget({ mode: 'time', range: [10, 20] }, 40), 20);
});
