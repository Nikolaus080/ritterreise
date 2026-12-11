// Gym als dritter Ort, Geräte-Check und „Übung tauschen“ (PROJEKTPLAN Abschnitt 3 und 4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GYM_EQUIPMENT, DEFAULT_GYM_STEPS, DEFAULT_INVENTORY, DEFAULT_RUCKSACK, REST_DEFAULTS, optionNeeds, optionInfo } from '../js/catalog.js';
import { ROLES } from '../js/splits.js';
import { resolveSlot, loadsFor } from '../js/logic/resolve.js';
import { roleOptions, roleCandidates, defaultPlan, buildUnit, buildRotation } from '../js/logic/week.js';
import { stepLoads, kgList, snapLoad } from '../js/logic/loads.js';
import { evaluate } from '../js/logic/progression.js';

const allEquip = Object.fromEntries(Object.keys(GYM_EQUIPMENT).map((k) => [k, true]));
const settings = (over = {}) => ({
  inventory: DEFAULT_INVENTORY,
  rucksack: DEFAULT_RUCKSACK,
  rest: REST_DEFAULTS,
  restBySlot: {},
  gym: { setup: true, equipment: { ...allEquip }, steps: { ...DEFAULT_GYM_STEPS } },
  ...over,
});
const eq = (gym) => ({ home: {}, park: {}, gym });

test('jede Rolle hat im Gym mögliche Übungen mit gültigen Geräten', () => {
  for (const role of Object.keys(ROLES)) {
    const c = roleCandidates(role, 'gym', { equipment: eq(allEquip) });
    assert.ok(c.length >= 1, role);
    for (const id of c) {
      for (const n of optionNeeds(id, 'gym')) assert.ok(GYM_EQUIPMENT[n], `${id}: Gerät ${n}`);
      const r = resolveSlot({ id: 'x', option: id, sets: [3, 3] }, 'gym', {}, id);
      assert.ok(r.name && r.range[0] < r.range[1] && r.muscles.length && r.exKey.endsWith('@gym'), id);
    }
  }
});

test('Gym-Vorschläge laut Tabelle', () => {
  const first = (role) => optionInfo(roleOptions(role, 'gym', defaultPlan(), { equipment: eq(allEquip) })[0]).name;
  assert.equal(first('druecken'), 'Schrägbankdrücken mit Kurzhanteln');
  assert.equal(first('beinbizeps'), 'Beinbeuger sitzend');
});

test('fehlende Geräte: Vorschlag rückt auf mögliche Alternative', () => {
  const none = { ...allEquip, bank: false, langhantel: false, brustpresse: false, smith: false, kurzhanteln: false };
  const o = roleOptions('druecken', 'gym', defaultPlan(), { equipment: eq(none) });
  assert.equal(o.length, 1);
  for (const n of optionNeeds(o[0], 'gym')) assert.notEqual(none[n], false, `${o[0]} braucht ${n}`);
});

test('Gym-Einheit: alle Plätze mit vorhandenen Geräten', () => {
  for (const day of buildRotation('ppl5')) {
    const u = buildUnit(day, 'gym', defaultPlan(), { equipment: eq(allEquip) });
    assert.ok(u.slots.length >= 4, day.dayId);
  }
});

test('Fortschritt je Übung: eigener Schlüssel je Option und Ort', () => {
  const slot = { id: 'push-A1', option: 'schraegbank-kh', sets: [3, 3] };
  const a = resolveSlot(slot, 'gym', {}, 'schraegbank-kh');
  const b = resolveSlot(slot, 'gym', {}, 'brustpresse');
  assert.notEqual(a.exKey, b.exKey);
  assert.equal(a.testKey, 'schraegbank-kh');
  assert.equal(resolveSlot(slot, 'gym', { dips: 'ring-dips' }, 'ladder:dips').exKey, 'dips/ring-dips@gym');
});

test('Gym-Lasten in Schritten', () => {
  const lh = kgList(stepLoads('langhantel', DEFAULT_GYM_STEPS));
  assert.equal(lh[0], 20);
  assert.equal(lh[1], 22.5);
  assert.equal(lh.at(-1), 200);
  assert.deepEqual(kgList(stepLoads('kurzhantel', DEFAULT_GYM_STEPS)).slice(0, 3), [2, 4, 6]);
  assert.deepEqual(kgList(stepLoads('kurzhantel', { kurzhantel: 2.5 })).slice(0, 3), [2.5, 5, 7.5]);
  assert.deepEqual(kgList(stepLoads('kabel', DEFAULT_GYM_STEPS)).slice(0, 3), [5, 10, 15]);
  assert.deepEqual(kgList(stepLoads('guertel', DEFAULT_GYM_STEPS)).slice(0, 3), [0, 2.5, 5]);
  assert.equal(snapLoad(kgList(stepLoads('maschine', DEFAULT_GYM_STEPS)), 0), 5);
});

test('Lasten je Ort: Gym-Geräte nur im Gym, Rucksack im Gym = Dip-Gürtel', () => {
  const s = settings();
  assert.equal(kgList(loadsFor('langhantel', 'gym', false, s))[0], 20);
  assert.deepEqual(kgList(loadsFor('rucksack', 'gym', false, s)).slice(0, 2), [0, 2.5]);
  assert.deepEqual(kgList(loadsFor('rucksack', 'gym', false, settings({ gym: { ...s.gym, equipment: { ...allEquip, guertel: false } } }))), [0]);
  assert.deepEqual(kgList(loadsFor('seilzug', 'gym', false, s)), [0]);
  assert.deepEqual(kgList(loadsFor('kabel', 'home', false, s)), [0]);
  assert.equal(kgList(loadsFor('seilzug', 'home', false, s)).at(-1), 34);
});

test('Downgrade an der Maschine nie unter das leichteste Gewicht', () => {
  const loads = kgList(stepLoads('maschine', DEFAULT_GYM_STEPS));
  const bad = { exKey: 'beinstrecker@gym', mode: 'reps', range: [8, 15], kind: 'isolation', setsMin: 3, kg: 5, tempo: false, sets: [5, 5, 6].map((value) => ({ value, rir: 1, kg: 5 })) };
  assert.equal(evaluate({ entry: bad, prev: bad, loads }), null);
  const heavier = { ...bad, kg: 15, sets: bad.sets.map((x) => ({ ...x, kg: 15 })) };
  assert.deepEqual(evaluate({ entry: heavier, prev: heavier, loads }), { type: 'weight-down', kg: 10 });
});
