// Spieldaten (Abschnitt 9): Klassen, Äste, Titel, Regionen, Monster, Truhen. Zahlen aus entwuerfe/spielzahlen.md.

// Titel 1 kommt mit der Prüfung zur Klasse, Titel 2–5 mit den Siegeln I–IV aller Leitern (js/game/skilltree.js).
export const CLASSES = {
  ritter: { name: 'Ritter', group: 'brust', role: 'Schlag', titles: ['Ritter', 'Edelritter', 'Burgherr', 'Bannerherr', 'Prinz'], branches: ['einarmls', 'dips', 'pseudoplanche'] },
  assassine: { name: 'Assassine', group: 'ruecken', role: 'Klinge', titles: ['Assassine', 'Schattenläufer', 'Nachtklinge', 'Meister der Klinge', 'Schattenfürst'], branches: ['muscleup', 'frontlever', 'einarmklimmzug'] },
  magier: { name: 'Magier', group: 'schultern', role: 'Zauber', titles: ['Magier', 'Zauberer', 'Runenwirker', 'Erzmagier', 'Hüter des Turms'], branches: ['handstand', 'hspu', 'planche'] },
  bogenschuetze: { name: 'Bogenschütze', group: 'arme', role: 'Pfeil', titles: ['Bogenschütze', 'Scharfschütze', 'Fährtenleser', 'Meisterschütze', 'Falkenauge'], branches: ['tigerbend', 'einarmcurl', 'haengen'] },
  paladin: { name: 'Paladin', group: 'beine', role: 'Schild', titles: ['Paladin', 'Ordensritter', 'Ordensmarschall', 'Hochpaladin', 'Großmeister des Ordens'], branches: ['pistol', 'nordic', 'shrimp'] },
  moench: { name: 'Mönch', group: 'rumpf', role: 'Faust', titles: ['Mönch', 'Kampfmönch', 'Meister der Faust', 'Meister des Gleichgewichts', 'Erleuchteter'], branches: ['lsit', 'dragonflag', 'humanflag', 'backlever'] },
};
export const CLASS_ORDER = ['ritter', 'assassine', 'magier', 'bogenschuetze', 'paladin', 'moench'];
/** Figur je Titel (Schlüssel in js/art.js). Der dritte Titel kam später dazu und heißt dort „2b“. */
const TITLE_FIGURES = ['1', '2', '2b', '3', '4'];
export const titleFigure = (cls, titleIdx) => `titel:${cls}:${(cls === 'assassine' ? ['1', '2', '3', '2b', '4'] : TITLE_FIGURES)[titleIdx - 1]}`;
export const CLASS_OF_GROUP = Object.fromEntries(Object.entries(CLASSES).map(([k, c]) => [c.group, k]));

// Sonderklassen über einen Brückenskill (S1): jede enthält die Klasse ihres Asts, die steht vorn.
// Gemeistert = letzte Stufe der Leiter, beim Waldläufer reicht die geschaffte Stufe `level` (Archer-Klimmzug).
export const SPECIAL = [
  { id: 'klingentaenzer', name: 'Klingentänzer', ladder: 'muscleup', bridge: 'Muscle-up', classes: ['assassine', 'ritter'] },
  { id: 'runenritter', name: 'Runenritter', ladder: 'planche', bridge: 'Planche', classes: ['magier', 'ritter'] },
  { id: 'schattenmagier', name: 'Schattenmagier', ladder: 'humanflag', bridge: 'Human Flag', classes: ['moench', 'magier'] },
  { id: 'templer', name: 'Templer', ladder: 'backlever', bridge: 'Back Lever', classes: ['moench', 'assassine'] },
  { id: 'waldlaeufer', name: 'Waldläufer', ladder: 'einarmklimmzug', level: 2, bridge: 'Archer-Klimmzug', classes: ['assassine', 'bogenschuetze'] },
];

// Pilates-Leiter bzw. Band-Übung → Ast mit verwandter Bewegung (9.4, entwuerfe/pilates.md Abschnitt 3).
// Nicht dabei, bleiben Calisthenics: Handstand frei, Planche, Back Lever, Muscle-up, Einarmig hängen.
export const PILATES_BRANCH = {
  'pilates-pushup': 'einarmls',
  'pilates-trizeps-pushup': 'dips',
  'pilates-leg-pull-front': 'pseudoplanche',
  'pilates-teaser': 'lsit',
  'pilates-side-bend': 'humanflag',
  'pilates-hundred': 'dragonflag',
  'pilates-roll-up': 'dragonflag',
  'pilates-pull-apart': 'hspu',
  'pilates-seitheben-band': 'hspu',
  'pilates-latzug-band': 'frontlever',
  'pilates-rudern-band': 'einarmklimmzug',
  'pilates-bridge-einbeinig': 'nordic',
  'pilates-ausfallschritt': 'pistol',
  'pilates-thigh-stretch': 'shrimp',
  'pilates-leg-pull-back': 'tigerbend',
  'pilates-curl-band': 'einarmcurl',
};
/** Bandstärken 1–4 (stehen bei Band-Übungen im Feld kg). */
export const BAND_LEVELS = 4;

export const STANDS = [
  { id: 'bauer', name: 'Bauer' },
  { id: 'freibauer', name: 'Freibauer' },
  { id: 'knappe', name: 'Knappe' },
  { id: 'waffentraeger', name: 'Waffenträger' },
];

export const PEASANT_TALENTS = [
  { id: 'fleiss', name: 'Fleiß', text: '+ 5 % Spieler-XP' },
  { id: 'zaehigkeit', name: 'Zähigkeit', text: '+ 10 % Lebenspunkte' },
  { id: 'feldscher', name: 'Feldscher', text: 'Training heilt 10 % mehr' },
  { id: 'glueckspilz', name: 'Glückspilz', text: 'Truhen öfter selten' },
];

// Regionen: Kämpfe, Krafteinheiten pro Kampf (× 0,8 schon eingerechnet), Monster, Verwundbarkeit.
export const REGIONS = [
  { id: 'dorf', name: 'Dorf', fights: 10, units: 1.6, normal: 'wolf_a', elite: 'wolf_b', boss: 'endboss_dorf', weak: 'beine', loot: 'wolfsfell' },
  { id: 'wald', name: 'Wald', fights: 8, units: 2, normal: 'ork_b', elite: 'ork_a', boss: 'endboss_wald', weak: 'ruecken', loot: 'orkzahn' },
  { id: 'gebirge', name: 'Gebirge', fights: 7, units: 2.4, normal: 'troll_a', elite: 'troll_b', boss: 'endboss_gebirge', weak: 'beine', loot: 'stein' },
  { id: 'suempfe', name: 'Sümpfe', fights: 6, units: 3.2, normal: 'moorschleim_b', elite: 'sumpfhexe_b', boss: 'endboss_suempfe', weak: 'rumpf', loot: 'moorglibber' },
  { id: 'drachenburg', name: 'Drachenburg', fights: 5, units: 3.6, normal: 'drachenburg_a', elite: 'drachenburg_b', boss: 'drache_a', weak: 'schultern', loot: 'kristall' },
  { id: 'wueste', name: 'Wüste', fights: 5, units: 4, normal: 'wueste_a', elite: 'wueste_b', boss: 'endboss_wueste', weak: 'brust', loot: 'skorpionstachel' },
  { id: 'eislande', name: 'Eislande', fights: 5, units: 4.4, normal: 'eis_a', elite: 'eis_b', boss: 'endboss_eis', weak: 'arme', loot: 'eiskristall' },
  { id: 'unterwelt', name: 'Unterwelt', fights: 5, units: 4.8, normal: 'unterwelt_a', elite: 'unterwelt_b', boss: 'endboss_unterwelt', weak: 'ruecken', loot: 'knochenstaub' },
];

export const MONSTER_NAMES = {
  wolf_a: 'Grauwolf', wolf_b: 'Schattenwolf', endboss_dorf: 'Wolfskönig',
  ork_b: 'Ork-Krieger', ork_a: 'Ork-Hauptmann', endboss_wald: 'Orkhäuptling',
  troll_a: 'Steintroll', troll_b: 'Kristalltroll', endboss_gebirge: 'Bergkönig',
  moorschleim_b: 'Irrlichtschleim', sumpfhexe_b: 'Moorhexe', endboss_suempfe: 'Moorkönigin',
  drachenburg_a: 'Lavageist', drachenburg_b: 'Jungdrache', drache_a: 'Roter Drache',
  wueste_a: 'Riesenskorpion', wueste_b: 'Mumienwächter', endboss_wueste: 'Pharao',
  eis_a: 'Frostgeist', eis_b: 'Yeti', endboss_eis: 'Frostriese',
  unterwelt_a: 'Skelettkrieger', unterwelt_b: 'Dämon', endboss_unterwelt: 'Dämonenfürst',
};

export const GROUP_LABEL = { brust: 'Brust', ruecken: 'Rücken', schultern: 'Schultern', arme: 'Arme', beine: 'Beine', rumpf: 'Rumpf' };

export const N = {
  grundXP: 50,
  lvA: 50, lvB: 25,
  klA: 100, klB: 50,
  xpKind: { skill: 15, compound: 11, isolation: 7 },
  stageBonus: 0.05,
  runXP: 25,
  bonusCap: 0.5,
  weakest: 0.2,
  wachStep: 0.05, wachMax: 0.25,
  unitDamage: 80, // erwarteter Schaden einer Einheit ohne Klassenboni (≈ Klassen-XP einer Einheit)
  regionHp: 0.12,
  attack: 20, attackRegion: 6, bossFactor: 2,
  heal: 0.15,
  eliteShare: 0.15, silver: 0.25,
  gold: { holz: 10, silber: 25, gold: 60, legendaer: 150 },
  tradeGold: 5, regionLoot: 0.25,
  treasury: { klein: 300, mittel: 1000, gross: 3000 },
};

export const RARITY = [
  { id: 'abgenutzt', name: 'abgenutzt', pct: 3 },
  { id: 'gewoehnlich', name: 'gewöhnlich', pct: 5 },
  { id: 'selten', name: 'selten', pct: 8 },
  { id: 'episch', name: 'episch', pct: 12 },
  { id: 'legendaer', name: 'legendär', pct: 15 },
];

export const CHESTS = {
  holz: { name: 'Holztruhe', icon: 'truhe_holz', rarity: [0, 1] },
  silber: { name: 'Silbertruhe', icon: 'truhe_silber', rarity: [1, 2] },
  gold: { name: 'Goldtruhe', icon: 'truhe_gold', rarity: [2, 3] },
  legendaer: { name: 'Legendäre Truhe', icon: 'truhe_legendaer', rarity: [3, 4] },
};

// Ausrüstung: 8 Plätze (9.7). Wirkung je Platz in Prozent der Seltenheit.
export const SLOTS = ['kopf', 'oberkoerper', 'hose', 'schuhe', 'waffe', 'nebenhand', 'umhang', 'amulett'];
export const GEAR = {
  kopf: { name: 'Kopf', effect: 'hp', text: (p) => `+ ${p / 2} % Lebenspunkte` },
  oberkoerper: { name: 'Oberkörper', effect: 'hp', text: (p) => `+ ${p / 2} % Lebenspunkte` },
  hose: { name: 'Hose', effect: 'hp', text: (p) => `+ ${p / 2} % Lebenspunkte` },
  schuhe: { name: 'Schuhe', effect: 'hp', text: (p) => `+ ${p / 2} % Lebenspunkte` },
  waffe: { name: 'Waffe', effect: 'dmg', text: (p) => `+ ${p} % Schaden` },
  nebenhand: { name: 'Nebenhand', effect: 'armor', text: (p) => `+ ${Math.round(p / 3 * 10) / 10} Rüstung` },
  umhang: { name: 'Umhang', effect: 'armor', text: (p) => `+ ${Math.round(p / 3 * 10) / 10} Rüstung` },
  amulett: { name: 'Amulett', effect: 'xp', text: (p) => `+ ${p} % XP` },
};
// Allgemeine Items (bis einschließlich Waffenträger nur diese aus Truhen).
export const GENERAL_NAMES = {
  kopf: 'Filzkappe', oberkoerper: 'Leinenhemd', hose: 'Wollhose', schuhe: 'Bundschuhe',
  waffe: 'Knüppel', nebenhand: 'Holzbrett', umhang: 'Wollumhang', amulett: 'Amulett',
};
// Set-Teile je Klasse (benannt nach dem aktuellen Titel). Set-Bonus mit allen 8 Teilen.
export const SET_PIECES = {
  kopf: 'Helm', oberkoerper: 'Harnisch', hose: 'Beinschienen', schuhe: 'Stiefel',
  waffe: 'Waffe', nebenhand: 'Schild', umhang: 'Umhang', amulett: 'Siegel',
};
export const SET_BONUS = { dmg: 0.1, xp: 0.1 };

// Händler, Schmied, Magierhütte (9.7). Preise in Gold.
export const SHOP = {
  heiltrank: 40, xptrank: 80, jokeramulett: 150, vergessen: 200,
};
export const SELL = { abgenutzt: 5, gewoehnlich: 10, selten: 25, episch: 60, legendaer: 150 };
/** Schmied: Teil der Seltenheit i → i + 1. Gemischte Materialien (gute Ausrüstung nur mit ausgeglichenem Training). */
export const smithCost = (i) => ({ eisenerz: 8 * (i + 1), leder: 8 * (i + 1), holz: 6 * (i + 1), kristall: 4 * (i + 1) });
/** Magierhütte: Trank des Vergessens aus Kräutern und Kristallen. */
export const BREW = { kraeuter: 12, kristall: 8 };

export const MATERIAL_OF_AREA = { push: 'eisenerz', pull: 'leder', beine: 'holz', rumpf: 'kristall' };
export const MATERIAL_NAMES = { eisenerz: 'Eisenerz', leder: 'Leder', holz: 'Holz', kristall: 'Kristall', kraeuter: 'Kräuter' };
export const CONSUMABLES = { heiltrank: 'Heiltrank', xptrank: 'XP-Trank', jokeramulett: 'Joker-Amulett', vergessen: 'Trank des Vergessens' };
