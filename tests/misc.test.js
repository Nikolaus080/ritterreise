import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  weekStart, isoWeek, weekEnd, isRun, countThisWeek, backupDue, makeBackup, validateBackup, backupFileName, fmtClock,
} from '../js/logic/misc.js';
import { lastEntry, entryKg } from '../js/logic/history.js';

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
  sessions.push({ id: 'r', kind: 'run', endedAt: new Date(2026, 11, 1, 7).toISOString(), entries: [] });
  assert.equal(countThisWeek(sessions, now), 2, 'Läufe zählen nicht als Krafteinheit');
  assert.equal(countThisWeek(sessions, now, isRun), 1);
});

test('Kalenderwoche und Wochenende', () => {
  assert.equal(isoWeek(new Date(2026, 11, 3)), '2026-W49');
  assert.equal(isoWeek(new Date(2026, 0, 1)), '2026-W01');
  const e = weekEnd(new Date(2026, 11, 3));
  assert.equal(e.getDay(), 0);
  assert.equal(e.getDate(), 6);
  assert.equal(e.getHours(), 23);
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
    plan: { split: 'ppl5' }, custom: {}, notes: { 'ladder:hspu': { text: 'Ellbogen eng', at: '2026-12-01T10:00:00.000Z' } }, game: null,
    settings: { inventory: [] }, ladders: { hspu: 'pike-defizit' }, exState: {}, placement: {}, meta: {}, active: null,
    sessions: [{ id: 's1', entries: [] }, { id: 'r1', kind: 'run', distanceM: 5000, durationSec: 1800, entries: [] }],
  };
  const now = new Date(2026, 11, 3);
  const file = JSON.parse(JSON.stringify(makeBackup(data, now)));
  const r = validateBackup(file);
  assert.equal(r.ok, true);
  assert.deepEqual(r.data, data);
  assert.equal(r.exportedAt, now.toISOString());
  assert.equal(r.format, 2);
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
  assert.equal(validateBackup({ ...ok, format: 2, data: { sessions: [], ladders: { hspu: 'pike' } } }).ok, true);
  assert.equal(validateBackup({ ...ok, format: 1, data: { sessions: [], ladders: { hspu: 'pike' } } }).ok, false);
  assert.equal(validateBackup({ ...ok, format: 2, data: { sessions: [{ id: 'r', kind: 'run', durationSec: 'x', entries: [] }] } }).ok, false);
  assert.equal(validateBackup({ ...ok, format: 2, data: { sessions: [], plan: [] } }).ok, false);
  const long = validateBackup({ ...ok, format: 2, data: { sessions: [], notes: { a: { text: 'x'.repeat(900) } } } });
  assert.equal(long.data.notes.a.text.length, 500);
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
