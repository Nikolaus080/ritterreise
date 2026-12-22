// Kampfzüge als Abläufe für die Bühne (stage.js). Jeder Zug kennt nur Angreifer und Ziel,
// deshalb funktionieren sie im Monsterkampf und auf dem Turnierplatz gleich.
import { REACH } from './clips.js';

/** Fähigkeit je Klasse (PROJEKTPLAN 9.4/9.5). */
export const KIND_OF_CLASS = { ritter: 'schlag', assassine: 'klinge', magier: 'zauber', bogenschuetze: 'pfeil', paladin: 'schild', moench: 'faust' };
// Waffe für fremde Fähigkeiten: Die Figur nimmt dafür kurz das passende Gerät in die Hand.
const TOOL = { schlag: 'titel:ritter:1', klinge: 'titel:assassine:1', zauber: 'titel:magier:1', pfeil: 'titel:bogenschuetze:1', schild: 'titel:paladin:1', faust: '' };
const OWN = {
  schlag: /^(stand:(freibauer|knappe|waffentraeger|bauer-gabel)|titel:(ritter|paladin|assassine))|sonder:(templer|runenritter|klingentaenzer)/,
  klinge: /^titel:assassine|sonder:klingentaenzer/,
  zauber: /^titel:magier|sonder:(schattenmagier|runenritter)/,
  pfeil: /^titel:bogenschuetze|sonder:waldlaeufer/,
  schild: /^titel:(paladin|ritter:[124])|stand:(knappe|waffentraeger)|sonder:templer/,
  faust: /^titel:moench:(1|2b|4)/,
};
function equip(stage, u, kind) {
  if (u.native < 0) return;
  if (OWN[kind].test(u.id)) return;
  stage.wield(u, TOOL[kind], kind === 'schild' || kind === 'klinge' || kind === 'pfeil');
}

const ELEMENT = {
  feuer: { core: ['#FFF2B0', '#FFC24A', '#F0762A'], trail: ['#FFE08A', '#F0762A', '#A3342A', '#4A2A2A'], size: 4 },
  hoelle: { core: ['#FFFFFF', '#FFB23A', '#C8402E'], trail: ['#FFC24A', '#E0452A', '#6E1F1A', '#2A1216'], size: 6 },
  eis: { core: ['#FFFFFF', '#BFF0FF', '#6FC4E8'], trail: ['#FFFFFF', '#BFF0FF', '#6FA8C8'], size: 3 },
  blitz: { core: ['#FFFFFF', '#D8F0FF', '#6FB8FF'], trail: ['#FFFFFF', '#9FD4FF', '#4F7FE0'], size: 3 },
  gift: { core: ['#F0FFC0', '#A9E05A', '#5E9E3A'], trail: ['#D8FF9A', '#7FC04A', '#3E6A2A'], size: 4 },
  geist: { core: ['#FFFFFF', '#9FE8FF', '#3FA8D8'], trail: ['#BFF6FF', '#4FD0F0', '#2F5E8A'], size: 5 },
  sand: { core: ['#FFF6CF', '#F2D06B', '#C99A3E'], trail: ['#F7E2AE', '#D9A85A', '#8A6428'], size: 5 },
  schatten: { core: ['#E8DCFF', '#B07FE0', '#5A2A9E'], trail: ['#C9A0F0', '#7A4FC0', '#2E1A4A'], size: 4 },
  licht: { core: ['#FFFFFF', '#FFF2B0', '#F2D06B'], trail: ['#FFFFFF', '#FFF2B0', '#E0B64A'], size: 4 },
};
/** Zauber-Element passend zur Figur. */
function elementOf(u) {
  if (/schattenmagier/.test(u.id)) return 'schatten';
  if (/runenritter/.test(u.id)) return 'blitz';
  if (/magier:2b/.test(u.id)) return 'blitz'; // Runenwirker
  if (/magier:2/.test(u.id)) return 'eis';
  if (/magier:4/.test(u.id)) return 'licht';
  return 'feuer';
}

// ---------- Bausteine ----------
function* glide(stage, u, x, y, clip = 'run', v = 7) {
  const n = Math.max(2, Math.round(Math.hypot(x - u.x, y - u.y) / v));
  const [x0, y0] = [u.x, u.y];
  if (u.clip !== clip) stage.play(u, clip);
  for (let i = 1; i <= n; i++) {
    const k = i / n;
    u.x = x0 + (x - x0) * k;
    u.y = y0 + (y - y0) * k;
    if (i % 3 === 1) stage.dust(u.x - u.dir * 6, u.y, 2);
    yield 1;
  }
  u.x = x;
  u.y = y;
}
function* home(stage, u) {
  if (Math.abs(u.x - u.home[0]) > 1 || Math.abs(u.y - u.home[1]) > 1) yield* glide(stage, u, u.home[0], u.home[1], u.clips.back ? 'back' : 'run', 8);
  u.x = u.home[0];
  u.y = u.home[1];
  u.front = false;
  stage.wield(u, null);
  stage.play(u, 'idle');
}
const big = (u) => (u.rig.scale ?? 1) > 1;
/** Abstand der Fußpunkte im Nahkampf. Endbosse sind doppelt so groß: Es zählt ihre Vorderkante bzw. ihre doppelte Reichweite. */
const gap = (a, b) => (big(a) ? 2 * (REACH[a.id] ?? 32) - 14 : big(b) ? b.rig.reach + 14 : gapSmall(a, b));
const gapSmall = (a, b) => (REACH[a.id] ?? 32) + (REACH[b.id] ? REACH[b.id] - 32 : 0) + (b.rig.w > 40 && !REACH[b.id] ? 6 : 0);
function* approach(stage, a, b, extra = 0) {
  a.front = true;
  yield* glide(stage, a, b.x - a.dir * (gap(a, b) + extra), b.y + 1, 'run', 8);
}

/** Treffer: Pause, Blitz, Funken, Rückstoß, Zahl. hit = { dmg, crit, block, hp, last } */
function strike(stage, b, hit, { cols = ['#FFFFFF', '#FFE08A', '#F0762A'], n = 12, power = 1, at = null } = {}) {
  const [x, y] = at ?? stage.mid(b);
  if (hit.hp !== undefined) b.hp = hit.hp;
  const heavy = hit.crit || power > 1;
  if (hit.dodge) {
    stage.play(b, b.clips.dodge ? 'dodge' : 'hurt');
    stage.number(b, 'DANEBEN', '#D6F2E4');
    return;
  }
  if (hit.block && !hit.dmg) {
    stage.play(b, b.clips.block ? 'block' : 'hurt');
    stage.spark(x - b.dir * -10, y, ['#FFFFFF', '#CFE6F5', '#9FC8E8'], 10, { v: 2 });
    stage.number(b, 'BLOCK', '#BFE0FF');
    stage.stop = 2;
    return;
  }
  b.flash = heavy ? 3 : 2;
  stage.stop = heavy ? 4 : 2;
  stage.spark(x, y, cols, n + (heavy ? 10 : 0), { v: heavy ? 3.2 : 2.3 });
  stage.fx.push({ life: 3, age: 0, draw: (f, age) => { const s = [7, 10, 6][age] ?? 5; f(x - s, y, 2 * s, 1, '#FFFFFF'); f(x, y - s, 1, 2 * s, '#FFFFFF'); f(x - (s >> 1), y - (s >> 1), s, s, age ? cols[1] : '#FFFFFF'); } });
  if (heavy) stage.shake(6);
  if (hit.block) stage.play(b, b.clips.block ? 'block' : 'hurt');
  else if (b.clip !== 'ko') stage.play(b, 'hurt');
  if (hit.dmg) stage.number(b, hit.crit ? `-${hit.dmg}!` : `-${hit.dmg}`, hit.crit ? '#FFD25A' : b.dir > 0 ? '#FF9A8A' : '#FFFFFF', heavy);
  if (hit.crit) stage.number(b, 'KRIT', '#FFD25A');
  b.knock = { from: b.x, n: 5, d: -b.dir * (heavy ? 7 : 4) };
}
/** Rückstoß ausklingen lassen und bei Niederlage umfallen. */
function* settle(stage, b, hit) {
  if (b.knock) {
    const { d } = b.knock;
    b.knock = null;
    for (const k of [0.6, 1, 0.7, 0.4, 0.2]) { b.x = b.home[0] + d * k; yield 1; }
    b.x = b.home[0];
  }
  if (hit.last) yield* fall(stage, b);
}
export function* fall(stage, u) {
  stage.play(u, 'ko');
  u.bar = false;
  yield 12;
  stage.dust(u.x, u.y, big(u) ? 30 : 10);
  stage.shake(big(u) ? 12 : u.rig.w > 40 ? 8 : 3);
  yield 14;
  u.gone = 0.05;
  yield 22;
}

function projectile(stage, from, to, el, { speed = 6, arc = 0 } = {}) {
  const E = ELEMENT[el];
  const n = Math.max(4, Math.round(Math.hypot(to[0] - from[0], to[1] - from[1]) / speed));
  const at = (k) => [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k - arc * 4 * k * (1 - k)];
  stage.fx.push({ life: n + 1, age: 0, draw: (f, age) => {
    const [x, y] = at(Math.min(1, age / n));
    const s = E.size;
    if (el === 'blitz') { for (let i = 0; i < 12; i++) f(x - i * Math.sign(to[0] - from[0]), y + ((i * 5 + age * 3) % 5) - 2, 2, 1, E.core[i % 3]); return; }
    if (el === 'eis') { const d = Math.sign(to[0] - from[0]); for (let i = 0; i < 11; i++) { const w = i < 3 ? i : i < 8 ? 3 : 11 - i; f(x - d * i, y - (w >> 1), 1, Math.max(1, w), i % 3 === 0 ? E.core[0] : E.core[1]); } return; }
    for (let j = -s; j <= s; j++) { const w = Math.round(Math.sqrt(s * s + 1 - j * j)); f(x - w, y + j, 2 * w, 1, E.core[2]); if (Math.abs(j) < s) f(x - w + 1, y + j, 2 * w - 2, 1, E.core[1]); if (Math.abs(j) < s - 1) f(x - w + 2, y + j, Math.max(1, 2 * w - 4), 1, E.core[0]); }
  } });
  return { n, *fly() { for (let i = 0; i < n; i++) { const [x, y] = at(i / n); for (let k = 0; k < 2; k++) stage.parts.push({ x: x + (stage.r() - 0.5) * 5, y: y + (stage.r() - 0.5) * 5, vx: (stage.r() - 0.5) * 0.5, vy: el === 'feuer' || el === 'hoelle' ? -0.4 : 0.1, g: 0, life: 7 + stage.r() * 5, age: 0, cols: E.trail, size: 2 }); yield 1; } } };
}
function burst(stage, x, y, el, big = false) {
  const E = ELEMENT[el];
  stage.spark(x, y, E.trail, big ? 34 : 18, { v: big ? 3.6 : 2.6, g: el === 'feuer' || el === 'hoelle' ? -0.03 : 0.1, life: big ? 15 : 11, size: 2 });
  stage.ring(x, y, 3, big ? 26 : 15, E.core, big ? 9 : 7);
  if (el === 'eis') for (let i = 0; i < 6; i++) stage.fx.push({ life: 14, age: 0, draw: (() => { const dx = (i - 2.5) * 5, h = 6 + ((i * 7) % 9); return (f, age) => { const k = Math.min(1, age / 3) * (age > 10 ? 0.5 : 1); f(x + dx, y + 14 - h * k, 3, h * k, '#9FD8EE'); f(x + dx, y + 14 - h * k, 1, h * k, '#FFFFFF'); }; })() });
}
/** Kraft sammeln: Teilchen fliegen zur Waffenspitze. */
function* gather(stage, u, el, n) {
  const E = ELEMENT[el];
  for (let i = 0; i < n; i++) {
    const [x, y] = stage.tip(u);
    for (let k = 0; k < 2; k++) { const a = stage.r() * 6.28, d = 14 + stage.r() * 8; stage.parts.push({ x: x + Math.cos(a) * d, y: y + Math.sin(a) * d, vx: (-Math.cos(a) * d) / 8, vy: (-Math.sin(a) * d) / 8, g: 0, life: 8, age: 0, cols: [E.core[2], E.core[1], E.core[0]], size: 1 }); }
    const s = 1 + Math.floor((i / n) * 4);
    stage.fx.push({ life: 1, age: 0, draw: (f) => { f(x - s, y - s + 1, 2 * s, 2 * s - 2, E.core[1]); f(x - s + 1, y - s, 2 * s - 2, 2 * s, E.core[1]); f(x - 1, y - 1, 2, 2, E.core[0]); } });
    yield 1;
  }
}
const smoke = (stage, u, cols = ['#6A5A80', '#3E3350', '#1E1828']) => { const [x, y] = stage.mid(u); stage.spark(x, y + 4, cols, 26, { v: 2, g: -0.04, life: 13, size: 3 }); };

// ---------- Züge der Figuren ----------
const HERO = {
  *schlag(stage, a, b, hit) {
    yield* approach(stage, a, b);
    stage.play(a, 'slash');
    yield 8;
    const [x, y] = [a.x + a.dir * 4, a.y - 22];
    stage.arc(x, y, 27, -110, 55, a.dir);
    yield 2;
    strike(stage, b, hit);
    const s = settle(stage, b, { last: false });
    for (let k = 0; k < 6; k++) { s.next(); yield 1; }
    if (hit.crit) {
      stage.play(a, 'slash2');
      yield 3;
      stage.arc(x + a.dir * 3, y, 27, 60, -100, a.dir, ['#FFFFFF', '#FFF2B0', '#F2D06B'], 6);
      yield 1;
      strike(stage, b, { dmg: 0, hp: b.hp }, { n: 14 });
      yield 6;
    }
    yield 3;
    if (hit.last) stage.run(fall(stage, b));
    yield* home(stage, a);
  },
  *klinge(stage, a, b, hit) {
    // im Schatten verschwinden, hinter dem Gegner auftauchen, zustechen
    smoke(stage, a);
    yield 2;
    a.hidden = true;
    yield 6;
    const behind = b.x - b.dir * (gap(a, b) - 4);
    a.x = Math.max(16, Math.min(stage.W - 16, behind));
    a.y = b.y + 1;
    a.front = true;
    a.dir = -a.dir;
    a.hidden = false;
    smoke(stage, a);
    stage.play(a, 'thrust');
    yield 6;
    const [x, y] = stage.mid(b);
    stage.fx.push({ life: 6, age: 0, draw: (f, age) => { for (let i = -15; i <= 15; i++) { if (Math.abs(i) < age * 3 - 3) continue; f(x + i, y + i * 0.7, 2, age < 2 ? 2 : 1, '#FFFFFF'); f(x + i, y - i * 0.7, 2, age < 2 ? 2 : 1, age < 3 ? '#FFFFFF' : '#C9A0F0'); } } });
    yield 1;
    strike(stage, b, hit, { cols: ['#FFFFFF', '#D8B4FF', '#8E2F2A'] });
    b.knock = null;
    yield 9;
    if (hit.last) stage.run(fall(stage, b));
    smoke(stage, a);
    yield 1;
    a.hidden = true;
    yield 5;
    a.dir = -a.dir;
    a.x = a.home[0];
    a.y = a.home[1];
    a.front = false;
    stage.wield(a, null);
    a.hidden = false;
    smoke(stage, a);
    stage.play(a, 'idle');
    yield 5;
  },
  *zauber(stage, a, b, hit, o = {}) {
    const el = o.el ?? elementOf(a);
    stage.play(a, 'cast');
    if (o.big) stage.darkTo = 1;
    yield 4;
    yield* gather(stage, a, el, 12);
    const p = projectile(stage, stage.tip(a), stage.mid(b), el, { speed: el === 'blitz' ? 12 : 7 });
    yield* p.fly();
    const [x, y] = stage.mid(b);
    burst(stage, x, y, el, o.big || hit.crit);
    strike(stage, b, hit, { cols: ELEMENT[el].core, power: o.big ? 2 : 1 });
    yield* settle(stage, b, hit);
    stage.darkTo = 0;
    yield 4;
    yield* home(stage, a);
  },
  *pfeil(stage, a, b, hit, o = {}) {
    const shots = o.shots ?? 1;
    const col = o.big ? ['#FFFFFF', '#FFE08A', '#F2D06B'] : ['#FFFFFF', '#E9E2CF', '#B9B09A'];
    for (let i = 0; i < shots; i++) {
      stage.play(a, 'shoot');
      if (i > 0) a.t0 -= 6;
      yield i > 0 ? 6 : 12;
      const from = [a.x + a.dir * 12, a.y - 24 - (i % 2) * 3];
      const to = stage.mid(b);
      const n = Math.max(3, Math.round(Math.abs(to[0] - from[0]) / 13));
      stage.fx.push({ life: n + 1, age: 0, draw: (f, age) => {
        const k = Math.min(1, age / n);
        const x = from[0] + (to[0] - from[0]) * k;
        const y = from[1] + (to[1] - from[1]) * k - 5 * 4 * k * (1 - k) * 0.4;
        const d = a.dir;
        for (let j = 0; j < (o.big ? 26 : 14); j++) f(x - d * (14 + j), y, 1, 1, `rgba(255,255,255,${(0.5 * (1 - j / 26)).toFixed(2)})`);
        for (let j = 0; j < 13; j++) f(x - d * j, y, 1, 1, '#A0703F');
        f(x, y - 1, 1, 3, '#C3CBD2'); f(x + d, y, 2, 1, '#F2F5F7');
        f(x - d * 11, y - 1, 2, 1, '#E9E2CF'); f(x - d * 11, y + 1, 2, 1, '#E9E2CF');
        if (o.big) { f(x - 1, y - 2, 3, 1, '#FFE08A'); f(x - 1, y + 2, 3, 1, '#FFE08A'); }
      } });
      yield n;
      const part = shots > 1 ? { ...hit, dmg: i === shots - 1 ? hit.dmg - Math.floor(hit.dmg / shots) * (shots - 1) : Math.floor(hit.dmg / shots), hp: b.hp + (hit.hp - b.hp) / (shots - i), last: false } : { ...hit, last: false };
      strike(stage, b, part, { cols: col, n: 9, power: o.big ? 2 : 1 });
      // Pfeil bleibt kurz stecken
      stage.fx.push({ life: 9, age: 0, draw: (f) => { for (let j = 0; j < 8; j++) f(b.x + (to[0] - b.home[0]) - a.dir * (2 + j), to[1], 1, 1, j > 5 ? '#E9E2CF' : '#A0703F'); } });
      yield* settle(stage, b, { last: false });
      yield 2;
    }
    if (hit.last) yield* fall(stage, b);
    yield 2;
    yield* home(stage, a);
  },
  *schild(stage, a, b, hit, o = {}) {
    yield* approach(stage, a, b, -2);
    stage.play(a, 'bash');
    yield 7;
    const [x, y] = stage.mid(b);
    stage.ring(x - b.dir * -8, y, 4, o.big ? 26 : 17, ['#FFFFFF', '#BFE0FF', '#6F9FD8'], 8);
    strike(stage, b, hit, { cols: ['#FFFFFF', '#BFE0FF', '#F2D06B'], power: 2 });
    yield* settle(stage, b, { last: false });
    yield 4;
    if (hit.last) stage.run(fall(stage, b));
    yield* home(stage, a);
    yield* guard(stage, a, 'schild');
  },
  *faust(stage, a, b, hit, o = {}) {
    yield* approach(stage, a, b, -6);
    stage.play(a, 'punch');
    const hits = [4, 4, 4];
    const cut = Math.floor(hit.dmg / 4);
    for (let i = 0; i < 3; i++) {
      yield hits[i];
      const [x, y] = stage.mid(b);
      const at = [x + b.dir * 6, y - 4 + i * 3 - (i === 2 ? 10 : 0)];
      const lastOne = i === 2;
      stage.ring(at[0], at[1], 2, lastOne ? 20 : 9, o.big ? ['#FFF2B0', '#FFB23A', '#E0452A'] : ['#FFFFFF', '#FFE9A8', '#E0B64A'], lastOne ? 8 : 5);
      strike(stage, b, { ...hit, crit: lastOne && hit.crit, dmg: lastOne ? hit.dmg - 2 * cut : cut, hp: lastOne ? hit.hp : b.hp, last: false }, { n: 7, at, power: lastOne ? 2 : 1 });
      if (!lastOne) b.knock = null;
      if (o.big && lastOne) burst(stage, at[0], at[1], 'feuer', true);
    }
    yield* settle(stage, b, { last: false });
    yield 4;
    if (hit.last) stage.run(fall(stage, b));
    yield* home(stage, a);
  },
  // Wuchtschlag (Einhandschlag, Hammerfall)
  *wucht(stage, a, b, hit, o = {}) {
    stage.darkTo = 1;
    yield* approach(stage, a, b);
    stage.play(a, 'smash');
    yield 10;
    stage.arc(a.x + a.dir * 4, a.y - 24, 30, -120, 70, a.dir, o.light ? ['#FFFFFF', '#FFF2B0', '#E0B64A'] : undefined, 8, 7);
    if (o.light) stage.fx.push({ life: 12, age: 0, draw: (f, age) => { const w = Math.max(1, 11 - age); f(b.x - w, 0, 2 * w, b.y, 'rgba(255,242,176,.45)'); f(b.x - (w >> 1), 0, w, b.y, 'rgba(255,255,255,.7)'); } });
    yield 2;
    stage.dust(b.x, b.y, 14);
    stage.ring(b.x, b.y - 1, 4, 34, ['#FFFFFF', '#F2D06B', '#B08F5C'], 9, 0.25);
    strike(stage, b, hit, { power: 2, n: 20 });
    yield* settle(stage, b, { last: false });
    stage.darkTo = 0;
    yield 6;
    if (hit.last) stage.run(fall(stage, b));
    yield* home(stage, a);
  },
  *lanze(stage, a, b, hit) {
    stage.darkTo = 1;
    yield 4;
    a.front = true;
    const x1 = b.x - a.dir * (gap(a, b) + 2);
    yield* glide(stage, a, x1, b.y + 1, 'run', 13);
    stage.play(a, 'thrust');
    a.t0 -= 4;
    yield 3;
    const [x, y] = stage.mid(b);
    stage.fx.push({ life: 6, age: 0, draw: (f, age) => { for (let i = 0; i < 46 - age * 6; i++) f(x + a.dir * (18 - i), y - 1 + (i % 9 === 0 ? 1 : 0), 1, Math.max(1, 4 - (i >> 4) - (age >> 1)), i < 14 ? '#FFFFFF' : '#CFE6F5'); } });
    strike(stage, b, hit, { power: 2, n: 18 });
    yield* settle(stage, b, { last: false });
    stage.darkTo = 0;
    yield 4;
    if (hit.last) stage.run(fall(stage, b));
    yield* home(stage, a);
  },
  *blitz(stage, a, b, hit) {
    stage.play(a, 'cast');
    stage.darkTo = 1;
    yield 4;
    yield* gather(stage, a, 'blitz', 12);
    for (let i = 0; i < 3; i++) { stage.bolt(b.x + (i - 1) * 4, 0, b.y - 4); if (i < 2) { b.flash = 1; stage.shake(3); yield 3; } }
    burst(stage, ...stage.mid(b), 'blitz', true);
    strike(stage, b, hit, { cols: ELEMENT.blitz.core, power: 2 });
    yield* settle(stage, b, hit);
    stage.darkTo = 0;
    yield 4;
    yield* home(stage, a);
  },
  *meteor(stage, a, b, hit) {
    stage.play(a, 'cast');
    stage.darkTo = 1;
    yield 4;
    yield* gather(stage, a, 'feuer', 12);
    const p = projectile(stage, [b.x - a.dir * 60, -12], [b.x, b.y - 10], 'hoelle', { speed: 7 });
    yield* p.fly();
    burst(stage, b.x, b.y - 10, 'hoelle', true);
    stage.ring(b.x, b.y - 1, 6, 44, ['#FFF2B0', '#F0762A', '#6E1F1A'], 11, 0.25);
    stage.dust(b.x, b.y, 16);
    strike(stage, b, hit, { cols: ELEMENT.hoelle.core, power: 2, n: 24 });
    stage.shake(10);
    yield* settle(stage, b, hit);
    stage.darkTo = 0;
    yield 4;
    yield* home(stage, a);
  },
  *heilung(stage, a, b, hit) {
    yield* heal(stage, a, hit.heal ?? 0, hit.selfHp);
    if (hit.dmg) yield* wave(stage, a, b, hit, ['#FFFFFF', '#BFF0C8', '#4FA868']);
  },
  *schutz(stage, a, b, hit, o = {}) {
    yield* guard(stage, a, o.look ?? 'schild', true);
    if (hit.dmg) yield* wave(stage, a, b, hit, ['#FFFFFF', '#FFF2B0', '#E0B64A']);
  },
};
function* wave(stage, a, b, hit, cols) {
  const x0 = a.x + a.dir * 10;
  const n = Math.max(4, Math.round(Math.abs(b.x - x0) / 9));
  stage.fx.push({ life: n + 1, age: 0, draw: (f, age) => { const x = x0 + (b.x - x0) * (age / n); for (let j = -18; j <= 18; j++) f(x - a.dir * Math.round(j * j / 40), a.y - 20 + j, 3, 1, cols[Math.min(2, Math.abs(j) >> 3)]); } });
  yield n;
  strike(stage, b, hit, { cols });
  yield* settle(stage, b, hit);
}

const LOOK = { schild: ['#FFFFFF', '#BFE0FF', '#6F9FD8'], schatten: ['#E8DCFF', '#B07FE0', '#5A2A9E'], arkan: ['#FFFFFF', '#D8B4FF', '#8A4FD8'], wind: ['#FFFFFF', '#D6F2E4', '#8FCFB4'], licht: ['#FFFFFF', '#FFF2B0', '#E0B64A'] };
/** Schutzkuppel um eine Einheit. */
export function* guard(stage, u, look = 'schild', long = false) {
  const cols = LOOK[look];
  if (u.clips.block) { stage.play(u, long ? 'heal' : 'block'); }
  const life = long ? 26 : 14;
  stage.fx.push({ life, age: 0, draw: (f, age) => {
    const rx = 20 * Math.min(1, (age + 2) / 5);
    const ry = 27 * Math.min(1, (age + 2) / 5);
    for (let i = 0; i < 110; i++) { const a = (i / 110) * 6.283; if (Math.sin(a) > 0.86) continue; const on = (i + age * 3) % 22; if (age > life - 5 && i % 2) continue; f(u.x + Math.cos(a) * rx, u.y - 23 + Math.sin(a) * ry, on < 5 ? 2 : 1, on < 5 ? 2 : 1, on < 5 ? cols[0] : on < 12 ? cols[1] : cols[2]); }
  } });
  yield long ? 28 : 12;
}
export function* heal(stage, u, amount = 0, hp) {
  stage.play(u, u.clips.heal ? 'heal' : 'idle');
  yield 6;
  if (hp !== undefined) u.hp = hp;
  if (amount) stage.number(u, `+${amount}`, '#9FF0B0', true);
  for (let i = 0; i < 16; i++) {
    const x = u.x + (stage.r() - 0.5) * 32;
    const y = u.y - stage.r() * 22;
    const c = i % 3 ? '#7FE0A0' : '#E8FFE8';
    stage.fx.push({ life: 13, age: 0, draw: (f, age) => { const yy = y - age * 1.6; if (age > 9 && age % 2) return; f(x - 1, yy, 3, 1, c); f(x, yy - 1, 1, 3, c); } });
    yield 1;
  }
  yield 8;
}

// ---------- Züge der Monster ----------
function* monsterAttack(stage, a, b, hit) {
  const k = a.clips.attack;
  if (k.breath) return yield* breath(stage, a, b, hit);
  if (k.cast) return yield* monsterCast(stage, a, b, hit);
  const near = k.melee;
  if (near) yield* approach(stage, a, b);
  else { a.front = true; yield* glide(stage, a, b.x - a.dir * (gap(a, b) + 16), a.y, 'run', 6); }
  stage.play(a, 'attack');
  yield Math.max(1, k.hit - 1);
  if (k.bites) {
    // drei Köpfe schnappen nacheinander
    const cut = Math.floor((hit.dmg ?? 0) / 3);
    const n = hit.dmg ? 3 : 1;
    for (let i = 0; i < n; i++) {
      fangs(stage, b, i);
      yield 1;
      const end = i === n - 1;
      strike(stage, b, { ...hit, dmg: end ? (hit.dmg ?? 0) - (n - 1) * cut : cut, hp: end ? hit.hp : b.hp, last: false }, { cols: ['#FFFFFF', '#E06A5A', '#8E2F2A'], n: 7 });
      if (!end) { b.knock = null; yield 3; }
    }
  } else {
    if (k.bite) fangs(stage, b, 0);
    else if (k.sting) { const [x, y] = stage.mid(b); stage.spark(x, y, ELEMENT.gift.trail, 12, { v: 1.6 }); }
    else if (k.splash) stage.spark(b.x, b.y - 16, Array.isArray(k.splash) ? k.splash : ['#8A9A5E', '#4E5E3A', '#343F27'], 22, { v: 2.4, life: 12, size: 2 });
    else if (near) stage.arc(a.x + a.dir * 2, a.y - (big(a) ? 40 : 22), big(a) ? 58 : a.rig.w > 40 ? 32 : 26, -115, 50, a.dir, undefined, big(a) ? 10 : 6);
    yield 1;
    if (k.quake) {
      const x = near ? b.x : a.x + a.dir * 14;
      stage.shake(9);
      stage.dust(x, a.y, 14);
      stage.ring(x, a.y - 1, 4, 30, ['#FFFFFF', '#D8CDB4', '#8B8578'], 8, 0.25);
      if (!near) {
        // Erdstoß läuft auf dem Boden zum Ziel
        const n = Math.max(3, Math.round(Math.abs(b.x - x) / 8));
        for (let i = 1; i <= n; i++) {
          const px = x + ((b.x - x) * i) / n;
          stage.fx.push({ life: 7, age: 0, draw: (f, age) => { const h = [3, 7, 9, 8, 5, 3, 1][age] ?? 1; f(px - 3, a.y - h, 3, h, '#8B8578'); f(px, a.y - h + 2, 3, h - 2 > 0 ? h - 2 : 1, '#5E5A50'); f(px - 3, a.y - h, 2, 1, '#D8CDB4'); } });
          stage.dust(px, a.y, 2);
          yield 1;
        }
      }
    }
    strike(stage, b, hit, { power: k.quake ? 2 : 1 });
  }
  yield* settle(stage, b, { last: false });
  yield 5;
  if (hit.last) stage.run(fall(stage, b));
  yield* home(stage, a);
}
function fangs(stage, b, i) {
  const [x, y] = stage.mid(b);
  const oy = y + (i - 1) * 4;
  stage.fx.push({ life: 6, age: 0, draw: (f, age) => { const o = [9, 5, 1, 1, 2, 4][age]; for (let j = -7; j <= 7; j += 1) { const h = 2 + (Math.abs(j) % 4 === 0 ? 4 : Math.abs(j) % 2); f(x + j, oy - o - h, 1, h, '#FFFFFF'); f(x + j, oy + o, 1, h, '#FFFFFF'); } } });
}
function* monsterCast(stage, a, b, hit) {
  const k = a.clips.attack;
  stage.play(a, 'attack');
  const el = k.cast;
  const big = el === 'hoelle' || el === 'geist';
  if (big) stage.darkTo = 0.8;
  yield 4;
  yield* gather(stage, a, el, k.hit - 5);
  yield 1;
  const p = projectile(stage, stage.tip(a), stage.mid(b), el, { speed: 7, arc: el === 'gift' ? 7 : 0 });
  yield* p.fly();
  burst(stage, ...stage.mid(b), el, big);
  strike(stage, b, hit, { cols: ELEMENT[el].core, power: big ? 2 : 1 });
  yield* settle(stage, b, hit);
  stage.darkTo = 0;
  yield* home(stage, a);
}
function* breath(stage, a, b, hit) {
  const k = a.clips.attack;
  stage.darkTo = 0.8;
  stage.play(a, 'attack');
  yield k.hit;
  let struck = false;
  for (let i = 0; i < 17; i++) {
    const [x, y] = stage.point(a, 'kopf', 3 * (a.rig.scale ?? 1), 24 * (a.rig.scale ?? 1));
    const [tx, ty] = stage.mid(b);
    const d = Math.max(20, Math.hypot(tx - x, ty - y));
    for (let j = 0; j < 7; j++) {
      const v = d / 9 * (0.8 + stage.r() * 0.5);
      stage.parts.push({ x, y, vx: ((tx - x) / d) * v, vy: ((ty - y) / d) * v + (stage.r() - 0.5) * 1.5, g: -0.02, life: 11 + stage.r() * 4, age: 0, cols: ['#FFFFFF', '#FFF2B0', '#FFC24A', '#F0762A', '#C8402E', '#5E2A24'], size: 2 + Math.floor(stage.r() * 3) });
    }
    if (i === 8) { strike(stage, b, hit, { cols: ELEMENT.hoelle.core, power: 2 }); b.knock = null; struck = true; }
    else if (struck && hit.dmg && i % 3 === 0) b.flash = 1;
    yield 1;
  }
  stage.darkTo = 0;
  if (hit.last) yield* fall(stage, b);
  yield 8;
  yield* home(stage, a);
}

// Spezialattacken (TALENTS[…][1].fx) → Ablauf
const SPECIAL = {
  schildstoss: ['schild', 'schild', { big: true }], einhand: ['wucht', 'schlag', {}], lanze: ['lanze', 'schlag', {}],
  tod: ['klinge', 'klinge', {}], sprung: ['klinge', 'klinge', {}], klinge: ['schutz', null, { look: 'schatten' }],
  blitz: ['blitz', 'zauber', {}], meteor: ['meteor', 'zauber', {}], umkehr: ['schutz', null, { look: 'arkan' }],
  durchschlag: ['pfeil', 'pfeil', { big: true }], doppelpfeil: ['pfeil', 'pfeil', { shots: 2 }], bann: ['pfeil', 'pfeil', { big: true }],
  hammer: ['wucht', 'schild', { light: true }], standhaft: ['schutz', null, { look: 'licht' }], bollwerk: ['schutz', null, { look: 'schild' }],
  faust: ['faust', 'faust', { big: true }], meditation: ['heilung', null, {}], sturm: ['schutz', null, { look: 'wind' }], gegenstrom: ['schutz', null, { look: 'wind' }],
};

/**
 * Ein Zug. a greift b an.
 * hit = { kind: schlag|klinge|zauber|pfeil|schild|faust | special: fx, dmg, crit, block, dodge, hp: Rest 0…1, last: Ziel fällt, heal, shots }
 */
export function* attack(stage, a, b, hit) {
  if (a.native < 0) return yield* monsterAttack(stage, a, b, hit);
  if (hit.special && SPECIAL[hit.special]) {
    const [move, tool, o] = SPECIAL[hit.special];
    if (tool) equip(stage, a, tool);
    // Bannpfeil ohne Schaden: nur schützen
    if (!hit.dmg && move !== 'heilung' && move !== 'schutz') return yield* HERO.schutz(stage, a, b, hit, { look: 'licht' });
    return yield* HERO[move](stage, a, b, hit, { ...o, ...(hit.shots ? { shots: hit.shots } : {}) });
  }
  const kind = HERO[hit.kind] ? hit.kind : 'schlag';
  equip(stage, a, kind);
  return yield* HERO[kind](stage, a, b, hit);
}

/** Einheit läuft von der Seite ins Bild. */
export function* enter(stage, u) {
  u.x = u.dir > 0 ? -30 : stage.W + 30 + u.rig.w / (big(u) ? 2 : 4);
  u.hidden = false;
  yield* glide(stage, u, u.home[0], u.home[1], 'run', 5);
  stage.play(u, 'idle');
}
export function* cheer(stage, u) {
  stage.cheer = stage.t + 60;
  if (u.clips.win) { stage.play(u, 'win'); yield 7; const [x, y] = stage.tip(u); stage.spark(x, y, ['#FFFFFF', '#FFF2B0', '#E0B64A'], 16, { v: 1.8, g: 0.05, life: 16 }); yield 34; } else yield 20;
}
