// Start der App: Daten laden, Tabs, Service Worker.

import { S, loadAll, setErrorHandler } from './store.js';
import { ui, render, setRenderer } from './ui/core.js';
import { renderHome } from './ui/home.js';
import { renderWorkout } from './ui/workout.js';
import { renderSummary } from './ui/summary.js';
import { renderLadders } from './ui/ladders.js';
import { renderSettings } from './ui/settings.js';
import { renderGymSetup, renderSwap } from './ui/choose.js';
import { toast } from './ui/dialog.js';
import { h } from './ui/dom.js';
import { installDeviceHooks, requestPersist, setAwake } from './device.js';

const main = document.getElementById('main');
let lastView = '';

function currentView() {
  if (ui.gymSetup) return ['gym-setup', renderGymSetup];
  if (ui.tab === 'training' && S.active && ui.swap != null && S.active.slots[ui.swap]) return ['swap', renderSwap];
  if (ui.tab === 'leitern') return ['ladders', renderLadders];
  if (ui.tab === 'einstellungen') return ['settings', renderSettings];
  if (ui.screen === 'summary') return ['summary', renderSummary];
  return S.active ? ['workout', renderWorkout] : ['home', renderHome];
}

function renderApp() {
  const [key, fn] = currentView();
  main.replaceChildren(fn());
  if (key !== lastView) {
    lastView = key;
    window.scrollTo(0, 0);
  }
  for (const b of document.querySelectorAll('#tabbar [data-tab]')) {
    const on = b.dataset.tab === ui.tab;
    b.classList.toggle('on', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
  document.getElementById('tab-training-label').textContent = S.active ? 'Einheit' : 'Heute';
}

function setupTabs() {
  for (const b of document.querySelectorAll('#tabbar [data-tab]')) {
    b.addEventListener('click', () => {
      ui.tab = b.dataset.tab;
      render();
    });
  }
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  let hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) {
      ui.updateReady = true;
      if (!S.active) render();
    }
    hadController = true;
  });
  navigator.serviceWorker.register('./sw.js').catch(() => {
    /* ohne Offline-Modus weiter */
  });
}

async function boot() {
  installDeviceHooks();
  setErrorHandler((e) => toast(`Speichern fehlgeschlagen: ${e?.message ?? e}`, { ms: 6000 }));
  setupTabs();
  setRenderer(renderApp);
  try {
    await loadAll();
  } catch (e) {
    main.replaceChildren(
      h(
        'div',
        { class: 'page' },
        h('h1', null, 'Speicher nicht verfügbar'),
        h('p', null, 'Die App kann ihre Daten nicht laden. Im privaten Modus von Safari geht das nicht.'),
        h('p', { class: 'muted small' }, String(e?.message ?? e)),
      ),
    );
    return;
  }
  requestPersist();
  if (S.active) setAwake('workout', true);
  render();
  registerServiceWorker();
}

boot();
