// Einstufungstest (rein): die Stufe finden, bei der die Maximalleistung im Bereich liegt.
//
// ranges:  Bereich je Stufe, ranges[0] = Stufe 1 → [min, max]
// results: getestete Stufen in Reihenfolge [{ level, value }]
// Rückgabe: { done: true, level } oder { done: false, test: nächste zu testende Stufe }
// Liegt die Leistung zwischen zwei Stufen, wird die leichtere gesetzt.

export function placementNext(ranges, results, startLevel = 1) {
  const n = ranges.length;
  if (!results?.length) return { done: false, test: Math.min(Math.max(1, startLevel), n) };
  const { level, value } = results[results.length - 1];
  const [min, max] = ranges[level - 1];
  const tested = new Map(results.map((r) => [r.level, r.value]));

  if (value >= min && value <= max) return { done: true, level };

  if (value > max) {
    if (level === n) return { done: true, level };
    const up = tested.get(level + 1);
    if (up != null && up < ranges[level][0]) return { done: true, level };
    return { done: false, test: level + 1 };
  }

  if (level === 1) return { done: true, level: 1 };
  const down = tested.get(level - 1);
  if (down != null && down > ranges[level - 2][1]) return { done: true, level: level - 1 };
  return { done: false, test: level - 1 };
}

/** Kurzer Text zum Ergebnis eines Testsatzes. */
export function placementVerdict(range, value) {
  if (value > range[1]) return 'über dem Bereich';
  if (value < range[0]) return 'unter dem Bereich';
  return 'im Bereich';
}
