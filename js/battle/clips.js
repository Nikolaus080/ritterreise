// Bewegungen als Schlüsselbilder für die Rigs. Zeit in Ticks (15 je Sekunde). Winkel in Grad, im Uhrzeigersinn.
// Figuren schauen nach rechts, Monster nach links; gespiegelt wird erst auf der Bühne.
import { sample } from './pose.js';

export const TPS = 15;
const wave = (t, amp, speed = 0.4) => ({ wave: amp, phase: t * speed });
const merge = (a, b) => {
  const o = { ...a };
  for (const [k, v] of Object.entries(b)) o[k] = Array.isArray(v) ? v : { ...(a[k] ?? {}), ...v };
  return o;
};
const clip = (frames, extra) => ({ len: frames[frames.length - 1][0], at: (t) => (extra ? merge(sample(frames, t), extra(t)) : sample(frames, t)) });
const loop = (len, at) => ({ len, loop: true, at });

// ---------- Spielfigur ----------
const cape = (t, a = 1.5) => ({ umhang: wave(t, a, 0.25) });
const FIG = {
  idle: loop(30, (t) => {
    const down = t % 30 >= 15 ? 1 : 0;
    const late = (t + 26) % 30 >= 15 ? 1 : 0;
    return { rumpf: { y: down }, kopf: { y: late - down }, armR: { y: late - down }, armL: { y: late - down }, auge: { hide: t % 90 > 86 }, ...cape(t) };
  }),
  run: loop(8, (t) => {
    const a = (t / 8) * 2 * Math.PI;
    const s = Math.sin(a);
    const c = Math.cos(a);
    return { rumpf: { y: Math.abs(s) > 0.7 ? -1 : 0, r: 10 }, beinL: { r: -30 * s, y: c > 0.3 ? -2 : 0 }, beinR: { r: 30 * s, y: c < -0.3 ? -2 : 0 }, armR: { r: -25 - 15 * s }, waffe: { r: 15 }, armL: { r: 25 * s }, umhang: wave(t, 5, 0.9) };
  }),
  back: loop(8, (t) => {
    const s = Math.sin((t / 8) * 2 * Math.PI);
    return { rumpf: { y: Math.abs(s) > 0.7 ? -1 : 0, r: -5 }, beinL: { r: 20 * s }, beinR: { r: -20 * s }, umhang: wave(t, -3, 0.9) };
  }),
  // Schwerthieb: über den Kopf ausholen, durchziehen, nachschwingen
  slash: clip([
    [0, {}],
    [5, { rumpf: { r: -10, x: -1 }, armR: { r: -145 }, waffe: { r: -55 }, armL: { r: 10 }, kopf: { r: 5 } }],
    [8, { rumpf: { r: -10, x: -1, y: 1 }, armR: { r: -155 }, waffe: { r: -70 }, armL: { r: 15 } }],
    [9, { rumpf: { r: 10, x: 2 }, armR: { r: -100 }, waffe: { r: 35 }, beinR: { r: -15 }, armL: { r: -10 } }],
    [10, { rumpf: { r: 15, x: 3, y: 1 }, armR: { r: -50 }, waffe: { r: 110 }, beinR: { r: -20 }, beinL: { r: 10 }, armL: { r: -20 } }],
    [14, { rumpf: { r: 15, x: 3, y: 1 }, armR: { r: -35 }, waffe: { r: 130 }, beinR: { r: -20 }, beinL: { r: 10 }, armL: { r: -20 } }],
    [19, {}],
  ], (t) => ({ umhang: wave(t, t > 8 && t < 15 ? 5 : 2, 0.7) })),
  // Rückhand von unten nach oben (zweiter Hieb)
  slash2: clip([
    [0, { rumpf: { r: 15, x: 3, y: 1 }, armR: { r: -35 }, waffe: { r: 130 } }],
    [3, { rumpf: { r: 10, x: 2, y: 2 }, armR: { r: -15 }, waffe: { r: 150 } }],
    [4, { rumpf: { r: 0, x: 3 }, armR: { r: -80 }, waffe: { r: 70 } }],
    [5, { rumpf: { r: -10, x: 3, y: -1 }, armR: { r: -140 }, waffe: { r: -20 } }],
    [9, { rumpf: { r: -10, x: 3 }, armR: { r: -145 }, waffe: { r: -35 } }],
    [14, {}],
  ], (t) => cape(t, 4)),
  // Stich mit Dolch oder Lanze
  thrust: clip([
    [0, {}],
    [4, { rumpf: { r: -10, x: -3 }, armR: { r: 25 }, waffe: { r: 90, x: -3 }, armL: { r: -40 }, beinL: { r: 15 } }],
    [6, { rumpf: { r: -10, x: -4 }, armR: { r: 30 }, waffe: { r: 90, x: -4 }, armL: { r: -40 }, beinL: { r: 15 } }],
    [7, { rumpf: { r: 15, x: 5 }, armR: { r: -65 }, waffe: { r: 90, x: 5 }, armL: { r: 30 }, beinR: { r: -30 }, beinL: { r: 25 } }],
    [11, { rumpf: { r: 15, x: 4 }, armR: { r: -65 }, waffe: { r: 90, x: 3 }, armL: { r: 30 }, beinR: { r: -30 }, beinL: { r: 25 } }],
    [16, {}],
  ], (t) => cape(t, 4)),
  // Hammer oder Axt mit ganzem Körper
  smash: clip([
    [0, {}],
    [6, { root: { y: 0 }, rumpf: { r: -15, x: -2, y: 1 }, armR: { r: -150 }, waffe: { r: -70 }, armL: { r: -110 } }],
    [9, { root: { y: -8 }, rumpf: { r: -15, x: -1 }, armR: { r: -165 }, waffe: { r: -80 }, armL: { r: -120 }, beinL: { r: 25, y: -1 }, beinR: { r: -20, y: -2 } }],
    [11, { root: { y: -3 }, rumpf: { r: 15, x: 3 }, armR: { r: -90 }, waffe: { r: 60 }, armL: { r: -60 }, beinL: { r: 20 }, beinR: { r: -25 } }],
    [12, { rumpf: { r: 20, x: 4, y: 3 }, armR: { r: -45 }, waffe: { r: 125 }, armL: { r: -40 }, beinL: { r: 20 }, beinR: { r: -30 } }],
    [18, { rumpf: { r: 20, x: 4, y: 3 }, armR: { r: -45 }, waffe: { r: 125 }, armL: { r: -40 }, beinL: { r: 20 }, beinR: { r: -30 } }],
    [24, {}],
  ], (t) => cape(t, 4)),
  // Schildstoß
  bash: clip([
    [0, {}],
    [5, { rumpf: { r: -5, x: -3, y: 2 }, armL: { r: 15 }, neben: { x: -2 }, armR: { r: 30 }, waffe: { r: 20 }, beinL: { r: 15 } }],
    [7, { rumpf: { r: 15, x: 6, y: 1 }, armL: { r: -70 }, neben: { x: 10, y: -1 }, armR: { r: 30 }, waffe: { r: 30 }, beinR: { r: -30 }, beinL: { r: 25 } }],
    [12, { rumpf: { r: 10, x: 5, y: 1 }, armL: { r: -70 }, neben: { x: 9, y: -1 }, armR: { r: 30 }, waffe: { r: 30 }, beinR: { r: -30 }, beinL: { r: 25 } }],
    [18, {}],
  ], (t) => ({ top: t > 4 && t < 15 ? ['armL', 'neben'] : [], ...cape(t, 4) })),
  // Schild vor den Körper
  block: clip([
    [0, {}],
    [3, { rumpf: { y: 2, r: -5 }, armL: { r: -60 }, neben: { x: 7, y: 0 }, armR: { r: 15 }, waffe: { r: 15 }, beinL: { r: 10 }, beinR: { r: -10 }, kopf: { y: 1 } }],
    [16, { rumpf: { y: 2, r: -5 }, armL: { r: -60 }, neben: { x: 7, y: 0 }, armR: { r: 15 }, waffe: { r: 15 }, beinL: { r: 10 }, beinR: { r: -10 }, kopf: { y: 1 } }],
    [21, {}],
  ], (t) => ({ top: t > 1 && t < 19 ? ['armL', 'neben'] : [], ...cape(t) })),
  // Bogen: heben, spannen, loslassen
  shoot: clip([
    [0, {}],
    [4, { rumpf: { r: -5 }, armR: { r: -55 }, waffe: { x: 2 }, armL: { r: -70, x: 4 }, neben: { r: -90 }, beinL: { r: 10 }, beinR: { r: -10 } }],
    [6, { rumpf: { r: -5 }, armR: { r: -60 }, waffe: { x: 3 }, armL: { r: -75, x: 5 }, neben: { r: -90 }, beinL: { r: 10 }, beinR: { r: -10 } }],
    [12, { rumpf: { r: -10, x: -1 }, armR: { r: -60 }, waffe: { x: 3 }, armL: { r: -80, x: -1 }, neben: { r: -90 }, kopf: { r: 5 }, beinL: { r: 10 }, beinR: { r: -10 } }],
    [13, { rumpf: { r: -5, x: -2 }, armR: { r: -55 }, waffe: { x: 4, r: 5 }, armL: { r: 35 }, beinL: { r: 10 }, beinR: { r: -10 } }],
    [18, { rumpf: { r: 0, x: -1 }, armR: { r: -50 }, waffe: { x: 3 }, armL: { r: 25 }, beinL: { r: 10 }, beinR: { r: -10 } }],
    [23, {}],
  ], (t) => ({ top: t > 2 && t < 13 ? ['neben', 'armL'] : [], neben: { hide: t >= 13 && t < 21 }, ...cape(t, t > 12 ? 3 : 1.5) })),
  // Zauber: Stab heben, Kraft sammeln, nach vorn stoßen
  cast: clip([
    [0, {}],
    [5, { rumpf: { y: -1, r: -5 }, armR: { r: -120 }, waffe: { r: -10, y: 2 }, armL: { r: 40 }, kopf: { r: -5 } }],
    [15, { rumpf: { y: -1, r: -10 }, armR: { r: -130 }, waffe: { r: -15, y: 2 }, armL: { r: 60 }, kopf: { r: -5 } }],
    [17, { rumpf: { r: 10, x: 3 }, armR: { r: -75 }, waffe: { r: 50, y: -2 }, armL: { r: -20 }, beinR: { r: -20 }, beinL: { r: 10 } }],
    [22, { rumpf: { r: 10, x: 3 }, armR: { r: -75 }, waffe: { r: 45, y: -2 }, armL: { r: -20 }, beinR: { r: -20 }, beinL: { r: 10 } }],
    [28, {}],
  ], (t) => ({ umhang: wave(t, t > 4 && t < 18 ? 6 : 2, 0.8) })),
  // Faustschlag: rechts, links, Aufwärtshaken
  punch: clip([
    [0, {}],
    [3, { rumpf: { r: -5, x: -2, y: 1 }, armR: { r: 35 }, armL: { r: -70 } }],
    [4, { rumpf: { r: 10, x: 4 }, armR: { r: -75, x: 4 }, armL: { r: 20 }, beinR: { r: -25 }, beinL: { r: 20 } }],
    [6, { rumpf: { r: 10, x: 4 }, armR: { r: -75, x: 3 }, armL: { r: 20 }, beinR: { r: -25 }, beinL: { r: 20 } }],
    [8, { rumpf: { r: 15, x: 5 }, armR: { r: 10 }, armL: { r: -85, x: 9 }, beinR: { r: -25 }, beinL: { r: 20 } }],
    [10, { rumpf: { r: 15, x: 5, y: 3 }, armR: { r: 40 }, armL: { r: 10 }, beinR: { r: -25 }, beinL: { r: 20 } }],
    [12, { root: { y: -5 }, rumpf: { r: -10, x: 6, y: -1 }, armR: { r: -150, x: 2 }, armL: { r: 20 }, beinR: { r: -10 }, beinL: { r: 25 } }],
    [16, { root: { y: -2 }, rumpf: { r: -10, x: 5 }, armR: { r: -145, x: 2 }, armL: { r: 20 }, beinR: { r: -10 }, beinL: { r: 20 } }],
    [21, {}],
  ], (t) => ({ top: t > 6 && t < 10 ? ['armL'] : [], ...cape(t, 3) })),
  // Meditation, Heilung
  heal: clip([
    [0, {}],
    [6, { rumpf: { y: 3 }, kopf: { r: 10, y: 1 }, armR: { r: -50 }, armL: { r: -40 }, beinL: { sy: 0.75 }, beinR: { sy: 0.75 } }],
    [18, { rumpf: { y: 1 }, kopf: { r: -10 }, armR: { r: -130 }, armL: { r: 120 }, beinL: { sy: 1 }, beinR: { sy: 1 } }],
    [26, { rumpf: { y: 0 }, kopf: { r: -10 }, armR: { r: -130 }, armL: { r: 120 } }],
    [31, {}],
  ], (t) => cape(t, 3)),
  hurt: clip([
    [0, { rumpf: { r: -20, x: -2 }, kopf: { r: -15 }, armR: { r: -30 }, waffe: { r: -10 }, armL: { r: 30 }, beinR: { r: -15 } }],
    [4, { rumpf: { r: -15, x: -2 }, kopf: { r: -10 }, armR: { r: -20 }, armL: { r: 20 }, beinR: { r: -10 } }],
    [9, {}],
  ], (t) => cape(t, -3)),
  dodge: clip([
    [0, {}],
    [3, { root: { y: -5 }, rumpf: { r: -20, x: -3 }, beinR: { r: -30 }, beinL: { r: 10 } }],
    [8, { root: { y: -2 }, rumpf: { r: -15, x: -2 }, beinR: { r: -20 } }],
    [12, {}],
  ], (t) => cape(t, -4)),
  win: clip([
    [0, {}],
    [4, { rumpf: { y: 1 }, armR: { r: -60 }, waffe: { r: -10 } }],
    [7, { root: { y: -4 }, rumpf: { r: -5 }, armR: { r: -165 }, waffe: { r: 0 }, armL: { r: 20 }, beinL: { r: 15 }, beinR: { r: -15 } }],
    [10, { rumpf: { r: -5 }, armR: { r: -165 }, waffe: { r: 0 }, armL: { r: 20 } }],
    [40, { rumpf: { r: -5 }, armR: { r: -160 }, waffe: { r: -5 }, armL: { r: 20 } }],
    [48, {}],
  ], (t) => cape(t, 3)),
  ko: clip([
    [0, { rumpf: { r: -20 }, kopf: { r: -15 } }],
    [4, { rumpf: { r: 10, y: 3 }, kopf: { r: 20 }, beinL: { sy: 0.7 }, beinR: { sy: 0.7 }, armR: { r: 20 }, waffe: { r: 60 } }],
    [9, { root: { r: -20 }, rumpf: { r: 5, y: 4 }, kopf: { r: 15 }, beinL: { sy: 0.7 }, beinR: { sy: 0.7 }, waffe: { r: 70 } }],
    [14, { root: { r: -85, y: -4, x: -4 }, kopf: { r: -5 }, armR: { r: -30 }, waffe: { r: 20 } }],
    [16, { root: { r: -85, y: -10, x: -4 }, armR: { r: -30 }, waffe: { r: 10 } }],
    [18, { root: { r: -90, y: -7, x: -4 }, armR: { r: -20 }, waffe: { r: 0 } }],
  ]),
};

// ---------- Monster: gemeinsame Bausteine ----------
const breathe = (t, len = 34) => ({ d: t % len >= len / 2 ? 1 : 0, l: (t + len - 5) % len >= len / 2 ? 1 : 0 });
const blink = (t) => ({ auge: { hide: t % 97 > 93 } });
const twoLegs = (len, s0, lean) => loop(len, (t) => {
  const s = Math.sin((t / len) * 2 * Math.PI);
  const c = Math.cos((t / len) * 2 * Math.PI);
  return { rumpf: { y: Math.abs(s) > 0.7 ? -1 : 0, r: lean }, beinL: { r: s0 * s, y: c > 0.3 ? -2 : 0 }, beinR: { r: -s0 * s, y: c < -0.3 ? -2 : 0 }, armL: { r: -8 * s }, armR: { r: 5 * s } };
});
const humanIdle = loop(34, (t) => {
  const { d, l } = breathe(t);
  return { rumpf: { y: d }, kopf: { y: l - d }, armL: { y: l - d }, armR: { y: l - d }, trophaee: { r: 5 * Math.round(Math.sin(t / 5.4) * 2) }, ...blink(t) };
});
const humanHurt = clip([
  [0, { rumpf: { r: 15, x: 2 }, kopf: { r: 15 }, armL: { r: 25 }, armR: { r: -15 }, beinL: { r: 10 } }],
  [4, { rumpf: { r: 10, x: 2 }, kopf: { r: 10 }, armL: { r: 15 }, armR: { r: -10 } }],
  [9, {}],
]);
const fallBack = clip([
  [0, { rumpf: { r: 15 }, kopf: { r: 20 } }],
  [5, { rumpf: { r: -5, y: 2 }, kopf: { r: -20 }, armL: { r: 10 }, armR: { r: -10 }, beinL: { sy: 0.8 }, beinR: { sy: 0.8 } }],
  [9, { root: { r: 15 }, rumpf: { r: 0, y: 2 }, kopf: { r: -10 }, armL: { r: 40 } }],
  [14, { root: { r: 80, y: -6, x: 4 }, armL: { r: 40 }, armR: { r: 20 } }],
  [16, { root: { r: 80, y: -10, x: 4 }, armL: { r: 30 } }],
  [18, { root: { r: 90, y: -7, x: 4 }, armL: { r: 20 } }],
]);
const human = (attack, more = {}) => ({ idle: humanIdle, run: twoLegs(10, 25, -5), hurt: humanHurt, ko: fallBack, attack, ...more });

// Hieb mit der hinteren Hand (Waffe hinter der Schulter), über den Kopf nach links
const chop = (lead, reach, hang = false) => {
  // reach: so weit dreht sich die Schulter nach vorn. hang: Arm hängt in Ruhe nach unten (Troll mit Keule), sonst ist er schon oben (Orks)
  const up = hang ? -165 : 25;
  const hit = hang ? -270 : -100;
  const wUp = hang ? -165 : 40;
  const wHit = hang ? -280 : -115;
  return { hit: 11, melee: true, ...clip([
    [0, {}],
    [5, { rumpf: { r: 10, x: 1 }, armR: { r: up }, waffe: { r: wUp }, armL: { r: -15 }, kopf: { r: 5 } }],
    [8, { rumpf: { r: 10, x: 2, y: 1 }, armR: { r: up }, waffe: { r: wUp }, armL: { r: -20 } }],
    [10, { rumpf: { r: -10, x: -3 }, armR: { r: (up + hit) / 2, x: -reach / 2 }, waffe: { r: (wUp + wHit) / 2 }, beinL: { r: 25 }, armL: { r: 15 } }],
    [11, { rumpf: { r: -15, x: -lead, y: 2 }, armR: { r: hit, x: -reach }, waffe: { r: wHit }, beinL: { r: 25 }, beinR: { r: -10 }, armL: { r: 25 } }],
    [16, { rumpf: { r: -15, x: -lead, y: 2 }, armR: { r: hit, x: -reach }, waffe: { r: wHit }, beinL: { r: 25 }, beinR: { r: -10 }, armL: { r: 25 } }],
    [22, {}],
  ], (t) => (t >= 9 && t < 19 ? { top: ['waffe', 'armR'] } : {})) };
};
// Hieb mit der vorderen Hand (Mumie, Skelett)
const swing = { hit: 10, melee: true, ...clip([
  [0, {}],
  [5, { rumpf: { r: 10, x: 1 }, armL: { r: 145 }, waffe: { r: 55 }, kopf: { r: 5 } }],
  [8, { rumpf: { r: 10, x: 2, y: 1 }, armL: { r: 155 }, waffe: { r: 70 } }],
  [9, { rumpf: { r: -10, x: -2 }, armL: { r: 100 }, waffe: { r: -35 }, beinL: { r: 15 } }],
  [10, { rumpf: { r: -15, x: -4, y: 1 }, armL: { r: 50 }, waffe: { r: -110 }, beinL: { r: 20 } }],
  [15, { rumpf: { r: -15, x: -4, y: 1 }, armL: { r: 40 }, waffe: { r: -125 }, beinL: { r: 20 } }],
  [21, {}],
]) };
// Beide Fäuste heben und auf den Boden schlagen
const slam = { hit: 12, quake: true, ...clip([
  [0, {}],
  [6, { rumpf: { y: 1, r: 5 }, armL: { r: 130, y: -2 }, armR: { r: -130, y: -2 }, kopf: { r: 10 } }],
  [9, { root: { y: -3 }, rumpf: { y: -2, r: 5 }, armL: { r: 160, y: -3 }, armR: { r: -160, y: -3 }, kopf: { r: 10, y: -1 } }],
  [11, { root: { y: -2 }, rumpf: { r: -5 }, armL: { r: 80 }, armR: { r: -80 } }],
  [12, { rumpf: { y: 4, r: -10, x: -3 }, armL: { r: 10, y: 1 }, armR: { r: 15 }, kopf: { y: 2, r: -5 }, beinL: { sy: 0.7 }, beinR: { sy: 0.7 } }],
  [18, { rumpf: { y: 4, r: -10, x: -3 }, armL: { r: 10, y: 1 }, armR: { r: 15 }, kopf: { y: 2, r: -5 }, beinL: { sy: 0.7 }, beinR: { sy: 0.7 } }],
  [25, {}],
], (t) => (t > 3 && t < 12 ? { top: ['armR', 'armL'] } : {})) };
// Stab heben und nach vorn stoßen
const staff = (kind, len = 1) => ({ hit: 16, cast: kind, ...clip([
  [0, {}],
  [6, { rumpf: { r: 5, x: 1 }, armL: { r: 30, y: -4 }, waffe: { r: 15 }, kopf: { r: 5, y: -1 } }],
  [14, { rumpf: { r: 10, x: 2 }, armL: { r: 40, y: -5 }, waffe: { r: 20 }, kopf: { r: 10, y: -1 } }],
  [16, { rumpf: { r: -10, x: -3 }, armL: { r: 0, x: -3 * len }, waffe: { r: -30 }, kopf: { r: -5 } }],
  [22, { rumpf: { r: -10, x: -3 }, armL: { r: 0, x: -3 * len }, waffe: { r: -25 }, kopf: { r: -5 } }],
  [28, {}],
]) });

// ---------- Vierbeiner ----------
const wolf = {
  idle: loop(28, (t) => {
    const { d, l } = breathe(t, 28);
    return { rumpf: { y: d }, kopf: { y: l - d }, kiefer: { r: t % 84 > 60 ? -10 : 0 }, schwanz: { r: 10 * Math.round(Math.sin(t / 4.5) * 1.6) }, ...blink(t) };
  }),
  run: loop(8, (t) => {
    const s = Math.sin((t / 8) * 2 * Math.PI);
    const stretch = 40 * s;
    return { root: { y: s > 0 ? -3 : 0 }, rumpf: { r: -5 * s }, bein1: { r: stretch, y: -1 }, bein2: { r: stretch * 0.8 }, bein3: { r: -stretch, y: -1 }, bein4: { r: -stretch * 0.8 }, schwanz: { r: 30 }, kopf: { r: 5 * s }, kiefer: { r: -10 } };
  }),
  hurt: clip([
    [0, { rumpf: { r: 10, x: 2 }, kopf: { r: 30 }, kiefer: { r: -20 }, schwanz: { r: 40 }, bein2: { r: 25 } }],
    [4, { rumpf: { r: 5, x: 2 }, kopf: { r: 15 }, kiefer: { r: -15 }, schwanz: { r: 30 } }],
    [9, {}],
  ]),
  ko: clip([
    [0, { rumpf: { r: 10 }, kopf: { r: 30 }, kiefer: { r: -20 } }],
    [5, { rumpf: { y: 3, r: -10 }, kopf: { r: -10 }, bein1: { sy: 0.6, r: 30 }, bein2: { sy: 0.6, r: 40 }, bein3: { sy: 0.9 }, bein4: { sy: 0.9 } }],
    [10, { rumpf: { y: 8 }, kopf: { y: 3, r: -25 }, bein1: { sy: 0.25, r: 0 }, bein2: { sy: 0.25 }, bein3: { sy: 0.25 }, bein4: { sy: 0.25 }, schwanz: { r: 70 } }],
    [13, { rumpf: { y: 8 }, kopf: { y: 3, r: -35 }, bein1: { sy: 0.25 }, bein2: { sy: 0.25 }, bein3: { sy: 0.25 }, bein4: { sy: 0.25 }, schwanz: { r: 80 }, auge: { hide: true } }],
  ]),
  // ducken, springen, zubeißen
  attack: { hit: 10, melee: true, bite: true, ...clip([
    [0, {}],
    [5, { rumpf: { y: 4, x: 3, r: 5 }, kopf: { y: 1, r: 10 }, kiefer: { r: -10 }, bein1: { sy: 0.6 }, bein2: { sy: 0.6 }, bein3: { sy: 0.65 }, bein4: { sy: 0.65 }, schwanz: { r: 40 } }],
    [8, { root: { y: -9, x: -2 }, rumpf: { r: 15 }, kopf: { r: 15 }, kiefer: { r: -40 }, bein1: { r: 60 }, bein2: { r: 70 }, bein3: { r: -40 }, bein4: { r: -30 }, schwanz: { r: 30 } }],
    [10, { root: { y: -6, x: -8 }, rumpf: { r: -5 }, kopf: { r: -15, x: -3 }, kiefer: { r: 0 }, bein1: { r: 50 }, bein2: { r: 40 }, bein3: { r: -40 }, bein4: { r: -30 }, schwanz: { r: 20 } }],
    [12, { root: { y: -4, x: -7 }, rumpf: { r: -5 }, kopf: { r: 10, x: -3 }, kiefer: { r: -5 }, bein1: { r: 40 }, bein2: { r: 30 }, bein3: { r: -30 }, bein4: { r: -20 } }],
    [15, { root: { x: -4 }, rumpf: { y: 2 }, kopf: { r: -10 }, bein1: { sy: 0.8 }, bein2: { sy: 0.8 } }],
    [20, {}],
  ]) },
};

const cerberus = {
  idle: loop(36, (t) => {
    const { d } = breathe(t, 36);
    const n = (o) => ((t + o) % 36 >= 18 ? 1 : 0) - d;
    return { rumpf: { y: d }, kopf: { y: n(30) }, kopfL: { y: n(24), x: t % 72 > 60 ? -1 : 0 }, kopfR: { y: n(12) }, schwanz: { r: 5 * Math.round(Math.sin(t / 5.7) * 3) }, ...blink(t) };
  }),
  run: twoLegs(8, 20, 0),
  hurt: clip([[0, { rumpf: { r: 10, x: 2 }, kopf: { r: 20 }, kopfL: { r: 25 }, kopfR: { r: 15 } }], [4, { rumpf: { r: 5 }, kopf: { r: 10 }, kopfL: { r: 15 } }], [9, {}]]),
  ko: clip([
    [0, { kopf: { r: 20 }, kopfL: { r: 25 }, kopfR: { r: 15 } }],
    [6, { rumpf: { y: 4 }, kopf: { y: 2, r: -10 }, kopfL: { y: 3, r: -20 }, kopfR: { y: 3, r: 20 }, beinL: { sy: 0.6 }, beinR: { sy: 0.6 }, beineH: { sy: 0.7 } }],
    [12, { rumpf: { y: 8 }, kopf: { y: 5, r: -10 }, kopfL: { y: 6, r: -30 }, kopfR: { y: 6, r: 30 }, beinL: { sy: 0.2 }, beinR: { sy: 0.2 }, beineH: { sy: 0.4 }, auge: { hide: true } }],
  ]),
  attack: { hit: 9, melee: true, bite: true, bites: [9, 13, 17], ...clip([
    [0, {}],
    [5, { rumpf: { y: 3, x: 3 }, kopfL: { x: 3, r: 10 }, kopf: { y: 2 }, kopfR: { x: 1 }, beinL: { sy: 0.7 }, beinR: { sy: 0.7 } }],
    [9, { root: { y: -4, x: -6 }, rumpf: { r: -5 }, kopfL: { x: -8, r: -10 }, kopf: { y: -2, r: 10 }, beinL: { r: 25 } }],
    [11, { root: { x: -6 }, rumpf: { r: -5 }, kopfL: { x: 1, r: 10 }, kopf: { y: 0, x: 2 }, beinL: { r: 20 } }],
    [13, { root: { x: -7 }, rumpf: { r: -10 }, kopfL: { x: 2, y: 3 }, kopf: { x: -12, y: 4, r: -25 }, beinL: { r: 25 } }],
    [15, { root: { x: -6 }, rumpf: { r: -5 }, kopfL: { x: 1, r: 15 }, kopf: { x: 0, y: 0 }, beinL: { r: 20 } }],
    [17, { root: { x: -8 }, rumpf: { r: -5 }, kopfL: { x: -9, r: -10, y: 2 }, kopf: { y: -1, r: 10 }, beinL: { r: 25 } }],
    [20, { root: { x: -5 }, kopfL: { x: -5 } }],
    [26, {}],
  ], (t) => (t > 11 && t < 15 ? { top: ['kopf', 'auge'] } : {})) },
};

const drake = {
  idle: loop(32, (t) => {
    const a = (t / 32) * 2 * Math.PI;
    const { d } = breathe(t, 32);
    return { rumpf: { y: d }, fluegel: { sy: 1 - 0.08 * (1 + Math.sin(a)), r: 5 * Math.round(Math.sin(a)) }, fluegelF: { r: -5 * Math.round(Math.sin(a)) }, hals: { r: 5 * Math.round(Math.sin(a + 1)) }, schwanz: { r: 5 * Math.round(Math.sin(a * 1 + 2)) }, rauch: { y: -((t >> 2) % 4), hide: t % 32 > 20 }, ...blink(t) };
  }),
  run: loop(12, (t) => {
    const a = (t / 12) * 2 * Math.PI;
    return { root: { y: -8 - 3 * Math.sin(a) }, fluegel: { sy: 0.6 + 0.5 * Math.cos(a), r: 10 * Math.sin(a) }, fluegelF: { sy: 0.6 + 0.5 * Math.cos(a) }, bein2: { r: 20 }, bein4: { r: -20 }, rauch: { hide: true } };
  }),
  hurt: clip([[0, { rumpf: { r: 5, x: 2 }, hals: { r: 20 }, kopf: { r: 15 }, kiefer: { r: -20 }, fluegel: { sy: 0.8, r: 10 }, rauch: { hide: true } }], [5, { hals: { r: 10 }, kopf: { r: 10 }, rauch: { hide: true } }], [10, {}]]),
  ko: clip([
    [0, { hals: { r: 25 }, kopf: { r: 20 }, kiefer: { r: -30 }, fluegel: { r: 10 }, rauch: { hide: true } }],
    [8, { rumpf: { y: 4 }, hals: { r: 30 }, kopf: { r: 10 }, kiefer: { r: -30 }, fluegel: { r: 25, sy: 0.8 }, bein2: { sy: 0.6 }, bein4: { sy: 0.7 }, rauch: { hide: true } }],
    [14, { rumpf: { y: 9 }, hals: { r: -15 }, kopf: { r: -5 }, fluegel: { r: 50, sy: 0.6 }, fluegelF: { r: 30, sy: 0.6 }, bein2: { sy: 0.2 }, bein4: { sy: 0.3 }, rauch: { hide: true }, auge: { hide: true } }],
    [16, { rumpf: { y: 9 }, hals: { r: -20 }, kopf: { r: -5 }, fluegel: { r: 60, sy: 0.5 }, fluegelF: { r: 40, sy: 0.5 }, bein2: { sy: 0.2 }, bein4: { sy: 0.3 }, rauch: { hide: true }, auge: { hide: true } }],
  ]),
  attack: { hit: 15, breath: true, ...clip([
    [0, {}],
    [7, { rumpf: { r: 5, x: 3 }, hals: { r: 30 }, kopf: { r: -15 }, fluegel: { sy: 1.1, r: -10 }, rauch: { hide: true } }],
    [12, { rumpf: { r: 5, x: 4 }, hals: { r: 40 }, kopf: { r: -20 }, kiefer: { r: -5 }, fluegel: { sy: 1.1, r: -15 }, rauch: { hide: true } }],
    [15, { rumpf: { r: -5, x: -4 }, hals: { r: -5 }, kopf: { r: 0 }, kiefer: { r: -30 }, fluegel: { sy: 0.8, r: 10 }, bein2: { r: 15 }, rauch: { hide: true } }],
    [31, { rumpf: { r: -5, x: -4 }, hals: { r: 5 }, kopf: { r: -5 }, kiefer: { r: -30 }, fluegel: { sy: 0.85, r: 5 }, bein2: { r: 15 }, rauch: { hide: true } }],
    [38, {}],
  ]) },
};

// ---------- Einzelstücke ----------
const slime = {
  idle: loop(30, (t) => {
    const s = Math.sin((t / 30) * 2 * Math.PI);
    return { root: { sx: 1 + 0.05 * s, sy: 1 - 0.05 * s }, schilf: { r: 5 * Math.round(s) }, ...blink(t) };
  }),
  run: loop(12, (t) => {
    const s = Math.sin((t / 12) * 2 * Math.PI);
    return { root: { sx: 1 - 0.12 * s, sy: 1 + 0.15 * s, y: s > 0 ? -6 * s : 0 } };
  }),
  hurt: clip([[0, { root: { sx: 0.8, sy: 1.15, x: 2 }, schilf: { r: 20 }, auge: { sy: 0.5 } }], [3, { root: { sx: 1.15, sy: 0.85 } }], [6, { root: { sx: 0.95, sy: 1.05 } }], [9, {}]]),
  ko: clip([[0, { root: { sx: 0.85, sy: 1.1 } }], [6, { root: { sx: 1.2, sy: 0.6 }, schilf: { r: 40 } }], [12, { root: { sx: 1.45, sy: 0.2 }, schilf: { r: 80 }, auge: { hide: true } }]]),
  attack: { hit: 12, melee: true, splash: true, ...clip([
    [0, {}],
    [5, { root: { sx: 1.25, sy: 0.7 } }],
    [8, { root: { sx: 0.8, sy: 1.25, y: -18, x: -4 } }],
    [11, { root: { sx: 0.9, sy: 1.1, y: -8, x: -10 } }],
    [12, { root: { sx: 1.35, sy: 0.6, x: -10 } }],
    [15, { root: { sx: 0.9, sy: 1.1, x: -8 } }],
    [18, { root: { sx: 1.05, sy: 0.95, x: -5 } }],
    [23, {}],
  ]) },
};

// Lavageist: hüpft unruhig von einer Seite auf die andere, der Flammenschopf hinkt hinterher
const flicker = (t) => ({ sx: 1 + 0.06 * Math.sin(t * 1.3), sy: 1 + 0.14 * Math.sin(t * 0.9) + 0.07 * Math.sin(t * 2.3) });
const lava = {
  idle: loop(48, (t) => {
    const k = t % 24;
    const side = t % 48 < 24 ? 1 : -1; // erst nach links, dann zurück
    const from = 7 * side;
    if (k < 10) { const s = Math.sin((k / 10) * 2 * Math.PI); return { root: { x: from, sx: 1 + 0.04 * s, sy: 1 - 0.04 * s }, flamme: flicker(t), ...blink(t) }; }
    if (k < 13) return { root: { x: from, sx: 1.14, sy: 0.82 }, flamme: { ...flicker(t), r: 5 * side }, armL: { r: 20 }, armR: { r: -20 } };
    if (k < 21) {
      const u = (k - 13) / 8;
      return { root: { x: from - 14 * side * u, y: -Math.round(44 * u * (1 - u)), sx: 0.92, sy: 1.12 }, flamme: { ...flicker(t), r: -20 * side, sy: 1.25 }, armL: { r: 60 }, armR: { r: -60 } };
    }
    return { root: { x: -from, sx: k < 22 ? 1.2 : 1.08, sy: k < 22 ? 0.78 : 0.92 }, flamme: { ...flicker(t), sy: 0.7 }, armL: { r: 10 }, armR: { r: -10 } };
  }),
  run: loop(12, (t) => {
    const u = (t % 12) / 12;
    if (u < 0.17) return { root: { sx: 1.18, sy: 0.8 }, flamme: { sy: 0.8 } };
    return { root: { y: -Math.round(56 * (u - 0.17) * (1 - u) / 0.7), sx: 0.92, sy: 1.1 }, flamme: { r: -25, sy: 1.2 }, armL: { r: 50 }, armR: { r: -50 } };
  }),
  hurt: clip([[0, { root: { sx: 0.82, sy: 1.12, x: 3 }, flamme: { r: 30, sy: 0.6 }, armL: { r: 50 }, armR: { r: -30 } }], [4, { root: { sx: 1.12, sy: 0.88 }, flamme: { sy: 0.7 } }], [9, {}]]),
  // Glut erlischt, der Körper zerläuft
  ko: clip([
    [0, { root: { sx: 0.88, sy: 1.08 }, flamme: { sy: 0.6, r: 20 } }],
    [6, { root: { sx: 1.15, sy: 0.66 }, flamme: { sy: 0.35 }, armL: { r: 30 }, armR: { r: -30 } }],
    [13, { root: { sx: 1.35, sy: 0.26 }, flamme: { sy: 0.1 }, auge: { hide: true } }],
  ]),
  // hoch in die Luft, dann mit beiden Fäusten auf das Ziel
  attack: { hit: 13, melee: true, splash: ['#FFE98A', '#FFB53A', '#F2762A', '#8E2416'], ...clip([
    [0, {}],
    [4, { root: { sx: 1.25, sy: 0.7 }, armL: { r: 10 }, flamme: { sy: 0.7 } }],
    [7, { root: { sx: 0.86, sy: 1.16, y: -16, x: -3 }, armL: { r: 130 }, armR: { r: -130 }, flamme: { sy: 1.2, r: -15 } }],
    [10, { root: { sx: 0.9, sy: 1.12, y: -20, x: -7 }, armL: { r: 150 }, armR: { r: -150 }, flamme: { sy: 1.3, r: -10 } }],
    [13, { root: { sx: 1.25, sy: 0.74, x: -11 }, armL: { r: 20, x: -3 }, armR: { r: 10 }, flamme: { sy: 0.7 } }],
    [16, { root: { sx: 1.1, sy: 0.92, x: -9 }, armL: { r: 15 } }],
    [23, {}],
  ]) },
};

// Jungdrache: tapsig, flattert beim Laufen, springt das Ziel an und beißt
const whelp = {
  ...drake,
  idle: loop(60, (t) => {
    const s = Math.sin((t / 30) * 2 * Math.PI);
    const { d } = breathe(t, 30);
    const flap = t > 44 ? Math.sin(((t - 44) / 5) * 2 * Math.PI) : 0; // ab und zu ein kurzes Flattern
    return {
      rumpf: { y: d }, fluegel: { r: 14 * flap + 3 * s, sy: 1 - 0.14 * Math.abs(flap) }, fluegelF: { r: -10 * flap }, hals: { r: 5 * Math.round(s) }, kopf: { r: t > 20 && t < 34 ? -10 : 0 },
      schwanz: { r: 10 * Math.round(Math.sin(t / 60 * 6 * Math.PI) * 1.4) }, rauch: { y: -((t >> 2) % 4), hide: t % 30 > 16 }, ...blink(t),
    };
  }),
  attack: { hit: 12, melee: true, bite: true, ...clip([
    [0, {}],
    [5, { rumpf: { y: 3, x: 3 }, hals: { r: 25 }, kopf: { r: -10 }, bein2: { sy: 0.7 }, bein4: { sy: 0.7 }, fluegel: { r: -20 }, schwanz: { r: 20 } }],
    [8, { root: { y: -13, x: -2 }, rumpf: { r: 10 }, hals: { r: 20 }, kopf: { r: -5 }, kiefer: { r: -35 }, bein2: { r: 50 }, bein4: { r: -30 }, fluegel: { r: 35, sy: 0.8 }, fluegelF: { r: 25 } }],
    [10, { root: { y: -14, x: -6 }, rumpf: { r: 5 }, hals: { r: 5 }, kiefer: { r: -40 }, bein2: { r: 60 }, bein4: { r: -30 }, fluegel: { r: -25 }, fluegelF: { r: -20 } }],
    [12, { root: { y: -8, x: -9 }, rumpf: { r: -10 }, hals: { r: -20 }, kopf: { r: -5, x: -2 }, kiefer: { r: 0 }, bein2: { r: 40 }, bein4: { r: -30 }, fluegel: { r: 25, sy: 0.85 } }],
    [15, { root: { y: -3, x: -7 }, rumpf: { r: -5 }, hals: { r: 10 }, bein2: { r: 20 }, fluegel: { r: -15 } }],
    [18, { root: { x: -4 }, rumpf: { y: 2 }, bein2: { sy: 0.8 }, bein4: { sy: 0.8 } }],
    [24, {}],
  ], () => ({ rauch: { hide: true } })) },
};

const scorpion = {
  idle: loop(32, (t) => {
    const s = Math.sin((t / 32) * 2 * Math.PI);
    return { rumpf: { y: t % 32 > 16 ? 1 : 0 }, schwanz: { r: 5 * Math.round(s) }, schwanz2: { r: -5 * Math.round(s * 1.4) }, schereV: { r: t % 48 > 40 ? 15 : 0 }, schereH: { r: t % 60 > 52 ? -10 : 0 } };
  }),
  run: loop(6, (t) => ({ rumpf: { y: t % 6 > 2 ? -1 : 0 }, beine: { x: t % 6 > 2 ? -1 : 1 }, schereV: { r: 10 } })),
  hurt: clip([[0, { rumpf: { r: 10, x: 2 }, schwanz: { r: 20 }, schwanz2: { r: 20 }, schereV: { r: 30 } }], [5, { schwanz: { r: 10 }, schereV: { r: 15 } }], [9, {}]]),
  ko: clip([[0, { rumpf: { r: 10 }, schwanz: { r: 20 } }], [8, { rumpf: { y: 4 }, beine: { sy: 0.3 }, schwanz: { r: 50 }, schwanz2: { r: 30 }, schereV: { r: -20 } }], [13, { rumpf: { y: 5 }, beine: { sy: 0.1 }, schwanz: { r: 85 }, schwanz2: { r: 20 }, schereV: { r: -30 } }]]),
  attack: { hit: 10, melee: true, sting: true, ...clip([
    [0, {}],
    [5, { rumpf: { x: 3 }, schwanz: { r: 25 }, schwanz2: { r: 25 }, schereV: { r: 25 }, schereH: { r: -15 } }],
    [8, { rumpf: { x: 3 }, schwanz: { r: 30 }, schwanz2: { r: 30 }, schereV: { r: 30 }, schereH: { r: -15 } }],
    [10, { rumpf: { x: -6, r: -5 }, schwanz: { r: -40, x: -8 }, schwanz2: { r: -30 }, schereV: { r: -10 } }],
    [13, { rumpf: { x: -6, r: -5 }, schwanz: { r: -40, x: -8 }, schwanz2: { r: -30 }, schereV: { r: 10 } }],
    [20, {}],
  ], (t) => (t > 8 && t < 16 ? { top: ['schwanz', 'schwanz2'] } : {})) },
};

const ghost = {
  idle: loop(36, (t) => {
    const s = Math.sin((t / 36) * 2 * Math.PI);
    return { root: { y: -2 - Math.round(2 * s) }, armL: { r: 5 * Math.round(s * 1.5) }, schwanz: { r: 10 * Math.round(Math.sin(t / 6)) }, funken: { y: -((t >> 3) % 4), hide: t % 36 > 30 }, ...blink(t) };
  }),
  run: loop(12, (t) => ({ root: { y: -4, r: -10 }, schwanz: { r: -20 + (t % 12 > 6 ? 10 : 0) } })),
  hurt: clip([[0, { root: { x: 3, r: 10 }, kopf: { r: 15 }, armL: { r: 40 } }], [5, { root: { x: 2 }, armL: { r: 20 } }], [9, {}]]),
  ko: clip([[0, { root: { r: 10, y: -2 } }], [8, { root: { r: 15, y: -8 }, armL: { r: 60 } }], [16, { root: { r: 10, y: -14, sx: 0.8, sy: 1.1 }, armL: { r: 80 } }]]),
  attack: { hit: 14, cast: 'eis', ...clip([
    [0, {}],
    [6, { root: { x: 3, y: -5, r: 5 }, armL: { r: 60 }, kopf: { r: 5 } }],
    [12, { root: { x: 4, y: -6, r: 10 }, armL: { r: 80 }, kopf: { r: 10 } }],
    [14, { root: { x: -5, y: -2, r: -10 }, armL: { r: -10, x: -3 }, schwanz: { r: -30 } }],
    [20, { root: { x: -4, y: -2, r: -10 }, armL: { r: -10, x: -3 }, schwanz: { r: -20 } }],
    [27, {}],
  ]) },
};

const flap = (t, a = 1, speed = 0.18) => { const s = Math.sin(t * speed); return { fluegelL: { r: -8 * a * s, sy: 1 - 0.08 * a * (1 + s) }, fluegelR: { r: 8 * a * s, sy: 1 - 0.08 * a * (1 + s) } }; };
const demon = human({ hit: 15, cast: 'feuer', ...clip([
  [0, {}],
  [6, { rumpf: { r: 10, x: 2 }, armL: { r: 110 }, kopf: { r: 5 }, armR: { r: -20 } }],
  [12, { rumpf: { r: 10, x: 3 }, armL: { r: 130 }, kopf: { r: 10 }, armR: { r: -30 } }],
  [15, { rumpf: { r: -15, x: -4 }, armL: { r: 40, x: -2 }, feuer: { hide: true }, beinL: { r: 20 } }],
  [20, { rumpf: { r: -15, x: -4 }, armL: { r: 35, x: -2 }, feuer: { hide: true }, beinL: { r: 20 } }],
  [27, {}],
], (t) => ({ ...flap(t, 2.5, 0.5), ...(t > 14 && t < 24 ? { feuer: { hide: true } } : {}) })) }, {
  idle: loop(200, (t) => ({ ...humanIdle.at(t), ...flap(t), schwanz: { r: 5 * Math.round(Math.sin(t / 7) * 2) }, feuer: { y: t % 6 > 2 ? -1 : 0 } })),
});
const flames = (t) => ({ flammen: { sy: 1 + 0.18 * Math.sin(t * 1.1) + 0.08 * Math.sin(t * 2.7), sx: 1 + 0.04 * Math.sin(t * 1.7) } });
const demonLord = {
  idle: loop(400, (t) => {
    const s = Math.sin(t / 7);
    return { rumpf: { y: -1 - Math.round(s) }, kopf: { y: Math.round(Math.sin(t / 7 + 1)) - Math.round(s) }, armL: { r: 5 * Math.round(s) }, armR: { r: -5 * Math.round(s) }, ...flap(t, 1.2, 0.2), ...flames(t), ...blink(t) };
  }),
  run: loop(400, (t) => ({ rumpf: { y: -5, r: -10 }, ...flap(t, 3, 0.6), ...flames(t) })),
  hurt: clip([[0, { rumpf: { r: 10, x: 3 }, kopf: { r: 20 }, armL: { r: 30 }, armR: { r: -20 } }], [5, { rumpf: { r: 5, x: 2 }, kopf: { r: 10 } }], [10, {}]], flames),
  ko: clip([[0, { kopf: { r: 20 } }], [8, { rumpf: { y: 6 }, kopf: { r: -15, y: 2 }, fluegelL: { r: -30 }, fluegelR: { r: 30 } }], [18, { rumpf: { y: 16, sy: 0.7 }, kopf: { r: -25, y: 4 }, fluegelL: { r: -60, sy: 0.6 }, fluegelR: { r: 60, sy: 0.6 }, flammen: { sy: 0.2 } }]]),
  attack: { hit: 16, cast: 'hoelle', ...clip([
    [0, {}],
    [6, { rumpf: { y: -4, r: 5 }, armL: { r: 120 }, armR: { r: -120 }, kopf: { r: 5 }, fluegelL: { r: 15, sy: 1.1 }, fluegelR: { r: -15, sy: 1.1 } }],
    [14, { rumpf: { y: -6, r: 5 }, armL: { r: 150 }, armR: { r: -150 }, kopf: { r: 10 }, fluegelL: { r: 20, sy: 1.15 }, fluegelR: { r: -20, sy: 1.15 } }],
    [16, { rumpf: { y: 0, r: -10, x: -4 }, armL: { r: 70 }, armR: { r: -230 }, kopf: { r: -5 }, fluegelL: { r: -25, sy: 0.8 }, fluegelR: { r: 25, sy: 0.8 } }],
    [22, { rumpf: { y: 0, r: -10, x: -4 }, armL: { r: 65 }, armR: { r: -230 }, kopf: { r: -5 }, fluegelL: { r: -20, sy: 0.85 }, fluegelR: { r: 20, sy: 0.85 } }],
    [30, {}],
  ], (t) => flames(t)) },
};

const sparks = (t) => ({ funken: { y: -((t >> 3) % 3), hide: t % 40 > 32 } });
const withSparks = (set) => ({ ...set, idle: loop(400, (t) => ({ ...set.idle.at(t % set.idle.len), ...sparks(t), ...blink(t) })) });
const pharaoh = human({ hit: 16, cast: 'sand', ...clip([
  [0, {}],
  [6, { rumpf: { y: -1, r: 5 }, armL: { r: -70, x: 3 }, armR: { r: 60, x: -2 }, kopf: { r: 5 } }],
  [14, { rumpf: { y: -1, r: 5 }, armL: { r: -90, x: 3 }, armR: { r: 80, x: -2 }, kopf: { r: 10 } }],
  [16, { rumpf: { r: -10, x: -3 }, armL: { r: -40, x: -2 }, armR: { r: 20, x: -4 }, kopf: { r: -5 } }],
  [22, { rumpf: { r: -10, x: -3 }, armL: { r: -40, x: -2 }, armR: { r: 20, x: -4 }, kopf: { r: -5 } }],
  [28, {}],
], (t) => (t > 3 && t < 25 ? { top: ['armL', 'armR'] } : {})) });
const giant = human({ hit: 12, melee: true, quake: true, ...clip([
  [0, {}],
  [6, { rumpf: { r: 10, x: 2, y: 1 }, waffe: { r: 75 }, kopf: { r: 5 } }],
  [9, { rumpf: { r: 15, x: 3 }, waffe: { r: 95 }, kopf: { r: 5 } }],
  [11, { rumpf: { r: -5, x: -2 }, waffe: { r: 30 }, beinL: { r: 20 } }],
  [12, { rumpf: { r: -15, x: -5, y: 2 }, waffe: { r: -15, x: -7 }, beinL: { r: 25 }, kopf: { r: -5 } }],
  [18, { rumpf: { r: -15, x: -5, y: 2 }, waffe: { r: -15, x: -7 }, beinL: { r: 25 }, kopf: { r: -5 } }],
  [25, {}],
], (t) => (t > 4 && t < 21 ? { top: ['waffe'] } : {})) });

const witch = (kind) => ({ ...human(staff(kind)), ko: clip([[0, { rumpf: { r: 10 }, kopf: { r: 20 } }], [8, { rumpf: { sy: 0.7 }, kopf: { r: -10, y: 2 }, waffe: { r: -20 } }], [14, { rumpf: { sy: 0.3, sx: 1.15 }, kopf: { r: -20, y: 4 }, waffe: { r: -80 }, auge: { hide: true } }]]) });

const MON = {
  wolf_a: wolf, wolf_b: wolf, endboss_dorf: cerberus,
  ork_a: human(chop(5, 13)), ork_b: human(chop(5, 13)), endboss_wald: human({ ...chop(6, 17), quake: true }),
  troll_a: human(chop(4, 15, true)), troll_b: human(slam), eis_b: human(slam), endboss_gebirge: human(slam),
  moorschleim_b: slime, sumpfhexe_b: witch('gift'), endboss_suempfe: withSparks(witch('geist')),
  drachenburg_a: lava, drachenburg_b: whelp, drache_a: drake, wueste_a: scorpion, wueste_b: human(swing), endboss_wueste: pharaoh,
  eis_a: ghost, endboss_eis: withSparks(giant),
  unterwelt_a: human(swing), unterwelt_b: demon, endboss_unterwelt: demonLord,
};
/** Wie weit ein Nahkämpfer an das Ziel heranläuft (Abstand der Fußpunkte). */
export const REACH = { wolf_a: 38, wolf_b: 38, endboss_dorf: 44, drachenburg_a: 32, drachenburg_b: 42, drache_a: 60, moorschleim_b: 30, wueste_a: 38, endboss_eis: 42, endboss_wald: 42 };

export const clipsOf = (id) => MON[id] ?? FIG;
export const isMonster = (id) => id in MON;
/** Endbosse stehen doppelt so groß auf der Bühne. */
export const isBoss = (id) => /^endboss_|^drache_a$/.test(id);
export const MONSTER_IDS = Object.keys(MON);
export { FIG, wave };
