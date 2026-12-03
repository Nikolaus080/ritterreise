// Laufende Einheit: starten, Übungen vorbereiten, beenden, Vorschläge anwenden.

import { S, save, addSession } from './store.js';
import { unitById, slotById, LADDERS, LOCATIONS } from './plan.js';
import { resolveSlot, loadsFor, stageSpec, ladderLevel } from './logic/resolve.js';
import { lastEntry, entryKg } from './logic/history.js';
import { prefillSets, dayTarget, targetText, evaluate, suggestionText } from './logic/progression.js';
import { kgList, snapLoad } from './logic/loads.js';

export function slotLoads(sl, active = S.active) {
  return loadsFor(sl.loadMode, active.location, active.rucksack, S.settings);
}

/** Übung für die laufende Einheit vorbereiten: Stufe, Ersatzübung, Ziel, Vorbefüllung. */
export function buildSlotState(slot, active) {
  const spec = resolveSlot(slot, active.location, S.ladders);
  const kgs = kgList(loadsFor(spec.loadMode, active.location, active.rucksack, S.settings));
  const st = S.exState[spec.exKey] ?? {};
  const found = lastEntry(S.sessions, spec);
  const last = found?.entry ?? null;
  const tempo = !!st.tempo;
  const wanted = st.kg ?? (found && !found.otherPlace ? last.kg ?? 0 : 0);
  const kg = snapLoad(kgs, wanted);
  const target = dayTarget({ spec, last, kg, tempo });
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
    sets: prefillSets({ spec, last, kg, tempo }),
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
  };
  active.slots = unit.slots.map((sl) => buildSlotState(sl, active));
  S.active = active;
  return save('active');
}

/** Übung neu aufbauen (z. B. nach Stufenwechsel). Eingetragene Sätze gehen verloren. */
export function rebuildSlot(idx) {
  const a = S.active;
  a.slots[idx] = buildSlotState(slotById(a.slots[idx].slotId), a);
}

/** Nach einem Stufenwechsel die passende Übung der laufenden Einheit anpassen, wenn dort noch nichts eingetragen ist. */
export function refreshActiveLadder(ladder) {
  const a = S.active;
  if (!a) return;
  a.slots.forEach((sl, i) => {
    if (sl.ladder === ladder && !sl.sets.some((s) => s.done)) rebuildSlot(i);
  });
  save('active');
}

export function discardSession() {
  S.active = null;
  return save('active');
}

/** Welcher Satz kommt als Nächstes? Im Supersatz der Partner. */
export function nextSetLabel(idx, active = S.active) {
  const cur = active.slots[idx];
  const open = (sl) => sl.sets.some((s) => !s.done);
  const name = (sl) => `${sl.label} ${sl.name}`;
  if (cur.group) {
    const partner = active.slots.find((sl, j) => j !== idx && sl.group === cur.group);
    if (partner && open(partner)) return name(partner);
  }
  if (open(cur)) return name(cur);
  const nxt = active.slots.find((sl, j) => j > idx && open(sl)) ?? active.slots.find(open);
  return nxt ? name(nxt) : 'alle Sätze geschafft';
}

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
    const sets = sl.sets.filter((s) => s.done).map(({ value, kg, rir }) => ({ value, kg, rir }));
    if (!sets.length) continue;
    entries.push({
      slotId: sl.slotId,
      label: sl.label,
      exKey: sl.exKey,
      baseKey: sl.baseKey,
      name: sl.name,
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
    const prev = lastEntry(S.sessions, { exKey: e.exKey, baseKey: null })?.entry ?? null;
    const loads = loadsFor(e.loadMode, a.location, a.rucksack, S.settings);
    const ladder = e.ladder ? { level: e.level, max: LADDERS[e.ladder].stages.length } : null;
    const s = evaluate({ entry: e, prev, loads: kgList(loads), ladder });
    if (s) fresh.push(pendingFrom(s, e, session, loads));
  }

  addSession(session);
  for (const e of entries) S.exState[e.exKey] = { ...(S.exState[e.exKey] ?? {}), kg: e.kg, tempo: e.tempo };

  // Ältere offene Vorschläge zu denselben Übungen bzw. Leitern sind überholt.
  const doneKeys = new Set(entries.map((e) => e.exKey));
  const doneLadders = new Set(entries.map((e) => e.ladder).filter(Boolean));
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

/** Leiterstufe setzen (Vorschlag, manuell oder Einstufungstest). */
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
