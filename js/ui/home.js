// Heute: nächste Einheit der Rotation, Ortswahl, Woche, Hinweise, letzte Einheiten.

import { h } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { LOCATIONS } from '../catalog.js';
import { DAY_TYPES, WEEKDAYS } from '../splits.js';
import { resolveSlot } from '../logic/resolve.js';
import { countThisWeek, backupDue, fmtDate, isRun, isStrength } from '../logic/misc.js';
import { strengthDays } from '../logic/week.js';
import { runsDue, fmtKm } from '../logic/runs.js';
import { showRecovery, recoveryChoice, lightActive } from '../logic/recovery.js';
import { sortSessions } from '../logic/history.js';
import { startSession, nextRotationDay, unitFor, rotationDays } from '../session.js';
import { openPilatesSetup, pilatesMinutes } from './choose.js';
import { pendingList } from './summary.js';
import { exportBackup } from './settings.js';
import { setAwake } from '../device.js';

function bars(done, goal, label) {
  return h(
    'div',
    { class: 'week' },
    h('span', { class: 'week-bars', 'aria-hidden': 'true' }, Array.from({ length: Math.max(goal, done) }, (_, i) => h('span', { class: ['wbar', i < done && 'on'] }))),
    h('span', { class: 'muted small' }, `${done} von ${goal} ${label}`),
  );
}

/** Wochenleiste Mo–So mit Plan und heute. */
function weekStrip(now) {
  const today = (now.getDay() + 6) % 7;
  return h(
    'div',
    { class: 'week-strip', 'aria-label': 'Wochenplan' },
    WEEKDAYS.map((d, i) => {
      const t = S.plan.week[i];
      return h(
        'span',
        { class: ['wday', t && `wday-${t}`, i === today && 'today'] },
        h('span', { class: 'wday-name' }, d),
        h('span', { class: 'wday-mark' }, t === 'kraft' ? 'K' : t === 'lauf' ? 'L' : '·'),
      );
    }),
  );
}

function unitPreview(unit, location) {
  const fmt = (r) => {
    if (r.ladder) return `Stufe ${r.level}/${r.maxLevel}`;
    const u = r.mode === 'time' ? ' s' : '';
    const sets = r.setsRange[0] === r.setsRange[1] ? r.setsRange[0] : `${r.setsRange[0]}–${r.setsRange[1]}`;
    return `${sets} × ${r.range[0]}–${r.range[1]}${u}`;
  };
  return h(
    'ul',
    { class: 'preview' },
    unit.slots.map((sl) => {
      const r = resolveSlot(sl, location, S.ladders, null, S.custom);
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

function recoveryCard(worse, now) {
  const pick = (choice) => {
    S.meta = recoveryChoice(S.meta, worse, choice, now);
    save('meta');
    render();
  };
  return h(
    'section',
    { class: 'card sugg' },
    h('span', { class: 'eyebrow' }, 'Erholung prüfen'),
    h('p', null, 'Diese Woche waren mehrere Übungen schwächer als sonst:'),
    h('ul', { class: 'plain small' }, worse.slice(0, 4).map((w) => h('li', null, `${w.name}: ${w.before} → ${w.after} ${w.unit}`))),
    h('p', { class: 'muted small' }, 'Schlaf, Essen und Stress prüfen. Wenn du dich müde fühlst, hilft eine leichtere Woche: gleiche Übungen, RIR 3–4, keine Level-ups.'),
    h(
      'div',
      { class: 'grid-2' },
      h('button', { class: 'btn btn-primary', type: 'button', onclick: () => pick('lighter') }, 'Diese Woche leichter'),
      h('button', { class: 'btn btn-ghost-line', type: 'button', onclick: () => pick('normal') }, 'Weiter wie geplant'),
    ),
  );
}

function dayLabel(d) {
  const T = DAY_TYPES[d.type];
  return `${T?.short ?? T?.name ?? d.type}${d.of > 1 ? ` ${d.termin}` : ''}`;
}

function sessionTag(s) {
  if (isRun(s)) return s.runType === 'intervals' ? 'Intervall' : 'Lauf';
  return s.title ? s.title.split(' · ')[0] : s.unit ?? '';
}

function sessionInfo(s) {
  if (isRun(s)) {
    return `${Math.round((s.durationSec ?? 0) / 60)} Min.${s.distanceM ? ` · ${fmtKm(s.distanceM)}` : ''}`;
  }
  return `${(s.entries ?? []).reduce((n, e) => n + (e.sets?.length ?? 0) + (e.testSets?.length ?? 0), 0)} Sätze`;
}

export function renderHome() {
  const now = new Date();
  const rot = rotationDays();
  const next = nextRotationDay();
  const day = ui.dayChoice != null ? rot[ui.dayChoice] ?? next : next;
  ui.location ??= S.meta.lastLocation ?? S.plan.places[0] ?? 'home';
  if (ui.location === 'park' && ui.rucksack == null) ui.rucksack = !!S.meta.lastRucksack;
  const location = ui.location;
  const unit = unitFor(day, location);
  const done = countThisWeek(S.sessions, now, isStrength);
  const due = runsDue(S.plan, S.sessions, now);
  const runsDone = due.done;
  const runGoal = due.goal;
  const paused = !!S.meta.pause?.active;
  const worse = paused ? [] : showRecovery(S.sessions, S.meta, now);
  const light = lightActive(S.meta, now);
  const places = [...new Set([...S.plan.places, location])].filter((p) => LOCATIONS[p]);

  const start = async () => {
    await startSession(day, location, ui.rucksack, now);
    ui.dayChoice = null;
    setAwake('workout', true);
    window.scrollTo(0, 0);
    render();
  };
  const go = (screen) => () => {
    ui.screen = screen;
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

    !S.plan.setupDone
      ? h(
          'section',
          { class: 'card sugg sugg-up' },
          h('span', { class: 'eyebrow soft' }, S.sessions.length ? 'Neu in Version 2' : 'Willkommen'),
          h('p', null, S.sessions.length
            ? 'Du kannst jetzt Trainingstage, Split, Dauer, Skills und Übungen selbst wählen. Deine Stufen und Verläufe bleiben erhalten.'
            : 'Richte zuerst deinen Plan ein: Orte, Geräte, Trainingstage und Skills. Dauert etwa 3 Minuten.'),
          h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: go('setup') }, 'Plan einrichten'),
        )
      : null,

    paused
      ? h(
          'div',
          { class: 'banner banner-soft' },
          h('span', null, `Pause seit ${fmtDate(S.meta.pause.startedAt)}. Die Woche zählt nicht.`),
          h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => { S.meta = { ...S.meta, pause: { active: false, startedAt: S.meta.pause.startedAt, endedAt: now.toISOString() }, pauses: [...(S.meta.pauses ?? []), { startedAt: S.meta.pause.startedAt, endedAt: now.toISOString() }].slice(-50) }; save('meta'); render(); } }, 'Pause beenden'),
        )
      : null,

    (S.meta.pending ?? []).length ? pendingList(S.meta.pending, 'Offene Vorschläge') : null,
    worse.length ? recoveryCard(worse, now) : null,
    light ? h('div', { class: 'banner banner-soft' }, h('span', null, 'Diese Woche leichter: RIR 3–4, keine Level-ups. Gilt bis Sonntag.')) : null,

    backupDue(S.meta.lastBackupAt, now, S.sessions.length)
      ? h(
          'div',
          { class: 'banner' },
          h('span', null, S.meta.lastBackupAt ? `Letztes Backup: ${fmtDate(S.meta.lastBackupAt)}. Zeit für ein neues.` : 'Noch kein Backup gemacht.'),
          h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: exportBackup }, 'Sichern'),
        )
      : null,

    h(
      'div',
      { class: 'title-block' },
      h('h1', null, day.index === next.index ? 'Nächste Einheit' : 'Gewählte Einheit'),
      weekStrip(now),
      bars(done, strengthDays(S.plan.week), 'Krafteinheiten'),
      runGoal ? bars(runsDone, runGoal, 'Läufen') : null,
    ),

    h(
      'section',
      { class: 'card unit-card' },
      h('span', { class: 'eyebrow' }, `Tag ${day.index + 1} von ${rot.length}`),
      h('h2', null, unit.title),
      h('span', { class: 'muted small' }, `${unit.slots.length} Übungen · etwa ${unit.minutes} Min.`),
      unit.dropped.length ? h('span', { class: 'muted small' }, ` · ${unit.dropped.length} wegen Zeit gekürzt`) : null,
      unitPreview(unit, location),
    ),

    h(
      'div',
      { class: 'field' },
      h('span', { class: 'field-label', id: 'ort-label' }, 'Wo trainierst du heute?'),
      h(
        'div',
        { class: places.length === 2 || places.length === 4 ? 'grid-2' : 'grid-3', role: 'group', 'aria-labelledby': 'ort-label' },
        (places.length ? places : ['home']).map((value) =>
          h('button', { type: 'button', class: ['choice', value === location && 'on'], 'aria-pressed': String(value === location), onclick: () => { ui.location = value; render(); } }, LOCATIONS[value]),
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

    location === 'pilates' && S.plan.pilates.setup
      ? pilatesMinutes(S.plan.pilates.minutes, (minutes) => { S.plan = { ...S.plan, pilates: { ...S.plan.pilates, minutes } }; save('plan'); render(); })
      : null,

    location === 'pilates' && !S.plan.pilates.setup
      ? [
          h('p', { class: 'muted small' }, 'Erstes Mal Pilates: kurz abhaken, was du hast, und je Rolle deine Übungen wählen.'),
          h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: openPilatesSetup }, 'Pilates einrichten'),
        ]
      : location === 'gym' && !S.settings.gym?.setup
      ? [
          h('p', { class: 'muted small' }, 'Erster Besuch im Gym: kurz abhaken, welche Geräte es gibt, und je Rolle die Lieblingsübung wählen.'),
          h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: () => { ui.gymSetup = true; window.scrollTo(0, 0); render(); } }, 'Gym einrichten'),
        ]
      : h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: start }, 'Einheit starten'),
    location === 'gym' && S.settings.gym?.setup
      ? h('button', { class: 'link-btn small', type: 'button', onclick: () => { ui.gymSetup = true; window.scrollTo(0, 0); render(); } }, 'Gym-Geräte und Übungen anpassen')
      : null,
    location === 'pilates' && S.plan.pilates.setup
      ? h('button', { class: 'link-btn small', type: 'button', onclick: openPilatesSetup }, 'Pilates-Geräte und Übungen anpassen')
      : null,
    rot.length > 1
      ? h(
          'div',
          { class: 'unit-pick' },
          h('span', { class: 'muted small' }, 'Andere Einheit:'),
          rot.map((d) =>
            h('button', { type: 'button', class: ['chip', d.index === day.index && 'on'], 'aria-pressed': String(d.index === day.index), onclick: () => { ui.dayChoice = d.index === next.index ? null : d.index; render(); } }, dayLabel(d)),
          ),
        )
      : null,

    h(
      'section',
      { class: 'card run-card' },
      h('div', { class: 'inline between' },
        h('div', null,
          h('h2', { class: 'card-title' }, 'Laufen'),
          h('span', { class: 'muted small' }, runGoal ? `${runsDone} von ${runGoal} diese Woche · bis Sonntag` : 'Kein Lauf geplant, freiwillig geht immer.')),
        h('button', { class: 'btn btn-secondary', type: 'button', onclick: go('run') }, 'Lauf eintragen')),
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
                h('span', { class: ['tag', isRun(s) && 'tag-soft'] }, sessionTag(s)),
                h('span', null, `${fmtDate(s.endedAt)}${isRun(s) ? '' : ` · ${LOCATIONS[s.location] ?? ''}`}${s.light ? ' · leicht' : ''}`),
                h('span', { class: 'muted' }, sessionInfo(s)),
              ),
            ),
          ),
        )
      : h('p', { class: 'muted center small' }, 'Beim ersten Mal jeder Übung führt dich die App durch einen kurzen Einstufungstest. Alle Daten bleiben auf diesem Gerät.'),
  );
}

