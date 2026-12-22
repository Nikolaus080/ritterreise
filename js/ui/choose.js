// Übung tauschen, Gym einrichten und Übungen je Rolle wählen (PROJEKTPLAN Abschnitt 3 und 4).

import { h, svg, select } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { LADDERS, LOCATIONS, LOCATION_IN, GYM_EQUIPMENT, EQUIPMENT, LOAD_MODE_LABEL, muscleName, ladderOf, optionName, DEFAULT_GYM_STEPS } from '../catalog.js';
import { ROLES } from '../splits.js';
import { resolveSlot } from '../logic/resolve.js';
import { lastEntry } from '../logic/history.js';
import { fmtValues } from '../logic/progression.js';
import { fmtNum, fmtLoad, BAND_LEVELS } from '../logic/loads.js';
import { PILATES_MINUTES, normalizePilates } from '../logic/pilates.js';
import { rolesInSplit, roleCandidates, roleOptions } from '../logic/week.js';
import { swapSlot, known, slotDef, swapOptions, equipmentFor } from '../session.js';
import { ask } from './dialog.js';

export const back = () =>
  svg('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svg('polyline', { points: '15 5 8 12 15 19' }));

/** Kurzer Name einer Übungs-Option (Leitern mit aktueller Stufe). */
export function optionLabel(location, id) {
  const lid = ladderOf(id);
  if (lid && LADDERS[lid]) {
    const spec = resolveSlot({ id: 'x', option: id }, location, S.ladders, id, S.custom);
    if (location === 'pilates') return spec.name;
    return `${LADDERS[lid].name}-Leiter: ${spec.name}`;
  }
  return optionName(id, S.custom);
}

function equipmentText(spec) {
  if (spec.ladder) return `Stufe ${spec.level} von ${spec.maxLevel}`;
  if (spec.loadMode) return LOAD_MODE_LABEL[spec.loadMode] ?? '';
  return 'Körpergewicht';
}

/** Stand einer Option: zuletzt …, wie am anderen Ort, eingestuft oder neu. */
function optionStatus(spec) {
  const found = lastEntry(S.sessions, spec);
  if (found) {
    const e = found.entry;
    const where = found.otherPlace ? `wie ${LOCATION_IN[found.session.location] ?? ''} · ` : '';
    return `${where}zuletzt ${fmtValues(e.sets, e.mode)}${e.kg > 0 ? ` @ ${fmtLoad(e.kg, e.loadMode)}` : ''}`;
  }
  return known(spec) ? 'eingestuft, noch kein Training' : 'neu, startet mit Einstufungstest';
}

// ---------------- Übung tauschen ----------------

export function renderSwap() {
  const a = S.active;
  const idx = ui.swap;
  const sl = a.slots[idx];
  const slot = slotDef(sl.slotId, a);
  const loc = a.location;
  const opts = swapOptions(slot, loc);
  if (!opts.includes(sl.optionId)) opts.unshift(sl.optionId);
  ui.swapPick ??= sl.optionId;
  ui.swapForGood ??= !!slot.role;
  const close = () => {
    ui.swap = null;
    ui.swapPick = null;
    ui.swapForGood = null;
    render();
  };
  const apply = async () => {
    if (ui.swapPick !== sl.optionId && sl.sets.some((s) => s.done)) {
      const ok = await ask('Übung tauschen?', 'Die schon eingetragenen Sätze dieser Übung werden verworfen.', { ok: 'Tauschen' });
      if (!ok) return;
    }
    if (ui.swapPick !== sl.optionId || ui.swapForGood) swapSlot(idx, ui.swapPick, ui.swapForGood);
    close();
  };
  const muscles = (sl.muscles ?? []).map(muscleName).join(', ');
  const roleName = slot.role ? ROLES[slot.role].name : slot.roleName ?? '';
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück zur Einheit', onclick: close }, back()),
      h('div', null, h('h1', { class: 'h-sub' }, 'Übung tauschen'), h('span', { class: 'muted small' }, `${a.title ?? ''} · ${LOCATIONS[loc]} · Platz ${sl.label}`)),
    ),
    h(
      'div',
      { class: 'goal' },
      h('strong', { class: 'goal-title' }, `${sl.label} · ${roleName}${muscles ? ` für ${muscles}` : ''}`),
      h('span', { class: 'goal-sub' }, 'Alle Optionen treffen dieselben Muskeln. Dein Fortschritt wird je Übung gespeichert.'),
    ),
    h(
      'div',
      { class: 'radios', role: 'radiogroup', 'aria-label': `Übung für Platz ${sl.label}` },
      opts.map((id) => {
        const spec = resolveSlot(slot, loc, S.ladders, id, S.custom);
        const on = id === ui.swapPick;
        return h(
          'button',
          { type: 'button', role: 'radio', 'aria-checked': String(on), class: ['radio', on && 'on'], onclick: () => { ui.swapPick = id; render(); } },
          h('span', { class: 'radio-dot', 'aria-hidden': 'true' }),
          h('span', { class: 'radio-text' }, h('span', { class: 'radio-name' }, optionLabel(loc, id)), h('span', { class: 'radio-sub' }, `${equipmentText(spec)} · ${optionStatus(spec)}`)),
          id === slot.option ? h('span', { class: 'tag tag-soft' }, 'Plan') : null,
        );
      }),
    ),
    slot.role
      ? h(
          'div',
          { class: 'field' },
          h('span', { class: 'field-label', id: 'gilt-label' }, 'Gilt für'),
          h(
            'div',
            { class: 'grid-2', role: 'group', 'aria-labelledby': 'gilt-label' },
            h('button', { type: 'button', class: ['choice', !ui.swapForGood && 'on'], 'aria-pressed': String(!ui.swapForGood), onclick: () => { ui.swapForGood = false; render(); } }, 'Nur heute'),
            h('button', { type: 'button', class: ['choice', ui.swapForGood && 'on'], 'aria-pressed': String(!!ui.swapForGood), onclick: () => { ui.swapForGood = true; render(); } }, `Ab jetzt ${LOCATION_IN[loc]}`),
          ),
        )
      : null,
    h('p', { class: 'muted small' }, 'Wechselst du später zurück, macht die App beim alten Stand weiter.'),
    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: apply }, 'Übernehmen'),
  );
}

// ---------------- Übungen je Rolle (Einrichtung, Gym, Plan anpassen) ----------------

/**
 * Auswahlliste je Rolle für einen Ort. sel: { rolle: [opt1, opt2?] } (wird verändert), equipment: Geräte aller Orte.
 * Erste Übung ist Pflicht, die zweite wechselt sich ab (nur bei Plätzen mit Wechsel).
 */
export function roleSelectList(place, sel, equipment, splitId) {
  const ctx = { custom: S.custom, equipment };
  return rolesInSplit(splitId).map((role) => {
    const R = ROLES[role];
    const cands = roleCandidates(role, place, ctx);
    if (!cands.length) return h('div', { class: 'role-row' }, h('span', { class: 'field-label' }, R.name), h('span', { class: 'muted small' }, 'An diesem Ort mit den Geräten nicht möglich.'));
    const cur = roleOptions(role, place, { selection: { [place]: sel } }, ctx);
    const first = cur[0] ?? cands[0];
    const second = cur[1] ?? '';
    const setRole = (a, b) => {
      sel[role] = [a, b].filter(Boolean).filter((x, i, l) => l.indexOf(x) === i);
      render();
    };
    return h(
      'div',
      { class: 'role-row' },
      h('span', { class: 'field-label' }, R.name),
      cands.length > 1
        ? select({ value: first, label: `${R.name}: Übung`, options: cands.map((id) => ({ value: id, label: optionLabel(place, id) })), onChange: (v) => setRole(v, second === v ? '' : second) })
        : h('span', { class: 'fixed-choice' }, optionLabel(place, first)),
      cands.length > 1
        ? select({
            value: second,
            label: `${R.name}: zweite Übung im Wechsel`,
            options: [{ value: '', label: 'keine zweite Übung' }, ...cands.filter((id) => id !== first).map((id) => ({ value: id, label: `im Wechsel: ${optionLabel(place, id)}` }))],
            onChange: (v) => setRole(first, v),
          })
        : null,
    );
  });
}

// ---------------- Gym einrichten ----------------

const STEP_OPTIONS = {
  langhantel: [1, 1.25, 2.5, 5],
  kurzhantel: [1, 2, 2.5, 5],
  kabel: [2.5, 5, 10],
  maschine: [2.5, 5, 10],
};
const STEP_LABEL = { langhantel: 'Langhantel, SZ, Gürtel', kurzhantel: 'Kurzhanteln', kabel: 'Kabelzug', maschine: 'Maschinen' };

function draft() {
  ui.gymDraft ??= {
    equipment: { ...(S.settings.gym?.equipment ?? {}) },
    steps: { ...DEFAULT_GYM_STEPS, ...(S.settings.gym?.steps ?? {}) },
    selection: JSON.parse(JSON.stringify(S.plan.selection?.gym ?? {})),
  };
  return ui.gymDraft;
}

export function equipmentChecks(list, eq, onChange) {
  return h(
    'div',
    { class: 'checks' },
    Object.entries(list).map(([k, label]) =>
      h(
        'label',
        { class: 'switch' },
        h('input', { type: 'checkbox', checked: eq[k] !== false, onchange: (e) => onChange({ ...eq, [k]: e.target.checked }) }),
        h('span', null, label),
      ),
    ),
  );
}

export function renderGymSetup() {
  const d = draft();
  const close = () => {
    ui.gymSetup = false;
    ui.gymDraft = null;
    window.scrollTo(0, 0);
    render();
  };
  const saveAll = () => {
    S.settings = { ...S.settings, gym: { setup: true, equipment: { ...d.equipment }, steps: { ...d.steps } } };
    const places = S.plan.places.includes('gym') ? S.plan.places : [...S.plan.places, 'gym'];
    S.plan = { ...S.plan, places, selection: { ...S.plan.selection, gym: d.selection } };
    save('settings', 'plan');
    close();
  };
  const equipment = { ...equipmentFor(), gym: d.equipment };
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück', onclick: close }, back()),
      h('h1', { class: 'h-sub' }, 'Gym einrichten'),
    ),
    h('p', { class: 'muted small' }, 'Hake ab, was es in deinem Gym gibt. Dann wähle je Rolle deine Lieblingsübung, der Vorschlag ist vorausgewählt. Tauschen geht später jederzeit in der Einheit.'),
    h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Geräte'), equipmentChecks(GYM_EQUIPMENT, d.equipment, (eq) => { d.equipment = eq; render(); })),
    h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Übungen'), roleSelectList('gym', d.selection, equipment, S.plan.split)),
    h(
      'section',
      { class: 'card' },
      h('h2', { class: 'card-title' }, 'Gewichtsschritte'),
      Object.keys(STEP_OPTIONS).map((k) =>
        h(
          'div',
          { class: 'inline between' },
          h('span', null, STEP_LABEL[k]),
          h('div', { class: 'step-sel' },
            select({ value: d.steps[k], label: `Schritt ${STEP_LABEL[k]}`, options: STEP_OPTIONS[k].map((v) => ({ value: v, label: `${fmtNum(v)} kg` })), onChange: (v) => { d.steps = { ...d.steps, [k]: Number(v) }; render(); } })),
        ),
      ),
    ),
    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: saveAll }, 'Speichern'),
  );
}

// ---------------- Pilates einrichten ----------------

function pilatesDraft() {
  ui.pilatesDraft ??= {
    equipment: { ...(S.plan.equipment?.pilates ?? {}) },
    selection: JSON.parse(JSON.stringify(S.plan.selection?.pilates ?? {})),
    minutes: normalizePilates(S.plan.pilates).minutes,
    bands: [...S.settings.bands],
  };
  return ui.pilatesDraft;
}

/** Dauer einer Pilates-Einheit (Einrichtung und „Heute“). */
export function pilatesMinutes(value, onPick) {
  return h(
    'div',
    { class: 'field' },
    h('span', { class: 'field-label' }, 'Dauer'),
    h('div', { class: 'grid-3', role: 'group', 'aria-label': 'Dauer der Pilates-Einheit' },
      PILATES_MINUTES.map((m) =>
        h('button', { type: 'button', class: ['choice', m === value && 'on'], 'aria-pressed': String(m === value), onclick: () => onPick(m) }, `${m} Min.`))),
  );
}

export function openPilatesSetup() {
  ui.pilatesSetup = true;
  window.scrollTo(0, 0);
  render();
}

export function renderPilatesSetup() {
  const d = pilatesDraft();
  const close = () => {
    ui.pilatesSetup = false;
    ui.pilatesDraft = null;
    window.scrollTo(0, 0);
    render();
  };
  const saveAll = () => {
    const places = S.plan.places.includes('pilates') ? S.plan.places : [...S.plan.places, 'pilates'];
    S.settings = { ...S.settings, bands: [...d.bands] };
    S.plan = {
      ...S.plan,
      places,
      equipment: { ...S.plan.equipment, pilates: { ...d.equipment } },
      selection: { ...S.plan.selection, pilates: d.selection },
      pilates: { setup: true, minutes: d.minutes },
    };
    save('settings', 'plan');
    close();
  };
  const { matte, ...optional } = EQUIPMENT.pilates;
  const toggleBand = (n, on) => {
    const next = on ? [...d.bands, n].sort((a, b) => a - b) : d.bands.filter((x) => x !== n);
    if (next.length) d.bands = next; // mindestens eine Stärke
    render();
  };
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück', onclick: close }, back()),
      h('h1', { class: 'h-sub' }, 'Pilates einrichten'),
    ),
    h('p', { class: 'muted small' }, 'Pilates trainiert dieselben Muskelgruppen wie dein Plan, nur mit anderen Übungen. Hake ab, was du hast, und wähle je Rolle ein bis zwei Übungen. Der Vorschlag ist vorausgewählt.'),
    h('section', { class: 'card' },
      h('h2', { class: 'card-title' }, 'Geräte'),
      h('p', { class: 'small' }, `${matte} brauchst du immer, der Rest ist optional.`),
      equipmentChecks(optional, d.equipment, (eq) => { d.equipment = eq; render(); })),
    d.equipment.band
      ? h('section', { class: 'card' },
          h('h2', { class: 'card-title' }, 'Deine Bandstärken'),
          h('p', { class: 'muted small' }, 'Die Farben sind je nach Hersteller verschieden. Sortiere deine Bänder von leicht nach stark. Schaffst du eine Übung zweimal sauber, schlägt die App das nächste Band vor.'),
          h('div', { class: 'checks' }, BAND_LEVELS.map((name, i) =>
            h('label', { class: 'switch' },
              h('input', { type: 'checkbox', checked: d.bands.includes(i + 1), onchange: (e) => toggleBand(i + 1, e.target.checked) }),
              h('span', null, name)))))
      : h('div', { class: 'banner banner-soft' }, h('span', null, 'Mit Theraband kannst du Rücken und Arme mittrainieren. Ohne Band gibt es dafür nur wenige gute Pilates-Übungen.')),
    h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Übungen'), roleSelectList('pilates', d.selection, { ...equipmentFor(), pilates: d.equipment }, S.plan.split)),
    pilatesMinutes(d.minutes, (m) => { d.minutes = m; render(); }),
    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: saveAll }, 'Speichern'),
  );
}
