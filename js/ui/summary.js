// Abschluss einer Einheit und offene Vorschläge (bestätigen oder ablehnen).

import { h } from './dom.js';
import { ui, render } from './core.js';
import { S } from '../store.js';
import { LOCATIONS } from '../plan.js';
import { fmtNum } from '../logic/loads.js';
import { fmtValues } from '../logic/progression.js';
import { resolvePending } from '../session.js';
import { toast } from './dialog.js';

function act(p, accept) {
  resolvePending(p.id, accept);
  if (accept && p.type !== 'max') toast(p.type.startsWith('level') ? 'Stufe geändert.' : 'Übernommen.');
  render();
}

function pendingItem(p) {
  const info = p.type === 'max';
  return h(
    'div',
    { class: ['sugg', `sugg-${p.type}`] },
    h('div', { class: 'sugg-head' }, h('span', { class: 'tag' }, p.label), h('strong', null, p.name)),
    h('p', null, p.text),
    h(
      'div',
      { class: 'sugg-actions' },
      info
        ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => act(p, false) }, 'OK')
        : [
            h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => act(p, false) }, 'Ablehnen'),
            h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => act(p, true) }, 'Übernehmen'),
          ],
    ),
  );
}

export function pendingList(list, title) {
  return h('section', { class: 'card' }, h('h2', { class: 'card-title' }, title), list.map(pendingItem));
}

export function renderSummary() {
  const s = S.sessions.find((x) => x.id === ui.summaryId);
  const close = () => {
    ui.screen = null;
    ui.summaryId = null;
    window.scrollTo(0, 0);
    render();
  };
  if (!s) return h('div', { class: 'page' }, h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: close }, 'Zurück'));
  const mins = Math.max(1, Math.round((Date.parse(s.endedAt) - Date.parse(s.startedAt)) / 60000));
  const sets = s.entries.reduce((n, e) => n + e.sets.length, 0);
  const mine = (S.meta.pending ?? []).filter((p) => p.sessionId === s.id);
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'page-head' }, h('h1', null, `Einheit ${s.unit} geschafft`)),
    h('p', { class: 'muted' }, `${LOCATIONS[s.location] ?? ''} · ${mins} Min. · ${sets} Sätze gespeichert`),
    mine.length
      ? pendingList(mine, 'Vorschläge')
      : h('section', { class: 'card' }, h('p', null, 'Keine Vorschläge. Nächstes Mal wieder das Tagesziel angehen.')),
    h(
      'section',
      { class: 'card' },
      h('h2', { class: 'card-title' }, 'Eingetragen'),
      h(
        'ul',
        { class: 'summary-list' },
        s.entries.map((e) =>
          h(
            'li',
            null,
            h('span', { class: 'tag' }, e.label),
            h('span', { class: 'pv-name' }, e.name),
            h('span', { class: 'muted' }, `${fmtValues(e.sets, e.mode)}${e.kg > 0 ? ` @ ${fmtNum(e.kg)} kg` : ''}`),
          ),
        ),
      ),
    ),
    h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: close }, 'Fertig'),
  );
}
