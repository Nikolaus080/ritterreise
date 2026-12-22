// Auswertung (rein): Wochenvolumen, Rekorde, Verlauf je Übung, Monatsrückblick. PROJEKTPLAN Abschnitt 8.

import { MUSCLES, LADDERS, levelOf } from '../catalog.js';
import { fmtLoad } from './loads.js';
import { weekStart, isStrength, isRun } from './misc.js';

export const BAND = [10, 20];
const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;
const byTime = (a, b) => time(a) - time(b);

/** Harter Satz: RIR ≤ 3 (ohne Angabe zählt er). Aufwärm- und Testsätze stehen nicht in sets. */
export const isHard = (set) => set?.rir == null || Number(set.rir) <= 3;

/** Harte Sätze je Muskel in einer Woche (Mo–So): Hauptmuskel 1, Hilfsmuskeln ½. */
export function weeklyVolume(sessions, date) {
  const start = weekStart(date).getTime();
  const end = start + 7 * 864e5;
  const vol = Object.fromEntries(Object.keys(MUSCLES).map((m) => [m, 0]));
  for (const s of sessions ?? []) {
    if (!isStrength(s)) continue;
    const t = time(s);
    if (t < start || t >= end) continue;
    for (const e of s.entries ?? []) {
      const n = (e.sets ?? []).filter(isHard).length;
      if (!n) continue;
      (e.muscles ?? []).forEach((m, i) => {
        if (m in vol) vol[m] += i === 0 ? n : n / 2;
      });
    }
  }
  return vol;
}

/** Wochen-Summen (alle Muskeln) der letzten n Wochen, älteste zuerst. */
export function volumeWeeks(sessions, now, n = 12, pauses = []) {
  const out = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(weekStart(now));
    d.setDate(d.getDate() - 7 * i);
    const v = weeklyVolume(sessions, d);
    const t = d.getTime();
    const paused = pauses.some((p) => Date.parse(p.startedAt) < t + 7 * 864e5 && (!p.endedAt || Date.parse(p.endedAt) > t));
    out.push({ week: d.toISOString(), total: Object.values(v).reduce((a, b) => a + b, 0), vol: v, paused });
  }
  return out;
}

/** Bandstatus: 'unter' | 'im' | 'ueber' */
export const bandState = (v) => (v < BAND[0] ? 'unter' : v > BAND[1] ? 'ueber' : 'im');

/** Geschätztes 1RM (Epley) aus kg, Wdh. und RIR; nur wenn Wdh. + RIR ≤ 10. */
export function e1rm(kg, reps, rir = 0) {
  const k = Number(kg);
  const r = Number(reps) + (Number(rir) || 0);
  if (!(k > 0) || !(Number(reps) > 0) || r > 10) return null;
  return Math.round(k * (1 + r / 30) * 10) / 10;
}

const bestSet = (sets) => (sets ?? []).reduce((b, s) => (!b || Number(s.value) > Number(b.value) ? s : b), null);
const stageOf = (e) => e.stage ?? e.level ?? null;
const stageRank = (e) => (e.ladder && e.stage ? levelOf(e.ladder, e.stage) : Number(e.level) || 0);

/**
 * Rekorde eines Eintrags gegenüber früheren Einträgen derselben Übung (alle Orte).
 * Gleichstand ist kein Rekord. Ohne Vorgänger kein Rekord (Startwert).
 * @returns [{ type: 'reps'|'hold'|'kg'|'stage', text }]
 */
export function entryRecords(entry, prevEntries) {
  const out = [];
  if (!entry?.sets?.length || entry.light) return out;
  const prev = (prevEntries ?? []).filter((p) => p.sets?.length);
  if (entry.ladder) {
    const before = (prevEntries ?? []).filter((p) => p.ladder === entry.ladder && (p.sets?.length || p.testSets?.length));
    if (before.length && before.every((p) => stageRank(p) < stageRank(entry))) {
      out.push({ type: 'stage', text: `neue Stufe: ${entry.name}` });
    }
  }
  const same = prev.filter((p) => p.baseKey === entry.baseKey && stageOf(p) === stageOf(entry));
  if (!same.length) return out;
  const b = bestSet(entry.sets);
  const kg = Number(entry.kg) || 0;
  // Wdh./Sekunden bei gleichem oder leichterem Gewicht in der Vergangenheit: nur schlagen, was gleich schwer oder schwerer war.
  const harder = same.filter((p) => (Number(p.kg) || 0) >= kg && (!!p.tempo || !entry.tempo));
  const prevBest = harder.reduce((m, p) => Math.max(m, Number(bestSet(p.sets)?.value) || 0), 0);
  if (harder.length && Number(b.value) > prevBest) {
    out.push({ type: entry.mode === 'time' ? 'hold' : 'reps', text: `${entry.mode === 'time' ? `${b.value} s` : `${b.value} Wdh.`}${kg > 0 ? ` @ ${entry.loadMode === 'band' ? fmtLoad(kg, 'band') : `${kg} kg`}` : ''}` });
  }
  if (kg > 0) {
    const lo = entry.range?.[0] ?? 1;
    const okNow = (entry.sets ?? []).some((s) => (Number(s.kg) || 0) >= kg && Number(s.value) >= lo);
    const prevKg = same.reduce((m, p) => Math.max(m, ...(p.sets ?? []).filter((s) => Number(s.value) >= (p.range?.[0] ?? 1)).map((s) => Number(s.kg) || 0), 0), 0);
    if (okNow && kg > prevKg && prevKg > 0) out.push({ type: 'kg', text: entry.loadMode === 'band' ? fmtLoad(kg, 'band') : `${kg} kg` });
  }
  return out;
}

/** Rekorde einer gespeicherten Einheit (für „Einheit beendet“ und das Spiel). */
export function sessionRecords(session, sessions) {
  const prev = (sessions ?? []).filter((s) => s.id !== session.id && time(s) < time(session) && isStrength(s) && !s.light);
  const prevEntries = prev.flatMap((s) => s.entries ?? []);
  return (session.entries ?? []).flatMap((e) => entryRecords(e, prevEntries).map((r) => ({ ...r, name: e.name, location: session.location })));
}

/** Alle Rekorde im Zeitraum, neueste zuerst. */
export function recentRecords(sessions, since) {
  const list = [...(sessions ?? [])].filter(isStrength).sort(byTime);
  const out = [];
  list.forEach((s, i) => {
    if (time(s) < since) return;
    const prevEntries = list.slice(0, i).filter((x) => !x.light).flatMap((x) => x.entries ?? []);
    for (const e of s.entries ?? []) for (const r of entryRecords(e, prevEntries)) out.push({ ...r, name: e.name, location: s.location, at: s.endedAt });
  });
  return out.reverse();
}

/** Übungen im Verlauf (für die Auswahl im Diagramm): [{ key, name, count }] je Leiter bzw. Übung. */
export function exerciseList(sessions) {
  const map = new Map();
  for (const s of sessions ?? []) {
    if (!isStrength(s)) continue;
    for (const e of s.entries ?? []) {
      if (!e.sets?.length) continue;
      const key = e.ladder ? `ladder:${e.ladder}` : e.optionId ?? e.baseKey;
      const name = e.ladder ? LADDERS[e.ladder]?.name ?? e.ladder : e.name;
      const x = map.get(key) ?? { key, name, count: 0, last: 0 };
      x.count++;
      x.last = Math.max(x.last, time(s));
      map.set(key, x);
    }
  }
  return [...map.values()].sort((a, b) => b.last - a.last);
}

/**
 * Verlauf je Übung: bester Satz je Einheit. Leitern: Teilstücke je Stufe. kg-Übungen: geschätztes 1RM.
 * @returns [{ at, value, unit, location, stage, stageName, sets, estimated }]
 */
export function exerciseSeries(sessions, key, since = 0) {
  const ladder = key.startsWith('ladder:') ? key.slice(7) : null;
  const pts = [];
  for (const s of [...(sessions ?? [])].filter(isStrength).sort(byTime)) {
    if (time(s) < since) continue;
    for (const e of s.entries ?? []) {
      if (!e.sets?.length) continue;
      if (ladder ? e.ladder !== ladder : (e.optionId ?? e.baseKey) !== key) continue;
      const b = bestSet(e.sets);
      const withKg = e.sets.filter((x) => Number(x.kg) > 0);
      let value = Number(b.value);
      let unit = e.mode === 'time' ? 's' : 'Wdh.';
      let estimated = false;
      if (!ladder && withKg.length && e.loadMode !== 'band') {
        const est = withKg.map((x) => e1rm(x.kg, x.value, x.rir)).filter((x) => x != null);
        if (est.length) {
          value = Math.max(...est);
          unit = 'kg';
          estimated = true;
        }
      }
      pts.push({ at: s.endedAt, value, unit, location: s.location, stage: e.stage ?? null, stageName: e.name, sets: e.sets.map((x) => x.value).join(' · '), kg: e.kg ?? 0, loadMode: e.loadMode ?? null, estimated });
    }
  }
  return pts;
}

/** Monatsrückblick (letzte 30 Tage): Einheiten, Läufe, km, Stufenwechsel, Rekorde. */
export function monthReview(sessions, levelLog, now) {
  const since = new Date(now).getTime() - 30 * 864e5;
  const recent = (sessions ?? []).filter((s) => time(s) >= since);
  const stages = (levelLog ?? []).filter((l) => Date.parse(l.at) >= since && l.to > l.from);
  const ups = new Map();
  for (const l of stages) {
    const x = ups.get(l.ladder) ?? { ladder: l.ladder, from: l.from, to: l.to };
    x.to = l.to;
    ups.set(l.ladder, x);
  }
  return {
    strength: recent.filter(isStrength).length,
    runs: recent.filter(isRun).length,
    km: Math.round(recent.filter(isRun).reduce((m, s) => m + (Number(s.distanceM) || 0), 0) / 100) / 10,
    levelUps: [...ups.values()].map((u) => ({ ...u, name: LADDERS[u.ladder]?.name ?? u.ladder })),
    records: recentRecords(sessions, since).length,
  };
}
