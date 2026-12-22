// Baut js/art.js aus entwuerfe/pixel-art/ (Stände, Titel- und Sonderklassen-Sets, Monster, Endbosse, Items, Skizzen).
// Ein Eintrag = { w, h, p: [[farbe, pfad], …] } mit einem SVG-Pfad je Farbe. Aufruf: node tools/make-art.mjs
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const dir = fileURLToPath(new URL('../entwuerfe/pixel-art/', import.meta.url));
const src = (n) => readFileSync(dir + n, 'utf8').replace(/\nif \(typeof module[\s\S]*$/, '');
const bosses = readdirSync(dir).filter((n) => /^endboss(e|_[a-z]+)\.js$/.test(n)).sort().map(src).join('\n');
const titel3 = readdirSync(dir).filter((n) => /^titel3_(?!sets|vorschau)[a-z_]+\.js$/.test(n)).sort().map(src).join('\n'); // neue dritte Titel, je Klasse eine Datei
const code = [src('teile.js'), src('klassen.js'), src('titel.js'), titel3, src('titel3_sets.js'), src('sonder.js'), src('monster.js'), src('drachenburg.js'), bosses, src('skizzen.js')].join('\n')
  + '\n;globalThis.__out = { TEILE, STAENDE, TITEL_SETS, TITEL3_SETS, TITEL5, SONDER_SETS, MONSTER, ITEMS, SKIZZEN, SK_FARBEN, zeichne, figur, PLAETZE };';
const ctx = { document: { getElementById: () => ({}) }, console };
vm.createContext(ctx);
vm.runInContext(code, ctx);
const A = ctx.__out;

function paths(o, crop = true) {
  const H = o.length, W = o[0].length;
  let x0 = 0, y0 = 0, x1 = W - 1, y1 = H - 1;
  if (crop) {
    x0 = W; y0 = H; x1 = -1; y1 = -1;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (o[y][x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const d = new Map();
  for (let y = y0; y <= y1; y++) {
    let x = x0;
    while (x <= x1) {
      const c = o[y][x];
      if (!c) { x++; continue; }
      const a = x;
      while (x <= x1 && o[y][x] === c) x++;
      d.set(c, (d.get(c) ?? '') + `M${a - x0} ${y - y0}h${x - a}v1h-${x - a}z`);
    }
  }
  return { w: x1 - x0 + 1, h: y1 - y0 + 1, p: [...d.entries()] };
}
// Figuren nicht zuschneiden: alle gleich groß (40 × 48), damit sie nebeneinander stehen.
const fig = (teile) => paths(A.figur(teile), false);
const out = { figures: {}, sets: {}, monsters: {}, items: {}, sketches: {} };

const STAND_WITH_GIFT = { bauer: { waffe: 'mistgabel' } };
for (const s of A.STAENDE) out.figures[`stand:${s.id}`] = fig(s.teile);
if (A.TEILE.mistgabel) out.figures['stand:bauer-gabel'] = fig({ ...A.STAENDE[0].teile, ...STAND_WITH_GIFT.bauer });
for (const r of A.TITEL_SETS) {
  const k = r.klasse === 'bogen_a' ? 'bogenschuetze' : r.klasse;
  r.titel.forEach((t, i) => { out.figures[`titel:${k}:${i + 1}`] = fig(t.teile); out.sets[`${k}:${i + 1}`] = t.name; });
}
// Neuer dritter Titel (Skilltree mit 5 Titeln): „2b“, bis die App umnummeriert wird.
for (const n of A.TITEL3_SETS) {
  const k = n.klasse === 'bogen_a' ? 'bogenschuetze' : n.klasse;
  out.figures[`titel:${k}:2b`] = fig(n.teile);
}
// Reihenfolge der fünf Titel im neuen Skilltree: Name und Schlüssel des Bilds (beim Einbau verwenden).
out.titles = Object.fromEntries(Object.entries(A.TITEL5).map(([klasse, liste]) => {
  const k = klasse === 'bogen_a' ? 'bogenschuetze' : klasse;
  return [k, liste.map((t) => ({ name: t.name, figure: `titel:${k}:${t.bild}` }))];
}));
for (const s of A.SONDER_SETS) out.figures[`sonder:${s.id}`] = fig(s.teile);
const UNUSED = new Set(['drache_b', 'moorschleim_a', 'sumpfhexe_a']); // verworfen
for (const m of A.MONSTER.filter((x) => !UNUSED.has(x.id))) out.monsters[m.id] = { name: m.name, ...paths(A.zeichne([m], false, m.W, m.H)) };
for (const it of A.ITEMS) out.items[it.id] = { name: it.name, ...paths(A.zeichne([it], false, it.W, it.H)) };

// Skizzen für das ⓘ (Stufen ohne geprüften Link): Start und Ende.
const SKETCH_KEY = { lsit_hoch: 'lsit/hoch' };
const sketches = {};
for (const sk of A.SKIZZEN) {
  const frame = (w, label) => ({ label, ...paths(A.zeichne([{ name: sk.stufe, farben: A.SK_FARBEN, draw: sk[`${w}_draw`] }], false, 40, 36), false) });
  sketches[SKETCH_KEY[sk.id] ?? sk.id] = { frames: [frame('start', sk.start), frame('ende', sk.ende)] };
}
writeFileSync(fileURLToPath(new URL('../js/sketches.js', import.meta.url)),
  `// Erzeugt mit node tools/make-art.mjs aus entwuerfe/pixel-art/skizzen.js. Nicht von Hand ändern.\nexport const SKETCHES = ${JSON.stringify(sketches)};\n`);
delete out.sketches;
const json = JSON.stringify(out);
writeFileSync(fileURLToPath(new URL('../js/art.js', import.meta.url)),
  `// Erzeugt mit node tools/make-art.mjs aus entwuerfe/pixel-art/. Nicht von Hand ändern.\n// Pixel-Art als SVG-Pfade (ein Pfad je Farbe), eigener Stil, keine fremden Grafiken.\nexport const ART = ${json};\n`);
console.log(`${Object.keys(out.figures).length} Figuren, ${Object.keys(out.monsters).length} Monster, ${Object.keys(out.items).length} Items, ${(json.length / 1024).toFixed(0)} KB`);
console.log('Monster:', Object.keys(out.monsters).join(' '));
console.log('Teile mistgabel?', !!A.TEILE.mistgabel, 'Skizzen:', Object.keys(A.SKIZZEN ?? {}).length);
