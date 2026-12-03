// Trainingsplan als reine Daten (Projektplan Abschnitt 3–5 und 12).
// Keine persönlichen Werte: Startstufen kommen aus dem Einstufungstest.

export const REST_DEFAULTS = { skill: 150, compound: 120, isolation: 90, superset: 90 };

export const KIND_LABEL = { skill: 'Skill', compound: 'Grundübung', isolation: 'Isolation' };

export const LOCATIONS = { home: 'Zuhause', park: 'Park' };

// Trainingsbereiche (für Volumen und später die Spielwerte) und Muskelgruppen.
export const AREAS = { push: 'Push', pull: 'Pull', beine: 'Beine', rumpf: 'Rumpf' };
export const MUSCLES = {
  brust: 'Brust',
  schultern: 'Schultern',
  'hintere-schulter': 'Hintere Schulter',
  trizeps: 'Trizeps',
  ruecken: 'Rücken',
  bizeps: 'Bizeps',
  quadrizeps: 'Oberschenkel vorn',
  hamstrings: 'Oberschenkel hinten',
  gesaess: 'Gesäß',
  waden: 'Waden',
  adduktoren: 'Adduktoren',
  hueftbeuger: 'Hüftbeuger',
  rumpf: 'Rumpf',
};

// Gewichtsinventar zuhause (in den Einstellungen änderbar).
export const DEFAULT_INVENTORY = [
  { id: 'hantel-2', name: 'Kurzhantel', kg: 2, count: 2, kind: 'hantel' },
  { id: 'hantel-4', name: 'Kurzhantel', kg: 4, count: 2, kind: 'hantel' },
  { id: 'flasche-11', name: 'Wasserflasche', kg: 11, count: 2, kind: 'flasche' },
];

// Rucksack: höchstens so viele Stücke je Art.
export const DEFAULT_RUCKSACK = { flasche: 1, hantel: 1 };

export const LOAD_MODE_LABEL = {
  rucksack: 'Rucksack',
  seilzug: 'Seilzug',
  einhand: 'pro Hand',
  beidhand: 'in den Händen',
};

// Stufenleitern. hold = Zielzeit in Sekunden (Halteübung), load = Gewicht möglich,
// park = Name der Stufe im Park, criterion = Level-up-Kriterium für dynamische Skills.
export const LADDERS = {
  hspu: {
    name: 'HSPU',
    area: 'push',
    muscles: ['schultern', 'trizeps'],
    criterion: { reps: 5, sets: 3 },
    stages: [
      { name: 'Pike-Liegestütz' },
      { name: 'Pike-Liegestütz, Füße erhöht' },
      { name: 'Pike-Liegestütz mit Defizit' },
      { name: 'Wand-Handstand halten (Brust zur Wand)', hold: 45 },
      { name: 'Wand-HSPU negativ' },
      { name: 'Wand-HSPU mit Teilbewegung' },
      { name: 'Wand-HSPU voll' },
      { name: 'Wand-HSPU mit Defizit' },
      { name: 'Freier HSPU' },
    ],
  },
  muscleup: {
    name: 'Muscle-up',
    area: 'pull',
    muscles: ['ruecken', 'bizeps'],
    criterion: { reps: 5, sets: 3 },
    stages: [
      { name: 'Klimmzug bis zur Brust' },
      { name: 'Explosiver Klimmzug bis zur Hüfte' },
      { name: 'Dips an der geraden Stange' },
      { name: 'Muscle-up negativ' },
      { name: 'Muscle-up mit Band oder Schwung' },
      { name: 'Strikter Muscle-up' },
    ],
  },
  planche: {
    name: 'Planche',
    area: 'push',
    muscles: ['schultern', 'brust'],
    stages: [
      { name: 'Planche Lean', hold: 30 },
      { name: 'Frog Stand', hold: 30 },
      { name: 'Tuck Planche', hold: 15 },
      { name: 'Advanced Tuck Planche', hold: 12 },
      { name: 'Straddle Planche', hold: 10 },
    ],
  },
  lsit: {
    name: 'L-Sit → V-Sit',
    area: 'rumpf',
    muscles: ['rumpf', 'hueftbeuger'],
    stages: [
      { name: 'Tuck L-Sit', hold: 20 },
      { name: 'L-Sit, ein Bein gestreckt', hold: 20 },
      { name: 'L-Sit', hold: 20 },
      { name: 'L-Sit mit höheren Beinen', hold: 15 },
      { name: 'V-Sit', hold: 10 },
    ],
  },
  dragonflag: {
    name: 'Dragon Flag',
    area: 'rumpf',
    muscles: ['rumpf'],
    stages: [
      { name: 'Hollow Hold', hold: 45 },
      { name: 'Beinheben im Liegen' },
      { name: 'Tuck Dragon Flag negativ' },
      { name: 'Dragon Flag negativ' },
      { name: 'Dragon Flag voll' },
    ],
  },
  pistol: {
    name: 'Pistol',
    area: 'beine',
    muscles: ['quadrizeps', 'gesaess'],
    stages: [
      { name: 'Pistol: auf Box absetzen' },
      { name: 'Pistol mit Gegengewicht' },
      { name: 'Pistol mit Festhalten' },
      { name: 'Freier Pistol' },
      { name: 'Pistol mit Rucksack', load: 'rucksack' },
    ],
  },
  liegestuetz: {
    name: 'Liegestütz',
    area: 'push',
    muscles: ['brust', 'trizeps'],
    stages: [
      { name: 'Liegestütz mit Defizit + Rucksack', load: 'rucksack' },
      { name: 'Archer-Liegestütz' },
      { name: 'Pseudo-Planche-Liegestütz' },
    ],
  },
  dips: {
    name: 'Dips',
    area: 'push',
    muscles: ['brust', 'trizeps'],
    stages: [
      { name: 'Ring-Stütz', park: 'Stütz am Barren', hold: 30 },
      { name: 'Ring-Dips', park: 'Barren-Dips' },
      { name: 'Ring-Dips mit Rucksack', park: 'Barren-Dips mit Rucksack', load: 'rucksack' },
    ],
  },
  nordic: {
    name: 'Nordic Curl',
    area: 'beine',
    muscles: ['hamstrings'],
    stages: [
      { name: 'Nordic Curl negativ mit Abstützen' },
      { name: 'Nordic Curl negativ voll' },
      { name: 'Nordic Curl mit Teil-Hochdrücken' },
      { name: 'Voller Nordic Curl' },
    ],
  },
};

export const LADDER_ORDER = ['hspu', 'muscleup', 'planche', 'lsit', 'dragonflag', 'pistol', 'liegestuetz', 'dips', 'nordic'];

// Einzelübungen ohne Leiter. load = Lastart, mode 'time' = Sekunden.
export const EXERCISES = {
  'ringrudern-eng': { name: 'Rudern an den Ringen, eng', area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'latzug-einarmig': { name: 'Latzug einarmig', load: 'seilzug', perSide: true, area: 'pull', muscles: ['ruecken'] },
  'klimmzug-schulterbreit': { name: 'Klimmzug schulterbreit', load: 'rucksack', area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'trizeps-seilzug': { name: 'Trizeps über Kopf am Seilzug', load: 'seilzug', area: 'push', muscles: ['trizeps'] },
  'trizeps-stange': { name: 'Trizeps-Extension an der Stange', area: 'push', muscles: ['trizeps'] },
  'seitheben': { name: 'Seitheben', load: 'einhand', area: 'push', muscles: ['schultern'] },
  'y-heben': { name: 'Y-Heben an den Ringen', area: 'push', muscles: ['schultern'] },
  'sissy': { name: 'Sissy Squat', area: 'beine', muscles: ['quadrizeps'] },
  'wadenheben': { name: 'Wadenheben einbeinig', load: 'rucksack', perSide: true, area: 'beine', muscles: ['waden'] },
  'copenhagen': { name: 'Copenhagen Plank', mode: 'time', perSide: true, area: 'beine', muscles: ['adduktoren', 'rumpf'] },
  'klimmzug-breit': { name: 'Klimmzug breit', load: 'rucksack', area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'pseudo-planche': { name: 'Pseudo-Planche-Liegestütz', area: 'push', muscles: ['brust', 'schultern'] },
  'ringrudern-breit': { name: 'Rudern an den Ringen, breit (Ellenbogen außen)', area: 'pull', muscles: ['ruecken', 'hintere-schulter'] },
  'facepull-seilzug': { name: 'Face Pull am Seilzug', load: 'seilzug', area: 'pull', muscles: ['hintere-schulter'] },
  'facepull-ringe': { name: 'Face Pull an den Ringen', area: 'pull', muscles: ['hintere-schulter'] },
  'curl-seilzug': { name: 'Bizeps-Curl am Seilzug, liegend', load: 'seilzug', area: 'pull', muscles: ['bizeps'] },
  'ring-curl': { name: 'Bizeps-Curl an den Ringen', area: 'pull', muscles: ['bizeps'] },
  'kompression': { name: 'Kompression / V-Sit-Vorstufen', area: 'rumpf', muscles: ['rumpf', 'hueftbeuger'] },
  'bulgarian': { name: 'Bulgarischer Split Squat', load: 'rucksack', perSide: true, area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'rdl-hand': { name: 'Rumänisches Kreuzheben einbeinig', load: 'beidhand', perSide: true, area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'rdl-rucksack': { name: 'Rumänisches Kreuzheben einbeinig', load: 'rucksack', perSide: true, area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'bruecke': { name: 'Brücke einbeinig, Fersen erhöht', perSide: true, area: 'beine', muscles: ['gesaess', 'hamstrings'] },
  'seitstuetz': { name: 'Seitstütz', mode: 'time', perSide: true, area: 'rumpf', muscles: ['rumpf'] },
  'hollow': { name: 'Hollow Hold', mode: 'time', area: 'rumpf', muscles: ['rumpf'] },
};

const both = (id) => ({ home: id, park: id });

// Einheiten A–D (Abschnitt 4). sets = [min, max], range = [min, max] Wdh. bzw. Sekunden.
// group = Supersatz-Partner (A1/A2 …).
export const UNITS = [
  {
    id: 'A',
    title: 'Oberkörper Push + HSPU',
    slots: [
      { id: 'A-skill', label: 'Skill', kind: 'skill', ladder: 'hspu', sets: [3, 4], range: [3, 6],
        hint: { home: 'an der Wand', park: 'Stufen ohne Wand (Box, Barren)' } },
      { id: 'A-A1', label: 'A1', group: 'A', kind: 'compound', ladder: 'liegestuetz', sets: [3, 3], range: [6, 12],
        hint: { home: 'Liegestütz-Griffe', park: 'Barren / tiefe Griffe' } },
      { id: 'A-A2', label: 'A2', group: 'A', kind: 'compound', ex: both('ringrudern-eng'), sets: [3, 3], range: [8, 15],
        hint: { home: 'Ringe', park: 'Ringe / tiefe Stange' } },
      { id: 'A-B1', label: 'B1', group: 'B', kind: 'compound', ladder: 'dips', sets: [3, 3], range: [6, 12],
        hint: { home: 'Ringe', park: 'Barren' } },
      { id: 'A-B2', label: 'B2', group: 'B', kind: 'compound', ex: { home: 'latzug-einarmig', park: 'klimmzug-schulterbreit' },
        sets: [3, 3], range: [8, 15], hint: { home: 'Seilzug', park: 'Stange' } },
      { id: 'A-C1', label: 'C1', group: 'C', kind: 'isolation', ex: { home: 'trizeps-seilzug', park: 'trizeps-stange' },
        sets: [3, 3], range: [8, 15], hint: { home: 'Seilzug, Rücken zur Rolle', park: 'Körpergewicht an der Stange' } },
      { id: 'A-C2', label: 'C2', group: 'C', kind: 'isolation', ex: { home: 'seitheben', park: 'y-heben' },
        sets: [3, 3], range: [10, 25], hint: { home: 'Hantel / Flasche', park: 'Ringe' } },
    ],
  },
  {
    id: 'B',
    title: 'Unterkörper Knie + L-Sit',
    slots: [
      { id: 'B-skill', label: 'Skill', kind: 'skill', ladder: 'lsit', sets: [3, 5], range: [10, 20],
        hint: { home: 'Griffe', park: 'Barren' } },
      { id: 'B-1', label: '1', kind: 'compound', ladder: 'pistol', sets: [3, 3], range: [5, 10], perSide: true,
        hint: { home: 'Stuhl / Türrahmen', park: 'Box / Stange' } },
      { id: 'B-2', label: '2', kind: 'compound', ladder: 'nordic', sets: [3, 3], range: [3, 6],
        hint: { home: 'Füße unter dem Sofa', park: 'Sprossenwand / tiefe Stange' } },
      { id: 'B-3', label: '3', kind: 'isolation', ex: both('sissy'), sets: [3, 3], range: [8, 15],
        hint: { home: 'Türrahmen', park: 'Sprossenwand' } },
      { id: 'B-A1', label: 'A1', group: 'A', kind: 'isolation', ex: both('wadenheben'), sets: [3, 3], range: [8, 20],
        hint: { home: 'Rucksack', park: 'Rucksack' } },
      { id: 'B-A2', label: 'A2', group: 'A', kind: 'isolation', ex: both('copenhagen'), sets: [2, 2], range: [20, 40],
        hint: { home: 'Stuhl', park: 'Bank / Box' } },
      { id: 'B-4', label: '4', kind: 'compound', ladder: 'dragonflag', sets: [3, 3], range: [3, 6],
        hint: { home: 'Boden, an schwerem Möbel halten', park: 'Bank / Stange' } },
    ],
  },
  {
    id: 'C',
    title: 'Oberkörper Pull + Muscle-up + Planche',
    slots: [
      { id: 'C-skill1', label: 'Skill 1', kind: 'skill', ladder: 'muscleup', sets: [3, 4], range: [3, 5],
        hint: { home: 'Ring-Übergang mit Füßen am Boden, explosiv breit', park: 'Stange (bevorzugt)' } },
      { id: 'C-skill2', label: 'Skill 2', kind: 'skill', ladder: 'planche', sets: [3, 4], range: [10, 20],
        hint: { home: 'Griffe', park: 'Barren / Boden' } },
      { id: 'C-A1', label: 'A1', group: 'A', kind: 'compound', ex: { home: 'klimmzug-breit', park: 'klimmzug-schulterbreit' },
        sets: [3, 3], range: [5, 10], hint: { home: 'breiter Griff', park: 'schulterbreit, ggf. mit Rucksack' } },
      { id: 'C-A2', label: 'A2', group: 'A', kind: 'compound', ex: both('pseudo-planche'), sets: [3, 3], range: [6, 12],
        hint: { home: 'Griffe', park: 'Barren / Boden' } },
      { id: 'C-B1', label: 'B1', group: 'B', kind: 'compound', ex: both('ringrudern-breit'), sets: [3, 3], range: [8, 15],
        hint: { home: 'Ringe', park: 'Ringe' } },
      { id: 'C-B2', label: 'B2', group: 'B', kind: 'isolation', ex: { home: 'facepull-seilzug', park: 'facepull-ringe' },
        sets: [3, 3], range: [12, 20], hint: { home: 'Seilzug', park: 'Ringe' } },
      { id: 'C-C', label: 'C', kind: 'isolation', ex: { home: 'curl-seilzug', park: 'ring-curl' }, sets: [3, 3], range: [8, 15],
        hint: { home: 'Seilzug, liegend', park: 'Ringe' } },
    ],
  },
  {
    id: 'D',
    title: 'Unterkörper Hüfte + Kompression',
    slots: [
      { id: 'D-skill', label: 'Skill', kind: 'skill', ex: both('kompression'), sets: [3, 3], range: [8, 15],
        hint: { home: 'Boden', park: 'Barren' } },
      { id: 'D-1', label: '1', kind: 'compound', ex: both('bulgarian'), sets: [3, 3], range: [8, 12],
        hint: { home: 'Stuhl, Rucksack', park: 'Box / Bank' } },
      { id: 'D-2', label: '2', kind: 'compound', ex: { home: 'rdl-hand', park: 'rdl-rucksack' }, sets: [3, 3], range: [8, 12],
        hint: { home: 'Flasche / Hanteln', park: 'Rucksack' } },
      { id: 'D-3', label: '3', kind: 'isolation', ex: both('bruecke'), sets: [3, 3], range: [8, 15],
        hint: { home: 'Stuhl', park: 'Bank / Box' } },
      { id: 'D-A1', label: 'A1', group: 'A', kind: 'isolation', ex: both('wadenheben'), sets: [2, 2], range: [8, 20],
        hint: { home: 'Rucksack', park: 'Rucksack' } },
      { id: 'D-A2', label: 'A2', group: 'A', kind: 'isolation', ex: both('seitstuetz'), sets: [2, 2], range: [30, 45],
        hint: { home: 'Matte', park: 'Matte' } },
      { id: 'D-4', label: '4', kind: 'isolation', ex: both('hollow'), sets: [2, 2], range: [30, 45],
        hint: { home: 'Matte', park: 'Matte' } },
    ],
  },
];

export const UNIT_ORDER = UNITS.map((u) => u.id);

export function unitById(id) {
  return UNITS.find((u) => u.id === id) ?? null;
}

export function slotById(id) {
  for (const u of UNITS) {
    const s = u.slots.find((x) => x.id === id);
    if (s) return s;
  }
  return null;
}

// Für den Einstufungstest: Bereich der Leiter in ihrer Einheit.
export function slotForLadder(ladderId) {
  for (const u of UNITS) {
    const s = u.slots.find((x) => x.ladder === ladderId);
    if (s) return s;
  }
  return null;
}
