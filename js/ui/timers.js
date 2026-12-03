// Pausen-Timer (Leiste unten) und Halte-Timer (Vollbild).

import { h } from './dom.js';
import { sound, setAwake } from '../device.js';
import { fmtClock } from '../logic/misc.js';

// ---------------- Pausen-Timer ----------------
let rest = null; // { endAt, total, label, warned, ended, endedAt }
let restTick = null;
let bar = null;
const els = {};

function buildBar() {
  bar = document.getElementById('restbar');
  els.label = h('div', { class: 'rest-label' });
  els.time = h('div', { class: 'rest-time', 'aria-live': 'off' });
  els.fill = h('div', { class: 'rest-fill' });
  bar.replaceChildren(
    h('div', { class: 'rest-progress' }, els.fill),
    h(
      'div',
      { class: 'rest-row' },
      h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => adjustRest(-15), 'aria-label': 'Pause 15 Sekunden kürzer' }, '−15'),
      h('div', { class: 'rest-mid' }, els.time, els.label),
      h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => adjustRest(15), 'aria-label': 'Pause 15 Sekunden länger' }, '+15'),
      h('button', { class: 'btn btn-small btn-ghost rest-close', type: 'button', onclick: stopRest, 'aria-label': 'Pause beenden' }, '✕'),
    ),
  );
}

function drawRest() {
  if (!rest) return;
  const left = Math.max(0, (rest.endAt - Date.now()) / 1000);
  els.time.textContent = rest.ended ? 'Weiter!' : fmtClock(Math.ceil(left));
  els.label.textContent = rest.ended ? rest.label || 'Pause vorbei' : `Pause · ${rest.label}`;
  els.fill.style.transform = `scaleX(${rest.ended ? 1 : 1 - left / rest.total})`;
  bar.classList.toggle('ended', rest.ended);
}

function tickRest() {
  if (!rest) return;
  const left = (rest.endAt - Date.now()) / 1000;
  if (!rest.warned && left <= 10 && left > 0) {
    rest.warned = true;
    sound.warn();
  }
  if (!rest.ended && left <= 0) {
    rest.ended = true;
    rest.endedAt = Date.now();
    if (left > -3) sound.end(); // nach langer Hintergrundpause kein verspäteter Ton
  }
  if (rest.ended && Date.now() - rest.endedAt > 8000) stopRest();
  else drawRest();
}

export function startRest(seconds, label = '') {
  if (!bar) buildBar();
  rest = { endAt: Date.now() + seconds * 1000, total: seconds, label, warned: seconds <= 10, ended: false, endedAt: 0 };
  clearInterval(restTick);
  restTick = setInterval(tickRest, 250);
  bar.hidden = false;
  document.body.classList.add('has-rest');
  drawRest();
}

export function adjustRest(delta) {
  if (!rest || rest.ended) return;
  rest.endAt = Math.max(Date.now() + 1000, rest.endAt + delta * 1000);
  rest.total = Math.max(1, rest.total + delta);
  if ((rest.endAt - Date.now()) / 1000 > 10) rest.warned = false;
  drawRest();
}

export function stopRest() {
  rest = null;
  clearInterval(restTick);
  restTick = null;
  if (bar) bar.hidden = true;
  document.body.classList.remove('has-rest');
}

// ---------------- Halte-Timer ----------------

/**
 * Countdown 3-2-1 mit Ton, dann läuft die Zeit hoch. Ton bei der Zielzeit.
 * Antippen stoppt. Löst mit den gehaltenen Sekunden auf (oder null bei Abbruch).
 */
export function holdTimer({ title = 'Halten', target = null } = {}) {
  const root = document.getElementById('overlay');
  return new Promise((resolve) => {
    let phase = 'count';
    let count = 3;
    let startAt = 0;
    let reached = false;
    let timer = null;

    const big = h('div', { class: 'hold-big' }, '3');
    const sub = h('div', { class: 'hold-sub' }, target ? `Ziel ${target} s` : 'Halten, so lange es sauber geht');
    const fill = h('div', { class: 'hold-fill' });
    const hint = h('div', { class: 'hold-hint' }, 'Gleich geht es los …');

    const finish = (value) => {
      clearInterval(timer);
      root.hidden = true;
      root.replaceChildren();
      root.classList.remove('reached');
      setAwake('hold', false);
      resolve(value);
    };

    const stop = () => {
      if (phase !== 'run') return;
      phase = 'done';
      finish(Math.floor((performance.now() - startAt) / 1000));
    };

    const panel = h(
      'div',
      { class: 'hold', role: 'button', tabindex: '0', 'aria-label': 'Antippen stoppt den Halte-Timer', onclick: stop, onkeydown: (e) => { if (e.key === ' ' || e.key === 'Enter') stop(); } },
      h('div', { class: 'hold-title' }, title),
      big,
      sub,
      h('div', { class: 'hold-progress' }, fill),
      hint,
    );
    const cancel = h('button', { class: 'btn btn-ghost hold-cancel', type: 'button', onclick: (e) => { e.stopPropagation(); finish(null); } }, 'Abbrechen');

    root.replaceChildren(panel, cancel);
    root.hidden = false;
    setAwake('hold', true);
    sound.tick();

    timer = setInterval(() => {
      if (phase === 'count') {
        count -= 1;
        if (count > 0) {
          big.textContent = String(count);
          sound.tick();
        } else {
          phase = 'run';
          startAt = performance.now();
          sound.go();
          hint.textContent = 'Antippen zum Stoppen';
          big.textContent = '0';
          clearInterval(timer);
          timer = setInterval(() => {
            const sec = (performance.now() - startAt) / 1000;
            big.textContent = String(Math.floor(sec));
            if (target) fill.style.transform = `scaleX(${Math.min(1, sec / target)})`;
            if (target && !reached && sec >= target) {
              reached = true;
              root.classList.add('reached');
              sound.target();
            }
          }, 100);
        }
      }
    }, 1000);
    panel.focus();
  });
}
