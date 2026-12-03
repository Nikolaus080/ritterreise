// Gym einrichten und Übung tauschen (PROJEKTPLAN Abschnitt 3 und 4).

import { h, svg, select } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { UNITS, LADDERS, LOCATIONS, LOCATION_IN, GYM_EQUIPMENT, EXERCISES, LOAD_MODE_LABEL, LADDER_PREFIX, MUSCLES, defaultOption } from '../plan.js';
import { resolveSlot, slotOptions, chosenOption } from '../logic/resolve.js';
import { lastEntry } from '../logic/history.js';
import { fmtValues } from '../logic/progression.js';
import { fmtNum } from '../logic/loads.js';
import { swapSlot, known } from '../session.js';
import { ask } from './dialog.js';

const back = () =>
  svg('svg', { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    svg('polyline', { points: '15 5 8 12 15 19' }));

/** Kurzer Name einer Übungs-Option (Leitern mit aktueller Stufe). */
export function optionLabel(slot, location, id) {
  if (id.startsWith(LADDER_PREFIX)) {
    const L = LADDERS[id.slice(LADDER_PREFIX.length)];
    return `${L.name}-Leiter: ${resolveSlot(slot, location, S.ladders, id).name}`;
  }
  return EXERCISES[id].name;
}

function equipmentText(spec) {
  if (spec.ladder) return `Stufe ${spec.level} von ${spec.maxLevel}`;
  if (spec.loadMode) return LOAD_MODE_LABEL[spec.loadMode] ?? '';
  return 'Körpergewicht';
}

/** Stand einer Option: zuletzt …, wie am anderen Ort, eingestuft oder neu. */
function optionStatus(spec, location) {
  const found = lastEntry(S.sessions, spec);
  if (found) {
    const e = found.entry;
    const where = found.otherPlace ? `wie ${LOCATION_IN[found.session.location] ?? ''} · ` : '';
    return `${where}zuletzt ${fmtValues(e.sets, e.mode)}${e.kg > 0 ? ` @ ${fmtNum(e.kg)} kg` : ''}`;
  }
  return known(spec) ? 'eingestuft, noch kein Training' : 'neu, startet mit Einstufungstest';
}

// ---------------- Übung tauschen ----------------

export function renderSwap() {
  const a = S.active;
  const idx = ui.swap;
  const sl = a.slots[idx];
  const slot = UNITS.find((u) => u.id === a.unit).slots.find((x) => x.id === sl.slotId);
  const loc = a.location;
  const opts = slotOptions(slot, loc, S.settings);
  ui.swapPick ??= sl.optionId;
  ui.swapForGood ??= true;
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
  const muscles = (sl.muscles ?? []).map((m) => MUSCLES[m]).join(', ');
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück zur Einheit', onclick: close }, back()),
      h('div', null, h('h1', { class: 'h-sub' }, 'Übung tauschen'), h('span', { class: 'muted small' }, `Einheit ${a.unit} · ${LOCATIONS[loc]} · Platz ${sl.label}`)),
    ),
    h(
      'div',
      { class: 'goal' },
      h('strong', { class: 'goal-title' }, `${sl.label} · ${slot.role ?? ''}${muscles ? ` für ${muscles}` : ''}`),
      h('span', { class: 'goal-sub' }, 'Alle Optionen treffen dieselben Muskeln. Dein Fortschritt wird je Übung gespeichert.'),
    ),
    h(
      'div',
      { class: 'radios', role: 'radiogroup', 'aria-label': `Übung für Platz ${sl.label}` },
      opts.map((id) => {
        const spec = resolveSlot(slot, loc, S.ladders, id);
        const on = id === ui.swapPick;
        return h(
          'button',
          { type: 'button', role: 'radio', 'aria-checked': String(on), class: ['radio', on && 'on'], onclick: () => { ui.swapPick = id; render(); } },
          h('span', { class: 'radio-dot', 'aria-hidden': 'true' }),
          h('span', { class: 'radio-text' }, h('span', { class: 'radio-name' }, optionLabel(slot, loc, id)), h('span', { class: 'radio-sub' }, `${equipmentText(spec)} · ${optionStatus(spec, loc)}`)),
          id === defaultOption(slot, loc) ? h('span', { class: 'tag tag-soft' }, 'Vorschlag') : null,
        );
      }),
    ),
    h(
      'div',
      { class: 'field' },
      h('span', { class: 'field-label', id: 'gilt-label' }, 'Gilt für'),
      h(
        'div',
        { class: 'grid-2', role: 'group', 'aria-labelledby': 'gilt-label' },
        h('button', { type: 'button', class: ['choice', !ui.swapForGood && 'on'], 'aria-pressed': String(!ui.swapForGood), onclick: () => { ui.swapForGood = false; render(); } }, 'Nur heute'),
        h('button', { type: 'button', class: ['choice', ui.swapForGood && 'on'], 'aria-pressed': String(!!ui.swapForGood), onclick: () => { ui.swapForGood = true; render(); } }, `Ab jetzt ${LOCATION_IN[loc]}`),
      ),
    ),
    h('p', { class: 'muted small' }, 'Wechselst du später zurück, macht die App beim alten Stand weiter.'),
    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: apply }, 'Übernehmen'),
  );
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
    equipment: { ...S.settings.gym.equipment },
    steps: { ...S.settings.gym.steps },
    choices: { ...(S.settings.choices?.gym ?? {}) },
  };
  return ui.gymDraft;
}

export function renderGymSetup() {
  const d = draft();
  const fake = { ...S.settings, gym: { ...S.settings.gym, equipment: d.equipment, steps: d.steps }, choices: { ...S.settings.choices, gym: d.choices } };
  const close = () => {
    ui.gymSetup = false;
    ui.gymDraft = null;
    window.scrollTo(0, 0);
    render();
  };
  const saveAll = () => {
    const choices = {};
    for (const u of UNITS) for (const slot of u.slots) if (slot.gym.length > 1) choices[slot.id] = chosenOption(slot, 'gym', fake);
    S.settings = { ...S.settings, gym: { setup: true, equipment: { ...d.equipment }, steps: { ...d.steps } }, choices: { ...S.settings.choices, gym: choices } };
    save('settings');
    close();
  };
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück', onclick: close }, back()),
      h('h1', { class: 'h-sub' }, 'Gym einrichten'),
    ),
    h('p', { class: 'muted small' }, 'Hake ab, was es in deinem Gym gibt. Dann wähle für jeden Platz deine Lieblingsübung, der Vorschlag ist vorausgewählt. Tauschen geht später jederzeit in der Einheit.'),
    h(
      'section',
      { class: 'card' },
      h('h2', { class: 'card-title' }, 'Geräte'),
      h(
        'div',
        { class: 'checks' },
        Object.entries(GYM_EQUIPMENT).map(([k, label]) =>
          h(
            'label',
            { class: 'switch' },
            h('input', { type: 'checkbox', checked: d.equipment[k] !== false, onchange: (e) => { d.equipment = { ...d.equipment, [k]: e.target.checked }; render(); } }),
            h('span', null, label),
          ),
        ),
      ),
    ),
    UNITS.map((u) =>
      h(
        'section',
        { class: 'card' },
        h('h2', { class: 'card-title' }, `Einheit ${u.id} · ${u.title}`),
        u.slots
          .filter((slot) => slot.gym.length > 1)
          .map((slot) => {
            const opts = slotOptions(slot, 'gym', fake);
            return h(
              'label',
              { class: 'field-label' },
              `${slot.label} · ${slot.role}`,
              opts.length > 1
                ? select({
                    value: chosenOption(slot, 'gym', fake),
                    label: `Übung für ${slot.label}`,
                    options: opts.map((id) => ({ value: id, label: optionLabel(slot, 'gym', id) })),
                    onChange: (v) => { d.choices = { ...d.choices, [slot.id]: v }; render(); },
                  })
                : h('span', { class: 'fixed-choice' }, optionLabel(slot, 'gym', opts[0])),
            );
          }),
      ),
    ),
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
