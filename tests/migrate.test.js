// Migration Schema 1 → 2 (Datenmodell Teil 7). Ausgedachte Daten, keine echten.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { migrate, SCHEMA, v1Key, v1Stage } from '../js/logic/migrate.js';
import { LADDERS, levelOf } from '../js/catalog.js';

const set = (value, kg = 0) => ({ value, rir: 2, kg, at: '2026-12-01T10:00:00.000Z' });
const v1 = () => ({
  settings: { inventory: [], choices: { home: { 'A-A2': 'rudern-seilzug' }, park: {}, gym: { 'A-A1': 'brustpresse' } }, gym: { setup: true, equipment: {}, steps: {} } },
  ladders: { hspu: 4, dips: 2, liegestuetz: 2, planche: 3, nordic: 1 },
  exState: { 'dips.2@home': { kg: 0 }, 'rudern-seilzug@home': { kg: 20 } },
  placement: { hspu: { done: true, level: 4, results: [{ level: 4, value: 30 }] } },
  meta: {
    lastUnit: 'B',
    pending: [{ id: 'p1', ladder: 'dips', type: 'level-up', exKey: 'dips.2@home', fromLevel: 2, toLevel: 3 }],
    levelLog: [{ at: '2026-11-20T10:00:00.000Z', ladder: 'hspu', from: 3, to: 4, reason: 'vorschlag' }],
  },
  active: null,
  sessions: [
    {
      id: 's1', unit: 'A', location: 'home', startedAt: '2026-12-01T09:00:00.000Z', endedAt: '2026-12-01T10:00:00.000Z',
      entries: [
        { slotId: 'A-skill', ladder: 'hspu', level: 4, exKey: 'hspu.4@home', baseKey: 'hspu.4', name: 'Wand-Handstand', mode: 'time', sets: [set(30), set(28)], testSets: [] },
        { slotId: 'A-B1', ladder: 'dips', level: 2, exKey: 'dips.2@home', baseKey: 'dips.2', name: 'Ring-Dips', mode: 'reps', sets: [set(8), set(7), set(6)], testSets: [] },
        { slotId: 'A-A2', ladder: null, exKey: 'rudern-seilzug@home', baseKey: 'rudern-seilzug', name: 'Rudern', mode: 'reps', sets: [set(10, 20)], testSets: [] },
      ],
    },
  ],
});

const sets = (d) => d.sessions.flatMap((s) => s.entries.flatMap((e) => e.sets)).length;

test('Stufen werden zu IDs, Schlüssel umgeschrieben', () => {
  const m = migrate(v1(), new Date('2026-12-11T10:00:00Z'));
  assert.equal(m.meta.schema, SCHEMA);
  assert.equal(m.ladders.hspu, 'wand-halten');
  assert.equal(m.ladders.dips, 'ring-dips');
  assert.equal(m.ladders.einarmls, 'archer', 'Liegestütz Stufe 2 → Einarmiger Liegestütz Archer');
  assert.equal(m.ladders.planche, 'tuck');
  for (const [k, v] of Object.entries(m.ladders)) if (LADDERS[k] && !LADDERS[k].hidden) assert.ok(levelOf(k, v) >= 1, `${k}: ${v}`);
  assert.ok(m.exState['dips/ring-dips@home']);
  assert.ok(m.exState['rudern-seilzug@home']);
  assert.equal(m.placement.hspu.stage, 'wand-halten');
  const e = m.sessions[0].entries[1];
  assert.equal(e.exKey, 'dips/ring-dips@home');
  assert.equal(e.stage, 'ring-dips');
  assert.equal(e.level, levelOf('dips', 'ring-dips'));
  assert.equal(e.role, 'dips');
  assert.equal(m.sessions[0].kind, 'strength');
  assert.equal(m.sessions[0].split, 'ou4');
  assert.equal(m.meta.pending[0].exKey, 'dips/ring-dips@home');
  assert.equal(m.meta.pending[0].toStage, 'rucksack');
  assert.equal(m.meta.levelLog[0].toStage, 'wand-halten');
});

test('Auswahl wandert in den Plan, Zeiger macht nach B weiter', () => {
  const m = migrate(v1());
  assert.equal(m.settings.choices, undefined);
  assert.equal(m.plan.selection.home.rudern[0], 'rudern-seilzug');
  assert.equal(m.plan.selection.gym.druecken[0], 'brustpresse');
  assert.ok(m.plan.places.includes('gym'));
  assert.deepEqual(m.meta.cursor, { split: 'ou4', pos: 2, cycle: 0 });
  assert.equal(m.plan.setupDone, false);
  assert.equal(m.plan.split, 'ou4', 'mit Verlauf läuft A–D weiter');
});

test('nichts geht verloren: gleiche Zahl an Einheiten und Sätzen', () => {
  const raw = v1();
  const m = migrate(raw);
  assert.equal(m.sessions.length, raw.sessions.length);
  assert.equal(sets(m), sets(raw));
});

test('idempotent: migrate(migrate(x)) = migrate(x)', () => {
  const now = new Date('2026-12-11T10:00:00Z');
  const once = migrate(v1(), now);
  assert.deepEqual(migrate(once, now), once);
});

test('Hilfsfunktionen', () => {
  assert.equal(v1Key('dips.2@home'), 'dips/ring-dips@home');
  assert.equal(v1Key('hspu.1'), 'hspu/pike');
  assert.equal(v1Key('seitheben@home'), 'seitheben@home');
  assert.equal(v1Stage('planche', 99), 'straddle');
});

test('leerer Speicher bleibt leer', () => {
  const m = migrate({});
  assert.deepEqual(m.sessions, []);
  assert.equal(m.meta.schema, SCHEMA);
});
