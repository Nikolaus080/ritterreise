// Heute: nächste Einheit, Ortswahl, Hinweise, letzte Einheiten.

import { h } from './dom.js';
import { ui, render } from './core.js';
import { S } from '../store.js';
import { UNITS, UNIT_ORDER, unitById, LOCATIONS } from '../plan.js';
import { resolveSlot, chosenOption } from '../logic/resolve.js';
import { nextUnit, countThisWeek, backupDue, WEEK_GOAL, fmtDate } from '../logic/misc.js';
import { sortSessions } from '../logic/history.js';
import { startSession } from '../session.js';
import { pendingList } from './summary.js';
import { exportBackup } from './settings.js';
import { setAwake } from '../device.js';

function weekBars(done) {
  return h(
    'div',
    { class: 'week' },
    h('span', { class: 'week-bars', 'aria-hidden': 'true' }, Array.from({ length: Math.max(WEEK_GOAL, done) }, (_, i) => h('span', { class: ['wbar', i < done && 'on'] }))),
    h('span', { class: 'muted small' }, `${done} von ${WEEK_GOAL} diese Woche`),
  );
}

function unitPreview(unit, location) {
  const fmt = (r) => {
    if (r.ladder) return `Stufe ${r.level} von ${r.maxLevel}`;
    const u = r.mode === 'time' ? ' s' : '';
    const sets = r.setsRange[0] === r.setsRange[1] ? r.setsRange[0] : `${r.setsRange[0]}–${r.setsRange[1]}`;
    return `${sets} × ${r.range[0]}–${r.range[1]}${u}`;
  };
  return h(
    'ul',
    { class: 'preview' },
    unit.slots.map((sl) => {
      const r = resolveSlot(sl, location, S.ladders, chosenOption(sl, location, S.settings));
      return h(
        'li',
        null,
        h('span', { class: ['tag', sl.kind === 'skill' && 'tag-soft'] }, sl.kind === 'skill' ? 'Skill' : sl.label),
        h('span', { class: 'pv-name' }, r.name),
        h('span', { class: 'pv-sets' }, fmt(r)),
      );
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
    h('header', { class: 'app-head' }, h('span', { class: 'logo-word' }, 'Ritterreise')),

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

    h('div', { class: 'title-block' }, h('h1', null, unitId === next ? 'Nächste Einheit' : 'Gewählte Einheit'), weekBars(done)),

    h(
      'section',
      { class: 'card unit-card' },
      h('span', { class: 'eyebrow' }, `Einheit ${unitId}`),
      h('h2', null, unit.title),
      h('span', { class: 'muted small' }, `${unit.slots.length} Übungen · 45–60 Min.`),
      unitPreview(unit, location),
    ),

    h(
      'div',
      { class: 'field' },
      h('span', { class: 'field-label', id: 'ort-label' }, 'Wo trainierst du heute?'),
      h(
        'div',
        { class: 'grid-3', role: 'group', 'aria-labelledby': 'ort-label' },
        Object.entries(LOCATIONS).map(([value, label]) =>
          h('button', { type: 'button', class: ['choice', value === location && 'on'], 'aria-pressed': String(value === location), onclick: () => { ui.location = value; render(); } }, label),
        ),
      ),
    ),
    location === 'park'
      ? h(
          'label',
          { class: 'switch' },
          h('input', { type: 'checkbox', checked: !!ui.rucksack, onchange: (e) => { ui.rucksack = e.target.checked; render(); } }),
          h('span', null, 'Rucksack mit Gewicht dabei'),
        )
      : null,

    location === 'gym' && !S.settings.gym?.setup
      ? [
          h('p', { class: 'muted small' }, 'Erster Besuch im Gym: kurz abhaken, welche Geräte es gibt, und je Platz die Lieblingsübung wählen.'),
          h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: () => { ui.gymSetup = true; window.scrollTo(0, 0); render(); } }, 'Gym einrichten'),
        ]
      : h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: start }, 'Einheit starten'),
    location === 'gym' && S.settings.gym?.setup
      ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { ui.gymSetup = true; window.scrollTo(0, 0); render(); } }, 'Gym-Geräte und Übungen anpassen')
      : null,
    h(
      'div',
      { class: 'unit-pick' },
      h('span', { class: 'muted small' }, 'Andere Einheit:'),
      UNITS.map((u) =>
        h('button', { type: 'button', class: ['chip', 'chip-round', u.id === unitId && 'on'], 'aria-pressed': String(u.id === unitId), onclick: () => { ui.unitChoice = u.id === next ? null : u.id; render(); } }, u.id),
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
                h('span', { class: 'muted' }, `${s.entries.reduce((n, e) => n + e.sets.length + (e.testSets?.length ?? 0), 0)} Sätze`),
              ),
            ),
          ),
        )
      : h('p', { class: 'muted center small' }, 'Beim ersten Mal jeder Übung führt dich die App durch einen kurzen Einstufungstest. Alle Daten bleiben auf diesem Gerät.'),
  );
}
