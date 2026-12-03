import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placementNext, placementVerdict } from '../js/logic/placement.js';
import { stageSpec } from '../js/logic/resolve.js';
import { LADDERS } from '../js/plan.js';

const rangesOf = (id) => LADDERS[id].stages.map((_, i) => stageSpec(id, i + 1).range);
const HSPU = rangesOf('hspu');

test('HSPU-Bereiche: Stufe 4 ist eine Halteübung', () => {
  assert.deepEqual(HSPU[0], [3, 6]);
  assert.deepEqual(HSPU[3], [23, 45]);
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
  assert.deepEqual(placementNext(dips, [{ level: 3, value: 20 }]), { done: true, level: 3 });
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
