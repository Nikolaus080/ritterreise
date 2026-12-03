// Pausen-Timer (Karte unten) und Halte-Timer (Vollbild mit Ring).

import { h, svg } from './dom.js';
import { sound, setAwake } from '../device.js';
import { fmtClock } from '../logic/misc.js';

// ---------------- Pausen-Timer ----------------
let rest = null; // { endAt, total, next, warned, ended, endedAt }
let restTick = null;
let bar = null;
const els = {};

function buildBar() {
  bar = document.getElementById('restbar');
  els.time = h('span', { class: 'rest-time' });
  els.of = h('span', { class: 'rest-of' });
  els.next = h('span', { class: 'rest-next' });
  els.fill = h('div', { class: 'bar-fill' });
  bar.replaceChildren(
    h('div', { class: 'rest-top' }, h('span', { class: 'rest-label' }, 'Pause'), els.time, els.of, els.next),
    h('div', { class: 'bar', 'aria-hidden': 'true' }, els.fill),
    h(
      'div',
      { class: 'grid-3' },
      h('button', { class: 'btn btn-secondary', type: 'button', onclick: () => adjustRest(-15), 'aria-label': 'Pause 15 Sekunden kürzer' }, '−15 s'),
      h('button', { class: 'btn btn-secondary', type: 'button', onclick: () => adjustRest(15), 'aria-label': 'Pause 15 Sekunden länger' }, '+15 s'),
      h('button', { class: 'btn btn-secondary', type: 'button', onclick: stopRest, 'aria-label': 'Pause beenden' }, 'Weiter'),
    ),
  );
}

function drawRest() {
  if (!rest) return;
  const left = Math.max(0, (rest.endAt - Date.now()) / 1000);
  els.time.textContent = rest.ended ? 'Los!' : fmtClock(Math.ceil(left));
  els.of.textContent = rest.ended ? '' : `von ${fmtClock(rest.total)}`;
  els.next.textContent = rest.next ? `danach ${rest.next}` : '';
  els.fill.style.width = `${Math.round((rest.ended ? 1 : 1 - left / rest.total) * 100)}%`;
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

export function startRest(seconds, next = '') {
  if (!bar) buildBar();
  rest = { endAt: Date.now() + seconds * 1000, total: seconds, next, warned: seconds <= 10, ended: false, endedAt: 0 };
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
const R = 115;
const CIRC = 2 * Math.PI * R;

/**
 * Countdown 3-2-1 mit Ton, dann läuft die Zeit hoch. Ton bei der Zielzeit.
 * Antippen (oder der Stopp-Knopf) beendet. Löst mit den gehaltenen Sekunden auf (oder null bei Abbruch).
 */
export function holdTimer({ title = 'Halten', target = null } = {}) {
  const root = document.getElementById('overlay');
  return new Promise((resolve) => {
    let phase = 'count';
    let count = 3;
    let startAt = 0;
    let reached = false;
    let timer = null;

    const ring = svg('circle', { cx: 135, cy: 135, r: R, fill: 'none', class: 'ring-fill', 'stroke-width': 16, 'stroke-linecap': 'round', 'stroke-dasharray': CIRC.toFixed(1), 'stroke-dashoffset': CIRC.toFixed(1), transform: 'rotate(-90 135 135)' });
    const num = h('span', { class: 'hold-num' }, '3');
    const unit = h('span', { class: 'hold-unit' }, '');
    const sub = h('span', { class: 'hold-sub' }, target ? `Ziel ${target} s · Ton bei Ziel` : 'So lange es sauber geht');
    const stopBtn = h('button', { class: 'btn btn-primary btn-block btn-xl', type: 'button' }, 'Gleich geht es los …');

    const finish = (value) => {
      clearInterval(timer);
      root.hidden = true;
      root.replaceChildren();
      root.classList.remove('reached');
      setAwake('hold', false);
      resolve(value);
    };
    const elapsed = () => Math.floor((performance.now() - startAt) / 1000);
    const stop = () => {
      if (phase !== 'run') return;
      phase = 'done';
      finish(elapsed());
    };
    stopBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      stop();
    });

    const panel = h(
      'div',
      { class: 'hold', onclick: stop },
      h('div', { class: 'hold-title' }, title),
      h(
        'div',
        { class: 'hold-ring' },
        svg('svg', { width: 270, height: 270, viewBox: '0 0 270 270', 'aria-hidden': 'true' },
          svg('circle', { cx: 135, cy: 135, r: R, class: 'ring-bg', 'stroke-width': 16 }),
          ring),
        h('div', { class: 'hold-center', role: 'timer', 'aria-live': 'off' }, h('span', { class: 'hold-big' }, num, unit), sub),
      ),
      h('p', { class: 'hold-hint muted' }, 'Antippen stoppt. Die Sekunden werden eingetragen.'),
    );
    const cancel = h('button', { class: 'btn btn-ghost hold-cancel', type: 'button', onclick: (e) => { e.stopPropagation(); finish(null); } }, 'Abbrechen');

    root.replaceChildren(panel, h('div', { class: 'hold-actions' }, stopBtn, cancel));
    root.hidden = false;
    setAwake('hold', true);
    sound.tick();
    stopBtn.focus();

    timer = setInterval(() => {
      if (phase !== 'count') return;
      count -= 1;
      if (count > 0) {
        num.textContent = String(count);
        sound.tick();
        return;
      }
      phase = 'run';
      startAt = performance.now();
      sound.go();
      num.textContent = '0';
      unit.textContent = ' s';
      stopBtn.textContent = 'Stopp – 0 s eintragen';
      clearInterval(timer);
      timer = setInterval(() => {
        const sec = (performance.now() - startAt) / 1000;
        const s = Math.floor(sec);
        num.textContent = String(s);
        stopBtn.textContent = `Stopp – ${s} s eintragen`;
        const share = target ? Math.min(1, sec / target) : (sec % 60) / 60;
        ring.setAttribute('stroke-dashoffset', (CIRC * (1 - share)).toFixed(1));
        if (target && !reached && sec >= target) {
          reached = true;
          root.classList.add('reached');
          sound.target();
        }
      }, 100);
    }, 1000);
  });
}
