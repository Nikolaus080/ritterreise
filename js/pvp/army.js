// Turnierplatz – PvP (Abschnitt 14, entwuerfe/pvp-turnier.md): aus Spielstand und Trainingswoche das Heerbanner machen (rein).
// Gemessen wird nur gegen den eigenen Plan: Eine voll geschaffte Woche ist immer WEEK_BUDGET wert, egal ob 3 oder 6 Tage
// geplant sind, und mehr als geplant bringt nichts. Ins Banner kommen keine Sätze, Gewichte, Uhrzeiten oder eigenen Namen.

import { MUSCLES, optionInfo } from '../catalog.js';
import { CLASS_ORDER, CLASS_OF_GROUP, N } from '../game/world.js';
import { TALENTS } from '../game/talents.js';
import { quality } from '../game/engine.js';
import { isRun, isStrength, weekStart, isoWeek } from '../logic/misc.js';
import { entryRecords, isHard } from '../logic/stats.js';
import { buildRotation, buildUnit, strengthDays, normalizeCursor } from '../logic/week.js';

export const BANNER_VERSION = 1;
/** Rohwert einer voll geschafften Woche (vor Qualität, Titel und Sternen). */
export const WEEK_BUDGET = 500;
export const MAX_RUNS = 2;
/** Vorschlag für die Aufstellung, vorne zuerst (Plätze 0–5, je Spalte 2 Figuren). */
export const DEFAULT_FORMATION = ['paladin', 'ritter', 'moench', 'bogenschuetze', 'assassine', 'magier'];

const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;
const weekday = (s) => (new Date(time(s)).getDay() + 6) % 7;
const kindOf = (e) => (e.kind === 'skill' ? 'skill' : e.kind === 'isolation' ? 'isolation' : 'compound');
const zero = () => Object.fromEntries(CLASS_ORDER.map((c) => [c, 0]));

/** Klasse einer Übung = Klasse ihres Hauptmuskels. */
export const classOfMuscles = (muscles) => CLASS_OF_GROUP[MUSCLES[muscles?.[0]]?.group] ?? null;

/** Sätze auf die Klassen verteilen: Hauptgruppe ganz, jede weitere Gruppe halb (wie das Wochenvolumen). */
function addSets(out, muscles, n) {
  const groups = [...new Set((muscles ?? []).map((m) => MUSCLES[m]?.group).filter(Boolean))];
  groups.forEach((g, i) => { out[CLASS_OF_GROUP[g]] += i === 0 ? n : n / 2; });
}

/** Geplante Sätze je Klasse und Gewicht einer Einheit. Es gilt die untere Satzzahl des Plans. */
function unitPlan(day, place, plan, ctx) {
  const sets = zero();
  let weight = 0;
  for (const s of buildUnit(day, place, plan, ctx).slots) {
    addSets(sets, optionInfo(s.option, ctx.custom)?.muscles, s.sets[0]);
    weight += N.xpKind[kindOf(s)] * s.sets[0];
  }
  return { sets, weight };
}

/** Sterne einer Klasse: unter 50 % keiner, ab 50 % ★, 100 % ★★, dazu Ziel übertroffen oder Rekord ★★★. */
export function starsFor(done, planned, beaten = false) {
  if (!(done > 0)) return 0;
  if (!(planned > 0)) return 1; // in dieser Woche gar nicht geplant
  const p = done / planned + 1e-9;
  return p >= 1 ? (beaten ? 3 : 2) : p >= 0.5 ? 1 : 0;
}

/**
 * Trainingswoche → Einheiten mit Zügen und Sternen.
 * @param {Array} sessions ganzer Verlauf (Rekorde brauchen die Vorwochen)
 * @param {object} plan Nutzerplan
 * @param {object} o { week = Datum in der Woche, custom, equipment, cursor }
 * @returns {{ sessions: Array, stars: object }} stars je Klasse: { stars, done, planned }
 */
export function weekMoves(sessions, plan, { week = new Date(), custom = {}, equipment = plan?.equipment ?? {}, cursor = null } = {}) {
  const from = weekStart(week).getTime();
  const end = new Date(from);
  end.setDate(end.getDate() + 7);
  const all = [...(sessions ?? [])].filter((s) => isStrength(s) || isRun(s)).sort((a, b) => time(a) - time(b));
  const past = all.filter((s) => time(s) < from && isStrength(s));
  const now = all.filter((s) => time(s) >= from && time(s) < end.getTime());

  const rot = buildRotation(plan?.split);
  const units = strengthDays(plan?.week);
  const ctx = { custom, equipment, cycle: normalizeCursor(cursor, plan).cycle };
  const dayOf = (s) => rot.find((d) => d.dayId === s?.dayId) ?? null;
  const before = past.filter(dayOf).at(-1);
  let pos = before ? dayOf(before).index + 1 : normalizeCursor(cursor, plan).pos;
  let place = plan?.places?.[0] ?? 'home';

  const out = [];
  const donePlan = zero(); // geplante Sätze der schon gemachten Einheiten
  const done = zero();
  const beaten = {};
  const stars = zero();
  let planned = zero();
  // Wochenplan = gemachte Einheiten + die nächsten der Rotation. So zählt auch eine vorgezogene Einheit als geplant.
  const replan = (n) => {
    planned = { ...donePlan };
    for (let i = n; i < units; i++) {
      const u = unitPlan(rot[(pos + i - n) % rot.length], place, plan, ctx);
      for (const c of CLASS_ORDER) planned[c] += u.sets[c];
    }
  };
  replan(0);

  let count = 0;
  let runs = 0;
  let prev = past.filter((s) => !s.light).flatMap((s) => s.entries ?? []);
  for (const s of now) {
    if (isRun(s)) {
      if (runs++ < MAX_RUNS) out.push({ d: weekday(s), run: true });
      continue;
    }
    const entries = (s.entries ?? []).filter((e) => e.sets?.length);
    if (!entries.length || count >= units) continue; // mehr Einheiten als geplant bringen nichts
    count++;
    const day = dayOf(s) ?? rot[pos % rot.length];
    place = s.location ?? place;
    pos = day.index + 1;
    const u = unitPlan(day, place, plan, ctx);
    for (const c of CLASS_ORDER) donePlan[c] += u.sets[c];
    replan(count);

    let left = u.weight;
    const moves = [];
    for (const e of entries) {
      const cls = classOfMuscles(e.muscles);
      const hard = e.sets.filter(isHard).length;
      if (!cls || !hard) continue;
      const records = entryRecords(e, prev);
      const goal = Number(e.goal) || 0;
      addSets(done, e.muscles, hard);
      if (records.length || (goal > 0 && Math.max(...e.sets.map((x) => Number(x.value) || 0)) > goal)) beaten[cls] = true;
      const w = Math.min(left, N.xpKind[kindOf(e)] * hard);
      left -= w;
      const v = Math.round((WEEK_BUDGET / units) * (w / Math.max(1, u.weight)) * quality(e, records));
      // Eigene Übungen bleiben ohne Kennung: ihr Name ist freier Text.
      const ex = e.optionId && optionInfo(e.optionId) ? e.optionId : null;
      if (v > 0) moves.push({ c: cls, v, ...(ex ? { ex } : {}), ...(records.length ? { r: true } : {}) });
    }
    const up = {};
    for (const c of CLASS_ORDER) {
      const n = starsFor(done[c], planned[c], beaten[c]);
      if (n > stars[c]) { stars[c] = n; up[c] = n; }
    }
    out.push({ d: weekday(s), up, moves });
    if (!s.light) prev = prev.concat(s.entries ?? []);
  }
  return {
    sessions: out,
    stars: Object.fromEntries(CLASS_ORDER.map((c) => [c, { stars: stars[c], done: done[c], planned: planned[c] }])),
  };
}

/** Leiter, deren Spezialattacke die Einheit einsetzt: bereitgelegte, sonst weitester Ast mit Talent 2, sonst weitester Ast. */
function ultimateOf(branches, ready) {
  const usable = branches.filter((b) => TALENTS[b.id]);
  const learned = usable.filter((b) => (b.talents?.[1]?.rank ?? 0) > 0);
  if (ready && learned.some((b) => b.id === ready)) return ready;
  const pool = learned.length ? learned : usable;
  return pool.reduce((a, b) => (!a || b.seals > a.seals ? b : a), null)?.id ?? null;
}

/**
 * Heerbanner einer Woche.
 * @param {object} sim Ergebnis von simulate()
 * @param {Array} sessions ganzer Verlauf
 * @param {object} plan Nutzerplan
 * @param {object} o wie weekMoves, dazu { formation: Klassen vorne zuerst, hero: Sonderklasse, ready: bereitgelegte Leiter, name, paused }
 */
export function armyFromState(sim, sessions, plan, o = {}) {
  const week = weekMoves(sessions, plan, o);
  const want = [...new Set([...(o.formation ?? []), ...DEFAULT_FORMATION])];
  const open = want.filter((c) => sim.classes?.[c]?.open);
  const units = open.map((c, slot) => {
    const tier = sim.classes[c].titleIdx;
    const ult = tier >= 2 ? ultimateOf(sim.classes[c].branches ?? [], o.ready) : null;
    return { c, tier, slot, ...(ult ? { ult } : {}) };
  });
  const heroes = (sim.specials ?? []).map((x) => x.id);
  const hero = heroes.includes(o.hero) ? o.hero : heroes[0] ?? null;
  const lead = units.find((u) => u.ult && u.ult === o.ready)?.c ?? null;
  return {
    v: BANNER_VERSION,
    week: isoWeek(o.week ?? new Date()),
    ...(o.name ? { name: String(o.name) } : {}),
    ...(sim.king ? { king: true } : {}),
    ...(o.paused ? { paused: true } : {}),
    ...(hero ? { hero } : {}),
    ...(lead ? { lead } : {}),
    units,
    sessions: week.sessions,
  };
}
