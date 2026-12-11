// Lauf eintragen (Mockup 7a/7b): geplant oder freiwillig, locker oder Intervalle. Kein GPS, Werte von Uhr oder Lauf-App.

import { h, stepper, parseDecimal } from './dom.js';
import { ui, render } from './core.js';
import { S, addSession, save } from '../store.js';
import { WARMUP } from '../splits.js';
import { runsDue, nextRunType, pace, fmtPace, makeRun, legDayTomorrow } from '../logic/runs.js';
import { nextRotationDay, emitSessionSaved } from '../session.js';
import { back } from './choose.js';
import { toast } from './dialog.js';
import { infoButton } from './info.js';

function draft(now) {
  if (!ui.runDraft) {
    const due = runsDue(S.plan, S.sessions, now);
    const planned = due.open > 0;
    ui.runDraft = {
      planned,
      runType: planned ? nextRunType(S.sessions) : 'easy',
      minutes: 30,
      seconds: 0,
      km: '',
      count: 6,
      intervalM: 400,
      avgSec: 100,
      restSec: 90,
      effort: '',
      talk: true,
      warm: [],
      note: '',
    };
  }
  return ui.runDraft;
}

function close() {
  ui.runDraft = null;
  ui.screen = null;
  window.scrollTo(0, 0);
  render();
}

const numInput = (value, label, onChange, unit = '') =>
  h('div', { class: 'inv-kg' },
    h('input', { class: 'num', type: 'text', inputmode: 'decimal', value: String(value ?? ''), 'aria-label': label, onchange: (e) => { onChange(e.target.value); render(); } }),
    unit ? h('span', { class: 'unit' }, unit) : null);

export function renderRun() {
  const now = new Date();
  const d = draft(now);
  const due = runsDue(S.plan, S.sessions, now);
  const km = parseDecimal(d.km, 0);
  const sec = Number(d.minutes) * 60 + Number(d.seconds);
  const p = pace(sec, km * 1000);
  const warmList = WARMUP[d.runType === 'intervals' ? 'laufIntervall' : 'lauf'] ?? [];
  const legHint = !d.planned && legDayTomorrow(S.plan, nextRotationDay()?.type, now);

  const saveRun = () => {
    const r = makeRun({
      ...d,
      km,
      intervalM: d.intervalM,
      avgSec: d.avgSec,
      effort: d.effort === '' ? null : parseDecimal(d.effort, null),
      warmup: S.plan.warmup === false ? null : { list: d.runType === 'intervals' ? 'laufIntervall' : 'lauf', done: d.warm, skipped: !d.warm.length },
    }, now);
    if (!r.ok) {
      toast(r.error);
      return;
    }
    addSession(r.session);
    save('meta');
    emitSessionSaved(r.session);
    toast(`Lauf gespeichert${p ? ` · ${fmtPace(p)}` : ''}.`);
    close();
  };

  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'sub-head' },
      h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Zurück', onclick: close }, back()),
      h('div', null, h('h1', { class: 'h-sub' }, 'Lauf eintragen'),
        h('span', { class: 'muted small' }, due.goal ? `${due.done} von ${due.goal} geplanten Läufen diese Woche` : 'Kein Lauf geplant'))),

    h('div', { class: 'grid-2', role: 'group', 'aria-label': 'Geplant oder freiwillig' },
      [[true, 'Geplanter Lauf'], [false, 'Freiwillig']].map(([v, t]) =>
        h('button', { type: 'button', class: ['choice', d.planned === v && 'on'], 'aria-pressed': String(d.planned === v), onclick: () => { d.planned = v; if (!v) d.runType = 'easy'; render(); } }, t))),
    legHint ? h('div', { class: 'banner banner-soft' }, h('span', null, 'Morgen ist Beintag. Ein lockerer Lauf ist okay, lass Intervalle heute lieber weg.')) : null,

    h('div', { class: 'field' },
      h('span', { class: 'field-label' }, 'Art', infoButton({ optionId: d.runType === 'intervals' ? 'run:intervals' : 'run:easy', name: d.runType === 'intervals' ? 'Intervalle' : 'Lockerer Lauf' }, 'park')),
      h('div', { class: 'grid-2', role: 'group', 'aria-label': 'Art des Laufs' },
        [['easy', 'Locker'], ['intervals', 'Intervalle']].map(([v, t]) =>
          h('button', { type: 'button', class: ['choice', d.runType === v && 'on'], 'aria-pressed': String(d.runType === v), onclick: () => { d.runType = v; d.warm = []; render(); } }, t))),
      h('span', { class: 'muted small' }, d.runType === 'easy' ? 'Locker: 30–45 Min., so dass Sprechen möglich ist.' : 'Intervalle: z. B. 6 × 400 m zügig, 90 s Gehpause.')),

    S.plan.warmup !== false && warmList.length
      ? h('section', { class: 'card' }, h('h2', { class: 'card-title' }, 'Aufwärmen'),
          h('div', { class: 'checks' }, warmList.map((t, i) =>
            h('label', { class: 'switch' },
              h('input', { type: 'checkbox', checked: d.warm.includes(i), onchange: (e) => { d.warm = e.target.checked ? [...d.warm, i] : d.warm.filter((x) => x !== i); } }),
              h('span', null, t)))))
      : null,

    h('section', { class: 'card' },
      h('h2', { class: 'card-title' }, 'Gesamt'),
      h('div', { class: 'inline between' }, h('span', null, 'Dauer'),
        stepper({ value: d.minutes, min: 1, max: 300, unit: 'Min.', label: 'Dauer in Minuten', onChange: (v) => { d.minutes = v; render(); } })),
      h('div', { class: 'inline between' }, h('span', null, 'Strecke'), numInput(d.km, 'Strecke in Kilometern', (v) => { d.km = v; }, 'km')),
      h('div', { class: 'inline between' }, h('span', { class: 'muted' }, 'Pace'), h('strong', null, fmtPace(p)))),

    d.runType === 'intervals'
      ? h('section', { class: 'card' },
          h('h2', { class: 'card-title' }, 'Intervalle'),
          h('div', { class: 'inline between' }, h('span', null, 'Anzahl'), stepper({ value: d.count, min: 1, max: 30, label: 'Anzahl Intervalle', onChange: (v) => { d.count = v; } })),
          h('div', { class: 'inline between' }, h('span', null, 'Strecke je Intervall'), stepper({ value: d.intervalM, min: 100, max: 5000, step: 100, unit: 'm', label: 'Strecke je Intervall', onChange: (v) => { d.intervalM = v; render(); } })),
          h('div', { class: 'inline between' }, h('span', null, 'Ø Zeit je Intervall'), stepper({ value: d.avgSec, min: 10, max: 1800, step: 5, unit: 's', label: 'Durchschnittliche Zeit je Intervall', onChange: (v) => { d.avgSec = v; render(); } })),
          h('div', { class: 'inline between' }, h('span', null, 'Pause dazwischen'), stepper({ value: d.restSec, min: 0, max: 600, step: 15, unit: 's', label: 'Pause zwischen Intervallen', onChange: (v) => { d.restSec = v; } })),
          h('div', { class: 'inline between' }, h('span', { class: 'muted' }, 'Intervall-Pace'), h('strong', null, fmtPace(pace(d.avgSec, d.intervalM)))))
      : null,

    h('section', { class: 'card' },
      h('div', { class: 'inline between' }, h('span', null, 'Anstrengung 0–10 (optional)'), numInput(d.effort, 'Anstrengung von 0 bis 10', (v) => { d.effort = v; })),
      d.runType === 'easy'
        ? h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: !!d.talk, onchange: (e) => { d.talk = e.target.checked; } }), h('span', null, 'Sprechen war möglich'))
        : null,
      h('textarea', { class: 'txt note', rows: 2, maxlength: 500, placeholder: 'Notiz (optional)', 'aria-label': 'Notiz zum Lauf', value: d.note, oninput: (e) => { d.note = e.target.value; } })),

    h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button', onclick: saveRun }, 'Lauf speichern'),
  );
}
