// Eigene Rückfrage- und Hinweis-Dialoge (statt confirm/alert).

import { h } from './dom.js';

/**
 * Rückfrage. Löst mit dem Wert des gewählten Knopfs auf.
 * buttons: [{ label, value, kind: 'primary'|'danger'|'' }]
 */
export function choose(title, text, buttons) {
  const root = document.getElementById('dialog');
  return new Promise((resolve) => {
    const close = (v) => {
      root.hidden = true;
      root.replaceChildren();
      document.removeEventListener('keydown', onKey);
      resolve(v);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close(null);
    };
    document.addEventListener('keydown', onKey);
    const box = h(
      'div',
      { class: 'dialog-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dlg-title' },
      h('h2', { id: 'dlg-title' }, title),
      text ? h('p', null, text) : null,
      h(
        'div',
        { class: 'dialog-actions' },
        buttons.map((b) => h('button', { class: ['btn', b.kind ? `btn-${b.kind}` : 'btn-ghost'], type: 'button', onclick: () => close(b.value) }, b.label)),
      ),
    );
    root.replaceChildren(h('div', { class: 'dialog-backdrop', onclick: () => close(null) }), box);
    root.hidden = false;
    box.querySelector('.btn-primary, .btn-danger, .btn')?.focus();
  });
}

/** Ja/Nein-Rückfrage. */
export async function ask(title, text, { ok = 'OK', cancel = 'Abbrechen', danger = false } = {}) {
  const v = await choose(title, text, [
    { label: cancel, value: false },
    { label: ok, value: true, kind: danger ? 'danger' : 'primary' },
  ]);
  return v === true;
}

let toastTimer = null;

/** Kurzer Hinweis unten. */
export function toast(text, { action = null, ms = 3500 } = {}) {
  const el = document.getElementById('toast');
  clearTimeout(toastTimer);
  el.replaceChildren(h('span', null, text));
  if (action) {
    el.append(h('button', { class: 'btn btn-small btn-primary', type: 'button', onclick: () => { el.hidden = true; action.run(); } }, action.label));
  }
  el.hidden = false;
  if (ms) toastTimer = setTimeout(() => { el.hidden = true; }, ms);
}
