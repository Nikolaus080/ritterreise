// Schreibt die Liste der JS-Dateien in sw.js neu und setzt die Version (node tools/sw-files.mjs 2.0.0).
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [relative(root, join(d, f)).split(sep).join('/')]));
const version = process.argv[2];
let sw = readFileSync(join(root, 'sw.js'), 'utf8');
const js = walk(join(root, 'js')).sort();
sw = sw.replace(/(\n  'icons\/icon-maskable-512\.png',\n)(?:  'js\/[^']+',\n)+/, `$1${js.map((f) => `  '${f}',\n`).join('')}`);
if (version) {
  sw = sw.replace(/const VERSION = '[^']+';/, `const VERSION = '${version}';`);
  const v = join(root, 'js/version.js');
  writeFileSync(v, readFileSync(v, 'utf8').replace(/VERSION = '[^']+'/, `VERSION = '${version}'`));
  const p = join(root, 'package.json');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/"version": "[^"]+"/, `"version": "${version}"`));
}
writeFileSync(join(root, 'sw.js'), sw);
console.log(`${js.length} JS-Dateien in sw.js${version ? `, Version ${version}` : ''}`);
