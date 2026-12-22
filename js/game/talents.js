// Talente je Ast (Abschnitt 9.4, Entwurf aus der Talentbaum-Probe Version 7).
// Je Ast 4 Talente hinter 4 Siegeln: 1 Rollenbonus (3 Ränge), 2 Spezialattacke (3 Ränge),
// 3 Verstärkung (3 Ränge), 4 Meistertalent (1 Rang). `{}` im Text = Wert des Rangs.
// `fx` ist der Schlüssel, den die Engine auswertet; `v` die Werte je Rang.

const PCT = ['+ 10 %', '+ 20 %', '+ 30 %'];
const P = [0.1, 0.2, 0.3];
const T = (name, text, show, fx, v) => ({ name, text, show, fx, v });
const SP = (name, text, show, fx, v, kind) => ({ name, text, show, fx, v, special: kind });
const M = (name, text, fx) => ({ name, text, fx, master: true });

export const TALENTS = {
  // ---------- Ritter ----------
  dips: [
    T('Schildarm', '{} Rüstung: blockt so viel von jedem Angriff.', ['+ 1', '+ 2', '+ 3'], 'armor', [1, 2, 3]),
    SP('Schildstoß', 'Treffer mit {} des Einheitsschadens, der nächste Angriff ist 30 % schwächer.', ['40 %', '60 %', '80 %'], 'schildstoss', [0.4, 0.6, 0.8], 'attack'),
    T('Eiserner Wall', 'Nach dem Schildstoß ist der nächste Angriff {} schwächer.', ['45 %', '60 %', '75 %'], 'wall', [0.45, 0.6, 0.75]),
    M('Unbeugsam', 'Endboss-Angriffe treffen dich 20 % schwächer.', 'unbeugsam'),
  ],
  einarmls: [
    T('Klingenhieb', 'Brust-Übungen machen {} Schaden.', PCT, 'dmg:ritter', P),
    SP('Einhandschlag', 'Hoher Einzelschaden: {} des Einheitsschadens.', ['80 %', '110 %', '140 %'], 'einhand', [0.8, 1.1, 1.4], 'attack'),
    T('Wuchtschlag', 'Einhandschlag macht gegen Endbosse {} Schaden.', ['+ 20 %', '+ 40 %', '+ 60 %'], 'wucht', [0.2, 0.4, 0.6]),
    M('Gnadenstoß', 'Einhandschlag besiegt ein Monster unter 20 % Lebenspunkten sofort (nie Endbosse).', 'gnade'),
  ],
  pseudoplanche: [
    T('Geschärfter Stahl', 'Rekorde machen {} Schaden.', ['× 1,3', '× 1,6', '× 2'], 'record', [1.3, 1.6, 2]),
    SP('Lanzenstoß', 'Durchbricht Rüstung: {} des Einheitsschadens, gegen Elite-Monster doppelt.', ['50 %', '70 %', '90 %'], 'lanze', [0.5, 0.7, 0.9], 'attack'),
    T('Sturmangriff', 'Die erste Einheit gegen ein neues Monster macht {} Schaden.', ['+ 15 %', '+ 30 %', '+ 45 %'], 'charge', [0.15, 0.3, 0.45]),
    M('Bannerträger', 'Alle Spezialattacken des Ritters machen 20 % mehr Schaden.', 'banner'),
  ],
  // ---------- Assassine ----------
  frontlever: [
    T('Leichtfuß', '{} Chance, einem Angriff ganz auszuweichen.', ['5 %', '10 %', '15 %'], 'dodge', [0.05, 0.1, 0.15]),
    SP('Schwebende Klinge', 'Du weichst {} aus.', ['dem nächsten Angriff', 'den nächsten 2 Angriffen', 'den nächsten 3 Angriffen'], 'klinge', [1, 2, 3], 'guard'),
    T('Schattenschritt', 'Nach dem Ausweichen macht die nächste Einheit {} Schaden.', PCT, 'step', P),
    M('Schattenklon', 'Beim Ausweichen schlägt ein Schattenklon zurück: 50 % des letzten Einheitsschadens. Nie an verpassten Tagen.', 'klon'),
  ],
  einarmklimmzug: [
    T('Scharfe Klinge', 'Rücken-Übungen machen {} Schaden.', PCT, 'dmg:assassine', P),
    SP('Todesstoß', 'Besiegt ein Monster unter {} Lebenspunkten sofort (nie Endbosse).', ['10 %', '12 %', '15 %'], 'tod', [0.1, 0.12, 0.15], 'attack'),
    T('Meuchelstoß', 'Kritische Treffer machen {} Schaden.', ['× 2,25', '× 2,5', '× 2,75'], 'critx', [2.25, 2.5, 2.75]),
    M('Tödliche Klinge', 'Todesstoß wirkt auch gegen Elite-Monster.', 'toedlich'),
  ],
  muscleup: [
    T('Kritischer Blick', '{} Chance auf einen kritischen Treffer (× 2) pro Übung.', ['5 %', '10 %', '15 %'], 'crit', [0.05, 0.1, 0.15]),
    SP('Sprung aus dem Schatten', 'Immer kritisch: {} des Einheitsschadens, verdoppelt.', ['50 %', '70 %', '90 %'], 'sprung', [0.5, 0.7, 0.9], 'attack'),
    T('Hinterhalt', 'Gegen ein neues Monster sind {} der ersten Einheit kritisch.', ['die erste Übung', 'die ersten 2 Übungen', 'die ersten 3 Übungen'], 'ambush', [1, 2, 3]),
    M('Doppelsprung', 'Sprung aus dem Schatten speichert 2 Ladungen.', 'doppelsprung'),
  ],
  // ---------- Magier ----------
  planche: [
    T('Funkenflug', 'Schulter-Übungen machen {} Schaden.', PCT, 'dmg:magier', P),
    SP('Schwebender Blitz', 'Trifft immer: {} des Einheitsschadens, ignoriert Rüstung.', ['50 %', '70 %', '90 %'], 'blitz', [0.5, 0.7, 0.9], 'attack'),
    T('Kettenblitz', 'Überschüssiger Schaden beim Besiegen geht zu {} auf das nächste Monster.', ['30 %', '60 %', '90 %'], 'chain', [0.3, 0.6, 0.9]),
    M('Gewitter', 'Schwebender Blitz trifft zweimal.', 'gewitter'),
  ],
  hspu: [
    T('Glut', 'Verwundbarkeiten wirken stärker: {} statt × 1,5.', ['× 1,6', '× 1,7', '× 1,8'], 'vuln', [1.6, 1.7, 1.8]),
    SP('Meteor', 'Großer Feuerschaden: {} des Einheitsschadens.', ['100 %', '130 %', '160 %'], 'meteor', [1, 1.3, 1.6], 'attack'),
    T('Brandmal', 'Nach dem Meteor brennt das Monster: {} Lebenspunkte an jedem geplanten Ruhetag.', ['− 2 %', '− 4 %', '− 6 %'], 'burn', [0.02, 0.04, 0.06]),
    M('Sternenfall', 'Meteor besiegt ein normales Monster unter 30 % Lebenspunkten sofort.', 'sternenfall'),
  ],
  handstand: [
    T('Frostrüstung', '{} Rüstung: blockt so viel von jedem Angriff.', ['+ 1', '+ 2', '+ 3'], 'armor', [1, 2, 3]),
    SP('Umkehrzauber', 'Blocken Rüstung und Deckung den nächsten Angriff ganz, fliegen {} seines Schadens auf das Monster zurück. Nie an verpassten Tagen.', ['50 %', '75 %', '100 %'], 'umkehr', [0.5, 0.75, 1], 'guard'),
    T('Spiegelschild', 'Der Umkehrzauber wirkt auch gegen Endbosse, mit {} Kraft.', ['50 %', '75 %', '100 %'], 'mirror', [0.5, 0.75, 1]),
    M('Manaquelle', 'Jeder Lauf lädt zusätzlich den Umkehrzauber.', 'manaquelle'),
  ],
  // ---------- Bogenschütze ----------
  tigerbend: [
    T('Zugkraft', 'Arm-Übungen machen {} Schaden.', PCT, 'dmg:bogenschuetze', P),
    SP('Durchschlagspfeil', 'Ignoriert Rüstung: {} des Einheitsschadens.', ['60 %', '80 %', '100 %'], 'durchschlag', [0.6, 0.8, 1], 'attack'),
    T('Panzerbrecher', 'Nach dem Durchschlagspfeil nimmt das Monster bis Kampfende {} Schaden.', ['+ 5 %', '+ 10 %', '+ 15 %'], 'pierce', [0.05, 0.1, 0.15]),
    M('Adlerschuss', 'Der Erstschlag ignoriert immer die Rüstung und trifft doppelt.', 'adler'),
  ],
  einarmcurl: [
    T('Gespannte Sehne', 'Der Erstschlag macht {} Schaden.', ['+ 20 %', '+ 40 %', '+ 60 %'], 'arrow', [0.2, 0.4, 0.6]),
    SP('Doppelpfeil', 'Trifft zweimal mit je {} des Einheitsschadens.', ['30 %', '40 %', '50 %'], 'doppelpfeil', [0.3, 0.4, 0.5], 'attack'),
    T('Pfeilhagel', '{} Chance auf einen dritten Pfeil.', ['15 %', '30 %', '45 %'], 'hail', [0.15, 0.3, 0.45]),
    M('Köcher der Ahnen', 'Der Doppelpfeil speichert 2 Ladungen.', 'koecher'),
  ],
  haengen: [
    T('Ruhige Hand', 'Die Deckung nach einem Training blockt {} mehr.', ['+ 2', '+ 4', '+ 6'], 'cover', [2, 4, 6]),
    SP('Bannpfeil', 'Bannt das Monster: Sein nächster Angriff macht {} weniger Schaden.', ['50 %', '75 %', '100 %'], 'bann', [0.5, 0.75, 1], 'guard'),
    T('Fesselnder Bann', 'Der Bannpfeil wirkt gegen Endbosse mit {} Kraft.', ['50 %', '75 %', '100 %'], 'bannboss', [0.5, 0.75, 1]),
    M('Falkenblick', 'Nach dem Bannpfeil ist das Monster bis Kampfende gegen Arm-Übungen verwundbar (× 1,5).', 'falke'),
  ],
  // ---------- Paladin ----------
  pistol: [
    T('Eisenhaut', '{} Lebenspunkte.', PCT, 'hp', P),
    SP('Standhaft', 'Ein Schild blockt bei den nächsten 3 Angriffen je {} Schaden zusätzlich.', ['8', '12', '16'], 'standhaft', [8, 12, 16], 'guard'),
    T('Fester Stand', 'Der Schild von Standhaft hält {}.', ['4 Angriffe', '5 Angriffe', '6 Angriffe'], 'stand', [4, 5, 6]),
    M('Unerschütterlich', 'Einmal pro Karte bleibst du bei 1 Lebenspunkt stehen, statt besiegt zu werden.', 'fels'),
  ],
  nordic: [
    T('Schwerer Hammer', 'Bein-Übungen machen {} Schaden.', PCT, 'dmg:paladin', P),
    SP('Hammerfall', 'Ein Treffer mit {} des Einheitsschadens, gegen Endbosse doppelt.', ['60 %', '80 %', '100 %'], 'hammer', [0.6, 0.8, 1], 'attack'),
    T('Erdbeben', 'Jeder Rekord bei einer Bein-Übung gibt {}.', ['1 Bonustreffer', '2 Bonustreffer', '3 Bonustreffer'], 'quake', [1, 2, 3]),
    M('Gottesurteil', 'Endbosse lassen eine zusätzliche Truhe fallen.', 'urteil'),
  ],
  shrimp: [
    T('Heilende Hände', 'Jedes Training heilt {} mehr.', ['+ 5 %', '+ 10 %', '+ 15 %'], 'heal', [0.05, 0.1, 0.15]),
    SP('Bollwerk', '{} Lebenspunkte bis zum Ende der Karte.', ['+ 20 %', '+ 30 %', '+ 40 %'], 'bollwerk', [0.2, 0.3, 0.4], 'guard'),
    T('Lichtschild', 'Solange Bollwerk wirkt, nimmst du {} Schaden.', ['10 % weniger', '20 % weniger', '30 % weniger'], 'light', [0.1, 0.2, 0.3]),
    M('Ewige Flamme', 'Lagerfeuer heilen dich voll und laden Bollwerk.', 'flamme'),
  ],
  // ---------- Mönch ----------
  lsit: [
    T('Stille Kraft', 'Jede Halteübung heilt dich um {}.', ['2 %', '4 %', '6 %'], 'holdheal', [0.02, 0.04, 0.06]),
    SP('Meditation', 'Heilt {} deiner Lebenspunkte.', ['30 %', '40 %', '50 %'], 'meditation', [0.3, 0.4, 0.5], 'heal'),
    T('Klarer Geist', 'Nach der Meditation gibt die nächste Einheit {} Klassen-XP.', ['+ 5 %', '+ 10 %', '+ 15 %'], 'clear', [0.05, 0.1, 0.15]),
    M('Wiedergeburt', 'Ist Meditation geladen, rettet sie dich automatisch vor einer Niederlage.', 'rebirth'),
  ],
  dragonflag: [
    T('Eiserne Faust', 'Rumpf-Übungen machen {} Schaden.', PCT, 'dmg:moench', P),
    SP('Drachenfaust', 'Treffer mit {} des Einheitsschadens, heilt dich um 15 %.', ['50 %', '70 %', '90 %'], 'faust', [0.5, 0.7, 0.9], 'attack'),
    T('Drachenatem', 'Die Drachenfaust heilt {} statt 15 %.', ['20 %', '25 %', '30 %'], 'breath', [0.2, 0.25, 0.3]),
    M('Unbewegter Berg', 'Unter 30 % Lebenspunkten heilt die Drachenfaust doppelt.', 'berg'),
  ],
  humanflag: [
    T('Sturmfest', '{} Lebenspunkte.', ['+ 5 %', '+ 10 %', '+ 15 %'], 'hp', [0.05, 0.1, 0.15]),
    SP('Sturmbanner', 'Der nächste Angriff fällt aus{}.', ['', ', das Monster verliert 5 %', ', das Monster verliert 10 %'], 'sturm', [0, 0.05, 0.1], 'guard'),
    T('Sturmwacht', 'Solange das Sturmbanner steht, heilt jedes Training {} mehr.', PCT, 'stormheal', P),
    M('Auge des Sturms', 'Das Sturmbanner wirkt auch gegen Endbosse.', 'auge'),
  ],
  backlever: [
    T('Ausgleich', 'Der Bonus für deine schwächste Klasse steigt um {}.', ['25 %', '50 %', '75 %'], 'balance', [0.25, 0.5, 0.75]),
    SP('Gegenstrom', 'Konter: Wird der nächste Angriff ganz geblockt, verliert das Monster {} seines Angriffs. Nie an verpassten Tagen.', ['100 %', '150 %', '200 %'], 'gegenstrom', [1, 1.5, 2], 'guard'),
    T('Fließendes Wasser', 'Nach einem Konter heilst du {}.', ['10 %', '20 %', '30 %'], 'flow', [0.1, 0.2, 0.3]),
    M('Harmonie', 'Liegen alle Klassenlevel höchstens 3 auseinander: + 10 % Spieler-XP.', 'harmonie'),
  ],
};

/** Prüfung zur Klasse (Wurzel-Skill), die man selbst bestätigt. Technik unter `root:<klasse>` in js/links.js. */
export const GATES = {
  ritter: [{ goal: '30 ×', what: 'Saubere Liegestütz am Stück', link: true }],
  assassine: [{ goal: '10 ×', what: 'Strikte Klimmzüge', link: true }],
  magier: [{ goal: '60 s', what: 'Wand-Handstand', link: true }],
  bogenschuetze: [{ goal: '10 ×', what: 'Saubere Ring-Curls', link: true }],
  paladin: [{ goal: '60 s', what: 'Tiefe Hocke', link: true }, { goal: 'mindestens 10 cm je Seite', what: 'Knie-zur-Wand' }],
  moench: [{ goal: '30 s', what: 'Hollow Hold', link: true }],
};

/** Querverbindungen: Siegel I dieses Asts braucht zusätzlich eine Stufe in einem anderen Ast. */
export const CROSS = [
  { ladder: 'muscleup', needs: 'dips', level: 3, name: 'Dips', cls: 'ritter' },
  { ladder: 'planche', needs: 'pseudoplanche', level: 2, name: 'Pseudo-Planche-Liegestütz', cls: 'ritter' },
];

export const maxRank = (k) => (k === 3 ? 1 : 3);
export const talentText = (tal, rank) => (tal.master ? tal.text : tal.text.replace('{}', tal.show[Math.max(0, Math.min(2, rank - 1))]));
