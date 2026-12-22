// Kampfbühne: ein Canvas im Pixelraster der Figuren. Zeichnet Landschaft, Einheiten, Teilchen und Zahlen.
// Abläufe (moves.js) sind Generatoren: jedes yield ist ein Tick (1/15 Sekunde), yield n wartet n Ticks.
// Dieselbe Bühne trägt den Monsterkampf (1 gegen 1) und den Turnierplatz (Heer gegen Heer).
import { RIGS } from './rigs.js';
import { loadRig, enlarge, withWeapon, drawPose, anchor, weaponTip, PAD } from './pose.js';
import { clipsOf, isMonster, isBoss, TPS } from './clips.js';
import { paintScenery, ambient, live, rand } from './scenery.js';

const FONT = {
  0: '01110100011001110101110011000101110', 1: '00100011000010000100001000010001110', 2: '01110100010000100110010001000011111', 3: '01110100010000100110000011000101110',
  4: '00010001100101010010111110001000010', 5: '11111100001111000001000011000101110', 6: '01110100001000011110100011000101110', 7: '11111000010001000100010000100001000',
  8: '01110100011000101110100011000101110', 9: '01110100011000101111000010000101110', '-': '00000000000000011111000000000000000', '+': '00000001000010011111001000010000000',
  '!': '00100001000010000100001000000000100', K: '10001100101010011000101001001010001', R: '11110100011000111110101001001010001', I: '01110001000010000100001000010001110', T: '11111001000010000100001000010000100',
  B: '11110100011000111110100011000111110', L: '10000100001000010000100001000011111', O: '01110100011000110001100011000101110', C: '01110100011000010000100001000101110', E: '11111100001000011110100001000011111', A: '01110100011000111111100011000110001', D: '11110100011000110001100011000111110', N: '10001110011010110011100011000110001', '×': '00000100010101000100010101000100000',
};

export class Stage {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {object} o { scene, width = Zielbreite in Figuren-Pixeln, ratio = Höhe/Breite, still = keine Bewegung }
   */
  constructor(canvas, { scene = 'dorf', width = 172, ratio = 0.62, still = false } = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.want = width;
    this.ratio = ratio;
    this.scene = scene;
    this.still = still;
    this.units = [];
    this.parts = [];
    this.fx = [];
    this.texts = [];
    this.jobs = [];
    this.t = 0;
    this.speed = 1;
    this.shakeT = 0;
    this.stop = 0; // Trefferpause
    this.dark = 0;
    this.darkTo = 0;
    this.r = rand(4711);
    this.sprite = document.createElement('canvas');
    this.sctx = this.sprite.getContext('2d');
    this.resize();
  }

  /** Pixelgröße so wählen, dass jeder Figuren-Pixel eine ganze Zahl echter Bildschirm-Pixel belegt. */
  resize(cssW = this.canvas.parentElement?.clientWidth || 340) {
    this.cssW = cssW;
    const dpr = globalThis.devicePixelRatio || 1;
    const k = Math.max(1, Math.round((cssW * dpr) / this.want));
    const W = Math.max(120, Math.floor((cssW * dpr) / k));
    const H = Math.round(W * this.ratio);
    if (this.W === W && this.k === k) return false;
    const old = this.W;
    this.W = W;
    this.H = H;
    this.k = k;
    this.canvas.width = W;
    this.canvas.height = H;
    this.canvas.style.width = `${(W * k) / dpr}px`;
    this.canvas.style.height = `${(H * k) / dpr}px`;
    this.paint();
    if (old) for (const u of this.units) { u.x = u.home[0] = Math.round((u.home[0] * W) / old); }
    return true;
  }

  /** Bildausschnitt ändern (Endbosse brauchen mehr Platz). */
  frame(width) { if (this.want !== width) { this.want = width; this.resize(this.cssW); } }

  setScene(id) { this.scene = id; this.parts = []; this.paint(); }

  paint() {
    this.bg = document.createElement('canvas');
    this.bg.width = this.W;
    this.bg.height = this.H;
    const s = paintScenery(this.bg.getContext('2d'), this.W, this.H, this.scene);
    this.crowd = s.crowd;
  }

  /** Einheit auf die Bühne: { id = Rig, x, y, dir = 1 nach rechts | −1 nach links, hp = 0…1 } */
  add({ id, x, y, dir = 1, hp = 1, bar = true, big = isBoss(id), barW = big ? 48 : 26, name = '' }) {
    const own = loadRig(id, RIGS);
    if (!own) throw new Error(`Rig fehlt: ${id}`);
    const rig = big ? enlarge(own) : own;
    const u = {
      id, name, rig, base: rig, clips: clipsOf(id), native: isMonster(id) ? -1 : 1, dir, home: [x, y], x, y,
      clip: 'idle', t0: this.t - Math.floor(this.r() * 30), hp, shown: hp, bar, barW, flash: 0, alpha: 1, gone: 0, tint: null, hidden: false, ghost: 0,
    };
    this.units.push(u);
    return u;
  }

  remove(u) { this.units = this.units.filter((x) => x !== u); }

  /** Fremde Waffe in die Hand geben (Rig-Kennung) oder null für die eigene. */
  wield(u, from, offhand = false) {
    u.rig = from === undefined || from === null ? u.base : withWeapon(u.base, from ? loadRig(from, RIGS) : null, { offhand });
  }

  play(u, clip) { u.clip = clip; u.t0 = this.t; }
  clipOf(u) { return u.clips[u.clip] ?? u.clips.idle; }
  poseOf(u) {
    const c = this.clipOf(u);
    let t = this.t - u.t0;
    if (c.loop) t = this.still ? 0 : ((t % 1e6) + 1e6) % 1e6;
    else if (t >= c.len) { if (u.clip === 'ko') t = c.len; else { u.clip = 'idle'; u.t0 = this.t; return this.poseOf(u); } }
    return c.at(t);
  }

  /** Punkt an der Figur in Bühnen-Koordinaten. */
  point(u, part, x, y) {
    const [ax, ay] = anchor(u.rig, this.poseOf(u), part, x, y);
    return [u.x + ax * u.dir * u.native, u.y + ay];
  }
  tip(u) { const [x, y] = weaponTip(u.rig); return this.point(u, u.rig.parts.has('waffe') ? 'waffe' : u.rig.parts.has('armL') ? 'armL' : 'kopf', x, y); }
  /** Mitte des Körpers: Ziel für Treffer. */
  mid(u) {
    const k = u.rig.scale ?? 1;
    return [u.x + (k > 1 ? u.dir * Math.round(u.rig.reach * 0.3) : 0), u.y - Math.round(Math.min(u.rig.h, 42 * k) * (u.rig.h > 30 ? 0.48 : 0.5))];
  }

  // ---------- Effekte ----------
  spark(x, y, cols, n = 10, { v = 2.2, g = 0.12, life = 9, up = 0, size = 1 } = {}) {
    for (let i = 0; i < n; i++) {
      const a = this.r() * Math.PI * 2;
      const s = v * (0.35 + 0.65 * this.r());
      this.parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, g, life: Math.round(life * (0.6 + 0.6 * this.r())), age: 0, cols, size: this.r() < 0.35 ? size + 1 : size });
    }
  }
  dust(x, y, n = 6, col) {
    const path = { dorf: '#DBC59A', wald: '#A8956A', gebirge: '#CFCBC0', suempfe: '#7F8A60', drachenburg: '#8A7476', wueste: '#F7E2AE', eislande: '#FFFFFF', unterwelt: '#5E7A7C', turnier: '#F3DFB6' }[this.scene];
    const c = col ?? path;
    for (let i = 0; i < n; i++) this.parts.push({ x: x + (this.r() - 0.5) * 10, y: y - this.r() * 2, vx: (this.r() - 0.5) * 1.6, vy: -0.3 - this.r() * 0.5, g: 0.02, life: 8 + this.r() * 6, age: 0, cols: [c], size: 2 });
  }
  /** Schwungbogen: Winkel in Grad (0 = rechts, 90 = unten), side spiegelt. */
  arc(x, y, rad, a0, a1, side, cols = ['#FFFFFF', '#CFE6F5', '#9FC8E8'], width = 5, life = 5) {
    this.fx.push({ life, age: 0, draw: (f, age) => {
      const k = age / life;
      const n = Math.ceil((Math.abs(a1 - a0) / 180) * Math.PI * rad * 1.3);
      for (let i = 0; i <= n; i++) {
        const q = i / n;
        if (q < k * 0.8) continue; // Schweif verschwindet von hinten
        const a = ((a0 + (a1 - a0) * q) * Math.PI) / 180;
        const w = Math.max(1, Math.round(width * q * (1 - k * 0.7)));
        for (let j = 0; j < w; j++) f(x + side * Math.cos(a) * (rad - j), y + Math.sin(a) * (rad - j), 1, 1, cols[Math.min(cols.length - 1, Math.floor((j / w) * cols.length + k * 1.2))]);
      }
    } });
  }
  ring(x, y, r0, r1, cols, life = 8, flat = 1) {
    this.fx.push({ life, age: 0, draw: (f, age) => {
      const rad = r0 + (r1 - r0) * Math.sqrt(age / life);
      const n = Math.ceil(rad * 6.5);
      const c = cols[Math.min(cols.length - 1, Math.floor((age / life) * cols.length))];
      for (let i = 0; i < n; i++) { if (age > life * 0.6 && i % 2) continue; const a = (i / n) * Math.PI * 2; f(x + Math.cos(a) * rad, y + Math.sin(a) * rad * flat, age < life / 2 ? 2 : 1, 1, c); }
    } });
  }
  bolt(x, y0, y1, cols = ['#FFFFFF', '#BFE8FF', '#6FB8FF'], life = 7) {
    const make = () => { const p = []; let cx = x + (this.r() - 0.5) * 20; const n = 9; for (let i = 0; i <= n; i++) { const y = y0 + ((y1 - y0) * i) / n; p.push([i === n ? x : cx, y]); cx += (this.r() - 0.5) * 14 + (x - cx) * 0.3; } return p; };
    let path = make();
    this.fx.push({ life, age: 0, draw: (f, age) => {
      if (age % 2 === 0) path = make();
      for (let i = 1; i < path.length; i++) { const [ax, ay] = path[i - 1], [bx, by] = path[i]; const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1); for (let k = 0; k <= n; k++) { const px = ax + ((bx - ax) * k) / n, py = ay + ((by - ay) * k) / n; f(px - 1, py, 3, 1, cols[2]); f(px, py, age < 4 ? 2 : 1, 1, cols[0]); } }
    } });
  }
  /** Zahl oder Wort über einer Einheit. */
  number(u, text, col = '#FFFFFF', big = false) {
    const [x, y] = this.mid(u);
    const s = String(text);
    const same = this.texts.filter((q) => q.u === u && q.age < 10).length;
    this.texts.push({ u, s, x: x - (s.length * 6) / 2, y: y - 12 - same * 9, vy: big ? -1.7 : -1.3, age: 0, life: big ? 24 : 18, col });
  }
  shake(n = 5) { this.shakeT = Math.max(this.shakeT, n); }

  // ---------- Ablauf ----------
  /** Startet einen Ablauf (Generator). Das Versprechen erfüllt sich am Ende. */
  run(gen) {
    return new Promise((done) => { this.jobs.push({ gen, wait: 0, done }); });
  }
  get busy() { return this.jobs.length > 0; }

  step() {
    if (this.stop > 0) { this.stop--; for (const u of this.units) if (u.flash > 0) u.flash--; return; }
    this.t++;
    if (!this.still) for (const p of ambient(this.scene, this.W, this.H, this.r)) this.parts.push({ age: 0, g: 0, cols: [p.c], size: 1, amb: true, ...p });
    for (const j of [...this.jobs]) {
      if (j.wait > 0) { j.wait--; continue; }
      const n = j.gen.next();
      if (n.done) { this.jobs = this.jobs.filter((x) => x !== j); j.done(n.value); } else j.wait = Math.max(0, (n.value ?? 1) - 1);
    }
    for (const p of this.parts) { p.age++; p.x += p.vx + (p.sway ? 0.25 * Math.sin(p.age / 6) : 0); p.y += p.vy; p.vy += p.g; }
    this.parts = this.parts.filter((p) => p.age < p.life && p.y < this.H + 4 && p.x > -20 && p.x < this.W + 40);
    for (const e of this.fx) e.age++;
    this.fx = this.fx.filter((e) => e.age < e.life);
    for (const q of this.texts) { q.age++; if (q.age < 12) { q.y += q.vy; q.vy *= 0.82; } }
    this.texts = this.texts.filter((q) => q.age < q.life);
    if (this.shakeT > 0) this.shakeT--;
    this.dark += (this.darkTo - this.dark) * 0.35;
    for (const u of this.units) {
      if (u.flash > 0) u.flash--;
      u.shown += (u.hp - u.shown) * 0.18;
      if (Math.abs(u.hp - u.shown) < 0.004) u.shown = u.hp;
      if (u.gone > 0 && u.gone < 1) {
        u.gone = Math.min(1, u.gone + 0.05);
        if (!this.still) { const [x, y] = [u.x + (this.r() - 0.5) * 30 * (u.rig.scale ?? 1), u.y - this.r() * 12]; this.parts.push({ x, y, vx: (this.r() - 0.5) * 0.4, vy: -0.7, g: -0.01, life: 16, age: 0, cols: ['#F1EDE4', '#B9B09A', '#6E6A60'], size: 1 }); }
      }
    }
  }

  /** Bis zum Ende vorspulen (Knopf „Überspringen“). */
  finish(limit = 6000) {
    let n = 0;
    while (this.jobs.length && n++ < limit) { this.stop = 0; this.step(); }
    this.parts = []; this.fx = []; this.texts = []; this.shakeT = 0; this.dark = this.darkTo = 0;
    for (const u of this.units) { u.shown = u.hp; u.flash = 0; }
    this.draw();
  }

  drawUnit(u) {
    if (u.hidden || u.gone >= 1) return;
    const { ctx } = this;
    const pose = this.poseOf(u);
    const d = drawPose(u.rig, pose);
    if (this.sprite.width !== d.w || this.sprite.height !== d.h) { this.sprite.width = d.w; this.sprite.height = d.h; }
    const px = d.px;
    if (u.flash > 0) for (let i = 0; i < px.length; i++) { if (px[i]) px[i] = u.flash > 1 ? 0xffffffff : (px[i] & 0x00fefefe) / 2 + 0x7f7f7f + 0xff000000; }
    if (u.gone > 0) for (let i = 0; i < px.length; i++) { if (px[i] && ((Math.imul(i, 2654435761) >>> 24) / 255) < u.gone) px[i] = 0; }
    this.sctx.putImageData(new ImageData(new Uint8ClampedArray(px.buffer), d.w, d.h), 0, 0);
    const flip = u.dir * u.native < 0;
    const x = Math.round(u.x);
    const y = Math.round(u.y);
    // Schatten am Boden
    const lift = Math.max(0, -(pose.root?.y ?? 0));
    const sw = Math.max(5, Math.round(Math.min(26 * (u.rig.scale ?? 1), u.rig.w * 0.34) - lift * 0.4));
    if (u.gone < 0.5) { ctx.fillStyle = 'rgba(20,14,10,.28)'; ctx.fillRect(x - sw, u.ground ?? y - 1, sw * 2, 2); ctx.fillRect(x - sw + 3, (u.ground ?? y - 1) - 1, sw * 2 - 6, 4); }
    ctx.save();
    ctx.globalAlpha = u.alpha;
    if (flip) { ctx.translate(x + d.ox, y - d.oy); ctx.scale(-1, 1); ctx.drawImage(this.sprite, 0, 0); } else ctx.drawImage(this.sprite, x - d.ox, y - d.oy);
    ctx.restore();
  }

  draw() {
    const { ctx, W, H } = this;
    const f = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    const s = this.shakeT > 0 ? [[2, 0], [-2, 1], [1, -1], [-1, 0], [1, 1]][this.shakeT % 5] : [0, 0];
    ctx.drawImage(this.bg, 0, 0);
    if (s[0] || s[1]) { ctx.translate(s[0], s[1]); ctx.drawImage(this.bg, 0, 0); }
    live(this.scene, f, W, H, this.still ? 0 : this.t);
    if (this.crowd) for (const c of this.crowd) { const up = !this.still && (this.cheer > this.t ? (this.t + c.p) % 8 < 4 : (this.t + c.p * 3) % 90 < 4) ? 1 : 0; f(c.x, c.y + 3 - up, 4, 4, c.c); f(c.x + 1, c.y - up, 2, 3, '#E2B087'); f(c.x + 1, c.y - up, 2, 1, c.h); if (up && this.cheer > this.t) { f(c.x - 1, c.y - 1, 1, 3, '#E2B087'); f(c.x + 4, c.y - 1, 1, 3, '#E2B087'); } }
    const part = (p) => {
      if (p.blink && (p.age >> 2) % 3 === 0) return;
      if (p.bird) { const up = (p.age >> 2) % 2; const c = p.c ?? '#3A3A44'; f(p.x, p.y, 1, 1, c); f(p.x - 2, p.y - up, 2, 1, c); f(p.x + 1, p.y - up, 2, 1, c); return; }
      const z = p.size > 1 && p.age > p.life * 0.6 ? p.size - 1 : p.size;
      f(p.x, p.y, p.w ?? z, z, p.cols[Math.min(p.cols.length - 1, Math.floor((p.age / p.life) * p.cols.length))]);
    };
    for (const p of this.parts) if (p.back) part(p);
    if (this.dark > 0.02) { ctx.fillStyle = `rgba(16,10,30,${(this.dark * 0.62).toFixed(3)})`; ctx.fillRect(-4, -4, W + 8, H + 8); }
    for (const e of this.fx) if (e.back) e.draw(f, e.age);
    for (const u of [...this.units].sort((a, b) => a.y + (a.front ? 99 : 0) - b.y - (b.front ? 99 : 0))) this.drawUnit(u);
    for (const e of this.fx) if (!e.back) e.draw(f, e.age);
    for (const p of this.parts) if (!p.back) part(p);
    for (const u of this.units) if (u.bar && !u.hidden && u.gone === 0) this.drawBar(f, u);
    for (const q of this.texts) this.drawText(f, q.s, Math.max(1, Math.min(W - q.s.length * 6 - 1, Math.round(q.x))), Math.max(1, Math.round(q.y)), q.age < 2 ? '#FFFFFF' : q.col);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  drawBar(f, u) {
    const w = u.barW;
    const x = Math.round(u.home[0] - w / 2 + (u.x - u.home[0]));
    const y = Math.max(2, Math.round(u.y - u.rig.ground + (u.rig.top ?? this.topOf(u)) - 7));
    f(x - 1, y - 1, w + 2, 5, '#15181C');
    f(x, y, w, 3, '#4A3A34');
    f(x, y, Math.round(w * u.shown), 3, '#FFF1C4');
    const c = u.dir > 0 ? ['#4FA868', '#2E7D4F'] : ['#D8583E', '#A3342A'];
    const v = Math.round(w * u.hp);
    f(x, y, v, 3, c[1]);
    f(x, y, v, 1, c[0]);
  }
  topOf(u) { let y = 99; for (const l of u.base.layers) if (l.part !== 'waffe' && l.part !== 'schilf') y = Math.min(y, l.y); return (u.rig.top = Math.max(0, y)); }

  drawText(f, s, x, y, col) {
    const each = (fn) => { for (let i = 0; i < s.length; i++) { const g = FONT[s[i]]; if (g) for (let k = 0; k < 35; k++) if (g[k] === '1') fn(x + i * 6 + (k % 5), y + Math.floor(k / 5)); } };
    each((a, b) => f(a - 1, b - 1, 3, 3, '#15181C'));
    each((a, b) => f(a, b, 1, 1, col));
  }

  // ---------- Uhr ----------
  start() {
    if (this.raf) return;
    let last = performance.now();
    let acc = 0;
    const tick = (now) => {
      if (!this.canvas.isConnected) { this.raf = 0; this.onGone?.(); return; }
      this.raf = requestAnimationFrame(tick);
      acc += Math.min(250, now - last) * this.speed;
      last = now;
      const dt = 1000 / TPS;
      if (acc < dt) return;
      while (acc >= dt) { this.step(); acc -= dt; }
      this.draw();
    };
    this.raf = requestAnimationFrame(tick);
  }
  pause() { if (this.raf) cancelAnimationFrame(this.raf); this.raf = 0; }
}
/**
 * Aufstellung für zwei Heere (Turnierplatz): Platz i von bis zu 6 auf einer Seite, side = 1 links | −1 rechts.
 * Drei Spalten, zwei Reihen; Bühne dafür mit width ≈ 340 und ratio ≈ 0.52 anlegen.
 */
export function formation(stage, side, i) {
  const col = i >> 1;
  const row = i % 2;
  const step = Math.min(46, (stage.W / 2 - 60) / 2.4);
  const x = stage.W / 2 - side * (34 + col * step + row * 16);
  return { x: Math.round(x), y: Math.round(stage.H * (row ? 0.93 : 0.7)), dir: side };
}
export { PAD };
