// Woche, Rotation, Einheiten aus dem Plan, Zeitbudget (Datenmodell Teil 2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  suggestWeek, strengthDays, runDays, defaultPlan, buildRotation, pickIndex, optionAvailable, roleOptions,
  buildUnit, timeBudget, nextDay, normalizeCursor, advanceCursor, planVolume, rolesInSplit, roleCandidates,
} from '../js/logic/week.js';
import { SPLITS, DAY_TYPES, ROLES } from '../js/splits.js';
import { EQUIPMENT, PLACES, optionInfo } from '../js/catalog.js';
import { resolveSlot } from '../js/logic/resolve.js';

const all = (p) => Object.fromEntries(Object.keys(EQUIPMENT[p]).map((k) => [k, true]));
const fullEq = { home: all('home'), park: all('park'), gym: all('gym') };

test('Wochenleiste aus Krafttagen und Läufen', () => {
  for (let d = 0; d <= 7; d++) for (let r = 0; r <= 3; r++) {
    const w = suggestWeek(d, r);
    assert.equal(w.length, 7);
    assert.equal(strengthDays(w), d);
    assert.equal(runDays(w), Math.min(r, 7 - d));
  }
  assert.deepEqual(suggestWeek(5, 1), ['kraft', 'kraft', 'kraft', 'kraft', 'kraft', 'lauf', null]);
});

test('Rotation mit Termin-Nummern', () => {
  const rot = buildRotation('ppl5');
  assert.deepEqual(rot.map((d) => d.dayId), ['push-1', 'pull-1', 'beine-1', 'push-2', 'pull-2']);
  assert.deepEqual(rot.map((d) => `${d.termin}/${d.of}`), ['1/2', '1/2', '1/1', '2/2', '2/2']);
  assert.equal(buildRotation('gibt-es-nicht').length, 5, 'unbekannt → Standard-Split');
});

test('Termin-Wechsel: index = (cycle · n + k − 1) mod Länge', () => {
  assert.equal(pickIndex({ pick: 'rot', termin: 1, of: 2, cycle: 0, len: 2 }), 0);
  assert.equal(pickIndex({ pick: 'rot', termin: 2, of: 2, cycle: 0, len: 2 }), 1);
  assert.equal(pickIndex({ pick: 'rot', termin: 1, of: 1, cycle: 1, len: 2 }), 1);
  assert.equal(pickIndex({ pick: 1, len: 2 }), 1);
  assert.equal(pickIndex({ pick: 'rot', len: 0 }), -1);
});

test('jeder Tag jedes Splits ergibt an jedem Ort eine gültige Einheit', () => {
  const plan = { ...defaultPlan(), minutes: 75 };
  for (const split of Object.keys(SPLITS)) {
    for (const day of buildRotation(split)) {
      for (const place of PLACES) {
        for (const cycle of [0, 1]) {
          const u = buildUnit(day, place, { ...plan, split }, { cycle, equipment: fullEq });
          assert.ok(u.slots.length >= 3, `${split} ${day.dayId} ${place}: zu wenig Plätze`);
          const opts = u.slots.map((s) => s.option);
          assert.equal(new Set(opts).size, opts.length, `${split} ${day.dayId} ${place}: Übung doppelt`);
          const ids = u.slots.map((s) => s.id);
          assert.equal(new Set(ids).size, ids.length);
          for (const s of u.slots) {
            assert.ok(optionInfo(s.option), `${s.option} unbekannt`);
            const r = resolveSlot(s, place, {});
            assert.ok(r.name && r.exKey.endsWith(`@${place}`), `${split} ${s.id} ${place}`);
            if (s.group) assert.equal(u.slots.filter((x) => x.group === s.group).length, 2, `${s.id}: Supersatz`);
          }
        }
      }
    }
  }
});

test('Skills kommen nach Wahl und Reihenfolge an den Anfang', () => {
  const plan = { ...defaultPlan(), skills: ['planche', 'hspu'] };
  const u = buildUnit(buildRotation('ppl5')[0], 'home', plan, { equipment: fullEq });
  assert.deepEqual(u.slots.filter((s) => s.kind === 'skill').map((s) => s.option), ['ladder:planche', 'ladder:hspu']);
  assert.equal(u.slots[0].kind, 'skill');
});

test('Auswahl je Rolle: gespeichert, sonst Vorschlag; fehlendes Gerät → Alternative', () => {
  const plan = defaultPlan();
  const def = roleOptions('rudern', 'home', plan, { equipment: fullEq });
  assert.deepEqual(def, ROLES.rudern.opts.home.slice(0, 2).filter((id) => optionAvailable(id, 'home', { equipment: fullEq })));
  const alt = roleCandidates('rudern', 'home', { equipment: fullEq }).find((x) => !def.includes(x));
  const mine = { ...plan, selection: { ...plan.selection, home: { rudern: [alt] } } };
  assert.deepEqual(roleOptions('rudern', 'home', mine, { equipment: fullEq }), [alt]);
  // Ohne Ringe und ohne Seilzug muss trotzdem etwas Mögliches kommen.
  const bare = { ...fullEq, home: { ...all('home'), ringe: false, seilzug: false } };
  for (const role of Object.keys(ROLES)) {
    const o = roleOptions(role, 'home', plan, { equipment: bare });
    for (const id of o) assert.ok(optionAvailable(id, 'home', { equipment: bare }), `${role}: ${id}`);
  }
});

test('„Ab jetzt“-Wechsel: zweite Übung wechselt sich nach Termin ab', () => {
  const plan = { ...defaultPlan() };
  const opts = roleCandidates('druecken', 'home', { equipment: fullEq });
  plan.selection = { ...plan.selection, home: { druecken: opts.slice(0, 2) } };
  const [d1, , , d2] = buildRotation('ppl5');
  const a = buildUnit(d1, 'home', plan, { equipment: fullEq }).slots.find((s) => s.role === 'druecken');
  const b = buildUnit(d2, 'home', plan, { equipment: fullEq }).slots.find((s) => s.role === 'druecken');
  assert.notEqual(a.option, b.option);
});

test('Zeitbudget: 30 Min. kürzen nach Priorität, nie unter 3 Plätze ohne Grund', () => {
  const day = buildRotation('ppl5')[1];
  const long = buildUnit(day, 'home', { ...defaultPlan(), minutes: 75 }, { equipment: fullEq });
  const short = buildUnit(day, 'home', { ...defaultPlan(), minutes: 30 }, { equipment: fullEq });
  assert.ok(short.slots.length < long.slots.length);
  assert.equal(short.slots.filter((s) => s.kind === 'skill').length, 1, 'bei 30 Min. nur 1 Skill');
  assert.ok(short.slots.every((s) => s.prio <= 3));
  assert.ok(short.dropped.length > 0);
  const tb = timeBudget(long.slots, { minutes: 999 });
  assert.equal(tb.slots.length, long.slots.length);
});

test('Schwerpunkt verschiebt Sätze', () => {
  const day = buildRotation('ppl5')[0];
  const m = buildUnit(day, 'home', { ...defaultPlan(), focus: 'muscle', minutes: 75 }, { equipment: fullEq });
  const s = buildUnit(day, 'home', { ...defaultPlan(), focus: 'skills', minutes: 75 }, { equipment: fullEq });
  const sk = (u) => u.slots.find((x) => x.kind === 'skill').sets;
  assert.ok(sk(s)[0] >= sk(m)[0]);
});

test('Zeiger: weiter, Überlauf zählt Runde, Vorziehen springt dahinter', () => {
  const plan = defaultPlan();
  let c = normalizeCursor(null, plan);
  assert.deepEqual(c, { split: 'ppl5', pos: 0, cycle: 0 });
  assert.equal(nextDay(plan, c).dayId, 'push-1');
  c = advanceCursor(c, plan);
  assert.equal(nextDay(plan, c).dayId, 'pull-1');
  c = advanceCursor(c, plan, 4); // pull-2 vorgezogen
  assert.deepEqual(c, { split: 'ppl5', pos: 0, cycle: 1 });
  c = advanceCursor({ split: 'ppl5', pos: 3, cycle: 1 }, plan, 1); // pull-1 nachgeholt
  assert.deepEqual(c, { split: 'ppl5', pos: 2, cycle: 2 });
  assert.deepEqual(normalizeCursor({ split: 'ou4', pos: 3, cycle: 2 }, plan), { split: 'ppl5', pos: 0, cycle: 2 }, 'Split gewechselt');
});

test('Rollen im Split und Volumen-Vorschau', () => {
  assert.ok(rolesInSplit('ppl5').includes('druecken'));
  assert.ok(!rolesInSplit('ou4').includes('gibt-es-nicht'));
  const v = planVolume(defaultPlan(), 'home', { equipment: fullEq });
  assert.ok(v.brust > 0 && v.ruecken > 0 && v.quadrizeps > 0);
});

test('Tag-Typen haben Namen und Kurznamen', () => {
  for (const T of Object.values(DAY_TYPES)) assert.ok(T.name && T.short);
});
