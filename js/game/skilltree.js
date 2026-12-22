// Regeln des Skilltrees (Abschnitt 9.4 und 13, Stand 22.12.), rein und ohne DOM.
// Siegel brechen nicht von selbst: Hat eine Leiter die Übungen geschafft, legt man die Prüfung mit einem Tipp ab.
// Titel 1 kommt mit der Prüfung zur Klasse, Titel 2–5 erst, wenn ALLE Leitern der Klasse Siegel I–IV haben.

import { LADDERS, levelOf } from '../catalog.js';
import { isStrength } from '../logic/misc.js';
import { topReached } from '../logic/progression.js';
import { CLASSES, CLASS_ORDER } from './world.js';

export const ROMAN = ['I', 'II', 'III', 'IV'];
export const SEALS = 4;

/** Bis zu dieser Stufe müssen die Übungen für Siegel k (0–3) geschafft sein: 25 / 50 / 75 / 100 % der Leiter. */
export const sealStage = (ladderId, k) => Math.ceil(((LADDERS[ladderId]?.stages.length ?? 1) * (k + 1)) / SEALS);

/** Ziel einer Stufe als Text, wie es das Level-up verlangt: „3 × 8 je Seite“, „3 × 15 s“. */
export function stageGoal(ladderId, i) {
  const L = LADDERS[ladderId];
  const st = L.stages[i];
  const text = st.hold
    ? `${L.sets[0]} × ${st.hold} s`
    : L.criterion && !st.range
      ? `${L.criterion.sets} × ${L.criterion.reps}`
      : `${L.sets[0]} × ${(st.range ?? L.range)[1]}`;
  return text + (st.perSide ?? L.perSide ? ' je Seite' : '');
}

/**
 * Geschaffte Stufen je Leiter. Alles unter der höchsten erreichten Stufe gilt als geschafft (auch nach der Einstufung),
 * die Stufe selbst erst, wenn ihr Ziel in einer Einheit einmal erfüllt war.
 */
export function doneLevels(best = {}, sessions = []) {
  const out = {};
  for (const id of Object.keys(best)) out[id] = Math.max(0, best[id] - 1);
  for (const s of sessions) {
    if (!isStrength(s) || s.light) continue;
    for (const e of s.entries ?? []) {
      if (!e.ladder || !e.stage || !(e.ladder in out)) continue;
      const lv = levelOf(e.ladder, e.stage);
      if (lv > out[e.ladder] && lv <= best[e.ladder] && Array.isArray(e.range) && topReached(e)) out[e.ladder] = lv;
    }
  }
  return out;
}

/** Bis Version 2.2 hatte jede Klasse 4 Titel nach dem weitesten Ast. Platz des alten Titels in der neuen Liste. */
const OLD_TITLE = [0, 1, 2, 4, 5];
const OLD_ASSASSINE = [0, 2, 2, 4, 5]; // Assassine und Schattenläufer haben den Platz getauscht
/** Titel, die nach der alten Regel schon erreicht waren. Sie bleiben, auch wenn die neue Regel strenger ist. */
export function oldTitles(gates, sealOf) {
  const out = {};
  for (const c of CLASS_ORDER) {
    if (!gates[c]) continue;
    const top = Math.max(0, ...CLASSES[c].branches.map(sealOf));
    if (top) out[c] = (c === 'assassine' ? OLD_ASSASSINE : OLD_TITLE)[top];
  }
  return out;
}

// ---------- Bruchstücke ----------
/** Je Region ein zerbrochenes Artefakt mit 5 Teilen: 0–3 von Monstern, 4 immer vom Endboss. */
export const ARTIFACTS = [
  { region: 'dorf', name: 'Wolfssiegel' },
  { region: 'wald', name: 'Schädelstab' },
  { region: 'gebirge', name: 'Kristallherz' },
  { region: 'suempfe', name: 'Moorspiegel' },
  { region: 'drachenburg', name: 'Drachenauge' },
  { region: 'wueste', name: 'Skarabäus' },
  { region: 'eislande', name: 'Frostkrone' },
  { region: 'unterwelt', name: 'Seelenlaterne' },
];
export const PARTS = 5;
export const BOSS_PART = 4;
export const FRAGMENT_CHANCE = 0.6;
/**
 * Bruchstück nach einem Sieg. have = schon gefundene Teile, fightsLeft = Kämpfe vor dem Endboss einschließlich diesem.
 * Reicht die Zahl der Kämpfe sonst nicht mehr, fällt sicher eins.
 */
export function dropPart(have, fightsLeft, rand) {
  const open = [0, 1, 2, 3].filter((k) => !have.includes(k));
  if (!open.length) return null;
  if (open.length < fightsLeft && rand() >= FRAGMENT_CHANCE) return null;
  return open[Math.floor(rand() * open.length)];
}
