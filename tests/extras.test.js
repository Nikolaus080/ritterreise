// Aufwärmsätze, Leistungsabfall/leichte Woche, Läufe, Auswertung, Technik-Links.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { planWarmupSets } from '../js/logic/warmup.js';
import { isWorse, showRecovery, recoveryChoice, lightActive } from '../js/logic/recovery.js';
import { runsDue, nextRunType, pace, fmtPace, makeRun, monthKm } from '../js/logic/runs.js';
import { weeklyVolume, entryRecords, e1rm, exerciseSeries, bandState, monthReview } from '../js/logic/stats.js';
import { LINKS } from '../js/links.js';
import { LADDERS, EXERCISES } from '../js/catalog.js';

const set = (value, rir = 2, kg = 0) => ({ value, rir, kg });
const day = (d, h = 10) => new Date(2026, 11, d, h).toISOString(); // Dezember 2026, Mo = 7.

test('Aufwärmsätze: Skill eine Stufe tiefer, Gym 50 % und 75 %, nicht bei offenem Test', () => {
  const slots = [
    { kind: 'skill', ladder: 'hspu', level: 3, stage: 'pike-defizit', name: 'Pike-Liegestütz mit Defizit', range: [3, 6], targetValue: 6 },
    { kind: 'isolation', name: 'Seitheben', range: [10, 15] },
    { kind: 'compound', name: 'Bankdrücken', loadMode: 'langhantel', range: [6, 10], sets: [{ kg: 60 }] },
  ];
  const loads = () => Array.from({ length: 40 }, (_, i) => ({ kg: 20 + i * 2.5 }));
  const w = planWarmupSets(slots, loads);
  assert.equal(w[0][0].how, 'stage-down');
  assert.equal(w[0][0].stage, 'pike-erhoeht');
  assert.equal(w[0][0].value, 3);
  assert.deepEqual(w[1], []);
  assert.deepEqual(w[2].map((x) => x.kg), [30, 45]);
  assert.deepEqual(planWarmupSets([{ ...slots[0], test: {} }], loads), [[]]);
});

test('„schlechter“: ≥ 10 % und ≥ 2 Wdh. unter dem Schnitt der letzten 2 vergleichbaren', () => {
  const e = (vals, extra = {}) => ({ exKey: 'x@home', kg: 0, mode: 'reps', stage: null, sets: vals.map((v) => set(v)), ...extra });
  assert.equal(isWorse(e([8, 7, 6]), [e([10, 10, 9]), e([10, 9, 9])]), true);
  assert.equal(isWorse(e([9, 9, 9]), [e([10, 10, 9]), e([10, 9, 9])]), false);
  assert.equal(isWorse(e([5]), [e([10]), e([10], { kg: 5 })]), false, 'nicht vergleichbar');
  assert.equal(isWorse(e([5], { light: true }), [e([10]), e([10])]), false);
});

test('Erholung prüfen: ab 2 schwächeren Übungen, einmal pro Woche; leichte Woche bis Sonntag', () => {
  const ent = (exKey, v) => ({ exKey, name: exKey, kg: 0, mode: 'reps', sets: [set(v), set(v)] });
  const sessions = [
    { id: 'a', endedAt: day(1), entries: [ent('a@home', 10), ent('b@home', 10)] },
    { id: 'b', endedAt: day(3), entries: [ent('a@home', 10), ent('b@home', 10)] },
    { id: 'c', endedAt: day(8), entries: [ent('a@home', 6), ent('b@home', 6)] },
  ];
  const now = new Date(2026, 11, 9, 12);
  const w = showRecovery(sessions, {}, now);
  assert.equal(w.length, 2);
  const meta = recoveryChoice({}, w, 'lighter', now);
  assert.equal(showRecovery(sessions, meta, now).length, 0, 'diese Woche schon gefragt');
  assert.equal(lightActive(meta, now), true);
  assert.equal(lightActive(meta, new Date(2026, 11, 13, 23)), true);
  assert.equal(lightActive(meta, new Date(2026, 11, 14, 1)), false);
  assert.equal(showRecovery(sessions, { pause: { active: true } }, now).length, 0);
});

test('Läufe: Wochenaufgabe, Wechsel locker/Intervalle, Pace', () => {
  const plan = { week: ['kraft', 'kraft', 'kraft', 'kraft', 'kraft', 'lauf', null] };
  const run = (d, planned, runType) => ({ id: `r${d}`, kind: 'run', planned, runType, endedAt: day(d), distanceM: 5000, durationSec: 1800, entries: [] });
  const now = new Date(2026, 11, 10);
  assert.deepEqual(runsDue(plan, [], now), { goal: 1, done: 0, open: 1 });
  assert.deepEqual(runsDue(plan, [run(8, false, 'easy')], now), { goal: 1, done: 0, open: 1 }, 'freiwillig zählt nicht');
  assert.deepEqual(runsDue(plan, [run(8, true, 'easy')], now), { goal: 1, done: 1, open: 0 });
  assert.equal(nextRunType([]), 'easy');
  assert.equal(nextRunType([run(1, true, 'easy'), run(3, false, 'easy')]), 'intervals');
  assert.equal(pace(1800, 5000), 360);
  assert.equal(fmtPace(332), '5:32 /km');
  assert.equal(pace(1800, 0), null);
  assert.equal(monthKm([run(1, true, 'easy'), run(3, true, 'easy')], now), 10);
});

test('Lauf-Eintrag wird geprüft und hat das Speicherformat', () => {
  const r = makeRun({ planned: true, runType: 'intervals', minutes: 42, km: 6.2, count: 6, intervalM: 400, avgSec: 95, restSec: 90, effort: 7 }, new Date(2026, 11, 7, 9, 42));
  assert.equal(r.ok, true);
  assert.equal(r.session.kind, 'run');
  assert.equal(r.session.distanceM, 6200);
  assert.equal(r.session.durationSec, 2520);
  assert.deepEqual(r.session.intervals, { count: 6, distanceM: 400, avgSec: 95, restSec: 90, laps: [] });
  assert.deepEqual(r.session.entries, []);
  assert.equal(r.session.talk, null);
  assert.equal(makeRun({ minutes: 0 }).ok, false);
  assert.equal(makeRun({ minutes: 30, km: 500 }).ok, false);
  assert.equal(makeRun({ minutes: 30, effort: 15 }).session.effort, 10);
});

test('Wochenvolumen: Hauptmuskel 1, Hilfsmuskeln ½, nur RIR ≤ 3, Läufe nicht', () => {
  const sessions = [
    { id: 'a', endedAt: day(8), entries: [{ muscles: ['brust', 'trizeps'], sets: [set(8, 2), set(8, 3), set(8, 5)] }] },
    { id: 'r', kind: 'run', endedAt: day(8), entries: [] },
    { id: 'old', endedAt: day(1), entries: [{ muscles: ['brust'], sets: [set(8)] }] },
  ];
  const v = weeklyVolume(sessions, new Date(2026, 11, 9));
  assert.equal(v.brust, 2);
  assert.equal(v.trizeps, 1);
  assert.equal(bandState(9), 'unter');
  assert.equal(bandState(15), 'im');
  assert.equal(bandState(21), 'ueber');
});

test('Rekorde: Gleichstand nein, leichtere Bedingung nein, Startwert nein', () => {
  const e = (vals, kg = 0, extra = {}) => ({ baseKey: 'kl', exKey: 'kl@home', name: 'Klimmzug', mode: 'reps', kg, range: [5, 10], sets: vals.map((v) => set(v, 2, kg)), ...extra });
  assert.deepEqual(entryRecords(e([10]), []), [], 'erster Eintrag ist Startwert');
  assert.deepEqual(entryRecords(e([10]), [e([10])]), [], 'Gleichstand');
  assert.equal(entryRecords(e([11]), [e([10])])[0].type, 'reps');
  assert.deepEqual(entryRecords(e([11]), [e([12], 5)]), [], 'früher mit mehr Gewicht mehr geschafft');
  assert.equal(entryRecords(e([11], 5), [e([12], 0), e([9], 5)]).some((r) => r.type === 'reps'), true, 'Wdh.-Rekord bei diesem Gewicht');
  assert.equal(entryRecords(e([6], 10), [e([8], 5)]).some((r) => r.type === 'kg'), true);
  const lad = (stage, vals) => ({ ...e(vals), ladder: 'dips', stage, baseKey: `dips/${stage}` });
  assert.equal(entryRecords(lad('ring-dips', [5]), [lad('negativ', [10])])[0].type, 'stage');
});

test('1RM-Schätzung nur bis Wdh. + RIR ≤ 10, Verlauf je Übung', () => {
  assert.equal(e1rm(100, 5, 0), 116.7);
  assert.equal(e1rm(100, 9, 2), null);
  assert.equal(e1rm(0, 5), null);
  const sessions = [
    { id: 'a', endedAt: day(1), location: 'gym', entries: [{ optionId: 'bank', baseKey: 'bank', name: 'Bank', mode: 'reps', kg: 60, sets: [set(8, 2, 60)] }] },
    { id: 'b', endedAt: day(3), location: 'home', entries: [{ ladder: 'dips', stage: 'barren', name: 'Barren', mode: 'reps', sets: [set(8)] }] },
  ];
  const s = exerciseSeries(sessions, 'bank');
  assert.equal(s.length, 1);
  assert.equal(s[0].estimated, true);
  assert.equal(exerciseSeries(sessions, 'ladder:dips')[0].value, 8);
  const m = monthReview(sessions, [{ at: day(2), ladder: 'dips', from: 2, to: 3 }], new Date(2026, 11, 10));
  assert.equal(m.strength, 2);
  assert.equal(m.levelUps[0].to, 3);
});

test('Technik-Links: Format und Abdeckung', () => {
  for (const [k, v] of Object.entries(LINKS)) {
    assert.ok(v.url === null || v.url.startsWith('https://'), k);
    assert.ok(Array.isArray(v.points), k);
  }
  let missing = 0;
  for (const [id, L] of Object.entries(LADDERS)) if (!L.hidden) for (const st of L.stages) if (!LINKS[`${id}/${st.id}`] && !LINKS[`${id}/${st.id}@park`]) missing++;
  assert.ok(missing <= 3, `${missing} Leiterstufen ohne Link`);
  assert.ok(Object.keys(EXERCISES).filter((id) => !EXERCISES[id].hidden && !LINKS[id]).length <= 5);
});

test('alle Module lassen sich laden (Exporte passen zusammen)', async () => {
  for (const dir of ['js', 'js/logic', 'js/ui']) {
    for (const f of readdirSync(new URL(`../${dir}`, import.meta.url)).filter((x) => x.endsWith('.js') && x !== 'app.js')) {
      await import(`../${dir}/${f}`);
    }
  }
});
