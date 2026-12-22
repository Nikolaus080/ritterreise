// Pilates als Ort (rein): Standardwerte, Dauer, Pausen, Bewertung je Satz. Konzept: entwuerfe/pilates.md Abschnitt 2.

export const PILATES = 'pilates';
export const PILATES_MINUTES = [20, 30, 45];

/** Bewertung je Satz, zusätzlich zu RIR. */
export const QUALITY = { sauber: 'sauber', wackelig: 'wackelig', nicht: 'nicht geschafft' };

/** Pausen beim Pilates (s): kürzer als im Krafttraining. Eigene Pausen je Übung gehen vor. */
export const PILATES_REST = { skill: 60, compound: 60, isolation: 60, superset: 60 };

export const defaultPilates = () => ({ setup: false, minutes: 30 });

export function normalizePilates(x) {
  return { setup: !!x?.setup, minutes: PILATES_MINUTES.includes(x?.minutes) ? x.minutes : 30 };
}

/** Plan mit dem Zeitbudget des Ortes: Pilates hat eine eigene Dauer. */
export function planAt(plan, place) {
  return place === PILATES ? { ...plan, minutes: normalizePilates(plan?.pilates).minutes } : plan;
}

/** Wird die Übung mit „sauber / wackelig / nicht geschafft“ bewertet? */
export const isRated = (entry) => (entry?.sets ?? []).some((s) => s.quality);
