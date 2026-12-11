// Automatische Aufwärmsätze (rein). PROJEKTPLAN Abschnitt 8, Datenmodell 3.2.
// Vor dem ersten Skill-Platz und vor der ersten Grundübung mit Last oder Leiter.
// Calisthenics: 1 Satz eine Stufe leichter mit halber Tagesziel-Wdh. (Halten: 50 % der Zielzeit).
// Gym: 50 % × 8 und 75 % × 3 des Arbeitsgewichts. Nur abhaken, keine Eingabe (D2).

import { LADDERS } from '../catalog.js';
import { snapLoad, kgList, isGymMode } from './loads.js';

function calisthenics(sl) {
  const half = Math.max(1, Math.ceil((sl.targetValue ?? sl.range[0]) / 2));
  if (sl.ladder && sl.level > 1) {
    const st = LADDERS[sl.ladder].stages[sl.level - 2];
    return [{ id: 'w1', how: 'stage-down', stage: st.id, name: st.park && sl.name !== LADDERS[sl.ladder].stages[sl.level - 1].name ? st.park : st.name, value: st.hold ? Math.ceil(st.hold / 2) : half, unit: st.hold ? 's' : 'Wdh.', kg: 0, state: 'open' }];
  }
  return [{ id: 'w1', how: 'half', stage: sl.stage ?? null, name: sl.name, value: half, unit: sl.mode === 'time' ? 's' : 'Wdh.', kg: 0, state: 'open' }];
}

function gym(sl, loads) {
  const work = sl.sets?.[0]?.kg ?? 0;
  if (!(work > 0)) return [];
  const kgs = kgList(loads);
  const a = snapLoad(kgs, work * 0.5);
  const b = snapLoad(kgs, work * 0.75);
  const out = [{ id: 'w1', how: 'pct', pct: 50, name: sl.name, value: 8, unit: 'Wdh.', kg: a, state: 'open' }];
  if (b !== a && b < work) out.push({ id: 'w2', how: 'pct', pct: 75, name: sl.name, value: 3, unit: 'Wdh.', kg: b, state: 'open' });
  return out;
}

/**
 * @param slots Zustände der Plätze (aus buildSlotState)
 * @param loadsOf (slot) → verfügbare Lasten
 * @returns Liste je Platz mit Aufwärmsätzen
 */
export function planWarmupSets(slots, loadsOf) {
  const out = slots.map(() => []);
  const skillIdx = slots.findIndex((s) => s.kind === 'skill');
  const heavyIdx = slots.findIndex((s) => s.kind === 'compound' && (s.ladder || s.loadMode));
  for (const i of new Set([skillIdx, heavyIdx])) {
    if (i < 0) continue;
    const sl = slots[i];
    if (sl.test) continue; // A12: offener Einstufungstest hat schon einen Aufwärmsatz
    out[i] = sl.loadMode && isGymMode(sl.loadMode) ? gym(sl, loadsOf(sl)) : calisthenics(sl);
  }
  return out;
}
