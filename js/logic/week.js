// Woche, Rotation und Einheiten aus dem Nutzerplan bauen (rein). Datenmodell-Entwurf Teil 2.

import { SPLITS, DAY_TYPES, ROLES, DEFAULT_SPLIT, DEFAULT_SKILLS, WEEKDAYS } from '../splits.js';
import {
  LADDERS, EXERCISES, REST_DEFAULTS, optionInfo, optionNeeds, ladderOf, subOptions,
  skillOption, skillDay, PLACES, DEFAULT_PILATES_EQUIPMENT,
} from '../catalog.js';
import { PILATES, PILATES_REST, defaultPilates, planAt } from './pilates.js';

export const SET_SECONDS = 30;
export const WARMUP_MINUTES = 5;

/** Wochenleiste Mo–So aus Krafttagen und Läufen. Einträge: 'kraft' | 'lauf' | null. */
export function suggestWeek(days, runs) {
  const d = Math.max(0, Math.min(7, Math.round(days)));
  const patterns = {
    0: [],
    1: [0],
    2: [0, 3],
    3: [0, 2, 4],
    4: [0, 1, 3, 4],
    5: [0, 1, 2, 3, 4],
    6: [0, 1, 2, 3, 4, 5],
    7: [0, 1, 2, 3, 4, 5, 6],
  };
  const week = Array(7).fill(null);
  for (const i of patterns[d]) week[i] = 'kraft';
  let r = Math.max(0, Math.round(runs));
  // Läufe auf freie Tage, zuerst Samstag, dann rückwärts; nicht direkt vor einem Krafttag, wenn es anders geht.
  const free = [5, 6, 2, 4, 1, 3, 0].filter((i) => !week[i]);
  const good = free.filter((i) => !week[(i + 1) % 7]);
  for (const i of [...good, ...free.filter((x) => !good.includes(x))]) {
    if (!r) break;
    if (!week[i]) {
      week[i] = 'lauf';
      r--;
    }
  }
  return week;
}

export const strengthDays = (week) => (week ?? []).filter((x) => x === 'kraft').length;
export const runDays = (week) => (week ?? []).filter((x) => x === 'lauf').length;

/** Standard-Plan (vor der Einrichtung bzw. nach dem Update). */
export function defaultPlan() {
  return {
    rev: 1,
    setupDone: false,
    split: DEFAULT_SPLIT,
    week: suggestWeek(5, 1),
    minutes: 60,
    focus: 'balanced',
    skills: [...DEFAULT_SKILLS],
    places: ['home', 'park'],
    warmup: true,
    equipment: { home: {}, park: {}, pilates: { ...DEFAULT_PILATES_EQUIPMENT } },
    selection: { home: {}, park: {}, gym: {}, pilates: {} },
    pilates: defaultPilates(),
    game: true,
  };
}

/** Rotation: Krafttage in Reihenfolge mit Termin-Nummer je Tag-Typ. */
export function buildRotation(splitId) {
  const split = SPLITS[splitId] ?? SPLITS[DEFAULT_SPLIT];
  const count = {};
  for (const t of split.types) count[t] = (count[t] ?? 0) + 1;
  const seen = {};
  return split.types.map((type, index) => {
    seen[type] = (seen[type] ?? 0) + 1;
    return { index, type, termin: seen[type], of: count[type], dayId: `${type}-${seen[type]}` };
  });
}

/** Termin-Wechsel (Datenmodell 1.4): index = (cycle · n + (k − 1)) mod Länge. */
export function pickIndex({ pick, termin = 1, of = 1, cycle = 0, len }) {
  if (!len) return -1;
  if (pick === 'rot') return (cycle * of + (termin - 1)) % len;
  return (Number(pick) || 0) % len;
}

/** Ist eine Option am Ort möglich (Ort passt, Geräte vorhanden)? */
export function optionAvailable(id, place, { custom = {}, equipment = {} } = {}) {
  const info = optionInfo(id, custom);
  if (!info || info.hidden) return false;
  if (!(info.places ?? []).includes(place)) return false;
  const eq = equipment?.[place] ?? {};
  return optionNeeds(id, place, custom).every((n) => eq[n] !== false);
}

/** Auswahl einer Rolle am Ort: gespeichert, sonst Vorschlag; nur mögliche Optionen; höchstens 2. */
export function roleOptions(role, place, plan, ctx = {}) {
  const R = ROLES[role];
  if (!R) return [];
  const saved = plan?.selection?.[place]?.[role];
  const base = Array.isArray(saved) && saved.length ? saved : R.opts[place] ?? [];
  let ok = base.filter((id) => optionAvailable(id, place, ctx));
  if (!ok.length) {
    // Fehlt ein Gerät, rückt die nächste Alternative der Untergruppe nach.
    const alt = [...(R.opts[place] ?? []), ...(R.alt?.[place] ?? []), ...subOptions(R.sub, place, ctx.custom)];
    ok = alt.filter((id) => optionAvailable(id, place, ctx)).slice(0, 1);
  }
  return [...new Set(ok)].slice(0, 2);
}

/** Vorgeschlagene Auswahl je Ort (alle Rollen). */
export function defaultSelection(place) {
  const out = {};
  for (const [role, R] of Object.entries(ROLES)) out[role] = [...(R.opts[place] ?? [])];
  return out;
}

/** Hauptskills eines Tag-Typs in der gewählten Reihenfolge. */
export function skillsFor(day, plan) {
  const list = plan?.skills?.length ? plan.skills : DEFAULT_SKILLS;
  return list.filter((s) => skillDay(s) === day);
}

function infoKind(info) {
  return info?.kind === 'skill' ? 'compound' : info?.kind ?? 'compound';
}

/** Sätze nach Schwerpunkt (A11). */
function focusSets(sets, isSkill, focus) {
  const [lo, hi] = sets;
  if (focus === 'muscle') return isSkill ? [lo, lo] : [hi, hi];
  if (focus === 'skills') return isSkill ? [hi, hi] : [lo, lo];
  return [lo, hi];
}

/** Grobe Dauer eines Platzes in Minuten (A10). */
export function slotMinutes(slot, rest = REST_DEFAULTS) {
  const info = optionInfo(slot.option, slot.custom);
  const hold = info?.mode === 'time' ? Math.min(info.range?.[1] ?? 30, 60) : 0;
  const setDur = (hold || SET_SECONDS) * (slot.perSide || info?.perSide ? 2 : 1);
  // Im Supersatz ruht man nur nach dem zweiten Partner; je Partner zählt die halbe Pause plus Wechsel.
  const pause = slot.kind === 'skill' ? rest.skill : slot.group ? rest.superset / 2 + 15 : rest[slot.kind] ?? 120;
  const sets = (slot.sets[0] + slot.sets[1]) / 2;
  return (sets * (setDur + pause)) / 60 + 1;
}

export function unitMinutes(slots, plan, rest = REST_DEFAULTS) {
  const sum = slots.reduce((m, s) => m + slotMinutes(s, rest), 0);
  return sum + (plan?.warmup === false ? 0 : WARMUP_MINUTES);
}

/**
 * Einheit eines Rotations-Eintrags an einem Ort bauen. Die Plätze haben die Form, die
 * resolveSlot und die Workout-Oberfläche kennen: { id, label, group, kind, option, sets, role, sub, prio }.
 */
export function buildUnit(day, place, plan, { cycle = 0, custom = {}, equipment = {}, rest = REST_DEFAULTS } = {}) {
  const pilates = place === PILATES;
  const T = DAY_TYPES[day.type];
  const ctx = { custom, equipment };
  const used = new Set();
  const slots = [];
  const focus = plan?.focus ?? 'balanced';
  for (const raw of T.slots) {
    // Beim Pilates kann ein Skill- oder Leiter-Platz eine Ersatz-Rolle haben (Feld pilates).
    const s = pilates && raw.pilates ? { key: raw.key, label: raw.key.replace(/\D/g, '') || '1', role: raw.pilates, pick: 0, sets: raw.sets, prio: raw.prio, group: raw.group } : raw;
    let option = null;
    let kind;
    const role = s.role ?? null;
    let pickIdx = 0;
    if (s.skillOf !== undefined || s.skill) {
      // Skill-Platz
      let id = s.skill ?? null;
      if (!id) {
        const list = skillsFor(s.skillOf, plan);
        id = list[s.skillPick] ?? null;
        if (!id && s.fallback) id = s.fallback;
      }
      if (!id) continue;
      option = skillOption(id);
      if (used.has(option) || !optionAvailable(option, place, ctx)) continue;
      kind = 'skill';
    } else if (s.opt) {
      option = s.opt;
      if (used.has(option) || !optionAvailable(option, place, ctx)) continue;
      kind = s.kind ?? infoKind(optionInfo(option, custom));
    } else {
      const opts = roleOptions(role, place, plan, ctx);
      if (!opts.length) continue;
      const i = pickIndex({ pick: s.pick, termin: day.termin, of: day.of, cycle, len: opts.length });
      option = opts[i];
      if (used.has(option)) option = opts.find((o) => !used.has(o)) ?? null;
      if (!option) continue;
      pickIdx = opts.indexOf(option);
      kind = infoKind(optionInfo(option, custom));
    }
    used.add(option);
    const info = optionInfo(option, custom);
    slots.push({
      id: `${day.type}-${s.key}`,
      key: s.key,
      label: s.label,
      group: s.group ?? null,
      kind,
      option,
      role,
      roleName: role ? ROLES[role].name : kind === 'skill' ? 'Skill' : info?.name ?? '',
      sub: info?.sub ?? null,
      sets: focusSets(s.sets, kind === 'skill', focus),
      prio: s.prio,
      perSide: !!info?.perSide,
      pickIdx,
    });
  }
  // Supersatz ohne Partner: als Einzelplatz führen.
  for (const x of slots) if (x.group && slots.filter((y) => y.group === x.group).length < 2) x.group = null;
  const at = planAt(plan, place);
  const budget = timeBudget(slots, at, { termin: day.termin, cycle, rest: pilates ? PILATES_REST : rest });
  if (pilates) fitPilates(budget, at);
  return {
    id: day.dayId,
    type: day.type,
    termin: day.termin,
    of: day.of,
    title: `${T.name}${day.of > 1 ? ` · Termin ${day.termin}` : ''}`,
    warmup: pilates ? 'pilates' : T.warmup,
    cooldown: pilates ? 'pilatesAus' : null,
    family: T.family,
    slots: budget.slots,
    dropped: budget.dropped,
    minutes: Math.round(budget.minutes),
  };
}

/** Kürzen nach Zeitbudget (A10): prio 4 weg, bei 30 Min. 1 Skill, prio 3 auf Mindestsätze, prio 3 weg. */
export function timeBudget(slots, plan, { termin = 1, cycle = 0, rest = REST_DEFAULTS } = {}) {
  const limit = (plan?.minutes ?? 60) + 3; // Schätzung: 3 Min. Spielraum
  let cur = slots.map((s) => ({ ...s, sets: [...s.sets] }));
  const dropped = [];
  const total = () => unitMinutes(cur, plan, rest);
  const drop = (pred) => {
    const out = cur.filter(pred);
    if (!out.length) return;
    dropped.push(...out.map((s) => s.id));
    cur = cur.filter((s) => !pred(s));
    for (const x of cur) if (x.group && cur.filter((y) => y.group === x.group).length < 2) x.group = null;
  };
  if ((plan?.minutes ?? 60) <= 30) {
    const skills = cur.filter((s) => s.kind === 'skill');
    if (skills.length > 1) {
      const keep = skills[(cycle + termin - 1) % skills.length];
      drop((s) => s.kind === 'skill' && s !== keep);
    }
  }
  // Einzeln von hinten weglassen, bis es passt (A10).
  const dropLast = (pred) => {
    while (total() > limit) {
      const victim = [...cur].reverse().find(pred);
      if (!victim) return;
      drop((s) => s === victim);
    }
  };
  dropLast((s) => s.prio >= 4);
  if (total() > limit) for (const s of cur) if (s.prio === 3) s.sets = [s.sets[0], s.sets[0]];
  dropLast((s) => s.prio === 3);
  return { slots: cur, dropped, minutes: total() };
}

/**
 * Pilates an die gewählte Dauer anpassen: Passt es auch ohne Nebenübungen nicht, die Sätze von hinten auf 2 kürzen.
 * Bei 45 Min. füllt je Übung ein Satz mehr die Zeit, weil die Skill-Plätze fehlen.
 */
function fitPilates(budget, plan) {
  const total = () => unitMinutes(budget.slots, plan, PILATES_REST);
  for (const s of [...budget.slots].reverse()) if (total() > plan.minutes + 3) s.sets = [2, 2];
  if (plan.minutes >= 45) {
    for (const s of budget.slots) {
      const old = s.sets;
      s.sets = [old[0] + 1, old[1] + 1];
      if (total() > plan.minutes) s.sets = old;
    }
  }
  budget.minutes = total();
}

/** Nächster Rotations-Eintrag nach dem Zeiger. */
export function nextDay(plan, cursor) {
  const rot = buildRotation(plan?.split);
  const c = normalizeCursor(cursor, plan);
  return { ...rot[c.pos % rot.length], cycle: c.cycle };
}

export function normalizeCursor(cursor, plan) {
  const split = plan?.split ?? DEFAULT_SPLIT;
  if (!cursor || cursor.split !== split) return { split, pos: 0, cycle: cursor?.cycle ?? 0 };
  const n = buildRotation(split).length;
  return { split, pos: ((cursor.pos ?? 0) % n + n) % n, cycle: cursor.cycle ?? 0 };
}

/** Zeiger nach einer Einheit: hinter den trainierten Tag (auch beim Vorziehen). */
export function advanceCursor(cursor, plan, doneIndex) {
  const c = normalizeCursor(cursor, plan);
  const n = buildRotation(c.split).length;
  const idx = doneIndex ?? c.pos;
  const next = idx + 1;
  // Ein vorgezogener Tag hinter dem Zeiger, der über das Ende läuft, zählt als neue Runde.
  const wrapped = next >= n || idx < c.pos;
  return { split: c.split, pos: next % n, cycle: c.cycle + (wrapped ? 1 : 0) };
}

/** Wochenvolumen-Vorschau aus dem Plan: harte Sätze je Muskel (Hauptmuskel 1, Hilfsmuskeln ½). */
export function planVolume(plan, place, ctx = {}) {
  const rot = buildRotation(plan?.split);
  const perWeek = Math.max(1, rot.length) ? strengthDays(plan?.week) / rot.length : 1;
  const vol = {};
  for (const d of rot) {
    const u = buildUnit(d, place, plan, ctx);
    for (const s of u.slots) {
      const info = optionInfo(s.option, ctx.custom);
      const muscles = info?.muscles ?? [];
      const n = ((s.sets[0] + s.sets[1]) / 2) * (perWeek || 1);
      muscles.forEach((m, i) => {
        vol[m] = (vol[m] ?? 0) + (i === 0 ? n : n / 2);
      });
      // Pistol zählt zusätzlich als Quadrizeps (A2) – ist schon Hauptmuskel.
    }
  }
  return vol;
}

export { WEEKDAYS, PLACES, EXERCISES };

/** Rollen, die im Split vorkommen (Reihenfolge wie ROLE_ORDER). */
export function rolesInSplit(splitId) {
  const split = SPLITS[splitId] ?? SPLITS[DEFAULT_SPLIT];
  const used = new Set();
  for (const t of split.types) for (const s of DAY_TYPES[t].slots) if (s.role) used.add(s.role);
  return Object.keys(ROLES).filter((r) => used.has(r));
}

/** Alle möglichen Übungen einer Rolle am Ort (Vorschläge zuerst, dann die Untergruppe). */
export function roleCandidates(role, place, ctx = {}) {
  const R = ROLES[role];
  if (!R) return [];
  const list = [...(R.opts[place] ?? []), ...(R.alt?.[place] ?? []), ...subOptions(R.sub, place, ctx.custom ?? {})];
  return [...new Set(list)].filter((id) => optionAvailable(id, place, ctx));
}
