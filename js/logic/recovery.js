// Leistungsabfall und „diese Woche leichter“ (rein). PROJEKTPLAN Abschnitt 6, Datenmodell Teil 6.

import { weekStart, weekEnd, isoWeek, isStrength } from './misc.js';

const total = (e) => (e.sets ?? []).reduce((m, s) => m + (Number(s.value) || 0), 0);
const avgRir = (e) => {
  const r = (e.sets ?? []).map((s) => Number(s.rir)).filter((x) => Number.isFinite(x));
  return r.length ? r.reduce((a, b) => a + b, 0) / r.length : null;
};
const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;
const same = (a, b) => a.exKey === b.exKey && (a.kg ?? 0) === (b.kg ?? 0) && !!a.tempo === !!b.tempo && (a.stage ?? a.level ?? null) === (b.stage ?? b.level ?? null);

/**
 * Ist dieser Eintrag schlechter als der Schnitt der letzten 2 vergleichbaren Einträge?
 * ≥ 10 % und ≥ 2 Wdh. (bzw. 3 s) weniger, oder gleiche Leistung mit RIR um ≥ 2 niedriger.
 * Direkt nach einem Stufen-, Gewichts- oder Tempowechsel nie (dann ist der Vorgänger nicht vergleichbar).
 */
export function isWorse(entry, prevEntries) {
  if (!entry?.sets?.length || entry.light) return false;
  const prev = prevEntries.filter((p) => p.sets?.length && !p.light).slice(0, 2);
  if (prev.length < 2 || !prev.every((p) => same(p, entry))) return false;
  const now = total(entry);
  const avg = (total(prev[0]) + total(prev[1])) / 2;
  const minDrop = entry.mode === 'time' ? 3 : 2;
  if (avg - now >= Math.max(minDrop, avg * 0.1)) return true;
  const rNow = avgRir(entry);
  const rPrev = [avgRir(prev[0]), avgRir(prev[1])].filter((x) => x != null);
  if (rNow != null && rPrev.length === 2 && now >= avg) return (rPrev[0] + rPrev[1]) / 2 - rNow >= 2;
  return false;
}

/** Übungen, die in der Woche von now schlechter waren: [{ exKey, name, before, after, unit }] */
export function worseEntries(sessions, now, { pauseEndedAt = null } = {}) {
  const ws = weekStart(now).getTime();
  const we = weekEnd(now).getTime();
  const sorted = [...(sessions ?? [])].filter(isStrength).sort((a, b) => time(b) - time(a));
  const out = new Map();
  sorted.forEach((s, i) => {
    const t = time(s);
    if (t < ws || t > we || s.light) return;
    if (pauseEndedAt && t >= Date.parse(pauseEndedAt)) {
      // erste Einheit nach dem Pause-Modus zählt nie
      const firstAfter = sorted.filter((x) => time(x) >= Date.parse(pauseEndedAt)).at(-1);
      if (firstAfter?.id === s.id) return;
    }
    for (const e of s.entries ?? []) {
      if (out.has(e.exKey)) continue;
      const prev = sorted.slice(i + 1).flatMap((x) => (x.entries ?? []).filter((p) => p.exKey === e.exKey));
      if (isWorse(e, prev)) {
        const p2 = prev.filter((p) => p.sets?.length && !p.light).slice(0, 2);
        out.set(e.exKey, { exKey: e.exKey, name: e.name, before: Math.round((total(p2[0]) + total(p2[1])) / 2), after: total(e), unit: e.mode === 'time' ? 's' : 'Wdh.' });
      }
    }
  });
  return [...out.values()];
}

/** Hinweis „Erholung prüfen“ zeigen? Höchstens einmal pro Woche, nicht im Pause-Modus. */
export function showRecovery(sessions, meta, now) {
  if (meta?.pause?.active) return [];
  if (meta?.recovery?.week === isoWeek(now)) return [];
  const w = worseEntries(sessions, now, { pauseEndedAt: meta?.pause?.endedAt ?? null });
  return w.length >= 2 ? w : [];
}

/** Gilt gerade „diese Woche leichter“? */
export function lightActive(meta, now = new Date()) {
  const r = meta?.recovery;
  if (!r || r.choice !== 'lighter' || !r.lighterUntil) return false;
  return new Date(now).getTime() <= Date.parse(r.lighterUntil);
}

/** Antwort auf den Hinweis speichern (A17: bis Sonntag). */
export function recoveryChoice(meta, worse, choice, now = new Date()) {
  return {
    ...meta,
    recovery: {
      week: isoWeek(now),
      shownAt: new Date(now).toISOString(),
      exKeys: worse.map((w) => w.exKey),
      choice,
      lighterUntil: choice === 'lighter' ? weekEnd(now).toISOString() : null,
    },
  };
}
