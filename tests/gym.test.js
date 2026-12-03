// Gym als dritter Ort und „Übung tauschen“ (PROJEKTPLAN Abschnitt 3 und 4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  UNITS, EXERCISES, LADDERS, GYM_EQUIPMENT, DEFAULT_GYM_STEPS, DEFAULT_INVENTORY, DEFAULT_RUCKSACK, REST_DEFAULTS,
  allOptions, defaultOption, optionNeeds, LADDER_PREFIX,
} from '../js/plan.js';
import { resolveSlot, slotOptions, chosenOption, loadsFor } from '../js/logic/resolve.js';
import { stepLoads, kgList, snapLoad } from '../js/logic/loads.js';
import { evaluate } from '../js/logic/progression.js';

const allEquip = Object.fromEntries(Object.keys(GYM_EQUIPMENT).map((k) => [k, true]));
const settings = (over = {}) => ({
  inventory: DEFAULT_INVENTORY,
  rucksack: DEFAULT_RUCKSACK,
  rest: REST_DEFAULTS,
  restBySlot: {},
  choices: { home: {}, park: {}, gym: {} },
  gym: { setup: true, equipment: { ...allEquip }, steps: { ...DEFAULT_GYM_STEPS } },
  ...over,
});
const slot = (id) => UNITS.flatMap((u) => u.slots).find((s) => s.id === id);
const LOCS = ['home', 'park', 'gym'];

test('jeder Platz hat Gym-Vorschlag und gültige Alternativen', () => {
  for (const u of UNITS) {
    for (const s of u.slots) {
      assert.ok(s.role, `${s.id}: Aufgabe des Platzes`);
      for (const loc of LOCS) {
        const ids = allOptions(s, loc);
        assert.ok(ids.length >= 1, `${s.id} ${loc}`);
        assert.equal(new Set(ids).size, ids.length, `${s.id} ${loc}: doppelte Option`);
        for (const id of ids) {
          if (id.startsWith(LADDER_PREFIX)) assert.ok(LADDERS[id.slice(LADDER_PREFIX.length)], `${s.id}: ${id}`);
          else assert.ok(EXERCISES[id], `${s.id}: ${id}`);
          for (const n of optionNeeds(id)) assert.ok(GYM_EQUIPMENT[n], `${id}: Gerät ${n}`);
          const r = resolveSlot(s, loc, {}, id);
          assert.ok(r.name && r.range[0] < r.range[1] && r.area && r.muscles.length, `${s.id} ${loc} ${id}`);
          assert.ok(r.exKey.endsWith(`@${loc}`));
        }
      }
      if (s.kind === 'skill') assert.equal(allOptions(s, 'gym').length, 1, `${s.id}: Skill nicht tauschbar`);
    }
  }
});

test('innerhalb einer Einheit kommt keine Übung an zwei Plätzen vor', () => {
  for (const u of UNITS) {
    for (const loc of LOCS) {
      const keys = u.slots.flatMap((s) => allOptions(s, loc).map((id) => resolveSlot(s, loc, {}, id).baseKey.split('.')[0]));
      assert.equal(new Set(keys).size, keys.length, `${u.id} ${loc}`);
    }
  }
});

test('Gym-Vorschläge laut Tabelle', () => {
  const name = (id) => resolveSlot(slot(id), 'gym', {}, defaultOption(slot(id), 'gym')).name;
  assert.equal(name('A-A1'), 'Schrägbankdrücken mit Kurzhanteln');
  assert.equal(name('B-1'), 'Kniebeuge mit Langhantel');
  assert.equal(name('C-C'), 'Bizeps-Curl am Kabel hinter dem Körper');
  assert.equal(name('D-3'), 'Hip Thrust mit Langhantel');
  assert.equal(resolveSlot(slot('A-skill'), 'gym', { hspu: 3 }).name, 'Pike-Liegestütz mit Defizit');
});

test('Übungen mit eigenem Bereich und ohne geerbtes „pro Seite“', () => {
  const kb = resolveSlot(slot('B-1'), 'gym', {}, 'kniebeuge-lh');
  assert.equal(kb.perSide, false);
  assert.deepEqual(kb.range, [5, 10]);
  assert.deepEqual(resolveSlot(slot('B-2'), 'gym', {}, 'beinbeuger-sitzend').range, [8, 12]);
  assert.deepEqual(resolveSlot(slot('B-A2'), 'gym', {}, 'adduktoren-maschine').mode, 'reps');
  assert.equal(resolveSlot(slot('B-1'), 'gym', {}, 'ladder:pistol').perSide, true);
  // Leiter als Gym-Alternative behält ihren Bereich
  assert.deepEqual(resolveSlot(slot('A-A1'), 'gym', {}, 'ladder:liegestuetz').range, [6, 12]);
});

test('fehlende Geräte blenden Übungen aus', () => {
  const s = settings();
  assert.deepEqual(slotOptions(slot('A-A1'), 'gym', s), ['schraegbank-kh', 'bankdruecken-lh', 'brustpresse', 'ladder:liegestuetz']);
  const noBench = settings({ gym: { ...s.gym, equipment: { ...allEquip, bank: false, brustpresse: false } } });
  assert.deepEqual(slotOptions(slot('A-A1'), 'gym', noBench), ['ladder:liegestuetz']);
  assert.equal(chosenOption(slot('A-A1'), 'gym', noBench), 'ladder:liegestuetz');
  // Gibt es gar nichts, bleibt der Vorschlag stehen
  const nothing = settings({ gym: { ...s.gym, equipment: Object.fromEntries(Object.keys(allEquip).map((k) => [k, false])) } });
  assert.deepEqual(slotOptions(slot('B-A1'), 'gym', nothing), ['wadenheben-stehend']);
});

test('Wahl: nur heute vor ab jetzt vor Vorschlag', () => {
  const s = settings({ choices: { home: {}, park: {}, gym: { 'A-A1': 'brustpresse' } } });
  assert.equal(chosenOption(slot('A-A1'), 'gym', settings()), 'schraegbank-kh');
  assert.equal(chosenOption(slot('A-A1'), 'gym', s), 'brustpresse');
  assert.equal(chosenOption(slot('A-A1'), 'gym', s, 'bankdruecken-lh'), 'bankdruecken-lh');
  assert.equal(chosenOption(slot('A-A1'), 'gym', s, 'gibt-es-nicht'), 'brustpresse');
  assert.equal(chosenOption(slot('A-A2'), 'home', settings({ choices: { home: { 'A-A2': 'rudern-seilzug' }, park: {}, gym: {} } })), 'rudern-seilzug');
  assert.equal(chosenOption(slot('A-A2'), 'park', settings({ choices: { home: { 'A-A2': 'rudern-seilzug' }, park: {}, gym: {} } })), 'ringrudern-eng');
});

test('Fortschritt je Übung: eigener Schlüssel je Option und Ort', () => {
  const a = resolveSlot(slot('A-A1'), 'gym', {}, 'schraegbank-kh');
  const b = resolveSlot(slot('A-A1'), 'gym', {}, 'brustpresse');
  assert.notEqual(a.exKey, b.exKey);
  assert.equal(a.testKey, 'schraegbank-kh');
  assert.equal(resolveSlot(slot('A-A1'), 'gym', { liegestuetz: 2 }, 'ladder:liegestuetz').exKey, 'liegestuetz.2@gym');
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
