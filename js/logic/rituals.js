// Rituale (Abschnitt 9.8). Rein, ohne DOM.
//
// Vertrag mit der Engine:
// - Eine Krafteinheit trägt nach dem Training `session.ritual = { cls, kept }`
//   (cls = Klasse des Rituals, kept = gehalten). Gehalten gibt + 10 % Klassen-XP für cls in dieser Einheit
//   (zählt zur + 50 %-Grenze). Hilfsfunktion: ritualBonusOf(session).
// - Paladin-Gelübde: kv game.vows[isoWeek] = { id, at }. Die Engine fragt am Sonntag vowKept()
//   und gibt dann rückwirkend + 10 % der Paladin-XP dieser Woche. Paladin-Einheiten tragen kein session.ritual.
// - Welches Ritual aktiv ist, liefert simulate() als `ritual` (Klasse des Charakternamens oder null).
//   Solange die Engine das nicht liefert, nimmt activeRitual() die Klasse des Charakternamens (`named`).
//
// Was je Satz gespeichert wird (nur, wenn das Ritual dort gilt):
//   Ritter      set.clean = true   („sauber?“ angetippt)
//   Assassine   set.full = true    („volle Bewegung, kein Schwung“, Rücken-Übungen, S9)
//   Bogenschütze set.ritual = 'spannung' am letzten Arm-Isolationssatz (N5: RIR 0 zählt dort wie RIR 1)
//   Magier      keine Eingabe: Runen = Sekunden bzw. Wiederholungen gegen das Tagesziel
//   Mönch       Zähler in der laufenden Einheit: Pausen und Pausen mit geführter Atmung

import { MUSCLES } from '../catalog.js';
import { isRun, isStrength } from './misc.js';

export const RITUAL_BONUS = 0.1;

/** Ein Atemzyklus (4 s ein, 4 s halten, 4 s aus, 4 s halten). */
export const BREATH_PHASES = [
  { label: 'Einatmen', s: 4 },
  { label: 'Halten', s: 4 },
  { label: 'Ausatmen', s: 4 },
  { label: 'Halten', s: 4 },
];
export const BREATH_CYCLE = BREATH_PHASES.reduce((m, p) => m + p.s, 0);

export const RITUALS = {
  ritter: { id: 'ehrenkodex', name: 'Ehrenkodex', how: 'Nach jedem Satz kurz „sauber“ antippen.', kept: 'Alle Sätze als sauber markiert.' },
  assassine: { id: 'praezision', name: 'Lautlose Präzision', how: 'Nach jedem Rücken-Satz bestätigen: volle Bewegung, kein Schwung.', kept: 'Alle Rücken-Sätze bestätigt.' },
  paladin: { id: 'geluebde', name: 'Gelübde', how: 'Jede Woche ein Gelübde wählen und halten.', kept: 'Gelübde der Woche erfüllt: + 10 % Paladin-XP dieser Woche.' },
  moench: { id: 'atem', name: 'Atem', how: 'In den Pausen der geführten Atmung folgen: 4 s ein, 4 s halten, 4 s aus, 4 s halten.', kept: 'In mindestens der Hälfte der Pausen einen vollen Atemzyklus.' },
  bogenschuetze: { id: 'spannung', name: 'Spannung', how: 'Den letzten Arm-Satz der Einheit (Isolation) bis RIR 0–1 trainieren.', kept: 'Letzter Arm-Satz mit RIR 0–1.' },
  magier: { id: 'haltezauber', name: 'Halte-Zauber', how: 'Jede Sekunde im Halte-Timer und jede saubere Wiederholung bei HSPU und Schulterdrücken lässt eine Rune leuchten. Beim Tagesziel ist der Zauber gewirkt.', kept: 'Alle Halte- und Drück-Sätze mit vollen Runen.' },
};

/** Paladin-Gelübde (9.8). */
export const VOWS = [
  { id: 'alle', name: 'Alle Trainings der Woche', text: 'Jede geplante Einheit und jeder geplante Lauf dieser Woche.' },
  { id: 'kraft', name: 'Alle Krafteinheiten', text: 'So viele Krafteinheiten wie geplant.' },
  { id: 'beintag', name: 'Beintag geschafft', text: 'Mindestens eine Einheit mit zwei Bein-Übungen.' },
  { id: 'lauf', name: 'Der Lauf der Woche', text: 'Alle geplanten Läufe dieser Woche.' },
];
export const vowInfo = (id) => VOWS.find((v) => v.id === id) ?? null;

const MAGE_LADDERS = ['handstand', 'hspu', 'planche'];
const groupOf = (slot) => MUSCLES[slot?.muscles?.[0]]?.group ?? null;

/**
 * Welches Ritual ist aktiv? g = Ergebnis von simulate(). Spiel aus → null. Vor dem ersten Titel → null.
 */
export function activeRitual(g, gameOn = true) {
  if (!gameOn || !g) return null;
  const cls = g.ritual !== undefined ? g.ritual : g.named;
  return cls && RITUALS[cls] ? cls : null;
}

/** Gilt das Ritual bei dieser Übung? slot hat muscles, kind, ladder, optionId, mode. */
export function ritualApplies(cls, slot) {
  if (!cls || !slot) return false;
  switch (cls) {
    case 'ritter': return true;
    case 'assassine': return groupOf(slot) === 'ruecken';
    case 'bogenschuetze': return groupOf(slot) === 'arme' && slot.kind === 'isolation';
    case 'magier': return MAGE_LADDERS.includes(slot.ladder) || /schulterdruecken/.test(slot.optionId ?? slot.baseKey ?? '');
    default: return false;
  }
}

/** Runen eines Magier-Satzes: lit von total. total = Tagesziel (Sekunden bzw. Wdh.). */
export function runes(value, goal) {
  const total = Math.max(1, Math.round(Number(goal) || 0));
  const lit = Math.max(0, Math.min(total, Math.floor(Number(value) || 0)));
  return { lit, total, full: lit >= total };
}

/** Runen-Anzeige bei langen Zielen bündeln: höchstens max Zeichen, jede Rune = step Einheiten. */
export function runeSteps(goal, max = 20) {
  const g = Math.max(1, Math.round(Number(goal) || 0));
  const step = Math.ceil(g / max);
  return { step, count: Math.ceil(g / step) };
}

/** Letzter Arm-Isolationssatz der Einheit: { slot, set } (nach Zeit, sonst Reihenfolge). */
export function lastArmSet(slots, cls = 'bogenschuetze') {
  let best = null;
  slots.forEach((sl, si) => {
    if (!ritualApplies(cls, sl)) return;
    (sl.sets ?? []).forEach((s, i) => {
      if (s.done === false) return;
      const t = Date.parse(s.at ?? '') || 0;
      const key = [t, si, i];
      if (!best || key[0] > best.key[0] || (key[0] === best.key[0] && (key[1] > best.key[1] || (key[1] === best.key[1] && key[2] > best.key[2])))) {
        best = { slot: si, set: i, key };
      }
    });
  });
  return best ? { slot: best.slot, set: best.set } : null;
}

/**
 * Ergebnis des Rituals einer Einheit.
 * @param cls    Klasse des Rituals
 * @param slots  Übungen mit erledigten Sätzen: [{ muscles, kind, ladder, optionId, mode, goal, sets:[{ value, rir, clean, full }] }]
 * @param state  laufender Ritual-Zustand der Einheit ({ rests, breaths } für den Mönch)
 * @returns {{ cls, kept, applicable } | null}
 */
export function ritualOutcome(cls, slots, state = {}) {
  if (!cls || !RITUALS[cls] || cls === 'paladin') return null;
  const worked = (slots ?? []).filter((sl) => sl.sets?.length);
  if (cls === 'moench') {
    const rests = Number(state.rests) || 0;
    const breaths = Number(state.breaths) || 0;
    return { cls, kept: breaths > 0 && breaths * 2 >= rests, applicable: rests > 0 };
  }
  if (cls === 'bogenschuetze') {
    const last = lastArmSet(worked, cls);
    if (!last) return { cls, kept: false, applicable: false };
    const s = worked[last.slot].sets[last.set];
    return { cls, kept: s.rir != null && Number(s.rir) <= 1, applicable: true };
  }
  const rel = worked.filter((sl) => ritualApplies(cls, sl));
  if (!rel.length) return { cls, kept: false, applicable: false };
  const sets = rel.flatMap((sl) => sl.sets.map((s) => ({ s, sl })));
  let kept;
  if (cls === 'ritter') kept = sets.every(({ s }) => s.clean === true);
  else if (cls === 'assassine') kept = sets.every(({ s }) => s.full === true);
  else kept = sets.every(({ s, sl }) => runes(s.value, sl.goal ?? sl.target).full); // magier
  return { cls, kept, applicable: true };
}

/** Bonus-Anteil einer gespeicherten Einheit für die Engine: { [cls]: 0.1 } oder {}. */
export function ritualBonusOf(session) {
  const r = session?.ritual;
  return r?.kept && r.cls && r.cls !== 'paladin' ? { [r.cls]: RITUAL_BONUS } : {};
}

/** Krafteinheiten und Läufe je Tag gezählt (höchstens eine Einheit und ein Lauf pro Tag, 9.2). */
function countDays(sessions) {
  const units = new Set();
  const runs = new Set();
  for (const s of sessions ?? []) {
    const d = new Date(s.endedAt ?? s.startedAt ?? 0);
    const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    if (isRun(s)) runs.add(k);
    else if (isStrength(s)) units.add(k);
  }
  return { units: units.size, runs: runs.size };
}

/** Ist das Gelübde der Woche erfüllt? weekSessions = Einheiten und Läufe dieser Woche. */
export function vowKept(vow, weekSessions, plan) {
  const id = typeof vow === 'string' ? vow : vow?.id;
  if (!id) return false;
  const week = plan?.week ?? [];
  const planKraft = week.filter((x) => x === 'kraft').length;
  const planLauf = week.filter((x) => x === 'lauf').length;
  const { units, runs } = countDays(weekSessions);
  switch (id) {
    case 'alle': return units + runs >= planKraft + planLauf && units + runs > 0;
    case 'kraft': return units >= Math.max(1, planKraft);
    case 'lauf': return runs >= Math.max(1, planLauf);
    case 'beintag':
      return (weekSessions ?? []).some((s) => isStrength(s) && (s.entries ?? []).filter((e) => e.sets?.length && MUSCLES[e.muscles?.[0]]?.group === 'beine').length >= 2);
    default: return false;
  }
}

/** Stand des Gelübdes mitten in der Woche (für die Anzeige): { done, need, text }. */
export function vowProgress(vow, weekSessions, plan) {
  const id = typeof vow === 'string' ? vow : vow?.id;
  const week = plan?.week ?? [];
  const planKraft = week.filter((x) => x === 'kraft').length;
  const planLauf = week.filter((x) => x === 'lauf').length;
  const { units, runs } = countDays(weekSessions);
  const ok = vowKept(id, weekSessions, plan);
  if (id === 'alle') return { done: units + runs, need: planKraft + planLauf, ok };
  if (id === 'kraft') return { done: units, need: Math.max(1, planKraft), ok };
  if (id === 'lauf') return { done: runs, need: Math.max(1, planLauf), ok };
  return { done: ok ? 1 : 0, need: 1, ok };
}
