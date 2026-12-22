// Pilates im Spiel (entwuerfe/pilates.md Abschnitt 3, PROJEKTPLAN 9.4): volle Klassen-XP, Siegel für den verwandten Ast.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, quality, pilatesSeals, seals } from '../js/game/engine.js';
import { CLASSES, CLASS_ORDER, PILATES_BRANCH, SPECIAL } from '../js/game/world.js';
import { LADDERS, EXERCISES, stageIdOf, optionInfo } from '../js/catalog.js';
import { defaultPlan } from '../js/logic/week.js';

const plan = defaultPlan();
const day = (i) => new Date(2026, 0, 5 + i, 18);
const set = (value, more = {}) => ({ value, rir: 2, quality: 'sauber', ...more });
const session = (i, entries, more = {}) => ({ id: `p${i}`, kind: 'strength', location: 'pilates', endedAt: day(i).toISOString(), entries, ...more });
const play = (sessions, { ladders = {}, game = {}, days = 1 } = {}) =>
  simulate({ sessions, plan, meta: {}, ladders, game: { startedAt: day(0).toISOString(), ...game }, now: day(days) });
const top = (id) => stageIdOf(id, LADDERS[id].stages.length);
const ladderEntry = (id, level = 1) => ({ ladder: id, stage: stageIdOf(id, level), optionId: `ladder:${id}`, baseKey: `${id}/${stageIdOf(id, level)}`, kind: LADDERS[id].kind, muscles: LADDERS[id].muscles, area: LADDERS[id].area, range: [6, 12], goal: 8, sets: [set(8), set(8)] });
const bandEntry = (id, kg, value = 12) => ({ optionId: id, baseKey: id, loadMode: 'band', kind: 'isolation', muscles: EXERCISES[id]?.muscles ?? ['schultern'], area: 'push', range: [10, 15], goal: 12, sets: [set(value, { kg })] });
const pilatesLadders = Object.keys(PILATES_BRANCH).filter((id) => LADDERS[id]);
const pilatesBands = Object.keys(PILATES_BRANCH).filter((id) => !LADDERS[id]);

test('jede Übung der Siegel-Tabelle steht im Katalog und zeigt auf einen Ast', () => {
  const branches = CLASS_ORDER.flatMap((c) => CLASSES[c].branches);
  for (const [id, branch] of Object.entries(PILATES_BRANCH)) {
    assert.ok(branches.includes(branch), `${id} → ${branch}`);
    assert.ok(LADDERS[id] || EXERCISES[id]?.load === 'band', `${id} fehlt im Katalog (Leiter oder Band-Übung)`);
    assert.ok(!branches.includes(id), `${id} ist selbst kein Ast`);
  }
  for (const b of ['handstand', 'planche', 'backlever', 'muscleup', 'haengen']) assert.ok(!Object.values(PILATES_BRANCH).includes(b), `${b} bleibt Calisthenics`);
});

test('ohne Pilates kein Siegel, erste Stufe nach der ersten Einheit, letzte Stufe = 4 Siegel', () => {
  assert.deepEqual(pilatesSeals({}, []), {});
  for (const id of pilatesLadders) {
    const b = PILATES_BRANCH[id];
    const n = LADDERS[id].stages.length;
    for (let lv = 1; lv <= n; lv++) assert.equal(pilatesSeals({}, [session(0, [ladderEntry(id, lv)])])[b] ?? 0, seals(id, lv), `${id} Stufe ${lv}`);
    assert.equal(pilatesSeals({ [id]: n }, [])[b], 4);
  }
});

test('Band-Übungen: höchste geschaffte Bandstärke = Siegel', () => {
  for (const id of pilatesBands) {
    const b = PILATES_BRANCH[id];
    assert.equal(pilatesSeals({}, [session(0, [bandEntry(id, 1)]), session(1, [bandEntry(id, 3)])])[b], 3, id);
    assert.equal(pilatesSeals({}, [session(0, [bandEntry(id, 4, 5)])])[b], undefined, 'unter dem Bereich');
    assert.equal(pilatesSeals({}, [session(0, [bandEntry(id, 4)], { light: true })])[b], undefined, 'leichte Einheit');
    const failed = bandEntry(id, 4);
    failed.sets[0].quality = 'nicht';
    assert.equal(pilatesSeals({}, [session(0, [failed])])[b], undefined, 'nicht geschafft');
  }
});

test('Pilates bricht Siegel im verwandten Ast, Leiterstand und Sonderklasse bleiben Calisthenics', () => {
  const g = play([session(0, [ladderEntry('pilates-side-bend')])], { ladders: { 'pilates-side-bend': top('pilates-side-bend') } });
  const flag = g.classes.moench.branches.find((b) => b.id === 'humanflag');
  assert.equal(flag.possible, 4);
  assert.equal(flag.pilates, 4);
  assert.equal(flag.level, 0);
  assert.deepEqual(g.specials, []);
  assert.ok(SPECIAL.some((s) => s.ladder === 'humanflag'));
});

test('Querverbindungen brauchen weiter die echte Leiter', () => {
  const g = play([], { ladders: { 'pilates-trizeps-pushup': top('pilates-trizeps-pushup'), 'pilates-leg-pull-front': top('pilates-leg-pull-front'), muscleup: top('muscleup'), planche: top('planche') } });
  const s = (c, id) => g.classes[c].branches.find((b) => b.id === id).possible;
  assert.equal(s('ritter', 'dips'), 4);
  assert.equal(s('assassine', 'muscleup'), 0);
  assert.equal(s('magier', 'planche'), 0);
});

test('volle Klassen-XP und Grund-XP: gleiche Übung an anderem Ort gibt dasselbe', () => {
  const entries = Object.keys(PILATES_BRANCH).map((id) => (LADDERS[id] ? ladderEntry(id) : bandEntry(id, 1)));
  const a = play([session(0, entries)]);
  const b = play([session(0, entries, { location: 'home' })]);
  assert.equal(a.xp, b.xp);
  assert.ok(a.xp > 0);
  assert.equal(a.thisWeek.done, 1);
  for (const c of CLASS_ORDER) {
    assert.ok(a.classes[c].xp > 0, c);
    assert.equal(a.classes[c].xp, b.classes[c].xp, c);
  }
});

test('Hauptmuskel laut Tabelle 2.2 bestimmt die Klasse', () => {
  const main = { 'pilates-pushup': 'brust', 'pilates-trizeps-pushup': 'trizeps', 'pilates-leg-pull-front': 'rumpf', 'pilates-teaser': 'rumpf', 'pilates-side-bend': 'rumpf', 'pilates-latzug-band': 'ruecken', 'pilates-rudern-band': 'ruecken', 'pilates-pull-apart': 'hintere-schulter', 'pilates-bridge-einbeinig': 'hamstrings', 'pilates-thigh-stretch': 'quadrizeps', 'pilates-leg-pull-back': 'trizeps', 'pilates-curl-band': 'bizeps' };
  for (const [id, m] of Object.entries(main)) assert.equal((LADDERS[id] ?? optionInfo(id))?.muscles[0], m, id);
});

test('nicht geschaffte Sätze erreichen das Tagesziel nicht', () => {
  assert.ok(Math.abs(quality({ goal: 8, sets: [set(8)] }) - 1.1) < 1e-9);
  assert.ok(Math.abs(quality({ goal: 8, sets: [set(8, { quality: 'nicht' })] }) - 0.55) < 1e-9);
});

test('Pilates lädt die Spezialattacke des verwandten Asts', () => {
  const g0 = { gates: { ritter: day(35).toISOString() }, talentLog: ['einarmls:0', 'einarmls:1'].map((key) => ({ key, at: day(40).toISOString() })) };
  const list = Array.from({ length: 41 }, (_, i) => session(i, [ladderEntry('pilates-pushup', LADDERS['pilates-pushup'].stages.length)]));
  const g = play(list, { game: g0, days: 41 });
  assert.equal(g.learned[0]?.ladder, 'einarmls');
  const more = play([...list, session(41, [ladderEntry('pilates-pushup')])], { game: g0, days: 42 });
  assert.ok(more.events.some((e) => e.type === 'special' && e.name === 'Einhandschlag'));
});
