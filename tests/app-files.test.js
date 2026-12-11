// Service Worker und Versionsnummer passen zu den App-Dateien.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative, sep } from 'node:path';
import { VERSION } from '../js/version.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const sw = readFileSync(join(root, 'sw.js'), 'utf8');
const listed = [...sw.matchAll(/^\s+'([^']+)',$/gm)].map((m) => m[1]);

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [relative(root, p).split(sep).join('/')];
  });
}

test('Versionsnummer in sw.js und js/version.js gleich', () => {
  assert.match(sw, new RegExp(`const VERSION = '${VERSION.replace(/\./g, '\\.')}';`));
});

test('jede JS-Datei der App ist im Offline-Speicher', () => {
  for (const f of walk(join(root, 'js'))) assert.ok(listed.includes(f), `${f} fehlt in sw.js`);
});

test('jede Datei im Offline-Speicher existiert', () => {
  for (const f of listed) if (f !== './') assert.ok(existsSync(join(root, f)), `${f} gibt es nicht`);
});

test('keine externen Adressen in App-Dateien', () => {
  // js/links.js enthält nur Ziele für Links, die erst auf Antippen als Navigation öffnen (keine Anfrage der App).
  const files = ['index.html', 'styles.css', 'manifest.webmanifest', 'sw.js', ...walk(join(root, 'js')).filter((f) => f !== 'js/links.js')];
  for (const f of files) {
    const text = readFileSync(join(root, f), 'utf8').replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '');
    assert.doesNotMatch(text, /https?:\/\//, `${f} enthält eine externe Adresse`);
  }
});

test('CSP verbietet fremde Quellen', () => {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  assert.match(html, /Content-Security-Policy" content="default-src 'self';/);
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)/, 'kein Inline-Skript');
  assert.doesNotMatch(html, /\sstyle=/, 'kein Inline-Style');
});

test('Schriften liegen im Repo und sind offline gespeichert', () => {
  for (const f of readdirSync(join(root, 'fonts')).filter((x) => x.endsWith('.woff2'))) {
    assert.ok(listed.includes(`fonts/${f}`), `fonts/${f} fehlt in sw.js`);
    assert.equal(readFileSync(join(root, 'fonts', f)).subarray(0, 4).toString('latin1'), 'wOF2', `${f} ist kein woff2`);
  }
  const css = readFileSync(join(root, 'styles.css'), 'utf8');
  assert.match(css, /url\('fonts\/inter-latin\.woff2'\)/);
  assert.match(css, /url\('fonts\/cinzel-700-latin\.woff2'\)/);
  for (const lic of ['OFL-Inter.txt', 'OFL-Cinzel.txt']) assert.ok(existsSync(join(root, 'fonts', lic)), `${lic} fehlt`);
});

test('Technik-Links: nur https, nur in url/more, kein Code', () => {
  const text = readFileSync(join(root, 'js/links.js'), 'utf8');
  assert.doesNotMatch(text, /\bfetch\(|XMLHttpRequest|import\(/);
  for (const m of text.matchAll(/"(\w+)":\s*"(https?:[^"]*)"/g)) {
    assert.ok(['url', 'more'].includes(m[1]), `Adresse in Feld ${m[1]}`);
    assert.match(m[2], /^https:\/\//, `kein https: ${m[2]}`);
  }
  for (const f of walk(join(root, 'js')).filter((x) => x !== 'js/links.js')) {
    const t = readFileSync(join(root, f), 'utf8');
    assert.doesNotMatch(t, /\bfetch\(|XMLHttpRequest|sendBeacon|new WebSocket/, `${f} macht eine Netz-Anfrage`);
  }
});
