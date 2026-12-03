import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  nextUnit, weekStart, countThisWeek, backupDue, makeBackup, validateBackup, backupFileName, fmtClock,
} from '../js/logic/misc.js';
import { lastEntry, entryKg } from '../js/logic/history.js';

test('Rotation A → B → C → D → A', () => {
  const order = ['A', 'B', 'C', 'D'];
  assert.equal(nextUnit(order, null), 'A');
  assert.equal(nextUnit(order, 'A'), 'B');
  assert.equal(nextUnit(order, 'D'), 'A');
  assert.equal(nextUnit(order, 'X'), 'A');
});

test('Woche beginnt am Montag', () => {
  const thu = new Date(2026, 11, 3, 18, 30); // Do 03.12.2026
  const mon = weekStart(thu);
  assert.equal(mon.getDay(), 1);
  assert.equal(mon.getDate(), 30);
  assert.equal(mon.getMonth(), 10);
  assert.equal(weekStart(new Date(2026, 11, 6, 23)).getDate(), 30); // Sonntag gehört noch dazu
});

test('Einheiten dieser Woche zählen', () => {
  const now = new Date(2026, 11, 3, 12);
  const s = (d) => ({ id: String(d), endedAt: d.toISOString() });
  const sessions = [s(new Date(2026, 10, 29, 10)), s(new Date(2026, 10, 30, 8)), s(new Date(2026, 11, 2, 19)), s(new Date(2026, 11, 7, 1))];
  assert.equal(countThisWeek(sessions, now), 2);
});

test('Backup-Erinnerung nach 7 Tagen', () => {
  const now = new Date(2026, 11, 10);
  assert.equal(backupDue(null, now, 0), false);
  assert.equal(backupDue(null, now, 3), true);
  assert.equal(backupDue(new Date(2026, 11, 5).toISOString(), now, 3), false);
  assert.equal(backupDue(new Date(2026, 11, 3).toISOString(), now, 3), true);
});

test('Backup hin und zurück', () => {
  const data = {
    settings: { inventory: [] }, ladders: { hspu: 3 }, exState: {}, placement: {}, meta: {}, active: null,
    sessions: [{ id: 's1', entries: [] }],
  };
  const now = new Date(2026, 11, 3);
  const file = JSON.parse(JSON.stringify(makeBackup(data, now)));
  const r = validateBackup(file);
  assert.equal(r.ok, true);
  assert.deepEqual(r.data, data);
  assert.equal(r.exportedAt, now.toISOString());
  assert.equal(backupFileName(now), 'ritterreise-backup-2026-12-03.json');
});

test('kaputte Backups werden abgelehnt', () => {
  const ok = { app: 'ritterreise', format: 1, data: { sessions: [] } };
  assert.equal(validateBackup(ok).ok, true);
  assert.equal(validateBackup(null).ok, false);
  assert.equal(validateBackup([]).ok, false);
  assert.match(validateBackup({ ...ok, app: 'andere-app' }).error, /kein Ritterreise-Backup/);
  assert.match(validateBackup({ ...ok, format: 99 }).error, /Format/);
  assert.equal(validateBackup({ ...ok, data: {} }).ok, false);
  assert.equal(validateBackup({ ...ok, data: { sessions: [{ id: 5, entries: [] }] } }).ok, false);
  assert.equal(validateBackup({ ...ok, data: { sessions: [], ladders: { hspu: 0 } } }).ok, false);
  assert.equal(validateBackup({ ...ok, data: { sessions: [], ladders: { hspu: 2.5 } } }).ok, false);
  assert.equal(validateBackup({ ...ok, data: { sessions: [], settings: { inventory: 'x' } } }).ok, false);
});

test('Uhrzeit-Format', () => {
  assert.equal(fmtClock(0), '0:00');
  assert.equal(fmtClock(105), '1:45');
  assert.equal(fmtClock(-3), '0:00');
});

test('letzter Eintrag: erst gleicher Ort, sonst gleiche Übung am anderen Ort', () => {
  const e = (exKey, baseKey, value) => ({ exKey, baseKey, sets: [{ value, rir: 2, kg: 0 }] });
  const sessions = [
    { id: 'a', endedAt: '2026-12-01T10:00:00Z', entries: [e('hspu.1@home', 'hspu.1', 5)] },
    { id: 'b', endedAt: '2026-12-02T10:00:00Z', entries: [e('hspu.1@park', 'hspu.1', 7)] },
    { id: 'c', endedAt: '2026-11-20T10:00:00Z', entries: [e('hspu.1@home', 'hspu.1', 3)] },
  ];
  const home = lastEntry(sessions, { exKey: 'hspu.1@home', baseKey: 'hspu.1' });
  assert.equal(home.entry.sets[0].value, 5);
  assert.equal(home.otherPlace, false);
  const other = lastEntry(sessions, { exKey: 'hspu.2@home', baseKey: 'hspu.1' });
  assert.equal(other.entry.sets[0].value, 7);
  assert.equal(other.otherPlace, true);
  assert.equal(lastEntry(sessions, { exKey: 'hspu.1@home', baseKey: 'hspu.1' }, { excludeId: 'a' }).entry.sets[0].value, 3);
  assert.equal(lastEntry(sessions, { exKey: 'x@home', baseKey: 'x' }), null);
});

test('Arbeitsgewicht = schwerster Satz', () => {
  assert.equal(entryKg([{ kg: 11 }, { kg: 13 }, { kg: 0 }]), 13);
  assert.equal(entryKg([]), 0);
});
