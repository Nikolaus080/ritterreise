// Aus Plan-Platz + Ort + Leiterstufen die konkrete Übung machen (rein).

import { LADDERS, EXERCISES, slotForLadder } from '../plan.js';
import { availableLoads } from './loads.js';
import { clamp } from './progression.js';

export function holdRange(hold) {
  return [Math.ceil(hold / 2), hold];
}

export function ladderLevel(ladders, ladderId) {
  const L = LADDERS[ladderId];
  const raw = Math.round(Number(ladders?.[ladderId] ?? 1)) || 1;
  return clamp(raw, 1, L.stages.length);
}

/** Bereich einer Leiterstufe (für Training und Einstufungstest). */
export function stageSpec(ladderId, level) {
  const L = LADDERS[ladderId];
  const st = L.stages[level - 1];
  const slot = slotForLadder(ladderId);
  const hold = st.hold ?? null;
  return {
    mode: hold ? 'time' : 'reps',
    range: hold ? holdRange(hold) : slot.range,
    target: hold,
    load: st.load ?? null,
  };
}

/**
 * @returns Übung mit exKey (Verlauf je Ort), baseKey (ortsunabhängig), Bereich, Modus, Lastart …
 */
export function resolveSlot(slot, location, ladders = {}) {
  const base = {
    slotId: slot.id,
    label: slot.label,
    group: slot.group ?? null,
    kind: slot.kind,
    setsRange: slot.sets,
    hint: slot.hint?.[location] ?? '',
  };
  if (slot.ladder) {
    const L = LADDERS[slot.ladder];
    const level = ladderLevel(ladders, slot.ladder);
    const st = L.stages[level - 1];
    const spec = stageSpec(slot.ladder, level);
    return {
      ...base,
      ladder: slot.ladder,
      ladderName: L.name,
      area: L.area,
      muscles: L.muscles,
      testKey: slot.ladder,
      level,
      maxLevel: L.stages.length,
      name: (location === 'park' && st.park) || st.name,
      mode: spec.mode,
      range: spec.range,
      target: spec.target,
      perSide: !!slot.perSide,
      loadMode: spec.load,
      criterion: !spec.target && L.criterion ? L.criterion : null,
      baseKey: `${slot.ladder}.${level}`,
      exKey: `${slot.ladder}.${level}@${location}`,
    };
  }
  const exId = slot.ex[location];
  const ex = EXERCISES[exId];
  return {
    ...base,
    ladder: null,
    ladderName: null,
    area: ex.area,
    muscles: ex.muscles,
    testKey: exId,
    level: null,
    maxLevel: null,
    name: ex.name,
    mode: ex.mode ?? 'reps',
    range: slot.range,
    target: null,
    perSide: !!(ex.perSide ?? slot.perSide),
    loadMode: ex.load ?? null,
    criterion: null,
    baseKey: exId,
    exKey: `${exId}@${location}`,
  };
}

/** Lasten, die an diesem Ort für diese Lastart wirklich verfügbar sind. */
export function loadsFor(loadMode, location, rucksackDabei, settings) {
  if (!loadMode) return availableLoads([], null);
  if (location === 'park' && (loadMode !== 'rucksack' || !rucksackDabei)) return availableLoads([], null);
  return availableLoads(settings?.inventory ?? [], loadMode, settings?.rucksack);
}

/** Pause nach einem Satz: eigene Einstellung der Übung, sonst Supersatz bzw. Übungsart. */
export function restFor(spec, settings) {
  const own = settings?.restBySlot?.[spec.slotId];
  if (own) return own;
  const rest = settings?.rest ?? {};
  if (spec.group && spec.kind !== 'skill') return rest.superset ?? 90;
  return rest[spec.kind] ?? 120;
}
