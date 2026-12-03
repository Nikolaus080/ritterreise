// Start: nächste Einheit, Ortswahl, Hinweise, letzte Einheiten.

import { h } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { UNITS, UNIT_ORDER, unitById, LOCATIONS, LADDER_ORDER } from '../plan.js';
import { resolveSlot } from '../logic/resolve.js';
import { nextUnit, countThisWeek, backupDue, WEEK_GOAL, fmtDate } from '../logic/misc.js';
import { sortSessions } from '../logic/history.js';
import { startSession } from '../session.js';
import { pendingList } from './summary.js';
import { exportBackup } from './settings.js';
import { setAwake } from '../device.js';

function weekDots(done) {
  return h(
    'div',
    { class: 'week', 'aria-label': `Diese Woche ${done} von ${WEEK_GOAL} Einheiten` },
    h('span', { class: 'muted' }, 'Diese Woche'),
    h('span', { class: 'dots' }, Array.from({ length: Math.max(WEEK_GOAL, done) }, (_, i) => h('span', { class: ['dot', i < done && 'on'] }))),
    h('span', { class: 'muted' }, `${done}/${WEEK_GOAL}`),
  );
}

function segmented(options, value, onPick, label) {
  return h(
    'div',
    { class: 'seg', role: 'radiogroup', 'aria-label': label },
    options.map((o) =>
      h('button', { type: 'button', role: 'radio', 'aria-checked': String(o.value === value), class: ['seg-btn', o.value === value && 'on'], onclick: () => onPick(o.value) }, o.label),
    ),
  );
}

function unitPreview(unit, location) {
  const fmt = (r) => {
    const u = r.mode === 'time' ? ' s' : '';
    const sets = r.setsRange[0] === r.setsRange[1] ? r.setsRange[0] : `${r.setsRange[0]}–${r.setsRange[1]}`;
    return `${sets} × ${r.range[0]}–${r.range[1]}${u}`;
  };
  return h(
    'ul',
    { class: 'preview' },
    unit.slots.map((sl) => {
      const r = resolveSlot(sl, location, S.ladders);
      return h('li', null, h('span', { class: 'tag' }, sl.label), h('span', { class: 'pv-name' }, r.name), h('span', { class: 'pv-sets muted' }, fmt(r)));
    }),
  );
}

export function renderHome() {
  const now = new Date();
  const next = nextUnit(UNIT_ORDER, S.meta.lastUnit);
  const unitId = ui.unitChoice ?? next;
  const unit = unitById(unitId);
  ui.location ??= S.meta.lastLocation ?? 'home';
  if (ui.location === 'park' && ui.rucksack == null) ui.rucksack = !!S.meta.lastRucksack;
  const location = ui.location;
  const done = countThisWeek(S.sessions, now);
  const placed = LADDER_ORDER.filter((id) => S.placement[id]?.done).length;

  const start = async () => {
    await startSession(unitId, location, ui.rucksack);
    ui.unitChoice = null;
    setAwake('workout', true);
    window.scrollTo(0, 0);
    render();
  };

  const recent = sortSessions(S.sessions).slice(0, 5);

  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'page-head' }, h('img', { class: 'logo', src: 'icons/icon.svg', alt: '', width: '32', height: '32' }), h('h1', null, 'Ritterreise')),

    ui.updateReady
      ? h('div', { class: 'banner' }, h('span', null, 'Neue Version geladen.'), h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => window.location.reload() }, 'Neu starten'))
      : null,

    (S.meta.pending ?? []).length ? pendingList(S.meta.pending, 'Offene Vorschläge') : null,

    backupDue(S.meta.lastBackupAt, now, S.sessions.length)
      ? h(
          'div',
          { class: 'banner' },
          h('span', null, S.meta.lastBackupAt ? `Letztes Backup: ${fmtDate(S.meta.lastBackupAt)}. Zeit für ein neues.` : 'Noch kein Backup gemacht.'),
          h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: exportBackup }, 'Sichern'),
        )
      : null,

    placed < LADDER_ORDER.length && !S.meta.placementHidden
      ? h(
          'div',
          { class: 'banner' },
          h('span', null, `Einstufungstest: ${placed} von ${LADDER_ORDER.length} Leitern eingestuft.`),
          h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => { ui.tab = 'leitern'; ui.placement = true; window.scrollTo(0, 0); render(); } }, 'Testen'),
          h('button', { class: 'btn btn-small btn-ghost', type: 'button', 'aria-label': 'Hinweis ausblenden', onclick: () => { S.meta = { ...S.meta, placementHidden: true }; save('meta'); render(); } }, '✕'),
        )
      : null,

    h(
      'section',
      { class: 'card next' },
      h('div', { class: 'muted small' }, unitId === next ? 'Nächste Einheit' : 'Gewählte Einheit'),
      h('div', { class: 'next-title' }, h('span', { class: 'unit-letter' }, unitId), h('h2', null, unit.title)),
      weekDots(done),
      h('div', { class: 'field-label' }, 'Ort'),
      segmented(
        Object.entries(LOCATIONS).map(([value, label]) => ({ value, label })),
        location,
        (v) => { ui.location = v; render(); },
        'Ort',
      ),
      location === 'park'
        ? h(
            'label',
            { class: 'switch' },
            h('input', { type: 'checkbox', checked: !!ui.rucksack, onchange: (e) => { ui.rucksack = e.target.checked; render(); } }),
            h('span', null, 'Rucksack mit Gewicht dabei'),
          )
        : null,
      unitPreview(unit, location),
      h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: start }, `Einheit ${unitId} starten`),
      h(
        'div',
        { class: 'unit-pick' },
        h('span', { class: 'muted small' }, 'Andere Einheit:'),
        UNITS.map((u) =>
          h('button', { type: 'button', class: ['chip', u.id === unitId && 'on'], 'aria-pressed': String(u.id === unitId), onclick: () => { ui.unitChoice = u.id === next ? null : u.id; render(); } }, u.id),
        ),
      ),
    ),

    recent.length
      ? h(
          'section',
          { class: 'card' },
          h('h2', { class: 'card-title' }, 'Letzte Einheiten'),
          h(
            'ul',
            { class: 'history' },
            recent.map((s) =>
              h(
                'li',
                null,
                h('span', { class: 'tag' }, s.unit),
                h('span', null, `${fmtDate(s.endedAt)} · ${LOCATIONS[s.location] ?? ''}`),
                h('span', { class: 'muted' }, `${s.entries.reduce((n, e) => n + e.sets.length, 0)} Sätze`),
              ),
            ),
          ),
        )
      : h('p', { class: 'muted center small' }, 'Deine Trainingsdaten bleiben nur auf diesem Gerät.'),
  );
}
