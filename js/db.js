// Kleine IndexedDB-Hülle. Daten bleiben nur auf diesem Gerät.

const DB_NAME = 'ritterreise';
const DB_VERSION = 1;
let dbPromise = null;

function open() {
  dbPromise ??= new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
      if (!db.objectStoreNames.contains('sessions')) db.createObjectStore('sessions', { keyPath: 'id' });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('Datenbank blockiert – bitte andere Tabs der App schließen.'));
  });
  return dbPromise;
}

function run(stores, mode, fn) {
  return open().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(stores, mode);
        const res = fn(tx);
        tx.oncomplete = () => resolve(res && 'result' in res ? res.result : undefined);
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('Speichern abgebrochen.'));
      }),
  );
}

export const kvGet = (key) => run('kv', 'readonly', (tx) => tx.objectStore('kv').get(key));
export const kvSet = (key, value) => run('kv', 'readwrite', (tx) => void tx.objectStore('kv').put(value, key));
export const kvDelete = (key) => run('kv', 'readwrite', (tx) => void tx.objectStore('kv').delete(key));
export const sessionsAll = () => run('sessions', 'readonly', (tx) => tx.objectStore('sessions').getAll());
export const sessionPut = (s) => run('sessions', 'readwrite', (tx) => void tx.objectStore('sessions').put(s));

/** Alles in einer Transaktion ersetzen (Import, Zurücksetzen). */
export function replaceAll(kv, sessions) {
  return run(['kv', 'sessions'], 'readwrite', (tx) => {
    const k = tx.objectStore('kv');
    const s = tx.objectStore('sessions');
    k.clear();
    s.clear();
    for (const [key, value] of Object.entries(kv)) if (value != null) k.put(value, key);
    for (const x of sessions) s.put(x);
  });
}
