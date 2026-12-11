// Phase 4: Klassentore, Talente, Spezialattacken, Handel, Schatzkammer, Sets.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, chestContents, branchSeals } from '../js/game/engine.js';
import { TALENTS } from '../js/game/talents.js';
import { CLASSES, SLOTS } from '../js/game/world.js';
import { LADDERS } from '../js/catalog.js';
import { defaultPlan } from '../js/logic/week.js';

const plan = defaultPlan();
const set = (value) => ({ value, rir: 2 });
const unit = (d) => ({
  id: `s${d.getTime()}`, kind: 'strength', endedAt: d.toISOString(), location: 'home', entries: [
    { kind: 'skill', ladder: 'hspu', stage: 'pike', muscles: ['schultern', 'trizeps'], area: 'push', goal: 5, baseKey: 'h', exKey: 'h@home', sets: [set(5), set(5), set(5)] },
    { kind: 'compound', muscles: ['brust', 'trizeps'], area: 'push', goal: 10, baseKey: 'b', exKey: 'b@home', sets: [set(10), set(10), set(10)] },
    { kind: 'compound', muscles: ['quadrizeps', 'gesaess'], area: 'beine', goal: 10, baseKey: 'q', exKey: 'q@home', sets: [set(10), set(10), set(10)] },
    { kind: 'isolation', muscles: ['bizeps'], area: 'pull', goal: 10, baseKey: 'c', exKey: 'c@home', sets: [set(10), set(10)] },
  ],
});
const start = new Date(2026, 0, 5, 18);
const day = (n, h = 20) => { const d = new Date(start); d.setDate(d.getDate() + n); d.setHours(h); return d.toISOString(); };
function play(days, game = {}, ladders = { hspu: 'wand-teil' }) {
  const sessions = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(d.getDate() + i);
    if (i % 7 < 5) sessions.push(unit(d));
  }
  const now = new Date(start);
  now.setDate(now.getDate() + days);
  return simulate({ sessions, plan, meta: {}, ladders, game: { startedAt: start.toISOString(), ...game }, now });
}

test('Talentdaten: jeder Ast der Klassen hat 4 Talente, Talent 2 ist die Spezialattacke', () => {
  for (const c of Object.values(CLASSES)) {
    for (const b of c.branches) {
      assert.ok(LADDERS[b], b);
      assert.equal(TALENTS[b]?.length, 4, b);
      assert.ok(TALENTS[b][1].special, `${b}: Spezialattacke`);
      assert.ok(TALENTS[b][3].master, `${b}: Meistertalent`);
      for (const tal of TALENTS[b].slice(0, 3)) assert.equal(tal.v.length, 3, `${b} ${tal.name}`);
    }
  }
});

test('Querverbindung: Muscle-up-Siegel I braucht Dips ab Stufe 3', () => {
  const best = { muscleup: 7, dips: 2 };
  assert.equal(branchSeals('muscleup', best), 0);
  assert.equal(branchSeals('muscleup', { ...best, dips: 3 }), 4);
  assert.equal(branchSeals('nordic', { nordic: 0 }, { nordic: 2 }), 2, 'Gym-Rekordziele brechen Siegel');
});

test('Klassentor und Talentpunkte: nur mit offenem Tor, Siegel und freiem Punkt', () => {
  const gates = { magier: day(14) };
  const talentLog = [{ at: day(20), key: 'hspu:0' }, { at: day(30), key: 'hspu:1' }, { at: day(50), key: 'hspu:2' }];
  const r = play(56, { gates, talentLog });
  const m = r.classes.magier;
  assert.ok(m.open);
  assert.ok(m.level >= 3, `Magier Lv ${m.level}`);
  const tals = m.branches.find((b) => b.id === 'hspu').talents;
  assert.equal(tals[0].rank, 1);
  assert.equal(tals[1].rank, 1, 'Meteor gelernt');
  assert.equal(tals[2].rank, 0, 'Siegel III ist zu (Stufe 6 von 9)');
  assert.equal(m.spent, 2);
  // ohne Tor: nichts
  const shut = play(56, { talentLog });
  assert.equal(shut.classes.magier.spent, 0);
});

test('Spezialattacke: geladen durch das Training ihres Skills, eine pro Einheit', () => {
  const r = play(56, { gates: { magier: day(14) }, talentLog: [{ at: day(20), key: 'hspu:0' }, { at: day(30), key: 'hspu:1' }] });
  const sp = r.events.filter((e) => e.type === 'special');
  assert.ok(sp.length >= 5, `${sp.length} Spezialattacken`);
  assert.ok(sp.every((e) => e.name === 'Meteor'));
  const perDay = new Set(sp.map((e) => e.at));
  assert.equal(perDay.size, sp.length);
  const base = play(56, { gates: { magier: day(14) } });
  assert.ok(r.col + 13 * r.regionIdx > base.col + 13 * base.regionIdx, 'Meteor bringt schneller voran');
});

test('Händler, Magierhütte, Trank des Vergessens, Schatzkammer', () => {
  const g0 = play(28);
  assert.ok(g0.gold >= 120, `Gold ${g0.gold}`);
  const trades = [{ at: day(27, 21), type: 'buy', item: 'heiltrank' }, { at: day(27, 21), type: 'buy', item: 'jokeramulett' }];
  const r = play(28, { trades });
  assert.equal(r.consumables.jokeramulett - g0.consumables.jokeramulett, r.gold >= 0 && g0.gold >= 190 ? 1 : 0);
  assert.equal(r.gold, g0.gold - 40 - (g0.gold >= 190 ? 150 : 0));
  const tooMuch = play(28, { trades: [{ at: day(27, 21), type: 'treasure', id: 'x' }], treasury: [{ id: 'x', name: 'Kinoabend', size: 'mittel' }] });
  assert.equal(tooMuch.treasury.length, 0, '1000 Gold fehlen noch');
  const ok = play(28, { trades: [{ at: day(27, 21), type: 'treasure', id: 'x' }], treasury: [{ id: 'x', name: 'Eis essen', size: 'klein' }] });
  assert.equal(ok.treasury.length, g0.gold >= 300 ? 1 : 0);
  const resp = play(56, { gates: { magier: day(14) }, talentLog: [{ at: day(20), key: 'hspu:0' }], respec: [{ at: day(40) }] });
  assert.equal(resp.classes.magier.spent, 1, 'ohne Trank kein Umskillen');
});

test('Tauschhändler und Schmied', () => {
  const r = play(56);
  const byR = {};
  for (const g of r.gear) (byR[g.rarity] ??= []).push(g);
  const three = Object.values(byR).find((l) => l.length >= 3);
  if (three) {
    const s = play(56, { trades: [{ at: day(55, 21), type: 'swap', ids: three.slice(0, 3).map((g) => g.id) }] });
    assert.equal(s.gear.length, r.gear.length - 2);
  }
  const smith = play(56, { trades: [{ at: day(55, 21), type: 'smith', id: r.gear[0]?.id }] });
  assert.ok(smith.trades.length === 1);
});

test('Sets: ab Waffenträger fallen Teile des Charakter-Sets auf allen 8 Plätzen', () => {
  const slots = new Set();
  let sets = 0;
  for (let i = 0; i < 300; i++) {
    const c = chestContents('gold', 2, i, false, { waffentraeger: true, setClass: 'ritter' });
    for (const it of c.items) if (it.kind === 'gear') { slots.add(it.slot); if (it.set === 'ritter') sets++; }
  }
  assert.equal(slots.size, SLOTS.length);
  assert.ok(sets > 50);
  for (let i = 0; i < 50; i++) {
    const c = chestContents('gold', 0, i);
    for (const it of c.items) if (it.kind === 'gear') assert.ok(['amulett', 'umhang'].includes(it.slot) && !it.set);
  }
});
