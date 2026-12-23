// Skilltree (Abschnitt 13, 22.12.): Prüfungen, Titel mit allen Leitern, Siegelring, Bruchstücke, alte Spielstände.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../js/game/engine.js';
import { CLASSES, REGIONS } from '../js/game/world.js';
import { LADDERS } from '../js/catalog.js';
import { ARTIFACTS, dropPart, doneLevels, sealStage, stageGoal } from '../js/game/skilltree.js';
import { defaultPlan } from '../js/logic/week.js';

const plan = defaultPlan();
const set = (value) => ({ value, rir: 2 });
const entry = (kind, muscles, area, value) => ({ kind, muscles, area, goal: value, baseKey: muscles[0], exKey: `${muscles[0]}@home`, sets: [set(value), set(value), set(value)] });
const unit = (d) => ({
  id: `s${d.getTime()}`, kind: 'strength', endedAt: d.toISOString(), location: 'home',
  entries: [entry('compound', ['brust', 'trizeps'], 'push', 10), entry('compound', ['schultern'], 'push', 10), entry('compound', ['ruecken', 'bizeps'], 'pull', 10), entry('compound', ['quadrizeps'], 'beine', 10)],
});
const start = new Date(2026, 0, 5, 18);
const day = (n, h = 20) => { const d = new Date(start); d.setDate(d.getDate() + n); d.setHours(h); return d.toISOString(); };
function play(days, game = {}, ladders = {}, meta = {}) {
  const sessions = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    if (i % 7 < 5) sessions.push(unit(d));
  }
  return simulate({ sessions, plan, meta, ladders, game: { startedAt: start.toISOString(), ...game }, now: new Date(day(days, 23)) });
}
const NEW = { tree: { from: start.toISOString(), floor: {} } };
const at = (id, n) => LADDERS[id].stages[n - 1].id;
const seal = (ladder, n) => ({ ladder, at: day(n) });
const b = (r, c, id) => r.classes[c].branches.find((x) => x.id === id);

test('Ziele je Stufe kommen aus dem Katalog', () => {
  assert.equal(stageGoal('einarmls', 0), '3 × 8 je Seite');
  assert.equal(stageGoal('dips', 0), '3 × 30 s');
  assert.equal(stageGoal('dips', 2), '3 × 12');
  assert.equal(stageGoal('hspu', 0), '3 × 5');
  assert.deepEqual([0, 1, 2, 3].map((k) => sealStage('hspu', k)), [3, 5, 7, 9]);
});

test('eine Stufe zählt als geschafft, wenn ihr Ziel erfüllt oder die nächste erreicht ist', () => {
  const e = (vals) => ({ ...entry('compound', ['brust'], 'push', 12), ladder: 'dips', stage: 'ring-dips', range: [6, 12], setsMin: 3, sets: vals.map(set) });
  const s = (x, extra = {}) => ({ id: 'x', kind: 'strength', endedAt: day(1), entries: [x], ...extra });
  assert.equal(doneLevels({ dips: 3 }).dips, 2);
  assert.equal(doneLevels({ dips: 3 }, [s(e([12, 12, 11]))]).dips, 2);
  assert.equal(doneLevels({ dips: 3 }, [s(e([12, 12, 12]))]).dips, 3);
  assert.equal(doneLevels({ dips: 3 }, [s(e([12, 12, 12]), { light: true })]).dips, 2, 'leichte Woche zählt nicht');
});

test('Titel 1 mit der Prüfung zur Klasse, Titel 2 erst mit allen Leitern', () => {
  const ladders = { dips: at('dips', 6), einarmls: at('einarmls', 5), pseudoplanche: at('pseudoplanche', 6) };
  const g = { ...NEW, gates: { ritter: day(20) } };
  const r1 = play(40, g, ladders);
  assert.equal(r1.classes.ritter.title, 'Ritter');
  assert.equal(r1.name, 'Ritter');
  assert.ok(b(r1, 'ritter', 'dips').ready, 'Prüfung wartet, bricht nicht von selbst');
  const r2 = play(40, { ...g, sealLog: [seal('dips', 21), seal('dips', 22)], talentLog: [{ key: 'dips:0', at: day(21, 21) }] }, ladders);
  assert.equal(b(r2, 'ritter', 'dips').seals, 1, 'die vordere Leiter wartet am nächsten Siegel');
  assert.ok(b(r2, 'ritter', 'dips').waits);
  assert.deepEqual([...r2.classes.ritter.missing].sort(), ['einarmls', 'pseudoplanche']);
  assert.equal(r2.classes.ritter.titleIdx, 1);
  const r3 = play(40, { ...g, sealLog: ['dips', 'einarmls', 'pseudoplanche'].map((x) => seal(x, 22)) }, ladders);
  assert.equal(r3.classes.ritter.title, 'Edelritter');
  assert.equal(b(r3, 'ritter', 'dips').ready, false, 'erst einen Punkt in das Talent davor');
});

test('ohne die Übungen, ohne Tor oder ohne Siegel geht nichts', () => {
  const low = { dips: at('dips', 2) };
  const r = play(40, { ...NEW, gates: { ritter: day(20) }, sealLog: [seal('dips', 22)], talentLog: [{ key: 'dips:0', at: day(23) }] }, low);
  assert.equal(b(r, 'ritter', 'dips').seals, 0);
  assert.equal(b(r, 'ritter', 'dips').toGo, 1);
  assert.equal(r.classes.ritter.spent, 0);
  const shut = play(40, { ...NEW, sealLog: [seal('dips', 22)] }, { dips: at('dips', 6) });
  assert.equal(b(shut, 'ritter', 'dips').seals, 0);
});

test('Bruchstücke: vier von Monstern, das letzte vom Endboss, daraus höchstens ein Siegelring', () => {
  assert.equal(ARTIFACTS.length, REGIONS.length);
  ARTIFACTS.forEach((a, i) => assert.equal(a.region, REGIONS[i].id));
  assert.equal(dropPart([0, 1], 2, () => 0.99), 3, 'reicht es sonst nicht mehr, fällt sicher eins');
  assert.equal(dropPart([0, 1], 3, () => 0.99), null);
  assert.equal(dropPart([0, 1, 2, 3], 5, () => 0), null);
  const early = play(30);
  assert.ok(!early.artifacts[0].have.includes(4) || early.regionIdx > 0);
  const days = 100;
  const r = play(days);
  assert.ok(r.regionIdx >= 1, `Region ${r.regionIdx}`);
  assert.deepEqual([...r.artifacts[0].have].sort(), [0, 1, 2, 3, 4]);
  for (const e of r.events.filter((x) => x.type === 'fragment')) assert.equal(e.boss, e.n === 5);
  const m = play(days, { merges: [{ region: 'dorf', at: day(99) }, { region: 'dorf', at: day(99, 21) }, { region: 'unterwelt', at: day(99) }] });
  assert.equal(m.rings, 1);
  assert.ok(m.artifacts[0].merged);
});

test('Siegelring: geliehenes Siegel hebt den Titel, das Talent bleibt zu, eigene Prüfung löst ihn ab', () => {
  const ladders = { dips: at('dips', 6), einarmls: at('einarmls', 5), pseudoplanche: at('pseudoplanche', 1) };
  const g = { ...NEW, gates: { ritter: day(20) }, merges: [{ region: 'dorf', at: day(95) }], sealLog: ['dips', 'einarmls'].map((x) => seal(x, 22)), ringLog: [{ ladder: 'pseudoplanche', at: day(96) }], talentLog: [{ key: 'pseudoplanche:0', at: day(97) }] };
  const r = play(100, g, ladders);
  assert.equal(r.rings, 0);
  assert.ok(b(r, 'ritter', 'pseudoplanche').lent);
  assert.equal(r.classes.ritter.title, 'Edelritter');
  assert.equal(b(r, 'ritter', 'pseudoplanche').talents[0].rank, 0);
  const own = play(100, { ...g, sealLog: [...g.sealLog, seal('pseudoplanche', 98)] }, { ...ladders, pseudoplanche: at('pseudoplanche', 4) });
  assert.equal(b(own, 'ritter', 'pseudoplanche').lent, false);
  assert.equal(b(own, 'ritter', 'pseudoplanche').seals, 1);
  const twice = play(100, { ...g, ringLog: [...g.ringLog, { ladder: 'pseudoplanche', at: day(97) }] }, ladders);
  assert.equal(twice.rings, 0);
});

test('alte Spielstände: Talente, Punkte und Titel bleiben', () => {
  const ladders = { hspu: at('hspu', 5), muscleup: at('muscleup', 2), dips: at('dips', 3) };
  const old = { gates: { magier: day(14), assassine: day(14) }, talentLog: [{ key: 'hspu:0', at: day(20) }, { key: 'hspu:1', at: day(30) }] };
  const before = play(56, old, ladders); // vor dem ersten Start der neuen Version
  assert.equal(before.classes.magier.spent, 2);
  assert.equal(before.classes.magier.title, 'Zauberer');
  assert.equal(before.classes.assassine.title, 'Schattenläufer', 'Titel 1 von früher steht jetzt auf Platz 2');
  const tree = { from: day(56), floor: before.oldTitles };
  const after = play(70, { ...old, tree }, ladders);
  assert.equal(after.classes.magier.spent, 2);
  assert.equal(after.classes.magier.title, 'Zauberer');
  assert.equal(after.classes.magier.stage, 0, 'die Siegel der anderen Leitern fehlen weiter');
  for (const c of Object.keys(CLASSES)) assert.ok(after.classes[c].free >= 0, c);
});

test('schon gefundene Ausrüstung bleibt gleich: nach der Umstellung und nach späteren Level-ups', () => {
  const gates = Object.fromEntries(Object.keys(CLASSES).map((c, i) => [c, day(16, 8 + i)]));
  const gear = (r) => r.chests.flatMap((c) => c.items.filter((x) => x.kind === 'gear'));
  const sets = (r) => gear(r).map((x) => x.set);
  const tree = { from: day(80), floor: {} };
  // Alte Regel: Klasse mit den meisten Siegeln.
  const ladders = { dips: at('dips', 4), pistol: at('pistol', 3) };
  const before = play(80, { gates }, ladders);
  assert.ok(sets(before).includes('ritter'), 'Set der Klasse mit den meisten Siegeln');
  assert.deepEqual(gear(play(80, { gates, tree }, ladders)), gear(before));
  // Ohne ein einziges Siegel gab es früher keine Set-Teile, das bleibt für alte Truhen so.
  const none = play(80, { gates, tree }, {});
  assert.ok(sets(none).every((x) => !x));
  // Spätere Level-ups ändern weder alte noch neue Truhen.
  const log = [{ at: day(121), ladder: 'pistol', from: 3, to: LADDERS.pistol.stages.length }];
  const old = play(120, { gates, tree }, ladders);
  const later = play(122, { gates, tree }, { ...ladders, pistol: LADDERS.pistol.stages.at(-1).id }, { levelLog: log });
  assert.deepEqual(gear(later).slice(0, gear(old).length), gear(old));
});
