// Split-Vorlagen, Tag-Typen und Rollen (PROJEKTPLAN Abschnitt 4, entwuerfe/split-vorlagen.md).
//
// Ein Platz nennt eine Rolle (z. B. „Drücken“), keine Übung. Welche Übung dort läuft, kommt aus der
// Auswahl je Ort (plan.selection[ort][rolle] = 1–2 Optionen). Bei 2 Optionen entscheidet pick:
//   Zahl  = immer diese Option (z. B. Ober-/Unterkörper: A1 Drücken → 1, C·A2 Drücken → 2)
//   'rot' = wechselt nach Termin: Termin 1 → Option 1, Termin 2 → Option 2; bei 1 Termin pro
//           Rotation Woche für Woche abwechselnd (Datenmodell A6).
// Skill-Plätze: skillOf = Tag-Typ der Hauptskills, skillPick = welcher davon (0 oder 1);
//   skill = feste Leiter/Übung; fallback = wenn kein passender Hauptskill gewählt ist.
// alt (je Rolle) = weitere Übungen, die nachrücken, wenn beim Vorschlag ein Gerät fehlt (nur Pilates).
// pilates (je Platz) = Rolle, die der Platz am Ort Pilates bekommt, weil Skills und feste Leitern dort fehlen.
// prio: 1 = Skill bzw. Hauptübung, 2 = zweiter Skill, 3 = Isolation, 4 = zweite Isolation (zuerst weg).

export const ROLES = {
  druecken: { name: 'Drücken', sub: 'brust',
    opts: { home: ['liegestuetz-defizit', 'ladder:pseudoplanche'], park: ['liegestuetz-defizit-barren', 'ladder:pseudoplanche'], gym: ['schraegbank-kh', 'bankdruecken-lh'], pilates: ['ladder:pilates-pushup'] },
    alt: { pilates: ['pilates-pushup-ring', 'pilates-leg-pull-pushup'] } },
  dips: { name: 'Dips', sub: 'brust', opts: { home: ['ladder:dips'], park: ['ladder:dips'], gym: ['dips-station'], pilates: ['ladder:pilates-trizeps-pushup'] },
    alt: { pilates: ['ladder:pilates-leg-pull-back'] } },
  seitheben: { name: 'Seitheben', sub: 'schulter-seite', opts: { home: ['seitheben'], park: ['y-heben'], gym: ['seitheben-kabel'], pilates: ['pilates-seitheben-band'] },
    alt: { pilates: ['pilates-side-bend-arm'] } },
  trizeps: { name: 'Trizeps', sub: 'trizeps',
    opts: { home: ['trizeps-sitzend', 'trizeps-ringe'], park: ['trizeps-stange', 'bank-dips'], gym: ['trizeps-kabel', 'trizeps-kh'], pilates: ['ladder:pilates-leg-pull-back'] },
    alt: { pilates: ['pilates-trizeps-band'] } },
  'rumpf-seite': { name: 'Rumpf seitlich', sub: 'rumpf-seite', opts: { home: ['seitstuetz'], park: ['seitstuetz'], gym: ['seitstuetz'], pilates: ['ladder:pilates-side-bend'] },
    alt: { pilates: ['pilates-criss-cross', 'pilates-saw'] } },
  breite: { name: 'Breite (Latissimus)', sub: 'ruecken-breite',
    opts: { home: ['klimmzug-breit', 'latzug-einarmig'], park: ['klimmzug-schulterbreit', 'chinup'], gym: ['latzug-kabel-einarmig', 'klimmzug-schulterbreit'], pilates: ['pilates-latzug-band'] },
    alt: { pilates: ['pilates-swimming'] } },
  'rumpf-vorn': { name: 'Rumpf vorn', sub: 'rumpf-vorn',
    opts: { home: ['ladder:dragonflag', 'knieheben-haengend'], park: ['ladder:dragonflag', 'beinheben-haengend'], gym: ['ladder:dragonflag', 'kabel-crunch'], pilates: ['ladder:pilates-roll-up', 'ladder:pilates-teaser'] },
    alt: { pilates: ['pilates-double-leg-stretch', 'pilates-scissors'] } },
  rudern: { name: 'Rudern', sub: 'ruecken-oben',
    opts: { home: ['ringrudern-eng', 'ringrudern-breit'], park: ['ringrudern-eng', 'australian-pullup'], gym: ['kabelrudern-eng', 'rudern-brust-breit'], pilates: ['pilates-rudern-band'] },
    alt: { pilates: ['pilates-breaststroke'] } },
  'rumpf-halten': { name: 'Rumpf Halten', sub: 'rumpf-vorn', opts: { home: ['hollow'], park: ['hollow'], gym: ['hollow'], pilates: ['ladder:pilates-hundred'] },
    alt: { pilates: ['ladder:pilates-leg-pull-front'] } },
  bizeps: { name: 'Bizeps', sub: 'bizeps',
    opts: { home: ['curl-seilzug', 'ring-curl'], park: ['ring-curl', 'chinup-eng'], gym: ['curl-kabel-hinten', 'curl-schraegbank'], pilates: ['pilates-curl-band'] },
    alt: { pilates: ['ring-curl'] } },
  'hintere-schulter': { name: 'Hintere Schulter', sub: 'schulter-hinten',
    opts: { home: ['facepull-seilzug', 'reverse-fly-haus'], park: ['facepull-ringe', 't-heben'], gym: ['facepull-kabel', 'reverse-fly-maschine'], pilates: ['pilates-pull-apart'] },
    alt: { pilates: ['pilates-swan-t'] } },
  'quad-einbeinig': { name: 'Quadrizeps einbeinig', sub: 'quadrizeps', opts: { home: ['bulgarian'], park: ['bulgarian'], gym: ['bulgarian-kh'], pilates: ['ladder:pilates-ausfallschritt'] },
    alt: { pilates: ['pilates-leg-press-band'] } },
  beinbizeps: { name: 'Beinbizeps', sub: 'beinbizeps', opts: { home: ['ladder:nordic'], park: ['ladder:nordic'], gym: ['beinbeuger-sitzend'], pilates: ['ladder:pilates-bridge-einbeinig'] },
    alt: { pilates: ['pilates-leg-kick-band', 'pilates-leg-kick'] } },
  'quad-iso': { name: 'Quadrizeps Isolation', sub: 'quadrizeps', opts: { home: ['sissy'], park: ['sissy'], gym: ['beinstrecker'], pilates: ['ladder:pilates-thigh-stretch'] },
    alt: { pilates: ['pilates-kneeling-side-kick'] } },
  waden: { name: 'Waden', sub: 'waden', opts: { home: ['wadenheben'], park: ['wadenheben'], gym: ['wadenheben-stehend', 'wadenheben-sitzend'], pilates: ['ladder:pilates-releve'] } },
  adduktoren: { name: 'Adduktoren', sub: 'adduktoren', opts: { home: ['copenhagen'], park: ['copenhagen'], gym: ['copenhagen'], pilates: ['pilates-inner-thigh'] },
    alt: { pilates: ['pilates-ring-squeeze', 'pilates-ball-squeeze'] } },
  huefte: { name: 'Gesäß / Hüfte', sub: 'gesaess',
    opts: { home: ['bruecke', 'rdl-hand'], park: ['bruecke', 'rdl-rucksack'], gym: ['hipthrust-lh', 'rdl-lh'], pilates: ['ladder:pilates-bridge', 'pilates-side-kick'] },
    alt: { pilates: ['pilates-clam-band'] } },
};
export const ROLE_ORDER = Object.keys(ROLES);

const sk = (key, label, skillOf, skillPick, sets, prio, more = {}) => ({ key, label, skillOf, skillPick, sets, prio, ...more });
const sl = (key, label, role, pick, sets, prio, group = null, more = {}) => ({ key, label, role, pick, sets, prio, group, ...more });

export const DAY_TYPES = {
  // ---- Push/Pull/Beine (Vorlage 1, vom Nutzer geprüft 10.12.) ----
  push: {
    name: 'Push', short: 'Push', warmup: 'push', family: 'push',
    slots: [
      sk('S1', 'Skill 1', 'push', 0, [3, 5], 1),
      sk('S2', 'Skill 2', 'push', 1, [3, 4], 2),
      sl('A1', 'A1', 'druecken', 'rot', [3, 3], 1, 'A'),
      sl('A2', 'A2', 'seitheben', 0, [4, 4], 3, 'A'),
      sl('B1', 'B1', 'dips', 0, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'rumpf-seite', 0, [2, 2], 3, 'B'),
      sl('C1', 'C1', 'trizeps', 'rot', [3, 3], 4),
    ],
  },
  pull: {
    name: 'Pull', short: 'Pull', warmup: 'pull', family: 'pull',
    slots: [
      sk('S1', 'Skill 1', 'pull', 0, [3, 4], 1),
      sk('S2', 'Skill 2', 'pull', 1, [3, 5], 2),
      sl('A1', 'A1', 'breite', 'rot', [3, 4], 1, 'A'),
      sl('A2', 'A2', 'rumpf-vorn', 'rot', [3, 3], 3, 'A'),
      sl('B1', 'B1', 'rudern', 'rot', [3, 4], 1, 'B'),
      sl('B2', 'B2', 'rumpf-halten', 0, [2, 2], 3, 'B'),
      sl('C1', 'C1', 'bizeps', 'rot', [3, 3], 4, 'C'),
      sl('C2', 'C2', 'hintere-schulter', 'rot', [3, 3], 4, 'C'),
    ],
  },
  beine: {
    name: 'Beine', short: 'Beine', warmup: 'beine', family: 'beine',
    slots: [
      sk('S1', 'Skill 1', 'beine', 0, [3, 3], 1),
      sk('S2', 'Skill 2', 'beine', 1, [3, 3], 2),
      sl('1', '1', 'quad-einbeinig', 0, [3, 3], 1),
      sl('2', '2', 'beinbizeps', 0, [3, 3], 1),
      sl('3', '3', 'quad-iso', 0, [3, 3], 3),
      sl('A1', 'A1', 'waden', 'rot', [3, 3], 3, 'A'),
      sl('A2', 'A2', 'adduktoren', 0, [2, 2], 3, 'A'),
      sl('4', '4', 'huefte', 'rot', [3, 3], 4),
    ],
  },
  beine2: {
    name: 'Beine 2', short: 'Beine 2', warmup: 'beine', family: 'beine',
    slots: [
      sk('S1', 'Skill 1', null, 0, [3, 3], 1, { skill: 'nordic', pilates: 'beinbizeps' }),
      sk('S2', 'Skill 2', 'beine', 1, [3, 3], 2),
      sl('1', '1', null, 0, [3, 3], 1, null, { opt: 'ladder:pistol', kind: 'compound', pilates: 'quad-einbeinig' }),
      sl('2', '2', 'huefte', 1, [3, 3], 1),
      sl('3', '3', 'quad-iso', 0, [3, 3], 3),
      sl('A1', 'A1', 'waden', 'rot', [3, 3], 3, 'A'),
      sl('A2', 'A2', 'adduktoren', 0, [2, 2], 3, 'A'),
      sl('4', '4', 'huefte', 0, [3, 3], 4),
    ],
  },

  // ---- Ober-/Unterkörper A–D (Platz-IDs wie Version 1: A-A1, B-skill …) ----
  A: {
    name: 'Oberkörper Push + HSPU', short: 'A', warmup: 'push', family: 'push',
    slots: [
      sk('skill', 'Skill', 'push', 0, [3, 4], 1),
      sl('A1', 'A1', 'druecken', 0, [3, 3], 1, 'A'),
      sl('A2', 'A2', 'rudern', 0, [3, 3], 1, 'A'),
      sl('B1', 'B1', 'dips', 0, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'breite', 1, [3, 3], 3, 'B'),
      sl('C1', 'C1', 'trizeps', 0, [3, 3], 4, 'C'),
      sl('C2', 'C2', 'seitheben', 0, [3, 3], 4, 'C'),
    ],
  },
  B: {
    name: 'Unterkörper Knie + L-Sit', short: 'B', warmup: 'beine', family: 'beine',
    slots: [
      sk('skill', 'Skill', 'pull', 1, [3, 5], 1),
      sk('1', '1', 'beine', 0, [3, 3], 1, { pilates: 'quad-einbeinig' }),
      sl('2', '2', 'beinbizeps', 0, [3, 3], 1),
      sl('3', '3', 'quad-iso', 0, [3, 3], 3),
      sl('A1', 'A1', 'waden', 0, [3, 3], 4, 'A'),
      sl('A2', 'A2', 'adduktoren', 0, [2, 2], 4, 'A'),
      sl('4', '4', 'rumpf-vorn', 0, [3, 3], 3),
    ],
  },
  C: {
    name: 'Oberkörper Pull + Muscle-up + Planche', short: 'C', warmup: 'pull', family: 'pull',
    slots: [
      sk('skill1', 'Skill 1', 'pull', 0, [3, 4], 1),
      sk('skill2', 'Skill 2', 'push', 1, [3, 4], 2),
      sl('A1', 'A1', 'breite', 0, [3, 3], 1, 'A'),
      sl('A2', 'A2', 'druecken', 1, [3, 3], 1, 'A'),
      sl('B1', 'B1', 'rudern', 1, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'hintere-schulter', 0, [3, 3], 3, 'B'),
      sl('C', 'C', 'bizeps', 0, [3, 3], 4),
    ],
  },
  D: {
    name: 'Unterkörper Hüfte + Kompression', short: 'D', warmup: 'beine', family: 'beine',
    slots: [
      sk('skill', 'Skill', 'beine', 1, [3, 3], 1),
      sl('1', '1', 'quad-einbeinig', 0, [3, 3], 1),
      sl('2', '2', 'huefte', 1, [3, 3], 1),
      sl('3', '3', 'huefte', 0, [3, 3], 3),
      sl('A1', 'A1', 'waden', 0, [2, 2], 4, 'A'),
      sl('A2', 'A2', 'rumpf-seite', 0, [2, 2], 4, 'A'),
      sl('4', '4', 'rumpf-halten', 0, [2, 2], 3),
    ],
  },
  S: {
    name: 'Skill-Tag', short: 'Skill', warmup: 'ganz', family: 'skill',
    slots: [
      sk('S1', 'Skill 1', 'push', 2, [4, 5], 1, { fallback: 'handstand', pilates: 'rumpf-vorn' }),
      sk('S2', 'Skill 2', 'pull', 2, [4, 5], 1, { fallback: 'frontlever', pilates: 'huefte' }),
      sl('R', 'Rumpf', 'rumpf-halten', 0, [2, 3], 3),
    ],
  },

  // ---- Ganzkörper G1 → G2 → G3 ----
  G1: {
    name: 'Ganzkörper 1', short: 'GK 1', warmup: 'ganz', family: 'ganz',
    slots: [
      sk('S1', 'Skill 1', 'push', 0, [3, 4], 1),
      sk('S2', 'Skill 2', 'pull', 1, [3, 4], 2),
      sl('A1', 'A1', 'druecken', 0, [3, 4], 1, 'A'),
      sl('A2', 'A2', 'breite', 0, [3, 4], 1, 'A'),
      sl('B1', 'B1', 'quad-einbeinig', 0, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'beinbizeps', 0, [3, 3], 1, 'B'),
      sl('C1', 'C1', 'seitheben', 0, [3, 3], 3, 'C'),
      sl('C2', 'C2', 'trizeps', 0, [2, 3], 4, 'C'),
    ],
  },
  G2: {
    name: 'Ganzkörper 2', short: 'GK 2', warmup: 'ganz', family: 'ganz',
    slots: [
      sk('S1', 'Skill 1', 'push', 1, [3, 4], 1),
      sk('S2', 'Skill 2', 'pull', 0, [3, 4], 2),
      sl('A1', 'A1', 'druecken', 1, [3, 4], 1, 'A'),
      sl('A2', 'A2', 'rudern', 0, [3, 4], 1, 'A'),
      sl('B1', 'B1', 'quad-einbeinig', 0, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'huefte', 1, [3, 3], 1, 'B'),
      sl('C1', 'C1', 'hintere-schulter', 0, [3, 3], 3, 'C'),
      sl('C2', 'C2', 'bizeps', 0, [2, 3], 4, 'C'),
    ],
  },
  G3: {
    name: 'Ganzkörper 3', short: 'GK 3', warmup: 'ganz', family: 'ganz',
    slots: [
      sk('S1', 'Skill 1', 'push', 0, [3, 4], 1),
      sk('S2', 'Skill 2', 'beine', 0, [3, 4], 2),
      sl('A1', 'A1', 'dips', 0, [3, 4], 1, 'A'),
      sl('A2', 'A2', 'rudern', 1, [3, 4], 1, 'A'),
      sl('B1', 'B1', 'quad-iso', 0, [3, 3], 1, 'B'),
      sl('B2', 'B2', 'huefte', 0, [3, 3], 1, 'B'),
      sl('C1', 'C1', 'seitheben', 0, [3, 3], 3, 'C'),
      sl('C2', 'C2', 'rumpf-vorn', 0, [2, 3], 4, 'C'),
    ],
  },
};

// days = mögliche Krafttage, types = Rotation der Tag-Typen, runs = Läufe im Vorschlag.
export const SPLITS = {
  gk: { name: 'Ganzkörper', days: [2, 3], types: ['G1', 'G2', 'G3'], runs: 1 },
  ou4: { name: 'Ober-/Unterkörper (A–D)', days: [4], types: ['A', 'B', 'C', 'D'], runs: 1 },
  ppl5: { name: 'Push/Pull/Beine/Push/Pull + Lauf', days: [5], types: ['push', 'pull', 'beine', 'push', 'pull'], runs: 1, default: true },
  ou5: { name: 'Ober-/Unterkörper + Skill-Tag', days: [5], types: ['A', 'B', 'S', 'C', 'D'], runs: 1 },
  ppl3: { name: 'Push/Pull/Beine (3 Tage)', days: [3], types: ['push', 'pull', 'beine'], runs: 1,
    note: 'Bei 3 Tagen kommt jeder Muskel nur 1 × pro Woche dran.' },
  ppl6: { name: 'Push/Pull/Beine × 2', days: [6], types: ['push', 'pull', 'beine', 'push', 'pull', 'beine2'], runs: 1 },
};
export const SPLIT_ORDER = ['ppl5', 'ou4', 'gk', 'ou5', 'ppl6', 'ppl3'];
export const DEFAULT_SPLIT = 'ppl5';

/** Split-Vorschlag nach Krafttagen (Abschnitt 4). */
export function splitForDays(days) {
  if (days <= 3) return days === 3 ? 'gk' : 'gk';
  if (days === 4) return 'ou4';
  if (days === 5) return 'ppl5';
  return 'ppl6';
}

export const DEFAULT_SKILLS = ['hspu', 'planche', 'muscleup', 'lsit', 'pistol', 'kompression'];
export const MINUTES = [30, 45, 60, 75];
export const FOCUS = { balanced: 'Ausgeglichen', muscle: 'Hypertrophie', skills: 'Skills' };
export const WEEKDAYS = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

// Aufwärm-Checklisten je Tag-Typ (Abschnitt 8), 3 Punkte. Pilates: Einstimmen vor und Ausklang (pilatesAus) nach der Einheit.
export const WARMUP = {
  push: ['1 Min. locker bewegen', 'Handgelenke im Vierfüßlerstand vor/zurück', 'Scapula-Liegestütz 10 ×'],
  pull: ['1 Min. locker bewegen', 'Schulterkreisen, passiv hängen 20 s', 'Scapula-Klimmzug 8 ×'],
  beine: ['1 Min. locker bewegen', 'Hüftkreisen, Knie zur Wand (Sprunggelenk)', 'Tiefe Hocke 30 s'],
  ganz: ['1 Min. locker bewegen', 'Handgelenke + Hüfte', 'Scapula-Liegestütz 10 ×'],
  pilates: ['Atmung: 5 tiefe Züge in die Rippen', 'Pelvic Curl 8 ×', 'Cat-Cow 8 ×'],
  pilatesAus: ['Spine Stretch Forward 5 ×', 'Mermaid 3 × je Seite'],
  lauf: ['5 Min. locker einlaufen'],
  laufIntervall: ['5 Min. locker einlaufen', '3 Steigerungsläufe'],
};
