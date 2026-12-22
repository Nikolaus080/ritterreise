// Einrichtung und „Plan anpassen“ (Reihenfolge D1): Spiel, Orte und Geräte, Woche und Split,
// Dauer und Schwerpunkt, Hauptskills, Übungen je Ort.

import { h, stepper } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { LOCATIONS, PLACES, HOME_EQUIPMENT, PARK_EQUIPMENT, AREAS, skillCandidates, skillName } from '../catalog.js';
import { SPLITS, SPLIT_ORDER, splitForDays, MINUTES, FOCUS, WEEKDAYS } from '../splits.js';
import { suggestWeek, strengthDays, runDays, buildRotation } from '../logic/week.js';
import { roleSelectList, equipmentChecks, back } from './choose.js';
import { ask } from './dialog.js';

const STEPS = ['Spiel', 'Orte', 'Woche', 'Skills', 'Übungen'];
const SKILL_DAYS = ['push', 'pull', 'beine'];
const MAX_SKILLS_PER_DAY = 3;

function draft() {
  if (!ui.setupDraft) {
    ui.setupDraft = JSON.parse(JSON.stringify(S.plan));
    ui.setupDraft.days = strengthDays(ui.setupDraft.week);
    ui.setupDraft.runs = runDays(ui.setupDraft.week);
    ui.setupStep = 0;
  }
  return ui.setupDraft;
}

function close() {
  ui.setupDraft = null;
  ui.setupStep = 0;
  ui.screen = null;
  window.scrollTo(0, 0);
  render();
}

function choiceGroup(label, items, value, onPick, cls = 'grid-2') {
  return h(
    'div',
    { class: 'field' },
    h('span', { class: 'field-label' }, label),
    h(
      'div',
      { class: cls, role: 'group', 'aria-label': label },
      items.map(([v, text]) =>
        h('button', { type: 'button', class: ['choice', v === value && 'on'], 'aria-pressed': String(v === value), onclick: () => { onPick(v); render(); } }, text),
      ),
    ),
  );
}

// ---------- Schritte ----------

function stepGame(d) {
  return [
    h('p', null, 'Ritterreise kann dein Training in ein kleines Abenteuer verpacken: Jede Einheit schlägt ein Monster, deine Klasse sammelt Erfahrung. Ohne Spiel bleibt die App ein reines Trainingsbuch.'),
    choiceGroup('Spiel', [[true, 'Mit Spiel'], [false, 'Ohne Spiel']], d.game, (v) => { d.game = v; }),
    h('p', { class: 'muted small' }, 'Lässt sich jederzeit unter „Mehr“ ändern. Trainingsdaten bleiben in jedem Fall gleich.'),
  ];
}

function stepPlaces(d) {
  const toggle = (p) => {
    const has = d.places.includes(p);
    if (has && d.places.length === 1) return;
    d.places = has ? d.places.filter((x) => x !== p) : PLACES.filter((x) => x === p || d.places.includes(x));
    render();
  };
  return [
    h('p', null, 'Wo trainierst du? Je Ort hakst du ab, welche Geräte es gibt. Fehlt etwas, nimmt die App automatisch eine passende Alternative.'),
    h(
      'div',
      { class: 'grid-2', role: 'group', 'aria-label': 'Orte' },
      PLACES.map((p) =>
        h('button', { type: 'button', class: ['choice', d.places.includes(p) && 'on'], 'aria-pressed': String(d.places.includes(p)), onclick: () => toggle(p) }, LOCATIONS[p]),
      ),
    ),
    d.places.includes('home')
      ? h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Geräte zuhause'), equipmentChecks(HOME_EQUIPMENT, d.equipment.home, (eq) => { d.equipment.home = eq; render(); }))
      : null,
    d.places.includes('park')
      ? h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Geräte im Park'), equipmentChecks(PARK_EQUIPMENT, d.equipment.park, (eq) => { d.equipment.park = eq; render(); }))
      : null,
    d.places.includes('gym')
      ? h('p', { class: 'muted small' }, 'Das Gym richtest du beim ersten Besuch ein (Geräte abhaken, Gewichtsschritte).')
      : null,
    d.places.includes('pilates') && !d.pilates?.setup
      ? h('p', { class: 'muted small' }, 'Pilates richtest du beim ersten Besuch ein (Geräte, Übungen, Dauer).')
      : null,
  ];
}

function stepWeek(d) {
  const resetWeek = () => {
    d.week = suggestWeek(d.days, d.runs);
    d.split = splitForDays(d.days);
  };
  const cycleDay = (i) => {
    const order = [null, 'kraft', 'lauf'];
    d.week = d.week.map((v, j) => (j === i ? order[(order.indexOf(v) + 1) % 3] : v));
    d.days = strengthDays(d.week);
    d.runs = runDays(d.week);
    render();
  };
  const fits = SPLIT_ORDER.filter((id) => SPLITS[id].days.includes(d.days));
  const others = SPLIT_ORDER.filter((id) => !fits.includes(id));
  const rot = buildRotation(d.split).length;
  return [
    h('div', { class: 'inline between' }, h('span', null, 'Krafttage pro Woche'),
      stepper({ value: d.days, min: 2, max: 6, label: 'Krafttage pro Woche', onChange: (v) => { d.days = v; resetWeek(); render(); } })),
    h('div', { class: 'inline between' }, h('span', null, 'Läufe pro Woche'),
      stepper({ value: d.runs, min: 0, max: 3, label: 'Läufe pro Woche', onChange: (v) => { d.runs = v; resetWeek(); render(); } })),
    h('div', { class: 'field' },
      h('span', { class: 'field-label' }, 'Wochenleiste (antippen: Kraft → Lauf → frei)'),
      h('div', { class: 'week-edit' }, WEEKDAYS.map((name, i) =>
        h('button', { type: 'button', class: ['wday', d.week[i] && `wday-${d.week[i]}`], 'aria-label': `${name}: ${d.week[i] === 'kraft' ? 'Kraft' : d.week[i] === 'lauf' ? 'Lauf' : 'frei'}`, onclick: () => cycleDay(i) },
          h('span', { class: 'wday-name' }, name), h('span', { class: 'wday-mark' }, d.week[i] === 'kraft' ? 'K' : d.week[i] === 'lauf' ? 'L' : '·')))),
      h('span', { class: 'muted small' }, 'Die Tage sind nur ein Rahmen: „Heute“ zeigt immer die nächste Einheit, egal an welchem Tag.')),
    h('div', { class: 'field' },
      h('span', { class: 'field-label' }, 'Split'),
      h('div', { class: 'radios', role: 'radiogroup', 'aria-label': 'Split' },
        [...fits, ...others].map((id) => {
          const on = id === d.split;
          return h('button', { type: 'button', role: 'radio', 'aria-checked': String(on), class: ['radio', on && 'on'], onclick: () => { d.split = id; render(); } },
            h('span', { class: 'radio-dot', 'aria-hidden': 'true' }),
            h('span', { class: 'radio-text' },
              h('span', { class: 'radio-name' }, SPLITS[id].name),
              h('span', { class: 'radio-sub' }, `${buildRotation(id).length} Tage in der Rotation${SPLITS[id].note ? ` · ${SPLITS[id].note}` : ''}`)),
            fits[0] === id ? h('span', { class: 'tag tag-soft' }, 'Passt') : null);
        }))),
    d.days !== rot ? h('p', { class: 'muted small' }, `Die Rotation hat ${rot} Tage, du planst ${d.days}. Die Einheiten laufen einfach der Reihe nach weiter.`) : null,
    choiceGroup('Zeit pro Einheit', MINUTES.map((m) => [m, `${m} Min.`]), d.minutes, (v) => { d.minutes = v; }, 'grid-4'),
    choiceGroup('Schwerpunkt', Object.entries(FOCUS), d.focus, (v) => { d.focus = v; }, 'grid-3'),
    h('label', { class: 'switch' },
      h('input', { type: 'checkbox', checked: d.warmup !== false, onchange: (e) => { d.warmup = e.target.checked; render(); } }),
      h('span', null, 'Aufwärmen vor jeder Einheit (Checkliste, etwa 5 Min.)')),
  ];
}

function stepSkills(d) {
  const toggle = (id, day) => {
    if (d.skills.includes(id)) d.skills = d.skills.filter((x) => x !== id);
    else if (d.skills.filter((x) => skillCandidates(day).includes(x)).length < MAX_SKILLS_PER_DAY) d.skills = [...d.skills, id];
    render();
  };
  return [
    h('p', null, 'Wähle je Bereich bis zu drei Hauptskills. Sie kommen ausgeruht an den Anfang der passenden Einheit. Die Reihenfolge des Antippens ist die Priorität.'),
    SKILL_DAYS.map((day) => {
      const cands = skillCandidates(day);
      const mine = d.skills.filter((x) => cands.includes(x));
      return h('section', { class: 'card' },
        h('h2', { class: 'card-title' }, `${AREAS[day] ?? day}${mine.length ? ` · ${mine.length} gewählt` : ''}`),
        h('div', { class: 'skill-chips' }, cands.map((id) => {
          const pos = mine.indexOf(id);
          return h('button', { type: 'button', class: ['chip', pos >= 0 && 'on'], 'aria-pressed': String(pos >= 0), onclick: () => toggle(id, day) },
            pos >= 0 ? `${pos + 1}. ${skillName(id)}` : skillName(id));
        })));
    }),
  ];
}

function stepExercises(d) {
  const places = d.places.filter((p) => (p !== 'gym' || S.settings.gym?.setup) && (p !== 'pilates' || d.pilates?.setup));
  ui.setupPlace = places.includes(ui.setupPlace) ? ui.setupPlace : places[0];
  const place = ui.setupPlace;
  if (!place) return [h('p', null, 'Die Übungen wählst du beim ersten Besuch, wenn du den Ort einrichtest.')];
  const equipment = { home: d.equipment.home, park: d.equipment.park, gym: S.settings.gym?.equipment ?? {}, pilates: d.equipment.pilates };
  return [
    h('p', null, 'Je Rolle ist eine Übung vorgeschlagen. Eine zweite Übung wechselt sich mit der ersten ab. Tauschen geht später auch direkt in der Einheit.'),
    places.length > 1
      ? h('div', { class: places.length === 3 ? 'grid-3' : 'grid-2', role: 'group', 'aria-label': 'Ort' },
          places.map((p) => h('button', { type: 'button', class: ['choice', p === place && 'on'], 'aria-pressed': String(p === place), onclick: () => { ui.setupPlace = p; render(); } }, LOCATIONS[p])))
      : null,
    h('section', { class: 'card' }, roleSelectList(place, (d.selection[place] ??= {}), equipment, d.split)),
  ];
}

const STEP_FN = [stepGame, stepPlaces, stepWeek, stepSkills, stepExercises];

export function renderSetup() {
  const d = draft();
  const step = ui.setupStep ?? 0;
  const last = step === STEPS.length - 1;
  const finish = async () => {
    const splitChanged = d.split !== S.plan.split;
    if (splitChanged && S.plan.setupDone && !(await ask('Split wechseln?', 'Die Rotation beginnt mit dem ersten Tag des neuen Splits. Stufen und Verläufe bleiben erhalten.', { ok: 'Wechseln' }))) return;
    const { days, runs, ...plan } = d;
    S.plan = { ...plan, setupDone: true, rev: (S.plan.rev ?? 1) + 1 };
    if (splitChanged) S.meta = { ...S.meta, cursor: { split: d.split, pos: 0, cycle: 0 } };
    save('plan', 'meta');
    if (!d.places.includes(ui.location)) ui.location = d.places[0];
    if (!d.game && ui.tab === 'abenteuer') ui.tab = 'training';
    ui.dayChoice = null;
    close();
  };
  const go = (n) => () => {
    ui.setupStep = n;
    window.scrollTo(0, 0);
    render();
  };
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': step ? 'Zurück' : 'Abbrechen', onclick: step ? go(step - 1) : close }, back()),
      h('div', null, h('h1', { class: 'h-sub' }, S.plan.setupDone ? 'Plan anpassen' : 'Plan einrichten'), h('span', { class: 'muted small' }, `Schritt ${step + 1} von ${STEPS.length}: ${STEPS[step]}`))),
    h('div', { class: 'steps-bar', 'aria-hidden': 'true' }, STEPS.map((_, i) => h('span', { class: ['sbar', i <= step && 'on'] }))),
    STEP_FN[step](d),
    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: last ? finish : go(step + 1) }, last ? 'Plan speichern' : 'Weiter'),
    S.plan.setupDone && !last ? h('button', { class: 'link-btn small', type: 'button', onclick: finish }, 'Gleich speichern') : null,
  );
}
