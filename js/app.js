// Start der App: Daten laden, Tabs, Service Worker.

import { S, loadAll, setErrorHandler } from './store.js';
import { ui, render, setRenderer } from './ui/core.js';
import { renderHome } from './ui/home.js';
import { renderWorkout } from './ui/workout.js';
import { renderSummary } from './ui/summary.js';
import { renderLadders } from './ui/ladders.js';
import { renderSettings } from './ui/settings.js';
import { renderSetup } from './ui/setup.js';
import { renderRun } from './ui/run.js';
import { renderProgress } from './ui/progress.js';
import { renderAdventure, installGame } from './ui/adventure.js';
import { renderGymSetup, renderPilatesSetup, renderSwap } from './ui/choose.js';
import { toast } from './ui/dialog.js';
import { h } from './ui/dom.js';
import { installDeviceHooks, requestPersist, setAwake } from './device.js';

const main = document.getElementById('main');
let lastView = '';
const scrollOf = {}; // Bereich → zuletzt gesehene Stelle
let backToSpot = false;

function currentView() {
  if (ui.gymSetup) return ['gym-setup', renderGymSetup];
  if (ui.pilatesSetup) return ['pilates-setup', renderPilatesSetup];
  if (ui.screen === 'setup' || (!S.plan.setupDone && !S.sessions.length && !S.active)) return ['setup', renderSetup];
  if (ui.tab === 'training' && S.active && ui.swap != null && S.active.slots[ui.swap]) return ['swap', renderSwap];
  if (ui.tab === 'leitern') return ['ladders', renderLadders];
  if (ui.tab === 'fortschritt') return ['progress', renderProgress];
  if (ui.tab === 'abenteuer' && S.plan.game) return ['adventure', renderAdventure];
  if (ui.tab === 'mehr') return ['settings', renderSettings];
  if (ui.screen === 'summary') return ['summary', renderSummary];
  if (ui.screen === 'run' && !S.active) return ['run', renderRun];
  return S.active ? ['workout', renderWorkout] : ['home', renderHome];
}

function renderApp() {
  const [key, fn] = currentView();
  if (key !== lastView && backToSpot) scrollOf[lastView] = window.scrollY;
  main.replaceChildren(fn());
  if (key !== lastView) {
    lastView = key;
    window.scrollTo(0, backToSpot ? scrollOf[key] ?? 0 : 0);
  }
  backToSpot = false;
  for (const b of document.querySelectorAll('#tabbar [data-tab]')) {
    const on = b.dataset.tab === ui.tab;
    b.classList.toggle('on', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  }
  document.getElementById('tab-training-label').textContent = S.active ? 'Einheit' : 'Heute';
  document.getElementById('tab-abenteuer').hidden = !S.plan.game;
}

function setupTabs() {
  for (const b of document.querySelectorAll('#tabbar [data-tab]')) {
    b.addEventListener('click', () => {
      // Anderer Tab: dort weiter, wo man war. Derselbe Tab: nach oben (wie auf dem iPhone üblich).
      if (ui.tab === b.dataset.tab) window.scrollTo({ top: 0, behavior: 'smooth' });
      backToSpot = ui.tab !== b.dataset.tab;
      ui.tab = b.dataset.tab;
      if (ui.screen === 'run' || ui.screen === 'setup') ui.screen = null;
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
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    // Vom Home-Bildschirm aus lädt iOS die Seite oft nicht neu, deshalb beim Zurückkehren nach einer neuen Version sehen.
    let last = Date.now();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState !== 'visible' || Date.now() - last < 3600e3) return;
      last = Date.now();
      reg.update().catch(() => {});
    });
  }).catch(() => {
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
  installGame();
  requestPersist();
  if (S.active) setAwake('workout', true);
  render();
  registerServiceWorker();
}

boot();
