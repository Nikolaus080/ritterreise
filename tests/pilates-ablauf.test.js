// Pilates-Ablauf: Einheiten, Dauer, Geräte, Bewertung, Bandstärke (entwuerfe/pilates.md Abschnitt 2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { defaultPlan, buildRotation, buildUnit, roleOptions, unitMinutes } from '../js/logic/week.js';
import { evaluate, topReached, isBelow, targetText, suggestionText } from '../js/logic/progression.js';
import { resolveSlot, restFor, loadsFor } from '../js/logic/resolve.js';
import { bandLoads, fmtLoad, kgList } from '../js/logic/loads.js';
import { normalizePilates, PILATES_MINUTES, PILATES_REST } from '../js/logic/pilates.js';
import { entryRecords, exerciseSeries } from '../js/logic/stats.js';
import { normalizePlan, defaultSettings } from '../js/store.js';
import { SPLITS, WARMUP } from '../js/splits.js';
import { DEFAULT_PILATES_EQUIPMENT, optionInfo } from '../js/catalog.js';

const matte = { pilates: { ...DEFAULT_PILATES_EQUIPMENT } };
const band = { pilates: { ...DEFAULT_PILATES_EQUIPMENT, band: true } };
const planFor = (split, minutes) => ({ ...defaultPlan(), split, pilates: { setup: true, minutes } });

test('jeder Tag jedes Splits ergibt eine Pilates-Einheit nur aus Pilates-Übungen, in jeder Dauer', () => {
  for (const split of Object.keys(SPLITS)) for (const m of PILATES_MINUTES) for (const equipment of [matte, band]) for (const day of buildRotation(split)) {
    const u = buildUnit(day, 'pilates', planFor(split, m), { equipment });
    const where = `${split} ${day.dayId} ${m}`;
    assert.ok(u.slots.length >= 2, `${where}: nur ${u.slots.length} Übungen`);
    assert.ok(u.minutes <= m + 3, `${where}: ${u.minutes} Min.`);
    assert.equal(new Set(u.slots.map((s) => s.option)).size, u.slots.length, where);
    for (const s of u.slots) {
      assert.ok(optionInfo(s.option).places.includes('pilates'), `${where}: ${s.option}`);
      assert.notEqual(s.kind, 'skill', where);
    }
    assert.ok(WARMUP[u.warmup].length && WARMUP[u.cooldown].length);
  }
});

test('Pilates-Dauer ist unabhängig vom Zeitbudget der Krafttage', () => {
  const day = buildRotation('ppl5')[0];
  const n = (plan) => buildUnit(day, 'pilates', plan, { equipment: band }).slots.length;
  assert.equal(n({ ...planFor('ppl5', 30), minutes: 75 }), n({ ...planFor('ppl5', 30), minutes: 30 }));
  assert.ok(n(planFor('ppl5', 20)) < n(planFor('ppl5', 45)));
  const u = buildUnit(day, 'pilates', planFor('ppl5', 45), { equipment: band });
  assert.equal(u.minutes, Math.round(unitMinutes(u.slots, planFor('ppl5', 45), PILATES_REST)));
});

test('ohne Band rückt die Alternative der Rolle nach', () => {
  assert.deepEqual(roleOptions('breite', 'pilates', defaultPlan(), { equipment: matte }), ['pilates-swimming']);
  assert.deepEqual(roleOptions('breite', 'pilates', defaultPlan(), { equipment: band }), ['pilates-latzug-band']);
  assert.deepEqual(roleOptions('seitheben', 'pilates', defaultPlan(), { equipment: matte }), ['pilates-side-bend-arm']);
  assert.deepEqual(roleOptions('bizeps', 'pilates', defaultPlan(), { equipment: matte }), []);
});

const e = (vals, q = 'sauber', more = {}) => ({
  exKey: 'pilates-pushup/voll@pilates', mode: 'reps', range: [6, 12], target: null, kind: 'compound', setsMin: 3, criterion: null, kg: 0, tempo: false,
  sets: vals.map((value) => ({ value, kg: more.kg ?? 0, rir: 2, quality: q })), ...more,
});
const ladder = { level: 2, max: 3 };

test('Level-up erst nach zwei sauberen Einheiten am oberen Ende', () => {
  const top = e([12, 12, 12]);
  assert.equal(evaluate({ entry: top, prev: null, ladder }), null);
  assert.deepEqual(evaluate({ entry: top, prev: top, ladder }), { type: 'level-up', level: 3 });
  assert.equal(evaluate({ entry: top, prev: e([12, 12, 12], 'wackelig'), ladder }), null);
  assert.equal(evaluate({ entry: top, prev: e([12, 12, 10]), ladder }), null);
  assert.equal(topReached(e([12, 12, 12], 'wackelig')), false);
});

test('nicht geschafft zählt wie unter dem Bereich', () => {
  const bad = e([8, 8, 8], 'nicht');
  assert.equal(isBelow(bad), true);
  assert.equal(isBelow(e([8, 8, 8], 'wackelig')), false);
  assert.deepEqual(evaluate({ entry: bad, prev: bad, ladder }), { type: 'level-down', level: 1 });
});

test('Bandstärke: nur vorhandene Bänder, Steigerung zum nächsten Band', () => {
  const settings = { ...defaultSettings(), bands: [1, 3] };
  assert.deepEqual(kgList(loadsFor('band', 'pilates', false, settings)), [1, 3]);
  assert.deepEqual(kgList(bandLoads()), [1, 2, 3, 4]);
  const x = e([12, 12, 12], 'sauber', { kg: 1, loadMode: 'band' });
  const s = evaluate({ entry: x, prev: x, loads: [1, 3] });
  assert.deepEqual(s, { type: 'weight-up', kg: 3 });
  assert.equal(fmtLoad(3, 'band'), 'Band stark');
  assert.match(suggestionText(s, { loadMode: 'band' }), /Band stark/);
  assert.doesNotMatch(targetText({ spec: { mode: 'reps', range: [6, 12], loadMode: 'band' }, last: x, target: { value: 12, kg: 1, basis: 'letztes' } }), /kg/);
});

test('Auswertung rechnet Bandstärken nicht als Kilogramm', () => {
  const entry = (kg, v) => ({ optionId: 'pilates-curl-band', baseKey: 'pilates-curl-band', loadMode: 'band', mode: 'reps', range: [5, 20], kg, sets: [{ value: v, kg, rir: 1 }] });
  const sessions = [{ kind: 'strength', endedAt: '2026-12-01T10:00:00Z', location: 'pilates', entries: [entry(2, 6)] }];
  assert.deepEqual(exerciseSeries(sessions, 'pilates-curl-band').map((p) => [p.value, p.unit]), [[6, 'Wdh.']]);
  assert.deepEqual(entryRecords(entry(3, 6), [entry(2, 8)]).map((r) => r.text), ['Band stark']);
});

test('Pilates-Pausen sind kürzer, eigene Pausen gehen vor', () => {
  const spec = resolveSlot({ id: 'x', option: 'pilates-curl-band', sets: [3, 3], kind: 'isolation' }, 'pilates');
  assert.equal(restFor(spec, defaultSettings()), 60);
  assert.equal(restFor(spec, { ...defaultSettings(), restByExercise: { 'pilates-curl-band': 45 } }), 45);
});

test('alte Pläne ohne Pilates werden aufgefüllt', () => {
  const p = normalizePlan({ split: 'ou4', equipment: { home: { ringe: false } } });
  assert.deepEqual(p.pilates, { setup: false, minutes: 30 });
  assert.deepEqual(p.equipment.pilates, DEFAULT_PILATES_EQUIPMENT);
  assert.equal(p.equipment.home.ringe, false);
  assert.deepEqual(p.selection.pilates, {});
  assert.equal(normalizePilates({ setup: true, minutes: 60 }).minutes, 30);
});
