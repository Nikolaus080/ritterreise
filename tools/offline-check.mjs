// Offline-Prüfung mit headless Edge/Chrome über das DevTools-Protokoll (nur lokal, keine externen Seiten).
// Der eingebaute Browser von Claude kann keine Service Worker registrieren, deshalb dieses Skript.
// Aufruf: node tools/offline-check.mjs [ausgabe-ordner] → prüft Offline-Start und schreibt offline.png
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('..', import.meta.url));
const outDir = process.argv[2] ?? join(tmpdir(), 'ritterreise-offline');
mkdirSync(outDir, { recursive: true });
const PORT = 8811;
const DBG = 9333;
const EDGE = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = join(outDir, 'edge-profile');
rmSync(profile, { recursive: true, force: true });
mkdirSync(profile, { recursive: true });

const server = spawn(process.execPath, [join(repo, 'tools/serve.mjs'), String(PORT)], { stdio: 'ignore' });
await sleep(800);
const edge = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${DBG}`, `--user-data-dir=${profile}`, '--no-first-run', '--window-size=390,844', 'about:blank'], { stdio: 'ignore' });

let targets;
for (let i = 0; i < 40; i++) {
  try {
    targets = await (await fetch(`http://127.0.0.1:${DBG}/json/list`)).json();
    if (targets.some((t) => t.type === 'page')) break;
  } catch {}
  await sleep(250);
}
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve) => {
    const n = ++id;
    pending.set(n, resolve);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

const report = {};
await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
await send('Page.navigate', { url: `http://localhost:${PORT}/` });
await sleep(2500);
report.online = await evaluate(`(async () => {
  const reg = await navigator.serviceWorker.ready;
  const keys = await caches.keys();
  const n = (await (await caches.open(keys[0])).keys()).length;
  return { sw: reg.active.state, keys, cachedFiles: n, h1: document.querySelector('h1')?.textContent };
})()`);
// Etwas speichern, um Daten nach dem Neustart zu prüfen
report.saveLocation = await evaluate(`(async () => {
  [...document.querySelectorAll('.unit-pick .chip')].find(b => b.textContent === 'C').click();
  await new Promise(r => setTimeout(r, 100));
  [...document.querySelectorAll('button')].find(b => b.textContent === 'Einheit starten').click();
  await new Promise(r => setTimeout(r, 500));
  return document.querySelector('.wk-title strong')?.textContent;
})()`);
await send('Page.reload');
await sleep(1500);
report.controlled = await evaluate('!!navigator.serviceWorker.controller');

server.kill();
await sleep(500);
report.serverDown = await evaluate(`fetch('/sw.js?x=' + Date.now(), { cache: 'no-store' }).then(() => 'erreichbar', () => 'nicht erreichbar')`);
await send('Page.reload', { ignoreCache: true });
await sleep(2000);
report.offline = await evaluate(`(async () => {
  await document.fonts.ready;
  return {
    title: document.title,
    h1: document.querySelector('.wk-title strong')?.textContent ?? document.querySelector('h1')?.textContent,
    cards: document.querySelectorAll('.card').length,
    focus: document.querySelector('.ex.focus h2')?.textContent,
    css: getComputedStyle(document.body).backgroundColor,
    inter: document.fonts.check('16px Inter'),
    cinzelCached: !!(await caches.match('fonts/cinzel-700-latin.woff2')),
  };
})()`);
const shot = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(join(outDir, 'offline.png'), Buffer.from(shot.result.data, 'base64'));
console.log(JSON.stringify(report, null, 2));
const ok = report.online?.sw === 'activated' && report.controlled && report.serverDown === 'nicht erreichbar' && report.offline?.h1;
console.log(ok ? 'OFFLINE OK' : 'OFFLINE FEHLER');
await send('Browser.close').catch(() => {});
ws.close();
edge.kill();
process.exit(ok ? 0 : 1);
