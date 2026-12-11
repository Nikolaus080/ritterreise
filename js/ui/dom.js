// Mini-Helfer zum Bauen von DOM-Elementen (ohne innerHTML, ohne Inline-Styles wegen CSP).

const SVG_NS = 'http://www.w3.org/2000/svg';

function applyProps(el, props) {
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.setAttribute('class', Array.isArray(v) ? v.filter(Boolean).join(' ') : v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k === 'value' || k === 'checked' || k === 'selected') el[k] = v;
    else el.setAttribute(k, v === true ? '' : String(v));
  }
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false || c === '') continue;
    el.append(c instanceof Node ? c : String(c));
  }
}

/** h('button', { class: 'btn', onclick }, 'Text') */
export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  append(el, children);
  applyProps(el, props); // nach den Kindern, damit <select value> greift
  return el;
}

export function svg(tag, props, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, String(v));
  }
  append(el, children);
  return el;
}

export function frag(...children) {
  const f = document.createDocumentFragment();
  append(f, children);
  return f;
}

/** Ganzzahl aus einem Eingabefeld, nie negativ. */
export function parseCount(str, fallback = 0) {
  const n = parseInt(String(str).replace(/[^\d]/g, ''), 10);
  return Number.isFinite(n) ? Math.max(0, n) : fallback;
}

/** Kommazahl (auch mit Komma) aus einem Eingabefeld. */
export function parseDecimal(str, fallback = 0) {
  const n = parseFloat(String(str).replace(',', '.'));
  return Number.isFinite(n) ? n : fallback;
}

/** Zahl mit −/+ Knöpfen. onChange(neuerWert) */
export function stepper({ value, min = 0, max = 999, step = 1, onChange, label = 'Wert', unit = '' }) {
  const input = h('input', {
    class: 'num',
    type: 'text',
    inputmode: 'numeric',
    pattern: '[0-9]*',
    autocomplete: 'off',
    'aria-label': label,
    value: String(value),
  });
  const set = (v) => {
    const n = Math.min(max, Math.max(min, v));
    input.value = String(n);
    onChange(n);
  };
  input.addEventListener('change', () => set(parseCount(input.value, value)));
  input.addEventListener('focus', () => input.select());
  return h(
    'div',
    { class: 'stepper' },
    h('button', { class: 'step', type: 'button', 'aria-label': `${label} minus ${step}`, onclick: () => set(parseCount(input.value) - step) }, '−'),
    input,
    unit ? h('span', { class: 'unit' }, unit) : null,
    h('button', { class: 'step', type: 'button', 'aria-label': `${label} plus ${step}`, onclick: () => set(parseCount(input.value) + step) }, '+'),
  );
}

/** Auswahlliste. options: [{ value, label }] */
export function select({ value, options, onChange, label, cls = '' }) {
  return h(
    'select',
    { class: ['sel', cls], 'aria-label': label, value: String(value), onchange: (e) => onChange(e.target.value) },
    options.map((o) => h('option', { value: String(o.value) }, o.label)),
  );
}
