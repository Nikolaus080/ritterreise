// Spiel-Engine (Abschnitt 9): Kurven, XP-Profil, Kampf S7/K2, Wachfeuer mit Joker, Karte, Truhen, Pixel-Art.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, levelFromXp, levelNeed, classNeed, xpProfile, quality, entryXp, regionMap, monsterFor, monsterAttack, hpMax, armorOf, chestContents, seals } from '../js/game/engine.js';
import { REGIONS, CLASSES, titleFigure, CLASS_ORDER, MONSTER_NAMES, CHESTS } from '../js/game/world.js';
import { defaultPlan } from '../js/logic/week.js';
import { ART } from '../js/art.js';

const plan = defaultPlan(); // Mo–Fr Kraft, Sa Lauf, So frei
const set = (value) => ({ value, rir: 2 });
const unit = (d) => ({
  id: `s${d.getTime()}`, kind: 'strength', endedAt: d.toISOString(), location: 'home', entries: [
    { kind: 'skill', ladder: 'hspu', stage: 'pike', muscles: ['schultern', 'trizeps'], area: 'push', goal: 5, baseKey: 'h', exKey: 'h@home', sets: [set(5), set(5), set(5)] },
    { kind: 'compound', muscles: ['brust', 'trizeps'], area: 'push', goal: 10, baseKey: 'b', exKey: 'b@home', sets: [set(10), set(10), set(10)] },
    { kind: 'compound', muscles: ['quadrizeps', 'gesaess'], area: 'beine', goal: 10, baseKey: 'q', exKey: 'q@home', sets: [set(10), set(10), set(10)] },
    { kind: 'isolation', muscles: ['bizeps'], area: 'pull', goal: 10, baseKey: 'c', exKey: 'c@home', sets: [set(10), set(10)] },
  ],
});
const run = (d) => ({ id: `r${d.getTime()}`, kind: 'run', runType: 'easy', endedAt: d.toISOString(), durationSec: 1800, distanceM: 5000, entries: [] });
const start = new Date(2026, 0, 5, 18); // Montag
function play(days, pattern, extra = {}) {
  const sessions = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    const p = pattern(i % 7, Math.floor(i / 7));
    if (p === 'k') sessions.push(unit(d));
    if (p === 'l') sessions.push(run(d));
  }
  const now = new Date(start);
  now.setDate(now.getDate() + days);
  return simulate({ sessions, plan, meta: extra.meta ?? {}, ladders: extra.ladders ?? {}, game: { startedAt: start.toISOString(), ...(extra.game ?? {}) }, now });
}
const PLAN = (wd) => ['k', 'k', 'k', 'k', 'k', 'l', null][wd];

test('Kurven: Level 50 + 25 × (n − 1), Klassen 100 + 50 × (n − 1)', () => {
  assert.equal(levelNeed(1), 50);
  assert.equal(levelNeed(3), 100);
  assert.equal(classNeed(2), 150);
  assert.deepEqual(levelFromXp(0), { level: 1, into: 0, need: 50, start: 0 });
  assert.equal(levelFromXp(50).level, 2);
  assert.equal(levelFromXp(124).level, 2);
  assert.equal(levelFromXp(125).level, 3);
  assert.equal(hpMax(1, 0), 110);
  assert.equal(armorOf(3), 3);
});

test('XP-Profil und Qualität gegen das eigene Tagesziel', () => {
  assert.deepEqual(xpProfile(['bizeps']), { bogenschuetze: 1 });
  const p = xpProfile(['brust', 'trizeps']);
  assert.equal(p.ritter, 0.7);
  assert.ok(Math.abs(p.bogenschuetze - 0.3) < 1e-9);
  const e = (v) => ({ goal: 10, sets: [set(v)] });
  assert.ok(Math.abs(quality(e(10)) - 1.1) < 1e-9);
  assert.ok(Math.abs(quality(e(8)) - 0.55) < 1e-9);
  assert.ok(Math.abs(quality(e(12)) - 1.32) < 1e-9);
  assert.ok(Math.abs(quality(e(12), [{}]) - 1.65) < 1e-9);
  assert.ok(entryXp({ kind: 'skill', sets: [set(5)], goal: 5 }) > entryXp({ kind: 'isolation', sets: [set(5)], goal: 5 }));
});

test('nach Plan: Freibauer nach der ersten Einheit, Level 10 und Waffenträger nach etwa 4 Wochen, keine Niederlage', () => {
  const w1 = play(1, PLAN);
  assert.equal(w1.level, 2);
  assert.equal(w1.standName, 'Freibauer');
  const w4 = play(28, PLAN);
  assert.ok(w4.level >= 9 && w4.level <= 11, `Level ${w4.level}`);
  assert.equal(w4.defeats, 0);
  assert.ok(w4.chests.length >= 8);
  assert.ok(w4.col >= 6, `Feld ${w4.col}: gut die Hälfte des Dorfs nach 4 Wochen`);
  assert.ok(play(56, PLAN).regionIdx >= 1, 'Dorf in 5 bis 8 Wochen geschafft (kleiner Test-Verlauf, ohne Talente)');
  const w20 = play(140, PLAN);
  assert.equal(w20.defeats, 0);
  assert.ok(w20.regionIdx >= 3 && w20.regionIdx <= 5, `Region ${w20.regionIdx}`);
  assert.equal(w20.streak, 20);
  assert.ok(w20.wachBonus === 0.25);
});

test('ohne Training: nach gut einer Woche besiegt, Fortschritt im Level weg', () => {
  const r = play(7 + 14, (wd, w) => (w === 0 ? PLAN(wd) : null));
  assert.ok(r.defeats >= 1);
  assert.equal(r.col, 0);
  assert.equal(r.into, 0);
  const early = play(7 + 6, (wd, w) => (w === 0 ? PLAN(wd) : null));
  assert.equal(early.defeats, 0, 'nicht schon nach 6 Tagen');
});

test('Pause-Modus: keine Angriffe, Wachfeuer ruht', () => {
  const pause = { startedAt: new Date(2026, 0, 12).toISOString(), endedAt: new Date(2026, 1, 9).toISOString() };
  const r = play(35, (wd, w) => (w === 0 ? PLAN(wd) : null), { meta: { pauses: [pause] } });
  assert.equal(r.defeats, 0);
  assert.equal(r.events.filter((e) => e.type === 'attack' && Date.parse(e.at) > Date.parse(pause.startedAt) && Date.parse(e.at) < Date.parse(pause.endedAt)).length, 0);
  assert.equal(r.streak, 1);
});

test('Wachfeuer: 2/3-Regel, Monats-Joker, Antwort „ausgehen lassen“', () => {
  const thin = (wd, w) => (w === 1 ? ['k', 'k', null, null, null, null, null][wd] : PLAN(wd)); // Woche 2: nur 2 von 6
  const r = play(21, thin);
  assert.equal(r.weeks[1].result, 'joker');
  assert.equal(r.streak, 2, 'Joker hält das Feuer, zählt aber nicht als Woche');
  const burn = play(21, thin, { game: { joker: { [r.weeks[1].week]: 'burn' } } });
  assert.equal(burn.weeks[1].result, 'out');
  assert.equal(burn.streak, 1);
  // zweiter Fehltritt im selben Monat ohne Amulett: aus
  const two = play(28, (wd, w) => (w === 1 || w === 2 ? null : PLAN(wd)));
  assert.equal(two.weeks[2].result, 'out');
});

test('Karte, Monster, Angriff und Truhen', () => {
  for (let i = 0; i < REGIONS.length; i++) {
    const m = regionMap(i);
    assert.equal(m.cols.at(-1).fields[0].type, 'boss');
    assert.equal(m.cols.flatMap((c) => c.fields.filter((f) => f.type === 'monster')).length, REGIONS[i].fights);
    for (const t of ['monster', 'elite', 'boss']) {
      const mo = monsterFor(i, t);
      assert.ok(MONSTER_NAMES[mo.id], mo.id);
      assert.ok(ART.monsters[mo.id], `Pixel-Art für ${mo.id}`);
    }
  }
  assert.equal(monsterAttack(0, false), 20);
  assert.equal(monsterAttack(1, false), 26);
  assert.equal(monsterAttack(0, true), 40);
  assert.deepEqual(regionMap(2), regionMap(2), 'deterministisch');
  const c = chestContents('holz', 0, 42);
  assert.equal(c.gold, 15);
  assert.deepEqual(chestContents('gold', 1, 7), chestContents('gold', 1, 7));
  for (const k of Object.values(CHESTS)) assert.ok(ART.items[k.icon]);
});

test('Siegel bei 25 / 50 / 75 / 100 % der Leiter, Titel erst ab Knappe', () => {
  assert.equal(seals('hspu', 0), 0);
  assert.equal(seals('hspu', 3), 1); // 9 Stufen: 3 / 5 / 7 / 9
  assert.equal(seals('hspu', 5), 2);
  assert.equal(seals('hspu', 9), 4);
  const shut = play(35, PLAN, { ladders: { hspu: 'wand-teil' } });
  assert.equal(shut.classes.magier.title, null, 'Tor noch zu');
  const r = play(35, PLAN, { ladders: { hspu: 'wand-teil' }, game: { gates: { magier: new Date(2026, 0, 20).toISOString() } } });
  assert.equal(r.classes.magier.titleIdx, 2);
  assert.equal(r.classes.magier.title, 'Zauberer');
  const early = play(2, PLAN, { ladders: { hspu: 'wand-teil' } });
  assert.equal(early.classes.magier.title, null);
});

test('Pixel-Art: Stände, Titel aller sechs Klassen, Sonderklassen', () => {
  for (const s of ['bauer', 'freibauer', 'knappe', 'waffentraeger']) assert.ok(ART.figures[`stand:${s}`], s);
  for (const c of CLASS_ORDER) {
    assert.deepEqual(CLASSES[c].titles, ART.titles[c].map((t) => t.name), c);
    assert.deepEqual(CLASSES[c].titles.map((_, i) => titleFigure(c, i + 1)), ART.titles[c].map((t) => t.figure), c);
    for (const t of ART.titles[c]) assert.ok(ART.figures[t.figure], t.figure);
  }
  for (const f of Object.values(ART.figures)) assert.ok(f.w > 0 && f.p.length > 2);
  const all = JSON.stringify(ART);
  assert.doesNotMatch(all, /https?:/);
});
