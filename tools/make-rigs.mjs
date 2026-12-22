// Baut js/battle/rigs.js aus entwuerfe/pixel-art/: dieselben Figuren und Monster wie js/art.js, aber in Körperteile
// zerlegt (Kopf, Arme, Waffe, Beine …), damit sie sich im Kampf bewegen können. Aufruf: node tools/make-rigs.mjs
// Ohne Bewegung ergibt ein Rig genau das Bild aus js/art.js (geprüft in tests/battle.test.js).
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const dir = fileURLToPath(new URL('../entwuerfe/pixel-art/', import.meta.url));
const src = (n) => readFileSync(dir + n, 'utf8').replace(/\nif \(typeof module[\s\S]*$/, '');
const bosses = readdirSync(dir).filter((n) => /^endboss(e|_[a-z]+)\.js$/.test(n)).sort().map(src).join('\n');
const titel3 = readdirSync(dir).filter((n) => /^titel3_(?!sets|vorschau)[a-z_]+\.js$/.test(n)).sort().map(src).join('\n'); // neue dritte Titel, je Klasse eine Datei
const code = [src('teile.js'), src('klassen.js'), src('titel.js'), titel3, src('titel3_sets.js'), src('sonder.js'), src('monster.js'), src('drachenburg.js'), bosses].join('\n')
  + '\n;globalThis.__out = { TEILE, STAENDE, TITEL_SETS, TITEL3_SETS, SONDER_SETS, MONSTER, HAUT, GRUNDFIGUR, PLAETZE, RAND_X, RAND_Y, FIG_W, FIG_H, marke: () => GELENK, gelenk };';
const ctx = { document: { getElementById: () => ({}) }, console };
vm.createContext(ctx);
vm.runInContext(code, ctx);
const A = ctx.__out;

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%&*+-/:;<=>?@^|~';

// Körperteile der Monster: Name → [Eltern-Teil, Drehpunkt x, y] in Zeichen-Koordinaten.
const R = 'rumpf';
const HUMANOID = { rumpf: [null, 16, 27], kopf: [R, 16, 15], armL: [R, 5, 17], armR: [R, 25, 18], beinL: [null, 12, 27], beinR: [null, 19, 27] };
const WOLF = { rumpf: [null, 23, 28], kopf: [R, 13, 19], kiefer: ['kopf', 7, 20], schwanz: [R, 27, 19], bein1: [null, 15, 28], bein2: [null, 11, 28], bein3: [null, 22, 28], bein4: [null, 25, 26] };
const JOINTS = {
  wolf_a: WOLF, wolf_b: WOLF,
  ork_a: { ...HUMANOID, waffe: ['armR', 27, 10] },
  ork_b: { ...HUMANOID, armR: [R, 25, 18], waffe: ['armR', 26, 14] },
  troll_a: { ...HUMANOID, armL: [R, 4, 15], armR: [R, 27, 18], waffe: ['armR', 26, 26] },
  troll_b: { ...HUMANOID, armL: [R, 4, 15], armR: [R, 28, 15] },
  eis_b: { ...HUMANOID, armL: [R, 4, 15], armR: [R, 28, 15] },
  moorschleim_b: { rumpf: [null, 16, 37], schilf: [R, 23, 18] },
  sumpfhexe_b: { rumpf: [null, 17, 36], kopf: [R, 14, 16], armL: [R, 10, 20], waffe: ['armL', 5, 20] },
  drache_a: { rumpf: [null, 40, 32], hals: [R, 26, 24], kopf: ['hals', 15, 22], kiefer: ['kopf', 13, 24], fluegel: [R, 30, 21], fluegelF: [R, 26, 21], schwanz: [R, 43, 29], bein2: [null, 25, 28], bein4: [null, 41, 30], rauch: ['kopf', 2, 20] },
  drachenburg_a: { rumpf: [null, 17, 38], kopf: [R, 14, 24], flamme: [R, 17, 17], armL: [R, 7, 26], armR: [R, 27, 26] },
  drachenburg_b: { rumpf: [null, 27, 31], hals: [R, 21, 26], kopf: ['hals', 17, 16], kiefer: ['kopf', 13, 16], fluegel: [R, 28, 22], fluegelF: [R, 24, 21], schwanz: [R, 34, 31], bein2: [null, 20, 31], bein4: [null, 33, 31], rauch: ['kopf', 2, 11] },
  wueste_a: { rumpf: [null, 17, 33], kopf: [R, 10, 30], schwanz: [R, 25, 27], schwanz2: ['schwanz', 27, 18], schereH: [R, 7, 32], schereV: [R, 6, 26], beine: [null, 17, 33] },
  wueste_b: { ...HUMANOID, kopf: [R, 15, 13], armL: [R, 7, 16], armR: [R, 24, 16], waffe: ['armL', 6, 25] },
  eis_a: { rumpf: [null, 16, 27], kopf: [R, 15, 15], armL: [R, 10, 18], schwanz: [R, 17, 27], funken: [R, 16, 16] },
  unterwelt_a: { ...HUMANOID, kopf: [R, 15, 11], kiefer: ['kopf', 17, 10], armL: [R, 10, 14], armR: [R, 21, 15], waffe: ['armL', 5, 23] },
  unterwelt_b: { ...HUMANOID, kopf: [R, 15, 14], armL: [R, 7, 16], armR: [R, 24, 16], feuer: ['armL', 3, 20], fluegelL: [R, 9, 15], fluegelR: [R, 22, 15], schwanz: [R, 22, 30] },
  endboss_dorf: { rumpf: [null, 24, 32], kopf: [R, 24, 17], kopfL: [R, 14, 20], kopfR: [R, 33, 20], schwanz: [R, 10, 29], beineH: [null, 24, 26], beinL: [null, 17, 29], beinR: [null, 31, 29] },
  endboss_wald: { rumpf: [null, 22, 28], kopf: [R, 22, 14], armL: [R, 12, 15], armR: [R, 34, 18], waffe: ['armR', 37, 25], trophaee: ['armL', 4, 4], beinL: [null, 17, 28], beinR: [null, 27, 28] },
  endboss_gebirge: { rumpf: [null, 24, 31], kopf: [R, 24, 15], armL: [R, 10, 18], armR: [R, 38, 18], beinL: [null, 20, 31], beinR: [null, 29, 31] },
  endboss_suempfe: { rumpf: [null, 27, 37], kopf: [R, 24, 16], armR: [R, 37, 18], armL: [R, 16, 19], waffe: ['armL', 9, 21], boden: [null, 26, 39], funken: [R, 24, 20] },
  endboss_wueste: { rumpf: [null, 20, 33], kopf: [R, 20, 14], armR: [R, 28, 18], armL: [R, 11, 22], beinL: [null, 16, 33], beinR: [null, 23, 33] },
  endboss_eis: { rumpf: [null, 25, 28], kopf: [R, 23, 14], waffe: [R, 24, 15], beinL: [null, 20, 28], beinR: [null, 31, 28], funken: [R, 24, 16] },
  endboss_unterwelt: { rumpf: [null, 24, 28], kopf: [R, 24, 17], armL: [R, 15, 20], armR: [R, 32, 20], fluegelL: [R, 18, 15], fluegelR: [R, 29, 15], flammen: [null, 24, 40] },
};
// Teile, die links und rechts zugleich gezeichnet werden, teilt eine senkrechte Linie.
const SPLIT = { beine: ['beinL', 'beinR'], arme: ['armL', 'armR'], fluegel: ['fluegelL', 'fluegelR'] };
const SPLIT_X = { endboss_dorf: 24, endboss_wald: 22, endboss_gebirge: 25, endboss_wueste: 20, endboss_eis: 26, endboss_unterwelt: 24 };

// Teile der Spielfigur (alle Teile teilen dieselbe Haltung, siehe teile.js).
const FIG = { rumpf: [null, 15, 27], umhang: [R, 15, 14], kopf: [R, 15, 14], armR: [R, 21, 15], waffe: ['armR', 24, 21], armL: [R, 8, 15], neben: ['armL', 8, 22], beinL: [null, 12, 28], beinR: [null, 18, 28] };
function figPart(platz, rect, x, y, robe) {
  if (platz === 'umhang') return 'umhang';
  if (platz === 'waffe') return 'waffe';
  if (platz === 'nebenhand') return 'neben';
  if (platz === 'kopf') return 'kopf';
  if (platz === 'amulett') return R;
  if (platz === 'koerper' && y < 14) return 'kopf';
  const [rx, ry, rw, rh] = rect;
  if (platz === 'koerper' || platz === 'oberkoerper') {
    if (rx >= 20 && rx + rw <= 26 && ry >= 14 && ry + rh <= 24 && (rx > 20 || rw > 1 || ry < 17)) return 'armR';
    if (rx >= 6 && rx + rw <= 10 && ry >= 14 && ry + rh <= 26) return 'armL';
    if (platz === 'oberkoerper') return R;
  }
  if (platz === 'hose' && robe) return R;
  if (y >= 27) return x <= 15 ? 'beinL' : 'beinR';
  return R;
}

/** Sammelt Pixel je Ebene. Eine Ebene = aufeinanderfolgende Pixel desselben Teils. */
function collect(list, W, H) {
  const layers = [];
  const put = (part, x, y, c) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const k = y * W + x;
    // Vorhandene Ebene desselben Teils weiterbenutzen, wenn darüber nichts an dieser Stelle liegt.
    for (let i = layers.length - 1; i >= 0; i--) {
      if (layers[i].part === part) { layers[i].px.set(k, c); return; }
      if (layers[i].px.has(k)) break;
    }
    layers.push({ part, px: new Map([[k, c]]) });
  };
  list(put);
  return layers;
}

function pack(layers, W, H, joints) {
  const pal = [];
  const names = Object.keys(joints);
  const idx = (c) => { let i = pal.indexOf(c); if (i < 0) { i = pal.length; pal.push(c); } if (i >= CHARS.length) throw new Error('zu viele Farben'); return CHARS[i]; };
  let ground = 0;
  let sx = 0;
  let n = 0;
  const out = layers.map(({ part, px }) => {
    if (!names.includes(part)) throw new Error(`Gelenk fehlt: ${part}`);
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (const [k, c] of px) {
      const x = k % W, y = (k / W) | 0;
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      if (c !== '.') { ground = Math.max(ground, y + 1); sx += x; n++; }
    }
    let d = '';
    let run = 0;
    let last = null;
    const flush = () => { if (last !== null) d += (run > 1 ? run : '') + last; };
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const c = px.get(y * W + x);
      const ch = c === undefined ? '.' : c === '.' ? '_' : idx(c);
      if (ch === last) run++; else { flush(); last = ch; run = 1; }
    }
    flush();
    return [names.indexOf(part), x0, y0, x1 - x0 + 1, d];
  });
  return { w: W, h: H, cx: Math.round(sx / n), g: ground, pal, parts: names.map((k) => [k, joints[k][0] === null ? -1 : names.indexOf(joints[k][0]), joints[k][1], joints[k][2]]), layers: out };
}

function figure(teile) {
  const ox = A.RAND_X, oy = A.RAND_Y;
  const layers = collect((put) => {
    for (const [platz] of A.PLAETZE) {
      const e = platz === 'koerper' ? A.GRUNDFIGUR : teile[platz] ? A.TEILE[teile[platz]] : null;
      if (!e) continue;
      let robe = false;
      e.draw((x, y, w, h) => { if (platz === 'hose' && w >= 9 && y + h > 30) robe = true; });
      e.draw((x0, y0, w, h, c) => {
        const col = c === '.' ? '.' : (e.farben[c] || A.HAUT[c]);
        for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
          const eye = platz === 'koerper' && c === 'E';
          put(eye ? 'auge' : figPart(platz, [x0, y0, w, h], x, y, robe), x + ox, y + oy, col);
        }
      });
    }
  }, A.FIG_W, A.FIG_H);
  const joints = Object.fromEntries([...Object.entries(FIG), ['auge', ['kopf', 17, 9]]].map(([k, [p, x, y]]) => [k, [p, x + ox, y + oy]]));
  return pack(layers, A.FIG_W, A.FIG_H, joints);
}

function monster(m) {
  const joints = { ...JOINTS[m.id], auge: ['kopf' in JOINTS[m.id] ? 'kopf' : R, 0, 0] };
  const mid = SPLIT_X[m.id] ?? 16;
  A.gelenk('rumpf');
  const layers = collect((put) => {
    m.draw((x0, y0, w, h, c) => {
      const tag = A.marke();
      const col = c === '.' ? '.' : (m.farben[c] || A.HAUT[c]);
      for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) {
        let part = c === 'E' && tag === 'kopf' ? 'auge' : tag;
        if (SPLIT[tag] && !joints[tag]) part = SPLIT[tag][x < mid ? 0 : 1];
        put(part, x, y, col);
      }
    });
  }, m.W, m.H);
  return pack(layers, m.W, m.H, joints);
}

const rigs = {};
const STAND = (s) => figure(s.teile);
for (const s of A.STAENDE) rigs[`stand:${s.id}`] = STAND(s);
rigs['stand:bauer-gabel'] = figure({ ...A.STAENDE[0].teile, waffe: 'mistgabel' });
for (const r of A.TITEL_SETS) {
  const k = r.klasse === 'bogen_a' ? 'bogenschuetze' : r.klasse;
  r.titel.forEach((t, i) => { rigs[`titel:${k}:${i + 1}`] = figure(t.teile); });
}
// Neuer dritter Titel (Skilltree mit 5 Titeln): „2b“, bis die App umnummeriert wird.
for (const n of A.TITEL3_SETS) {
  const k = n.klasse === 'bogen_a' ? 'bogenschuetze' : n.klasse;
  rigs[`titel:${k}:2b`] = figure(n.teile);
}
for (const s of A.SONDER_SETS) rigs[`sonder:${s.id}`] = figure(s.teile);
for (const m of A.MONSTER) if (JOINTS[m.id]) rigs[m.id] = monster(m);

mkdirSync(fileURLToPath(new URL('../js/battle/', import.meta.url)), { recursive: true });
const json = JSON.stringify(rigs);
writeFileSync(fileURLToPath(new URL('../js/battle/rigs.js', import.meta.url)),
  `// Erzeugt mit node tools/make-rigs.mjs aus entwuerfe/pixel-art/. Nicht von Hand ändern.\n// Figuren und Monster in Körperteilen: parts = [Name, Eltern, Drehpunkt x, y], layers = [Teil, x, y, Breite, Pixel (Lauflängen)].\nexport const RIGS = ${json};\n`);
console.log(`${Object.keys(rigs).length} Rigs, ${(json.length / 1024).toFixed(0)} KB, Ebenen: ${Object.values(rigs).map((r) => r.layers.length).join(' ')}`);
