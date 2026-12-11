// Spieldaten (Abschnitt 9): Klassen, Äste, Titel, Regionen, Monster, Truhen. Zahlen aus entwuerfe/spielzahlen.md.

export const CLASSES = {
  ritter: { name: 'Ritter', group: 'brust', role: 'Schlag', titles: ['Ritter', 'Edelritter', 'Bannerherr', 'Prinz'], branches: ['einarmls', 'dips', 'pseudoplanche'] },
  assassine: { name: 'Assassine', group: 'ruecken', role: 'Klinge', titles: ['Schattenläufer', 'Assassine', 'Meister der Klinge', 'Schattenfürst'], branches: ['muscleup', 'frontlever', 'einarmklimmzug'] },
  magier: { name: 'Magier', group: 'schultern', role: 'Zauber', titles: ['Magier', 'Zauberer', 'Erzmagier', 'Hüter des Turms'], branches: ['handstand', 'hspu', 'planche'] },
  bogenschuetze: { name: 'Bogenschütze', group: 'arme', role: 'Pfeil', titles: ['Bogenschütze', 'Scharfschütze', 'Meisterschütze', 'Falkenauge'], branches: ['tigerbend', 'einarmcurl', 'haengen'] },
  paladin: { name: 'Paladin', group: 'beine', role: 'Schild', titles: ['Paladin', 'Ordensritter', 'Hochpaladin', 'Großmeister des Ordens'], branches: ['pistol', 'nordic', 'shrimp'] },
  moench: { name: 'Mönch', group: 'rumpf', role: 'Faust', titles: ['Mönch', 'Kampfmönch', 'Meister des Gleichgewichts', 'Erleuchteter'], branches: ['lsit', 'dragonflag', 'humanflag', 'backlever'] },
};
export const CLASS_ORDER = ['ritter', 'assassine', 'magier', 'bogenschuetze', 'paladin', 'moench'];
export const CLASS_OF_GROUP = Object.fromEntries(Object.entries(CLASSES).map(([k, c]) => [c.group, k]));

// Sonderklassen über einen Brückenskill (gemeistert = letzte Stufe).
export const SPECIAL = [
  { id: 'klingentaenzer', name: 'Klingentänzer', ladder: 'muscleup', classes: ['assassine', 'ritter'] },
  { id: 'templer', name: 'Templer', ladder: 'backlever', classes: ['ritter', 'moench'] },
  { id: 'runenritter', name: 'Runenritter', ladder: 'planche', classes: ['magier', 'ritter'] },
  { id: 'schattenmagier', name: 'Schattenmagier', ladder: 'humanflag', classes: ['assassine', 'magier'] },
];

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
  { id: 'drachenburg', name: 'Drachenburg', fights: 5, units: 3.6, normal: 'troll_b', elite: 'sumpfhexe_b', boss: 'drache_a', weak: 'schultern', loot: 'kristall' },
  { id: 'wueste', name: 'Wüste', fights: 5, units: 4, normal: 'wueste_a', elite: 'wueste_b', boss: 'endboss_wueste', weak: 'brust', loot: 'skorpionstachel' },
  { id: 'eislande', name: 'Eislande', fights: 5, units: 4.4, normal: 'eis_a', elite: 'eis_b', boss: 'endboss_eis', weak: 'arme', loot: 'eiskristall' },
  { id: 'unterwelt', name: 'Unterwelt', fights: 5, units: 4.8, normal: 'unterwelt_a', elite: 'unterwelt_b', boss: 'endboss_unterwelt', weak: 'ruecken', loot: 'knochenstaub' },
];

export const MONSTER_NAMES = {
  wolf_a: 'Grauwolf', wolf_b: 'Schattenwolf', endboss_dorf: 'Wolfskönig',
  ork_b: 'Ork-Krieger', ork_a: 'Ork-Hauptmann', endboss_wald: 'Orkhäuptling',
  troll_a: 'Steintroll', troll_b: 'Kristalltroll', endboss_gebirge: 'Bergkönig',
  moorschleim_b: 'Irrlichtschleim', sumpfhexe_b: 'Moorhexe', endboss_suempfe: 'Moorkönigin',
  drache_a: 'Roter Drache',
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
  unitDamage: 90, // erwarteter Schaden einer Einheit ohne Klassenboni (≈ Klassen-XP einer Einheit)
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

// Allgemeine Items bis einschließlich Waffenträger (9.7).
export const GEAR = {
  amulett: { name: 'Amulett', effect: 'xp' },
  umhang: { name: 'Umhang', effect: 'armor' },
};

export const MATERIAL_OF_AREA = { push: 'eisenerz', pull: 'leder', beine: 'holz', rumpf: 'kristall' };
export const MATERIAL_NAMES = { eisenerz: 'Eisenerz', leder: 'Leder', holz: 'Holz', kristall: 'Kristall', kraeuter: 'Kräuter' };
export const CONSUMABLES = { heiltrank: 'Heiltrank', xptrank: 'XP-Trank', jokeramulett: 'Joker-Amulett' };
