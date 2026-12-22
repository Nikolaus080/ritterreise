// Mögliche Lasten aus dem Gewichtsinventar (reine Funktionen).
//
// Lastarten:
//   rucksack – je Art höchstens so viele Stücke wie in den Rucksack-Regeln (Standard: 1 Flasche + 1 Hantel)
//   seilzug  – alles zusammen am Seilzug
//   beidhand – alles, was sich in beiden Händen halten lässt (wie Seilzug)
//   einhand  – eine Hand: Hanteln (auch mehrere in einer Tüte) oder genau eine Flasche

const EPS = 1e-9;
const MAX_COMBOS = 200000;

export function fmtNum(x) {
  return String(Math.round(x * 100) / 100).replace('.', ',');
}

function allowed(mode, perKind, rucksack) {
  const fl = perKind.flasche ?? 0;
  const ha = perKind.hantel ?? 0;
  if (mode === 'rucksack') {
    return fl <= (rucksack?.flasche ?? 1) && ha <= (rucksack?.hantel ?? 1);
  }
  if (mode === 'einhand') return fl === 0 || (fl === 1 && ha === 0);
  return true;
}

function comboLabel(parts) {
  if (!parts.length) return 'ohne Gewicht';
  return parts.map(({ item, n }) => `${n > 1 ? n + ' × ' : ''}${item.name} ${fmtNum(item.kg)} kg`).join(' + ');
}

/**
 * Alle möglichen Lasten für eine Lastart, aufsteigend, ohne Doppelte, immer mit 0 kg.
 * @returns {{kg:number, combo:string, pieces:number}[]}
 */
export function availableLoads(inventory, mode, rucksack) {
  const zero = { kg: 0, combo: 'ohne Gewicht', pieces: 0 };
  if (!mode) return [zero];
  const items = (inventory ?? []).filter(
    (i) => i && Number(i.kg) > 0 && Number(i.count) > 0 && (i.kind === 'hantel' || i.kind === 'flasche'),
  );
  let product = 1;
  for (const it of items) product *= Math.floor(it.count) + 1;
  if (product > MAX_COMBOS) return [zero];

  const best = new Map([[0, zero]]);
  const counts = new Array(items.length).fill(0);

  const walk = (i) => {
    if (i === items.length) {
      const perKind = {};
      let kg = 0;
      let pieces = 0;
      const parts = [];
      items.forEach((it, j) => {
        const n = counts[j];
        if (!n) return;
        perKind[it.kind] = (perKind[it.kind] ?? 0) + n;
        kg += it.kg * n;
        pieces += n;
        parts.push({ item: it, n });
      });
      if (!pieces || !allowed(mode, perKind, rucksack)) return;
      const key = Math.round(kg * 100) / 100;
      const old = best.get(key);
      if (!old || pieces < old.pieces) best.set(key, { kg: key, combo: comboLabel(parts), pieces });
      return;
    }
    for (let n = 0; n <= Math.floor(items[i].count); n++) {
      counts[i] = n;
      walk(i + 1);
    }
    counts[i] = 0;
  };
  walk(0);
  return [...best.values()].sort((a, b) => a.kg - b.kg);
}

// ---- Theraband: Stärke als Stufe 1–4 (steht im Feld kg, sind aber keine Kilogramm) ----
export const BAND_LEVELS = ['leicht', 'mittel', 'stark', 'extra stark'];

/** Vorhandene Bandstärken als Lasten. Ohne Angabe alle vier. */
export function bandLoads(levels) {
  const have = BAND_LEVELS.map((_, i) => i + 1).filter((n) => !Array.isArray(levels) || !levels.length || levels.includes(n));
  return have.map((n) => ({ kg: n, combo: '', pieces: 1 }));
}

/** Last als Text: „10 kg“ oder „Band mittel“. */
export function fmtLoad(kg, loadMode = null) {
  return loadMode === 'band' ? `Band ${BAND_LEVELS[kg - 1] ?? kg}` : `${fmtNum(kg)} kg`;
}

export const kgList = (loads) => loads.map((l) => l.kg);

/** Nächstschwerere verfügbare Last oder null. */
export function nextLoad(kgs, kg) {
  const up = kgs.filter((x) => x > kg + EPS);
  return up.length ? Math.min(...up) : null;
}

/** Nächstleichtere verfügbare Last (mindestens 0). */
export function prevLoad(kgs, kg) {
  const down = kgs.filter((x) => x < kg - EPS);
  return down.length ? Math.max(...down) : 0;
}

/** Schwerste verfügbare Last, die nicht über kg liegt (sonst die leichteste). */
export function snapLoad(kgs, kg) {
  const ok = kgs.filter((x) => x <= kg + EPS);
  if (ok.length) return Math.max(...ok);
  return kgs.length ? Math.min(...kgs) : 0;
}

// ---- Gym: Lasten in festen Schritten ----
// step = welcher Gewichtsschritt aus den Einstellungen gilt.
export const GYM_LOAD_RANGES = {
  langhantel: { min: 20, max: 200, step: 'langhantel' },
  sz: { min: 10, max: 80, step: 'langhantel' },
  kurzhantel: { min: 2, max: 50, step: 'kurzhantel' },
  kabel: { min: 5, max: 100, step: 'kabel' },
  maschine: { min: 5, max: 200, step: 'maschine' },
  guertel: { min: 0, max: 60, step: 'langhantel' },
};

export const isGymMode = (mode) => mode in GYM_LOAD_RANGES;

/** Lasten einer Gym-Lastart: ab dem Minimum (auf den Schritt gerundet) bis zum Maximum. */
export function stepLoads(mode, steps = {}) {
  const r = GYM_LOAD_RANGES[mode];
  if (!r) return [{ kg: 0, combo: 'ohne Gewicht', pieces: 0 }];
  const step = Number(steps[r.step]) > 0 ? Number(steps[r.step]) : 2.5;
  const start = r.min === 0 ? 0 : Math.ceil(r.min / step - EPS) * step;
  const out = [];
  for (let kg = start; kg <= r.max + EPS && out.length < 400; kg += step) {
    const v = Math.round(kg * 100) / 100;
    out.push({ kg: v, combo: v === 0 ? 'ohne Gewicht' : '', pieces: v > 0 ? 1 : 0 });
  }
  return out;
}
