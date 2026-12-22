// Turnierplatz – PvP: der Kampf einer Woche als reine Funktion (entwuerfe/pvp-turnier.md Abschnitt 4).
// Beide Handys rechnen mit denselben Bannern und demselben Seed und bekommen dasselbe Ergebnis. Seite 0 ist
// immer, wer das Duell angelegt hat, Seite 1, wer beigetreten ist.

import { CLASSES, CLASS_ORDER, SPECIAL } from '../game/world.js';
import { TALENTS } from '../game/talents.js';
import { rng } from '../game/engine.js';

export const HP = 1200;
export const STAR_FACTOR = [0.6, 1, 1.4, 1.8];
export const TIER_BONUS = 0.1;
/** Höchste Stufe = Zahl der Titel je Klasse (kommt ein fünfter Titel dazu, zählt er von selbst). */
export const MAX_TIER = CLASSES.ritter.titles.length;

const CRIT = 2;
const CRIT_CHANCE = 0.4;
const FIRST_ARROW = 1.5;
const FIST = 0.3;
/** Wirkung je Zugwert. So abgestimmt, dass keine Muskelgruppe (und damit kein Split) im Vorteil ist. */
const POWER = { ritter: 1.2, assassine: 0.9, magier: 1.2, bogenschuetze: 1.15, paladin: 1.15, moench: 0.9, miliz: 1.2 };
const OVERHEAL = 0.5; // Heilung über das Maximum wird zur Hälfte Schild
const ULT = 40;
const RALLY = 0.6; // Lauf ohne Einheit mit Spezialattacke

/** Spezialattacken je Wirkung (Talent 2). dmg/shield/heal als Anteil von ULT. Zusammen immer etwa 1,2. */
export const ULTIMATES = {
  schildstoss: { dmg: 0.8, shield: 0.4 },
  einhand: { dmg: 1.2 },
  lanze: { dmg: 1.1, pierce: true },
  klinge: { dmg: 0.4, shield: 0.8 },
  tod: { dmg: 1, finish: true },
  sprung: { dmg: 1.2, crit: true },
  blitz: { dmg: 1.1, pierce: true },
  meteor: { dmg: 1.2 },
  umkehr: { dmg: 0.5, shield: 0.7 },
  durchschlag: { dmg: 1.1, pierce: true },
  doppelpfeil: { dmg: 1.2, shots: 2 },
  bann: { dmg: 0.3, shield: 0.9 },
  standhaft: { shield: 1.3 },
  hammer: { dmg: 1.2 },
  bollwerk: { shield: 1.3 },
  meditation: { heal: 1.3 },
  faust: { dmg: 0.8, heal: 0.4 },
  sturm: { dmg: 0.4, shield: 0.8 },
  gegenstrom: { dmg: 0.6, shield: 0.6 },
};

/** Seed aus Text (FNV-1a), z. B. seedOf('ROT-WOLF-42', '2026-W52'). */
export function seedOf(...parts) {
  let h = 0x811c9dc5;
  for (const ch of parts.join('|')) h = Math.imul(h ^ ch.codePointAt(0), 0x01000193);
  return h >>> 0;
}

// ---------- Aufstellung ----------
// Plätze 0–5: je Spalte 2 Figuren, 0 und 1 vorne. Der Held steht zwischen den beiden vorderen.
const col = (slot) => Math.floor(slot / 2);
const beside = (a, b) => (col(a) === col(b) ? a !== b : Math.abs(col(a) - col(b)) === 1 && a % 2 === b % 2);

/** Welche Bündnisse hat das Heer? (Abschnitt 3.5) */
export function alliances(army) {
  const slot = Object.fromEntries(army.units.map((u) => [u.c, u.slot]));
  const near = (a, b) => slot[a] != null && slot[b] != null && beside(slot[a], slot[b]);
  const behind = (a, b) => slot[a] != null && slot[b] != null && slot[a] === slot[b] + 2;
  const hero = SPECIAL.find((x) => x.id === army.hero);
  return {
    schildwall: near('ritter', 'paladin') && col(slot.ritter) === 0 && col(slot.paladin) === 0,
    feuerschutz: behind('bogenschuetze', 'ritter') || behind('bogenschuetze', 'paladin'),
    orden: near('moench', 'paladin'),
    schattenzauber: near('assassine', 'magier'),
    held: hero ? hero.classes.filter((c) => slot[c] != null && col(slot[c]) === 0) : [],
  };
}

// ---------- Kampf ----------
function fighter(army) {
  return {
    army,
    units: Object.fromEntries(army.units.map((u) => [u.c, u])),
    order: [...army.units].sort((a, b) => a.slot - b.slot),
    ally: alliances(army),
    hp: HP, shield: 0, stars: Object.fromEntries(CLASS_ORDER.map((c) => [c, 0])),
    raw: Object.fromEntries(CLASS_ORDER.map((c) => [c, 0])), // bisherige Zugwerte der Woche je Klasse
    arrow: false, spell: false, dealt: 0,
  };
}

/**
 * Spielt die Woche mit allen bisher bekannten Zügen durch.
 * Der Zufall hängt an der Kennung jedes Zugs. Kommen später Züge dazu, würfelt kein alter Zug neu.
 * @param {object} a Banner von Seite 0, @param {object} b Banner von Seite 1, @param {number} seed
 * @returns {{ winner: 0|1|null, draw: boolean, hp: number[], rest: number[], pct: number[], log: Array }}
 *   rest = Lebenspunkte + übriger Schild, pct = rest in Prozent der vollen Lebenspunkte (mit Schild auch über 100).
 *   winner = wer gerade vorn liegt; nach Sonntag Mitternacht der Sieger.
 */
export function battle(a, b, seed) {
  const F = [fighter(a), fighter(b)];
  const log = [];
  const dice = (id) => rng(seedOf(seed, id));
  const push = (e) => log.push({ ...e, hp: F.map((f) => f.hp), shield: F.map((f) => f.shield), stars: F.map((f) => ({ ...f.stars })) });

  const hit = (s, amount, pierce) => {
    const foe = F[1 - s];
    const total = Math.round(amount);
    const blocked = pierce ? 0 : Math.min(foe.shield, total);
    foe.shield -= blocked;
    const dmg = Math.min(foe.hp, total - blocked);
    foe.hp -= dmg;
    F[s].dealt += total - blocked;
    return { dmg, blocked };
  };
  const guard = (s, amount) => { const n = Math.round(amount); F[s].shield += n; return n; };
  const heal = (s, amount) => {
    const me = F[s];
    const n = Math.round(amount);
    const healed = Math.min(n, HP - me.hp);
    me.hp += healed;
    const extra = guard(s, (n - healed) * OVERHEAL);
    return { heal: healed, ...(extra ? { shield: extra } : {}) };
  };

  /** Werte einer Einheit: Titel, König, Held. Ohne offenes Klassentor kämpft die Bauernmiliz. */
  const power = (s, c) => {
    const u = F[s].units[c];
    return (1 + TIER_BONUS * (u?.tier ?? 0)) * (F[s].army.king ? 1.1 : 1) * (F[s].ally.held.includes(c) ? 1.15 : 1);
  };
  /** Wen trifft es? Der Assassine springt nach hinten, alle anderen treffen vorne. */
  const target = (s, c) => {
    const o = F[1 - s].order;
    return (c === 'assassine' ? o.at(-1) : o[0])?.c ?? 'miliz';
  };

  /** Grundfähigkeit der Klasse mit einem fertigen Wert. dice = null: Nachschlag ohne Erstschlag und Krit. */
  const act = (s, c, value, roll) => {
    const me = F[s];
    const u = me.units[c];
    const master = u?.tier >= MAX_TIER;
    if (!u) return { type: 'attack', by: 'miliz', target: target(s, 'miliz'), ...hit(s, value * POWER.miliz, false) };
    if (c === 'paladin') return { type: 'shield', by: c, shield: guard(s, value * POWER.paladin * (me.ally.schildwall ? 1.2 : 1) * (master ? 1.15 : 1)) };
    if (c === 'moench') {
      return { type: 'heal', by: c, target: target(s, c), ...heal(s, value * POWER.moench * (me.ally.orden ? 1.25 : 1) * (master ? 1.15 : 1)), ...hit(s, value * FIST, false) };
    }
    let k = 1;
    const note = {};
    if (roll && c === 'assassine' && roll() < CRIT_CHANCE + (master ? 0.1 : 0)) { k = CRIT; note.crit = true; }
    if (roll && c === 'bogenschuetze' && !me.arrow) {
      me.arrow = true;
      k = FIRST_ARROW * (me.ally.feuerschutz ? 2 : 1);
      note.first = true;
      if (me.ally.feuerschutz) note.shots = 2;
    }
    if (roll && c === 'magier' && !me.spell) {
      me.spell = true;
      if (me.ally.schattenzauber) { k = CRIT; note.crit = true; }
    }
    if (c === 'magier') note.element = ['feuer', 'eis', 'blitz'][Math.floor((roll ?? (() => 0))() * 3)];
    const strong = master && (c === 'ritter' || c === 'bogenschuetze' || c === 'magier') ? 1.15 : 1;
    return { type: 'attack', by: c, target: target(s, c), ...note, ...hit(s, value * POWER[c] * k * strong, c === 'magier') };
  };

  /** Ein Lauf löst die Spezialattacke der stärksten Einheit aus (ab Stufe 2). */
  const ultimate = (s, roll) => {
    const me = F[s];
    const can = me.order.filter((u) => u.ult && u.tier >= 2);
    const u = can.find((x) => x.c === me.army.lead)
      ?? can.reduce((x, y) => (!x || y.tier > x.tier || (y.tier === x.tier && me.stars[y.c] > me.stars[x.c]) ? y : x), null);
    if (!u) return { type: 'rally', by: me.order[0]?.c ?? 'miliz', target: target(s, 'miliz'), ...hit(s, ULT * RALLY * (me.army.king ? 1.1 : 1), false) };
    const tal = TALENTS[u.ult][1];
    const x = ULTIMATES[tal.fx];
    const p = ULT * power(s, u.c) * STAR_FACTOR[me.stars[u.c]] * (u.tier >= MAX_TIER ? 1.5 : u.tier >= 3 ? 1.25 : 1);
    const out = { type: 'ultimate', by: u.c, ladder: u.ult, fx: tal.fx, target: target(s, u.c) };
    if (x.shots) out.shots = x.shots;
    if (x.crit) out.crit = true;
    if (x.shield) out.shield = guard(s, p * x.shield);
    if (x.heal) { const h = heal(s, p * x.heal); out.heal = h.heal; if (h.shield) out.shield = (out.shield ?? 0) + h.shield; }
    if (x.dmg) Object.assign(out, hit(s, p * x.dmg * (x.finish && F[1 - s].hp < 0.3 * HP ? 1.5 : 1), !!x.pierce));
    return out;
  };

  for (let d = 0; d < 7; d++) {
    const first = dice(`tag:${d}`)() < 0.5 ? 0 : 1;
    for (const s of [first, 1 - first]) {
      F[s].army.sessions.forEach((ses, i) => {
        if (ses.d !== d) return;
        const id = `${s}:${i}`;
        if (ses.run) { push({ id: `${id}:lauf`, d, s, run: true, ...ultimate(s) }); return; }
        // Erst steigen die Sterne, dann wirken die Züge der Einheit schon mit dem neuen Wert.
        for (const c of CLASS_ORDER) {
          const n = ses.up?.[c] ?? 0;
          const old = F[s].stars[c];
          if (n <= old) continue;
          F[s].stars[c] = n;
          // Nachschlag: frühere Züge der Woche zählen mit dem neuen Stern. So ist es egal, ob die Muskelgruppe
          // an einem Tag oder auf drei Tage verteilt trainiert wird.
          const gain = F[s].raw[c] * power(s, c) * (STAR_FACTOR[n] - STAR_FACTOR[old]);
          push({ id: `${id}:stern:${c}`, d, s, up: c, n, ...(gain >= 0.5 ? act(s, c, gain, null) : { type: 'star', by: F[s].units[c] ? c : 'miliz' }) });
        }
        (ses.moves ?? []).forEach((m, k) => {
          F[s].raw[m.c] += m.v;
          const mid = `${id}:${k}`;
          push({ id: mid, d, s, c: m.c, ex: m.ex ?? null, record: !!m.r, ...act(s, m.c, m.v * power(s, m.c) * STAR_FACTOR[F[s].stars[m.c]], dice(mid)) });
        });
      });
    }
  }

  // Was vom Schild übrig ist, zählt mit. Sonst wäre ein Beintag am Wochenende umsonst.
  const hp = F.map((f) => f.hp);
  const rest = F.map((f) => f.hp + f.shield);
  let winner = rest[0] !== rest[1] ? (rest[0] > rest[1] ? 0 : 1) : F[0].dealt !== F[1].dealt ? (F[0].dealt > F[1].dealt ? 0 : 1) : null;
  if (a.paused || b.paused) winner = null; // Kloster: das Duell endet unentschieden
  return { winner, draw: winner === null, hp, rest, pct: rest.map((x) => Math.round((100 * x) / HP)), log };
}

/** Noch nicht gesehene Züge (für die Wiedergabe beim Öffnen). seen = Kennungen aus log[].id. */
export const unseen = (log, seen = []) => { const S = new Set(seen); return log.filter((e) => !S.has(e.id)); };
