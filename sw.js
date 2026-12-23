// Service Worker: App-Dateien offline vorhalten. Nur eigene Dateien, keine externen Anfragen.
// Bei jeder Änderung an App-Dateien VERSION erhöhen (gleich wie in js/version.js).

const VERSION = '2.5.1';
const CACHE = `ritterreise-${VERSION}`;

const FILES = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'fonts/inter-latin.woff2',
  'fonts/cinzel-700-latin.woff2',
  'icons/icon.svg',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'js/app.js',
  'js/art.js',
  'js/battle/clips.js',
  'js/battle/moves.js',
  'js/battle/player.js',
  'js/battle/pose.js',
  'js/battle/replay.js',
  'js/battle/rigs.js',
  'js/battle/scenery.js',
  'js/battle/stage.js',
  'js/catalog.js',
  'js/db.js',
  'js/device.js',
  'js/game/engine.js',
  'js/game/skilltree.js',
  'js/game/talents.js',
  'js/game/world.js',
  'js/links.js',
  'js/logic/gymgoals.js',
  'js/logic/history.js',
  'js/logic/loads.js',
  'js/logic/migrate.js',
  'js/logic/misc.js',
  'js/logic/pilates.js',
  'js/logic/placement.js',
  'js/logic/progression.js',
  'js/logic/recovery.js',
  'js/logic/resolve.js',
  'js/logic/rituals.js',
  'js/logic/runs.js',
  'js/logic/stats.js',
  'js/logic/warmup.js',
  'js/logic/week.js',
  'js/plan.js',
  'js/pvp/army.js',
  'js/pvp/battle.js',
  'js/pvp/code.js',
  'js/session.js',
  'js/sketches.js',
  'js/splits.js',
  'js/store.js',
  'js/ui/adventure.js',
  'js/ui/battlefield.js',
  'js/ui/choose.js',
  'js/ui/core.js',
  'js/ui/dialog.js',
  'js/ui/dom.js',
  'js/ui/home.js',
  'js/ui/info.js',
  'js/ui/ladders.js',
  'js/ui/progress.js',
  'js/ui/run.js',
  'js/ui/runesmith.js',
  'js/ui/settings.js',
  'js/ui/setup.js',
  'js/ui/skilltree.js',
  'js/ui/summary.js',
  'js/ui/timers.js',
  'js/ui/workout.js',
  'js/version.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('ritterreise-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    const shell = new URL('index.html', self.registration.scope).href;
    event.respondWith(caches.match(shell).then((hit) => hit || fetch(req)));
    return;
  }
  event.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req)));
});
