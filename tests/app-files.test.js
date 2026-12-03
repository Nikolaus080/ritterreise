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
  const files = ['index.html', 'styles.css', 'manifest.webmanifest', 'sw.js', ...walk(join(root, 'js'))];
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
