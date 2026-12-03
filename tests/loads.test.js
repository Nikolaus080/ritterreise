import { test } from 'node:test';
import assert from 'node:assert/strict';
import { availableLoads, kgList, nextLoad, prevLoad, snapLoad } from '../js/logic/loads.js';
import { DEFAULT_INVENTORY, DEFAULT_RUCKSACK } from '../js/plan.js';

const kgs = (mode, inv = DEFAULT_INVENTORY, r = DEFAULT_RUCKSACK) => kgList(availableLoads(inv, mode, r));

test('Rucksack: höchstens 1 Flasche + 1 Hantel', () => {
  assert.deepEqual(kgs('rucksack'), [0, 2, 4, 11, 13, 15]);
});

test('Rucksack-Regeln sind änderbar', () => {
  assert.deepEqual(kgs('rucksack', DEFAULT_INVENTORY, { flasche: 2, hantel: 0 }), [0, 11, 22]);
});

test('Einhand: Hanteln in einer Tüte oder genau eine Flasche', () => {
  assert.deepEqual(kgs('einhand'), [0, 2, 4, 6, 8, 10, 11, 12]);
});

test('Seilzug: alles zusammen bis 34 kg', () => {
  const list = kgs('seilzug');
  assert.equal(list.at(-1), 34);
  assert.deepEqual(list, [0, 2, 4, 6, 8, 10, 11, 12, 13, 15, 17, 19, 21, 22, 23, 24, 26, 28, 30, 32, 34]);
  assert.deepEqual(kgs('beidhand'), list);
});

test('Kombination mit den wenigsten Stücken wird beschrieben', () => {
  const four = availableLoads(DEFAULT_INVENTORY, 'einhand', DEFAULT_RUCKSACK).find((l) => l.kg === 4);
  assert.equal(four.combo, 'Kurzhantel 4 kg');
  const fifteen = availableLoads(DEFAULT_INVENTORY, 'rucksack', DEFAULT_RUCKSACK).find((l) => l.kg === 15);
  assert.match(fifteen.combo, /Kurzhantel 4 kg/);
  assert.match(fifteen.combo, /Wasserflasche 11 kg/);
});

test('Ohne Lastart oder ohne Inventar gibt es nur 0 kg', () => {
  assert.deepEqual(kgs(null), [0]);
  assert.deepEqual(kgs('seilzug', []), [0]);
  assert.deepEqual(kgs('seilzug', [{ id: 'x', name: 'Kaputt', kg: -3, count: 2, kind: 'hantel' }]), [0]);
});

test('Kommagewichte werden sauber summiert', () => {
  const inv = [{ id: 'a', name: 'Scheibe', kg: 1.25, count: 2, kind: 'hantel' }];
  assert.deepEqual(kgs('seilzug', inv), [0, 1.25, 2.5]);
});

test('nächstes, vorheriges und passendes Gewicht', () => {
  const list = [0, 2, 4, 11, 13, 15];
  assert.equal(nextLoad(list, 4), 11);
  assert.equal(nextLoad(list, 15), null);
  assert.equal(nextLoad(list, 5), 11);
  assert.equal(prevLoad(list, 11), 4);
  assert.equal(prevLoad(list, 2), 0);
  assert.equal(prevLoad(list, 0), 0);
  assert.equal(snapLoad(list, 12), 11);
  assert.equal(snapLoad(list, 15), 15);
  assert.equal(snapLoad([0], 11), 0);
});
