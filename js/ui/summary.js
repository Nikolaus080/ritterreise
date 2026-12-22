// Einheit beendet und offene Vorschläge (übernehmen oder ablehnen).

import { h } from './dom.js';
import { ui, render } from './core.js';
import { S } from '../store.js';
import { LOCATIONS } from '../catalog.js';
import { fmtLoad } from '../logic/loads.js';
import { fmtValues } from '../logic/progression.js';
import { resolvePending } from '../session.js';
import { sessionRecords } from '../logic/stats.js';
import { toast } from './dialog.js';
import { RITUALS } from '../logic/rituals.js';
import { CLASSES } from '../game/world.js';

const KIND = {
  'weight-up': ['Steigerung bereit', 'up'],
  tempo: ['Steigerung bereit', 'up'],
  'level-up': ['Level-up', 'up'],
  'weight-down': ['Downgrade-Vorschlag', 'down'],
  'tempo-off': ['Downgrade-Vorschlag', 'down'],
  'level-down': ['Downgrade-Vorschlag', 'down'],
  max: ['Hinweis', 'info'],
};

function act(p, accept) {
  resolvePending(p.id, accept);
  if (accept && p.type !== 'max') toast(p.type.startsWith('level') ? 'Stufe geändert.' : 'Übernommen.');
  render();
}

function pendingItem(p) {
  const [title, tone] = KIND[p.type] ?? ['Vorschlag', 'info'];
  return h(
    'section',
    { class: ['card', 'sugg', `sugg-${tone}`] },
    h('span', { class: ['eyebrow', tone === 'down' ? 'danger' : tone === 'up' ? 'soft' : ''] }, `${title} · ${p.name}`),
    h('p', null, p.text),
    p.type === 'max'
      ? h('button', { class: 'btn btn-secondary', type: 'button', onclick: () => act(p, false) }, 'OK')
      : h(
          'div',
          { class: 'grid-2' },
          h('button', { class: ['btn', tone === 'up' ? 'btn-primary' : 'btn-secondary'], type: 'button', onclick: () => act(p, true) }, 'Übernehmen'),
          h('button', { class: 'btn btn-ghost-line', type: 'button', onclick: () => act(p, false) }, 'Ablehnen'),
        ),
  );
}

export function pendingList(list, title = null) {
  return h('div', { class: 'sugg-list' }, title ? h('h2', { class: 'section-head' }, title) : null, list.map(pendingItem));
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
  const tests = s.entries.reduce((n, e) => n + (e.testSets?.length ?? 0), 0);
  const mine = (S.meta.pending ?? []).filter((p) => p.sessionId === s.id);
  const recs = sessionRecords(s, S.sessions);
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'title-block' },
      h('h1', null, 'Einheit beendet'),
      h('span', { class: 'muted' }, `${s.title || `Einheit ${s.unit}`} · ${LOCATIONS[s.location] ?? ''} · ${mins} Min. · ${sets} Sätze${tests ? ` · ${tests} Testsätze` : ''}`),
    ),
    recs.length
      ? h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Neue Bestwerte'), h('ul', { class: 'plain' }, recs.map((r) => h('li', null, `${r.name}: ${r.text}`))))
      : null,
    s.ritual && RITUALS[s.ritual.cls]
      ? h('section', { class: 'ritual' },
          h('div', { class: 'ritual-head' }, h('span', { class: 'ritual-name' }, `Ritual · ${RITUALS[s.ritual.cls].name}`), h('span', { class: ['ritual-state', s.ritual.kept && 'ok'] }, s.ritual.kept ? 'gehalten ✦' : 'nicht gehalten')),
          h('p', { class: 'small muted' }, s.ritual.kept ? `+ 10 % ${CLASSES[s.ritual.cls]?.name ?? ''}-XP für diese Einheit.` : RITUALS[s.ritual.cls].kept))
      : null,
    ui.summaryExtra ? ui.summaryExtra(s) : null,
    mine.length ? pendingList(mine, 'Vorschläge') : h('section', { class: 'card' }, h('p', null, 'Keine Vorschläge. Nächstes Mal wieder das Tagesziel angehen.')),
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
            h(
              'span',
              { class: 'muted' },
              e.sets.length ? `${fmtValues(e.sets, e.mode)}${e.kg > 0 ? ` @ ${fmtLoad(e.kg, e.loadMode)}` : ''}` : `Test ${fmtValues(e.testSets, e.mode)}`,
            ),
          ),
        ),
      ),
    ),
    h('button', { class: 'btn btn-secondary btn-block btn-lg', type: 'button', onclick: close }, 'Fertig'),
  );
}
