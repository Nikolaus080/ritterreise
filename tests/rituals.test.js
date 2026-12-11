// Rituale (Abschnitt 9.8) und Gym-Rekordziele (Abschnitt 9.4).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  activeRitual, ritualApplies, ritualOutcome, ritualBonusOf, vowKept, vowProgress, runes, runeSteps, lastArmSet, RITUALS, VOWS,
} from '../js/logic/rituals.js';
import { topReached } from '../js/logic/progression.js';
import { gymGoals, gymSeals, setPerf, goalSet, GYM_BRANCH, BODY_REF } from '../js/logic/gymgoals.js';

const chest = { muscles: ['brust', 'trizeps'], kind: 'compound', optionId: 'liegestuetz' };
const back = { muscles: ['ruecken', 'bizeps'], kind: 'compound', optionId: 'klimmzug' };
const curl = { muscles: ['bizeps'], kind: 'isolation', optionId: 'curl' };
const hs = { muscles: ['schultern'], kind: 'skill', ladder: 'handstand', mode: 'time' };

test('aktives Ritual: Klasse des Charakternamens, nichts bei Spiel aus oder ohne Titel', () => {
  assert.equal(activeRitual({ named: 'ritter' }), 'ritter');
  assert.equal(activeRitual({ named: 'ritter', ritual: 'moench' }), 'moench');
  assert.equal(activeRitual({ named: null }), null);
  assert.equal(activeRitual({ named: 'ritter' }, false), null);
  for (const c of ['ritter', 'assassine', 'paladin', 'moench', 'bogenschuetze', 'magier']) assert.ok(RITUALS[c].name);
});

test('wo das Ritual gilt', () => {
  assert.ok(ritualApplies('ritter', curl));
  assert.ok(ritualApplies('assassine', back));
  assert.ok(!ritualApplies('assassine', chest));
  assert.ok(ritualApplies('bogenschuetze', curl));
  assert.ok(!ritualApplies('bogenschuetze', back));
  assert.ok(ritualApplies('magier', hs));
  assert.ok(ritualApplies('magier', { muscles: ['schultern'], kind: 'compound', optionId: 'kh-schulterdruecken' }));
  assert.ok(!ritualApplies('magier', chest));
});

test('Ritter: gehalten nur, wenn alle Sätze sauber markiert sind', () => {
  const ok = ritualOutcome('ritter', [{ ...chest, sets: [{ value: 10, clean: true }, { value: 9, clean: true }] }]);
  assert.deepEqual(ok, { cls: 'ritter', kept: true, applicable: true });
  const no = ritualOutcome('ritter', [{ ...chest, sets: [{ value: 10, clean: true }, { value: 9 }] }]);
  assert.equal(no.kept, false);
});

test('Assassine: nur Rücken-Sätze zählen', () => {
  const r = ritualOutcome('assassine', [{ ...chest, sets: [{ value: 10 }] }, { ...back, sets: [{ value: 8, full: true }] }]);
  assert.equal(r.kept, true);
  const none = ritualOutcome('assassine', [{ ...chest, sets: [{ value: 10 }] }]);
  assert.deepEqual(none, { cls: 'assassine', kept: false, applicable: false });
});

test('Bogenschütze: letzter Arm-Isolationssatz mit RIR 0–1', () => {
  const slots = [
    { ...curl, sets: [{ value: 10, rir: 2, at: '2026-12-01T10:00:00Z' }, { value: 9, rir: 1, at: '2026-12-01T10:05:00Z' }] },
    { ...chest, sets: [{ value: 10, rir: 3, at: '2026-12-01T10:10:00Z' }] },
  ];
  assert.deepEqual(lastArmSet(slots), { slot: 0, set: 1 });
  assert.equal(ritualOutcome('bogenschuetze', slots).kept, true);
  slots[0].sets[1].rir = 2;
  assert.equal(ritualOutcome('bogenschuetze', slots).kept, false);
});

test('N5: Ritual-Satz mit RIR 0 zählt für „Steigerung bereit“ wie RIR 1', () => {
  const e = { mode: 'reps', range: [8, 12], kind: 'isolation', setsMin: 2, sets: [{ value: 12, rir: 1 }, { value: 12, rir: 0 }] };
  assert.equal(topReached(e), false);
  e.sets[1].ritual = 'spannung';
  assert.equal(topReached(e), true);
});

test('Magier: Runen gegen das Tagesziel', () => {
  assert.deepEqual(runes(25, 30), { lit: 25, total: 30, full: false });
  assert.equal(runes(31, 30).full, true);
  assert.deepEqual(runeSteps(60), { step: 3, count: 20 });
  assert.deepEqual(runeSteps(8), { step: 1, count: 8 });
  const r = ritualOutcome('magier', [{ ...hs, goal: 30, sets: [{ value: 30 }, { value: 32 }] }]);
  assert.equal(r.kept, true);
  assert.equal(ritualOutcome('magier', [{ ...hs, goal: 30, sets: [{ value: 30 }, { value: 20 }] }]).kept, false);
});

test('Mönch: Atmung in mindestens der Hälfte der Pausen', () => {
  assert.equal(ritualOutcome('moench', [], { rests: 10, breaths: 5 }).kept, true);
  assert.equal(ritualOutcome('moench', [], { rests: 10, breaths: 4 }).kept, false);
  assert.equal(ritualOutcome('moench', [], { rests: 0, breaths: 0 }).kept, false);
});

test('Paladin trägt kein Einheits-Ritual, Bonus nur bei gehalten', () => {
  assert.equal(ritualOutcome('paladin', []), null);
  assert.deepEqual(ritualBonusOf({ ritual: { cls: 'ritter', kept: true } }), { ritter: 0.1 });
  assert.deepEqual(ritualBonusOf({ ritual: { cls: 'ritter', kept: false } }), {});
  assert.deepEqual(ritualBonusOf({}), {});
});

const day = (d, kind = 'strength', entries = []) => ({ kind, endedAt: `2026-12-${String(d).padStart(2, '0')}T18:00:00`, entries });
const plan = { week: ['kraft', 'kraft', null, 'kraft', 'kraft', 'kraft', 'lauf'] };
const legs = [{ muscles: ['quadrizeps'], sets: [{ value: 8 }] }, { muscles: ['hamstrings'], sets: [{ value: 8 }] }];

test('Gelübde', () => {
  assert.equal(VOWS.length, 4);
  const five = [7, 8, 10, 11, 12].map((d) => day(d));
  assert.equal(vowKept({ id: 'kraft' }, five, plan), true);
  assert.equal(vowKept({ id: 'alle' }, five, plan), false);
  assert.equal(vowKept({ id: 'alle' }, [...five, day(13, 'run')], plan), true);
  assert.equal(vowKept('lauf', [day(13, 'run')], plan), true);
  // zwei Einheiten am selben Tag zählen einmal
  assert.equal(vowKept('kraft', [day(7), day(7), day(8), day(10), day(11)], plan), false);
  assert.equal(vowKept('beintag', [day(7, 'strength', legs)], plan), true);
  assert.equal(vowKept('beintag', [day(7, 'strength', legs.slice(0, 1))], plan), false);
  assert.equal(vowKept(null, five, plan), false);
  assert.deepEqual(vowProgress('kraft', five.slice(0, 3), plan), { done: 3, need: 5, ok: false });
});

// ---------- Gym-Rekordziele ----------
const gym = (d, optionId, sets) => ({ kind: 'strength', location: 'gym', endedAt: `2026-${d}T18:00:00`, entries: [{ optionId, sets }] });

test('Leistung: Epley, Reserve zählt mit, Körpergewichts-Übungen mit Bezugsgewicht', () => {
  assert.equal(setPerf('bankdruecken-lh', { value: 10, kg: 60, rir: 0 }), 80);
  assert.equal(setPerf('bankdruecken-lh', { value: 8, kg: 60, rir: 2 }), 80);
  assert.equal(setPerf('dips-station', { value: 15, kg: 0, rir: 0 }), BODY_REF * 1.5);
  assert.equal(setPerf('bankdruecken-lh', { value: 10, kg: 0 }), null);
  assert.equal(Object.keys(GYM_BRANCH).length, 7);
});

test('Ziele: Start + Abstand, nächstes Ziel aus der erreichten Leistung, Stufe rückt nach 2 Zielen weiter', () => {
  const s = [
    gym('10-01', 'bankdruecken-lh', [{ value: 10, kg: 60, rir: 0 }]), // 80
    gym('10-08', 'bankdruecken-lh', [{ value: 10, kg: 70, rir: 0 }]), // 93,3 < 100
    gym('10-15', 'bankdruecken-lh', [{ value: 10, kg: 75, rir: 0 }]), // 100 → Ziel 1
    gym('10-22', 'bankdruecken-lh', [{ value: 10, kg: 97, rir: 0 }]), // 129,3 ≥ 125 → Ziel 2, ab jetzt Erfahren
  ];
  const g = gymGoals(s, { gymLevel: 'fort' }).find((x) => x.id === 'bankdruecken-lh');
  assert.equal(g.reached.length, 2);
  assert.equal(g.levelId, 'erfahren');
  assert.equal(g.goal.n, 3);
  assert.equal(g.goal.perf, Math.round((97 * 4 / 3) * 1.1 * 10) / 10);
  assert.deepEqual(gymSeals(s, { gymLevel: 'fort' }), { einarmls: 2 });
  // Einsteiger: größerer Abstand → erst ein Ziel
  assert.equal(gymGoals(s, { gymLevel: 'einsteiger' }).find((x) => x.id === 'bankdruecken-lh').reached.length, 1);
});

test('Ziele nur im Gym, höchstens 4, ohne Daten kein Siegel', () => {
  const s = [gym('10-01', 'kabel-crunch', [{ value: 10, kg: 20 }])];
  for (let i = 1; i <= 8; i++) s.push(gym(`10-${String(1 + i).padStart(2, '0')}`, 'kabel-crunch', [{ value: 10, kg: 20 * 2 ** i }]));
  s.push({ ...gym('11-01', 'kniebeuge-lh', [{ value: 10, kg: 300 }]), location: 'home' });
  const all = gymGoals(s, { gymLevel: 'einsteiger' });
  const c = all.find((x) => x.id === 'kabel-crunch');
  assert.equal(c.reached.length, 4);
  assert.equal(c.goal, null);
  assert.equal(all.find((x) => x.id === 'kniebeuge-lh').history.length, 0);
  assert.deepEqual(gymSeals(s, { gymLevel: 'einsteiger' }), { dragonflag: 4 });
});

test('Beispiel-Satz für ein Ziel bleibt im Wiederholungsbereich', () => {
  const g = goalSet('bankdruecken-lh', 100, 60);
  assert.ok(g.reps <= 10 && g.reps >= 1, JSON.stringify(g));
  assert.ok((g.kg) * (1 + g.reps / 30) >= 100 - 1e-6);
  const d = goalSet('dips-station', 120, 0);
  assert.ok(d.reps <= 12 && (d.kg + BODY_REF) * (1 + d.reps / 30) >= 120 - 1e-6, JSON.stringify(d));
});
