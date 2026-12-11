// Rituale (Abschnitt 9.8). Schnittstelle für die Spiel-Engine.
// Wird im Thread „Rituale und Gym-Rekordziele“ ausgebaut. Rein, ohne DOM.
//
// Vertrag mit der Engine:
// - Eine Krafteinheit trägt nach dem Training `session.ritual = { cls, kept }`
//   (cls = Klasse des Rituals, kept = gehalten). Gehalten gibt + 10 % Klassen-XP für cls in dieser Einheit.
// - Paladin-Gelübde: kv game.vows[isoWeek] = { id, at }. Die Engine fragt am Sonntag vowKept()
//   und gibt dann rückwirkend + 10 % der Paladin-XP dieser Woche.
// - Welches Ritual aktiv ist, liefert simulate() als `ritual` (Klasse des Charakternamens oder null).

export const RITUAL_BONUS = 0.1;

/** Ist das Gelübde der Woche erfüllt? weekSessions = Einheiten und Läufe dieser Woche. */
export function vowKept(/* vow, weekSessions, plan */) {
  return false;
}
