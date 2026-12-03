// Laufende Einheit: starten, Übungen vorbereiten, Einstufung beim ersten Mal, beenden, Vorschläge anwenden.

import { S, save, addSession } from './store.js';
import { unitById, slotById, LADDERS, LOCATIONS } from './plan.js';
import { resolveSlot, loadsFor, stageSpec, ladderLevel, chosenOption } from './logic/resolve.js';
import { lastEntry, entryKg } from './logic/history.js';
import { prefillSets, dayTarget, targetText, evaluate, suggestionText } from './logic/progression.js';
import { kgList, snapLoad, fmtNum } from './logic/loads.js';
import { quickPlacement, startTarget, placementVerdict, MAX_TEST_SETS } from './logic/placement.js';

export function slotLoads(sl, active = S.active) {
  return loadsFor(sl.loadMode, active.location, active.rucksack, S.settings);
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
  const option = chosenOption(slot, active.location, S.settings, active.choices?.[slot.id]);
  const spec = resolveSlot(slot, active.location, S.ladders, option);
  const loads = loadsFor(spec.loadMode, active.location, active.rucksack, S.settings);
  const kgs = kgList(loads);
  const st = S.exState[spec.exKey] ?? {};
  const found = lastEntry(S.sessions, spec);
  const last = found?.entry ?? null;
  const tempo = !!st.tempo;
  const wanted = st.kg ?? (found && !found.otherPlace ? last.kg ?? 0 : 0);
  const kg = snapLoad(kgs, wanted);
  const start = last ? null : st.start ?? null;
  const target = dayTarget({ spec, last, kg, tempo, start });
  return {
    ...spec,
    tempo,
    targetValue: target.value,
    targetText: targetText({
      spec,
      last,
      target,
      tempo,
      lastWhere: found?.otherPlace ? LOCATIONS[found.session.location] ?? '' : '',
    }),
    sets: prefillSets({ spec, last, kg, tempo, start }),
    test: known(spec) ? null : newTest(spec, loads, kg),
    testSets: [],
    edit: null,
  };
}

export function startSession(unitId, location, rucksack) {
  const unit = unitById(unitId);
  const active = {
    id: `s-${Date.now()}`,
    unit: unitId,
    location,
    rucksack: location === 'park' ? !!rucksack : false,
    startedAt: new Date().toISOString(),
    slots: [],
    focus: null,
    choices: {}, // „nur heute“ getauschte Übungen: Platz → Übung
  };
  active.slots = unit.slots.map((sl) => buildSlotState(sl, active));
  active.focus = active.slots[0]?.slotId ?? null;
  S.active = active;
  return save('active');
}

/** Übung neu aufbauen (z. B. nach Stufenwechsel). Eingetragene Sätze gehen verloren, Testsätze bleiben. */
export function rebuildSlot(idx) {
  const a = S.active;
  const old = a.slots[idx];
  a.slots[idx] = { ...buildSlotState(slotById(old.slotId), a), testSets: old.testSets ?? [] };
}

/**
 * Übung eines Platzes tauschen. forGood: „ab jetzt an diesem Ort“, sonst „nur heute“.
 * Fortschritt bleibt je Übung gespeichert; eine neue Übung startet mit dem Einstufungstest.
 */
export function swapSlot(idx, optionId, forGood) {
  const a = S.active;
  const sl = a.slots[idx];
  const loc = a.location;
  if (forGood) {
    S.settings = { ...S.settings, choices: { ...S.settings.choices, [loc]: { ...(S.settings.choices?.[loc] ?? {}), [sl.slotId]: optionId } } };
    const today = { ...(a.choices ?? {}) };
    delete today[sl.slotId];
    a.choices = today;
    save('settings');
  } else {
    a.choices = { ...(a.choices ?? {}), [sl.slotId]: optionId };
  }
  a.slots[idx] = { ...buildSlotState(slotById(sl.slotId), a), testSets: sl.testSets ?? [] };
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
  t.results.push({ level: t.level, value: t.value, kg, rir: spec.mode === 'time' ? null : t.rir, at: new Date().toISOString() });
  const ranges = testRanges(sl, loads);
  const r = quickPlacement(ranges, t.results, t.level);
  const verdict = placementVerdict(spec.range, t.value);
  if (!r.done) {
    t.level = r.test;
    const nextSpec = testLevelSpec(sl, t.level);
    t.value = nextSpec.mode === 'time' ? 0 : nextSpec.range[1];
    const what = t.mode === 'ladder' ? `Stufe ${t.level}` : `${fmtNum(loads[t.level - 1].kg)} kg`;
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
    exKey = `${sl.ladder}.${level}@${a.location}`;
    label = `Stufe ${level}: ${LADDERS[sl.ladder].stages[level - 1].name}`;
    if (!stageSpec(sl.ladder, level).load) kg = 0;
  } else if (t.mode === 'load') {
    kg = loads[level - 1]?.kg ?? 0;
    label = `${fmtNum(kg)} kg`;
  }
  const spec = testLevelSpec(sl, level);
  const start = tested ? startTarget(spec, tested.value) : null;
  S.exState = { ...S.exState, [exKey]: { ...(S.exState[exKey] ?? {}), kg, tempo: false, start } };
  S.placement = { ...S.placement, [sl.testKey]: { done: true, at: new Date().toISOString(), level: t.mode === 'ladder' ? level : null, kg, results: t.results } };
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
  S.placement = { ...S.placement, [sl.testKey]: { done: true, skipped: true, at: new Date().toISOString(), level: sl.level ?? null } };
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
    text: suggestionText(s, { combo: s.kg > 0 ? combo : '', stageName, hold: e.mode === 'time' }),
  };
}

/** Einheit speichern, Vorschläge berechnen, Rotation weiterschalten. */
export function finishSession(now = new Date()) {
  const a = S.active;
  const entries = [];
  for (const sl of a.slots) {
    const sets = sl.sets.filter((s) => s.done).map(({ value, kg, rir, at }) => ({ value, kg, rir, at: at ?? now.toISOString() }));
    const testSets = sl.testSets ?? [];
    if (!sets.length && !testSets.length) continue;
    entries.push({
      slotId: sl.slotId,
      label: sl.label,
      exKey: sl.exKey,
      baseKey: sl.baseKey,
      name: sl.name,
      area: sl.area,
      muscles: sl.muscles,
      ladder: sl.ladder,
      level: sl.level,
      mode: sl.mode,
      range: sl.range,
      target: sl.target,
      kind: sl.kind,
      setsMin: sl.setsRange[0],
      criterion: sl.criterion,
      loadMode: sl.loadMode,
      perSide: sl.perSide,
      tempo: !!sl.tempo,
      kg: entryKg(sets),
      sets,
      testSets,
    });
  }
  const session = {
    id: a.id,
    unit: a.unit,
    location: a.location,
    rucksack: a.rucksack,
    startedAt: a.startedAt,
    endedAt: now.toISOString(),
    entries,
  };

  // Vorschläge: Vergleich mit der vorherigen Einheit derselben Übung am selben Ort.
  const fresh = [];
  for (const e of entries) {
    if (!e.sets.length) continue;
    const prev = lastEntry(S.sessions, { exKey: e.exKey, baseKey: null })?.entry ?? null;
    const loads = loadsFor(e.loadMode, a.location, a.rucksack, S.settings);
    const ladder = e.ladder ? { level: e.level, max: LADDERS[e.ladder].stages.length } : null;
    const s = evaluate({ entry: e, prev, loads: kgList(loads), ladder });
    if (s) fresh.push(pendingFrom(s, e, session, loads));
  }

  addSession(session);
  for (const e of entries) {
    if (e.sets.length) S.exState[e.exKey] = { ...(S.exState[e.exKey] ?? {}), kg: e.kg, tempo: e.tempo };
  }

  // Ältere offene Vorschläge zu denselben Übungen bzw. Leitern sind überholt.
  const worked = entries.filter((e) => e.sets.length);
  const doneKeys = new Set(worked.map((e) => e.exKey));
  const doneLadders = new Set(worked.map((e) => e.ladder).filter(Boolean));
  const old = (S.meta.pending ?? []).filter((p) => !doneKeys.has(p.exKey) && !(p.ladder && doneLadders.has(p.ladder)));
  S.meta = {
    ...S.meta,
    lastUnit: a.unit,
    lastLocation: a.location,
    lastRucksack: a.rucksack,
    pending: [...old, ...fresh],
  };
  S.active = null;
  save('exState', 'meta', 'active');
  return session;
}

/** Leiterstufe setzen (Vorschlag, manuell oder Einstufung). */
export function setLadderLevel(ladder, level, reason, ctx = null) {
  const from = ladderLevel(S.ladders, ladder);
  S.ladders = { ...S.ladders, [ladder]: level };
  if (ctx) {
    // Neue Stufe mit Gewicht (z. B. „mit Rucksack“): mit der leichtesten Last starten.
    const spec = stageSpec(ladder, level);
    const key = `${ladder}.${level}@${ctx.location}`;
    if (spec.load && !S.exState[key]) {
      const kgs = kgList(loadsFor(spec.load, ctx.location, ctx.rucksack, S.settings)).filter((k) => k > 0);
      if (kgs.length) S.exState[key] = { kg: kgs[0], tempo: false };
    }
  }
  const log = [...(S.meta.levelLog ?? []), { at: new Date().toISOString(), ladder, from, to: level, reason }];
  S.meta = { ...S.meta, levelLog: log.slice(-200), pending: (S.meta.pending ?? []).filter((p) => p.ladder !== ladder) };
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
      setLadderLevel(p.ladder, p.toLevel, p.type, { location: p.location, rucksack: p.rucksack });
      return;
    }
  }
  save('exState', 'meta');
}
