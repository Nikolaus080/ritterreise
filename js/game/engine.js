// Spiel-Engine (rein): rechnet den ganzen Spielstand aus dem Trainingsverlauf nach (Abschnitt 9).
// Nichts davon ändert Training, Stufen oder Gewichte. Gespeichert werden nur Entscheidungen (kv „game“):
// Start des Kampfs, Weg auf der Karte, Antworten zum Joker, geöffnete Truhen, benutzte Tränke.

import { MUSCLES, LADDERS, levelOf } from '../catalog.js';
import { isRun, isStrength, weekStart, isoWeek } from '../logic/misc.js';
import { entryRecords } from '../logic/stats.js';
import {
  CLASSES, CLASS_ORDER, CLASS_OF_GROUP, SPECIAL, STANDS, PEASANT_TALENTS, REGIONS, MONSTER_NAMES, N, RARITY, CHESTS,
  MATERIAL_OF_AREA, SLOTS, GEAR, SET_BONUS, SHOP, SELL, BREW, smithCost,
  PILATES_BRANCH, BAND_LEVELS,
} from './world.js';
import { TALENTS, GATES, CROSS, maxRank, talentText } from './talents.js';
import { SEALS, ARTIFACTS, PARTS, BOSS_PART, dropPart, doneLevels, oldTitles, sealStage } from './skilltree.js';
import { RITUAL_BONUS, vowKept, ritualBonusOf } from '../logic/rituals.js';

const DAY = 864e5;
const t = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;
export const dayKey = (d) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
};
const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

/** Deterministischer Zufall (mulberry32) aus einer Zahl. */
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let x = a;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Kurven ----------
export const levelNeed = (n) => N.lvA + N.lvB * (n - 1);
export const classNeed = (n) => N.klA + N.klB * (n - 1);
export function levelFromXp(xp, need = levelNeed) {
  let level = 1;
  let rest = xp;
  while (rest >= need(level)) { rest -= need(level); level++; }
  return { level, into: rest, need: need(level), start: xp - rest };
}
export const hpMax = (level, paladin, talents = []) => Math.round((100 + 10 * level) * (1 + 0.02 * paladin) * (talents.includes('zaehigkeit') ? 1.1 : 1));
export const armorOf = (paladin, gearArmor = 0) => 2 + paladin / 3 + gearArmor;

// ---------- XP-Profil ----------
/** Verteilung einer Übung auf die Klassen: Hauptgruppe 70 %, die übrigen teilen 30 %. */
export function xpProfile(muscles) {
  const groups = [];
  for (const m of muscles ?? []) {
    const g = MUSCLES[m]?.group;
    if (g && !groups.includes(g)) groups.push(g);
  }
  if (!groups.length) return {};
  if (groups.length === 1) return { [CLASS_OF_GROUP[groups[0]]]: 1 };
  const out = { [CLASS_OF_GROUP[groups[0]]]: 0.7 };
  for (const g of groups.slice(1)) out[CLASS_OF_GROUP[g]] = (out[CLASS_OF_GROUP[g]] ?? 0) + 0.3 / (groups.length - 1);
  return out;
}

/** Qualität einer Übung gegen das eigene Tagesziel (9.2). */
export function quality(entry, records = []) {
  const sets = entry.sets ?? [];
  if (!sets.length) return 0;
  let q = 1;
  const goal = Number(entry.goal);
  if (records.length) q = 1.5;
  else if (goal > 0) {
    const vals = sets.map((s) => (s.quality === 'nicht' ? 0 : Number(s.value) || 0)); // Pilates: „nicht geschafft“ zählt nicht als Ziel
    const best = Math.max(...vals);
    if (best > goal) q = 1.2;
    else if (best < goal) q = 0.5;
  }
  const rirOk = sets.every((s) => s.rir == null || (Number(s.rir) >= 0 && Number(s.rir) <= 3));
  return q * (rirOk ? 1.1 : 1);
}

/** Klassen-XP einer Übung vor Boni. */
export function entryXp(entry, records = [], levelUp = false) {
  const kind = entry.kind === 'skill' ? 'skill' : entry.kind === 'isolation' ? 'isolation' : 'compound';
  const stage = entry.kind === 'skill' && entry.ladder && entry.stage ? levelOf(entry.ladder, entry.stage) : 1;
  const base = N.xpKind[kind] * (1 + N.stageBonus * (Math.max(1, stage) - 1));
  return base * quality(entry, records) * (levelUp ? 1.5 : 1);
}

// ---------- Karte ----------
/** Feldkarte einer Region: Spalten mit 1–2 Feldern, am Ende der Endboss. Deterministisch je Region und Runde. */
export function regionMap(regionIdx, lap = 0) {
  const R = REGIONS[Math.min(regionIdx, REGIONS.length - 1)];
  const r = rng(1009 * (regionIdx + 1) + 7919 * lap);
  const cols = [];
  for (let k = 0; k < R.fights; k++) {
    if (k === Math.floor(R.fights / 2)) cols.push({ fields: [{ type: 'schatz' }] });
    const alt = r() < 0.55 ? 'elite' : 'lager';
    cols.push({ fields: k % 3 === 2 || k === 0 ? [{ type: 'monster' }] : [{ type: 'monster' }, { type: alt }] });
  }
  cols.push({ fields: [{ type: 'schatz' }] });
  cols.push({ fields: [{ type: 'boss' }] });
  return { region: R, cols };
}

export function monsterFor(regionIdx, type, loopLevel = 0) {
  const R = REGIONS[Math.min(regionIdx, REGIONS.length - 1)];
  const id = type === 'boss' ? R.boss : type === 'elite' ? R.elite : R.normal;
  const extra = Math.max(0, regionIdx - (REGIONS.length - 1)) + loopLevel;
  const base = R.units * N.unitDamage * (1 + N.regionHp * regionIdx) * (1 + 0.1 * extra);
  const hp = Math.round(base * (type === 'boss' ? 3 : type === 'elite' ? 1.5 : 1));
  return { id, name: MONSTER_NAMES[id] ?? id, type, hp, hpMax: hp, weak: R.weak, region: R.id };
}

export const monsterAttack = (regionIdx, boss) => (N.attack + N.attackRegion * regionIdx) * (boss ? N.bossFactor : 1);

// ---------- Truhen ----------
/**
 * Inhalt einer Truhe. `setClass` = Klasse des Charakternamens: ab Waffenträger fallen vor allem Teile ihres Sets (9.7).
 * Vorher nur allgemeine Items, und zwar Amulett und Umhang.
 */
export function chestContents(type, regionIdx, seed, lucky = false, opts = {}) {
  const r = rng(seed);
  const C = CHESTS[type];
  const gold = Math.round((N.gold[type] + N.tradeGold) * (1 + N.regionLoot * regionIdx));
  const out = { gold, items: [] };
  const roll = r();
  const gearItem = () => {
    const [lo, hi] = C.rarity;
    const ri = Math.min(hi, lo + (r() < (lucky ? 0.45 : 0.3) ? 1 : 0));
    const late = !!opts.waffentraeger;
    const slot = late ? SLOTS[Math.floor(r() * SLOTS.length)] : r() < 0.5 ? 'amulett' : 'umhang';
    const set = late && opts.setClass && r() < 0.6 ? opts.setClass : null;
    return { kind: 'gear', slot, rarity: RARITY[ri].id, pct: RARITY[ri].pct, set };
  };
  if (roll < 0.3) out.items.push({ kind: 'heiltrank' });
  else if (roll < 0.43) out.items.push({ kind: 'xptrank' });
  else if (roll < 0.52) out.items.push({ kind: 'jokeramulett' });
  else out.items.push(gearItem());
  if (type === 'legendaer') {
    const g = gearItem();
    const ri = Math.max(3, RARITY.findIndex((x) => x.id === g.rarity));
    out.items.push({ ...g, rarity: RARITY[ri].id, pct: RARITY[ri].pct });
  }
  return out;
}

// ---------- Siegel und Titel ----------
/** Höchste je erreichte Stufe einer Leiter (Siegel bleiben offen, 9.4). */
export function bestLevels(ladders = {}, levelLog = []) {
  const out = {};
  for (const id of Object.keys(LADDERS)) {
    const cur = ladders[id];
    let lv = typeof cur === 'number' ? cur : cur ? levelOf(id, cur) : 0;
    for (const l of levelLog) if (l.ladder === id) lv = Math.max(lv, Number(l.to) || 0);
    out[id] = lv;
  }
  return out;
}
/** Höchste Stufe je Leiter, wie sie zum Zeitpunkt `until` (ms) war. Spätere Level-ups zählen nicht. */
export function levelsAt(ladders = {}, levelLog = [], until = Infinity) {
  const log = [...levelLog].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const then = { ...ladders };
  const seen = new Set();
  for (const l of log) {
    if (Date.parse(l.at) <= until || seen.has(l.ladder)) continue;
    seen.add(l.ladder);
    then[l.ladder] = Number(l.from) || 0;
  }
  return bestLevels(then, log.filter((l) => Date.parse(l.at) <= until));
}
export function seals(ladderId, level) {
  const n = LADDERS[ladderId]?.stages.length ?? 1;
  return [0.25, 0.5, 0.75, 1].filter((p) => level >= Math.ceil(p * n)).length;
}
/** Übung eines Eintrags: Leiter, sonst Einzelübung. */
const exerciseId = (e) => e.ladder ?? e.optionId ?? e.baseKey;
/**
 * Weiteste trainierte Stufe einer Pilates-Übung aus dem Verlauf, ohne leichte Einheiten.
 * Leiter: Stufe des Eintrags (auch Stufe 1, die nicht im levelLog steht). Band-Übung: höchste Bandstärke
 * mit mindestens einem Satz im Wiederholungsbereich.
 */
function trainedLevel(id, sessions) {
  let lv = 0;
  for (const s of sessions) {
    if (!isStrength(s) || s.light) continue;
    for (const e of s.entries ?? []) {
      if (exerciseId(e) !== id) continue;
      const done = (e.sets ?? []).filter((x) => x.quality !== 'nicht' && Number(x.value) > 0);
      if (e.ladder) { if (done.length && e.stage) lv = Math.max(lv, levelOf(id, e.stage)); continue; }
      if (e.loadMode !== 'band') continue;
      for (const x of done) if (Number(x.value) >= (e.range?.[0] ?? 1)) lv = Math.max(lv, Number(x.kg) || 0);
    }
  }
  return lv;
}
/** Siegel je Ast aus Pilates: Leiterstufe oder Bandstärke auf 25/50/75/100 % umgerechnet, die weiteste Übung zählt. */
export function pilatesSeals(best = {}, sessions = []) {
  const out = {};
  for (const [id, branch] of Object.entries(PILATES_BRANCH)) {
    const lv = Math.max(best[id] ?? 0, trainedLevel(id, sessions));
    const n = LADDERS[id] ? seals(id, lv) : Math.min(BAND_LEVELS, lv);
    if (n) out[branch] = Math.max(out[branch] ?? 0, n);
  }
  return out;
}
/** Mögliche Siegel eines Asts: Leiter, Gym-Rekordziel oder Pilates, dazu die Querverbindung vor Siegel I. */
export function branchSeals(ladderId, best, gym = {}, pilates = {}, reached = best) {
  const n = Math.max(seals(ladderId, best[ladderId] ?? 0), Math.min(4, gym[ladderId] ?? 0), pilates[ladderId] ?? 0);
  const x = CROSS.find((c) => c.ladder === ladderId);
  if (x && (reached[x.needs] ?? 0) < x.level) return 0;
  return n;
}
export const classOfLadder = (ladderId) => CLASS_ORDER.find((c) => CLASSES[c].branches.includes(ladderId)) ?? null;

// ---------- Simulation ----------
const isPaused = (pauses, day) => pauses.some((p) => {
  const a = startOfDay(p.startedAt).getTime();
  const b = p.endedAt ? startOfDay(p.endedAt).getTime() : Infinity;
  return day.getTime() >= a && day.getTime() < b;
});
const MONSTER_ARMOR = { monster: 0, elite: 0.15, boss: 0.25 };
const IGNORE_ARMOR = new Set(['lanze', 'blitz', 'durchschlag']);
const RITTER_SPECIALS = new Set(['schildstoss', 'einhand', 'lanze']);

/**
 * Spielt den ganzen Verlauf Tag für Tag nach.
 * @param {object} x { sessions, plan, meta, ladders, game, now, gym }
 *   gym = { ladderId: geschaffte Gym-Rekordziele } (aus logic/gymgoals.js), oder eine Funktion,
 *   die das für eine Liste von Einheiten liefert (dann bleibt das Set alter Truhen auch bei neuen Rekordzielen gleich)
 */
export function simulate({ sessions = [], plan = {}, meta = {}, ladders = {}, game = {}, now = new Date(), gym: gymOf = {} }) {
  const gymFor = typeof gymOf === 'function' ? gymOf : () => gymOf;
  const week = plan.week ?? [];
  const sorted = [...sessions].filter((s) => isStrength(s) || isRun(s)).sort((a, b) => t(a) - t(b));
  const pauses = [...(meta.pauses ?? []), ...(meta.pause?.active ? [meta.pause] : [])];
  const levelLog = meta.levelLog ?? [];
  const choices = game.path ?? {};
  const jokerAnswers = game.joker ?? {};
  const vows = game.vows ?? {};
  const combatFrom = game.startedAt ? startOfDay(game.startedAt).getTime() : Infinity;
  const best = bestLevels(ladders, levelLog);
  const gym = gymFor(sorted);
  const pilates = pilatesSeals(best, sorted);
  // Geschaffte Stufen öffnen Prüfungen. Die alte Regel (Stufe nur erreicht) gilt noch für Entscheidungen von vor dem neuen Skilltree.
  const done = doneLevels(best, sorted);
  const sealOf = (ladder) => branchSeals(ladder, done, gym, pilates, best);
  const oldSealOf = (ladder) => branchSeals(ladder, best, gym, pilates);
  const treeFrom = game.tree?.from ? Date.parse(game.tree.from) : Infinity;
  const at = (x) => Date.parse(x.at) || 0;
  // Alle Entscheidungen des Spielers als Zeitachse (Tränke, Talente, Tore, Handel, Spezialattacken).
  const actions = [
    ...(game.used ?? []).map((x) => ({ ...x, act: 'use' })),
    ...(game.talentLog ?? []).map((x) => ({ ...x, act: 'talent' })),
    ...(game.respec ?? []).map((x) => ({ ...x, act: 'respec' })),
    ...(game.trades ?? []).map((x, i) => ({ ...x, act: 'trade', idx: i })),
    ...Object.entries(game.gates ?? {}).map(([cls, a]) => ({ at: a, cls, act: 'gate' })),
    ...(game.sealLog ?? []).map((x) => ({ ...x, act: 'seal' })),
    ...(game.merges ?? []).map((x) => ({ ...x, act: 'merge' })),
    ...(game.ringLog ?? []).map((x) => ({ ...x, act: 'ring' })),
  ].sort((a, b) => at(a) - at(b));
  const readyList = [...(game.ready ?? [])].sort((a, b) => at(a) - at(b));

  const st = {
    xp: 0, classXp: Object.fromEntries(CLASS_ORDER.map((c) => [c, 0])),
    hp: null, gold: 0, materials: { eisenerz: 0, leder: 0, holz: 0, kristall: 0, kraeuter: 0 },
    consumables: { heiltrank: 0, xptrank: 0, jokeramulett: 0, vergessen: 0 }, mana: 0,
    chests: [], gear: [], streak: 0, weeks: [], defeats: 0, bossesDefeated: 0,
    region: 0, lap: 0, col: 0, monster: null, xpPotion: false, firstStrikeDone: false,
    events: [], monthJoker: {}, gates: {}, alloc: {}, charges: {}, treasury: [], trades: [],
    taken: {}, loans: {}, rings: 0, frags: {}, merged: {},
    fx: { dodgeN: 0, umkehr: 0, bann: 0, standN: 0, standV: 0, bollwerk: 0, sturm: null, gegen: 0, wall: 0, burn: 0, pierce: 0, falke: false, step: 0, clear: 0, felsUsed: false },
    lastUnitDamage: 0, specialsUsed: 0, weekPaladinXp: 0,
  };
  const ev = (a, type, data = {}) => st.events.push({ at: a, type, ...data });

  const playerLevel = () => levelFromXp(st.xp).level;
  const classLevel = (c) => levelFromXp(st.classXp[c], classNeed).level;
  const talents = () => PEASANT_TALENTS.slice(0, Math.max(0, Math.min(4, playerLevel() - 1))).map((x) => x.id);
  const knappe = () => talents().length >= 4;
  const stand = () => (playerLevel() >= 10 && st.bossesDefeated >= 1 && knappe() ? 3 : knappe() ? 2 : playerLevel() >= 2 ? 1 : 0);
  // Talente: Rang eines Talents, Summe einer Wirkung über alle Äste, Meistertalent gesetzt?
  const rank = (ladder, k) => st.alloc[`${ladder}:${k}`] ?? 0;
  const fxSum = (key) => {
    let v = 0;
    for (const [lk, r] of Object.entries(st.alloc)) {
      const [ladder, k] = lk.split(':');
      const tal = TALENTS[ladder]?.[+k];
      if (tal && tal.fx === key && r > 0) v += tal.master ? 1 : tal.v[r - 1];
    }
    return v;
  };
  const has = (key) => fxSum(key) > 0;
  const spent = (c) => CLASSES[c].branches.reduce((a, b) => a + [0, 1, 2, 3].reduce((x, k) => x + rank(b, k), 0), 0);
  const freePoints = (c) => classLevel(c) - 1 - spent(c);
  // Siegel: abgelegte Prüfungen je Leiter, dazu höchstens ein mit dem Siegelring geliehenes je Klasse.
  const takenOf = (ladder) => st.taken[ladder] ?? 0;
  const lent = (ladder) => { const l = st.loans[classOfLadder(ladder)]; return !!l && l.ladder === ladder && l.k === takenOf(ladder); };
  const stageOf = (c) => Math.min(...CLASSES[c].branches.map((b) => takenOf(b) + (lent(b) ? 1 : 0)));
  const classOpen = (c) => knappe() && !!st.gates[c];
  /** Übungen, die der Leiter bis zum nächsten Siegel fehlen. */
  const toGo = (ladder) => (sealOf(ladder) > takenOf(ladder) ? 0 : Math.max(0, sealStage(ladder, takenOf(ladder)) - (done[ladder] ?? 0)));
  /** Leitern, die für den nächsten Titel noch fehlen, die nächstliegende zuerst. */
  const missing = (c) => {
    const k = stageOf(c);
    if (k >= SEALS) return [];
    return CLASSES[c].branches.filter((b) => takenOf(b) + (lent(b) ? 1 : 0) === k).sort((a, b) => toGo(a) - toGo(b));
  };
  const canSeal = (ladder) => {
    const c = classOfLadder(ladder);
    const k = takenOf(ladder);
    return !!c && classOpen(c) && k < SEALS && stageOf(c) >= k && sealOf(ladder) > k && (k === 0 || rank(ladder, k - 1) > 0);
  };
  const canRing = (ladder) => {
    const c = classOfLadder(ladder);
    return !!c && classOpen(c) && st.rings > 0 && !st.loans[c] && missing(c).includes(ladder);
  };
  const canTalent = (ladder, k) => {
    const c = classOfLadder(ladder);
    if (!c || !TALENTS[ladder]) return false;
    if (!knappe() || !st.gates[c]) return false;
    if (rank(ladder, k) >= maxRank(k)) return false;
    if (k > 0 && rank(ladder, k - 1) < 1) return false;
    if (takenOf(ladder) < k + 1) return false;
    return freePoints(c) >= 1;
  };
  // Ausrüstung: gewählte Teile, sonst das beste je Platz.
  const equipped = () => {
    const out = {};
    for (const slot of SLOTS) {
      const want = game.equip?.[slot];
      const own = st.gear.filter((g) => g.slot === slot);
      out[slot] = own.find((g) => g.id === want) ?? own.reduce((a, g) => (!a || g.pct > a.pct ? g : a), null);
      if (!out[slot]) delete out[slot];
    }
    return out;
  };
  const gearSum = (effect) => Object.values(equipped()).filter((g) => GEAR[g.slot].effect === effect).reduce((a, g) => a + g.pct, 0);
  const fullSet = () => {
    const eq = Object.values(equipped());
    if (eq.length < SLOTS.length) return null;
    const s = eq[0].set;
    return s && eq.every((g) => g.set === s) ? s : null;
  };
  const setDmg = (c) => {
    const eq = Object.values(equipped()).filter((g) => g.set === c);
    return eq.reduce((a, g) => a + g.pct / 200, 0) + (fullSet() === c ? SET_BONUS.dmg : 0);
  };
  const gearXp = () => gearSum('xp') / 100;
  const gearArmor = () => gearSum('armor') / 3;
  const armorNow = () => armorOf(classLevel('paladin'), gearArmor()) + fxSum('armor');
  const maxHp = () => Math.round(hpMax(playerLevel(), classLevel('paladin'), talents())
    * (1 + fxSum('hp') + gearSum('hp') / 200 + st.fx.bollwerk));
  const wachBonus = () => Math.min(N.wachMax, st.streak * N.wachStep);
  const harmonie = () => {
    if (!has('harmonie')) return 0;
    const lv = CLASS_ORDER.map(classLevel);
    return Math.max(...lv) - Math.min(...lv) <= 3 ? 0.1 : 0;
  };
  const playerXpGain = () => N.grundXP * (1 + Math.min(N.bonusCap, wachBonus() + (talents().includes('fleiss') ? 0.05 : 0) + gearXp() + harmonie()));
  const map = () => regionMap(st.region, st.lap);
  const fieldAt = (col) => {
    const m = map();
    const c = m.cols[Math.min(col, m.cols.length - 1)];
    const pick = choices[`${st.region}:${st.lap}:${col}`] ?? 0;
    return c.fields[Math.min(pick, c.fields.length - 1)];
  };
  const named = (doneBy = done, sealBy = sealOf) => {
    // S8: Klasse mit dem weitesten Ast in Prozent, bei Gleichstand das höhere Klassenlevel; nur mit offenem Tor.
    const far = (c) => Math.max(...CLASSES[c].branches.map((b) => Math.max((doneBy[b] ?? 0) / LADDERS[b].stages.length, sealBy(b) / SEALS)));
    return CLASS_ORDER.filter(classOpen).reduce((a, c) => (!a || far(c) > far(a) || (far(c) === far(a) && classLevel(c) > classLevel(a)) ? c : a), null);
  };
  /** Regel bis Version 2.2: Klasse mit den meisten Siegeln, ohne Siegel keine. */
  const oldNamed = (sealBy) => {
    let bestC = null;
    let bestS = 0;
    for (const c of CLASS_ORDER.filter(classOpen)) {
      const s = Math.max(0, ...CLASSES[c].branches.map(sealBy));
      if (s > bestS || (s === bestS && s > 0 && classLevel(c) > classLevel(bestC))) { bestS = s; bestC = c; }
    }
    return bestC;
  };
  /**
   * Klasse, deren Set eine Truhe vom Zeitpunkt `a` enthält. Schon gefundene Teile dürfen sich nie ändern, deshalb zählt der Stand
   * von damals. Truhen von vor dem neuen Skilltree behalten die alte Regel mit dem Stand bei der Umstellung.
   */
  const setClasses = new Map();
  const setClassOf = (a) => {
    const isOld = Date.parse(a) < treeFrom;
    const until = isOld ? treeFrom : Date.parse(a);
    if (!setClasses.has(until)) {
      const levels = levelsAt(ladders, levelLog, until);
      const list = sorted.filter((s) => t(s) <= until);
      const gymThen = gymFor(list);
      const pilatesThen = pilatesSeals(levels, list);
      const doneThen = doneLevels(levels, list);
      setClasses.set(until, isOld
        ? { seal: (b) => branchSeals(b, levels, gymThen, pilatesThen) }
        : { done: doneThen, seal: (b) => branchSeals(b, doneThen, gymThen, pilatesThen, levels) });
    }
    const x = setClasses.get(until);
    return isOld ? oldNamed(x.seal) : named(x.done, x.seal);
  };
  // Bruchstücke des Artefakts dieser Region (nur beim ersten Mal, also höchstens ein Siegelring je Region).
  const partsHere = () => (st.lap ? null : (st.frags[REGIONS[st.region].id] ??= []));
  const findPart = (k, a) => { const have = partsHere(); have.push(k); ev(a, 'fragment', { name: ARTIFACTS[st.region].name, n: have.length, boss: k === BOSS_PART }); };
  const lootPart = (boss, a) => {
    const have = partsHere();
    if (!have) return;
    if (boss) { if (!have.includes(BOSS_PART)) findPart(BOSS_PART, a); return; }
    const fights = map().cols.slice(st.col).filter((_, i) => ['monster', 'elite'].includes(fieldAt(st.col + i).type)).length;
    const k = dropPart(have, fights, rng(st.region * 7717 + st.chests.length * 101 + st.col * 13 + 5));
    if (k != null) findPart(k, a);
  };
  const openChest = (type, a, why) => {
    const id = `c-${st.region}-${st.lap}-${st.col}-${st.chests.length}`;
    const seed = st.chests.length * 7907 + st.region * 104729 + st.col * 31 + st.lap * 13;
    const c = chestContents(type, st.region, seed, talents().includes('glueckspilz'), { waffentraeger: stand() >= 3, setClass: stand() >= 3 ? setClassOf(a) : null });
    st.chests.push({ id, type, at: a, why, ...c });
    st.gold += c.gold;
    c.items.forEach((it, i) => {
      if (it.kind === 'gear') st.gear.push({ ...it, id: `${id}-${i}` });
      else st.consumables[it.kind] = (st.consumables[it.kind] ?? 0) + 1;
    });
  };
  const resetFight = () => { st.fx.burn = 0; st.fx.pierce = 0; st.fx.falke = false; };
  // Felder ohne Kampf sofort besuchen, bis ein Monster dasteht.
  const arrive = (a) => {
    for (let guard = 0; guard < 50; guard++) {
      const m = map();
      if (st.col >= m.cols.length) {
        st.bossesDefeated++;
        ev(a, 'region', { region: m.region.name });
        st.region++;
        if (st.region >= REGIONS.length) { st.lap++; st.region = REGIONS.length - 1; }
        st.col = 0;
        st.fx.bollwerk = 0;
        st.fx.felsUsed = false;
        st.hp = Math.min(st.hp, maxHp());
        continue;
      }
      const f = fieldAt(st.col);
      if (f.type === 'schatz') { openChest('silber', a, 'Schatz'); st.col++; continue; }
      if (f.type === 'lager') {
        if (has('flamme')) { st.hp = maxHp(); if (rank('shrimp', 1)) st.charges.shrimp = Math.min(1, (st.charges.shrimp ?? 0) + 1); } else st.hp = Math.min(maxHp(), st.hp + Math.round(0.3 * maxHp()));
        ev(a, 'camp');
        st.col++;
        continue;
      }
      // Vor dem Endboss sind die vier äußeren Teile sicher da.
      if (f.type === 'boss' && partsHere()) for (const k of [0, 1, 2, 3]) if (!partsHere().includes(k)) findPart(k, a);
      st.monster = { ...monsterFor(st.region, f.type === 'boss' ? 'boss' : f.type, st.lap), fresh: true };
      st.firstStrikeDone = false;
      resetFight();
      return;
    }
  };
  const defeatMonster = (a) => {
    const m = st.monster;
    ev(a, 'win', { monster: m.name, boss: m.type === 'boss' });
    lootPart(m.type === 'boss', a);
    const lucky = talents().includes('glueckspilz');
    const type = m.type === 'boss' ? 'legendaer' : m.type === 'elite' ? 'gold' : rng(st.chests.length * 31 + st.region * 97 + st.col)() < N.silver + (lucky ? 0.1 : 0) ? 'silber' : 'holz';
    openChest(type, a, m.name);
    if (m.type === 'boss' && has('urteil')) openChest('legendaer', a, `${m.name} (Gottesurteil)`);
    st.monster = null;
    st.col++;
    arrive(a);
  };
  /** Schaden auf das Monster. Rüstung von Elite und Endboss mindert ihn, Überschuss geht nur mit Kettenblitz weiter. */
  const hit = (dmg, a, ignoreArmor = false) => {
    if (!st.monster || dmg <= 0) return 0;
    let d = dmg * (ignoreArmor ? 1 : 1 - MONSTER_ARMOR[st.monster.type]) * (1 + st.fx.pierce);
    d = Math.round(d);
    const dealt = Math.min(d, st.monster.hp);
    st.monster.hp -= d;
    if (st.monster.hp <= 0) {
      const over = -st.monster.hp;
      defeatMonster(a);
      const chain = fxSum('chain');
      if (chain && over > 0 && st.monster) { st.monster.hp = Math.max(1, st.monster.hp - Math.round(over * chain)); }
    }
    return dealt;
  };
  const heal = (frac) => { st.hp = Math.min(maxHp(), st.hp + Math.round(frac * maxHp())); };

  // ---------- Spezialattacken ----------
  const learned = () => Object.keys(TALENTS).filter((l) => rank(l, 1) > 0);
  const charge = (ladder, n = 1) => {
    if (!rank(ladder, 1)) return;
    const cap = (ladder === 'muscleup' && has('doppelsprung')) || (ladder === 'einarmcurl' && has('koecher')) ? 2 : 1;
    st.charges[ladder] = Math.min(cap, (st.charges[ladder] ?? 0) + n);
  };
  const specialValue = (ladder) => TALENTS[ladder][1].v[rank(ladder, 1) - 1];
  /** Welche Spezialattacke nach dieser Einheit? Bereitgelegte zuerst, sonst automatisch die passendste. */
  const pickSpecial = (s, unitDmg) => {
    const ready = readyList.filter((r) => at(r) <= t(s)).at(-1);
    const avail = learned().filter((l) => (st.charges[l] ?? 0) > 0 || st.mana > 0);
    if (!avail.length) return null;
    if (ready && avail.includes(ready.ladder) && !st.readyUsed?.has(ready.at)) { st.readyUsed = st.readyUsed ?? new Set(); st.readyUsed.add(ready.at); return ready.ladder; }
    const charged = avail.filter((l) => (st.charges[l] ?? 0) > 0);
    const pool = charged.length ? charged : avail;
    const m = st.monster;
    const score = (l) => {
      const tal = TALENTS[l][1];
      if (tal.special === 'heal') return st.hp < 0.5 * maxHp() ? 1000 : 1;
      if (tal.fx === 'tod') return m && m.type !== 'boss' && (m.type !== 'elite' || has('toedlich')) && m.hp - unitDmg < specialValue(l) * m.hpMax ? 900 : 0;
      if (tal.special === 'attack') return 100 + specialValue(l) * 100;
      return 50 + (tal.fx === 'standhaft' || tal.fx === 'bollwerk' ? 10 : 0);
    };
    const pick = pool.reduce((a, l) => (score(l) > score(a) ? l : a), pool[0]);
    return score(pick) > 0 ? pick : null;
  };
  const useSpecial = (ladder, unitDmg, a) => {
    if ((st.charges[ladder] ?? 0) > 0) st.charges[ladder]--;
    else if (st.mana > 0) st.mana--;
    else return;
    st.specialsUsed++;
    const tal = TALENTS[ladder][1];
    const v = specialValue(ladder);
    const m = st.monster;
    const boss = m?.type === 'boss';
    let dmg = 0;
    let note = '';
    const bannerF = RITTER_SPECIALS.has(tal.fx) && has('banner') ? 1.2 : 1;
    switch (tal.fx) {
      case 'schildstoss': dmg = v * unitDmg * bannerF; st.fx.wall = Math.max(0.3, fxSum('wall')); break;
      case 'einhand': dmg = v * unitDmg * bannerF * (boss ? 1 + fxSum('wucht') : 1);
        if (has('gnade') && m && !boss && m.hp - dmg < 0.2 * m.hpMax) { dmg = m.hp + 1; note = 'Gnadenstoß'; } break;
      case 'lanze': dmg = v * unitDmg * bannerF * (m?.type === 'elite' ? 2 : 1); break;
      case 'tod': if (m && !boss && (m.type !== 'elite' || has('toedlich')) && m.hp < v * m.hpMax) { dmg = m.hp + 1; note = 'Todesstoß'; } break;
      case 'sprung': dmg = v * unitDmg * Math.max(2, fxSum('critx')); break;
      case 'blitz': dmg = v * unitDmg * (has('gewitter') ? 2 : 1); break;
      case 'meteor': dmg = v * unitDmg; st.fx.burn = fxSum('burn');
        if (has('sternenfall') && m && m.type === 'monster' && m.hp - dmg < 0.3 * m.hpMax) { dmg = m.hp + 1; note = 'Sternenfall'; } break;
      case 'durchschlag': dmg = v * unitDmg; st.fx.pierce = fxSum('pierce'); break;
      case 'doppelpfeil': {
        const third = rng(st.specialsUsed * 131 + st.chests.length)() < fxSum('hail');
        dmg = v * unitDmg * (third ? 3 : 2);
        if (third) note = 'dritter Pfeil';
        break;
      }
      case 'hammer': dmg = v * unitDmg * (boss ? 2 : 1); break;
      case 'faust': {
        dmg = v * unitDmg;
        const low = st.hp < 0.3 * maxHp() && has('berg');
        heal((fxSum('breath') || 0.15) * (low ? 2 : 1));
        break;
      }
      case 'meditation': heal(v); st.fx.clear = fxSum('clear'); break;
      case 'klinge': st.fx.dodgeN = v; break;
      case 'umkehr': st.fx.umkehr = v; break;
      case 'bann': st.fx.bann = v; if (has('falke')) st.fx.falke = true; break;
      case 'standhaft': st.fx.standN = fxSum('stand') || 3; st.fx.standV = v; break;
      case 'bollwerk': { const before = maxHp(); st.fx.bollwerk = Math.max(st.fx.bollwerk, v); st.hp += maxHp() - before; break; }
      case 'sturm': st.fx.sturm = { v }; if (m && v) dmg = v * m.hpMax; break;
      case 'gegenstrom': st.fx.gegen = v; break;
      default: break;
    }
    const dealt = dmg > 0 ? hit(dmg, a, IGNORE_ARMOR.has(tal.fx) || note === 'Todesstoß' || note === 'Gnadenstoß' || note === 'Sternenfall' || tal.fx === 'sturm') : 0;
    ev(a, 'special', { name: tal.name, damage: dealt, note, monster: m?.name });
  };

  // ---------- Krafteinheit ----------
  const strength = (s, combat) => {
    const a = s.endedAt;
    const lvBefore = playerLevel();
    const before = sessions.filter((x) => t(x) < t(s) && isStrength(x) && !x.light).flatMap((x) => x.entries ?? []);
    const weakestC = CLASS_ORDER.reduce((x, c) => (st.classXp[c] < st.classXp[x] ? c : x), CLASS_ORDER[0]);
    const potion = st.xpPotion ? 2 : 1;
    st.xpPotion = false;
    const clear = st.fx.clear;
    st.fx.clear = 0;
    const ritualB0 = ritualBonusOf(s);
    const dayLog = levelLog.filter((l) => dayKey(l.at) === dayKey(a) && l.to > l.from);
    const m = st.monster;
    const fresh = !!m?.fresh;
    let damage = 0;
    let crits = 0;
    let quakes = 0;
    const perClass = {};
    const vulnF = Math.max(1.5, fxSum('vuln'));
    const critChance = fxSum('crit');
    const critX = Math.max(2, fxSum('critx'));
    const ambushN = fresh ? fxSum('ambush') : 0;
    const r = rng(t(s) % 1e9);
    let idx = 0;
    for (const e of s.entries ?? []) {
      if (!e.sets?.length) continue;
      const recs = entryRecords(e, before);
      const lvUp = !!e.ladder && dayLog.some((l) => l.ladder === e.ladder);
      const xp = entryXp(e, recs, lvUp);
      const prof = xpProfile(e.muscles);
      const crit = idx < ambushN || r() < critChance;
      idx++;
      if (crit) crits++;
      for (const [c, share] of Object.entries(prof)) {
        const weakB = c === weakestC ? N.weakest * (1 + fxSum('balance')) : 0;
        const ritualB = ritualB0[c] ?? 0;
        const setB = fullSet() === c ? SET_BONUS.xp : 0;
        const bonus = Math.min(N.bonusCap, wachBonus() + gearXp() + weakB + ritualB + setB + clear);
        const gain = xp * share * (1 + bonus) * potion;
        st.classXp[c] += gain;
        if (c === 'paladin') st.weekPaladinXp += gain;
        perClass[c] = (perClass[c] ?? 0) + gain;
        const g = CLASSES[c].group;
        const vuln = m && (g === m.weak || (st.fx.falke && g === 'arme')) ? vulnF : 1;
        damage += xp * share * (1 + 0.04 * classLevel(c)) * vuln * (1 + fxSum(`dmg:${c}`) + setDmg(c))
          * (recs.length ? Math.max(1, fxSum('record')) : 1) * (crit ? critX : 1);
      }
      if (recs.length && e.area === 'beine') quakes += fxSum('quake');
      if (e.mode === 'time') heal(fxSum('holdheal'));
      const trained = PILATES_BRANCH[exerciseId(e)] ?? e.ladder; // Pilates lädt die Spezialattacke des verwandten Asts
      if (trained) charge(trained);
      const hard = e.sets.filter((x) => x.rir == null || Number(x.rir) <= 3).length;
      const mat = e.mode === 'time' ? 'kristall' : MATERIAL_OF_AREA[e.area] ?? 'holz';
      st.materials[mat] += hard + (recs.length ? 2 : 0);
    }
    damage *= (1 + gearSum('dmg') / 100) * (1 + (fresh ? fxSum('charge') : 0) + st.fx.step);
    damage += quakes * 0.1 * damage;
    st.fx.step = 0;
    const out = { perClass, lvBefore, damage: 0, arrow: 0, crits, special: null };
    if (combat && st.monster) {
      st.monster.fresh = false;
      if (!st.firstStrikeDone) {
        const adler = has('adler');
        const arrow = Math.round((8 + 3 * classLevel('bogenschuetze')) * (1 + fxSum('arrow')) * (adler ? 2 : 1));
        st.firstStrikeDone = true;
        out.arrow = hit(arrow, a, adler);
        ev(a, 'arrow', { damage: out.arrow });
      }
      const dmg = Math.round(damage);
      const name = st.monster?.name;
      out.damage = hit(dmg, a);
      st.lastUnitDamage = dmg;
      ev(a, 'hit', { damage: out.damage, monster: name, crits });
      const sp = pickSpecial(s, dmg);
      if (sp) { useSpecial(sp, dmg, a); out.special = TALENTS[sp][1].name; }
    }
    return out;
  };

  // ---------- Handel und Entscheidungen ----------
  const removeGear = (ids) => { st.gear = st.gear.filter((g) => !ids.includes(g.id)); };
  const doAction = (x) => {
    if (x.act === 'use') {
      if (x.kind === 'heiltrank' && st.consumables.heiltrank > 0) { st.consumables.heiltrank--; heal(0.4); ev(x.at, 'potion', { kind: x.kind }); }
      if (x.kind === 'xptrank' && st.consumables.xptrank > 0) { st.consumables.xptrank--; st.xpPotion = true; ev(x.at, 'potion', { kind: x.kind }); }
      return;
    }
    if (x.act === 'gate') { if (knappe()) st.gates[x.cls] = x.at; return; }
    if (x.act === 'talent') {
      const [ladder, k] = String(x.key).split(':');
      // Punkte aus der Zeit vor dem neuen Skilltree bleiben: Das Siegel davor war damals von selbst gebrochen.
      if (at(x) < treeFrom && classOpen(classOfLadder(ladder)) && takenOf(ladder) < +k + 1 && oldSealOf(ladder) >= +k + 1) st.taken[ladder] = +k + 1;
      if (canTalent(ladder, +k)) { st.alloc[x.key] = rank(ladder, +k) + 1; ev(x.at, 'talent', { name: TALENTS[ladder][+k].name, rank: st.alloc[x.key] }); }
      return;
    }
    if (x.act === 'seal') {
      if (!canSeal(x.ladder)) return;
      const c = classOfLadder(x.ladder);
      if (lent(x.ladder)) delete st.loans[c];
      st.taken[x.ladder] = takenOf(x.ladder) + 1;
      ev(x.at, 'seal', { name: LADDERS[x.ladder].name, k: st.taken[x.ladder] });
      return;
    }
    if (x.act === 'merge') {
      if ((st.frags[x.region]?.length ?? 0) < PARTS || st.merged[x.region]) return;
      st.merged[x.region] = true;
      st.rings++;
      ev(x.at, 'merge', { name: ARTIFACTS.find((y) => y.region === x.region).name });
      return;
    }
    if (x.act === 'ring') {
      if (!canRing(x.ladder)) return;
      st.rings--;
      st.loans[classOfLadder(x.ladder)] = { ladder: x.ladder, k: takenOf(x.ladder) };
      ev(x.at, 'ring', { name: LADDERS[x.ladder].name });
      return;
    }
    if (x.act === 'respec') {
      if (st.consumables.vergessen > 0) { st.consumables.vergessen--; st.alloc = {}; st.charges = {}; ev(x.at, 'respec'); }
      return;
    }
    if (x.act !== 'trade') return;
    const ok = (() => {
      switch (x.type) {
        case 'buy': {
          const price = SHOP[x.item];
          if (!price || st.gold < price) return false;
          st.gold -= price;
          st.consumables[x.item] = (st.consumables[x.item] ?? 0) + 1;
          return true;
        }
        case 'sell': {
          const g = st.gear.find((y) => y.id === x.id);
          if (!g) return false;
          st.gold += SELL[g.rarity] ?? 0;
          removeGear([g.id]);
          return true;
        }
        case 'swap': {
          const gs = (x.ids ?? []).map((id) => st.gear.find((y) => y.id === id)).filter(Boolean);
          if (gs.length !== 3 || new Set(gs.map((g) => g.id)).size !== 3 || gs.some((g) => g.rarity !== gs[0].rarity)) return false;
          const ri = RARITY.findIndex((y) => y.id === gs[0].rarity);
          if (ri >= RARITY.length - 1) return false;
          removeGear(gs.map((g) => g.id));
          const set = gs.every((g) => g.set && g.set === gs[0].set) ? gs[0].set : null;
          st.gear.push({ kind: 'gear', slot: gs[0].slot, rarity: RARITY[ri + 1].id, pct: RARITY[ri + 1].pct, set, id: `t-${x.idx}` });
          return true;
        }
        case 'smith': {
          if (st.bossesDefeated < 1) return false;
          const g = st.gear.find((y) => y.id === x.id);
          if (!g) return false;
          const ri = RARITY.findIndex((y) => y.id === g.rarity);
          if (ri >= RARITY.length - 1) return false;
          const cost = smithCost(ri);
          if (Object.entries(cost).some(([k, v]) => (st.materials[k] ?? 0) < v)) return false;
          for (const [k, v] of Object.entries(cost)) st.materials[k] -= v;
          g.rarity = RARITY[ri + 1].id;
          g.pct = RARITY[ri + 1].pct;
          return true;
        }
        case 'brew': {
          if (!knappe() || Object.entries(BREW).some(([k, v]) => (st.materials[k] ?? 0) < v)) return false;
          for (const [k, v] of Object.entries(BREW)) st.materials[k] -= v;
          st.consumables.vergessen++;
          return true;
        }
        case 'treasure': {
          const item = (game.treasury ?? []).find((y) => y.id === x.id);
          const price = item ? N.treasury[item.size] : 0;
          if (!item || st.treasury.includes(item.id) || st.gold < price) return false;
          st.gold -= price;
          st.treasury.push(item.id);
          ev(x.at, 'treasure', { name: item.name });
          return true;
        }
        default: return false;
      }
    })();
    st.trades.push({ idx: x.idx, ok });
  };

  // ---------- Zeitachse ----------
  const first = sorted[0] ? startOfDay(t(sorted[0])) : startOfDay(now);
  const firstAct = actions[0] ? startOfDay(actions[0].at) : first;
  const startDay = new Date(Math.min(first.getTime(), firstAct.getTime(), Number.isFinite(combatFrom) ? combatFrom : first.getTime()));
  const today = startOfDay(now);
  const byDay = new Map();
  for (const s of sorted) {
    const k = dayKey(t(s));
    if (!byDay.has(k)) byDay.set(k, []);
    byDay.get(k).push(s);
  }
  const planned = (d) => week[(d.getDay() + 6) % 7] ?? null;
  const trainedOn = (d) => {
    const list = byDay.get(dayKey(d)) ?? [];
    return { unit: list.some(isStrength), run: list.some(isRun) };
  };
  st.hp = maxHp();
  let weekDone = 0;
  let weekPaused = false;
  let weekSessions = [];
  let ai = 0;
  const lastReport = {};

  for (let d = new Date(startDay); d.getTime() <= today.getTime(); d = addDays(d, 1)) {
    const dk = dayKey(d);
    const dayEnd = addDays(d, 1).getTime();
    const paused = isPaused(pauses, d);
    const combat = d.getTime() >= combatFrom && !paused;
    if (combat && !st.monster && playerLevel() >= 2) arrive(d.toISOString());
    const list = byDay.get(dk) ?? [];
    const unit = list.find(isStrength);
    const run = list.find(isRun);
    // Entscheidungen bis zur Einheit, der Rest danach
    const unitT = unit ? t(unit) : dayEnd;
    while (ai < actions.length && at(actions[ai]) < Math.min(unitT, dayEnd)) doAction(actions[ai++]);
    const healFrac = N.heal * (talents().includes('feldscher') ? 1.1 : 1) + fxSum('heal') + (st.fx.sturm ? fxSum('stormheal') : 0);
    if (unit) {
      const lv0 = playerLevel();
      st.xp += playerXpGain();
      if (playerLevel() >= 2 && combat && !st.monster) arrive(unit.endedAt);
      const rep = strength(unit, combat && lv0 >= 2);
      lastReport[unit.id] = rep;
      heal(healFrac);
      weekDone++;
      weekSessions.push(unit);
    }
    while (ai < actions.length && at(actions[ai]) < dayEnd) doAction(actions[ai++]);
    if (run) {
      st.xp += playerXpGain();
      const minutes = (Number(run.durationSec) || 0) / 60;
      const q = run.runType === 'intervals' ? 1.2 : 1;
      const gain = N.runXP * q * Math.min(1.5, Math.max(0.5, minutes / 30)) * (1 + Math.min(N.bonusCap, wachBonus()));
      st.classXp.paladin += gain;
      st.weekPaladinXp += gain;
      st.mana = Math.min(3, st.mana + 1);
      if (has('manaquelle')) charge('handstand');
      st.materials.kraeuter += 1;
      heal(healFrac);
      weekDone++;
      weekSessions.push(run);
    }
    if (paused) weekPaused = true;

    // Abendangriff: erst rechnen, wenn der Folgetag vorbei ist (Rückstand zählt, W4). Heute noch offen.
    if (combat && st.monster && d.getTime() < today.getTime()) {
      const p = planned(d);
      const tr = trainedOn(d);
      const trained = tr.unit || tr.run;
      let cover = trained;
      if (!trained && p) {
        const next = addDays(d, 1);
        const tn = trainedOn(next);
        cover = (tn.unit || tn.run) && !planned(next) && next.getTime() <= today.getTime();
      }
      const missed = !!p && !cover;
      const boss = st.monster.type === 'boss';
      // Brandmal an geplanten Ruhetagen
      if (!p && st.fx.burn) { const b = Math.round(st.fx.burn * st.monster.hpMax); st.monster.hp = Math.max(1, st.monster.hp - b); }
      let atk = monsterAttack(st.region, boss) * (!p && !trained ? 0.5 : 1);
      if (boss && has('unbeugsam')) atk *= 0.8;
      let skipped = false;
      if (st.fx.sturm && (!boss || has('auge'))) { skipped = true; st.fx.sturm = null; ev(d.toISOString(), 'guard', { name: 'Sturmbanner' }); }
      if (!skipped && st.fx.bann) { atk *= 1 - st.fx.bann * (boss ? fxSum('bannboss') : 1); st.fx.bann = 0; }
      if (!skipped && st.fx.wall) { atk *= 1 - st.fx.wall; st.fx.wall = 0; }
      let dodged = false;
      if (!skipped) {
        if (st.fx.dodgeN > 0) { st.fx.dodgeN--; dodged = true; }
        else if (rng(d.getTime() % 1e9)() < fxSum('dodge')) dodged = true;
      }
      if (dodged) {
        st.fx.step = fxSum('step');
        ev(d.toISOString(), 'dodge', { monster: st.monster.name });
        if (has('klon') && !missed && st.lastUnitDamage) hit(Math.round(0.5 * st.lastUnitDamage), d.toISOString());
      } else if (!skipped && st.monster) {
        let block = armorNow() + (cover ? atk / 2 + fxSum('cover') : 0);
        if (st.fx.standN > 0) { block += st.fx.standV; st.fx.standN--; }
        let dmg = Math.max(0, atk - block);
        if (st.fx.bollwerk) dmg *= 1 - fxSum('light');
        dmg = Math.round(dmg);
        const umkehr = st.fx.umkehr;
        const gegen = st.fx.gegen;
        st.fx.umkehr = 0;
        st.fx.gegen = 0;
        if (dmg === 0 && !missed) {
          const name = st.monster.name;
          if (umkehr && (!boss || fxSum('mirror'))) { const back = Math.round(atk * umkehr * (boss ? fxSum('mirror') : 1)); hit(back, d.toISOString(), true); ev(d.toISOString(), 'counter', { name: 'Umkehrzauber', damage: back, monster: name }); }
          if (gegen && st.monster) { const back = Math.round(atk * gegen); hit(back, d.toISOString(), true); heal(fxSum('flow')); ev(d.toISOString(), 'counter', { name: 'Gegenstrom', damage: back, monster: name }); }
        }
        if (dmg > 0 && st.monster) {
          st.hp -= dmg;
          ev(d.toISOString(), 'attack', { damage: dmg, monster: st.monster.name, missed });
        }
      }
      if (st.hp <= 0) {
        if (has('fels') && !st.fx.felsUsed) { st.fx.felsUsed = true; st.hp = 1; ev(d.toISOString(), 'save', { name: 'Unerschütterlich' }); }
        else if (has('rebirth') && (st.charges.lsit ?? 0) > 0) { st.charges.lsit--; st.hp = 0; heal(specialValue('lsit')); ev(d.toISOString(), 'save', { name: 'Wiedergeburt' }); }
        else {
          // Niederlage: Kartenanfang, XP im aktuellen Level weg, volle Lebenspunkte.
          st.defeats++;
          st.xp = levelFromXp(st.xp).start;
          st.col = 0;
          st.monster = null;
          st.fx.bollwerk = 0;
          st.fx.felsUsed = false;
          st.hp = maxHp();
          ev(d.toISOString(), 'defeat');
          arrive(d.toISOString());
        }
      }
    }

    // Wochenende: Wachfeuer und Gelübde
    if ((d.getDay() === 0) && d.getTime() < today.getTime()) {
      const plannedN = week.filter(Boolean).length;
      const need = Math.ceil((2 / 3) * plannedN);
      const wk = isoWeek(d);
      if (vows[wk] && vowKept(vows[wk], weekSessions, plan)) {
        const bonus = st.weekPaladinXp * RITUAL_BONUS;
        st.classXp.paladin += bonus;
        ev(d.toISOString(), 'vow', { xp: Math.round(bonus) });
      }
      let result;
      if (weekPaused || !plannedN) result = 'pause';
      else if (weekDone >= need) { st.streak++; result = 'ok'; }
      else {
        const month = dk.slice(0, 7);
        const answer = jokerAnswers[wk];
        if (answer === 'burn') { st.streak = 0; result = 'out'; }
        else if (!st.monthJoker[month]) { st.monthJoker[month] = wk; result = 'joker'; }
        else if (st.consumables.jokeramulett > 0) { st.consumables.jokeramulett--; result = 'amulet'; }
        else { st.streak = 0; result = 'out'; }
      }
      st.weeks.push({ week: wk, done: weekDone, need, result, streak: st.streak });
      weekDone = 0;
      weekPaused = false;
      weekSessions = [];
      st.weekPaladinXp = 0;
    }
  }
  while (ai < actions.length) doAction(actions[ai++]);

  // ---------- Ergebnis ----------
  const pl = levelFromXp(st.xp);
  const tal = talents();
  const standIdx = stand();
  const classes = {};
  const floor = game.tree?.floor ?? (game.tree ? {} : oldTitles(st.gates, oldSealOf));
  for (const c of CLASS_ORDER) {
    const open = classOpen(c);
    const stage = stageOf(c);
    const lv = levelFromXp(st.classXp[c], classNeed);
    const branches = CLASSES[c].branches.filter((b) => LADDERS[b]).map((b) => {
      const cross = CROSS.find((x) => x.ladder === b);
      return {
        id: b, name: LADDERS[b].name, level: best[b], done: done[b] ?? 0, max: LADDERS[b].stages.length, seals: takenOf(b), toGo: toGo(b),
        ready: canSeal(b), waits: takenOf(b) > stage && takenOf(b) < SEALS, lent: lent(b), ring: canRing(b), possible: sealOf(b), gym: gym[b] ?? 0, pilates: pilates[b] ?? 0,
        cross: cross ? { ...cross, ok: (best[cross.needs] ?? 0) >= cross.level } : null,
        talents: (TALENTS[b] ?? []).map((x, k) => ({ ...x, k, key: `${b}:${k}`, rank: rank(b, k), max: maxRank(k), can: canTalent(b, k), sealed: takenOf(b) < k + 1 })),
      };
    });
    const titleIdx = open ? Math.max(1 + stage, floor[c] ?? 0) : 0;
    classes[c] = {
      ...lv, xp: st.classXp[c], points: lv.level - 1, free: freePoints(c), spent: spent(c),
      gate: knappe(), open, gateTest: GATES[c], branches, stage, missing: open ? missing(c) : [],
      titleIdx, title: titleIdx ? CLASSES[c].titles[titleIdx - 1] : null,
    };
  }
  const namedC = named();
  const specials = SPECIAL.filter((x) => (x.level ? done[x.ladder] >= x.level : best[x.ladder] >= (LADDERS[x.ladder]?.stages.length ?? 99)));
  const special = namedC ? specials.find((x) => x.classes.includes(namedC) && x.classes.every((c) => classes[c].titleIdx >= classes[namedC].titleIdx)) : null;
  const king = CLASS_ORDER.every((c) => classes[c].titleIdx >= CLASSES[c].titles.length);
  const nowWeek = isoWeek(now);
  const plannedN = week.filter(Boolean).length;
  const need = Math.ceil((2 / 3) * plannedN);
  const month = dayKey(now).slice(0, 7);
  const jokerLeft = (st.monthJoker[month] ? 0 : 1) + st.consumables.jokeramulett;
  const isSunday = new Date(now).getDay() === 0;
  const opened = new Set(game.opened ?? []);
  const eq = equipped();
  return {
    level: pl.level, xp: st.xp, into: pl.into, need: pl.need,
    stand: standIdx, standName: STANDS[standIdx].name, standId: STANDS[standIdx].id, talents: tal,
    hp: Math.max(0, Math.round(st.hp)), hpMax: maxHp(), armor: Math.round(armorNow() * 10) / 10,
    classes, named: namedC, name: king ? 'König' : special ? special.name : namedC ? classes[namedC].title : STANDS[standIdx].name,
    specials, special, king, ritual: namedC,
    monster: st.monster, region: REGIONS[st.region], regionIdx: st.region, lap: st.lap, col: st.col, map: regionMap(st.region, st.lap),
    choices, gold: st.gold, materials: st.materials, consumables: st.consumables, mana: st.mana,
    gear: st.gear, equipped: eq, fullSet: fullSet(), chests: st.chests, unopened: st.chests.filter((c) => !opened.has(c.id)),
    charges: st.charges, learned: learned().map((l) => ({ ladder: l, name: TALENTS[l][1].name, charges: st.charges[l] ?? 0, rank: rank(l, 1), text: talentText(TALENTS[l][1], rank(l, 1)) })),
    guards: { ...st.fx }, treasury: st.treasury, trades: st.trades,
    shops: { haendler: true, schmied: st.bossesDefeated >= 1, magier: knappe() },
    rings: st.rings, oldTitles: floor,
    artifacts: ARTIFACTS.map((x) => ({ ...x, have: st.frags[x.region] ?? [], full: (st.frags[x.region] ?? []).length >= PARTS, merged: !!st.merged[x.region] })),
    streak: st.streak, wachBonus: wachBonus(), weeks: st.weeks,
    thisWeek: { done: weekDone, need, planned: plannedN, week: nowWeek },
    jokerPrompt: isSunday && plannedN && weekDone < need && jokerLeft > 0 && !jokerAnswers[nowWeek] && !isPaused(pauses, today),
    jokerLeft, defeats: st.defeats, bossesDefeated: st.bossesDefeated,
    events: st.events, combatOn: Number.isFinite(combatFrom), reports: lastReport,
    attackTonight: st.monster ? monsterAttack(st.region, st.monster.type === 'boss') : 0,
  };
}

export { weekStart, DAY };
