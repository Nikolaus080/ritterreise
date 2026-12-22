// Aus Platz + Ort + Leiterstufen die konkrete Übung machen (rein).
//
// Ein Platz kommt aus buildUnit (logic/week.js): { id, label, group, kind, option, sets, role, roleName }.
// S.ladders speichert je Leiter die Stufen-ID (seit Version 2.0). Intern rechnet die Oberfläche mit
// der Stufe als Zahl (level, 1-basiert); gespeichert werden Stufen-IDs.

import { LADDERS, EXERCISES, optionInfo, ladderOf, levelOf, stageIdOf, LADDER_PREFIX } from '../catalog.js';
import { availableLoads, stepLoads, bandLoads, isGymMode } from './loads.js';
import { PILATES, PILATES_REST } from './pilates.js';

export function holdRange(hold) {
  return [Math.ceil(hold / 2), hold];
}

/** Aktuelle Stufe (Zahl) einer Leiter. Alte Zahlen-Stände werden noch verstanden. */
export function ladderLevel(ladders, ladderId) {
  const L = LADDERS[ladderId];
  if (!L) return 1;
  const v = ladders?.[ladderId];
  if (typeof v === 'number') return Math.min(Math.max(1, Math.round(v) || 1), L.stages.length);
  return levelOf(ladderId, v);
}

export const ladderStage = (ladders, ladderId) => stageIdOf(ladderId, ladderLevel(ladders, ladderId));

/** Bereich einer Leiterstufe (für Training und Einstufungstest). */
export function stageSpec(ladderId, level) {
  const L = LADDERS[ladderId];
  const st = L.stages[Math.min(Math.max(1, level), L.stages.length) - 1];
  const hold = st.hold ?? null;
  return {
    mode: hold ? 'time' : 'reps',
    range: hold ? holdRange(hold) : st.range ?? L.range,
    target: hold,
    load: st.load ?? null,
    perSide: st.perSide ?? !!L.perSide,
    stage: st.id,
  };
}

export const ladderKey = (ladderId, stageId, location) => `${ladderId}/${stageId}${location ? `@${location}` : ''}`;

/**
 * @returns Übung mit exKey (Verlauf je Ort), baseKey (ortsunabhängig), testKey (Einstufung), Bereich, Modus, Lastart …
 */
export function resolveSlot(slot, location, ladders = {}, optionId = null, custom = {}) {
  const id = optionId ?? slot.option;
  const isDefault = id === slot.option;
  const info = optionInfo(id, custom);
  const placeHint = (x) => (typeof x?.hint === 'string' ? x.hint : x?.hint?.[location] ?? '');
  const base = {
    slotId: slot.id,
    label: slot.label,
    role: slot.roleName ?? '',
    roleId: slot.role ?? null,
    optionId: id,
    isDefault,
    group: slot.group ?? null,
    place: location,
    related: info?.related ?? null,
    setsRange: slot.sets ?? info?.sets ?? [3, 3],
    hint: placeHint(info),
  };
  const lid = ladderOf(id);
  if (lid && LADDERS[lid]) {
    const L = LADDERS[lid];
    const level = ladderLevel(ladders, lid);
    const st = L.stages[level - 1];
    const spec = stageSpec(lid, level);
    return {
      ...base,
      kind: slot.kind === 'skill' ? 'skill' : L.kind === 'skill' ? 'compound' : L.kind,
      ladder: lid,
      ladderName: L.name,
      area: L.area,
      muscles: L.muscles,
      sub: L.sub,
      testKey: lid,
      level,
      stage: st.id,
      maxLevel: L.stages.length,
      name: (location !== 'home' && st.park) || st.name,
      mode: spec.mode,
      range: spec.range,
      target: spec.target,
      perSide: spec.perSide,
      loadMode: spec.load,
      criterion: !spec.target && L.criterion ? L.criterion : null,
      baseKey: ladderKey(lid, st.id),
      exKey: ladderKey(lid, st.id, location),
    };
  }
  const ex = info ?? { name: id, muscles: [], area: null, range: [8, 12] };
  return {
    ...base,
    kind: slot.kind === 'skill' ? 'skill' : ex.kind === 'skill' ? 'compound' : ex.kind ?? slot.kind ?? 'compound',
    ladder: null,
    ladderName: null,
    area: ex.area,
    muscles: ex.muscles,
    sub: ex.sub ?? null,
    testKey: id,
    level: null,
    stage: null,
    maxLevel: null,
    name: ex.name,
    mode: ex.mode ?? 'reps',
    range: slot.range ?? ex.range ?? [8, 12],
    target: null,
    perSide: !!ex.perSide,
    loadMode: ex.load ?? null,
    criterion: null,
    baseKey: id,
    exKey: `${id}@${location}`,
  };
}

/** Lasten, die an diesem Ort für diese Lastart wirklich verfügbar sind. */
export function loadsFor(loadMode, location, rucksackDabei, settings) {
  const none = availableLoads([], null);
  if (!loadMode) return none;
  if (loadMode === 'band') return bandLoads(settings?.bands);
  if (location === PILATES) return none;
  if (location === 'gym') {
    const steps = settings?.gym?.steps;
    if (loadMode === 'rucksack') return settings?.gym?.equipment?.guertel === false ? none : stepLoads('guertel', steps);
    return isGymMode(loadMode) ? stepLoads(loadMode, steps) : none;
  }
  if (isGymMode(loadMode)) return none;
  if (location === 'park' && (loadMode !== 'rucksack' || !rucksackDabei)) return none;
  return availableLoads(settings?.inventory ?? [], loadMode, settings?.rucksack);
}

/** Pause nach einem Satz: eigene Einstellung der Übung, sonst Supersatz bzw. Übungsart. */
export function restFor(spec, settings) {
  const own = settings?.restByExercise?.[spec.optionId] ?? settings?.restBySlot?.[spec.slotId];
  if (own) return own;
  const rest = spec.place === PILATES ? PILATES_REST : settings?.rest ?? {};
  if (spec.group && spec.kind !== 'skill') return rest.superset ?? 90;
  return rest[spec.kind] ?? 120;
}

export { LADDER_PREFIX, EXERCISES };
