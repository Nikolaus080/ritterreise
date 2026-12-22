// Übungskatalog als reine Daten (PROJEKTPLAN Abschnitt 3 und 5, Datenmodell-Entwurf Teil 1).
// Keine persönlichen Werte: Startstufen kommen aus dem Einstufungstest.
//
// Grundsätze:
// - Übungs- und Leiter-IDs werden nie umbenannt (der Verlauf hängt daran).
// - Leiterstufen haben feste IDs. Der Schlüssel einer Stufe ist „leiter/stufe“, z. B. „dips/ring-dips“.
// - Eine Stufen-ID darf nach der Einführung (Version 2.0) nie mehr umbenannt werden.

export const REST_DEFAULTS = { skill: 150, compound: 120, isolation: 90, superset: 90 };

export const KIND_LABEL = { skill: 'Skill', compound: 'Grundübung', isolation: 'Isolation' };

export const LOCATIONS = { home: 'Zuhause', park: 'Park', gym: 'Gym', pilates: 'Pilates' };
export const LOCATION_IN = { home: 'zuhause', park: 'im Park', gym: 'im Gym', pilates: 'beim Pilates' };
export const PLACES = ['home', 'park', 'gym', 'pilates'];

// Trainingsbereiche (alte Auswertungen, Supersatz-Logik).
export const AREAS = { push: 'Push', pull: 'Pull', beine: 'Beine', rumpf: 'Rumpf' };

// Feine Muskeln (Wochenvolumen). group = eine der 6 Muskelgruppen.
export const MUSCLES = {
  brust: { name: 'Brust', group: 'brust' },
  ruecken: { name: 'Rücken', group: 'ruecken' },
  schultern: { name: 'Seitliche Schulter', group: 'schultern' },
  'hintere-schulter': { name: 'Hintere Schulter', group: 'schultern' },
  bizeps: { name: 'Bizeps', group: 'arme' },
  trizeps: { name: 'Trizeps', group: 'arme' },
  unterarme: { name: 'Unterarme / Griff', group: 'arme' },
  quadrizeps: { name: 'Oberschenkel vorn', group: 'beine' },
  hamstrings: { name: 'Oberschenkel hinten', group: 'beine' },
  gesaess: { name: 'Gesäß', group: 'beine' },
  waden: { name: 'Waden', group: 'beine' },
  adduktoren: { name: 'Adduktoren', group: 'beine' },
  rumpf: { name: 'Rumpf', group: 'rumpf' },
  hueftbeuger: { name: 'Hüftbeuger', group: 'rumpf' },
};
export const muscleName = (m) => MUSCLES[m]?.name ?? m;

// 6 Muskelgruppen (Abschnitt 3). klasse = Andockpunkt für das Spiel.
export const GROUPS = {
  brust: { name: 'Brust', klasse: 'ritter' },
  ruecken: { name: 'Rücken', klasse: 'assassine' },
  schultern: { name: 'Schultern', klasse: 'magier' },
  arme: { name: 'Arme', klasse: 'bogenschuetze' },
  beine: { name: 'Beine', klasse: 'paladin' },
  rumpf: { name: 'Rumpf', klasse: 'moench' },
};
export const GROUP_ORDER = Object.keys(GROUPS);

// Untergruppen: Einheit der Auswahl und des Tauschs.
export const SUBS = {
  brust: { group: 'brust', name: 'Brust' },
  'ruecken-breite': { group: 'ruecken', name: 'Breite (Latissimus)' },
  'ruecken-oben': { group: 'ruecken', name: 'Oberer Rücken (Rudern)' },
  'schulter-seite': { group: 'schultern', name: 'Seitliche Schulter' },
  'schulter-hinten': { group: 'schultern', name: 'Hintere Schulter' },
  'schulter-druck': { group: 'schultern', name: 'Drücken über Kopf' },
  bizeps: { group: 'arme', name: 'Bizeps' },
  trizeps: { group: 'arme', name: 'Trizeps' },
  griff: { group: 'arme', name: 'Griff' },
  quadrizeps: { group: 'beine', name: 'Quadrizeps' },
  beinbizeps: { group: 'beine', name: 'Beinbizeps' },
  gesaess: { group: 'beine', name: 'Gesäß' },
  waden: { group: 'beine', name: 'Waden' },
  adduktoren: { group: 'beine', name: 'Adduktoren' },
  'rumpf-vorn': { group: 'rumpf', name: 'Rumpf vorn' },
  'rumpf-seite': { group: 'rumpf', name: 'Rumpf seitlich' },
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
  einhand: 'Hantel/Flasche',
  beidhand: 'Hanteln/Flaschen',
  langhantel: 'Langhantel',
  sz: 'SZ-Stange',
  kurzhantel: 'Kurzhanteln',
  kabel: 'Kabelzug',
  maschine: 'Maschine',
  guertel: 'Dip-Gürtel',
  band: 'Theraband',
};

// ---- Geräte je Ort (Geräte-Check, Abschnitt 3) ----
// Zuhause und Park: fehlt ein Gerät, rückt die nächste Übung der Auswahl nach.
export const HOME_EQUIPMENT = {
  seilzug: 'Seilzug (Rolle oben)',
  ringe: 'Ringe',
  'ringe-hoch': 'Ringe hoch genug für Stütz und Dips',
  klimmzug: 'Klimmzuggriffe',
  griffe: 'Liegestütz-Griffe',
  gewichte: 'Hanteln / Gewichte',
  stuhl: 'Stuhl',
};
export const PARK_EQUIPMENT = {
  ringe: 'Ringe',
  barren: 'Barren',
  stange: 'Klimmzugstange',
  bank: 'Bank / Box',
  sprossenwand: 'Sprossenwand',
};

// Gym-Geräte zum Abhaken bei „Gym einrichten“.
export const GYM_EQUIPMENT = {
  langhantel: 'Langhantel mit Ablage',
  sz: 'SZ-Stange',
  kurzhanteln: 'Kurzhanteln',
  bank: 'Flach- und Schrägbank',
  kabel: 'Kabelzug',
  station: 'Klimmzug- und Dip-Station',
  guertel: 'Dip-Gürtel',
  ringe: 'Ringe',
  smith: 'Smith-Maschine',
  beinpresse: 'Beinpresse',
  hackenschmidt: 'Hackenschmidt-Maschine',
  beinbeuger: 'Beinbeuger-Maschine',
  beinstrecker: 'Beinstrecker',
  brustpresse: 'Brustpresse',
  butterfly: 'Butterfly-Maschine',
  latzug: 'Latzug-Maschine',
  rudern: 'Rudermaschine (brustgestützt)',
  'reverse-fly': 'Reverse-Fly-Maschine',
  'seitheben-maschine': 'Seitheben-Maschine',
  'dip-maschine': 'Dip-Maschine',
  'bizeps-maschine': 'Bizeps-Maschine',
  'trizeps-maschine': 'Trizeps-Maschine',
  adduktoren: 'Adduktoren-Maschine',
  'hip-thrust': 'Hip-Thrust-Maschine',
  waden: 'Wadenmaschine',
};
// Pilates: nur die Matte ist Pflicht, alles andere ist freiwillig (entwuerfe/pilates.md, P2).
export const PILATES_EQUIPMENT = {
  matte: 'Matte',
  band: 'Theraband',
  ring: 'Pilates-Ring',
  ball: 'Pilates-Ball',
  rolle: 'Rolle',
  ringe: 'Turnringe',
};
// Vor der Einrichtung gilt nur die Matte als vorhanden.
export const DEFAULT_PILATES_EQUIPMENT = { matte: true, band: false, ring: false, ball: false, rolle: false, ringe: false };
export const EQUIPMENT = { home: HOME_EQUIPMENT, park: PARK_EQUIPMENT, gym: GYM_EQUIPMENT, pilates: PILATES_EQUIPMENT };

// Gewichtsschritte im Gym (in den Einstellungen änderbar).
export const DEFAULT_GYM_STEPS = { langhantel: 2.5, kurzhantel: 2, kabel: 5, maschine: 5 };

// ---------------------------------------------------------------------------------------------
// Stufenleitern
//
// Felder der Leiter: name, sub, muscles (erster = Hauptmuskel), area, places, kind, range, sets,
//   skill: true = nur auf Skill-Plätzen (Hauptskill), day = Tag-Typ, an dem sie als Hauptskill läuft,
//   perSide, criterion (dynamische Skills), hint (je Ort), hidden (nur für alte Stände),
//   related = verwandte Option außerhalb von Pilates (nur Hinweis, eigener Fortschritt, P4).
// Felder der Stufe: id (fest!), name, park (Name im Park), hold (Zielzeit s), load, range, perSide.

const ALL = ['home', 'park', 'gym'];
const PI = ['pilates'];

export const LADDERS = {
  hspu: {
    name: 'HSPU', sub: 'schulter-druck', muscles: ['schultern', 'trizeps'], area: 'push', places: ALL,
    kind: 'skill', skill: true, day: 'push', range: [3, 6], sets: [3, 4], criterion: { reps: 5, sets: 3 },
    hint: { home: 'an der Wand', park: 'Stufen ohne Wand (Box, Barren)', gym: 'Wand, Box' },
    stages: [
      { id: 'pike', name: 'Pike-Liegestütz' },
      { id: 'pike-erhoeht', name: 'Pike-Liegestütz, Füße erhöht' },
      { id: 'pike-defizit', name: 'Pike-Liegestütz mit Defizit' },
      { id: 'wand-halten', name: 'Wand-Handstand halten (Brust zur Wand)', hold: 60 },
      { id: 'wand-negativ', name: 'Wand-HSPU negativ' },
      { id: 'wand-teil', name: 'Wand-HSPU mit Teilbewegung' },
      { id: 'wand-voll', name: 'Wand-HSPU voll' },
      { id: 'wand-defizit', name: 'Wand-HSPU mit Defizit' },
      { id: 'frei', name: 'Freier HSPU' },
    ],
  },
  planche: {
    name: 'Planche', sub: 'schulter-druck', muscles: ['schultern', 'brust'], area: 'push', places: ALL,
    kind: 'skill', skill: true, day: 'push', range: [10, 20], sets: [3, 4],
    hint: { home: 'Griffe', park: 'Barren / Boden', gym: 'Barren / Boden' },
    stages: [
      { id: 'lean', name: 'Planche Lean', hold: 30 },
      { id: 'frog', name: 'Frog Stand', hold: 30 },
      { id: 'tuck', name: 'Tuck Planche', hold: 15 },
      { id: 'adv-tuck', name: 'Advanced Tuck Planche', hold: 12 },
      { id: 'ein-bein', name: 'Planche ein Bein', hold: 10 },
      { id: 'straddle', name: 'Straddle Planche', hold: 10 },
      { id: 'voll', name: 'Planche voll', hold: 5 },
    ],
  },
  handstand: {
    name: 'Handstand frei', sub: 'schulter-druck', muscles: ['schultern'], area: 'push', places: ALL,
    kind: 'skill', skill: true, day: 'push', range: [3, 5], sets: [3, 4],
    hint: { home: 'Wand', park: 'Wiese / Boden', gym: 'Wand' },
    stages: [
      { id: 'wand-brust', name: 'Wand-Handstand, Brust zur Wand', hold: 60 },
      { id: 'wand-ruecken', name: 'Wand-Handstand, Rücken zur Wand', hold: 60 },
      { id: 'wall-walks', name: 'Wall Walks', range: [3, 5] },
      { id: 'aufschwingen', name: 'Aufschwingen üben', range: [5, 10] },
      { id: 'frei', name: 'Handstand frei', hold: 30 },
    ],
  },
  einarmls: {
    name: 'Einarmiger Liegestütz', sub: 'brust', muscles: ['brust', 'trizeps', 'rumpf'], area: 'push', places: ALL,
    kind: 'skill', skill: true, day: 'push', range: [3, 8], sets: [3, 3], perSide: true,
    hint: { home: 'Boden', park: 'Boden / Bank', gym: 'Boden' },
    stages: [
      { id: 'archer', name: 'Archer-Liegestütz' },
      { id: 'ungleich', name: 'Ungleicher Liegestütz (Hand erhöht)' },
      { id: 'fuesse-breit', name: 'Einarmig, Füße breit' },
      { id: 'fuesse-schulterbreit', name: 'Einarmig, Füße schulterbreit' },
      { id: 'fuesse-zusammen', name: 'Einarmig, Füße zusammen' },
    ],
  },
  muscleup: {
    name: 'Muscle-up', sub: 'ruecken-breite', muscles: ['ruecken', 'bizeps', 'trizeps'], area: 'pull', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [3, 5], sets: [3, 4], criterion: { reps: 5, sets: 3 },
    hint: {
      home: 'Stufe 1–2 an den Klimmzuggriffen, Übergang an den tiefen Ringen mit Füßen am Boden',
      park: 'Ringe, wenn vorhanden, sonst Stange',
      gym: 'Stange',
    },
    stages: [
      { id: 'klimmzug-brust', name: 'Klimmzug bis zur Brust' },
      { id: 'explosiv-huefte', name: 'Explosiver Klimmzug bis zur Hüfte' },
      { id: 'stangen-dips', name: 'Dips an der geraden Stange' },
      { id: 'negativ', name: 'Muscle-up negativ' },
      { id: 'band', name: 'Muscle-up mit Band' },
      { id: 'schwung', name: 'Muscle-up mit Schwung' },
      { id: 'strikt', name: 'Strikter Muscle-up' },
    ],
  },
  lsit: {
    name: 'L-Sit → V-Sit', sub: 'rumpf-vorn', muscles: ['rumpf', 'hueftbeuger', 'trizeps'], area: 'rumpf', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [10, 20], sets: [3, 5],
    hint: { home: 'Griffe', park: 'Barren', gym: 'Dip-Station' },
    stages: [
      { id: 'tuck', name: 'Tuck L-Sit', hold: 20 },
      { id: 'ein-bein', name: 'L-Sit, ein Bein gestreckt', hold: 20 },
      { id: 'lsit', name: 'L-Sit', hold: 20 },
      { id: 'hoch', name: 'L-Sit mit höheren Beinen', hold: 15 },
      { id: 'vsit', name: 'V-Sit', hold: 10 },
    ],
  },
  frontlever: {
    name: 'Front Lever', sub: 'ruecken-breite', muscles: ['ruecken', 'rumpf'], area: 'pull', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [5, 10], sets: [3, 5],
    hint: { home: 'Klimmzuggriffe', park: 'Stange', gym: 'Klimmzug-Station' },
    stages: [
      { id: 'tuck', name: 'Tuck Front Lever', hold: 15 },
      { id: 'adv-tuck', name: 'Advanced Tuck Front Lever', hold: 12 },
      { id: 'ein-bein', name: 'Front Lever ein Bein', hold: 10 },
      { id: 'straddle', name: 'Straddle Front Lever', hold: 8 },
      { id: 'voll', name: 'Front Lever voll', hold: 5 },
    ],
  },
  einarmklimmzug: {
    name: 'Einarmiger Klimmzug', sub: 'ruecken-breite', muscles: ['ruecken', 'bizeps', 'unterarme'], area: 'pull', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [3, 6], sets: [3, 3],
    hint: { home: 'Klimmzuggriffe', park: 'Stange', gym: 'Klimmzug-Station' },
    stages: [
      { id: 'gewichtet', name: 'Gewichteter Klimmzug', load: 'rucksack' },
      { id: 'archer', name: 'Archer-Klimmzug', perSide: true },
      { id: 'typewriter', name: 'Typewriter-Klimmzug', perSide: true },
      { id: 'unterstuetzt', name: 'Einarmig, unterstützt (Band/Seil)', perSide: true },
      { id: 'negativ', name: 'Einarmig negativ', perSide: true },
      { id: 'voll', name: 'Einarmiger Klimmzug', perSide: true },
    ],
  },
  backlever: {
    name: 'Back Lever', sub: 'rumpf-vorn', muscles: ['ruecken', 'rumpf', 'bizeps'], area: 'pull', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [5, 10], sets: [3, 5],
    hint: { home: 'Ringe', park: 'Ringe / Stange', gym: 'Ringe / Stange' },
    stages: [
      { id: 'skin-the-cat', name: 'Skin the Cat', range: [3, 5] },
      { id: 'german-hang', name: 'German Hang', hold: 20 },
      { id: 'tuck', name: 'Tuck Back Lever', hold: 15 },
      { id: 'adv-tuck', name: 'Advanced Tuck Back Lever', hold: 12 },
      { id: 'ein-bein', name: 'Back Lever ein Bein', hold: 10 },
      { id: 'straddle', name: 'Straddle Back Lever', hold: 8 },
      { id: 'voll', name: 'Back Lever voll', hold: 5 },
    ],
  },
  humanflag: {
    name: 'Human Flag', sub: 'rumpf-seite', muscles: ['rumpf', 'schultern', 'ruecken'], area: 'rumpf', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [5, 10], sets: [3, 5],
    hint: { home: 'Boden, später Stange', park: 'Sprossenwand / senkrechte Stange', gym: 'Klimmzug-Station' },
    stages: [
      { id: 'seitstuetz', name: 'Seitstütz', hold: 60, perSide: true },
      { id: 'senkrecht', name: 'Senkrechtes Halten an der Stange', hold: 15 },
      { id: 'tuck', name: 'Gehockte Flagge', hold: 12 },
      { id: 'ein-bein', name: 'Flagge ein Bein', hold: 10 },
      { id: 'straddle', name: 'Straddle-Flagge', hold: 8 },
      { id: 'voll', name: 'Human Flag voll', hold: 5 },
    ],
  },
  haengen: {
    name: 'Einarmig hängen', sub: 'griff', muscles: ['unterarme', 'ruecken'], area: 'pull', places: ALL,
    kind: 'skill', skill: true, day: 'pull', range: [15, 30], sets: [2, 3],
    hint: { home: 'Klimmzuggriffe', park: 'Stange', gym: 'Klimmzug-Station' },
    stages: [
      { id: 'beidarmig', name: 'Beidarmig hängen', hold: 60 },
      { id: 'rucksack', name: 'Beidarmig hängen mit Rucksack', hold: 30, load: 'rucksack' },
      { id: 'mit-hilfe', name: 'Einarmig hängen mit Hilfe', hold: 20, perSide: true },
      { id: 'einarmig-15', name: 'Einarmig hängen', hold: 15, perSide: true },
      { id: 'einarmig-30', name: 'Einarmig hängen, lang', hold: 30, perSide: true },
    ],
  },
  pistol: {
    name: 'Pistol', sub: 'quadrizeps', muscles: ['quadrizeps', 'gesaess'], area: 'beine', places: ALL,
    kind: 'skill', skill: true, day: 'beine', range: [5, 10], sets: [3, 3], perSide: true,
    hint: { home: 'Stuhl / Türrahmen', park: 'Box / Stange', gym: 'Box' },
    stages: [
      { id: 'box', name: 'Pistol: auf Box absetzen' },
      { id: 'gegengewicht', name: 'Pistol mit Gegengewicht' },
      { id: 'festhalten', name: 'Pistol mit Festhalten' },
      { id: 'ferse', name: 'Pistol, Ferse erhöht' },
      { id: 'negativ', name: 'Pistol negativ' },
      { id: 'frei', name: 'Freier Pistol' },
      { id: 'rucksack', name: 'Pistol mit Rucksack', load: 'rucksack' },
    ],
  },
  shrimp: {
    name: 'Shrimp Squat', sub: 'quadrizeps', muscles: ['quadrizeps', 'gesaess'], area: 'beine', places: ALL,
    kind: 'skill', skill: true, day: 'beine', range: [5, 10], sets: [3, 3], perSide: true,
    hint: { home: 'Türrahmen zum Festhalten', park: 'Stange zum Festhalten', gym: 'Box' },
    stages: [
      { id: 'unterstuetzt', name: 'Shrimp Squat unterstützt' },
      { id: 'knie-erhoeht', name: 'Shrimp Squat auf erhöhtem Knie' },
      { id: 'voll', name: 'Shrimp Squat' },
      { id: 'rucksack', name: 'Shrimp Squat mit Rucksack', load: 'rucksack' },
    ],
  },

  // Übungs-Leitern: normale Plätze, zählen zur Grenze 1–2 je Rolle. Mit day auch als Hauptskill wählbar.
  dips: {
    name: 'Dips', sub: 'brust', muscles: ['brust', 'trizeps', 'schultern'], area: 'push', places: ALL,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    hint: { home: 'Ringe', park: 'Barren', gym: 'Ringe' },
    stages: [
      { id: 'stuetz', name: 'Ring-Stütz', park: 'Stütz am Barren', hold: 30 },
      { id: 'negativ', name: 'Ring-Dips negativ', park: 'Barren-Dips negativ', range: [3, 6] },
      { id: 'ring-dips', name: 'Ring-Dips', park: 'Barren-Dips' },
      { id: 'rucksack', name: 'Ring-Dips mit Rucksack', park: 'Barren-Dips mit Rucksack', load: 'rucksack' },
      { id: 'rto', name: 'Ring-Dips RTO' },
      { id: 'bulgarisch', name: 'Bulgarische Ring-Dips' },
    ],
  },
  pseudoplanche: {
    name: 'Pseudo-Planche-Liegestütz', sub: 'brust', muscles: ['brust', 'schultern', 'trizeps'], area: 'push', places: ALL,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    hint: { home: 'Griffe', park: 'Barren / Boden', gym: 'Boden' },
    stages: [
      { id: 'lean', name: 'Planche Lean im Liegestütz halten', hold: 30 },
      { id: 'rippen', name: 'Pseudo-Planche-Liegestütz, Hände auf Höhe der unteren Rippen' },
      { id: 'huefte', name: 'Pseudo-Planche-Liegestütz, Hände auf Hüfthöhe' },
      { id: 'vorlage', name: 'Pseudo-Planche-Liegestütz auf Griffen, mehr Vorlage', park: 'Pseudo-Planche-Liegestütz am Barren, mehr Vorlage' },
      { id: 'rucksack', name: 'Pseudo-Planche-Liegestütz mit Rucksack', load: 'rucksack' },
      { id: 'tuck', name: 'Tuck-Planche-Liegestütz', range: [3, 6] },
    ],
  },
  nordic: {
    name: 'Nordic Curl', sub: 'beinbizeps', muscles: ['hamstrings'], area: 'beine', places: ALL, day: 'beine',
    kind: 'compound', range: [3, 6], sets: [3, 3],
    hint: { home: 'Füße unter dem Sofa', park: 'Sprossenwand / tiefe Stange', gym: 'Bank, Füße fixiert' },
    stages: [
      { id: 'negativ-abstuetzen', name: 'Nordic Curl negativ mit Abstützen' },
      { id: 'negativ-voll', name: 'Nordic Curl negativ voll' },
      { id: 'teil-hoch', name: 'Nordic Curl mit Teil-Hochdrücken' },
      { id: 'voll', name: 'Voller Nordic Curl' },
      { id: 'ueber-kopf', name: 'Nordic Curl, Arme über dem Kopf' },
    ],
  },
  dragonflag: {
    name: 'Dragon Flag', sub: 'rumpf-vorn', muscles: ['rumpf', 'hueftbeuger'], area: 'rumpf', places: ALL, day: 'pull',
    kind: 'compound', range: [3, 6], sets: [3, 3],
    hint: { home: 'Boden, an schwerem Möbel halten', park: 'Bank / Stange', gym: 'Bank' },
    stages: [
      { id: 'hollow', name: 'Hollow Hold', hold: 45 },
      { id: 'beinheben', name: 'Beinheben im Liegen', range: [8, 15] },
      { id: 'haengend', name: 'Hängendes Knie-/Beinheben', range: [6, 12] },
      { id: 'tuck-negativ', name: 'Tuck Dragon Flag negativ' },
      { id: 'ein-bein', name: 'Dragon Flag ein Bein' },
      { id: 'negativ', name: 'Dragon Flag negativ' },
      { id: 'voll', name: 'Dragon Flag voll' },
    ],
  },
  tigerbend: {
    name: 'Tiger Bend', sub: 'trizeps', muscles: ['trizeps'], area: 'push', places: ALL, day: 'push',
    kind: 'isolation', range: [8, 15], sets: [3, 3],
    hint: { home: 'Klimmzuggriffe / Tisch', park: 'Stange in passender Höhe', gym: 'Stange in passender Höhe' },
    stages: [
      { id: 'stange-hoch', name: 'Trizeps-Extension an hoher Stange (Brusthöhe)' },
      { id: 'stange-huefte', name: 'Trizeps-Extension an Hüfthöhe' },
      { id: 'stange-tief', name: 'Trizeps-Extension an tiefer Stange (Kniehöhe)' },
      { id: 'negativ', name: 'Tiger-Bend negativ', range: [3, 5] },
      { id: 'voll', name: 'Tiger-Bend-Liegestütz', range: [3, 8] },
    ],
  },
  einarmcurl: {
    name: 'Einarmiger Curl', sub: 'bizeps', muscles: ['bizeps', 'unterarme'], area: 'pull', places: ALL, day: 'pull',
    kind: 'isolation', range: [8, 15], sets: [3, 3],
    hint: { home: 'Ringe, dann Stange', park: 'Ringe, dann Stange', gym: 'Ringe, dann Stange' },
    stages: [
      { id: 'ring-steil', name: 'Ring-Curl steil' },
      { id: 'ring-flach', name: 'Ring-Curl flach' },
      { id: 'ring-erhoeht', name: 'Ring-Curl, Füße erhöht' },
      { id: 'stange-unterstuetzt', name: 'Einarmiger Curl an der Stange, unterstützt', range: [3, 8], perSide: true },
      { id: 'stange', name: 'Einarmiger Curl an der Stange', range: [3, 8], perSide: true },
    ],
  },

  // Pilates-Leitern (entwuerfe/pilates.md Abschnitt 2). Getrennt von Hollow, Seitstütz und Brücke geführt.
  'pilates-pushup': {
    name: 'Pilates-Push-up', sub: 'brust', muscles: ['brust', 'trizeps', 'rumpf', 'schultern'], area: 'push', places: PI,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'knie', name: 'Pilates-Push-up auf den Knien' },
      { id: 'voll', name: 'Pilates-Push-up' },
      { id: 'langsam', name: 'Pilates-Push-up, 3 s absenken' },
    ],
  },
  'pilates-trizeps-pushup': {
    name: 'Trizeps-Push-up, Ellbogen eng', sub: 'trizeps', muscles: ['trizeps', 'brust'], area: 'push', places: PI,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'knie', name: 'Trizeps-Push-up auf den Knien, Ellbogen eng' },
      { id: 'voll', name: 'Trizeps-Push-up, Ellbogen eng' },
      { id: 'langsam', name: 'Trizeps-Push-up eng, 3 s absenken' },
    ],
  },
  'pilates-leg-pull-back': {
    name: 'Leg Pull Back mit Ellbogenbeugen', sub: 'trizeps', muscles: ['trizeps', 'gesaess', 'hamstrings', 'hintere-schulter'], area: 'push', places: PI,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'halten', name: 'Leg Pull Back halten (umgekehrter Stütz)', hold: 30 },
      { id: 'knie-gebeugt', name: 'Ellbogenbeugen im umgekehrten Stütz, Knie gebeugt' },
      { id: 'gestreckt', name: 'Leg Pull Back mit Ellbogenbeugen, Beine gestreckt' },
      { id: 'ein-bein', name: 'Leg Pull Back mit Ellbogenbeugen, ein Bein gehoben' },
    ],
  },
  'pilates-leg-pull-front': {
    name: 'Leg Pull Front', sub: 'rumpf-vorn', muscles: ['rumpf', 'schultern', 'gesaess'], area: 'rumpf', places: PI,
    kind: 'isolation', range: [8, 16], sets: [2, 3],
    stages: [
      { id: 'halten', name: 'Leg Pull Front halten (Plank)', hold: 45 },
      { id: 'beinheben', name: 'Leg Pull Front mit Beinheben im Wechsel' },
      { id: 'wippen', name: 'Leg Pull Front mit Beinheben und Fersenwippen' },
    ],
  },
  'pilates-side-bend': {
    name: 'Side Bend', sub: 'rumpf-seite', muscles: ['rumpf', 'schultern', 'adduktoren'], area: 'rumpf', places: PI,
    kind: 'isolation', range: [6, 12], sets: [2, 3], perSide: true, related: 'seitstuetz',
    stages: [
      { id: 'knie', name: 'Side Bend auf den Knien' },
      { id: 'gestreckt', name: 'Side Bend, Beine gestreckt' },
      { id: 'drehung', name: 'Side Bend mit Drehung' },
    ],
  },
  'pilates-roll-up': {
    name: 'Roll-Up', sub: 'rumpf-vorn', muscles: ['rumpf', 'hueftbeuger'], area: 'rumpf', places: PI,
    kind: 'isolation', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'band', name: 'Roll-Up mit Hilfe (Band oder Handtuch um die Füße)' },
      { id: 'halb', name: 'Halber Roll-Up' },
      { id: 'voll', name: 'Roll-Up' },
    ],
  },
  'pilates-teaser': {
    name: 'Teaser', sub: 'rumpf-vorn', muscles: ['rumpf', 'hueftbeuger'], area: 'rumpf', places: PI,
    kind: 'isolation', range: [5, 10], sets: [3, 3],
    stages: [
      { id: 'knie-gebeugt', name: 'Teaser mit gebeugten Knien' },
      { id: 'ein-bein', name: 'Teaser mit einem Bein', perSide: true },
      { id: 'voll', name: 'Teaser' },
      { id: 'beinsenken', name: 'Teaser mit Beinsenken' },
    ],
  },
  'pilates-hundred': {
    name: 'The Hundred', sub: 'rumpf-vorn', muscles: ['rumpf'], area: 'rumpf', places: PI,
    kind: 'isolation', range: [50, 100], sets: [2, 2], related: 'hollow', hint: { pilates: '100 Armschläge dauern etwa 100 s' },
    stages: [
      { id: 'knie-90', name: 'The Hundred, Knie 90°', hold: 100 },
      { id: 'beine-60', name: 'The Hundred, Beine gestreckt 60°', hold: 100 },
      { id: 'beine-tief', name: 'The Hundred, Beine tief', hold: 100 },
    ],
  },
  'pilates-ausfallschritt': {
    name: 'Pilates-Ausfallschritt', sub: 'quadrizeps', muscles: ['quadrizeps', 'gesaess', 'adduktoren'], area: 'beine', places: PI,
    kind: 'compound', range: [8, 15], sets: [3, 3], perSide: true, hint: { pilates: 'Pilates-Ring vor der Brust zusammendrücken, falls vorhanden' },
    stages: [
      { id: 'festhalten', name: 'Pilates-Ausfallschritt mit Festhalten' },
      { id: 'frei', name: 'Pilates-Ausfallschritt frei' },
      { id: 'arme-hoch', name: 'Pilates-Ausfallschritt, Arme über dem Kopf' },
      { id: 'langsam', name: 'Pilates-Ausfallschritt, Arme über dem Kopf, 3 s absenken' },
    ],
  },
  'pilates-thigh-stretch': {
    name: 'Thigh Stretch', sub: 'quadrizeps', muscles: ['quadrizeps', 'rumpf'], area: 'beine', places: PI,
    kind: 'isolation', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'klein', name: 'Thigh Stretch, kleiner Winkel' },
      { id: 'halb', name: 'Thigh Stretch, halbe Tiefe' },
      { id: 'tief', name: 'Thigh Stretch, tief' },
      { id: 'langsam', name: 'Thigh Stretch, tief, 3 s zurücklehnen' },
    ],
  },
  'pilates-bridge': {
    name: 'Shoulder Bridge', sub: 'gesaess', muscles: ['gesaess', 'hamstrings', 'ruecken'], area: 'beine', places: PI,
    kind: 'isolation', range: [10, 15], sets: [3, 3], related: 'bruecke',
    stages: [
      { id: 'beidbeinig', name: 'Shoulder Bridge' },
      { id: 'marsch', name: 'Shoulder Bridge mit Knieheben im Wechsel' },
      { id: 'beinkick', name: 'Shoulder Bridge mit Beinkick', perSide: true },
    ],
  },
  'pilates-bridge-einbeinig': {
    name: 'Shoulder Bridge einbeinig, Fersen weit', sub: 'beinbizeps', muscles: ['hamstrings', 'gesaess'], area: 'beine', places: PI,
    kind: 'compound', range: [8, 15], sets: [3, 3], related: 'bruecke',
    stages: [
      { id: 'beidbeinig', name: 'Shoulder Bridge beidbeinig, Fersen weit weg' },
      { id: 'einbeinig-ab', name: 'Shoulder Bridge, Fersen weit: beidbeinig hoch, einbeinig ab', perSide: true },
      { id: 'einbeinig', name: 'Shoulder Bridge einbeinig, Fersen weit', perSide: true },
      { id: 'langsam', name: 'Shoulder Bridge einbeinig, Fersen weit, 3 s absenken', perSide: true },
    ],
  },
  'pilates-releve': {
    name: 'Relevé', sub: 'waden', muscles: ['waden'], area: 'beine', places: PI,
    kind: 'isolation', range: [10, 20], sets: [3, 3],
    stages: [
      { id: 'beidbeinig', name: 'Relevé im Pilates-Stand' },
      { id: 'einbeinig', name: 'Relevé einbeinig', perSide: true },
      { id: 'langsam', name: 'Relevé einbeinig, 3 s absenken', perSide: true },
    ],
  },

  // Nur für alte Stände (Leiter gestrichen 10.12., T7). Wird nicht mehr angeboten.
  liegestuetz: {
    name: 'Liegestütz (alt)', sub: 'brust', muscles: ['brust', 'trizeps'], area: 'push', places: ['home', 'park'], hidden: true,
    kind: 'compound', range: [6, 12], sets: [3, 3],
    stages: [
      { id: 'defizit-rucksack', name: 'Liegestütz mit Defizit + Rucksack', load: 'rucksack' },
      { id: 'archer', name: 'Archer-Liegestütz' },
      { id: 'pseudo-planche', name: 'Pseudo-Planche-Liegestütz' },
    ],
  },
};

export const LADDER_ORDER = Object.keys(LADDERS).filter((k) => !LADDERS[k].hidden);

// ---------------------------------------------------------------------------------------------
// Einzelübungen. Felder: name, sub, muscles (erster = Hauptmuskel), area, places, kind, range,
// load, perSide, mode ('time' = Sekunden), needs (Geräte je Ort), hint, skill (darf auf Skill-Platz), hidden.

const H = ['home'];
const P = ['park'];
const HP = ['home', 'park'];
const G = ['gym'];

const ex = (name, sub, muscles, area, places, kind, range, more = {}) => ({ name, sub, muscles, area, places, kind, range, ...more });

export const EXERCISES = {
  // Brust
  'liegestuetz-defizit': ex('Liegestütz mit Defizit + Rucksack', 'brust', ['brust', 'trizeps', 'schultern'], 'push', H, 'compound', [6, 12], { load: 'rucksack', needs: { home: ['griffe'] } }),
  'liegestuetz-defizit-barren': ex('Liegestütz mit Defizit am Barren', 'brust', ['brust', 'trizeps', 'schultern'], 'push', P, 'compound', [6, 12], { load: 'rucksack', needs: { park: ['barren'] } }),
  'ring-ls': ex('Ring-Liegestütz', 'brust', ['brust', 'trizeps'], 'push', ALL, 'compound', [6, 12], { load: 'rucksack', needs: { home: ['ringe'], park: ['ringe'], gym: ['ringe'] } }),
  'schraegbank-kh': ex('Schrägbankdrücken mit Kurzhanteln', 'brust', ['brust', 'schultern', 'trizeps'], 'push', G, 'compound', [6, 12], { hint: 'tiefe Dehnung der Brust', load: 'kurzhantel', needs: { gym: ['kurzhanteln', 'bank'] } }),
  'bankdruecken-lh': ex('Bankdrücken mit Langhantel', 'brust', ['brust', 'trizeps', 'schultern'], 'push', G, 'compound', [6, 10], { load: 'langhantel', needs: { gym: ['langhantel', 'bank'] } }),
  brustpresse: ex('Brustpresse an der Maschine', 'brust', ['brust', 'trizeps'], 'push', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['brustpresse'] } }),
  'dips-station': ex('Dips an der Station', 'brust', ['brust', 'trizeps', 'schultern'], 'push', G, 'compound', [6, 12], { hint: 'ggf. mit Dip-Gürtel', load: 'rucksack', needs: { gym: ['station'] } }),
  'dip-maschine': ex('Dip-Maschine', 'brust', ['brust', 'trizeps'], 'push', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['dip-maschine'] } }),
  butterfly: ex('Butterfly-Maschine', 'brust', ['brust'], 'push', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['butterfly'] } }),
  'kabel-fly': ex('Kabel-Fly', 'brust', ['brust'], 'push', G, 'isolation', [10, 15], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'kh-fly': ex('Kurzhantel-Fly', 'brust', ['brust'], 'push', G, 'isolation', [10, 15], { load: 'kurzhantel', needs: { gym: ['kurzhanteln', 'bank'] } }),
  'pseudo-planche': ex('Pseudo-Planche-Liegestütz', 'brust', ['brust', 'schultern'], 'push', HP, 'compound', [6, 12], { hidden: true }),

  // Rücken: Breite
  'klimmzug-breit': ex('Klimmzug breit', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', HP, 'compound', [5, 10], { load: 'rucksack', needs: { home: ['klimmzug'], park: ['stange'] } }),
  'klimmzug-schulterbreit': ex('Klimmzug schulterbreit', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', ['park', 'gym'], 'compound', [5, 10], { hint: 'im Gym mit Gürtel, sobald 10 Wdh. gehen', load: 'rucksack', needs: { park: ['stange'], gym: ['station'] } }),
  chinup: ex('Chin-up', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', HP, 'compound', [5, 10], { load: 'rucksack', needs: { home: ['klimmzug'], park: ['stange'] } }),
  'latzug-einarmig': ex('Latzug einarmig am Seilzug', 'ruecken-breite', ['ruecken'], 'pull', H, 'compound', [8, 15], { load: 'seilzug', perSide: true, needs: { home: ['seilzug'] } }),
  'latzug-kabel-einarmig': ex('Latzug einarmig am Kabel', 'ruecken-breite', ['ruecken'], 'pull', G, 'compound', [8, 15], { load: 'kabel', perSide: true, needs: { gym: ['kabel'] } }),
  'latzug-breit': ex('Latzug breit', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['latzug'] } }),
  'latzug-eng': ex('Latzug eng', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['latzug'] } }),

  // Rücken: oben (Rudern)
  'ringrudern-eng': ex('Rudern an den Ringen, eng', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', ALL, 'compound', [8, 15], { needs: { home: ['ringe'], park: ['ringe'], gym: ['ringe'] } }),
  'ringrudern-breit': ex('Rudern an den Ringen, breit (Ellenbogen außen)', 'ruecken-oben', ['ruecken', 'hintere-schulter'], 'pull', ALL, 'compound', [8, 15], { needs: { home: ['ringe'], park: ['ringe'], gym: ['ringe'] } }),
  'australian-pullup': ex('Australian Pull-up an der tiefen Stange', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', P, 'compound', [8, 15], { needs: { park: ['stange'] } }),
  'rudern-seilzug': ex('Rudern einarmig am Seilzug', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', H, 'compound', [8, 15], { load: 'seilzug', perSide: true, needs: { home: ['seilzug'] } }),
  'kabelrudern-eng': ex('Kabelrudern eng, sitzend', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', G, 'compound', [8, 12], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'rudern-brust-kh': ex('Brustgestütztes Rudern mit Kurzhanteln', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', G, 'compound', [8, 12], { load: 'kurzhantel', needs: { gym: ['kurzhanteln', 'bank'] } }),
  'rudern-brust-breit': ex('Brustgestütztes Rudern breit', 'ruecken-oben', ['ruecken', 'hintere-schulter'], 'pull', G, 'compound', [8, 12], { hint: 'Ellenbogen außen', load: 'maschine', needs: { gym: ['rudern'] } }),
  'kh-rudern-einarmig': ex('Kurzhantel-Rudern einarmig', 'ruecken-oben', ['ruecken', 'bizeps'], 'pull', G, 'compound', [8, 12], { load: 'kurzhantel', perSide: true, needs: { gym: ['kurzhanteln', 'bank'] } }),
  'lh-rudern': ex('Langhantel-Rudern', 'ruecken-oben', ['ruecken', 'bizeps', 'hintere-schulter'], 'pull', G, 'compound', [6, 10], { load: 'langhantel', needs: { gym: ['langhantel'] } }),

  // Schultern
  seitheben: ex('Seitheben', 'schulter-seite', ['schultern'], 'push', H, 'isolation', [10, 25], { load: 'einhand', needs: { home: ['gewichte'] } }),
  'y-heben': ex('Y-Heben an den Ringen', 'schulter-seite', ['schultern'], 'push', HP, 'isolation', [10, 25], { needs: { home: ['ringe'], park: ['ringe'] } }),
  'seitheben-kabel': ex('Seitheben einarmig am Kabel', 'schulter-seite', ['schultern'], 'push', G, 'isolation', [12, 20], { load: 'kabel', perSide: true, needs: { gym: ['kabel'] } }),
  'seitheben-kh': ex('Seitheben mit Kurzhanteln', 'schulter-seite', ['schultern'], 'push', G, 'isolation', [12, 20], { load: 'kurzhantel', needs: { gym: ['kurzhanteln'] } }),
  'seitheben-maschine': ex('Seitheben an der Maschine', 'schulter-seite', ['schultern'], 'push', G, 'isolation', [12, 20], { load: 'maschine', needs: { gym: ['seitheben-maschine'] } }),
  'seitheben-seilzug': ex('Seitheben am Seilzug', 'schulter-seite', ['schultern'], 'push', H, 'isolation', [10, 25], { load: 'seilzug', perSide: true, hidden: true }),
  'facepull-seilzug': ex('Face Pull am Seilzug', 'schulter-hinten', ['hintere-schulter'], 'pull', H, 'isolation', [12, 20], { load: 'seilzug', needs: { home: ['seilzug'] } }),
  'facepull-ringe': ex('Face Pull an den Ringen', 'schulter-hinten', ['hintere-schulter'], 'pull', HP, 'isolation', [12, 20], { needs: { home: ['ringe'], park: ['ringe'] } }),
  'reverse-fly-haus': ex('Reverse Fly vorgebeugt (Hantel/Flasche)', 'schulter-hinten', ['hintere-schulter'], 'pull', H, 'isolation', [12, 20], { load: 'einhand', needs: { home: ['gewichte'] } }),
  't-heben': ex('T-Heben an den Ringen', 'schulter-hinten', ['hintere-schulter'], 'pull', HP, 'isolation', [12, 20], { needs: { home: ['ringe'], park: ['ringe'] } }),
  'facepull-kabel': ex('Face Pull am Kabel', 'schulter-hinten', ['hintere-schulter'], 'pull', G, 'isolation', [12, 20], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'reverse-fly-maschine': ex('Reverse-Fly-Maschine', 'schulter-hinten', ['hintere-schulter'], 'pull', G, 'isolation', [12, 20], { load: 'maschine', needs: { gym: ['reverse-fly'] } }),
  'reverse-fly-kh': ex('Reverse Fly mit Kurzhanteln', 'schulter-hinten', ['hintere-schulter'], 'pull', G, 'isolation', [12, 20], { load: 'kurzhantel', needs: { gym: ['kurzhanteln'] } }),
  'reverse-fly-kabel': ex('Reverse Fly am Kabel', 'schulter-hinten', ['hintere-schulter'], 'pull', G, 'isolation', [12, 20], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'kh-schulterdruecken': ex('Kurzhantel-Schulterdrücken', 'schulter-druck', ['schultern', 'trizeps'], 'push', G, 'compound', [8, 12], { load: 'kurzhantel', needs: { gym: ['kurzhanteln'] } }),

  // Arme: Bizeps
  'curl-seilzug': ex('Bizeps-Curl am Seilzug, liegend', 'bizeps', ['bizeps'], 'pull', H, 'isolation', [8, 15], { load: 'seilzug', needs: { home: ['seilzug'] } }),
  'ring-curl': ex('Bizeps-Curl an den Ringen', 'bizeps', ['bizeps'], 'pull', [...HP, ...PI], 'isolation', [8, 15], { needs: { home: ['ringe'], park: ['ringe'], pilates: ['ringe'] } }),
  'curl-hantel': ex('Bizeps-Curl mit Hantel oder Flasche', 'bizeps', ['bizeps'], 'pull', H, 'isolation', [8, 15], { load: 'einhand', needs: { home: ['gewichte'] } }),
  'hammer-curl': ex('Hammer-Curls mit Hantel oder Flasche', 'bizeps', ['bizeps', 'unterarme'], 'pull', H, 'isolation', [8, 15], { load: 'einhand', needs: { home: ['gewichte'] } }),
  'chinup-eng': ex('Chin-up eng', 'bizeps', ['bizeps', 'ruecken'], 'pull', P, 'compound', [5, 10], { load: 'rucksack', needs: { park: ['stange'] } }),
  'curl-kabel-hinten': ex('Bizeps-Curl am Kabel hinter dem Körper', 'bizeps', ['bizeps'], 'pull', G, 'isolation', [10, 15], { hint: 'lange Dehnung', load: 'kabel', perSide: true, needs: { gym: ['kabel'] } }),
  'curl-schraegbank': ex('Schrägbank-Curls mit Kurzhanteln', 'bizeps', ['bizeps'], 'pull', G, 'isolation', [8, 12], { load: 'kurzhantel', needs: { gym: ['kurzhanteln', 'bank'] } }),
  'sz-curl': ex('SZ-Curls', 'bizeps', ['bizeps'], 'pull', G, 'isolation', [8, 12], { load: 'sz', needs: { gym: ['sz'] } }),
  'bizeps-maschine': ex('Bizeps-Maschine', 'bizeps', ['bizeps'], 'pull', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['bizeps-maschine'] } }),

  // Arme: Trizeps
  'trizeps-sitzend': ex('Trizeps über Kopf im Sitzen', 'trizeps', ['trizeps'], 'push', H, 'isolation', [8, 15], { hint: 'Hantel oder Flaschen in einer Tüte', load: 'einhand', needs: { home: ['gewichte'] } }),
  'trizeps-seilzug': ex('Trizeps über Kopf am Seilzug', 'trizeps', ['trizeps'], 'push', H, 'isolation', [8, 15], { load: 'seilzug', needs: { home: ['seilzug'] } }),
  'trizeps-ringe': ex('Trizeps-Extension an den Ringen', 'trizeps', ['trizeps'], 'push', HP, 'isolation', [8, 15], { needs: { home: ['ringe'], park: ['ringe'] } }),
  'trizeps-stange': ex('Trizeps-Extension an der Stange', 'trizeps', ['trizeps'], 'push', P, 'isolation', [8, 15], { needs: { park: ['stange'] } }),
  'diamant-ls': ex('Diamant-Liegestütz', 'trizeps', ['trizeps', 'brust'], 'push', HP, 'compound', [8, 15], { load: 'rucksack' }),
  'bank-dips': ex('Bank-Dips', 'trizeps', ['trizeps', 'brust'], 'push', HP, 'compound', [8, 15], { needs: { home: ['stuhl'], park: ['bank'] } }),
  'trizeps-kabel': ex('Trizeps über Kopf am Kabel', 'trizeps', ['trizeps'], 'push', G, 'isolation', [10, 15], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'trizeps-kh': ex('Trizeps über Kopf mit Kurzhantel', 'trizeps', ['trizeps'], 'push', G, 'isolation', [10, 15], { load: 'kurzhantel', needs: { gym: ['kurzhanteln'] } }),
  'sz-stirn': ex('SZ-Stirndrücken', 'trizeps', ['trizeps'], 'push', G, 'isolation', [8, 12], { load: 'sz', needs: { gym: ['sz', 'bank'] } }),
  'trizeps-druecken-kabel': ex('Trizeps-Drücken am Kabel', 'trizeps', ['trizeps'], 'push', G, 'isolation', [10, 15], { load: 'kabel', needs: { gym: ['kabel'] } }),
  'trizeps-maschine': ex('Trizeps-Maschine', 'trizeps', ['trizeps'], 'push', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['trizeps-maschine'] } }),

  // Beine: Quadrizeps
  bulgarian: ex('Bulgarischer Split Squat', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', HP, 'compound', [8, 12], { load: 'rucksack', perSide: true, needs: { home: ['stuhl'], park: ['bank'] } }),
  sissy: ex('Sissy Squat', 'quadrizeps', ['quadrizeps'], 'beine', ALL, 'isolation', [8, 15]),
  'step-up': ex('Step-up', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', HP, 'compound', [8, 12], { load: 'rucksack', perSide: true, needs: { home: ['stuhl'], park: ['bank'] } }),
  ausfallschritt: ex('Ausfallschritte', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', HP, 'compound', [8, 12], { load: 'rucksack', perSide: true }),
  'kniebeuge-lh': ex('Kniebeuge mit Langhantel', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [6, 10], { load: 'langhantel', needs: { gym: ['langhantel'] } }),
  'smith-kniebeuge': ex('Kniebeuge an der Smith-Maschine', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [6, 10], { load: 'maschine', needs: { gym: ['smith'] } }),
  hackenschmidt: ex('Hackenschmidt-Kniebeuge', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['hackenschmidt'] } }),
  beinpresse: ex('Beinpresse', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['beinpresse'] } }),
  'bulgarian-kh': ex('Bulgarischer Split Squat mit Kurzhanteln', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'kurzhantel', perSide: true, needs: { gym: ['kurzhanteln', 'bank'] } }),
  'ausfallschritt-kh': ex('Ausfallschritte mit Kurzhanteln', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'kurzhantel', perSide: true, needs: { gym: ['kurzhanteln'] } }),
  'beinpresse-einbeinig': ex('Einbeinige Beinpresse', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'maschine', perSide: true, needs: { gym: ['beinpresse'] } }),
  beinstrecker: ex('Beinstrecker', 'quadrizeps', ['quadrizeps'], 'beine', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['beinstrecker'] } }),

  // Beine: Beinbizeps und Gesäß
  'rdl-hand': ex('Rumänisches Kreuzheben einbeinig', 'beinbizeps', ['hamstrings', 'gesaess'], 'beine', H, 'compound', [8, 12], { load: 'beidhand', perSide: true, needs: { home: ['gewichte'] } }),
  'rdl-rucksack': ex('Rumänisches Kreuzheben einbeinig', 'beinbizeps', ['hamstrings', 'gesaess'], 'beine', P, 'compound', [8, 12], { load: 'rucksack', perSide: true }),
  'gleit-beincurl': ex('Gleit-Beincurl auf Handtuch', 'beinbizeps', ['hamstrings'], 'beine', H, 'isolation', [8, 15]),
  'beinbeuger-sitzend': ex('Beinbeuger sitzend', 'beinbizeps', ['hamstrings'], 'beine', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['beinbeuger'] } }),
  'beinbeuger-liegend': ex('Beinbeuger liegend', 'beinbizeps', ['hamstrings'], 'beine', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['beinbeuger'] } }),
  'rdl-lh': ex('Rumänisches Kreuzheben mit Langhantel', 'beinbizeps', ['hamstrings', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'langhantel', needs: { gym: ['langhantel'] } }),
  'rdl-kh-einbeinig': ex('Rumänisches Kreuzheben einbeinig mit Kurzhantel', 'beinbizeps', ['hamstrings', 'gesaess'], 'beine', G, 'compound', [8, 12], { load: 'kurzhantel', perSide: true, needs: { gym: ['kurzhanteln'] } }),
  bruecke: ex('Brücke einbeinig, Fersen erhöht', 'gesaess', ['gesaess', 'hamstrings'], 'beine', ALL, 'isolation', [8, 15], { perSide: true, needs: { home: ['stuhl'], park: ['bank'], gym: ['bank'] } }),
  'hipthrust-lh': ex('Hip Thrust mit Langhantel', 'gesaess', ['gesaess', 'hamstrings'], 'beine', G, 'compound', [8, 12], { load: 'langhantel', needs: { gym: ['langhantel', 'bank'] } }),
  'hipthrust-maschine': ex('Hip-Thrust-Maschine', 'gesaess', ['gesaess', 'hamstrings'], 'beine', G, 'compound', [8, 12], { load: 'maschine', needs: { gym: ['hip-thrust'] } }),

  // Beine: Waden und Adduktoren
  wadenheben: ex('Wadenheben einbeinig', 'waden', ['waden'], 'beine', HP, 'isolation', [8, 20], { load: 'rucksack', perSide: true }),
  'wadenheben-stehend': ex('Wadenheben stehend', 'waden', ['waden'], 'beine', G, 'isolation', [10, 20], { load: 'maschine', needs: { gym: ['waden'] } }),
  'wadenheben-sitzend': ex('Wadenheben sitzend', 'waden', ['waden'], 'beine', G, 'isolation', [10, 20], { load: 'maschine', needs: { gym: ['waden'] } }),
  'wadenheben-beinpresse': ex('Wadenheben an der Beinpresse', 'waden', ['waden'], 'beine', G, 'isolation', [10, 20], { load: 'maschine', needs: { gym: ['beinpresse'] } }),
  copenhagen: ex('Copenhagen Plank', 'adduktoren', ['adduktoren', 'rumpf'], 'beine', ALL, 'isolation', [20, 40], { mode: 'time', perSide: true, needs: { home: ['stuhl'], park: ['bank'], gym: ['bank'] } }),
  'adduktoren-maschine': ex('Adduktoren-Maschine', 'adduktoren', ['adduktoren'], 'beine', G, 'isolation', [10, 15], { load: 'maschine', needs: { gym: ['adduktoren'] } }),

  // Rumpf
  kompression: ex('Kompression / V-Sit-Vorstufen', 'rumpf-vorn', ['rumpf', 'hueftbeuger'], 'rumpf', ALL, 'skill', [8, 15], { skill: true, day: 'beine' }),
  hollow: ex('Hollow Hold', 'rumpf-vorn', ['rumpf'], 'rumpf', ALL, 'isolation', [30, 45], { mode: 'time' }),
  'knieheben-haengend': ex('Hängendes Knieheben', 'rumpf-vorn', ['rumpf', 'hueftbeuger'], 'rumpf', HP, 'isolation', [8, 15], { needs: { home: ['klimmzug'], park: ['stange'] } }),
  'beinheben-haengend': ex('Beinheben hängend', 'rumpf-vorn', ['rumpf', 'hueftbeuger'], 'rumpf', HP, 'isolation', [6, 12], { needs: { home: ['klimmzug'], park: ['stange'] } }),
  'beinheben-station': ex('Beinheben an der Station', 'rumpf-vorn', ['rumpf', 'hueftbeuger'], 'rumpf', G, 'isolation', [8, 15], { needs: { gym: ['station'] } }),
  'kabel-crunch': ex('Kabel-Crunch', 'rumpf-vorn', ['rumpf'], 'rumpf', G, 'isolation', [8, 15], { load: 'kabel', needs: { gym: ['kabel'] } }),
  seitstuetz: ex('Seitstütz', 'rumpf-seite', ['rumpf'], 'rumpf', ALL, 'isolation', [30, 45], { mode: 'time', perSide: true }),
  'kabel-seitbeugen': ex('Kabel-Seitbeugen', 'rumpf-seite', ['rumpf'], 'rumpf', G, 'isolation', [10, 15], { load: 'kabel', perSide: true, needs: { gym: ['kabel'] } }),
  pallof: ex('Pallof Press', 'rumpf-seite', ['rumpf'], 'rumpf', G, 'isolation', [10, 15], { load: 'kabel', perSide: true, needs: { gym: ['kabel'] } }),

  // Pilates mit Band: gesteigert wird über die Bandstärke (load 'band').
  'pilates-seitheben-band': ex('Seitheben mit Band', 'schulter-seite', ['schultern'], 'push', PI, 'isolation', [12, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-latzug-band': ex('Latzug mit Band, kniend', 'ruecken-breite', ['ruecken', 'bizeps'], 'pull', PI, 'compound', [10, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-rudern-band': ex('Rudern mit Band', 'ruecken-oben', ['ruecken', 'bizeps', 'hintere-schulter'], 'pull', PI, 'compound', [10, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-pull-apart': ex('Band Pull-Apart', 'schulter-hinten', ['hintere-schulter', 'ruecken'], 'pull', PI, 'isolation', [12, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-curl-band': ex('Curls mit Band', 'bizeps', ['bizeps'], 'pull', PI, 'isolation', [10, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-trizeps-band': ex('Trizeps-Strecken mit Band über Kopf', 'trizeps', ['trizeps'], 'push', PI, 'isolation', [10, 20], { load: 'band', needs: { pilates: ['band'] } }),
  'pilates-leg-press-band': ex('Standing Leg Press mit Band', 'quadrizeps', ['quadrizeps', 'gesaess'], 'beine', PI, 'compound', [10, 20], { perSide: true, load: 'band', needs: { pilates: ['band'] } }),
  'pilates-leg-kick-band': ex('Single Leg Kick mit Band', 'beinbizeps', ['hamstrings'], 'beine', PI, 'isolation', [10, 20], { perSide: true, load: 'band', needs: { pilates: ['band'] } }),
  'pilates-clam-band': ex('Clam mit Band', 'gesaess', ['gesaess', 'rumpf'], 'beine', PI, 'isolation', [12, 20], { perSide: true, load: 'band', needs: { pilates: ['band'] } }),

  // Pilates auf der Matte
  'pilates-pushup-ring': ex('Pilates-Push-up mit Ring zwischen den Händen', 'brust', ['brust', 'trizeps', 'rumpf', 'schultern'], 'push', PI, 'compound', [6, 12], { needs: { pilates: ['ring'] } }),
  'pilates-leg-pull-pushup': ex('Leg Pull Front mit Liegestütz', 'brust', ['brust', 'trizeps', 'rumpf'], 'push', PI, 'compound', [6, 12]),
  'pilates-side-bend-arm': ex('Side Bend mit Armbogen', 'schulter-seite', ['rumpf', 'schultern', 'adduktoren'], 'rumpf', PI, 'isolation', [6, 12], { perSide: true }),
  'pilates-swimming': ex('Swimming mit langen Armen', 'ruecken-breite', ['ruecken', 'gesaess', 'hintere-schulter'], 'pull', PI, 'isolation', [20, 45], { mode: 'time' }),
  'pilates-breaststroke': ex('Breaststroke in Bauchlage', 'ruecken-oben', ['ruecken', 'hintere-schulter'], 'pull', PI, 'isolation', [8, 15]),
  'pilates-swan': ex('Swan', 'ruecken-oben', ['ruecken', 'hintere-schulter'], 'pull', PI, 'isolation', [6, 12]),
  'pilates-swan-t': ex('Swan Prep mit T-Armen', 'schulter-hinten', ['ruecken', 'hintere-schulter'], 'pull', PI, 'isolation', [8, 15]),
  'pilates-double-leg-stretch': ex('Double Leg Stretch', 'rumpf-vorn', ['rumpf'], 'rumpf', PI, 'isolation', [8, 15]),
  'pilates-single-leg-stretch': ex('Single Leg Stretch', 'rumpf-vorn', ['rumpf'], 'rumpf', PI, 'isolation', [8, 15], { perSide: true }),
  'pilates-scissors': ex('Scissors', 'rumpf-vorn', ['rumpf'], 'rumpf', PI, 'isolation', [8, 15], { perSide: true }),
  'pilates-single-leg-circles': ex('Single Leg Circles', 'rumpf-vorn', ['rumpf', 'adduktoren'], 'rumpf', PI, 'isolation', [8, 15], { perSide: true }),
  'pilates-criss-cross': ex('Criss Cross', 'rumpf-seite', ['rumpf'], 'rumpf', PI, 'isolation', [8, 15], { perSide: true }),
  'pilates-saw': ex('Saw', 'rumpf-seite', ['rumpf'], 'rumpf', PI, 'isolation', [6, 12], { perSide: true }),
  'pilates-spine-twist': ex('Spine Twist', 'rumpf-seite', ['rumpf'], 'rumpf', PI, 'isolation', [6, 12], { perSide: true }),
  'pilates-leg-kick': ex('Single Leg Kick', 'beinbizeps', ['hamstrings'], 'beine', PI, 'isolation', [12, 20], { perSide: true }),
  'pilates-side-kick': ex('Side Kick Series', 'gesaess', ['gesaess', 'rumpf'], 'beine', PI, 'isolation', [12, 20], { perSide: true }),
  'pilates-kneeling-side-kick': ex('Kneeling Side Kick', 'gesaess', ['gesaess', 'rumpf'], 'beine', PI, 'isolation', [10, 20], { perSide: true }),
  'pilates-inner-thigh': ex('Inner Thigh Lift', 'adduktoren', ['adduktoren'], 'beine', PI, 'isolation', [12, 20], { perSide: true }),
  'pilates-ring-squeeze': ex('Ring-Squeeze', 'adduktoren', ['adduktoren'], 'beine', PI, 'isolation', [12, 20], { needs: { pilates: ['ring'] } }),
  'pilates-ball-squeeze': ex('Ball-Squeeze', 'adduktoren', ['adduktoren'], 'beine', PI, 'isolation', [12, 20], { needs: { pilates: ['ball'] } }),
};

// Gym-Rekorde zählen für den Ast mit ähnlicher Bewegung (Abschnitt 9.4).
export const GYM_RECORD_BRANCH = {
  'bankdruecken-lh': 'einarmls',
  'dips-station': 'dips',
  'klimmzug-schulterbreit': 'einarmklimmzug',
  'kh-schulterdruecken': 'hspu',
  'kabel-crunch': 'dragonflag',
  'kniebeuge-lh': 'pistol',
  'rdl-lh': 'nordic',
};

export const LADDER_PREFIX = 'ladder:';
export const isLadderOption = (id) => typeof id === 'string' && id.startsWith(LADDER_PREFIX);
export const ladderOf = (id) => (isLadderOption(id) ? id.slice(LADDER_PREFIX.length) : null);

/** Katalog-Eintrag einer Option ('ladder:x', Übungs-ID oder eigene Übung). */
export function optionInfo(id, custom = {}) {
  const lid = ladderOf(id);
  if (lid) return LADDERS[lid] ? { ...LADDERS[lid], ladder: lid } : null;
  return EXERCISES[id] ?? custom?.[id] ?? null;
}

export function optionName(id, custom = {}) {
  return optionInfo(id, custom)?.name ?? id;
}

/** Benötigte Geräte einer Option an einem Ort. */
export function optionNeeds(id, place, custom = {}) {
  const info = optionInfo(id, custom);
  if (!info) return [];
  const n = info.needs;
  if (Array.isArray(n)) return place === 'gym' ? n : [];
  return n?.[place] ?? [];
}

export function stageIndex(ladderId, stageId) {
  const L = LADDERS[ladderId];
  if (!L) return -1;
  return L.stages.findIndex((s) => s.id === stageId);
}

/** Stufen-ID → Stufe (1-basiert). Unbekannt → 1. */
export function levelOf(ladderId, stageId) {
  const i = stageIndex(ladderId, stageId);
  return i >= 0 ? i + 1 : 1;
}

/** Stufe (1-basiert) → Stufen-ID. */
export function stageIdOf(ladderId, level) {
  const L = LADDERS[ladderId];
  if (!L) return null;
  const i = Math.min(Math.max(1, Math.round(level) || 1), L.stages.length) - 1;
  return L.stages[i].id;
}

/** Alle Optionen einer Untergruppe an einem Ort (Katalog + eigene), ohne versteckte. */
export function subOptions(sub, place, custom = {}) {
  const out = [];
  for (const [id, L] of Object.entries(LADDERS)) {
    if (!L.hidden && L.sub === sub && L.places.includes(place) && !L.skill) out.push(LADDER_PREFIX + id);
  }
  for (const [id, e] of Object.entries(EXERCISES)) {
    if (!e.hidden && e.sub === sub && e.places.includes(place) && !e.skill) out.push(id);
  }
  for (const [id, e] of Object.entries(custom ?? {})) {
    if (e?.sub === sub && (e.places ?? []).includes(place)) out.push(id);
  }
  return out;
}

/** Leitern und Übungen, die als Hauptskill wählbar sind (Abschnitt 4, T5). */
export function skillCandidates(day = null) {
  const out = [];
  for (const [id, L] of Object.entries(LADDERS)) if (!L.hidden && L.day && (!day || L.day === day)) out.push(id);
  for (const [id, e] of Object.entries(EXERCISES)) if (e.skill && e.day && (!day || e.day === day)) out.push(id);
  return out;
}

/** Option-ID einer Hauptskill-Kennung (Leiter oder Einzelübung). */
export const skillOption = (skillId) => (LADDERS[skillId] ? LADDER_PREFIX + skillId : skillId);
export const skillName = (skillId) => LADDERS[skillId]?.name ?? EXERCISES[skillId]?.name ?? skillId;
export const skillDay = (skillId) => LADDERS[skillId]?.day ?? EXERCISES[skillId]?.day ?? null;
