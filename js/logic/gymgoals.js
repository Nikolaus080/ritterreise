// Persönliche Rekordziele im Gym (Abschnitt 9.4). Schnittstelle für die Spiel-Engine.
// Wird im Thread „Rituale und Gym-Rekordziele“ ausgebaut. Rein, ohne DOM.

/** Gym-Rekord → Ast (Leiter-ID), Tabelle in 9.4. */
export const GYM_BRANCH = {
  bankdruecken: 'einarmls',
  dipsstation: 'dips',
  klimmzuggewicht: 'einarmklimmzug',
  schulterdruecken: 'hspu',
  kabelcrunch: 'dragonflag',
  kniebeuge: 'pistol',
  rdl: 'nordic',
};

/**
 * Wie viele Rekordziele je Ast geschafft sind (0–4). Ein geschafftes Ziel bricht das Siegel gleicher Nummer.
 * @returns {Record<string, number>} z. B. { einarmls: 2 }
 */
export function gymSeals(/* sessions, plan */) {
  return {};
}
