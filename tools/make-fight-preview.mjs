// Baut entwuerfe/kampf-animationen.html: eine einzelne HTML-Seite, die die echte Kampfbühne aus js/battle/ zeigt.
// Aufruf: node tools/make-fight-preview.mjs   (nach Änderungen an js/battle/)
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CLASSES, CLASS_ORDER, MONSTER_NAMES, REGIONS } from '../js/game/world.js';
import { TALENTS } from '../js/game/talents.js';
import { ART } from '../js/art.js';
import { KIND_OF_CLASS } from '../js/battle/moves.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const FILES = ['rigs', 'pose', 'clips', 'scenery', 'stage', 'moves', 'player'];

/** ES-Modul in eine Funktion verpacken, damit alles in einer Datei ohne Importe läuft. */
function wrap(name) {
  let src = readFileSync(`${root}js/battle/${name}.js`, 'utf8');
  const out = [];
  src = src.replace(/^import \{([^}]+)\} from '\.\/([\w-]+)\.js';$/gm, (_, list, from) => `const {${list.replace(/ as /g, ': ')}} = M['${from}'];`);
  src = src.replace(/^export \{([^}]+)\};$/gm, (_, list) => { out.push(...list.split(',').map((s) => s.trim())); return ''; });
  src = src.replace(/^export (const|let|class|function\*?|async function) ?(\w+)/gm, (_, kind, id) => { out.push(id); return `${kind} ${id}`; });
  if (/^\s*(import|export)\b/m.test(src)) throw new Error(`${name}: Import oder Export nicht erkannt`);
  return `M['${name}'] = (() => {\n${src}\nreturn { ${out.join(', ')} };\n})();`;
}

const figures = [
  ['stand:bauer-gabel', 'Bauer mit Mistgabel'], ['stand:freibauer', 'Freibauer'], ['stand:knappe', 'Knappe'], ['stand:waffentraeger', 'Waffenträger'],
  ...CLASS_ORDER.flatMap((c) => CLASSES[c].titles.map((t, i) => [`titel:${c}:${i + 1}`, `${t} (${CLASSES[c].name})`])),
  ...CLASS_ORDER.filter((c) => ART.figures[`titel:${c}:2b`]).map((c) => [`titel:${c}:2b`, `${ART.sets[`${c}:2b`]} (${CLASSES[c].name}, neu)`]),
  ['sonder:klingentaenzer', 'Klingentänzer'], ['sonder:runenritter', 'Runenritter'], ['sonder:schattenmagier', 'Schattenmagier'], ['sonder:templer', 'Templer'], ['sonder:waldlaeufer', 'Waldläufer'],
];
const monsters = REGIONS.flatMap((r) => [r.normal, r.elite, r.boss].map((id) => ({ id, scene: r.id, name: `${MONSTER_NAMES[id]} (${r.name})` })));
const KIND = { schlag: 'Schwerthieb', klinge: 'Schattenklinge', zauber: 'Zauber', pfeil: 'Pfeil', schild: 'Schildstoß', faust: 'Faustfolge' };
const moves = [
  ...CLASS_ORDER.map((c) => ({ v: `k:${KIND_OF_CLASS[c]}`, name: `${KIND[KIND_OF_CLASS[c]]} (${CLASSES[c].name})` })),
  ...Object.values(TALENTS).filter((l) => l[1]?.special).map((l) => ({ v: `s:${l[1].fx}`, name: `✦ ${l[1].name}`, dmg: l[1].special === 'attack' })),
];
const html = readFileSync(`${root}entwuerfe/kampf-animationen.vorlage.html`, 'utf8')
  .replace('/*MODULE*/', () => `const M = {};\n${FILES.map(wrap).join('\n')}`)
  .replace('/*DATEN*/', () => `const FIGURES = ${JSON.stringify(figures)};\nconst MONSTERS = ${JSON.stringify(monsters)};\nconst MOVES = ${JSON.stringify(moves)};`);
writeFileSync(`${root}entwuerfe/kampf-animationen.html`, html);
console.log(`entwuerfe/kampf-animationen.html: ${Math.round(html.length / 1024)} KB`);
