// Progressions-Logik (Projektplan Abschnitt 6 und 12) als reine Funktionen.
//
// Ein Eintrag (entry) beschreibt eine Übung in einer Einheit:
//   { exKey, mode: 'reps'|'time', range: [min, max], target (Zielzeit der Halte-Stufe) | null,
//     kind: 'skill'|'compound'|'isolation', setsMin, criterion: {reps, sets} | null,
//     kg, tempo, sets: [{ value, kg, rir }] }

import { nextLoad, prevLoad, fmtNum, fmtLoad } from './loads.js';
import { isRated } from './pilates.js';

export const SKILL_MIN_RIR = 2;
export const MIN_RIR = 1;
export const HOLD_TOTAL_SECONDS = 60;
export const HOLD_MAX_SETS = 5;

export function clamp(x, lo, hi) {
  return Math.min(hi, Math.max(lo, x));
}

/** Schrittweite für Halteübungen: 10 % des oberen Bereichsendes, mindestens 2 s. */
export function timeStep(max) {
  return Math.max(2, Math.round(max * 0.1));
}

/** RIR eines Satzes für „Steigerung bereit“. Ritual „Spannung“ (N5): RIR 0 zählt wie RIR 1. */
export const effRir = (s) => (s?.ritual === 'spannung' && Number(s.rir) === 0 ? 1 : s?.rir);

/** Oberes Ende erreicht („Steigerung bereit“ bzw. Level-up-Kriterium erfüllt)? */
export function topReached(e) {
  const sets = (e?.sets ?? []).map((s) => ({ ...s, rir: effRir(s) }));
  if (!sets.length) return false;
  // Pilates: nur saubere Sätze zählen für die Steigerung.
  if (sets.some((s) => s.quality && s.quality !== 'sauber')) return false;
  const minRir = e.kind === 'skill' ? SKILL_MIN_RIR : MIN_RIR;
  if (e.criterion) {
    // Dynamischer Skill (HSPU, Muscle-up): z. B. 3 × 5 sauber.
    return sets.filter((s) => s.value >= e.criterion.reps && s.rir >= minRir).length >= e.criterion.sets;
  }
  if (sets.length < (e.setsMin ?? 1)) return false;
  const top = e.target ?? e.range[1];
  return sets.every((s) => s.value >= top && s.rir >= minRir);
}

/** Einheit unter dem Bereich: mehr als die Hälfte der Sätze unter dem unteren Ende (Pilates: oder nicht geschafft). */
export function isBelow(e) {
  const sets = e?.sets ?? [];
  if (!sets.length) return false;
  const below = sets.filter((s) => s.value < e.range[0] || s.quality === 'nicht').length;
  return below * 2 > sets.length;
}

/** Zwei Einträge sind vergleichbar: gleiche Übung, gleiches Gewicht, gleiches Tempo. */
export function comparable(a, b) {
  return !!a && !!b && a.exKey === b.exKey && (a.kg ?? 0) === (b.kg ?? 0) && !!a.tempo === !!b.tempo;
}

/**
 * Vorschlag nach einer Einheit (wird immer bestätigt oder abgelehnt).
 * @param entry  Eintrag dieser Einheit
 * @param prev   vorheriger Eintrag derselben Übung (oder null)
 * @param loads  verfügbare kg am Ort (aufsteigend, mit 0)
 * @param ladder { level, max } oder null
 * @returns {{type:'weight-up'|'weight-down', kg:number} | {type:'tempo'|'tempo-off'|'max'} |
 *           {type:'level-up'|'level-down', level:number} | null}
 */
export function evaluate({ entry, prev = null, loads = [0], ladder = null }) {
  const weighted = loads.length > 1;
  const kg = entry.kg ?? 0;
  if (topReached(entry)) {
    // Pilates: erst nach zwei sauberen Einheiten nacheinander am oberen Ende.
    if (isRated(entry) && !(comparable(entry, prev) && topReached(prev))) return null;
    if (weighted) {
      const next = nextLoad(loads, kg);
      if (next != null) return { type: 'weight-up', kg: next };
    }
    // Kein schwereres Gewicht: erst Tempo, dann Level-up. Körpergewichts-Stufen einer Leiter direkt Level-up.
    if (entry.mode === 'reps' && !entry.tempo && !entry.criterion && (weighted || !ladder)) return { type: 'tempo' };
    if (ladder && ladder.level < ladder.max) return { type: 'level-up', level: ladder.level + 1 };
    return { type: 'max' };
  }
  // Downgrade erst nach zwei vergleichbaren Einheiten nacheinander unter dem Bereich.
  if (comparable(entry, prev) && isBelow(entry) && isBelow(prev)) {
    // Nur eine Last tiefer, die es wirklich gibt (an Maschinen gibt es kein „ohne Gewicht“).
    if (kg > 0 && loads.some((x) => x < kg - 1e-9)) return { type: 'weight-down', kg: prevLoad(loads, kg) };
    if (entry.tempo) return { type: 'tempo-off' };
    if (ladder && ladder.level > 1) return { type: 'level-down', level: ladder.level - 1 };
  }
  return null;
}

/**
 * Tagesziel aus dem letzten Eintrag (doppelte Progression).
 * basis: 'neu' (noch nie gemacht), 'wechsel' (anderes Gewicht/Tempo), 'letztes'
 */
export function dayTarget({ spec, last = null, kg = 0, tempo = false, start = null, light = false }) {
  const [min, max] = spec.range;
  const vals = (last?.sets ?? []).map((s) => s.value);
  if (light && vals.length && (last.kg ?? 0) === kg && !!last.tempo === !!tempo) {
    // Leichte Woche (A18): letztes Mal − 2 Wdh. bzw. − 20 % Haltezeit, nie unter dem unteren Bereichsende.
    const base = Math.min(...vals);
    const v = spec.mode === 'time' ? Math.round(base * 0.8) : base - 2;
    return { value: clamp(v, min, max), kg, basis: 'leicht' };
  }
  if (!vals.length && start != null) return { value: clamp(Math.round(start), 1, max), kg, basis: 'start' };
  if (!vals.length) return { value: min, kg, basis: 'neu' };
  if ((last.kg ?? 0) !== kg || !!last.tempo !== !!tempo) return { value: min, kg, basis: 'wechsel' };
  const step = spec.mode === 'time' ? timeStep(max) : 1;
  return { value: clamp(Math.min(...vals) + step, min, max), kg, basis: 'letztes' };
}

/** Anzahl Sätze: wie letztes Mal im erlaubten Bereich; Halte-Skills nach der 60-s-Regel. */
export function setCount({ spec, last = null }) {
  const [lo, hi] = spec.setsRange;
  const vals = (last?.sets ?? []).map((s) => s.value).filter((v) => v > 0);
  if (spec.mode === 'time' && spec.kind === 'skill' && vals.length) {
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return clamp(Math.ceil(HOLD_TOTAL_SECONDS / avg), lo, Math.min(hi, HOLD_MAX_SETS));
  }
  if (last?.sets?.length) return clamp(last.sets.length, lo, hi);
  return lo;
}

/** Sätze vorbefüllen: Werte vom letzten Mal, bei neuem Gewicht/Tempo das Tagesziel. */
export function prefillSets({ spec, last = null, kg = 0, tempo = false, count, start = null, light = false }) {
  const target = dayTarget({ spec, last, kg, tempo, start, light });
  const sameBasis = target.basis === 'letztes';
  const n = count ?? setCount({ spec, last });
  const src = last?.sets ?? [];
  return Array.from({ length: n }, (_, i) => {
    const s = src.length ? src[Math.min(i, src.length - 1)] : null;
    return {
      value: sameBasis && s ? s.value : target.value,
      kg,
      rir: light ? 3 : s ? clamp(s.rir, 0, 4) : 2,
      done: false,
    };
  });
}

export function fmtValues(sets, mode) {
  const vals = (sets ?? []).map((s) => s.value);
  if (!vals.length) return '–';
  const unit = mode === 'time' ? ' s' : '';
  return vals.every((v) => v === vals[0]) ? `${vals.length} × ${vals[0]}${unit}` : `${vals.join('/')}${unit}`;
}

const kgSuffix = (kg, mode) => (kg > 0 ? ` @ ${fmtLoad(kg, mode)}` : '');

/** Text wie „Letztes Mal 3 × 9 @ 10 kg → heute 10“. */
export function targetText({ spec, last = null, target, tempo = false, lastWhere = '', light = false }) {
  const unit = spec.mode === 'time' ? ' s' : '';
  const [min, max] = spec.range;
  if (target.basis === 'leicht') return `Leichte Woche: letztes Mal ${fmtValues(last.sets, spec.mode)}${kgSuffix(last.kg ?? 0, spec.loadMode)} → heute ${target.value}${unit}, RIR 3–4`;
  if (target.basis === 'neu') return `Erstes Mal: Bereich ${min}–${max}${unit} – Start mit ${target.value}${unit}`;
  if (target.basis === 'start') return `Startziel aus dem Test: ${target.value}${unit}${kgSuffix(target.kg, spec.loadMode)}`;
  if (target.basis === 'wechsel') {
    const what = [target.kg > 0 ? fmtLoad(target.kg, spec.loadMode) : 'ohne Gewicht', tempo ? 'mit Tempo' : ''].filter(Boolean).join(', ');
    return `Neu: ${what} → Start mit ${target.value}${unit}`;
  }
  const where = lastWhere ? ` (${lastWhere})` : '';
  return `Letztes Mal${where} ${fmtValues(last.sets, spec.mode)}${kgSuffix(last.kg ?? 0, spec.loadMode)} → heute ${target.value}${unit}`;
}

/** Kurzer deutscher Text zu einem Vorschlag. */
export function suggestionText(s, { stageName = '', combo = '', hold = false, loadMode = null } = {}) {
  if (loadMode === 'band' && s.type === 'weight-up') return `Steigerung bereit: nächstes Mal stärkeres Band (${fmtLoad(s.kg, 'band')}).`;
  if (loadMode === 'band' && s.type === 'weight-down') return `Zweimal unter dem Bereich: leichteres Band (${fmtLoad(s.kg, 'band')}).`;
  switch (s.type) {
    case 'weight-up':
      return `Steigerung bereit: nächstes Mal ${fmtNum(s.kg)} kg${combo ? ` (${combo})` : ''}.`;
    case 'weight-down':
      return `Zweimal unter dem Bereich: ein Gewicht tiefer, ${s.kg > 0 ? fmtNum(s.kg) + ' kg' : 'ohne Gewicht'}.`;
    case 'tempo':
      return 'Oberes Ende erreicht, keine schwerere Last: Tempo-Variante (3 s absenken oder Pause in der Dehnung).';
    case 'tempo-off':
      return 'Zweimal unter dem Bereich: Tempo-Variante wieder weglassen.';
    case 'level-up':
      return `Level-up: Stufe ${s.level}${stageName ? ` – ${stageName}` : ''}.`;
    case 'level-down':
      return `Zweimal unter dem Bereich: eine Stufe tiefer, Stufe ${s.level}${stageName ? ` – ${stageName}` : ''}.`;
    case 'max':
      return hold
        ? 'Oberes Ende der Zeit erreicht, keine weitere Stufe: Variante erschweren.'
        : 'Oberes Ende erreicht, keine weitere Stufe oder Last: Übung erschweren oder Inventar erweitern.';
    default:
      return '';
  }
}
