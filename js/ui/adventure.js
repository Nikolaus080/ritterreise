// Tab „Abenteuer“ (Spiel). Wird in Phase 3 gebaut.

import { h } from './dom.js';

export function installGame() {}

export function renderAdventure() {
  return h('div', { class: 'page' }, h('header', { class: 'title-block' }, h('h1', null, 'Abenteuer')), h('p', { class: 'muted' }, 'Das Spiel kommt im nächsten Schritt.'));
}
