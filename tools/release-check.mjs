// Prüfung vor einem Update: spielt im Browser (iPhone-Format) nach, was beim Nutzer passiert.
//   alte Version mit Daten → neue Version wird veröffentlicht → Neustart → offline → Backup → alle Bildschirme.
// Braucht Playwright (nicht im Repo, die App selbst hat keine Abhängigkeiten).
// Aufruf: node tools/release-check.mjs <ordner-der-alten-version> [ausgabe-ordner]
//   Alte Version holen: git archive origin/main | tar -x -C <ordner>
import http from 'node:http';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium, devices } = require(process.env.PLAYWRIGHT ?? 'playwright');
const NEW = fileURLToPath(new URL('..', import.meta.url));
const OLD = resolve(process.argv[2] ?? '');
const OUT = resolve(process.argv[3] ?? '/tmp/ritterreise-release');
if (!process.argv[2] || !existsSync(join(OLD, 'sw.js'))) {
  console.error('Aufruf: node tools/release-check.mjs <ordner-der-alten-version> [ausgabe-ordner]');
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });

// ---------- Server wie GitHub Pages: Unterordner, 10 Minuten Browser-Speicher ----------
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const srv = { root: OLD, broken: null };
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  let f = p.startsWith('/ritterreise/') ? join(srv.root, p.slice('/ritterreise/'.length)) : null;
  if (f && existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!f || !existsSync(f) || (srv.broken && p.endsWith(srv.broken))) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': TYPES[extname(f)] ?? 'application/octet-stream', 'Cache-Control': 'max-age=600' });
  res.end(readFileSync(f));
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const ORIGIN = `http://localhost:${server.address().port}`;
const URL_APP = `${ORIGIN}/ritterreise/`;

const versionOf = (dir) => readFileSync(join(dir, 'js/version.js'), 'utf8').match(/'([^']+)'/)[1];
const [vOld, vNew] = [versionOf(OLD), versionOf(NEW)];
let failed = 0;
const check = (name, ok, info = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '✓' : '✗'} ${name}${info ? `: ${info}` : ''}`);
};

const browser = await chromium.launch();
const { defaultBrowserType, ...iphone } = devices['iPhone 15'];
const problems = [];
const external = [];
async function newContext(opts = {}) {
  const ctx = await browser.newContext({ ...iphone, locale: 'de-DE', timezoneId: 'Europe/Berlin', ...opts });
  ctx.on('request', (r) => { if (!r.url().startsWith(ORIGIN) && !/^(data|blob):/.test(r.url())) external.push(r.url()); });
  return ctx;
}
function watch(page, tag) {
  page.on('pageerror', (e) => problems.push(`${tag}: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_(INTERNET_DISCONNECTED|CONNECTION|FAILED)/.test(m.text())) problems.push(`${tag}: ${m.text()}`); });
}
const appVersion = (page) => page.evaluate(async () => (await import('./js/version.js')).VERSION);
/** Wartet, bis der neue Service Worker läuft und nur noch sein Speicher da ist. */
async function swReady(page, v) {
  for (let i = 0; i < 100; i++) {
    const [state, keys] = await page.evaluate(async () => [(await navigator.serviceWorker.getRegistration())?.active?.state, await caches.keys()]);
    if (state === 'activated' && keys.join() === `ritterreise-${v}`) return true;
    await page.waitForTimeout(200);
  }
  return false;
}
/** Alles, was im Speicher des Handys liegt. */
const stored = (page) => page.evaluate(() => new Promise((ok, no) => {
  const q = indexedDB.open('ritterreise');
  q.onerror = () => no(q.error);
  q.onsuccess = () => {
    const tx = q.result.transaction(['kv', 'sessions']);
    const [k, v, s] = [tx.objectStore('kv').getAllKeys(), tx.objectStore('kv').getAll(), tx.objectStore('sessions').getAll()];
    tx.oncomplete = () => { q.result.close(); ok({ kv: Object.fromEntries(k.result.map((x, i) => [x, v.result[i]])), sessions: s.result }); };
  };
}));
const game = (page) => page.evaluate(async () => {
  const g = (await import('./js/ui/adventure.js')).gameState();
  return JSON.parse(JSON.stringify({
    level: g.level, xp: g.xp, hp: g.hp, gold: g.gold, region: g.region, col: g.col, monster: g.monster, streak: g.streak, gear: g.gear, equipped: g.equipped, bag: g.consumables, materials: g.materials, trades: g.trades, chests: g.chests, name: g.name,
    classes: Object.fromEntries(Object.entries(g.classes).map(([k, c]) => [k, { level: c.level, xp: c.xp, open: c.open, free: c.free, title: c.title, talents: c.branches.flatMap((x) => x.talents.filter((t) => t.rank).map((t) => `${t.key}=${t.rank}`)) }])),
  }));
});
const without = (g) => JSON.stringify({ ...g, name: 0, classes: Object.fromEntries(Object.entries(g.classes).map(([k, c]) => [k, { ...c, title: 0 }])) });
/** Kein Titel darf durch das Update sinken (Reihenfolge der neuen Titelliste). */
const titlesKept = (page, old) => page.evaluate(async (o) => {
  const { CLASSES } = await import('./js/game/world.js');
  const g = (await import('./js/ui/adventure.js')).gameState();
  return Object.entries(o.classes).filter(([, c]) => c.title).map(([k, c]) => ({ text: `${c.title} → ${g.classes[k].title}`, ok: CLASSES[k].titles.indexOf(c.title) >= 0 && g.classes[k].titleIdx - 1 >= CLASSES[k].titles.indexOf(c.title) }));
}, old);

// ---------- Trainingsverlauf mit den echten App-Funktionen erzeugen ----------
/** Trainiert n Tage (jeden 2. Tag Kraft, sonntags Lauf). Läuft in der Seite. */
async function train(page, days, { places = ['home', 'park'], open = false } = {}) {
  const now = Date.now();
  for (let i = days; i >= 0; i--) {
    const at = new Date(now - i * 864e5);
    at.setHours(18, 0, 0, 0);
    if (i === 0) at.setTime(now - 20 * 60e3);
    const last = i === 0;
    if (!last && i % 2) continue;
    if (last && !open) continue;
    await page.clock.setFixedTime(at);
    await page.evaluate(async ({ place, last }) => {
      const st = await import('./js/store.js');
      const se = await import('./js/session.js');
      const { S } = st;
      se.startSession(se.nextRotationDay(), place, false, new Date());
      const slots = S.active.slots;
      for (let i = 0; i < (last ? 2 : slots.length); i++) {
        for (let n = 0; S.active.slots[i].test && n < 4; n++) {
          S.active.slots[i].test.value ||= 8;
          se.submitTest(i);
        }
        const sl = S.active.slots[i];
        const grow = S.sessions.length % 3;
        for (const set of last ? sl.sets.slice(0, 1) : sl.sets) Object.assign(set, { done: true, value: set.value + grow, rir: 2, at: new Date().toISOString() });
      }
      if (last) await st.save('active', 'exState', 'ladders', 'placement', 'meta');
      else {
        se.finishSession(new Date(Date.now() + 45 * 60e3));
        for (const p of [...(S.meta.pending ?? [])]) se.resolvePending(p.id, p.type !== 'max');
      }
    }, { place: places[(i / 2) % places.length | 0], last });
    await page.waitForTimeout(10);
  }
  await page.clock.setFixedTime(new Date(now));
}

const setupPlan = (page, places) => page.evaluate(async (pl) => {
  const st = await import('./js/store.js');
  const { S } = st;
  S.plan = { ...S.plan, places: pl, setupDone: true, game: true, equipment: { home: { seilzug: true, ringe: true, 'ringe-hoch': true, griffe: true, gewichte: true, stuhl: true }, park: { ringe: true, barren: true, stange: true, bank: true }, pilates: S.plan.equipment?.pilates } };
  S.settings.gym = { ...S.settings.gym, setup: true };
  S.notes = { 'ladder:hspu': { text: 'Hände etwas weiter' } };
  await st.save('plan', 'settings', 'notes');
}, places);

// ---------- 1. Alte Version mit Daten ----------
console.log(`\nUpdate ${vOld} → ${vNew}`);
const ctx = await newContext();
const page = await ctx.newPage();
watch(page, 'Update');
await page.goto(URL_APP);
await page.waitForSelector('.page');
check('alte Version ist offline gespeichert', await swReady(page, vOld));
await setupPlan(page, ['home', 'park', 'gym']);
await page.reload();
await train(page, 40, { places: ['home', 'park', 'gym'], open: true });
// Spielstand mit bestandenen Klassenprüfungen, höheren Leiterstufen und gesetzten Talenten
await page.evaluate(async () => {
  const st = await import('./js/store.js');
  const { S } = st;
  const { LADDERS } = await import('./js/catalog.js');
  const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString();
  const stage = (id, n) => { S.ladders[id] = LADDERS[id].stages[n - 1].id; };
  stage('dips', 5); stage('hspu', 5); stage('pistol', 4); stage('muscleup', 4);
  S.game = { ...S.game, startedAt: ago(24 * 30), gates: { ritter: ago(24 * 12), magier: ago(24 * 12), paladin: ago(24 * 12), assassine: ago(24 * 12) }, talentLog: ['dips:0', 'dips:1', 'hspu:0', 'pistol:0', 'muscleup:0'].map((key, i) => ({ key, at: ago(50 - i) })) };
  // Dazu getragene Ausrüstung und Handel. Der Mönch hat das Tor offen, aber noch kein Siegel.
  S.game.gates.moench = ago(24 * 12);
  const { gameState } = await import('./js/ui/adventure.js');
  const by = {};
  for (const x of gameState().gear) (by[x.rarity] ??= []).push(x);
  const same = Object.values(by).sort((a, b) => b.length - a.length)[0] ?? [];
  S.game.trades = [];
  if (same.length > 3) S.game.trades.push({ type: 'swap', ids: same.slice(0, 3).map((x) => x.id), at: ago(40) });
  const sell = gameState().gear[0];
  if (sell) S.game.trades.push({ type: 'sell', id: sell.id, at: ago(39) });
  S.game.equip = Object.fromEntries(gameState().gear.map((x) => [x.slot, x.id]));
  await st.save('ladders', 'game');
});
await page.waitForTimeout(300);
await page.reload();
await page.waitForSelector('.page');
const before = await stored(page);
const gameBefore = await game(page);
check('Testdaten', before.sessions.length > 15 && !!before.kv.active, `${before.sessions.length} Einheiten, eine laufende, Level ${gameBefore.level}`);
const talentsBefore = Object.values(gameBefore.classes).flatMap((c) => c.talents);
check('alter Spielstand hat Ausrüstung und Handel', gameBefore.gear.length > 0 && gameBefore.trades.length > 0, `${gameBefore.gear.length} Teile (${gameBefore.gear.filter((x) => x.set).length} aus Klassensets), ${Object.keys(gameBefore.equipped).length} angelegt, ${gameBefore.trades.length} Tausche`);
check('alter Spielstand hat Titel und Talente', talentsBefore.length >= 3 && Object.values(gameBefore.classes).some((c) => c.title), `${talentsBefore.join(', ')} · ${Object.values(gameBefore.classes).map((c) => c.title).filter(Boolean).join(', ')}`);
const oldBackup = await page.evaluate(async () => JSON.stringify((await import('./js/store.js')).exportData(new Date())));
writeFileSync(join(OUT, 'backup-alt.json'), oldBackup);

// ---------- 2. Neue Version kommt, aber eine Datei fehlt noch ----------
srv.root = NEW;
srv.broken = 'js/ui/home.js';
await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()).catch(() => {}));
await page.waitForTimeout(2500);
await page.reload();
await page.waitForSelector('.page');
check('halb veröffentlichtes Update: alte Version läuft weiter', (await appVersion(page)) === vOld);

// ---------- 3. Update kommt mitten in der Einheit ----------
srv.broken = null;
await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()));
check('neue Version wird im Hintergrund geladen, alter Speicher gelöscht', await swReady(page, vNew));
check('laufende Einheit bleibt dabei offen', await page.locator('.workout').count() === 1);
await page.reload();
await page.waitForSelector('.page');
check('nach dem Neustart läuft die neue Version', (await appVersion(page)) === vNew);
check('laufende Einheit ist noch da', await page.locator('.workout').count() === 1);
const after = await stored(page);
for (const k of Object.keys(before.kv)) {
  // Neu dazu kommt nur game.tree (Stand bei Einführung des neuen Skilltrees).
  const clean = (x) => { if (k !== 'game' || !x) return x; const { tree, ...rest } = x; return rest; };
  const same = JSON.stringify(clean(before.kv[k])) === JSON.stringify(clean(after.kv[k]));
  if (!same) check(`Daten „${k}“ unverändert`, false);
}
check('alle Daten unverändert', JSON.stringify(before.sessions) === JSON.stringify(after.sessions), `${after.sessions.length} Einheiten`);
const gameAfter = await game(page);
check('Spielstand gleich, alle Talente noch da', without(gameBefore) === without(gameAfter), without(gameBefore) === without(gameAfter) ? '' : `${without(gameBefore)}\n → ${without(gameAfter)}`);
const kept = await titlesKept(page, gameBefore);
check('kein Titel ist gesunken', kept.length > 0 && kept.every((x) => x.ok), kept.map((x) => x.text).join(', '));

// ---------- 4. Offline ----------
await ctx.setOffline(true);
const reach = await page.evaluate(() => fetch('/ritterreise/gibt-es-nicht.txt', { cache: 'no-store' }).then(() => true, () => false));
check('Netz ist wirklich aus', !reach);
await page.reload();
await page.waitForSelector('.page');
check('Start ohne Netz', (await appVersion(page)) === vNew);
await page.evaluate(async () => {
  const st = await import('./js/store.js');
  const se = await import('./js/session.js');
  for (const [i, sl] of st.S.active.slots.entries()) if (sl.test) se.skipTest(i);
  for (const sl of st.S.active.slots) for (const s of sl.sets) Object.assign(s, { done: true, rir: 2 });
  await st.save('active');
});
await page.reload();
await page.waitForSelector('.workout');
await page.getByRole('button', { name: 'Einheit beenden' }).click();
await page.locator('#dialog').getByRole('button', { name: 'Speichern' }).click();
await page.waitForTimeout(1500);
check('Einheit ohne Netz beenden', (await stored(page)).sessions.length === before.sessions.length + 1);
check('Kampf-Animation ohne Netz', await page.locator('canvas').count() >= 1);
await page.screenshot({ path: join(OUT, 'offline-bericht.png') });
await page.waitForTimeout(1200);
await page.reload();
await page.waitForSelector('.page');
check('neue Einheit nach Neustart gespeichert', (await stored(page)).sessions.length === before.sessions.length + 1);
await ctx.setOffline(false);
await ctx.close();

// ---------- 5. App kommt nach Stunden wieder in den Vordergrund ----------
const ctx1 = await newContext();
const p1 = await ctx1.newPage();
watch(p1, 'Vordergrund');
await p1.goto(URL_APP);
await swReady(p1, vNew);
const asked = await p1.evaluate(async () => {
  let n = 0;
  const reg = await navigator.serviceWorker.getRegistration();
  const real = reg.update.bind(reg);
  reg.update = () => { n++; return real(); };
  const fire = () => document.dispatchEvent(new Event('visibilitychange'));
  fire();
  const early = n;
  const now = Date.now;
  Date.now = () => now() + 2 * 3600e3;
  fire(); fire();
  return [early, n];
});
check('sucht beim Zurückkehren nach einer neuen Version, höchstens stündlich', asked.join() === '0,1', asked.join());
await ctx1.close();

// ---------- 6. Backup aus der alten Version, frisches Handy ----------
console.log('\nBackup und erster Start');
const ctx2 = await newContext();
const p2 = await ctx2.newPage();
watch(p2, 'Frisch');
await p2.goto(URL_APP);
await p2.waitForSelector('.page');
check('erster Start zeigt die Einrichtung', /Plan einrichten/.test(await p2.locator('main').innerText()));
const imp = await p2.evaluate(async (t) => (await import('./js/store.js')).importData(JSON.parse(t)), oldBackup);
check('Backup aus der alten Version lässt sich laden', imp.ok === true, imp.error ?? '');
await p2.reload();
await p2.waitForSelector('.page');
check('Spielstand aus dem Backup gleich', without(await game(p2)) === without(gameBefore));
check('Titel aus dem Backup erhalten', (await titlesKept(p2, gameBefore)).every((x) => x.ok));
const round = await p2.evaluate(async () => {
  const st = await import('./js/store.js');
  const a = JSON.stringify(st.exportData(new Date(0)).data);
  await st.importData(JSON.parse(JSON.stringify(st.exportData(new Date(0)))));
  const d = JSON.parse(JSON.stringify(st.exportData(new Date(0)).data));
  const b = JSON.parse(a);
  delete d.meta.lastBackupAt; delete b.meta.lastBackupAt;
  return JSON.stringify(b) === JSON.stringify(d);
});
check('Export und Import verlieren nichts', round);
const bad = await p2.evaluate(async () => {
  const st = await import('./js/store.js');
  const n = st.S.sessions.length;
  const r = await st.importData({ app: 'ritterreise', format: 2, data: { sessions: [{ id: 5 }] } });
  return !r.ok && st.S.sessions.length === n;
});
check('kaputtes Backup wird abgelehnt, Daten bleiben', bad);
await ctx2.close();

// ---------- 7. Pilates-Einheit und alle Bildschirme in mehreren Größen ----------
console.log('\nBildschirme');
const SIZES = [['iPhone SE', 375, 667], ['iPhone 15', 393, 852], ['iPhone 15 Pro Max', 430, 932]];
await Promise.all(SIZES.map(async ([name, width, height]) => {
  const c = await newContext({ viewport: { width, height } });
  const p = await c.newPage();
  watch(p, name);
  await p.goto(URL_APP);
  await p.waitForSelector('.page');
  await setupPlan(p, ['home', 'park', 'gym', 'pilates']);
  await p.evaluate(async () => { const st = await import('./js/store.js'); st.S.plan = { ...st.S.plan, pilates: { ...st.S.plan.pilates, setup: true } }; await st.save('plan'); });
  await train(p, 20, { places: ['home', 'pilates', 'gym', 'park'] });
  await p.waitForTimeout(200);
  await p.reload();
  await p.waitForSelector('.page');
  const bad = [];
  const look = async (label) => {
    await p.waitForTimeout(350);
    const r = await p.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const vis = (e) => { const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 ? b : null; };
      const inScroller = (e) => { for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) { const o = getComputedStyle(x).overflowX; if (o === 'auto' || o === 'scroll' || o === 'hidden') return true; } return false; };
      const wide = [...document.querySelectorAll('main *, .tabbar *, #dialog *')].filter((e) => { const b = vis(e); return b && (b.right > w + 1 || b.left < -1) && !inScroller(e); });
      const tiny = [...document.querySelectorAll('button, select')].filter((e) => { const b = vis(e); return b && (b.height < 32 || b.width < 32); });
      const zoom = [...document.querySelectorAll('input:not([type=checkbox]):not([type=file]), select, textarea')].filter((e) => vis(e) && parseFloat(getComputedStyle(e).fontSize) < 16);
      const d = (e) => `${e.tagName.toLowerCase()}.${e.getAttribute('class') ?? ''} „${(e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30)}“`;
      return { scroll: document.documentElement.scrollWidth > w, wide: [...new Set(wide.slice(0, 3).map(d))], tiny: [...new Set(tiny.map(d))].slice(0, 4), zoom: [...new Set(zoom.map(d))].slice(0, 4), empty: document.querySelector('main').innerText.trim().length < 20, undef: /undefined|NaN|\[object/.test(document.body.innerText) };
    });
    if (r.scroll || r.wide.length) bad.push(`${label}: zu breit ${r.wide.join(', ')}`);
    if (r.tiny.length) bad.push(`${label}: kleine Knöpfe ${r.tiny.join(', ')}`);
    if (r.zoom.length) bad.push(`${label}: Schrift unter 16 px, iPhone zoomt beim Antippen: ${r.zoom.join(', ')}`);
    if (r.empty) bad.push(`${label}: leer`);
    if (r.undef) bad.push(`${label}: „undefined“ oder „NaN“ im Text`);
    await p.screenshot({ path: join(OUT, `${name.replace(/ /g, '-')}_${label}.png`), fullPage: true });
  };
  for (const tab of ['training', 'leitern', 'fortschritt', 'abenteuer', 'mehr']) {
    await p.locator(`#tabbar [data-tab="${tab}"]`).click();
    if (tab === 'abenteuer') await p.waitForTimeout(1200);
    const parts = p.locator('main .seg-nav button');
    const n = await parts.count();
    for (let i = 0; i < Math.max(1, n); i++) {
      if (n) await parts.nth(i).click();
      const label = n ? `${tab}-${(await parts.nth(i).innerText()).trim().split(/\s/)[0].toLowerCase()}` : tab;
      await look(label);
      // Alles aufklappen
      const folds = await p.evaluate(() => { const d = [...document.querySelectorAll('main details:not([open])')]; d.forEach((x) => { x.open = true; }); return d.length; });
      if (folds) await look(`${label}-offen`);
    }
  }
  // Skilltree: jede Klasse öffnen, Prüfung zur Klasse ablegen, jedes sichtbare Blatt ansehen
  await p.evaluate(async () => {
    const st = await import('./js/store.js');
    const { LADDERS } = await import('./js/catalog.js');
    const { render } = await import('./js/ui/core.js');
    for (const [id, L] of Object.entries(LADDERS)) if (!id.startsWith('pilates')) st.S.ladders[id] = L.stages.at(-1).id;
    st.S.game = { ...st.S.game, startedAt: new Date(Date.now() - 864e5 * 25).toISOString() };
    render();
  });
  await p.locator('#tabbar [data-tab="abenteuer"]').click();
  await p.locator('main .seg-nav button', { hasText: 'Klassen' }).click();
  await look('baum');
  for (const cls of ['ritter', 'assassine', 'magier', 'bogenschuetze', 'paladin', 'moench']) {
    const gate = p.locator(`[data-id="g:${cls}"]`);
    if (!(await gate.count())) { bad.push(`Skilltree: ${cls} fehlt`); break; }
    await gate.dispatchEvent('click');
    await gate.dispatchEvent('click');
    await look(`pruefung-${cls}`);
    await p.locator('#dialog').getByRole('button', { name: 'Prüfung bestanden' }).click();
    await p.waitForTimeout(500);
    if (await p.locator('#dialog').getByRole('button', { name: 'Schließen' }).count()) { if (cls === 'ritter') await look('neuer-titel'); await p.locator('#dialog').getByRole('button', { name: 'Schließen' }).click(); }
    for (const kind of ['s', 't']) {
      const seal = p.locator(`.st-n[data-id^="${kind}:"]`).first();
      if (!(await seal.count())) { bad.push(`Skilltree ${cls}: kein ${kind === 's' ? 'Siegel' : 'Talent'} nach der Prüfung`); continue; }
      await seal.dispatchEvent('click');
      await p.waitForTimeout(100);
      if (cls === 'ritter') await look(kind === 's' ? 'siegel' : 'talent');
      const go = p.locator('#dialog').getByRole('button', { name: /Prüfung ablegen|Punkt setzen/ });
      if (await go.count()) await go.click();
      else await p.locator('#dialog').getByRole('button', { name: 'Schließen' }).click();
      await p.waitForTimeout(450);
      const rest = p.locator('#dialog').getByRole('button', { name: 'Schließen' });
      if (await rest.count()) await rest.click();
    }
    await look(`klasse-${cls}`);
    await p.getByRole('button', { name: 'Ganzer Baum' }).click();
  }
  const saved = await p.evaluate(async () => { const g = (await import('./js/ui/adventure.js')).gameState(); return Object.values(g.classes).filter((c) => c.open && c.branches.some((x) => x.seals > 0)).length; });
  if (saved !== 6) bad.push(`Skilltree: nur ${saved} von 6 Klassen mit Siegel gespeichert`);
  // Werkstatt des Runenmeisters: Animation bis zum Ring
  await p.evaluate(async () => { window.merged = 0; (await import('./js/ui/runesmith.js')).openRunesmith(0, { onMerge: () => { window.merged += 1; } }); });
  await look('runenmeister');
  await p.getByRole('button', { name: 'Bruchstücke verschmelzen' }).click();
  await p.getByRole('button', { name: 'Siegelring nehmen' }).waitFor({ timeout: 9000 });
  await look('siegelring');
  await p.getByRole('button', { name: 'Siegelring nehmen' }).click();
  if (await p.evaluate(() => window.merged) !== 1 || await p.locator('.rune-shop').count()) bad.push('Runenmeister: Ring nicht genau einmal gespeichert oder Werkstatt bleibt offen');
  // Einheit an jedem Ort öffnen
  for (const place of ['home', 'park', 'gym', 'pilates']) {
    await p.evaluate(async (pl) => {
      const st = await import('./js/store.js');
      const se = await import('./js/session.js');
      const { ui, render } = await import('./js/ui/core.js');
      if (st.S.active) se.discardSession();
      se.startSession(se.nextRotationDay(), pl, false, new Date());
      Object.assign(ui, { tab: 'training', screen: null });
      render();
    }, place);
    await look(`einheit-${place}`);
  }
  check(`${name} (${width} × ${height})`, !bad.length, bad.join('\n    '));
  await c.close();
}));

check('keine Fehlermeldungen', !problems.length, [...new Set(problems)].join('\n    '));
check('keine Anfragen nach außen', !external.length, [...new Set(external)].join(', '));
await browser.close();
server.close();
console.log(failed ? `\n${failed} Prüfungen fehlgeschlagen` : '\nAlles in Ordnung');
process.exit(failed ? 1 : 0);
