// Persönliche Rekordziele im Gym (Abschnitt 9.4). Rein, ohne DOM.
//
// Leistung eines Satzes = geschätztes 1RM nach Epley aus Last × (1 + (Wdh. + RIR) / 30).
// Bei Dips an der Station und Klimmzug ist die Last Zusatzgewicht + 75 kg Bezugsgewicht (die App kennt
// das Körpergewicht nicht; das Bezugsgewicht macht nur die Abstände vergleichbar).
// Ziel 1 = Startleistung (erste Gym-Einheit der Übung) + Abstand der Erfahrungsstufe. Nach jedem
// geschafften Ziel wird das nächste aus der dann erreichten Leistung neu berechnet. Nach je 2 Zielen
// rückt die Erfahrungsstufe eine weiter (Einsteiger → Fortgeschritten → Erfahren).
// Ziel n geschafft = Siegel n im passenden Ast (gymSeals), höchstens 4.

import { EXERCISES, GYM_RECORD_BRANCH, DEFAULT_GYM_STEPS } from '../catalog.js';
import { isStrength } from './misc.js';

/** Gym-Übung (Options-ID) → Ast (Leiter-ID), Tabelle in 9.4. */
export const GYM_BRANCH = GYM_RECORD_BRANCH;

export const GYM_LEVELS = [
  { id: 'einsteiger', name: 'Einsteiger', step: 0.6, text: 'etwa + 60 % je Ziel' },
  { id: 'fort', name: 'Fortgeschritten', step: 0.25, text: 'etwa + 25 % je Ziel' },
  { id: 'erfahren', name: 'Erfahren', step: 0.1, text: 'etwa + 10 % je Ziel (2–3 Wdh. oder nächste Gewichtsstufe)' },
];
export const DEFAULT_GYM_LEVEL = 'fort';
export const BODY_REF = 75;
export const MAX_GOALS = 4;
const BODY_LIFTS = new Set(['dips-station', 'klimmzug-schulterbreit']);

const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;
const levelIdx = (id) => Math.max(0, GYM_LEVELS.findIndex((l) => l.id === id));
const round1 = (x) => Math.round(x * 10) / 10;

/** Leistung eines Satzes (oder null). */
export function setPerf(id, set) {
  const reps = Number(set?.value) || 0;
  if (reps <= 0) return null;
  const load = (Number(set.kg) || 0) + (BODY_LIFTS.has(id) ? BODY_REF : 0);
  if (load <= 0) return null;
  const rir = Math.min(4, Math.max(0, Number(set.rir) || 0));
  return load * (1 + (reps + rir) / 30);
}

/** Beste Leistung eines Eintrags: { perf, kg, reps, rir } oder null. */
export function entryBest(id, entry) {
  let best = null;
  for (const s of [...(entry?.sets ?? []), ...(entry?.testSets ?? [])]) {
    const p = setPerf(id, s);
    if (p != null && (!best || p > best.perf)) best = { perf: p, kg: Number(s.kg) || 0, reps: Number(s.value) || 0, rir: s.rir ?? null };
  }
  return best;
}

/** Leistungen je Gym-Einheit für eine Übung, älteste zuerst: [{ at, perf, kg, reps, rir }]. */
export function gymHistory(sessions, id) {
  const out = [];
  for (const s of [...(sessions ?? [])].filter((x) => isStrength(x) && x.location === 'gym' && !x.light).sort((a, b) => time(a) - time(b))) {
    let best = null;
    for (const e of s.entries ?? []) {
      if ((e.optionId ?? e.baseKey) !== id) continue;
      const b = entryBest(id, e);
      if (b && (!best || b.perf > best.perf)) best = b;
    }
    if (best) out.push({ at: s.endedAt ?? s.startedAt, ...best });
  }
  return out;
}

/** Ein Ziel als Beispiel-Satz: kg und Wdh. (RIR zählt mit), ausgehend vom zuletzt benutzten Gewicht. */
export function goalSet(id, perf, lastKg = 0) {
  const ex = EXERCISES[id] ?? {};
  const [lo, hi] = ex.range ?? [6, 12];
  const step = DEFAULT_GYM_STEPS[ex.load] ?? 2.5;
  const body = BODY_LIFTS.has(id) ? BODY_REF : 0;
  let kg = Math.max(0, Number(lastKg) || 0);
  const repsAt = (k) => Math.max(1, Math.ceil(30 * (perf / (k + body) - 1) - 1e-9));
  if (kg + body <= 0) kg = step;
  let reps = repsAt(kg);
  for (let guard = 0; reps > hi && guard < 200; guard++) { kg += step; reps = repsAt(kg); }
  if (reps < lo && kg + body > 0) {
    // Ziel liegt unter dem Bereich: leichteres Gewicht vorschlagen, damit es im Bereich bleibt.
    for (let guard = 0; reps < lo && kg - step >= (body ? 0 : step) && guard < 200; guard++) { kg -= step; reps = repsAt(kg); }
  }
  return { kg: round1(kg), reps };
}

/**
 * Stand aller Gym-Rekordziele.
 * @param plan  Nutzerplan; plan.gymLevel = 'einsteiger' | 'fort' | 'erfahren' (Start-Erfahrung)
 * @returns [{ id, name, ladder, history, start, best, reached:[{ n, at, perf }], goal:{ n, perf, kg, reps, from }|null,
 *             levelId, progress }]
 */
export function gymGoals(sessions, plan = {}) {
  const base = levelIdx(plan?.gymLevel ?? DEFAULT_GYM_LEVEL);
  const out = [];
  for (const [id, ladder] of Object.entries(GYM_BRANCH)) {
    const history = gymHistory(sessions, id);
    if (!history.length) {
      out.push({ id, name: EXERCISES[id]?.name ?? id, ladder, history, start: null, best: null, reached: [], goal: null, levelId: GYM_LEVELS[base].id, progress: 0 });
      continue;
    }
    const start = history[0];
    const reached = [];
    let lv = base;
    let from = start.perf;
    let target = from * (1 + GYM_LEVELS[lv].step);
    let best = start;
    for (const h of history.slice(1)) {
      if (h.perf > best.perf) best = h;
      if (reached.length >= MAX_GOALS) continue;
      if (h.perf >= target) {
        reached.push({ n: reached.length + 1, at: h.at, perf: round1(h.perf), kg: h.kg, reps: h.reps });
        lv = Math.min(GYM_LEVELS.length - 1, base + Math.floor(reached.length / 2));
        from = h.perf;
        target = from * (1 + GYM_LEVELS[lv].step);
      }
    }
    const last = history.at(-1);
    const goal = reached.length >= MAX_GOALS ? null : { n: reached.length + 1, perf: round1(target), from: round1(from), ...goalSet(id, target, last.kg) };
    const progress = goal ? Math.max(0, Math.min(1, (last.perf - from) / (target - from))) : 1;
    out.push({ id, name: EXERCISES[id]?.name ?? id, ladder, history, start, best, last, reached, goal, levelId: GYM_LEVELS[lv].id, progress });
  }
  return out;
}

/**
 * Wie viele Rekordziele je Ast geschafft sind (0–4). Ein geschafftes Ziel bricht das Siegel gleicher Nummer.
 * @returns {Record<string, number>} z. B. { einarmls: 2 }
 */
export function gymSeals(sessions, plan = {}) {
  const out = {};
  for (const g of gymGoals(sessions, plan)) {
    if (g.reached.length) out[g.ladder] = Math.max(out[g.ladder] ?? 0, g.reached.length);
  }
  return out;
}
