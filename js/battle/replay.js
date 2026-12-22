// Aus dem Kampfverlauf der Engine ein Drehbuch für die Kampfbühne machen (reine Funktionen).
// Die Engine rechnet eine Einheit als einen Treffer. Hier wird er auf die Übungen verteilt,
// damit jede Übung ein Zug mit der Waffe ihrer Klasse ist. Die Summe bleibt genau gleich.
import { xpProfile, entryXp, monsterFor } from '../game/engine.js';
import { MONSTER_NAMES, REGIONS } from '../game/world.js';
import { TALENTS } from '../game/talents.js';
import { KIND_OF_CLASS } from './moves.js';

const MAX_ROUNDS = 6;
const ID_OF_NAME = Object.fromEntries(Object.entries(MONSTER_NAMES).map(([id, name]) => [name, id]));
const FX_OF_SPECIAL = Object.fromEntries(Object.values(TALENTS).filter((l) => l[1]?.special).map((l) => [l[1].name, l[1].fx]));
export const specialFx = (name) => FX_OF_SPECIAL[name] ?? null;

/** Monster zum Namen: Region, Rolle und volle Lebenspunkte. Kommt ein Monster in zwei Regionen vor, gilt die nächstliegende. */
export function foeByName(name, regionIdx = 0, lap = 0) {
  const id = ID_OF_NAME[name];
  if (!id) return null;
  const role = (r) => ['normal', 'elite', 'boss'].find((k) => r[k] === id);
  const list = REGIONS.map((r, i) => ({ r, i, role: role(r) })).filter((x) => x.role);
  const at = list.sort((a, b) => Math.abs(a.i - regionIdx) - Math.abs(b.i - regionIdx))[0];
  if (!at) return null;
  const type = at.role === 'normal' ? 'monster' : at.role;
  return { id, name, type, scene: at.r.id, regionIdx: at.i, hpMax: monsterFor(at.i, type, lap).hpMax };
}

/** Ganze Zahl nach Gewichten aufteilen; die Summe stimmt immer. */
export function split(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  let given = 0;
  return weights.map((w) => {
    acc += w;
    const part = Math.round((total * acc) / sum) - given;
    given += part;
    return part;
  });
}

/** Züge einer Einheit: je Übung einer, höchstens sechs (die kleinsten werden zum Nachbarn gezählt). */
export function rounds(session) {
  const list = (session.entries ?? []).filter((e) => e.sets?.length && e.muscles?.length).map((e) => {
    const top = Object.entries(xpProfile(e.muscles)).sort((a, b) => b[1] - a[1])[0];
    return { name: e.name ?? '', kind: KIND_OF_CLASS[top?.[0]] ?? 'schlag', weight: Math.max(1, entryXp(e)) };
  });
  while (list.length > MAX_ROUNDS) {
    const i = list.reduce((m, x, k) => (x.weight < list[m].weight ? k : m), 0);
    list[i ? i - 1 : 1].weight += list[i].weight;
    list.splice(i, 1);
  }
  return list.length ? list : [{ name: '', kind: 'schlag', weight: 1 }];
}

const frac = (hp, max) => (max > 0 ? Math.max(0, Math.min(1, hp / max)) : 0);
const damageText = (n) => `${n} Schaden`;

/**
 * Kampf einer Einheit. before/after = Spielstand ohne und mit der Einheit (simulate).
 * Ergebnis: { scene, heroHp, foe, steps } oder null, wenn nicht gekämpft wurde.
 */
export function unitReplay(session, before, after) {
  const events = after.events.filter((e) => e.at === session.endedAt);
  const isHit = (e) => e.type === 'arrow' || e.type === 'hit' || e.type === 'special';
  if (!events.some((e) => isHit(e) && e.damage > 0)) return null;
  const find = (name) => foeByName(name, before.regionIdx, after.lap);
  const firstName = before.monster?.name ?? events.find((e) => e.monster)?.monster;
  let foe = find(firstName);
  if (!foe) return null;
  let hp = before.monster?.hp ?? foe.hpMax;
  if (before.monster) foe.hpMax = before.monster.hpMax;
  const heroHp = frac(before.hp, before.hpMax);
  const script = { scene: foe.scene, heroHp, foe: { ...foe, hp: frac(hp, foe.hpMax) }, steps: [] };
  const { steps } = script;
  let won = null; // „besiegt“ steht im Verlauf vor dem Treffer, der es bewirkt hat
  let fresh = false; // nächstes Monster steht bereit, sein Name kommt erst mit dem nächsten Treffer
  const next = (name) => {
    const f = find(name);
    if (!f) return;
    foe = f;
    hp = f.hpMax;
    fresh = false;
    steps.push({ type: 'enter', foe: { ...f, hp: 1 }, text: `${f.name} taucht auf.` });
  };
  events.forEach((e, i) => {
    if (e.type === 'win') { won = e.monster; return; }
    if (!isHit(e)) return;
    if (fresh) next(e.monster ?? won ?? events.slice(i).find((x) => x.monster)?.monster ?? after.monster?.name);
    const last = won !== null;
    won = null;
    const start = hp;
    hp = last ? 0 : Math.max(1, hp - e.damage);
    const add = (hit, text) => steps.push({ type: 'attack', by: 'hero', hit, text });
    if (e.type === 'arrow') { if (e.damage) add({ kind: 'pfeil', dmg: e.damage, hp: frac(hp, foe.hpMax), last }, `Erstschlag: ${damageText(e.damage)}`); }
    else if (e.type === 'special') {
      add({ special: specialFx(e.name), kind: 'schlag', dmg: e.damage, hp: frac(hp, foe.hpMax), last, ...(e.note === 'dritter Pfeil' ? { shots: 3 } : {}) },
        `✦ ${e.name}${e.damage ? `: ${damageText(e.damage)}` : ''}`);
    } else if (e.damage) {
      const list = rounds(session);
      const parts = split(e.damage, list.map((x) => x.weight));
      const crit = new Set(list.map((x, k) => [x.weight, k]).sort((a, b) => b[0] - a[0]).slice(0, e.crits ?? 0).map((x) => x[1]));
      let sum = 0;
      list.forEach((x, k) => {
        sum += parts[k];
        const end = k === list.length - 1;
        if (!parts[k] && !(end && last)) return;
        const left = end ? hp : Math.max(1, start - sum);
        add({ kind: x.kind, dmg: parts[k], crit: crit.has(k), hp: frac(left, foe.hpMax), last: end && last }, `${x.name ? `${x.name}: ` : ''}${damageText(parts[k])}${crit.has(k) ? ' (kritisch)' : ''}`);
      });
    }
    if (last) {
      steps.push({ type: 'win', text: `${foe.name} besiegt!` });
      fresh = true;
    }
  });
  if (fresh && after.monster) next(after.monster.name);
  // Kettenblitz: Der Überschuss trifft schon das nächste Monster.
  const lastStep = steps.at(-1);
  if (after.monster && lastStep?.type === 'enter') lastStep.foe.hp = frac(after.monster.hp, after.monster.hpMax);
  if (after.hp > before.hp) steps.push({ type: 'heal', amount: after.hp - before.hp, hp: frac(after.hp, after.hpMax), text: `Lebenspunkte + ${after.hp - before.hp}` });
  return script;
}

const NIGHT = new Set(['attack', 'dodge', 'guard', 'counter', 'save', 'defeat']);
/** Angriffe der Monster seit dem letzten Ansehen, höchstens die letzten `max`. g = aktueller Spielstand. */
export function nightReplay(g, since = null, max = 3) {
  const from = since ? Date.parse(since) : -Infinity;
  const events = g.events.filter((e) => NIGHT.has(e.type) && Date.parse(e.at) > from);
  const starts = events.map((e, i) => (e.type === 'attack' || e.type === 'dodge' || e.type === 'guard' || e.type === 'counter' ? i : -1)).filter((i) => i >= 0);
  if (!starts.length) return null;
  const list = events.slice(starts[Math.max(0, starts.length - max)]);
  const name = list.find((e) => e.monster)?.monster ?? g.monster?.name;
  let foe = foeByName(name, g.regionIdx, g.lap);
  if (!foe) return null;
  const now = frac(g.hp, g.hpMax);
  // Der Verlauf kennt nur den Schaden: vom heutigen Stand aus zurückrechnen.
  const hurt = list.filter((e) => e.type === 'attack').reduce((m, e) => m + e.damage, 0);
  let hp = list.some((e) => e.type === 'defeat') ? hurt : Math.min(g.hpMax, g.hp + hurt);
  const same = g.monster?.name === foe.name;
  const foeHp = same ? frac(g.monster.hp, g.monster.hpMax) : 1;
  const script = { scene: foe.scene, heroHp: frac(hp, g.hpMax), foe: { ...foe, hp: foeHp }, steps: [], until: events.at(-1).at };
  const { steps } = script;
  list.forEach((e, i) => {
    if (e.monster && e.monster !== foe.name) {
      const f = foeByName(e.monster, g.regionIdx, g.lap);
      if (f) { foe = f; steps.push({ type: 'enter', foe: { ...f, hp: g.monster?.name === f.name ? frac(g.monster.hp, g.monster.hpMax) : 1 }, text: `${f.name} taucht auf.` }); }
    }
    if (e.type === 'attack') {
      hp = Math.max(0, hp - e.damage);
      const down = list[i + 1]?.type === 'defeat';
      steps.push({ type: 'attack', by: 'foe', hit: { dmg: e.damage, block: !e.missed, hp: down ? 0 : Math.max(0.02, frac(hp, g.hpMax)), last: down }, text: `${e.monster} greift an: ${damageText(e.damage)}${e.missed ? ' (verpasst)' : ''}` });
    } else if (e.type === 'dodge') steps.push({ type: 'attack', by: 'foe', hit: { dmg: 0, dodge: true }, text: `${e.monster} ausgewichen` });
    else if (e.type === 'guard') steps.push({ type: 'guard', look: 'wind', text: `${e.name}: Der Angriff fällt aus.` });
    else if (e.type === 'save') steps.push({ type: 'guard', look: 'licht', text: `${e.name}: vor der Niederlage gerettet` });
    else if (e.type === 'counter') {
      steps.push({ type: 'attack', by: 'foe', hit: { dmg: 0, block: true }, text: `${e.monster} greift an: geblockt` });
      steps.push({ type: 'attack', by: 'hero', hit: { special: specialFx(e.name) ?? 'umkehr', dmg: e.damage, hp: foeHp }, text: `${e.name}: ${damageText(e.damage)} zurück` });
    } else if (e.type === 'defeat') steps.push({ type: 'defeat', hp: now, text: 'Niederlage: zurück an den Anfang der Karte' });
  });
  return script;
}
