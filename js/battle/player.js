// Spielt ein Drehbuch (replay.js) auf der Bühne ab: links die eigene Figur, rechts das Monster.
import { isBoss } from './clips.js';
import { attack, enter, guard, heal, cheer } from './moves.js';

// Endbosse sind doppelt so groß: weiterer Bildausschnitt, der Held steht näher am Rand.
const WIDE = 202;
const spot = (stage, boss) => (boss ? [0.16, 0.7] : [0.24, 0.74]).map((k) => Math.round(stage.W * k));
const floor = (stage) => Math.round(stage.H * 0.88);
function frame(stage, foe) {
  stage.normal ??= stage.want;
  stage.frame(isBoss(foe.id) ? Math.max(WIDE, stage.normal) : stage.normal);
}

/** Held und Gegner aufstellen. */
export function setup(stage, { hero, heroHp = 1, foe, scene }) {
  stage.units = [];
  frame(stage, foe);
  stage.setScene(scene);
  stage.hero = stage.add({ id: hero, x: spot(stage, isBoss(foe.id))[0], y: floor(stage), dir: 1, hp: heroHp });
  stage.foe = addFoe(stage, foe);
}
function addFoe(stage, foe) {
  return stage.add({ id: foe.id, x: spot(stage, isBoss(foe.id))[1], y: floor(stage), dir: -1, hp: foe.hp ?? 1, name: foe.name });
}

/** Ablauf für stage.run(). say(text) meldet, was gerade geschieht. */
export function* play(stage, steps, say = () => {}) {
  yield 8;
  for (const s of steps) {
    say(s.text ?? '');
    if (s.type === 'attack') {
      const [a, b] = s.by === 'foe' ? [stage.foe, stage.hero] : [stage.hero, stage.foe];
      yield* attack(stage, a, b, s.hit);
      yield 5;
    } else if (s.type === 'win') yield* cheer(stage, stage.hero);
    else if (s.type === 'enter') {
      stage.remove(stage.foe);
      frame(stage, s.foe);
      const h = stage.hero;
      h.home = [spot(stage, isBoss(s.foe.id))[0], floor(stage)];
      [h.x, h.y] = h.home;
      if (s.foe.scene && s.foe.scene !== stage.scene) stage.setScene(s.foe.scene);
      stage.foe = addFoe(stage, s.foe);
      stage.foe.hidden = true;
      yield* enter(stage, stage.foe);
      yield 6;
    } else if (s.type === 'guard') yield* guard(stage, stage.hero, s.look, true);
    else if (s.type === 'heal') yield* heal(stage, stage.hero, s.amount, s.hp);
    else if (s.type === 'defeat') {
      const h = stage.hero;
      for (let i = 0; i < 90 && h.gone < 1; i++) yield 1; // erst ganz verschwinden lassen
      Object.assign(h, { gone: 0, hp: s.hp, shown: s.hp, bar: true, hidden: true });
      stage.play(h, 'idle');
      yield* enter(stage, h);
    }
  }
  yield 6;
}
