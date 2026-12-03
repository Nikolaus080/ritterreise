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

export const MAX_TEST_SETS = 2;
export const HOLD_START_SHARE = 0.65; // Mitte von 50–80 % der Maximalzeit

/**
 * Einstufung beim ersten Mal einer Übung: wie placementNext, aber höchstens maxTests Testsätze.
 * Danach: zuletzt über dem Bereich → diese Stufe, darunter → eine Stufe tiefer (ungetestet, sicherer).
 * „Stufen“ können Leiterstufen oder verfügbare Gewichte (aufsteigend) sein.
 */
export function quickPlacement(ranges, results, startLevel = 1, maxTests = MAX_TEST_SETS) {
  const r = placementNext(ranges, results, startLevel);
  if (r.done || (results?.length ?? 0) < maxTests) return r;
  const last = results[results.length - 1];
  const above = last.value > ranges[last.level - 1][1];
  return { done: true, level: above ? last.level : Math.max(1, last.level - 1), forced: true };
}

/**
 * Startziel nach dem Test: Testergebnis minus 2 Wiederholungen (≈ RIR 2),
 * bei Halteübungen 65 % der Maximalzeit. Nie über dem oberen Bereichsende, mindestens 1.
 */
export function startTarget(spec, value) {
  const raw = spec.mode === 'time' ? Math.round(value * HOLD_START_SHARE) : value - 2;
  return Math.max(1, Math.min(spec.range[1], raw));
}
