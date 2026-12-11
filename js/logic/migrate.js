// Migration der Daten von Version 1.x (Schema 1) auf Schema 2 (rein, idempotent).
// Datenmodell-Entwurf Teil 7. Wird beim Start und beim Import gleich benutzt.
//
// Schema 2: Leiterstufen als feste IDs, Nutzerplan (kv „plan“), eigene Übungen, Notizen,
// Zeiger der Rotation (meta.cursor), Einheiten mit kind/split/dayType.

import { LADDERS, levelOf, isLadderOption, optionInfo } from '../catalog.js';
import { ROLES } from '../splits.js';
import { defaultPlan, defaultSelection, suggestWeek } from './week.js';

export const SCHEMA = 2;

// Stufenreihenfolge des Codes 1.x → Stufen-ID (Version 2).
export const V1_STAGES = {
  hspu: ['pike', 'pike-erhoeht', 'pike-defizit', 'wand-halten', 'wand-negativ', 'wand-teil', 'wand-voll', 'wand-defizit', 'frei'],
  muscleup: ['klimmzug-brust', 'explosiv-huefte', 'stangen-dips', 'negativ', 'band', 'strikt'],
  planche: ['lean', 'frog', 'tuck', 'adv-tuck', 'straddle'],
  lsit: ['tuck', 'ein-bein', 'lsit', 'hoch', 'vsit'],
  dragonflag: ['hollow', 'beinheben', 'tuck-negativ', 'negativ', 'voll'],
  pistol: ['box', 'gegengewicht', 'festhalten', 'frei', 'rucksack'],
  liegestuetz: ['defizit-rucksack', 'archer', 'pseudo-planche'],
  dips: ['stuetz', 'ring-dips', 'rucksack'],
  nordic: ['negativ-abstuetzen', 'negativ-voll', 'teil-hoch', 'voll'],
};

// Plätze der Einheiten A–D in Version 1 → Rolle und Position in der Auswahl.
const V1_SLOT_ROLE = {
  'A-A1': ['druecken', 0], 'A-A2': ['rudern', 0], 'A-B1': ['dips', 0], 'A-B2': ['breite', 1],
  'A-C1': ['trizeps', 0], 'A-C2': ['seitheben', 0],
  'B-2': ['beinbizeps', 0], 'B-3': ['quad-iso', 0], 'B-A1': ['waden', 0], 'B-A2': ['adduktoren', 0], 'B-4': ['rumpf-vorn', 0],
  'C-A1': ['breite', 0], 'C-A2': ['druecken', 1], 'C-B1': ['rudern', 1], 'C-B2': ['hintere-schulter', 0], 'C-C': ['bizeps', 0],
  'D-1': ['quad-einbeinig', 0], 'D-2': ['huefte', 1], 'D-3': ['huefte', 0], 'D-A1': ['waden', 0], 'D-A2': ['rumpf-seite', 0],
  'D-4': ['rumpf-halten', 0],
};
const DAY_TYPE_V1 = { A: 'push', B: 'beine', C: 'pull', D: 'beine' };

const isObj = (x) => x != null && typeof x === 'object' && !Array.isArray(x);
const clone = (x) => (x == null ? x : JSON.parse(JSON.stringify(x)));

/** Alte Stufe (Zahl, Schema 1) → neue Stufen-ID. */
export function v1Stage(ladder, level) {
  const t = V1_STAGES[ladder];
  if (!t) return null;
  const i = Math.min(Math.max(1, Math.round(Number(level)) || 1), t.length) - 1;
  return t[i];
}

/** Neue Stufe (Zahl) zu einer alten Stufe. */
const v1Level = (ladder, level) => (LADDERS[ladder] ? levelOf(ladder, v1Stage(ladder, level)) : level);

/** „dips.2@home“ → „dips/ring-dips@home“; andere Schlüssel bleiben. */
export function v1Key(key) {
  if (typeof key !== 'string') return key;
  const m = key.match(/^([a-z]+)\.(\d+)(@[a-z]+)?$/);
  if (!m || !V1_STAGES[m[1]]) return key;
  return `${m[1]}/${v1Stage(m[1], m[2])}${m[3] ?? ''}`;
}

/** Option-IDs, die es so nicht mehr gibt. */
function v1Option(id, place) {
  if (id === 'ladder:liegestuetz') return place === 'park' ? 'liegestuetz-defizit-barren' : 'liegestuetz-defizit';
  if (id === 'pseudo-planche') return 'ladder:pseudoplanche';
  return id;
}

function convertEntry(e, session) {
  const out = { ...e };
  if (e.ladder && V1_STAGES[e.ladder]) {
    const stage = v1Stage(e.ladder, e.level);
    out.stage = stage;
    out.level = LADDERS[e.ladder] ? levelOf(e.ladder, stage) : e.level;
    out.exKey = v1Key(e.exKey);
    out.baseKey = v1Key(e.baseKey);
    out.testSets = (e.testSets ?? []).map((t) => (t.level != null ? { ...t, level: v1Level(e.ladder, t.level), stage: v1Stage(e.ladder, t.level) } : t));
  }
  if (!out.sub) out.sub = optionInfo(e.ladder ? `ladder:${e.ladder}` : e.baseKey)?.sub ?? null;
  if (session?.unit && V1_SLOT_ROLE[e.slotId]) out.role = V1_SLOT_ROLE[e.slotId][0];
  return out;
}

function buildSelection(settings) {
  const sel = { home: defaultSelection('home'), park: defaultSelection('park'), gym: defaultSelection('gym') };
  for (const place of ['home', 'park', 'gym']) {
    const choices = settings?.choices?.[place] ?? {};
    for (const [slotId, opt] of Object.entries(choices)) {
      const r = V1_SLOT_ROLE[slotId];
      if (!r) continue;
      const [role, pos] = r;
      const id = v1Option(opt, place);
      const info = optionInfo(id);
      if (!info || info.hidden || !(info.places ?? []).includes(place)) continue;
      const list = [...(sel[place][role] ?? ROLES[role].opts[place] ?? [])];
      const other = list.indexOf(id);
      if (other >= 0 && other !== pos) list.splice(other, 1);
      list[Math.min(pos, list.length)] = id;
      sel[place][role] = [...new Set(list.filter(Boolean))].slice(0, 2);
    }
  }
  return sel;
}

/**
 * @param raw { settings, ladders, exState, placement, meta, active, sessions, plan?, custom?, notes? }
 * @returns gleiche Form, Schema 2
 */
export function migrate(raw, now = new Date()) {
  const d = clone(raw ?? {});
  const meta = isObj(d.meta) ? d.meta : {};
  if ((meta.schema ?? 1) >= SCHEMA) {
    return {
      ...d,
      plan: isObj(d.plan) ? d.plan : defaultPlan(),
      custom: isObj(d.custom) ? d.custom : {},
      notes: isObj(d.notes) ? d.notes : {},
      meta,
      sessions: Array.isArray(d.sessions) ? d.sessions : [],
    };
  }

  // a) Leiterstufen
  const ladders = {};
  for (const [k, v] of Object.entries(d.ladders ?? {})) {
    if (V1_STAGES[k] && typeof v === 'number') ladders[k] = v1Stage(k, v);
    else ladders[k] = v;
  }
  if (typeof d.ladders?.liegestuetz === 'number') {
    if (d.ladders.liegestuetz === 2 && !ladders.einarmls) ladders.einarmls = 'archer';
    if (d.ladders.liegestuetz === 3 && !ladders.pseudoplanche) ladders.pseudoplanche = 'huefte';
  }
  if (typeof d.ladders?.dips === 'number') ladders.dips = v1Stage('dips', d.ladders.dips);

  const exState = {};
  for (const [k, v] of Object.entries(d.exState ?? {})) exState[v1Key(k)] = v;

  const placement = {};
  for (const [k, v] of Object.entries(d.placement ?? {})) {
    placement[k] = V1_STAGES[k] && isObj(v) && v.level != null
      ? { ...v, level: v1Level(k, v.level), stage: v1Stage(k, v.level), results: (v.results ?? []).map((r) => (r.level != null ? { ...r, level: v1Level(k, r.level) } : r)) }
      : v;
  }

  // b) Einheiten
  const sessions = (Array.isArray(d.sessions) ? d.sessions : []).map((s) => {
    if (!isObj(s)) return s;
    const kind = s.kind ?? 'strength';
    const out = { ...s, kind, entries: (s.entries ?? []).map((e) => convertEntry(e, s)) };
    if (kind === 'strength' && s.unit && !s.split) {
      out.split = 'ou4';
      out.dayType = s.unit;
      out.family = DAY_TYPE_V1[s.unit] ?? null;
    }
    return out;
  });

  // Vorschläge und Stufen-Log
  const pending = (meta.pending ?? []).map((p) =>
    p.ladder && V1_STAGES[p.ladder]
      ? {
          ...p,
          exKey: v1Key(p.exKey),
          fromLevel: p.fromLevel != null ? v1Level(p.ladder, p.fromLevel) : p.fromLevel,
          toLevel: p.toLevel != null ? v1Level(p.ladder, p.toLevel) : p.toLevel,
          toStage: p.toLevel != null ? v1Stage(p.ladder, p.toLevel) : null,
        }
      : p,
  );
  const levelLog = (meta.levelLog ?? []).map((l) =>
    V1_STAGES[l.ladder]
      ? { ...l, from: v1Level(l.ladder, l.from), to: v1Level(l.ladder, l.to), fromStage: v1Stage(l.ladder, l.from), toStage: v1Stage(l.ladder, l.to) }
      : l,
  );

  // c) + d) Plan mit Auswahl aus dem bisherigen Stand
  const plan = defaultPlan();
  plan.selection = buildSelection(d.settings);
  if (d.settings?.gym?.setup) plan.places = ['home', 'park', 'gym'];
  // Bisheriger Plan A–D läuft nahtlos weiter, bis in „Plan anpassen“ etwas anderes gewählt wird.
  if (Array.isArray(d.sessions) && d.sessions.length) {
    plan.split = 'ou4';
    plan.week = suggestWeek(4, 1);
  }

  // e) Rotation: nahtlos weiter mit A–D, falls in der Einrichtung gewählt
  const order = ['A', 'B', 'C', 'D'];
  const li = order.indexOf(meta.lastUnit);
  const cursor = { split: 'ou4', pos: li < 0 ? 0 : (li + 1) % 4, cycle: 0 };

  // f) Einstellungen: Auswahl wandert in den Plan
  const settings = isObj(d.settings) ? { ...d.settings } : d.settings;
  if (isObj(settings)) delete settings.choices;

  // laufende Einheit
  let active = d.active;
  if (isObj(active) && active.unit && !active.dayType) {
    active = {
      ...active,
      split: 'ou4',
      dayType: active.unit,
      termin: 1,
      of: 1,
      slots: (active.slots ?? []).map((sl) =>
        sl.ladder && V1_STAGES[sl.ladder]
          ? { ...sl, level: v1Level(sl.ladder, sl.level), stage: v1Stage(sl.ladder, sl.level), exKey: v1Key(sl.exKey), baseKey: v1Key(sl.baseKey), maxLevel: LADDERS[sl.ladder]?.stages.length ?? sl.maxLevel }
          : sl,
      ),
    };
  }

  return {
    settings,
    plan,
    custom: {},
    notes: {},
    ladders,
    exState,
    placement,
    meta: { ...meta, pending, levelLog, cursor, schema: SCHEMA, migratedAt: new Date(now).toISOString() },
    active,
    sessions,
  };
}

export const isLadder = isLadderOption;
