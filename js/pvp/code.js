// Turnierplatz – PvP: Heerbanner als Text und strenge Prüfung (rein, läuft in der App und auf dem Turnier-Server).
// checkBanner baut das Banner aus bekannten Feldern neu auf. Alles andere fällt weg, so rutscht nichts Privates durch.

import { CLASSES, CLASS_ORDER, SPECIAL } from '../game/world.js';
import { BANNER_VERSION, WEEK_BUDGET, MAX_RUNS } from './army.js';
import { MAX_TIER } from './battle.js';

export const PREFIX = 'RR1.';
export const NAME_MAX = 20;
export const MAX_QUALITY = 1.65; // Rekord (× 1,5) und sauberer RIR (× 1,1), siehe quality() in der Engine
export const LIMITS = { sessions: 9, moves: 20, code: 12000 };

const HEROES = new Set(SPECIAL.map((x) => x.id));
const isObj = (x) => x != null && typeof x === 'object' && !Array.isArray(x);
const int = (x, lo, hi) => Number.isInteger(x) && x >= lo && x <= hi;

/** Kampfname: höchstens 20 Zeichen, ohne Steuerzeichen und Klammern. */
export const cleanName = (s) => [...String(s ?? '').normalize('NFC').replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim()].slice(0, NAME_MAX).join('').trim();

/** Prüft Form und Grenzen. @returns {{ ok: true, banner } | { ok: false, error: string }} */
export function checkBanner(x) {
  const fail = (error) => ({ ok: false, error });
  if (!isObj(x)) return fail('Das ist kein Heerbanner.');
  if (x.v !== BANNER_VERSION) return fail('Das Heerbanner stammt aus einer anderen Version der App. Bitte beide aktualisieren.');
  if (typeof x.week !== 'string' || !/^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/.test(x.week)) return fail('Die Kalenderwoche fehlt.');

  if (!Array.isArray(x.units) || x.units.length > CLASS_ORDER.length) return fail('Das Heer ist zu groß.');
  const units = [];
  for (const u of x.units) {
    if (!isObj(u) || !CLASS_ORDER.includes(u.c) || units.some((y) => y.c === u.c)) return fail('Eine Klasse im Heer ist ungültig.');
    if (!int(u.tier, 0, MAX_TIER)) return fail('Eine Titelstufe im Heer ist ungültig.');
    if (!int(u.slot, 0, 5) || units.some((y) => y.slot === u.slot)) return fail('Die Aufstellung ist ungültig.');
    if (u.ult != null && (u.tier < 2 || !CLASSES[u.c].branches.includes(u.ult))) return fail('Eine Spezialattacke im Heer ist ungültig.');
    units.push({ c: u.c, tier: u.tier, slot: u.slot, ...(u.ult != null ? { ult: u.ult } : {}) });
  }
  if (x.hero != null && !HEROES.has(x.hero)) return fail('Der Held im Heer ist ungültig.');
  if (x.lead != null && !units.some((u) => u.c === x.lead && u.ult)) return fail('Die bereitgelegte Spezialattacke ist ungültig.');

  if (!Array.isArray(x.sessions) || x.sessions.length > LIMITS.sessions) return fail('Zu viele Einheiten in einer Woche.');
  const sessions = [];
  let day = 0;
  let runs = 0;
  let sum = 0;
  let count = 0;
  for (const s of x.sessions) {
    if (!isObj(s) || !int(s.d, day, 6)) return fail('Die Reihenfolge der Züge ist ungültig.');
    day = s.d;
    if (s.run) {
      if (s.run !== true || ++runs > MAX_RUNS) return fail('Es zählen höchstens zwei Läufe pro Woche.');
      sessions.push({ d: s.d, run: true });
      continue;
    }
    const up = {};
    if (s.up != null && !isObj(s.up)) return fail('Die Sterne sind ungültig.');
    for (const [c, n] of Object.entries(s.up ?? {})) {
      if (!CLASS_ORDER.includes(c) || !int(n, 1, 3)) return fail('Die Sterne sind ungültig.');
      up[c] = n;
    }
    if (!Array.isArray(s.moves) || s.moves.length > LIMITS.moves) return fail('Zu viele Züge in einer Einheit.');
    const moves = [];
    for (const m of s.moves) {
      if (!isObj(m) || !CLASS_ORDER.includes(m.c) || !int(m.v, 1, WEEK_BUDGET * MAX_QUALITY)) return fail('Ein Zug ist ungültig.');
      if (m.ex != null && (typeof m.ex !== 'string' || !/^(ladder:)?[a-z0-9-]{1,40}$/.test(m.ex))) return fail('Eine Übung ist ungültig.');
      sum += m.v;
      count++;
      moves.push({ c: m.c, v: m.v, ...(m.ex != null ? { ex: m.ex } : {}), ...(m.r ? { r: true } : {}) });
    }
    sessions.push({ d: s.d, up, moves });
  }
  // Mehr als 100 % des Plans gibt es nicht; ½ je Zug ist Rundung.
  if (sum > WEEK_BUDGET * MAX_QUALITY + count / 2) return fail('Die Züge sind zusammen zu stark.');

  const name = typeof x.name === 'string' ? cleanName(x.name) : '';
  return {
    ok: true,
    banner: {
      v: x.v, week: x.week, ...(name ? { name } : {}), ...(x.king === true ? { king: true } : {}), ...(x.paused === true ? { paused: true } : {}),
      ...(x.hero != null ? { hero: x.hero } : {}), ...(x.lead != null ? { lead: x.lead } : {}), units, sessions,
    },
  };
}

/** Banner → Text (nur Buchstaben, Ziffern, - und _). Wirft bei einem ungültigen Banner. */
export function encode(army) {
  const r = checkBanner(army);
  if (!r.ok) throw new Error(r.error);
  const bytes = new TextEncoder().encode(JSON.stringify(r.banner));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return PREFIX + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** Text → geprüftes Banner. Leerzeichen und Umbrüche vom Kopieren stören nicht. */
export function decode(text) {
  const bad = { ok: false, error: 'Der Code ist unvollständig oder beschädigt.' };
  const t = String(text ?? '').replace(/\s+/g, '');
  if (!t.startsWith(PREFIX) || t.length > LIMITS.code) return bad;
  try {
    const bin = atob(t.slice(PREFIX.length).replace(/-/g, '+').replace(/_/g, '/'));
    const json = new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(bin, (ch) => ch.charCodeAt(0)));
    return checkBanner(JSON.parse(json));
  } catch {
    return bad;
  }
}
