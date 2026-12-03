// Einstufungstest: je Leiter die passende Startstufe finden.

import { h, stepper, select } from './dom.js';
import { ui, render } from './core.js';
import { S, save } from '../store.js';
import { LADDERS, LADDER_ORDER, slotForLadder } from '../plan.js';
import { stageSpec, ladderLevel } from '../logic/resolve.js';
import { placementNext, placementVerdict } from '../logic/placement.js';
import { setLadderLevel } from '../session.js';
import { holdTimer } from './timers.js';

const unitOf = (spec, perSide) => (spec.mode === 'time' ? 's' : `Wdh.${perSide ? ' pro Seite' : ''}`);

function state(id) {
  return S.placement[id] ?? { results: [], done: false, start: null };
}

function setState(id, st) {
  S.placement = { ...S.placement, [id]: st };
  save('placement');
}

function placementCard(id) {
  const L = LADDERS[id];
  const perSide = !!slotForLadder(id).perSide;
  const t = state(id);
  const ranges = L.stages.map((_, i) => stageSpec(id, i + 1).range);
  const open = ui.placementOpen === id;
  const status = t.done ? `Stufe ${t.level} gesetzt ✓` : t.results.length ? 'Test läuft' : 'offen';

  const head = h(
    'div',
    { class: 'ladder-head' },
    h('div', null, h('h2', { class: 'card-title' }, L.name), h('div', { class: ['small', t.done ? 'ok-text' : 'muted'] }, status)),
    open
      ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => { ui.placementOpen = null; ui.pv = null; render(); } }, 'Schließen')
      : h(
          'button',
          {
            class: ['btn', 'btn-small', t.done ? 'btn-ghost' : 'btn-primary'],
            type: 'button',
            onclick: () => {
              if (t.done) setState(id, { results: [], done: false, start: t.level });
              ui.placementOpen = id;
              ui.pv = null;
              render();
            },
          },
          t.done ? 'Neu testen' : t.results.length ? 'Weiter' : 'Testen',
        ),
  );
  if (!open) return h('section', { class: 'card' }, head);

  const log = t.results.map((r) => {
    const spec = stageSpec(id, r.level);
    return h('li', null, `Stufe ${r.level} (${L.stages[r.level - 1].name}): ${r.value} ${unitOf(spec, perSide)} – ${placementVerdict(spec.range, r.value)}`);
  });

  if (t.done) {
    return h(
      'section',
      { class: 'card' },
      head,
      log.length ? h('ul', { class: 'plog small' }, log) : null,
      h('p', { class: 'ok-text' }, `Startstufe ${t.level}: ${L.stages[t.level - 1].name}`),
    );
  }

  const nxt = placementNext(ranges, t.results, t.start ?? ladderLevel(S.ladders, id));
  const level = nxt.test;
  const spec = stageSpec(id, level);
  const unit = unitOf(spec, perSide);
  ui.pv ??= spec.range[0];

  const evaluateNow = () => {
    const results = [...t.results, { level, value: ui.pv }];
    const r = placementNext(ranges, results, t.start ?? level);
    ui.pv = null;
    if (r.done) {
      setLadderLevel(id, r.level, 'test', null);
      setState(id, { results, done: true, level: r.level, start: t.start ?? null });
    } else {
      setState(id, { results, done: false, start: t.start ?? level });
    }
    render();
  };

  return h(
    'section',
    { class: 'card' },
    head,
    log.length ? h('ul', { class: 'plog small' }, log) : null,
    h('p', { class: 'stage-now' }, `Teste Stufe ${level}: ${L.stages[level - 1].name}`),
    h('p', { class: 'muted small' }, `Im Bereich: ${spec.range[0]}–${spec.range[1]} ${unit} – ein Satz, maximal sauber.`),
    h(
      'div',
      { class: 'ptest' },
      stepper({ value: ui.pv, max: 999, label: spec.mode === 'time' ? 'Sekunden' : 'Wiederholungen', onChange: (v) => { ui.pv = v; } }),
      h('span', { class: 'muted' }, unit),
      spec.mode === 'time'
        ? h(
            'button',
            {
              class: 'btn btn-small btn-ghost',
              type: 'button',
              onclick: async () => {
                const secs = await holdTimer({ title: L.stages[level - 1].name, target: spec.range[1] });
                if (secs != null) {
                  ui.pv = secs;
                  render();
                }
              },
            },
            '▶ Halte-Timer',
          )
        : null,
    ),
    h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: evaluateNow }, 'Auswerten'),
    h(
      'label',
      { class: 'field-label' },
      'Bei einer anderen Stufe beginnen',
      select({
        value: level,
        label: 'Stufe zum Testen',
        options: L.stages.map((s, i) => ({ value: i + 1, label: `${i + 1}. ${s.name}` })),
        onChange: (v) => {
          setState(id, { results: [], done: false, start: Number(v) });
          ui.pv = null;
          render();
        },
      }),
    ),
  );
}

export function renderPlacement() {
  return h(
    'div',
    { class: 'page' },
    h(
      'header',
      { class: 'page-head' },
      h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => { ui.placement = false; ui.placementOpen = null; window.scrollTo(0, 0); render(); } }, '‹ Leitern'),
      h('h1', null, 'Einstufungstest'),
    ),
    h(
      'p',
      { class: 'muted' },
      'Gut ausgeruht testen, gern verteilt auf die erste Woche. Pro Stufe ein Satz mit maximal sauberen Wiederholungen bzw. Sekunden. Die App setzt die Stufe, bei der deine Maximalleistung im Bereich liegt.',
    ),
    LADDER_ORDER.map(placementCard),
  );
}
