// App-Zustand im Speicher und in IndexedDB.

import * as db from './db.js';
import { DEFAULT_INVENTORY, DEFAULT_RUCKSACK, REST_DEFAULTS, GYM_EQUIPMENT, DEFAULT_GYM_STEPS } from './plan.js';
import { makeBackup, validateBackup } from './logic/misc.js';

export const KV_KEYS = ['settings', 'ladders', 'exState', 'placement', 'meta', 'active'];

export function defaultSettings() {
  return {
    inventory: DEFAULT_INVENTORY.map((i) => ({ ...i })),
    rucksack: { ...DEFAULT_RUCKSACK },
    rest: { ...REST_DEFAULTS },
    restBySlot: {},
    choices: { home: {}, park: {}, gym: {} }, // „ab jetzt an diesem Ort“: Platz → Übung
    gym: {
      setup: false,
      equipment: Object.fromEntries(Object.keys(GYM_EQUIPMENT).map((k) => [k, true])),
      steps: { ...DEFAULT_GYM_STEPS },
    },
  };
}

function normalizeSettings(x) {
  const d = defaultSettings();
  if (!x || typeof x !== 'object') return d;
  return {
    inventory: Array.isArray(x.inventory) ? x.inventory : d.inventory,
    rucksack: { ...d.rucksack, ...(x.rucksack ?? {}) },
    rest: { ...d.rest, ...(x.rest ?? {}) },
    restBySlot: { ...(x.restBySlot ?? {}) },
    choices: {
      home: { ...(x.choices?.home ?? {}) },
      park: { ...(x.choices?.park ?? {}) },
      gym: { ...(x.choices?.gym ?? {}) },
    },
    gym: {
      setup: !!x.gym?.setup,
      equipment: { ...d.gym.equipment, ...(x.gym?.equipment ?? {}) },
      steps: { ...d.gym.steps, ...(x.gym?.steps ?? {}) },
    },
  };
}

function fresh() {
  return { settings: defaultSettings(), ladders: {}, exState: {}, placement: {}, meta: {}, active: null, sessions: [] };
}

/** Der gesamte Zustand. Nur über save()/addSession() dauerhaft speichern. */
export const S = fresh();

let onError = (e) => console.error(e);
export function setErrorHandler(fn) {
  onError = fn;
}

export async function loadAll() {
  const values = await Promise.all(KV_KEYS.map((k) => db.kvGet(k)));
  const sessions = await db.sessionsAll();
  const [settings, ladders, exState, placement, meta, active] = values;
  Object.assign(S, {
    settings: normalizeSettings(settings),
    ladders: ladders ?? {},
    exState: exState ?? {},
    placement: placement ?? {},
    meta: meta ?? {},
    active: active ?? null,
    sessions: sessions ?? [],
  });
}

export function save(...keys) {
  return Promise.all(keys.map((k) => db.kvSet(k, S[k]))).catch((e) => onError(e));
}

export function addSession(session) {
  S.sessions.push(session);
  return db.sessionPut(session).catch((e) => onError(e));
}

export function exportData(now) {
  const { settings, ladders, exState, placement, meta, active, sessions } = S;
  return makeBackup({ settings, ladders, exState, placement, meta, active, sessions }, now);
}

/** Backup laden: ersetzt alle Daten auf diesem Gerät. */
export async function importData(obj) {
  const r = validateBackup(obj);
  if (!r.ok) return r;
  const d = r.data;
  const kv = {
    settings: normalizeSettings(d.settings),
    ladders: d.ladders,
    exState: d.exState,
    placement: d.placement,
    meta: { ...d.meta, lastBackupAt: r.exportedAt ?? d.meta.lastBackupAt ?? null },
    active: d.active,
  };
  await db.replaceAll(kv, d.sessions);
  Object.assign(S, kv, { sessions: d.sessions });
  return { ok: true };
}

export async function resetAll() {
  await db.replaceAll({}, []);
  Object.assign(S, fresh());
}
