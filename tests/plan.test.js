import { test } from 'node:test';
import assert from 'node:assert/strict';
import { UNITS, LADDERS, LADDER_ORDER, EXERCISES, REST_DEFAULTS, DEFAULT_INVENTORY, DEFAULT_RUCKSACK, AREAS, MUSCLES } from '../js/plan.js';
import { resolveSlot, loadsFor, restFor } from '../js/logic/resolve.js';
import { kgList } from '../js/logic/loads.js';

const settings = { inventory: DEFAULT_INVENTORY, rucksack: DEFAULT_RUCKSACK, rest: REST_DEFAULTS, restBySlot: {} };

test('vier Einheiten A–D', () => {
  assert.deepEqual(UNITS.map((u) => u.id), ['A', 'B', 'C', 'D']);
});

test('jeder Platz ist vollständig und für beide Orte auflösbar', () => {
  for (const u of UNITS) {
    for (const s of u.slots) {
      assert.ok(['skill', 'compound', 'isolation'].includes(s.kind), s.id);
      assert.ok(s.sets[0] >= 1 && s.sets[0] <= s.sets[1], `${s.id} Sätze`);
      assert.ok(s.range[0] > 0 && s.range[0] < s.range[1], `${s.id} Bereich`);
      if (s.ladder) assert.ok(LADDERS[s.ladder], `${s.id} Leiter`);
      else for (const loc of ['home', 'park']) assert.ok(EXERCISES[s.ex[loc]], `${s.id} ${loc}`);
      for (const loc of ['home', 'park']) {
        const levels = s.ladder ? LADDERS[s.ladder].stages.length : 1;
        for (let lv = 1; lv <= levels; lv++) {
          const r = resolveSlot(s, loc, s.ladder ? { [s.ladder]: lv } : {});
          assert.ok(r.name && r.exKey.endsWith(`@${loc}`), `${s.id} ${loc} ${lv}`);
          assert.ok(r.range[0] < r.range[1], `${s.id} ${loc} ${lv} Bereich`);
        }
      }
    }
  }
});

test('Supersätze haben genau zwei Partner', () => {
  for (const u of UNITS) {
    const groups = {};
    for (const s of u.slots) if (s.group) groups[s.group] = (groups[s.group] ?? 0) + 1;
    for (const [g, n] of Object.entries(groups)) assert.equal(n, 2, `${u.id} Gruppe ${g}`);
  }
});

test('jede Leiter kommt genau einmal im Plan vor', () => {
  const used = UNITS.flatMap((u) => u.slots.filter((s) => s.ladder).map((s) => s.ladder));
  assert.deepEqual([...used].sort(), [...LADDER_ORDER].sort());
  assert.deepEqual(Object.keys(LADDERS).sort(), [...LADDER_ORDER].sort());
});

test('innerhalb einer Einheit hat jede Übung einen eigenen Schlüssel', () => {
  for (const u of UNITS) {
    for (const loc of ['home', 'park']) {
      const keys = u.slots.map((s) => resolveSlot(s, loc, {}).exKey);
      assert.equal(new Set(keys).size, keys.length, `${u.id} ${loc}`);
    }
  }
});

test('Leiterstufen werden aufgelöst', () => {
  const skill = UNITS[0].slots[0];
  const lv1 = resolveSlot(skill, 'home', { hspu: 1 });
  assert.equal(lv1.name, 'Pike-Liegestütz');
  assert.deepEqual(lv1.criterion, { reps: 5, sets: 3 });
  const lv4 = resolveSlot(skill, 'home', { hspu: 4 });
  assert.equal(lv4.mode, 'time');
  assert.equal(lv4.target, 45);
  assert.equal(lv4.criterion, null);
  assert.equal(resolveSlot(skill, 'home', { hspu: 99 }).level, 9);
  const dips = UNITS[0].slots.find((s) => s.ladder === 'dips');
  assert.equal(resolveSlot(dips, 'park', { dips: 2 }).name, 'Barren-Dips');
  assert.equal(resolveSlot(dips, 'home', { dips: 2 }).name, 'Ring-Dips');
});

test('Ersatzübungen je Ort', () => {
  const b2 = UNITS[0].slots.find((s) => s.id === 'A-B2');
  assert.equal(resolveSlot(b2, 'home').name, 'Latzug einarmig');
  assert.equal(resolveSlot(b2, 'home').loadMode, 'seilzug');
  assert.equal(resolveSlot(b2, 'park').name, 'Klimmzug schulterbreit');
});

test('Lasten je Ort: im Park nur mit Rucksack', () => {
  assert.deepEqual(kgList(loadsFor('rucksack', 'park', false, settings)), [0]);
  assert.deepEqual(kgList(loadsFor('rucksack', 'park', true, settings)), [0, 2, 4, 11, 13, 15]);
  assert.deepEqual(kgList(loadsFor('seilzug', 'park', true, settings)), [0]);
  assert.equal(kgList(loadsFor('seilzug', 'home', false, settings)).at(-1), 34);
  assert.deepEqual(kgList(loadsFor(null, 'home', false, settings)), [0]);
});

test('Pausen nach Übungsart und im Supersatz', () => {
  const a = UNITS[0];
  const r = (id) => restFor(resolveSlot(a.slots.find((s) => s.id === id), 'home'), settings);
  assert.equal(r('A-skill'), 150);
  assert.equal(r('A-A1'), 90);
  const single = resolveSlot(UNITS[1].slots.find((s) => s.id === 'B-1'), 'home');
  assert.equal(restFor(single, settings), 120);
  const curl = resolveSlot(UNITS[2].slots.find((s) => s.id === 'C-C'), 'home');
  assert.equal(restFor(curl, settings), 90);
  assert.equal(restFor(single, { ...settings, restBySlot: { 'B-1': 105 } }), 105);
});

test('jede Übung hat Bereich und Muskelgruppen (für Volumen und Phase 3)', () => {
  const all = [...Object.entries(LADDERS), ...Object.entries(EXERCISES)];
  for (const [id, x] of all) {
    assert.ok(AREAS[x.area], `${id}: Bereich`);
    assert.ok(Array.isArray(x.muscles) && x.muscles.length, `${id}: Muskelgruppen`);
    for (const m of x.muscles) assert.ok(MUSCLES[m], `${id}: ${m}`);
  }
  for (const u of UNITS) {
    for (const s of u.slots) {
      for (const loc of ['home', 'park']) {
        const r = resolveSlot(s, loc, {});
        assert.ok(r.area && r.muscles.length && r.testKey, `${s.id} ${loc}`);
      }
    }
  }
});

test('Einstufung gilt je Leiter bzw. je Übung, nicht je Stufe oder Ort', () => {
  const skill = UNITS[0].slots[0];
  assert.equal(resolveSlot(skill, 'home', { hspu: 3 }).testKey, 'hspu');
  assert.equal(resolveSlot(skill, 'park', { hspu: 5 }).testKey, 'hspu');
  const b2 = UNITS[0].slots.find((s) => s.id === 'A-B2');
  assert.equal(resolveSlot(b2, 'home').testKey, 'latzug-einarmig');
  assert.equal(resolveSlot(b2, 'park').testKey, 'klimmzug-schulterbreit');
});
