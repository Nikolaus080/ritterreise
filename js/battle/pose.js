// Bewegt die Rigs aus rigs.js: Körperteile drehen und verschieben, dann neu im Pixelraster zeichnen und die Kontur ziehen.
// Reine Funktionen ohne DOM. Gedreht wird ohne Glättung, damit jedes Bild echte Pixel-Art im gleichen Raster bleibt.

export const PAD = 34; // Rand um das Rig, damit ausgeholte Waffen Platz haben
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&*+-/:;<=>?@^|~';
const OUTLINE = 0xff1c1815; // #15181C als ABGR
const EMPTY = 0;
// Diese Teile behalten ihren eigenen Winkel, auch wenn der Arm sich dreht (die Hand führt die Waffe).
const FREE = new Set(['waffe', 'neben', 'trophaee', 'feuer']);
// Vorn liegende Teile bekommen eine eigene Kontur, sobald sie sich vom Körper lösen.
const EDGED = new Set(['waffe', 'neben', 'armR', 'armL', 'schwanz2', 'kopfL', 'kopfR']);

const abgr = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (0xff000000 | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
};

const cache = new Map();
/** Entpackt ein Rig (einmal je Kennung). */
export function loadRig(id, rigs) {
  if (cache.has(id)) return cache.get(id);
  const raw = rigs[id];
  if (!raw) return null;
  const pal = raw.pal.map(abgr);
  const layers = raw.layers.map(([part, x, y, w, d]) => {
    const px = [];
    for (const m of d.matchAll(/(\d*)(\D)/g)) {
      const v = m[2] === '.' ? -1 : m[2] === '_' ? -2 : CHARS.indexOf(m[2]);
      for (let i = +m[1] || 1; i > 0; i--) px.push(v);
    }
    return { part: raw.parts[part][0], x, y, w, h: px.length / w, px: Int16Array.from(px) };
  });
  const parts = new Map(raw.parts.map(([name, parent, x, y]) => [name, { name, parent: parent < 0 ? null : raw.parts[parent][0], x, y }]));
  const rig = { id, w: raw.w, h: raw.h, cx: raw.cx, ground: raw.g, pal, layers, parts };
  cache.set(id, rig);
  return rig;
}

/** Farbfelder aufs Doppelte bringen und Treppen an Kanten abrunden (Scale2x), Farben bleiben genau erhalten. */
function twice(l) {
  const at = (x, y) => (x < 0 || y < 0 || x >= l.w || y >= l.h ? -1 : l.px[y * l.w + x]);
  const px = new Int16Array(l.w * l.h * 4);
  for (let y = 0; y < l.h; y++) for (let x = 0; x < l.w; x++) {
    const [p, a, b, c, d] = [at(x, y), at(x, y - 1), at(x + 1, y), at(x - 1, y), at(x, y + 1)];
    const i = 4 * y * l.w + 2 * x;
    px[i] = c === a && c !== d && a !== b ? a : p;
    px[i + 1] = a === b && a !== c && b !== d ? b : p;
    px[i + 2 * l.w] = d === c && d !== b && c !== a ? c : p;
    px[i + 2 * l.w + 1] = b === d && b !== a && d !== c ? d : p;
  }
  return { part: l.part, x: 2 * l.x, y: 2 * l.y, w: 2 * l.w, h: 2 * l.h, px };
}
/**
 * Doppelt so großes Rig für Endbosse, im selben Pixelraster wie die Figuren (die Kontur bleibt 1 Pixel fein).
 * reach = Abstand vom Fußpunkt bis zur Vorderkante des Körpers.
 */
export function enlarge(rig) {
  const key = `${rig.id}×2`;
  if (cache.has(key)) return cache.get(key);
  const layers = rig.layers.map(twice);
  const body = layers.filter((l) => !/waffe|flue|funken|boden|rauch|flammen|trophaee/.test(l.part));
  const out = {
    id: key, scale: 2, w: 2 * rig.w, h: 2 * rig.h, cx: 2 * rig.cx, ground: 2 * rig.ground, pal: rig.pal, layers,
    parts: new Map([...rig.parts].map(([k, p]) => [k, { ...p, x: 2 * p.x, y: 2 * p.y }])),
    reach: 2 * rig.cx - Math.min(...body.map((l) => l.x)),
  };
  cache.set(key, out);
  return out;
}

/** Figur mit fremder Waffe (z. B. Bogen für eine Arm-Übung), Körper bleibt. */
export function withWeapon(rig, other, { offhand = false } = {}) {
  const key = `${rig.id}+${other ? other.id : ''}${offhand ? '+n' : ''}`;
  if (cache.has(key)) return cache.get(key);
  const swap = (part) => part === 'waffe' || (offhand && part === 'neben');
  const layers = [];
  const pal = [...rig.pal];
  const take = (part) => (other ? other.layers.filter((l) => l.part === part) : []).map((l) => ({ ...l, px: l.px.map((v) => (v < 0 ? v : v + rig.pal.length)) }));
  if (other) pal.push(...other.pal);
  let placed = false;
  const kept = rig.layers.filter((l) => !swap(l.part));
  // Waffe liegt hinter dem Körper, vor dem Umhang
  for (const l of kept) {
    if (!placed && l.part !== 'umhang') { layers.push(...take('waffe')); placed = true; }
    layers.push(l);
  }
  if (offhand) layers.push(...take('neben'));
  const out = { ...rig, id: key, pal, layers };
  cache.set(key, out);
  return out;
}

const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
const apply = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
function local(px, py, p, k = 1) {
  const a = (Math.round((p.r ?? 0) / 5) * 5 * Math.PI) / 180;
  const sx = p.sx ?? 1;
  const sy = p.sy ?? 1;
  const c = Math.cos(a);
  const s = Math.sin(a);
  const m = [c * sx, s * sx, -s * sy, c * sy, 0, 0];
  const [qx, qy] = apply(m, px, py);
  m[4] = px + Math.round(k * (p.x ?? 0)) - qx;
  m[5] = py + Math.round(k * (p.y ?? 0)) - qy;
  return m;
}

/** Matrizen aller Teile für eine Haltung. */
export function solve(rig, pose = {}) {
  const out = new Map();
  const k = rig.scale ?? 1; // Verschiebungen wachsen mit der Größe
  const root = local(rig.cx, rig.ground, pose.root ?? {}, k);
  const get = (name) => {
    if (out.has(name)) return out.get(name);
    const part = rig.parts.get(name);
    const p = pose[name] ?? {};
    const base = part.parent ? get(part.parent) : root;
    let m;
    if (FREE.has(name) && part.parent) {
      // Drehpunkt wandert mit dem Arm, gedreht wird relativ zum Rumpf
      const body = part.parent === 'rumpf' ? base : get('rumpf');
      const [hx, hy] = apply(base, part.x, part.y);
      const rot = mul(body, local(part.x, part.y, { ...p, x: 0, y: 0 }));
      const [bx, by] = apply(rot, part.x, part.y);
      m = [rot[0], rot[1], rot[2], rot[3], rot[4] + Math.round(hx - bx) + Math.round(k * (p.x ?? 0)), rot[5] + Math.round(hy - by) + Math.round(k * (p.y ?? 0))];
    } else m = mul(base, local(part.x, part.y, p, k));
    out.set(name, m);
    return m;
  };
  for (const name of rig.parts.keys()) get(name);
  return out;
}

/** Punkt eines Teils (Zeichen-Koordinaten) in der Haltung, relativ zum Fußpunkt der Figur. */
export function anchor(rig, pose, name, x, y) {
  const m = solve(rig, pose).get(rig.parts.has(name) ? name : 'rumpf');
  const [ax, ay] = apply(m, x, y);
  return [Math.round(ax - rig.cx), Math.round(ay - rig.ground)];
}

/** Oberster Punkt der Waffe in Ruhe (Spitze, Stabkopf): Ausgangspunkt für Zauber und Schwung. */
export function weaponTip(rig) {
  if (rig.tip) return rig.tip;
  const hand = rig.parts.get('waffe');
  if (!hand) { const p = rig.parts.get('armL') ?? rig.parts.get('kopf') ?? rig.parts.get('rumpf'); return (rig.tip = [p.x, p.y]); }
  let best = null;
  for (const l of rig.layers) {
    if (l.part !== 'waffe') continue;
    for (let i = 0; i < l.px.length; i++) {
      if (l.px[i] < 0) continue;
      const x = l.x + (i % l.w);
      const y = l.y + ((i / l.w) | 0);
      const d = (x - hand.x) ** 2 + (y - hand.y) ** 2;
      if (y <= hand.y + 2 && (!best || d > best[2])) best = [x, y, d];
    }
  }
  return (rig.tip = best ? [best[0], best[1]] : [hand.x, hand.y]);
}

/**
 * Zeichnet eine Haltung. Ergebnis: { w, h, ox, oy, px } mit px = Uint32 (ABGR); ox/oy = Fußpunkt im Bild.
 */
export function drawPose(rig, pose = {}) {
  const pad = PAD * (rig.scale ?? 1);
  const w = rig.w + 2 * pad;
  const h = rig.h + 2 * pad;
  const g = new Uint32Array(w * h);
  const mats = solve(rig, pose);
  const top = new Set(pose.top ?? []);
  const order = top.size ? [...rig.layers.filter((l) => !top.has(l.part)), ...rig.layers.filter((l) => top.has(l.part))] : rig.layers;
  for (const l of order) {
    const p = pose[l.part];
    if (p?.hide || (pose.hide ?? []).includes(l.part)) continue;
    const m = mats.get(l.part);
    const det = m[0] * m[3] - m[1] * m[2];
    if (Math.abs(det) < 0.02) continue;
    const plain = Math.abs(m[0] - 1) < 1e-6 && Math.abs(m[1]) < 1e-6 && Math.abs(m[2]) < 1e-6 && Math.abs(m[3] - 1) < 1e-6;
    // Umriss des gedrehten Teils
    const cs = [[l.x, l.y], [l.x + l.w, l.y], [l.x, l.y + l.h], [l.x + l.w, l.y + l.h]].map(([x, y]) => apply(m, x, y));
    const wave = p?.wave ? Math.ceil(Math.abs(p.wave)) + 1 : 0;
    const x0 = Math.max(1, Math.floor(Math.min(...cs.map((c) => c[0]))) + pad - wave);
    const x1 = Math.min(w - 2, Math.ceil(Math.max(...cs.map((c) => c[0]))) + pad + wave);
    const y0 = Math.max(1, Math.floor(Math.min(...cs.map((c) => c[1]))) + pad);
    const y1 = Math.min(h - 2, Math.ceil(Math.max(...cs.map((c) => c[1]))) + pad);
    const ia = m[3] / det;
    const ib = -m[1] / det;
    const ic = -m[2] / det;
    const id = m[0] / det;
    const hits = [];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const dx = x - pad + 0.5 - m[4];
      const dy = y - pad + 0.5 - m[5];
      let sx = ia * dx + ic * dy;
      const sy = ib * dx + id * dy;
      if (wave) {
        // Stoff schwingt unten stärker als oben
        const f = Math.max(0, (sy - l.y) / l.h);
        sx -= Math.round(p.wave * f * f * (0.55 + 0.45 * Math.sin(sy * 0.45 - (p.phase ?? 0))));
      }
      const ix = Math.floor(plain ? sx + 1e-4 : sx) - l.x;
      const iy = Math.floor(plain ? sy + 1e-4 : sy) - l.y;
      if (ix < 0 || iy < 0 || ix >= l.w || iy >= l.h) continue;
      const v = l.px[iy * l.w + ix];
      if (v === -1) continue;
      hits.push(y * w + x, v);
    }
    if (EDGED.has(l.part) && !plain) {
      for (let i = 0; i < hits.length; i += 2) {
        if (hits[i + 1] < 0) continue;
        for (const n of [hits[i] - 1, hits[i] + 1, hits[i] - w, hits[i] + w]) if (g[n] !== EMPTY) g[n] = OUTLINE;
      }
    }
    for (let i = 0; i < hits.length; i += 2) g[hits[i]] = hits[i + 1] < 0 ? EMPTY : rig.pal[hits[i + 1]];
  }
  const o = g.slice();
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = y * w + x;
    if (g[i] === EMPTY && (g[i - 1] || g[i + 1] || g[i - w] || g[i + w])) o[i] = OUTLINE;
  }
  return { w, h, ox: rig.cx + pad, oy: rig.ground + pad, px: o };
}

/** Zwischen zwei Haltungen überblenden (Zahlen linear, Schalter vom Anfang). */
export function mix(a, b, f) {
  const out = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const x = a[k];
    const y = b[k];
    if (Array.isArray(x) || Array.isArray(y)) { out[k] = f < 0.5 ? x : y; if (!out[k]) delete out[k]; continue; }
    const p = x ?? {};
    const q = y ?? {};
    const r = {};
    for (const n of new Set([...Object.keys(p), ...Object.keys(q)])) {
      const zero = n === 'sx' || n === 'sy' ? 1 : 0;
      r[n] = typeof (p[n] ?? q[n]) === 'boolean' ? (f < 0.5 ? !!p[n] : !!q[n]) : (p[n] ?? zero) + ((q[n] ?? zero) - (p[n] ?? zero)) * f;
    }
    out[k] = r;
  }
  return out;
}

/** Haltung aus Schlüsselbildern [[Tick, Haltung], …]. */
export function sample(frames, t) {
  if (t <= frames[0][0]) return frames[0][1];
  for (let i = 1; i < frames.length; i++) {
    if (t <= frames[i][0]) {
      const [t0, a] = frames[i - 1];
      const [t1, b] = frames[i];
      return mix(a, b, (t - t0) / (t1 - t0));
    }
  }
  return frames[frames.length - 1][1];
}
