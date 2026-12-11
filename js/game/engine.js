// Spiel-Engine (rein): rechnet den ganzen Spielstand aus dem Trainingsverlauf nach (Abschnitt 9).
// Nichts davon ändert Training, Stufen oder Gewichte. Gespeichert werden nur Entscheidungen (kv „game“):
// Start des Kampfs, Weg auf der Karte, Antworten zum Joker, geöffnete Truhen, benutzte Tränke.

import { MUSCLES, LADDERS, levelOf } from '../catalog.js';
import { isRun, isStrength, weekStart, isoWeek } from '../logic/misc.js';
import { entryRecords } from '../logic/stats.js';
import {
  CLASSES, CLASS_ORDER, CLASS_OF_GROUP, SPECIAL, STANDS, PEASANT_TALENTS, REGIONS, MONSTER_NAMES, N, RARITY, CHESTS,
  MATERIAL_OF_AREA,
} from './world.js';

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
    const vals = sets.map((s) => Number(s.value) || 0);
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
export function chestContents(type, regionIdx, seed, lucky = false) {
  const r = rng(seed);
  const C = CHESTS[type];
  const gold = Math.round((N.gold[type] + N.tradeGold) * (1 + N.regionLoot * regionIdx));
  const out = { gold, items: [] };
  const roll = r();
  if (roll < 0.35) out.items.push({ kind: 'heiltrank' });
  else if (roll < 0.5) out.items.push({ kind: 'xptrank' });
  else if (roll < 0.6) out.items.push({ kind: 'jokeramulett' });
  else {
    const slot = r() < 0.5 ? 'amulett' : 'umhang';
    const [lo, hi] = C.rarity;
    let ri = lo + (r() < (lucky ? 0.45 : 0.3) ? 1 : 0);
    ri = Math.min(hi, ri);
    out.items.push({ kind: 'gear', slot, rarity: RARITY[ri].id, pct: RARITY[ri].pct });
  }
  if (type === 'legendaer') out.items.push({ kind: 'gear', slot: 'amulett', rarity: 'episch', pct: 12 });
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
export function seals(ladderId, level) {
  const n = LADDERS[ladderId]?.stages.length ?? 1;
  return [0.25, 0.5, 0.75, 1].filter((p) => level >= Math.ceil(p * n)).length;
}

// ---------- Simulation ----------
const isPaused = (pauses, day) => pauses.some((p) => {
  const a = startOfDay(p.startedAt).getTime();
  const b = p.endedAt ? startOfDay(p.endedAt).getTime() : Infinity;
  return day.getTime() >= a && day.getTime() < b;
});

/**
 * @param {object} x { sessions, plan, meta, ladders, game, now }
 */
export function simulate({ sessions = [], plan = {}, meta = {}, ladders = {}, game = {}, now = new Date() }) {
  const week = plan.week ?? [];
  const sorted = [...sessions].filter((s) => isStrength(s) || isRun(s)).sort((a, b) => t(a) - t(b));
  const pauses = [...(meta.pauses ?? []), ...(meta.pause?.active ? [meta.pause] : [])];
  const levelLog = meta.levelLog ?? [];
  const choices = game.path ?? {};
  const used = [...(game.used ?? [])].sort((a, b) => Date.parse(a.at) - Date.parse(b.at));
  const jokerAnswers = game.joker ?? {};
  const combatFrom = game.startedAt ? startOfDay(game.startedAt).getTime() : Infinity;

  const st = {
    xp: 0, classXp: Object.fromEntries(CLASS_ORDER.map((c) => [c, 0])),
    hp: null, gold: 0, materials: { eisenerz: 0, leder: 0, holz: 0, kristall: 0, kraeuter: 0 },
    consumables: { heiltrank: 0, xptrank: 0, jokeramulett: 0 }, mana: 0,
    chests: [], gear: [], streak: 0, weeks: [], defeats: 0, bossesDefeated: 0,
    region: 0, lap: 0, col: 0, monster: null, xpPotion: false, firstStrikeDone: false,
    events: [], monthJoker: {}, lastDayTrained: null,
  };
  const ev = (at, type, data = {}) => st.events.push({ at, type, ...data });

  const playerLevel = () => levelFromXp(st.xp).level;
  const classLevel = (c) => levelFromXp(st.classXp[c], classNeed).level;
  const talents = () => PEASANT_TALENTS.slice(0, Math.max(0, Math.min(4, playerLevel() - 1))).map((x) => x.id);
  const gearBest = () => {
    const best = {};
    for (const g of st.gear) if (!best[g.slot] || g.pct > best[g.slot].pct) best[g.slot] = g;
    return best;
  };
  const gearXp = () => (gearBest().amulett?.pct ?? 0) / 100;
  const gearArmor = () => (gearBest().umhang?.pct ?? 0) / 3;
  const maxHp = () => hpMax(playerLevel(), classLevel('paladin'), talents());
  const wachBonus = () => Math.min(N.wachMax, st.streak * N.wachStep);
  const map = () => regionMap(st.region, st.lap);
  const fieldAt = (col) => {
    const m = map();
    const c = m.cols[Math.min(col, m.cols.length - 1)];
    const pick = choices[`${st.region}:${st.lap}:${col}`] ?? 0;
    return c.fields[Math.min(pick, c.fields.length - 1)];
  };
  const openChest = (type, at, why) => {
    const id = `c-${st.region}-${st.lap}-${st.col}-${st.chests.length}`;
    const seed = st.chests.length * 7907 + st.region * 104729 + st.col * 31 + st.lap * 13;
    const c = chestContents(type, st.region, seed, talents().includes('glueckspilz'));
    st.chests.push({ id, type, at, why, ...c });
    st.gold += c.gold;
    for (const it of c.items) {
      if (it.kind === 'gear') st.gear.push({ ...it, id: `${id}-${it.slot}` });
      else st.consumables[it.kind] = (st.consumables[it.kind] ?? 0) + 1;
    }
  };
  // Felder ohne Kampf sofort besuchen, bis ein Monster dasteht.
  const arrive = (at) => {
    for (let guard = 0; guard < 50; guard++) {
      const m = map();
      if (st.col >= m.cols.length) {
        // Karte geschafft → nächste Region
        st.bossesDefeated++;
        ev(at, 'region', { region: m.region.name });
        st.region++;
        if (st.region >= REGIONS.length) { st.lap++; st.region = REGIONS.length - 1; }
        st.col = 0;
        continue;
      }
      const f = fieldAt(st.col);
      if (f.type === 'schatz') { openChest('silber', at, 'Schatz'); st.col++; continue; }
      if (f.type === 'lager') { st.hp = Math.min(maxHp(), st.hp + Math.round(0.3 * maxHp())); ev(at, 'camp'); st.col++; continue; }
      st.monster = monsterFor(st.region, f.type === 'boss' ? 'boss' : f.type, st.lap);
      st.firstStrikeDone = false;
      return;
    }
  };
  const defeatMonster = (at) => {
    const m = st.monster;
    ev(at, 'win', { monster: m.name, boss: m.type === 'boss' });
    const lucky = talents().includes('glueckspilz');
    const type = m.type === 'boss' ? 'legendaer' : m.type === 'elite' ? 'gold' : rng(st.chests.length * 31 + st.region * 97 + st.col)() < N.silver + (lucky ? 0.1 : 0) ? 'silber' : 'holz';
    openChest(type, at, m.name);
    st.monster = null;
    st.col++;
    arrive(at);
  };
  const hit = (dmg, at) => {
    let rest = dmg;
    while (rest > 0 && st.monster) {
      const d = Math.min(rest, st.monster.hp);
      st.monster.hp -= d;
      rest -= d;
      if (st.monster.hp <= 0) defeatMonster(at);
      else break;
    }
  };
  const heal = (frac) => { st.hp = Math.min(maxHp(), st.hp + Math.round(frac * maxHp())); };

  const strength = (s, combat) => {
    const at = s.endedAt;
    const lvBefore = playerLevel();
    const before = sessions.filter((x) => t(x) < t(s) && isStrength(x) && !x.light).flatMap((x) => x.entries ?? []);
    const weakestC = CLASS_ORDER.reduce((a, c) => (st.classXp[c] < st.classXp[a] ? c : a), CLASS_ORDER[0]);
    const potion = st.xpPotion ? 2 : 1;
    st.xpPotion = false;
    const dayLog = levelLog.filter((l) => dayKey(l.at) === dayKey(at) && l.to > l.from);
    let damage = 0;
    const perClass = {};
    for (const e of s.entries ?? []) {
      if (!e.sets?.length) continue;
      const recs = entryRecords(e, before);
      const lvUp = !!e.ladder && dayLog.some((l) => l.ladder === e.ladder);
      const xp = entryXp(e, recs, lvUp);
      const prof = xpProfile(e.muscles);
      for (const [c, share] of Object.entries(prof)) {
        const bonus = Math.min(N.bonusCap, wachBonus() + gearXp() + (c === weakestC ? N.weakest : 0));
        const gain = xp * share * (1 + bonus) * potion;
        st.classXp[c] += gain;
        perClass[c] = (perClass[c] ?? 0) + gain;
        const vuln = st.monster && CLASSES[c].group === st.monster.weak ? 1.5 : 1;
        damage += xp * share * (1 + 0.04 * classLevel(c)) * vuln;
      }
      const hard = e.sets.filter((x) => x.rir == null || Number(x.rir) <= 3).length;
      const mat = e.mode === 'time' ? 'kristall' : MATERIAL_OF_AREA[e.area] ?? 'holz';
      st.materials[mat] += hard + (recs.length ? 2 : 0);
    }
    if (combat && st.monster) {
      if (!st.firstStrikeDone) {
        const arrow = Math.round(8 + 3 * classLevel('bogenschuetze'));
        st.firstStrikeDone = true;
        hit(arrow, at);
        ev(at, 'arrow', { damage: arrow });
      }
      const dmg = Math.round(damage);
      const name = st.monster?.name;
      hit(dmg, at);
      ev(at, 'hit', { damage: dmg, monster: name });
    }
    return { perClass, lvBefore };
  };

  // Zeitachse
  const first = sorted[0] ? startOfDay(t(sorted[0])) : startOfDay(now);
  const startDay = new Date(Math.min(first.getTime(), Number.isFinite(combatFrom) ? combatFrom : first.getTime()));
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

  for (let d = new Date(startDay); d.getTime() <= today.getTime(); d = addDays(d, 1)) {
    const dk = dayKey(d);
    const paused = isPaused(pauses, d);
    const combat = d.getTime() >= combatFrom && !paused;
    if (combat && !st.monster && playerLevel() >= 2) arrive(d.toISOString());
    // Tränke dieses Tages
    for (const u of used.filter((x) => dayKey(x.at) === dk)) {
      if (u.kind === 'heiltrank' && st.consumables.heiltrank > 0) { st.consumables.heiltrank--; heal(0.4); ev(u.at, 'potion', { kind: u.kind }); }
      if (u.kind === 'xptrank' && st.consumables.xptrank > 0) { st.consumables.xptrank--; st.xpPotion = true; ev(u.at, 'potion', { kind: u.kind }); }
    }
    const list = byDay.get(dk) ?? [];
    const unit = list.find(isStrength);
    const run = list.find(isRun);
    const healFrac = N.heal * (talents().includes('feldscher') ? 1.1 : 1);
    if (unit) {
      const lv0 = playerLevel();
      st.xp += N.grundXP * (1 + Math.min(N.bonusCap, wachBonus() + (talents().includes('fleiss') ? 0.05 : 0) + gearXp()));
      if (playerLevel() >= 2 && combat && !st.monster) arrive(unit.endedAt);
      strength(unit, combat && lv0 >= 2);
      heal(healFrac);
      weekDone++;
    }
    if (run) {
      st.xp += N.grundXP * (1 + Math.min(N.bonusCap, wachBonus() + (talents().includes('fleiss') ? 0.05 : 0) + gearXp()));
      const minutes = (Number(run.durationSec) || 0) / 60;
      const q = run.runType === 'intervals' ? 1.2 : 1;
      st.classXp.paladin += N.runXP * q * Math.min(1.5, Math.max(0.5, minutes / 30)) * (1 + Math.min(N.bonusCap, wachBonus()));
      st.mana = Math.min(3, st.mana + 1);
      st.materials.kraeuter += 1;
      heal(healFrac);
      weekDone++;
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
      const boss = st.monster.type === 'boss';
      const atk = monsterAttack(st.region, boss) * (!p && !trained ? 0.5 : 1);
      const dmg = Math.max(0, Math.round(atk - armorOf(classLevel('paladin'), gearArmor()) - (cover ? atk / 2 : 0)));
      if (dmg > 0) {
        st.hp -= dmg;
        ev(addDays(d, 0).toISOString(), 'attack', { damage: dmg, monster: st.monster.name, missed: !!p && !cover });
      }
      if (st.hp <= 0) {
        // Niederlage: Kartenanfang, XP im aktuellen Level weg, volle Lebenspunkte.
        st.defeats++;
        st.xp = levelFromXp(st.xp).start;
        st.col = 0;
        st.monster = null;
        st.hp = maxHp();
        ev(d.toISOString(), 'defeat');
        arrive(d.toISOString());
      }
    }

    // Wochenende: Wachfeuer
    if ((d.getDay() === 0) && d.getTime() < today.getTime()) {
      const plannedN = week.filter(Boolean).length;
      const need = Math.ceil((2 / 3) * plannedN);
      const wk = isoWeek(d);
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
    }
  }

  // ---------- Ergebnis ----------
  const pl = levelFromXp(st.xp);
  const tal = talents();
  const best = bestLevels(ladders, levelLog);
  const knappe = tal.length >= 4;
  const stand = pl.level >= 10 && st.bossesDefeated >= 1 && knappe ? 3 : knappe ? 2 : pl.level >= 2 ? 1 : 0;
  const classes = {};
  for (const c of CLASS_ORDER) {
    const lv = levelFromXp(st.classXp[c], classNeed);
    const branches = CLASSES[c].branches.filter((b) => LADDERS[b]).map((b) => ({ id: b, name: LADDERS[b].name, level: best[b], max: LADDERS[b].stages.length, seals: seals(b, best[b]) }));
    const top = Math.max(0, ...branches.map((b) => b.seals));
    classes[c] = { ...lv, xp: st.classXp[c], points: lv.level - 1, gate: knappe, branches, titleIdx: knappe ? top : 0, title: knappe && top ? CLASSES[c].titles[top - 1] : null };
  }
  const named = CLASS_ORDER.filter((c) => classes[c].titleIdx).sort((a, b) => classes[b].titleIdx - classes[a].titleIdx || classes[b].xp - classes[a].xp)[0] ?? null;
  const specials = SPECIAL.filter((x) => best[x.ladder] >= (LADDERS[x.ladder]?.stages.length ?? 99));
  const nowWeek = isoWeek(now);
  const plannedN = week.filter(Boolean).length;
  const need = Math.ceil((2 / 3) * plannedN);
  const month = dayKey(now).slice(0, 7);
  const jokerLeft = (st.monthJoker[month] ? 0 : 1) + st.consumables.jokeramulett;
  const isSunday = new Date(now).getDay() === 0;
  const opened = new Set(game.opened ?? []);
  return {
    level: pl.level, xp: st.xp, into: pl.into, need: pl.need,
    stand, standName: STANDS[stand].name, standId: STANDS[stand].id, talents: tal,
    hp: Math.max(0, Math.round(st.hp)), hpMax: maxHp(), armor: Math.round(armorOf(classLevel('paladin'), gearArmor()) * 10) / 10,
    classes, named, name: named ? classes[named].title : STANDS[stand].name, specials,
    monster: st.monster, region: REGIONS[st.region], regionIdx: st.region, lap: st.lap, col: st.col, map: regionMap(st.region, st.lap),
    choices, gold: st.gold, materials: st.materials, consumables: st.consumables, mana: st.mana,
    gear: st.gear, equipped: gearBest(), chests: st.chests, unopened: st.chests.filter((c) => !opened.has(c.id)),
    streak: st.streak, wachBonus: wachBonus(), weeks: st.weeks,
    thisWeek: { done: weekDone, need, planned: plannedN, week: nowWeek },
    jokerPrompt: isSunday && plannedN && weekDone < need && jokerLeft > 0 && !jokerAnswers[nowWeek] && !isPaused(pauses, today),
    jokerLeft, defeats: st.defeats, bossesDefeated: st.bossesDefeated,
    events: st.events, combatOn: Number.isFinite(combatFrom),
    attackTonight: st.monster ? monsterAttack(st.region, st.monster.type === 'boss') : 0,
  };
}

export { weekStart, DAY };
