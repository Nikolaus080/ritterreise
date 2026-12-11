// Pausen-Timer (Karte unten) und Halte-Timer (Vollbild mit Ring).

import { h, svg } from './dom.js';
import { sound, setAwake } from '../device.js';
import { fmtClock } from '../logic/misc.js';
import { BREATH_PHASES, BREATH_CYCLE, runeSteps } from '../logic/rituals.js';

// ---------------- Pausen-Timer ----------------
let rest = null; // { endAt, total, next, warned, ended, endedAt, startAt, breath, breathed, onBreath }
let restTick = null;
let bar = null;
const els = {};

function buildBar() {
  bar = document.getElementById('restbar');
  els.time = h('span', { class: 'rest-time' });
  els.of = h('span', { class: 'rest-of' });
  els.next = h('span', { class: 'rest-next' });
  els.fill = h('div', { class: 'bar-fill' });
  els.box = h('span', { class: 'breath-box', 'aria-hidden': 'true' });
  els.phase = h('span', { class: 'breath-phase' });
  els.breath = h('div', { class: 'breath', 'aria-live': 'polite' }, h('span', { class: 'breath-frame' }, els.box), els.phase);
  bar.replaceChildren(
    h('div', { class: 'rest-top' }, h('span', { class: 'rest-label' }, 'Pause'), els.time, els.of, els.next),
    h('div', { class: 'bar', 'aria-hidden': 'true' }, els.fill),
    els.breath,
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
  els.breath.hidden = !rest.breath || rest.ended;
  if (rest.breath && !rest.ended) drawBreath((Date.now() - rest.startAt) / 1000);
}

/** Geführte Atmung (Mönch-Ritual „Atem“): Quadrat wächst beim Einatmen, schrumpft beim Ausatmen. */
function drawBreath(sec) {
  let t = sec % BREATH_CYCLE;
  let i = 0;
  while (t >= BREATH_PHASES[i].s) { t -= BREATH_PHASES[i].s; i++; }
  const p = BREATH_PHASES[i];
  const f = t / p.s;
  const scale = i === 0 ? 0.4 + 0.6 * f : i === 1 ? 1 : i === 2 ? 1 - 0.6 * f : 0.4;
  els.box.style.transform = `scale(${scale.toFixed(3)})`;
  els.phase.textContent = `Atem · ${p.label} ${Math.ceil(p.s - t)}`;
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
  if (rest.breath && !rest.breathed && (Date.now() - rest.startAt) / 1000 >= BREATH_CYCLE) {
    rest.breathed = true;
    rest.onBreath?.();
  }
  if (rest.ended && Date.now() - rest.endedAt > 8000) stopRest();
  else drawRest();
}

/** opts.breath: geführte Atmung zeigen; opts.onBreath: einmal nach einem vollen Atemzyklus. */
export function startRest(seconds, next = '', opts = {}) {
  if (!bar) buildBar();
  rest = {
    endAt: Date.now() + seconds * 1000, total: seconds, next, warned: seconds <= 10, ended: false, endedAt: 0,
    startAt: Date.now(), breath: !!opts.breath, breathed: false, onBreath: opts.onBreath ?? null,
  };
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
export function holdTimer({ title = 'Halten', target = null, runes = false } = {}) {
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
    // Magier-Ritual „Halte-Zauber“: jede Sekunde (bei langen Zielen je Rune mehrere) leuchtet eine Rune auf.
    const rs = runes && target ? runeSteps(target) : null;
    const runeEls = rs ? Array.from({ length: rs.count }, () => h('span', { class: 'rune' })) : [];
    const runeRow = rs ? h('div', { class: 'runes', 'aria-hidden': 'true' }, runeEls) : null;
    const runeText = rs ? h('p', { class: 'rune-text' }, `Halte-Zauber · ${rs.step > 1 ? `jede Rune ${rs.step} s` : 'jede Sekunde eine Rune'}`) : null;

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
      runeRow,
      runeText,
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
        if (rs) {
          const lit = Math.min(rs.count, Math.floor(sec / rs.step));
          runeEls.forEach((el, k) => el.classList.toggle('on', k < lit));
          if (sec >= target) runeText.textContent = 'Der Zauber ist gewirkt.';
        }
        if (target && !reached && sec >= target) {
          reached = true;
          root.classList.add('reached');
          sound.target();
        }
      }, 100);
    }, 1000);
  });
}
