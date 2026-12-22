// App-Zustand im Speicher und in IndexedDB.

import * as db from './db.js';
import { DEFAULT_INVENTORY, DEFAULT_RUCKSACK, REST_DEFAULTS, GYM_EQUIPMENT, DEFAULT_GYM_STEPS, DEFAULT_PILATES_EQUIPMENT, PLACES } from './catalog.js';
import { SPLITS, FOCUS, MINUTES } from './splits.js';
import { makeBackup, validateBackup } from './logic/misc.js';
import { migrate, SCHEMA } from './logic/migrate.js';
import { defaultPlan } from './logic/week.js';
import { normalizePilates } from './logic/pilates.js';
import { BAND_LEVELS } from './logic/loads.js';

export const KV_KEYS = ['settings', 'plan', 'custom', 'notes', 'game', 'ladders', 'exState', 'placement', 'meta', 'active'];

export function defaultSettings() {
  return {
    inventory: DEFAULT_INVENTORY.map((i) => ({ ...i })),
    rucksack: { ...DEFAULT_RUCKSACK },
    rest: { ...REST_DEFAULTS },
    restBySlot: {},
    restByExercise: {},
    bands: BAND_LEVELS.map((_, i) => i + 1), // vorhandene Theraband-Stärken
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
    restByExercise: { ...(x.restByExercise ?? {}) },
    bands: Array.isArray(x.bands) && x.bands.length ? d.bands.filter((n) => x.bands.includes(n)) : d.bands,
    gym: {
      setup: !!x.gym?.setup,
      equipment: { ...d.gym.equipment, ...(x.gym?.equipment ?? {}) },
      steps: { ...d.gym.steps, ...(x.gym?.steps ?? {}) },
    },
  };
}

/** Nutzerplan prüfen und mit Standardwerten auffüllen. */
export function normalizePlan(x) {
  const d = defaultPlan();
  if (!x || typeof x !== 'object') return d;
  const week = Array.isArray(x.week) && x.week.length === 7
    ? x.week.map((v) => (v === 'kraft' || v === 'lauf' ? v : v && v !== 'pause' ? 'kraft' : null))
    : d.week;
  return {
    ...d,
    ...x,
    split: SPLITS[x.split] ? x.split : d.split,
    week,
    minutes: MINUTES.includes(x.minutes) ? x.minutes : d.minutes,
    focus: FOCUS[x.focus] ? x.focus : d.focus,
    skills: Array.isArray(x.skills) ? x.skills.filter((v) => typeof v === 'string') : d.skills,
    places: Array.isArray(x.places) ? x.places.filter((p) => PLACES.includes(p)) : d.places,
    warmup: x.warmup !== false,
    game: x.game !== false,
    equipment: { home: { ...(x.equipment?.home ?? {}) }, park: { ...(x.equipment?.park ?? {}) }, pilates: { ...DEFAULT_PILATES_EQUIPMENT, ...(x.equipment?.pilates ?? {}), matte: true } },
    selection: {
      home: { ...(x.selection?.home ?? {}) },
      park: { ...(x.selection?.park ?? {}) },
      gym: { ...(x.selection?.gym ?? {}) },
      pilates: { ...(x.selection?.pilates ?? {}) },
    },
    pilates: normalizePilates(x.pilates),
  };
}

function fresh() {
  const plan = defaultPlan();
  return {
    settings: defaultSettings(), plan, custom: {}, notes: {}, game: null,
    ladders: {}, exState: {}, placement: {}, meta: { schema: SCHEMA }, active: null, sessions: [],
  };
}

/** Der gesamte Zustand. Nur über save()/addSession() dauerhaft speichern. */
export const S = fresh();

let onError = (e) => console.error(e);
export function setErrorHandler(fn) {
  onError = fn;
}

/** Ergebnis der Migration beim letzten Start (für einen Hinweis). */
export let migratedNow = false;

export async function loadAll() {
  const values = await Promise.all(KV_KEYS.map((k) => db.kvGet(k)));
  const sessions = (await db.sessionsAll()) ?? [];
  const raw = Object.fromEntries(KV_KEYS.map((k, i) => [k, values[i]]));
  raw.sessions = sessions;
  const empty = !sessions.length && KV_KEYS.every((k) => raw[k] == null);
  if (!empty && (raw.meta?.schema ?? 1) < SCHEMA) {
    // Einmalige Umstellung: erst Sicherungskopie, dann alles in einer Transaktion ersetzen.
    await db.kvSet('preMigration', raw);
    const m = migrate(raw);
    const kv = Object.fromEntries(KV_KEYS.map((k) => [k, m[k] ?? null]));
    await db.replaceAll({ ...kv, preMigration: raw }, m.sessions);
    Object.assign(raw, m);
    migratedNow = true;
  }
  const base = fresh();
  Object.assign(S, {
    settings: normalizeSettings(raw.settings),
    plan: empty ? base.plan : normalizePlan(raw.plan),
    custom: raw.custom ?? {},
    notes: raw.notes ?? {},
    game: raw.game ?? null,
    ladders: raw.ladders ?? {},
    exState: raw.exState ?? {},
    placement: raw.placement ?? {},
    meta: { ...(raw.meta ?? {}), schema: SCHEMA },
    active: raw.active ?? null,
    sessions: raw.sessions ?? [],
  });
  if (empty) await save('meta');
}

export function save(...keys) {
  return Promise.all(keys.map((k) => db.kvSet(k, S[k]))).catch((e) => onError(e));
}

export function addSession(session) {
  S.sessions.push(session);
  return db.sessionPut(session).catch((e) => onError(e));
}

export function exportData(now) {
  const data = Object.fromEntries(KV_KEYS.map((k) => [k, S[k]]));
  data.sessions = S.sessions;
  return makeBackup(data, now);
}

/** Nach dem ersten Export nach der Migration wird die Sicherungskopie gelöscht (A21). */
export function dropPreMigration() {
  return db.kvDelete('preMigration').catch(() => {});
}

/** Backup laden: ersetzt alle Daten auf diesem Gerät. */
export async function importData(obj) {
  const r = validateBackup(obj);
  if (!r.ok) return r;
  const d = migrate(r.data);
  const kv = {
    settings: normalizeSettings(d.settings),
    plan: normalizePlan(d.plan),
    custom: d.custom ?? {},
    notes: d.notes ?? {},
    game: d.game ?? null,
    ladders: d.ladders,
    exState: d.exState,
    placement: d.placement,
    meta: { ...d.meta, schema: SCHEMA, lastBackupAt: r.exportedAt ?? d.meta.lastBackupAt ?? null },
    active: d.active,
  };
  await db.replaceAll(kv, d.sessions);
  Object.assign(S, kv, { sessions: d.sessions });
  return { ok: true, migrated: r.format === 1 };
}

export async function resetAll() {
  await db.replaceAll({}, []);
  Object.assign(S, fresh());
}
