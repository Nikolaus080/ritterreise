// Verlauf durchsuchen (rein). sessions: [{ id, endedAt, location, entries: [...] }]

const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;

export function sortSessions(sessions) {
  return [...(sessions ?? [])].sort((a, b) => time(b) - time(a));
}

/**
 * Letzter Eintrag einer Übung. Erst am selben Ort (exKey), sonst derselbe Übungsname am anderen Ort (baseKey).
 * @returns {{ entry, session, otherPlace: boolean } | null}
 */
export function lastEntry(sessions, { exKey, baseKey }, { excludeId = null, skipLight = false } = {}) {
  const sorted = sortSessions(sessions).filter((s) => s.id !== excludeId && !(skipLight && s.light));
  for (const s of sorted) {
    const e = s.entries?.find((x) => x.exKey === exKey && x.sets?.length);
    if (e) return { entry: e, session: s, otherPlace: false };
  }
  if (baseKey) {
    for (const s of sorted) {
      const e = s.entries?.find((x) => x.baseKey === baseKey && x.sets?.length);
      if (e) return { entry: e, session: s, otherPlace: true };
    }
  }
  return null;
}

/** Arbeitsgewicht eines Eintrags = schwerstes Gewicht der Sätze. */
export function entryKg(sets) {
  return (sets ?? []).reduce((m, s) => Math.max(m, Number(s.kg) || 0), 0);
}
