// Turnierplatz – PvP, Phase B1: Heerbanner, Kampf der Woche, Austausch-Text.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { armyFromState, weekMoves, starsFor, WEEK_BUDGET, DEFAULT_FORMATION } from '../js/pvp/army.js';
import { battle, seedOf, unseen, alliances, ULTIMATES, MAX_TIER, HP } from '../js/pvp/battle.js';
import { encode, decode, checkBanner, cleanName } from '../js/pvp/code.js';
import { simulate } from '../js/game/engine.js';
import { TALENTS } from '../js/game/talents.js';
import { CLASSES, CLASS_ORDER } from '../js/game/world.js';
import { SPLITS } from '../js/splits.js';
import { defaultPlan, suggestWeek, buildRotation, buildUnit } from '../js/logic/week.js';
import { resolveSlot } from '../js/logic/resolve.js';

const MONDAY = new Date(2026, 11, 21);
const planOf = (split, days, runs = 1) => ({ ...defaultPlan(), split, week: suggestWeek(days, runs) });
const at = (d, week = 0) => { const x = new Date(MONDAY); x.setDate(x.getDate() + d + 7 * week); x.setHours(18); return x.toISOString(); };

/** Einheit genau nach Plan. value/goal: Tagesziel getroffen, übertroffen oder verfehlt; sets = Satzzahl ändern. */
function unit(plan, i, d, { value = 10, sets = (n) => n, week = 0, rir = 2 } = {}) {
  const rot = buildRotation(plan.split);
  const day = rot[i % rot.length];
  const entries = buildUnit(day, 'home', plan, {}).slots.map((s) => ({
    ...resolveSlot(s, 'home', {}), goal: 10, sets: Array.from({ length: sets(s.sets[0]) }, () => ({ value, rir })),
  }));
  return { id: `u${week}-${d}-${i}`, kind: 'strength', dayId: day.dayId, location: 'home', endedAt: at(d, week), entries };
}
const run = (d) => ({ id: `r${d}`, kind: 'run', endedAt: at(d), durationSec: 1800, entries: [] });
function fullWeek(plan, o = {}) {
  let i = 0;
  return plan.week.flatMap((w, d) => (w === 'kraft' ? [unit(plan, i++, d, o)] : w === 'lauf' ? [run(d)] : []));
}
const moves = (w) => w.sessions.flatMap((s) => s.moves ?? []);
const total = (w) => moves(w).reduce((a, m) => a + m.v, 0);
const banner = (sessions, tier = 1, extra = {}) => ({
  v: 1, week: '2026-W52', sessions,
  units: tier === null ? [] : DEFAULT_FORMATION.map((c, slot) => ({ c, tier, slot, ...(tier >= 2 ? { ult: CLASSES[c].branches[0] } : {}) })),
  ...extra,
});

const PPL5 = planOf('ppl5', 5);
const WEEK = weekMoves(fullWeek(PPL5), PPL5, { week: MONDAY });
const WEEK3 = weekMoves(fullWeek(planOf('gk', 3)), planOf('gk', 3), { week: MONDAY });
const SEED = seedOf('ROT-WOLF-42', '2026-W52');

test('Sterne-Grenzen: unter 50 %, 50 %, 100 %, 100 % mit übertroffenem Ziel', () => {
  assert.equal(starsFor(0, 10), 0);
  assert.equal(starsFor(4.5, 10), 0);
  assert.equal(starsFor(5, 10), 1);
  assert.equal(starsFor(9.5, 10, true), 1);
  assert.equal(starsFor(10, 10), 2);
  assert.equal(starsFor(20, 10), 2, 'mehr Sätze bringen keinen dritten Stern');
  assert.equal(starsFor(10, 10, true), 3);
  assert.equal(starsFor(3, 0), 1, 'nicht geplante Gruppe');
});

test('Volle Woche ist in jedem Split gleich viel wert und gibt überall ★★', () => {
  for (const split of Object.keys(SPLITS)) {
    for (const days of [2, 3, 4, 5, 6]) {
      const plan = planOf(split, days);
      const w = weekMoves(fullWeek(plan), plan, { week: MONDAY });
      const want = WEEK_BUDGET * 1.1;
      assert.ok(Math.abs(total(w) - want) <= moves(w).length / 2 + 1, `${split} ${days} Tage: ${total(w)}`);
      for (const c of CLASS_ORDER) if (w.stars[c].planned) assert.equal(w.stars[c].stars, 2, `${split} ${days} ${c}`);
    }
  }
});

test('Kein Bonus über 100 %: mehr Sätze und zusätzliche Einheiten zählen nicht', () => {
  const extraSets = weekMoves(fullWeek(PPL5, { sets: (n) => n * 2 }), PPL5, { week: MONDAY });
  assert.ok(total(extraSets) <= WEEK_BUDGET * 1.1 + moves(extraSets).length / 2);
  assert.ok(CLASS_ORDER.every((c) => extraSets.stars[c].stars <= 2));
  const list = [...fullWeek(PPL5), unit(PPL5, 5, 6), unit(PPL5, 6, 6)];
  assert.deepEqual(weekMoves(list, PPL5, { week: MONDAY }), WEEK);
  const runs = weekMoves([0, 1, 2, 3].map(run), PPL5, { week: MONDAY });
  assert.equal(runs.sessions.length, 2, 'höchstens 2 Läufe');
});

test('Nur harte Sätze zählen, übertroffenes Ziel gibt ★★★', () => {
  assert.equal(total(weekMoves(fullWeek(PPL5, { rir: 5 }), PPL5, { week: MONDAY })), 0);
  const good = weekMoves(fullWeek(PPL5, { value: 11 }), PPL5, { week: MONDAY });
  assert.equal(good.stars.ritter.stars, 3);
  assert.ok(total(good) > total(WEEK));
});

test('Rekorde aus der Vorwoche werden erkannt, die Vorwoche selbst zählt nicht mit', () => {
  const old = unit(PPL5, 4, -3, { value: 10 });
  const w = weekMoves([{ ...unit(PPL5, 0, -7), id: 'alt' }, old, unit(PPL5, 0, 0, { value: 12 })], PPL5, { week: MONDAY });
  assert.equal(w.sessions.length, 1);
  assert.ok(w.sessions[0].moves.some((m) => m.r));
});

test('Vorgezogene Einheit: der Wochenplan zieht mit', () => {
  const list = [unit(PPL5, 0, 0), unit(PPL5, 2, 1), unit(PPL5, 3, 2), unit(PPL5, 4, 3), unit(PPL5, 5, 4)];
  const w = weekMoves(list, PPL5, { week: MONDAY });
  for (const c of CLASS_ORDER) if (w.stars[c].planned) assert.equal(w.stars[c].stars, 2, c);
});

test('Frühere Einheiten ändern sich nicht, wenn neue dazukommen', () => {
  const list = fullWeek(PPL5);
  for (let n = 1; n < list.length; n++) {
    assert.deepEqual(weekMoves(list.slice(0, n), PPL5, { week: MONDAY }).sessions, WEEK.sessions.slice(0, n));
  }
});

test('Banner enthält keine Trainingsdaten und keine Namen eigener Übungen', () => {
  const u = unit(PPL5, 0, 0);
  u.entries[0] = { ...u.entries[0], optionId: 'eigene-physio-knie', name: 'Physio Knie', kg: 77.5 };
  const w = weekMoves([u], PPL5, { week: MONDAY, custom: { 'eigene-physio-knie': { name: 'Physio Knie', muscles: ['brust'] } } });
  const text = JSON.stringify(banner(w.sessions));
  assert.doesNotMatch(text, /physio|knie|77\.5|T\d\d:|rir|kg/i);
  assert.equal(w.sessions[0].moves[0].ex, undefined);
  const keys = new Set(w.sessions.flatMap((s) => [...Object.keys(s), ...(s.moves ?? []).flatMap((m) => Object.keys(m))]));
  assert.deepEqual([...keys].sort(), ['c', 'd', 'ex', 'moves', 'up', 'v']);
});

test('armyFromState mit der echten Engine: Miliz ohne Tor, danach Titel und Spezialattacke', () => {
  const sessions = [];
  for (let k = 8; k >= 1; k--) sessions.push(...Array.from({ length: 5 }, (_, i) => unit(PPL5, i, i, { week: -k })));
  sessions.push(...fullWeek(PPL5));
  const o = { sessions, plan: PPL5, ladders: { hspu: 'wand-teil' }, now: new Date(at(6)) };
  const start = at(0, -8);
  const poor = armyFromState(simulate({ ...o, game: { startedAt: start } }), sessions, PPL5, { week: MONDAY });
  assert.deepEqual(poor.units, []);
  assert.equal(poor.week, '2026-W52');
  const game = { startedAt: start, gates: { magier: at(5, -6), ritter: at(5, -6) }, talentLog: [{ at: at(5, -3), key: 'hspu:0' }, { at: at(5, -2), key: 'hspu:1' }] };
  const rich = armyFromState(simulate({ ...o, game }), sessions, PPL5, { week: MONDAY, formation: ['magier', 'ritter'], ready: 'hspu' });
  assert.deepEqual(rich.units.map((u) => [u.c, u.slot]), [['magier', 0], ['ritter', 1]]);
  assert.equal(rich.units[0].tier, 2);
  assert.equal(rich.units[0].ult, 'hspu');
  assert.equal(rich.lead, 'magier');
  assert.deepEqual(decode(encode(rich)), { ok: true, banner: rich });
});

test('Gleiche Banner und gleicher Seed geben dasselbe Ergebnis, auch nach dem Austausch als Text', () => {
  const a = banner(WEEK.sessions, 2);
  const b = banner(WEEK3.sessions, 3, { name: 'Falke' });
  const r = battle(a, b, SEED);
  assert.deepEqual(battle(a, b, SEED), r);
  assert.deepEqual(battle(decode(encode(a)).banner, decode(encode(b)).banner, SEED), r);
  assert.notDeepEqual(battle(a, b, SEED + 1).log, r.log);
});

test('Später hochgeladene Züge würfeln keinen alten Zug neu', () => {
  const a = banner(WEEK.sessions, 2);
  const early = battle(a, banner(WEEK3.sessions.slice(0, 1), 2), SEED).log;
  const late = battle(a, banner(WEEK3.sessions, 2), SEED).log;
  const byId = new Map(late.map((e) => [e.id, e]));
  for (const e of early) {
    assert.ok(byId.has(e.id), e.id);
    assert.equal(byId.get(e.id).crit, e.crit);
    assert.equal(byId.get(e.id).element, e.element);
  }
  assert.equal(byId.size, late.length, 'Kennungen sind eindeutig');
  assert.equal(unseen(late, early.map((e) => e.id)).length, late.length - early.length);
  assert.ok(unseen(late, early.map((e) => e.id)).every((e) => e.s === 1));
});

test('Protokoll: Tage in Reihenfolge, Lebenspunkte und Schild in den Grenzen', () => {
  const { log } = battle(banner(WEEK.sessions, MAX_TIER, { king: true }), banner(WEEK3.sessions, 3), SEED);
  let d = 0;
  for (const e of log) {
    assert.ok(e.d >= d);
    d = e.d;
    for (const s of [0, 1]) {
      assert.ok(Number.isInteger(e.hp[s]) && e.hp[s] >= 0 && e.hp[s] <= HP);
      assert.ok(Number.isInteger(e.shield[s]) && e.shield[s] >= 0);
    }
  }
});

test('Klassen: Paladin schützt, Mönch heilt, Magier durchschlägt den Schild, erster Pfeil ist stärker', () => {
  const one = (c, v = 100, d = 0) => ({ d, up: {}, moves: [{ c, v }] });
  const solo = (c, sessions) => banner(sessions, 0, { units: [{ c, tier: 0, slot: 0 }] });
  const none = banner([], 0);
  const p = battle(solo('paladin', [one('paladin')]), none, 1).log[0];
  assert.ok(p.type === 'shield' && p.shield[0] > 0 && p.hp[1] === HP);
  const last = (c) => battle(solo(c, [one(c, 100, 1)]), solo('paladin', [one('paladin')]), 1).log.at(-1);
  assert.ok(last('magier').hp[1] < HP);
  assert.equal(last('magier').blocked, 0);
  assert.ok(last('ritter').blocked > 0);
  const m = battle(solo('moench', [one('moench', 100, 1)]), solo('ritter', [one('ritter', 200)]), 1).log;
  assert.ok(m[1].type === 'heal' && m[1].hp[0] > m[0].hp[0] && m[1].dmg > 0);
  const b = battle(solo('bogenschuetze', [one('bogenschuetze'), one('bogenschuetze', 100, 1)]), none, 1).log;
  assert.ok(b[0].first && !b[1].first && b[0].dmg > b[1].dmg);
  const militia = battle(banner([one('magier')], null), none, 1).log[0];
  assert.equal(militia.by, 'miliz');
});

test('Nachschlag: gleiche Arbeit an einem oder an drei Tagen gibt denselben Schaden', () => {
  const only = (sessions) => banner(sessions, 0, { units: [{ c: 'ritter', tier: 0, slot: 0 }] });
  const once = only([{ d: 0, up: { ritter: 2 }, moves: [{ c: 'ritter', v: 150 }] }]);
  const thrice = only([{ d: 0, up: {}, moves: [{ c: 'ritter', v: 50 }] }, { d: 2, up: { ritter: 1 }, moves: [{ c: 'ritter', v: 50 }] }, { d: 4, up: { ritter: 2 }, moves: [{ c: 'ritter', v: 50 }] }]);
  const none = banner([], 0);
  assert.ok(Math.abs(battle(once, none, 1).hp[1] - battle(thrice, none, 1).hp[1]) <= 3);
});

test('Lauf löst die Spezialattacke aus, ohne Stufe 2 nur einen Schlachtruf', () => {
  for (const c of Object.keys(CLASSES)) for (const b of CLASSES[c].branches) assert.ok(ULTIMATES[TALENTS[b][1].fx], b);
  const w = [{ d: 0, run: true }];
  const e = battle(banner(w, 2, { lead: 'magier' }), banner([], 0), 1).log[0];
  assert.equal(e.type, 'ultimate');
  assert.equal(e.by, 'magier');
  assert.equal(battle(banner(w, 1), banner([], 0), 1).log[0].type, 'rally');
});

test('Bündnisse hängen an der Aufstellung', () => {
  const at6 = (list, extra = {}) => alliances({ units: list.map((c, slot) => ({ c, tier: 0, slot })), ...extra });
  const a = at6(['paladin', 'ritter', 'moench', 'bogenschuetze', 'assassine', 'magier'], { hero: 'klingentaenzer' });
  assert.deepEqual(a, { schildwall: true, feuerschutz: true, orden: true, schattenzauber: true, held: ['ritter'] });
  const b = at6(['assassine', 'moench', 'paladin', 'magier', 'ritter', 'bogenschuetze']);
  assert.deepEqual(b, { schildwall: false, feuerschutz: false, orden: false, schattenzauber: false, held: [] });
});

test('Ergebnis: gleichstark ist unentschieden, Kloster-Pause auch, sonst gewinnt die bessere Woche', () => {
  const none = banner([], 1);
  assert.equal(battle(none, none, SEED).draw, true);
  const full = banner(WEEK.sessions, 0);
  assert.equal(battle(full, none, SEED).winner, 0);
  assert.equal(battle(none, full, SEED).winner, 1);
  assert.equal(battle(full, { ...none, paused: true }, SEED).draw, true);
});

test('Balance: volle Woche ohne Titel schlägt eine schwache Woche mit Titel 3 in mindestens 70 %', () => {
  const lazy = weekMoves([unit(PPL5, 0, 0), unit(PPL5, 1, 1)], PPL5, { week: MONDAY });
  let wins = 0;
  for (let i = 0; i < 200; i++) {
    const good = banner(WEEK.sessions, 0);
    const bad = banner(lazy.sessions, 3);
    wins += i % 2 ? battle(good, bad, i).winner === 0 : battle(bad, good, i).winner === 1;
  }
  assert.ok(wins >= 140, `${wins} von 200`);
});

test('Code hin und zurück, auch mit Umbrüchen und Umlauten im Kampfnamen', () => {
  const a = banner(WEEK.sessions, 3, { name: 'Müller 🐺', hero: 'templer', king: true });
  const code = encode(a);
  assert.match(code, /^RR1\.[A-Za-z0-9_-]+$/);
  assert.deepEqual(decode(` ${code.slice(0, 40)}\n${code.slice(40)} `), { ok: true, banner: a });
  assert.equal(cleanName('  <b>Ritter\u0000 Kunibert von der langen Burg'), 'bRitter Kunibert von');
});

test('Prüfung weist Kaputtes und Übertriebenes ab', () => {
  for (const t of ['', 'hallo', 'RR1.', 'RR1.%%%', encode(banner(WEEK.sessions)).slice(0, -9), null]) assert.equal(decode(t).ok, false, String(t));
  const bad = (change) => { const x = structuredClone(banner(WEEK.sessions, 2)); change(x); return checkBanner(x).ok; };
  assert.equal(bad(() => {}), true);
  assert.equal(bad((x) => { x.v = 2; }), false);
  assert.equal(bad((x) => { x.week = '2026-W60'; }), false);
  assert.equal(bad((x) => { x.units[0].tier = MAX_TIER + 1; }), false);
  assert.equal(bad((x) => { x.units[1].slot = 0; }), false);
  assert.equal(bad((x) => { x.units[1].c = x.units[0].c; }), false);
  assert.equal(bad((x) => { x.units[0].ult = 'hspu'; }), false, 'Ast einer fremden Klasse');
  assert.equal(bad((x) => { x.sessions[0].up.ritter = 4; }), false);
  assert.equal(bad((x) => { x.sessions[0].moves[0].v = 1e6; }), false);
  assert.equal(bad((x) => { for (const s of x.sessions) for (const m of s.moves ?? []) m.v *= 3; }), false, 'Summe zu groß');
  assert.equal(bad((x) => { x.sessions.reverse(); }), false);
  assert.equal(bad((x) => { x.sessions = [{ d: 0, run: true }, { d: 1, run: true }, { d: 2, run: true }]; }), false);
  assert.equal(bad((x) => { x.sessions[0].moves[0].ex = 'Meine Übung <3'; }), false);
});

test('Prüfung lässt nur bekannte Felder durch', () => {
  const x = { ...banner(WEEK.sessions), email: 'geheim', kg: 80 };
  x.sessions = [{ ...x.sessions[0], sets: [1], moves: [{ ...x.sessions[0].moves[0], kg: 50 }] }];
  assert.doesNotMatch(JSON.stringify(checkBanner(x).banner), /geheim|kg|sets/);
});
