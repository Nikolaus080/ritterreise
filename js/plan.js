// Trainingsplan als reine Daten (Projektplan Abschnitt 3–5 und 12).
// Keine persönlichen Werte: Startstufen kommen aus dem Einstufungstest.

export const REST_DEFAULTS = { skill: 150, compound: 120, isolation: 90, superset: 90 };

export const KIND_LABEL = { skill: 'Skill', compound: 'Grundübung', isolation: 'Isolation' };

export const LOCATIONS = { home: 'Zuhause', park: 'Park', gym: 'Gym' };
export const LOCATION_IN = { home: 'zuhause', park: 'im Park', gym: 'im Gym' };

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
  einhand: 'Hantel/Flasche',
  beidhand: 'Hanteln/Flaschen',
  langhantel: 'Langhantel',
  sz: 'SZ-Stange',
  kurzhantel: 'Kurzhanteln',
  kabel: 'Kabelzug',
  maschine: 'Maschine',
  guertel: 'Dip-Gürtel',
};

// ---- Gym (PROJEKTPLAN Abschnitt 3) ----
// Geräte zum Abhaken bei „Gym einrichten“. Übungen, deren Geräte fehlen, werden nicht angeboten.
export const GYM_EQUIPMENT = {
  langhantel: 'Langhantel mit Ablage',
  sz: 'SZ-Stange',
  kurzhanteln: 'Kurzhanteln',
  bank: 'Flach- und Schrägbank',
  kabel: 'Kabelzug',
  station: 'Klimmzug- und Dip-Station',
  guertel: 'Dip-Gürtel',
  ringe: 'Ringe',
  beinpresse: 'Beinpresse',
  hackenschmidt: 'Hackenschmidt-Maschine',
  beinbeuger: 'Beinbeuger-Maschine',
  beinstrecker: 'Beinstrecker',
  brustpresse: 'Brustpresse',
  latzug: 'Latzug-Maschine',
  rudern: 'Rudermaschine (brustgestützt)',
  'reverse-fly': 'Reverse-Fly-Maschine',
  'seitheben-maschine': 'Seitheben-Maschine',
  'dip-maschine': 'Dip-Maschine',
  adduktoren: 'Adduktoren-Maschine',
  'hip-thrust': 'Hip-Thrust-Maschine',
  waden: 'Wadenmaschine',
};

// Gewichtsschritte im Gym (in den Einstellungen änderbar).
export const DEFAULT_GYM_STEPS = { langhantel: 2.5, kurzhantel: 2, kabel: 5, maschine: 5 };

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
  'ringrudern-eng': { name: 'Rudern an den Ringen, eng', area: 'pull', muscles: ['ruecken', 'bizeps'], needs: ['ringe'] },
  'latzug-einarmig': { name: 'Latzug einarmig', load: 'seilzug', perSide: true, area: 'pull', muscles: ['ruecken'] },
  'klimmzug-schulterbreit': { name: 'Klimmzug schulterbreit', load: 'rucksack', area: 'pull', muscles: ['ruecken', 'bizeps'], needs: ['station'] },
  'trizeps-seilzug': { name: 'Trizeps über Kopf am Seilzug', load: 'seilzug', area: 'push', muscles: ['trizeps'] },
  'trizeps-stange': { name: 'Trizeps-Extension an der Stange', area: 'push', muscles: ['trizeps'] },
  'seitheben': { name: 'Seitheben', load: 'einhand', area: 'push', muscles: ['schultern'] },
  'y-heben': { name: 'Y-Heben an den Ringen', area: 'push', muscles: ['schultern'] },
  'sissy': { name: 'Sissy Squat', area: 'beine', muscles: ['quadrizeps'] },
  'wadenheben': { name: 'Wadenheben einbeinig', load: 'rucksack', perSide: true, area: 'beine', muscles: ['waden'] },
  'copenhagen': { name: 'Copenhagen Plank', mode: 'time', perSide: true, area: 'beine', muscles: ['adduktoren', 'rumpf'], needs: ['bank'] },
  'klimmzug-breit': { name: 'Klimmzug breit', load: 'rucksack', area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'pseudo-planche': { name: 'Pseudo-Planche-Liegestütz', area: 'push', muscles: ['brust', 'schultern'] },
  'ringrudern-breit': { name: 'Rudern an den Ringen, breit (Ellenbogen außen)', area: 'pull', muscles: ['ruecken', 'hintere-schulter'], needs: ['ringe'] },
  'facepull-seilzug': { name: 'Face Pull am Seilzug', load: 'seilzug', area: 'pull', muscles: ['hintere-schulter'] },
  'facepull-ringe': { name: 'Face Pull an den Ringen', area: 'pull', muscles: ['hintere-schulter'] },
  'curl-seilzug': { name: 'Bizeps-Curl am Seilzug, liegend', load: 'seilzug', area: 'pull', muscles: ['bizeps'] },
  'ring-curl': { name: 'Bizeps-Curl an den Ringen', area: 'pull', muscles: ['bizeps'] },
  'kompression': { name: 'Kompression / V-Sit-Vorstufen', area: 'rumpf', muscles: ['rumpf', 'hueftbeuger'] },
  'bulgarian': { name: 'Bulgarischer Split Squat', load: 'rucksack', perSide: true, area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'rdl-hand': { name: 'Rumänisches Kreuzheben einbeinig', load: 'beidhand', perSide: true, area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'rdl-rucksack': { name: 'Rumänisches Kreuzheben einbeinig', load: 'rucksack', perSide: true, area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'bruecke': { name: 'Brücke einbeinig, Fersen erhöht', perSide: true, area: 'beine', muscles: ['gesaess', 'hamstrings'], needs: ['bank'] },
  'seitstuetz': { name: 'Seitstütz', mode: 'time', perSide: true, area: 'rumpf', muscles: ['rumpf'] },
  'hollow': { name: 'Hollow Hold', mode: 'time', area: 'rumpf', muscles: ['rumpf'] },
  // Alternativen zuhause und im Park (Übung tauschen)
  'ring-ls': { name: 'Ring-Liegestütz', load: 'rucksack', area: 'push', muscles: ['brust', 'trizeps'] },
  'rudern-seilzug': { name: 'Rudern einarmig am Seilzug', load: 'seilzug', perSide: true, area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'australian-pullup': { name: 'Australian Pull-up an der tiefen Stange', area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'trizeps-ringe': { name: 'Trizeps-Extension an den Ringen', area: 'push', muscles: ['trizeps'] },
  'seitheben-seilzug': { name: 'Seitheben am Seilzug', load: 'seilzug', perSide: true, area: 'push', muscles: ['schultern'] },
  'beinheben-haengend': { name: 'Beinheben hängend', range: [6, 12], area: 'rumpf', muscles: ['rumpf', 'hueftbeuger'] },
  'curl-hantel': { name: 'Bizeps-Curl mit Hantel oder Flasche', load: 'einhand', area: 'pull', muscles: ['bizeps'] },
  'ausfallschritt': { name: 'Ausfallschritte', load: 'rucksack', perSide: true, area: 'beine', muscles: ['quadrizeps', 'gesaess'] },

  // Gym (PROJEKTPLAN Abschnitt 3, Tabelle)
  'schraegbank-kh': { name: 'Schrägbankdrücken mit Kurzhanteln', hint: 'tiefe Dehnung der Brust', load: 'kurzhantel', needs: ['kurzhanteln', 'bank'], area: 'push', muscles: ['brust', 'schultern', 'trizeps'] },
  'bankdruecken-lh': { name: 'Bankdrücken mit Langhantel', load: 'langhantel', needs: ['langhantel', 'bank'], area: 'push', muscles: ['brust', 'trizeps'] },
  'brustpresse': { name: 'Brustpresse an der Maschine', load: 'maschine', needs: ['brustpresse'], area: 'push', muscles: ['brust', 'trizeps'] },
  'kabelrudern-eng': { name: 'Kabelrudern eng, sitzend', load: 'kabel', needs: ['kabel'], area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'rudern-brust-kh': { name: 'Brustgestütztes Rudern mit Kurzhanteln', load: 'kurzhantel', needs: ['kurzhanteln', 'bank'], area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'dips-station': { name: 'Dips an der Station', hint: 'ggf. mit Dip-Gürtel', load: 'rucksack', needs: ['station'], area: 'push', muscles: ['brust', 'trizeps'] },
  'dip-maschine': { name: 'Dip-Maschine', load: 'maschine', needs: ['dip-maschine'], area: 'push', muscles: ['brust', 'trizeps'] },
  'latzug-kabel-einarmig': { name: 'Latzug einarmig am Kabel', load: 'kabel', perSide: true, needs: ['kabel'], area: 'pull', muscles: ['ruecken'] },
  'latzug-breit': { name: 'Latzug breit', load: 'maschine', needs: ['latzug'], area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'trizeps-kabel': { name: 'Trizeps über Kopf am Kabel', load: 'kabel', needs: ['kabel'], area: 'push', muscles: ['trizeps'] },
  'trizeps-kh': { name: 'Trizeps über Kopf mit Kurzhantel', load: 'kurzhantel', needs: ['kurzhanteln'], area: 'push', muscles: ['trizeps'] },
  'sz-stirn': { name: 'SZ-Stirndrücken', load: 'sz', needs: ['sz', 'bank'], area: 'push', muscles: ['trizeps'] },
  'seitheben-kabel': { name: 'Seitheben einarmig am Kabel', load: 'kabel', perSide: true, needs: ['kabel'], area: 'push', muscles: ['schultern'] },
  'seitheben-kh': { name: 'Seitheben mit Kurzhanteln', load: 'kurzhantel', needs: ['kurzhanteln'], area: 'push', muscles: ['schultern'] },
  'seitheben-maschine': { name: 'Seitheben an der Maschine', load: 'maschine', needs: ['seitheben-maschine'], area: 'push', muscles: ['schultern'] },
  'kniebeuge-lh': { name: 'Kniebeuge mit Langhantel', load: 'langhantel', needs: ['langhantel'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'hackenschmidt': { name: 'Hackenschmidt-Kniebeuge', load: 'maschine', needs: ['hackenschmidt'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'beinpresse': { name: 'Beinpresse', range: [8, 12], load: 'maschine', needs: ['beinpresse'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'beinbeuger-sitzend': { name: 'Beinbeuger sitzend', range: [8, 12], load: 'maschine', needs: ['beinbeuger'], area: 'beine', muscles: ['hamstrings'] },
  'beinbeuger-liegend': { name: 'Beinbeuger liegend', range: [8, 12], load: 'maschine', needs: ['beinbeuger'], area: 'beine', muscles: ['hamstrings'] },
  'beinstrecker': { name: 'Beinstrecker', load: 'maschine', needs: ['beinstrecker'], area: 'beine', muscles: ['quadrizeps'] },
  'wadenheben-stehend': { name: 'Wadenheben stehend', load: 'maschine', needs: ['waden'], area: 'beine', muscles: ['waden'] },
  'wadenheben-beinpresse': { name: 'Wadenheben an der Beinpresse', load: 'maschine', needs: ['beinpresse'], area: 'beine', muscles: ['waden'] },
  'wadenheben-sitzend': { name: 'Wadenheben sitzend', load: 'maschine', needs: ['waden'], area: 'beine', muscles: ['waden'] },
  'adduktoren-maschine': { name: 'Adduktoren-Maschine', range: [10, 15], load: 'maschine', needs: ['adduktoren'], area: 'beine', muscles: ['adduktoren'] },
  'kabel-crunch': { name: 'Kabel-Crunch', range: [8, 15], load: 'kabel', needs: ['kabel'], area: 'rumpf', muscles: ['rumpf'] },
  'latzug-eng': { name: 'Latzug eng', range: [8, 12], load: 'maschine', needs: ['latzug'], area: 'pull', muscles: ['ruecken', 'bizeps'] },
  'rudern-brust-breit': { name: 'Brustgestütztes Rudern breit', hint: 'Ellenbogen außen', load: 'maschine', needs: ['rudern'], area: 'pull', muscles: ['ruecken', 'hintere-schulter'] },
  'reverse-fly-maschine': { name: 'Reverse-Fly-Maschine', load: 'maschine', needs: ['reverse-fly'], area: 'pull', muscles: ['hintere-schulter'] },
  'facepull-kabel': { name: 'Face Pull am Kabel', load: 'kabel', needs: ['kabel'], area: 'pull', muscles: ['hintere-schulter'] },
  'reverse-fly-kh': { name: 'Reverse Fly mit Kurzhanteln', load: 'kurzhantel', needs: ['kurzhanteln'], area: 'pull', muscles: ['hintere-schulter'] },
  'curl-kabel-hinten': { name: 'Bizeps-Curl am Kabel hinter dem Körper', hint: 'lange Dehnung', load: 'kabel', perSide: true, needs: ['kabel'], area: 'pull', muscles: ['bizeps'] },
  'curl-schraegbank': { name: 'Schrägbank-Curls mit Kurzhanteln', load: 'kurzhantel', needs: ['kurzhanteln', 'bank'], area: 'pull', muscles: ['bizeps'] },
  'sz-curl': { name: 'SZ-Curls', load: 'sz', needs: ['sz'], area: 'pull', muscles: ['bizeps'] },
  'bulgarian-kh': { name: 'Bulgarischer Split Squat mit Kurzhanteln', load: 'kurzhantel', perSide: true, needs: ['kurzhanteln', 'bank'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'ausfallschritt-kh': { name: 'Ausfallschritte mit Kurzhanteln', load: 'kurzhantel', perSide: true, needs: ['kurzhanteln'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'beinpresse-einbeinig': { name: 'Einbeinige Beinpresse', load: 'maschine', perSide: true, needs: ['beinpresse'], area: 'beine', muscles: ['quadrizeps', 'gesaess'] },
  'rdl-lh': { name: 'Rumänisches Kreuzheben mit Langhantel', load: 'langhantel', needs: ['langhantel'], area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'rdl-kh-einbeinig': { name: 'Rumänisches Kreuzheben einbeinig mit Kurzhantel', load: 'kurzhantel', perSide: true, needs: ['kurzhanteln'], area: 'beine', muscles: ['hamstrings', 'gesaess'] },
  'hipthrust-lh': { name: 'Hip Thrust mit Langhantel', load: 'langhantel', needs: ['langhantel', 'bank'], area: 'beine', muscles: ['gesaess', 'hamstrings'] },
  'hipthrust-maschine': { name: 'Hip-Thrust-Maschine', load: 'maschine', needs: ['hip-thrust'], area: 'beine', muscles: ['gesaess', 'hamstrings'] },
  'kabel-seitbeugen': { name: 'Kabel-Seitbeugen', range: [10, 15], load: 'kabel', perSide: true, needs: ['kabel'], area: 'rumpf', muscles: ['rumpf'] },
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

// Übung tauschen (PROJEKTPLAN Abschnitt 3 und 4): role = Aufgabe des Platzes,
// alt = gleichwertige Alternativen zuhause/im Park (die Standardübung kommt aus ladder/ex),
// gym = Gym-Liste, die erste ist der Vorschlag. 'ladder:x' = Stufenleiter. Skill-Plätze sind nicht tauschbar.
const SLOT_OPTIONS = {
  'A-skill': { role: 'Skill HSPU', gym: ['ladder:hspu'], gymHint: 'Wand, Box' },
  'A-A1': { role: 'Drücken', alt: { home: ['ring-ls'], park: ['ring-ls'] }, gym: ['schraegbank-kh', 'bankdruecken-lh', 'brustpresse', 'ladder:liegestuetz'] },
  'A-A2': { role: 'Rudern eng', alt: { home: ['rudern-seilzug'], park: ['australian-pullup'] }, gym: ['kabelrudern-eng', 'rudern-brust-kh', 'ringrudern-eng'] },
  'A-B1': { role: 'Dips', gym: ['dips-station', 'ladder:dips', 'dip-maschine'] },
  'A-B2': { role: 'Latzug', alt: { home: ['klimmzug-breit'] }, gym: ['latzug-kabel-einarmig', 'latzug-breit', 'klimmzug-schulterbreit'] },
  'A-C1': { role: 'Trizeps', alt: { home: ['trizeps-ringe'], park: ['trizeps-ringe'] }, gym: ['trizeps-kabel', 'trizeps-kh', 'sz-stirn'] },
  'A-C2': { role: 'Seitheben', alt: { home: ['seitheben-seilzug'] }, gym: ['seitheben-kabel', 'seitheben-kh', 'seitheben-maschine'] },
  'B-skill': { role: 'Skill L-Sit', gym: ['ladder:lsit'], gymHint: 'Dip-Station' },
  'B-1': { role: 'Knie', alt: { home: ['bulgarian'], park: ['bulgarian'] }, gym: ['kniebeuge-lh', 'hackenschmidt', 'beinpresse', 'ladder:pistol'] },
  'B-2': { role: 'Beinbeuger', gym: ['beinbeuger-sitzend', 'beinbeuger-liegend', 'ladder:nordic'] },
  'B-3': { role: 'Quadrizeps', gym: ['beinstrecker', 'sissy'] },
  'B-A1': { role: 'Waden', gym: ['wadenheben-stehend', 'wadenheben-beinpresse'] },
  'B-A2': { role: 'Adduktoren', gym: ['copenhagen', 'adduktoren-maschine'] },
  'B-4': { role: 'Rumpf', alt: { home: ['beinheben-haengend'], park: ['beinheben-haengend'] }, gym: ['ladder:dragonflag', 'kabel-crunch'] },
  'C-skill1': { role: 'Skill Muscle-up', gym: ['ladder:muscleup'], gymHint: 'Stange' },
  'C-skill2': { role: 'Skill Planche', gym: ['ladder:planche'], gymHint: 'Barren / Boden' },
  'C-A1': { role: 'Klimmzug', alt: { home: ['latzug-einarmig'] }, gym: ['klimmzug-schulterbreit', 'latzug-eng'] },
  'C-A2': { role: 'Drücken', alt: { home: ['ring-ls'], park: ['ring-ls'] }, gym: ['pseudo-planche', 'schraegbank-kh'] },
  'C-B1': { role: 'Rudern breit', alt: { home: ['rudern-seilzug'], park: ['australian-pullup'] }, gym: ['rudern-brust-breit', 'reverse-fly-maschine', 'ringrudern-breit'] },
  'C-B2': { role: 'Face Pull', alt: { home: ['facepull-ringe'] }, gym: ['facepull-kabel', 'reverse-fly-kh'] },
  'C-C': { role: 'Bizeps', alt: { home: ['ring-curl', 'curl-hantel'] }, gym: ['curl-kabel-hinten', 'curl-schraegbank', 'sz-curl'] },
  'D-skill': { role: 'Skill Kompression', gym: ['kompression'], gymHint: 'Barren / Boden' },
  'D-1': { role: 'Einbeinig', alt: { home: ['ausfallschritt'], park: ['ausfallschritt'] }, gym: ['bulgarian-kh', 'ausfallschritt-kh', 'beinpresse-einbeinig'] },
  'D-2': { role: 'Hüfte', gym: ['rdl-lh', 'rdl-kh-einbeinig'] },
  'D-3': { role: 'Gesäß', gym: ['hipthrust-lh', 'hipthrust-maschine', 'bruecke'] },
  'D-A1': { role: 'Waden', gym: ['wadenheben-sitzend', 'wadenheben-stehend'] },
  'D-A2': { role: 'Seitlicher Rumpf', gym: ['seitstuetz', 'kabel-seitbeugen'] },
  'D-4': { role: 'Rumpf', alt: { home: ['beinheben-haengend'], park: ['beinheben-haengend'] }, gym: ['hollow', 'kabel-crunch'] },
};
for (const u of UNITS) for (const sl of u.slots) Object.assign(sl, SLOT_OPTIONS[sl.id]);

export const LADDER_PREFIX = 'ladder:';

/** Standardübung eines Platzes an einem Ort (Kennung wie in den Listen). */
export function defaultOption(slot, location) {
  if (location === 'gym') return slot.gym[0];
  return slot.ladder ? LADDER_PREFIX + slot.ladder : slot.ex[location];
}

/** Alle Übungen eines Platzes an einem Ort, die erste ist der Vorschlag (ohne Geräte-Filter). */
export function allOptions(slot, location) {
  if (location === 'gym') return [...slot.gym];
  return [defaultOption(slot, location), ...(slot.alt?.[location] ?? [])];
}

/** Benötigte Gym-Geräte einer Übung. */
export function optionNeeds(id) {
  if (id.startsWith(LADDER_PREFIX)) return [];
  return EXERCISES[id]?.needs ?? [];
}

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
