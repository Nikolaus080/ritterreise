// Kampfbühne in der App: Canvas mit Untertitel, „Überspringen“ und „Noch einmal“.
// Die Bühne (js/battle/) wird erst geladen, wenn ein Kampf zu sehen ist, und ruht außerhalb des Bildes.
import { h } from './dom.js';

let mods = null;
const load = () => (mods ??= Promise.all([import('../battle/stage.js'), import('../battle/player.js')]).then(([a, b]) => ({ ...a, ...b })).catch((e) => { mods = null; throw e; }));
const calm = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Element je Schlüssel behalten: Die Seiten werden bei jeder Änderung neu gebaut, der Kampf soll weiterlaufen. */
const kept = new Map(); // Platz → { key, view }
export function battlefield(place, key, make) {
  const old = kept.get(place);
  if (old?.key === key) return old.view.el;
  old?.view.close();
  const view = createView(make());
  kept.set(place, { key, view });
  return view.el;
}
export const currentBattle = (place) => kept.get(place)?.view ?? null;

/**
 * @param {object} o
 *   scene, hero, heroHp, foe { id, name, hp }: Ausgangslage
 *   script: Drehbuch aus replay.js, wird beim ersten Hinsehen abgespielt
 *   rest: Lage nach dem Abspielen (sonst bleibt das Schlussbild)
 *   again: () => Drehbuch für den Knopf, againLabel
 *   onSeen: () => void, sobald das Drehbuch durch ist oder übersprungen wurde
 */
function createView(o) {
  const canvas = h('canvas', { class: 'fight-canvas', role: 'img', 'aria-label': `Kampf gegen ${o.foe.name}` });
  const box = h('div', { class: 'fight-stage' }, canvas);
  const say = h('p', { class: 'fight-say small', 'aria-live': 'polite' }, o.script ? 'Der Kampf beginnt.' : '');
  const btn = h('button', { class: 'btn btn-small btn-ghost-line', type: 'button', hidden: true });
  const el = h('div', { class: 'fight' }, box, h('div', { class: 'fight-foot' }, say, btn));
  let stage = null;
  let lib = null;
  let playing = false;
  let closed = false;
  let visible = false;
  let waiting = o.script ?? null;

  const again = () => o.again?.() ?? o.script;
  const showButton = () => {
    btn.textContent = playing ? 'Überspringen' : waiting ? 'Kampf ansehen' : o.againLabel ?? 'Noch einmal';
    btn.hidden = !playing && !waiting && !o.again && !o.script;
  };
  const place = (x) => lib.setup(stage, { hero: x.hero ?? o.hero, heroHp: x.heroHp, foe: x.foe, scene: x.scene });
  const done = (script) => {
    playing = false;
    if (closed) return;
    if (o.rest) place(o.rest);
    if (script === o.script) o.onSeen?.();
    showButton();
  };
  const start = (script) => {
    waiting = null;
    if (!script || !stage) { showButton(); return; }
    playing = true;
    place(script);
    stage.start();
    stage.run(lib.play(stage, script.steps, (t) => { say.textContent = t; })).then(() => done(script));
    showButton();
  };
  btn.addEventListener('click', () => {
    if (playing) stage.finish();
    else start(waiting ?? again());
  });

  const wake = () => {
    if (!stage || closed) return;
    if (!visible) { stage.pause(); return; }
    // Bei „Bewegung reduzieren“ steht das Bild; abgespielt wird nur auf Knopfdruck.
    if (stage.still && !playing) { stage.draw(); return; }
    stage.start();
    if (waiting && !stage.still) start(waiting);
  };
  const look = new IntersectionObserver((list) => { visible = list.at(-1).isIntersecting; wake(); }, { threshold: 0.35 });
  const size = new ResizeObserver(() => { if (stage && box.clientWidth && stage.resize(box.clientWidth)) stage.draw(); });

  load().then((m) => {
    if (closed) return;
    lib = m;
    stage = new m.Stage(canvas, { scene: o.scene, still: calm() });
    stage.onGone = () => {}; // Uhr steht, bis die Seite wieder zu sehen ist
    place(waiting ?? o);
    stage.draw();
    showButton();
    look.observe(box);
    size.observe(box);
  }).catch(() => { say.textContent = 'Der Kampf lässt sich gerade nicht zeigen.'; });

  return {
    el,
    get playing() { return playing; },
    close() { closed = true; look.disconnect(); size.disconnect(); stage?.pause(); },
  };
}
