// Laufende Einheit: starten, Übungen vorbereiten, Einstufung beim ersten Mal, beenden, Vorschläge anwenden.

import { S, save, addSession } from './store.js';
import { LADDERS, LOCATIONS, subOptions, stageIdOf, optionInfo } from './catalog.js';
import { ROLES } from './splits.js';
import { resolveSlot, loadsFor, stageSpec, ladderLevel, ladderKey } from './logic/resolve.js';
import { lastEntry, entryKg } from './logic/history.js';
import { prefillSets, dayTarget, targetText, evaluate, suggestionText } from './logic/progression.js';
import { kgList, snapLoad, fmtLoad } from './logic/loads.js';
import { quickPlacement, startTarget, placementVerdict, MAX_TEST_SETS } from './logic/placement.js';
import { buildUnit, buildRotation, nextDay, advanceCursor, optionAvailable, roleOptions, normalizeCursor } from './logic/week.js';
import { planWarmupSets } from './logic/warmup.js';
import { lightActive } from './logic/recovery.js';
import { PILATES } from './logic/pilates.js';
import { ritualOutcome, lastArmSet } from './logic/rituals.js';

/** Geräte je Ort: Zuhause/Park aus dem Plan, Gym aus „Gym einrichten“. */
export function equipmentFor() {
  return { home: S.plan?.equipment?.home ?? {}, park: S.plan?.equipment?.park ?? {}, gym: S.settings?.gym?.equipment ?? {}, pilates: S.plan?.equipment?.pilates ?? {} };
}

export const buildCtx = (cycle = 0) => ({ cycle, custom: S.custom, equipment: equipmentFor(), rest: S.settings?.rest });

/** Nächster Krafttag der Rotation. */
export function nextRotationDay() {
  return nextDay(S.plan, S.meta.cursor);
}

/** Einheit eines Rotations-Eintrags an einem Ort. */
export function unitFor(day, place) {
  return buildUnit(day, place, S.plan, buildCtx(day.cycle ?? normalizeCursor(S.meta.cursor, S.plan).cycle));
}

/** Alle Krafttage der Rotation (für „andere Einheit“). */
export function rotationDays() {
  const c = normalizeCursor(S.meta.cursor, S.plan);
  return buildRotation(S.plan.split).map((d) => ({ ...d, cycle: c.cycle }));
}

export function slotLoads(sl, active = S.active) {
  return loadsFor(sl.loadMode, active.location, active.rucksack, S.settings);
}

/** Platz-Definition einer laufenden Einheit (auch für Einheiten aus Version 1). */
export function slotDef(slotId, active = S.active) {
  let def = active?.unitDef?.slots?.find((x) => x.id === slotId);
  if (!def && active) {
    const day = { type: active.dayType ?? active.unit, termin: active.termin ?? 1, of: active.of ?? 1, dayId: active.dayId ?? active.unit };
    const u = buildUnit(day, active.location, S.plan, buildCtx(active.cycle ?? 0));
    active.unitDef = u;
    def = u.slots.find((x) => x.id === slotId);
  }
  if (!def) {
    const sl = active?.slots?.find((x) => x.slotId === slotId);
    def = { id: slotId, label: sl?.label ?? '', kind: sl?.kind ?? 'compound', option: sl?.optionId, sets: sl?.setsRange ?? [3, 3], group: sl?.group ?? null, role: null };
  }
  return def;
}

/** Tausch-Optionen eines Platzes am Ort (gleiche Untergruppe, möglich am Ort). */
export function swapOptions(slot, place) {
  if (slot.kind === 'skill') return [slot.option];
  const sub = slot.role ? ROLES[slot.role].sub : optionInfo(slot.option, S.custom)?.sub;
  const ctx = { custom: S.custom, equipment: equipmentFor() };
  const list = [slot.option, ...(slot.role ? roleOptions(slot.role, place, S.plan, ctx) : []), ...(ROLES[slot.role]?.alt?.[place] ?? []), ...subOptions(sub, place, S.custom)];
  return [...new Set(list)].filter((id) => id === slot.option || optionAvailable(id, place, ctx));
}

/** Wurde diese Übung (bzw. Leiter) schon trainiert oder eingestuft? */
export function known(spec) {
  if (S.placement[spec.testKey]?.done) return true;
  return S.sessions.some((s) =>
    s.entries?.some((e) => (spec.ladder ? e.ladder === spec.ladder : e.baseKey === spec.baseKey) && (e.sets?.length || e.testSets?.length)),
  );
}

/** Zustand des Einstufungstests einer Übung. mode: 'ladder' | 'load' | 'single' */
function newTest(spec, loads, kg) {
  const mode = spec.ladder ? 'ladder' : loads.length > 1 ? 'load' : 'single';
  const kgIdx = Math.max(0, loads.findIndex((l) => l.kg === kg));
  return {
    mode,
    level: mode === 'ladder' ? spec.level : mode === 'load' ? kgIdx + 1 : 1,
    kg,
    value: spec.mode === 'time' ? 0 : spec.range[1],
    rir: 1,
    results: [],
    note: '',
  };
}

/** Übung für die laufende Einheit vorbereiten: Stufe, Ersatzübung, Ziel, Vorbefüllung. */
export function buildSlotState(slot, active) {
  const option = active.choices?.[slot.id] ?? slot.option;
  const spec = resolveSlot(slot, active.location, S.ladders, option, S.custom);
  const loads = loadsFor(spec.loadMode, active.location, active.rucksack, S.settings);
  const kgs = kgList(loads);
  const st = S.exState[spec.exKey] ?? {};
  const light = !!active.light;
  const found = lastEntry(S.sessions, spec, { skipLight: true });
  const last = found?.entry ?? null;
  const tempo = !!st.tempo;
  const wanted = st.kg ?? (found && !found.otherPlace ? last.kg ?? 0 : 0);
  const kg = snapLoad(kgs, wanted);
  const start = last ? null : st.start ?? null;
  const target = dayTarget({ spec, last, kg, tempo, start, light });
  const sets = prefillSets({ spec, last, kg, tempo, start, light });
  if (active.location === PILATES) for (const s of sets) s.quality = 'sauber';
  return {
    ...spec,
    tempo,
    targetValue: target.value,
    targetText: targetText({
      spec,
      last,
      target,
      tempo,
      light,
      lastWhere: found?.otherPlace ? LOCATIONS[found.session.location] ?? '' : '',
    }),
    sets,
    test: known(spec) ? null : newTest(spec, loads, kg),
    testSets: [],
    warmupSets: [],
    edit: null,
  };
}

/**
 * Einheit starten. day: Eintrag aus der Rotation ({ index, type, termin, of, dayId, cycle }).
 */
export function startSession(day, location, rucksack, now = new Date()) {
  const unit = unitFor(day, location);
  const active = {
    id: `s-${now.getTime()}`,
    kind: 'strength',
    split: S.plan.split,
    dayType: day.type,
    dayId: day.dayId,
    rotIndex: day.index,
    termin: day.termin,
    of: day.of,
    cycle: day.cycle ?? 0,
    title: unit.title,
    family: unit.family,
    unitDef: unit,
    location,
    rucksack: location === 'park' ? !!rucksack : false,
    startedAt: now.toISOString(),
    light: lightActive(S.meta, now),
    warmup: S.plan.warmup === false ? null : { list: unit.warmup, done: [], skipped: false },
    cooldown: S.plan.warmup === false || !unit.cooldown ? null : { list: unit.cooldown, done: [], skipped: false },
    slots: [],
    focus: null,
    choices: {}, // „nur heute“ getauschte Übungen: Platz → Übung
  };
  active.slots = unit.slots.map((sl) => buildSlotState(sl, active));
  // Beim Pilates ersetzt das Einstimmen die Aufwärmsätze.
  if (S.plan.warmup !== false && location !== PILATES) {
    const plan = planWarmupSets(active.slots, (sl) => slotLoads(sl, active));
    plan.forEach((w, i) => { active.slots[i].warmupSets = w; });
  }
  active.focus = active.slots[0]?.slotId ?? null;
  S.active = active;
  return save('active');
}

/** Übung neu aufbauen (z. B. nach Stufenwechsel). Eingetragene Sätze gehen verloren, Testsätze bleiben. */
export function rebuildSlot(idx) {
  const a = S.active;
  const old = a.slots[idx];
  a.slots[idx] = { ...buildSlotState(slotDef(old.slotId, a), a), testSets: old.testSets ?? [], warmupSets: old.warmupSets ?? [] };
}

/**
 * Übung eines Platzes tauschen. forGood: „ab jetzt an diesem Ort“ (ersetzt die Auswahl der Rolle
 * an genau der Stelle, die der Platz heute hatte), sonst „nur heute“.
 */
export function swapSlot(idx, optionId, forGood) {
  const a = S.active;
  const sl = a.slots[idx];
  const def = slotDef(sl.slotId, a);
  const loc = a.location;
  if (forGood && def.role) {
    const ctx = { custom: S.custom, equipment: equipmentFor() };
    const list = [...roleOptions(def.role, loc, S.plan, ctx)];
    const pos = Math.min(def.pickIdx ?? 0, Math.max(0, list.length - 1));
    const other = list.indexOf(optionId);
    if (other >= 0 && other !== pos) list[other] = list[pos];
    list[pos] = optionId;
    S.plan = {
      ...S.plan,
      selection: { ...S.plan.selection, [loc]: { ...(S.plan.selection?.[loc] ?? {}), [def.role]: [...new Set(list)].slice(0, 2) } },
    };
    save('plan');
    a.unitDef = { ...a.unitDef, slots: (a.unitDef?.slots ?? []).map((x) => (x.id === def.id ? { ...x, option: optionId } : x)) };
    const today = { ...(a.choices ?? {}) };
    delete today[sl.slotId];
    a.choices = today;
  } else {
    a.choices = { ...(a.choices ?? {}), [sl.slotId]: optionId };
  }
  a.slots[idx] = { ...buildSlotState(slotDef(sl.slotId, a), a), testSets: sl.testSets ?? [], warmupSets: [] };
  save('active');
}

/** Nach einem Stufenwechsel die passende Übung der laufenden Einheit anpassen, wenn dort noch nichts eingetragen ist. */
export function refreshActiveLadder(ladder) {
  const a = S.active;
  if (!a) return;
  a.slots.forEach((sl, i) => {
    if (sl.ladder === ladder && !sl.sets.some((s) => s.done) && !sl.test) rebuildSlot(i);
  });
  save('active');
}

export function discardSession() {
  S.active = null;
  return save('active');
}

// Ein nicht abgehakter Aufwärmsatz zählt hier nicht: Sonst bliebe die Einheit nach dem letzten Satz bei der fertigen Übung hängen.
const isOpen = (sl) => !!sl.test || sl.sets.some((s) => !s.done);

/** Welche Übung kommt als Nächstes? Im Supersatz der Partner, sonst dieselbe, sonst die nächste offene. */
export function nextIndex(idx, active = S.active) {
  const cur = active.slots[idx];
  if (cur.group) {
    const p = active.slots.findIndex((sl, j) => j !== idx && sl.group === cur.group);
    if (p >= 0 && isOpen(active.slots[p])) return p;
  }
  if (isOpen(cur)) return idx;
  const after = active.slots.findIndex((sl, j) => j > idx && isOpen(sl));
  if (after >= 0) return after;
  return active.slots.findIndex(isOpen);
}

export function nextSetLabel(idx, active = S.active) {
  const n = nextIndex(idx, active);
  return n >= 0 ? active.slots[n].label : '';
}

// ---------------- Einstufungstest beim ersten Mal ----------------

function testRanges(sl, loads) {
  if (sl.test.mode === 'ladder') return LADDERS[sl.ladder].stages.map((_, i) => stageSpec(sl.ladder, i + 1).range);
  if (sl.test.mode === 'load') return loads.map(() => sl.range);
  return [sl.range];
}

export function testLevelSpec(sl, level) {
  return sl.test?.mode === 'ladder' ? stageSpec(sl.ladder, level) : { mode: sl.mode, range: sl.range, target: sl.target };
}

/** Testsatz auswerten. Gibt einen kurzen Text zum Ergebnis zurück. */
export function submitTest(idx) {
  const a = S.active;
  const sl = a.slots[idx];
  const t = sl.test;
  const loads = slotLoads(sl, a);
  const kg = t.mode === 'load' ? loads[t.level - 1]?.kg ?? 0 : t.kg;
  const spec = testLevelSpec(sl, t.level);
  t.results.push({
    level: t.level,
    stage: t.mode === 'ladder' ? stageIdOf(sl.ladder, t.level) : undefined,
    value: t.value,
    kg,
    rir: spec.mode === 'time' ? null : t.rir,
    at: new Date().toISOString(),
  });
  const ranges = testRanges(sl, loads);
  const r = quickPlacement(ranges, t.results, t.level);
  const verdict = placementVerdict(spec.range, t.value);
  if (!r.done) {
    t.level = r.test;
    const nextSpec = testLevelSpec(sl, t.level);
    t.value = nextSpec.mode === 'time' ? 0 : nextSpec.range[1];
    const what = t.mode === 'ladder' ? `Stufe ${t.level}` : fmtLoad(loads[t.level - 1].kg, sl.loadMode);
    t.note = `Test ${t.results.length}: ${verdict}. Nach der Pause ${what} testen (höchstens ${MAX_TEST_SETS} Testsätze).`;
    save('active');
    return t.note;
  }
  return finishTest(idx, r.level, loads);
}

function finishTest(idx, level, loads) {
  const a = S.active;
  const sl = a.slots[idx];
  const t = sl.test;
  const tested = [...t.results].reverse().find((x) => x.level === level);
  const testSets = [...(sl.testSets ?? []), ...t.results.map((x) => ({ ...x, test: true }))];
  let kg = t.kg;
  let exKey = sl.exKey;
  let label = '';
  if (t.mode === 'ladder') {
    exKey = ladderKey(sl.ladder, stageIdOf(sl.ladder, level), a.location);
    label = `Stufe ${level}: ${LADDERS[sl.ladder].stages[level - 1].name}`;
    if (!stageSpec(sl.ladder, level).load) kg = 0;
  } else if (t.mode === 'load') {
    kg = loads[level - 1]?.kg ?? 0;
    label = fmtLoad(kg, sl.loadMode);
  }
  const spec = testLevelSpec(sl, level);
  const start = tested ? startTarget(spec, tested.value) : null;
  S.exState = { ...S.exState, [exKey]: { ...(S.exState[exKey] ?? {}), kg, tempo: false, start } };
  S.placement = {
    ...S.placement,
    [sl.testKey]: {
      done: true,
      at: new Date().toISOString(),
      level: t.mode === 'ladder' ? level : null,
      stage: t.mode === 'ladder' ? stageIdOf(sl.ladder, level) : null,
      kg,
      results: t.results,
    },
  };
  save('exState', 'placement');
  if (t.mode === 'ladder' && level !== sl.level) setLadderLevel(sl.ladder, level, 'test', null);
  rebuildSlot(idx);
  a.slots[idx].testSets = testSets;
  save('active');
  const unit = spec.mode === 'time' ? ' s' : ' Wdh.';
  return `${label ? `${label} gesetzt · ` : ''}Startziel ${start ?? spec.range[0]}${unit}`;
}

/** Test überspringen: Startwerte wie geplant, unteres Bereichsende. */
export function skipTest(idx) {
  const sl = S.active.slots[idx];
  S.placement = { ...S.placement, [sl.testKey]: { done: true, skipped: true, at: new Date().toISOString(), level: sl.level ?? null, stage: sl.stage ?? null } };
  save('placement');
  sl.test = null;
  save('active');
}

/** Einstufung jederzeit wiederholen. */
export function retest(idx) {
  const a = S.active;
  const sl = a.slots[idx];
  sl.test = newTest(sl, slotLoads(sl, a), sl.sets[0]?.kg ?? 0);
  save('active');
}

// ---------------- Abschluss ----------------

function pendingFrom(s, e, session, loads) {
  const combo = s.kg != null ? loads.find((l) => l.kg === s.kg)?.combo ?? '' : '';
  const toLevel = s.level ?? null;
  const stageName = toLevel && e.ladder ? LADDERS[e.ladder].stages[toLevel - 1].name : '';
  return {
    id: `${session.id}:${e.slotId}`,
    sessionId: session.id,
    at: session.endedAt,
    location: session.location,
    rucksack: session.rucksack,
    exKey: e.exKey,
    slotId: e.slotId,
    label: e.label,
    name: e.name,
    ladder: e.ladder,
    fromLevel: e.level,
    type: s.type,
    kg: s.kg ?? null,
    toLevel,
    toStage: toLevel && e.ladder ? stageIdOf(e.ladder, toLevel) : null,
    text: suggestionText(s, { combo: s.kg > 0 ? combo : '', stageName, hold: e.mode === 'time', loadMode: e.loadMode }),
  };
}

/** Beobachter für gespeicherte Einheiten (das Spiel hängt sich hier an). */
const savedHooks = [];
export function onSessionSaved(fn) {
  savedHooks.push(fn);
}
export function emitSessionSaved(session) {
  for (const fn of savedHooks) {
    try {
      fn(session);
    } catch (e) {
      console.error(e);
    }
  }
}

/** Einheit speichern, Vorschläge berechnen, Rotation weiterschalten. */
export function finishSession(now = new Date()) {
  const a = S.active;
  const light = !!a.light;
  const entries = [];
  // Ritual (9.8): Bogenschütze markiert den letzten Arm-Isolationssatz (N5), dann Ergebnis der Einheit.
  const rcls = a.ritual?.cls ?? null;
  const ritualSlots = a.slots.map((sl) => ({ ...sl, goal: sl.targetValue ?? sl.target, sets: sl.sets.filter((s) => s.done) }));
  const arm = rcls === 'bogenschuetze' ? lastArmSet(ritualSlots) : null;
  const ritual = rcls ? ritualOutcome(rcls, ritualSlots, a.ritual) : null;
  for (const [si, sl] of a.slots.entries()) {
    const done = sl.sets.filter((s) => s.done);
    const sets = done.map(({ value, kg, rir, at, clean, full, quality }, i) => ({
      value, kg, rir, at: at ?? now.toISOString(),
      ...(quality ? { quality } : {}),
      ...(rcls === 'ritter' && clean ? { clean: true } : {}),
      ...(rcls === 'assassine' && full ? { full: true } : {}),
      ...(arm && arm.slot === si && arm.set === i ? { ritual: 'spannung' } : {}),
    }));
    const testSets = sl.testSets ?? [];
    if (!sets.length && !testSets.length) continue;
    const def = slotDef(sl.slotId, a);
    entries.push({
      slotId: sl.slotId,
      label: sl.label,
      exKey: sl.exKey,
      baseKey: sl.baseKey,
      optionId: sl.optionId,
      name: sl.name,
      area: sl.area,
      muscles: sl.muscles,
      sub: sl.sub ?? null,
      role: def.role ?? null,
      ladder: sl.ladder,
      level: sl.level,
      stage: sl.stage ?? null,
      mode: sl.mode,
      range: sl.range,
      target: sl.target,
      goal: sl.targetValue ?? null,
      kind: sl.kind,
      setsMin: sl.setsRange[0],
      criterion: sl.criterion,
      loadMode: sl.loadMode,
      perSide: sl.perSide,
      tempo: !!sl.tempo,
      light: light || undefined,
      kg: entryKg(sets),
      sets,
      testSets,
      warmupSets: (sl.warmupSets ?? []).map(({ how, stage, value, kg, state }) => ({ how, stage, value, kg, state })),
    });
  }
  const session = {
    id: a.id,
    kind: 'strength',
    split: a.split ?? 'ou4',
    dayType: a.dayType ?? a.unit,
    dayId: a.dayId ?? a.unit,
    family: a.family ?? null,
    title: a.title ?? '',
    unit: a.unit ?? a.dayType,
    location: a.location,
    rucksack: a.rucksack,
    startedAt: a.startedAt,
    endedAt: now.toISOString(),
    light: light || undefined,
    warmup: a.warmup ?? null,
    ...(a.cooldown ? { cooldown: a.cooldown } : {}),
    entries,
    ...(ritual ? { ritual: { cls: ritual.cls, kept: ritual.kept } } : {}),
  };

  // Vorschläge: Vergleich mit der vorherigen Einheit derselben Übung am selben Ort. In der leichten Woche keine.
  const fresh = [];
  if (!light) {
    for (const e of entries) {
      if (!e.sets.length) continue;
      const prev = lastEntry(S.sessions, { exKey: e.exKey, baseKey: null }, { skipLight: true })?.entry ?? null;
      const loads = loadsFor(e.loadMode, a.location, a.rucksack, S.settings);
      const ladder = e.ladder ? { level: e.level, max: LADDERS[e.ladder].stages.length } : null;
      const s = evaluate({ entry: e, prev, loads: kgList(loads), ladder });
      if (s) fresh.push(pendingFrom(s, e, session, loads));
    }
  }

  addSession(session);
  if (!light) {
    for (const e of entries) {
      if (e.sets.length) S.exState[e.exKey] = { ...(S.exState[e.exKey] ?? {}), kg: e.kg, tempo: e.tempo };
    }
  }

  // Ältere offene Vorschläge zu denselben Übungen bzw. Leitern sind überholt.
  const worked = entries.filter((e) => e.sets.length);
  const doneKeys = new Set(worked.map((e) => e.exKey));
  const doneLadders = new Set(worked.map((e) => e.ladder).filter(Boolean));
  const old = (S.meta.pending ?? []).filter((p) => !doneKeys.has(p.exKey) && !(p.ladder && doneLadders.has(p.ladder)));
  const cursor = a.split === S.plan.split ? advanceCursor(S.meta.cursor, S.plan, a.rotIndex) : S.meta.cursor;
  S.meta = {
    ...S.meta,
    cursor,
    lastDay: session.dayId,
    lastLocation: a.location,
    lastRucksack: a.rucksack,
    pending: [...old, ...fresh],
  };
  S.active = null;
  save('exState', 'meta', 'active');
  emitSessionSaved(session);
  return session;
}

/** Leiterstufe setzen (Vorschlag, manuell oder Einstufung). Gespeichert wird die Stufen-ID. */
export function setLadderLevel(ladder, level, reason, ctx = null) {
  const from = ladderLevel(S.ladders, ladder);
  const stage = stageIdOf(ladder, level);
  S.ladders = { ...S.ladders, [ladder]: stage };
  if (ctx) {
    // Neue Stufe mit Gewicht (z. B. „mit Rucksack“): mit der leichtesten Last starten.
    const spec = stageSpec(ladder, level);
    const key = ladderKey(ladder, stage, ctx.location);
    if (spec.load && !S.exState[key]) {
      const kgs = kgList(loadsFor(spec.load, ctx.location, ctx.rucksack, S.settings)).filter((k) => k > 0);
      if (kgs.length) S.exState[key] = { kg: kgs[0], tempo: false };
    }
  }
  const log = [...(S.meta.levelLog ?? []), { at: new Date().toISOString(), ladder, from, to: level, fromStage: stageIdOf(ladder, from), toStage: stage, reason }];
  S.meta = { ...S.meta, levelLog: log.slice(-300), pending: (S.meta.pending ?? []).filter((p) => p.ladder !== ladder) };
  save('ladders', 'exState', 'meta');
  refreshActiveLadder(ladder);
}

/** Vorschlag übernehmen oder ablehnen. */
export function resolvePending(id, accept) {
  const p = (S.meta.pending ?? []).find((x) => x.id === id);
  if (!p) return;
  S.meta = { ...S.meta, pending: S.meta.pending.filter((x) => x.id !== id) };
  if (accept) {
    const st = { kg: 0, tempo: false, ...(S.exState[p.exKey] ?? {}) };
    if (p.type === 'weight-up' || p.type === 'weight-down') S.exState[p.exKey] = { ...st, kg: p.kg };
    if (p.type === 'tempo') S.exState[p.exKey] = { ...st, tempo: true };
    if (p.type === 'tempo-off') S.exState[p.exKey] = { ...st, tempo: false };
    if (p.type === 'level-up' || p.type === 'level-down') {
      const level = p.toStage ? LADDERS[p.ladder].stages.findIndex((s) => s.id === p.toStage) + 1 || p.toLevel : p.toLevel;
      setLadderLevel(p.ladder, level, p.type, { location: p.location, rucksack: p.rucksack });
      return;
    }
  }
  save('exState', 'meta');
}

export { buildRotation };
