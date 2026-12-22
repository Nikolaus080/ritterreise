import test from 'node:test';
import assert from 'node:assert/strict';
import { nextIndex } from '../js/session.js';

const slot = (done, extra = {}) => ({ sets: done.map((d) => ({ done: d })), ...extra });

test('Nach dem letzten Satz geht es weiter, auch wenn ein Aufwärmsatz nicht abgehakt ist', () => {
  const active = { slots: [slot([true, true], { warmupSets: [{ state: 'open' }] }), slot([false, false])] };
  assert.equal(nextIndex(0, active), 1);
});

test('Im Supersatz kommt der Partner, danach die nächste offene Übung', () => {
  const active = { slots: [slot([true, false], { group: 'A' }), slot([false], { group: 'A' }), slot([false])] };
  assert.equal(nextIndex(0, active), 1);
  active.slots[0].sets[1].done = true;
  active.slots[1].sets[0].done = true;
  assert.equal(nextIndex(1, active), 2);
  active.slots[2].sets[0].done = true;
  assert.equal(nextIndex(2, active), -1);
});
