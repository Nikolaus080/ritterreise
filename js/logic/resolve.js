// Aus Plan-Platz + Ort + Leiterstufen die konkrete Übung machen (rein).

import { LADDERS, EXERCISES, slotForLadder, defaultOption, allOptions, optionNeeds, LADDER_PREFIX } from '../plan.js';
import { availableLoads, stepLoads, isGymMode } from './loads.js';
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

/** Übungen eines Platzes, die an diesem Ort möglich sind (im Gym nur mit vorhandenen Geräten). */
export function slotOptions(slot, location, settings) {
  const all = allOptions(slot, location);
  if (location !== 'gym') return all;
  const eq = settings?.gym?.equipment ?? {};
  const ok = all.filter((id) => optionNeeds(id).every((n) => eq[n] !== false));
  return ok.length ? ok : all.slice(0, 1);
}

/** Gewählte Übung: „nur heute“ vor „ab jetzt an diesem Ort“ vor Vorschlag. Nicht mögliche Wahl fällt zurück. */
export function chosenOption(slot, location, settings, today = null) {
  const opts = slotOptions(slot, location, settings);
  const saved = settings?.choices?.[location]?.[slot.id];
  for (const want of [today, saved]) if (want && opts.includes(want)) return want;
  return opts[0];
}

/**
 * @returns Übung mit exKey (Verlauf je Ort), baseKey (ortsunabhängig), testKey (Einstufung), Bereich, Modus, Lastart …
 */
export function resolveSlot(slot, location, ladders = {}, optionId = null) {
  const id = optionId ?? defaultOption(slot, location);
  const isDefault = id === defaultOption(slot, location);
  const base = {
    slotId: slot.id,
    label: slot.label,
    role: slot.role ?? '',
    optionId: id,
    isDefault,
    group: slot.group ?? null,
    kind: slot.kind,
    setsRange: slot.sets,
    hint: isDefault ? (location === 'gym' ? slot.gymHint ?? '' : slot.hint?.[location] ?? '') : '',
  };
  if (id.startsWith(LADDER_PREFIX)) {
    const ladderId = id.slice(LADDER_PREFIX.length);
    const L = LADDERS[ladderId];
    const level = ladderLevel(ladders, ladderId);
    const st = L.stages[level - 1];
    const spec = stageSpec(ladderId, level);
    const home = slotForLadder(ladderId);
    return {
      ...base,
      hint: base.hint || (location === 'gym' ? '' : home.hint?.[location] ?? ''),
      ladder: ladderId,
      ladderName: L.name,
      area: L.area,
      muscles: L.muscles,
      testKey: ladderId,
      level,
      maxLevel: L.stages.length,
      name: (location !== 'home' && st.park) || st.name,
      mode: spec.mode,
      range: spec.range,
      target: spec.target,
      perSide: !!home.perSide,
      loadMode: spec.load,
      criterion: !spec.target && L.criterion ? L.criterion : null,
      baseKey: `${ladderId}.${level}`,
      exKey: `${ladderId}.${level}@${location}`,
    };
  }
  const ex = EXERCISES[id];
  return {
    ...base,
    hint: base.hint || ex.hint || '',
    ladder: null,
    ladderName: null,
    area: ex.area,
    muscles: ex.muscles,
    testKey: id,
    level: null,
    maxLevel: null,
    name: ex.name,
    mode: ex.mode ?? 'reps',
    range: ex.range ?? slot.range,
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
  const own = settings?.restBySlot?.[spec.slotId];
  if (own) return own;
  const rest = settings?.rest ?? {};
  if (spec.group && spec.kind !== 'skill') return rest.superset ?? 90;
  return rest[spec.kind] ?? 120;
}
