// Stufenleitern: aktuelle Stufe, manuell hoch- und runterstufen.

import { h } from './dom.js';
import { render } from './core.js';
import { S } from '../store.js';
import { LADDERS, LADDER_ORDER, UNITS, slotForLadder } from '../plan.js';
import { ladderLevel } from '../logic/resolve.js';
import { setLadderLevel } from '../session.js';
import { ask } from './dialog.js';

async function manual(id, level) {
  const L = LADDERS[id];
  const cur = ladderLevel(S.ladders, id);
  const ok = await ask(`${L.name}: Stufe ${level}`, `Auf „${L.stages[level - 1].name}“ ${level > cur ? 'hoch' : 'runter'}stufen?`, { ok: 'Umstufen' });
  if (!ok) return;
  setLadderLevel(id, level, 'manuell', { location: S.meta.lastLocation ?? 'home', rucksack: false });
  render();
}

function ladderCard(id) {
  const L = LADDERS[id];
  const n = L.stages.length;
  const level = ladderLevel(S.ladders, id);
  const st = L.stages[level - 1];
  const slot = slotForLadder(id);
  const unit = UNITS.find((u) => u.slots.includes(slot));
  const tested = S.placement[id]?.done;
  return h(
    'section',
    { class: 'card ladder' },
    h(
      'div',
      { class: 'ladder-head' },
      h('div', null, h('h2', { class: 'card-title' }, L.name), h('div', { class: 'muted small' }, `Einheit ${unit.id} · Stufe ${level} von ${n}${tested ? '' : ' · noch nicht eingestuft'}`)),
      h(
        'div',
        { class: 'ladder-btns' },
        h('button', { class: 'icon-btn', type: 'button', disabled: level <= 1, 'aria-label': `${L.name} eine Stufe tiefer`, onclick: () => manual(id, level - 1) }, '‹'),
        h('button', { class: 'icon-btn', type: 'button', disabled: level >= n, 'aria-label': `${L.name} eine Stufe höher`, onclick: () => manual(id, level + 1) }, '›'),
      ),
    ),
    h('div', { class: 'stage-bar', 'aria-hidden': 'true' }, L.stages.map((_, i) => h('span', { class: ['sbar', i < level && 'on'] }))),
    h('p', { class: 'stage-now' }, st.name, st.hold ? h('span', { class: 'muted' }, ` · Ziel ${st.hold} s`) : null),
    h(
      'details',
      null,
      h('summary', null, 'Alle Stufen'),
      h(
        'ol',
        { class: 'stages' },
        L.stages.map((s, i) => h('li', { class: [i + 1 === level && 'now', i + 1 < level && 'past'] }, s.name, s.hold ? h('span', { class: 'muted' }, ` · ${s.hold} s`) : null)),
      ),
    ),
  );
}

export function renderLadders() {
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'title-block' }, h('h1', null, 'Stufenleitern')),
    h(
      'p',
      { class: 'muted small' },
      'Beim ersten Training jeder Übung stuft dich ein kurzer Test ein. Neu testen geht in der Einheit über „Neu einstufen“. Umstufen geht hier jederzeit, Level-up- und Downgrade-Vorschläge kommen nach jeder Einheit.',
    ),
    LADDER_ORDER.map(ladderCard),
  );
}
