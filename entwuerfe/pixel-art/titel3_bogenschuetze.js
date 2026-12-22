// Ritterreise – Bogenschütze, dritter Titel „Fährtenleser“ (neu im Skilltree mit 5 Titeln, 22.12.).
// Reihenfolge: Bogenschütze → Scharfschütze → Fährtenleser → Meisterschütze → Falkenauge.
// Liegt zwischen Jägerhut (Scharfschütze) und Geweihkrone (Meisterschütze): Wolfspelz statt Stoff, Moosgrün, Bronze statt Gold.
// Braucht teil() aus teile.js, bogen() und die k-Bausteine aus klassen.js, ableiten() und mantelBreit() aus titel.js.
// Körperteile fürs Rig ergeben sich bei Figuren aus Platz und Lage (figPart in tools/make-rigs.mjs), gelenk() ist hier nicht nötig.

var FL_STAND = 'Titel 3 Fährtenleser';
var FL_PELZ = { P: '#8C8F8E', p: '#62666A', D: '#44484E', H: '#C9C6BA' };   // Wolfspelz: Grund, Schatten, Rücken, helle Spitzen
function flTeil(platz, name, farben, draw) { teil('bogen_a_fl_' + platz, platz, name, FL_STAND, farben, draw); }

flTeil('kopf', 'Wolfshaube', Object.assign({ E: '#E8B04B', K: '#15181C', Z: '#F2EBDA', I: '#8A5A50' }, FL_PELZ), function (f) {
  // Ohren
  f(10, -5, 3, 4, 'P'); f(10, -6, 2, 1, 'P'); f(11, -4, 1, 2, 'I'); f(10, -5, 1, 4, 'p');
  f(15, -5, 3, 4, 'p'); f(16, -6, 2, 1, 'p'); f(16, -4, 1, 2, 'I');
  // Schädel und Schnauze über der Stirn, dunkler Rückenstreifen
  f(10, -2, 10, 7, 'P'); f(9, 0, 2, 5, 'p'); f(12, -2, 4, 1, 'D'); f(11, -1, 2, 1, 'D');
  f(18, 0, 4, 4, 'P'); f(19, 0, 2, 1, 'p'); f(21, 0, 2, 2, 'K'); f(21, 0, 1, 1, 'D');
  f(17, 3, 5, 1, 'H'); f(16, 0, 2, 1, 'E'); f(17, 0, 1, 1, 'K');
  f(12, 4, 9, 1, 'p'); f(19, 4, 1, 1, 'Z'); f(21, 4, 1, 2, 'Z');
  // Fell fällt hinten und seitlich am Gesicht herab, gezackter Rand
  f(8, 4, 4, 9, 'P'); f(8, 5, 1, 9, 'p'); f(7, 7, 1, 5, 'D'); f(11, 5, 1, 7, 'H');
  f(9, 7, 1, 2, 'D'); f(10, 10, 1, 2, 'p'); f(12, 5, 1, 2, 'H');
});

ableiten('bogen_a_fl_oberkoerper', 'bs_a_wams', 'Fährtenleser-Wams', FL_STAND,
  Object.assign({ L: '#7A5230', l: '#54371E', T: '#46603A', t: '#2F4428', B: '#2E1D12', M: '#C08A4A', Z: '#C08A4A', z: '#8A5E2E' }, FL_PELZ), function (platz, f) {
    // Pelzkragen über beiden Schultern, vorn offen für das Amulett
    f(4, 12, 7, 4, 'P'); f(5, 11, 5, 1, 'P'); f(4, 15, 7, 1, 'p'); f(19, 12, 6, 4, 'p'); f(19, 11, 4, 1, 'P'); f(19, 12, 3, 2, 'P');
    // (Fransen beginnen außerhalb der Arm-Flächen, damit sie im Rig am Rumpf bleiben)
    f(5, 16, 2, 1, 'p'); f(19, 16, 2, 1, 'p');
    f(6, 12, 1, 2, 'H'); f(9, 13, 1, 1, 'H'); f(21, 13, 1, 1, 'H'); f(23, 13, 1, 1, 'D');
    // Bronzesaum, Gürteltasche mit Pfotenabdruck
    f(10, 25, 11, 1, 'Z'); f(18, 25, 3, 1, 'z');
    f(16, 21, 5, 4, 'z'); f(16, 21, 5, 1, 'Z'); f(17, 22, 1, 1, 'B'); f(19, 22, 1, 1, 'B'); f(17, 23, 3, 1, 'B');
    // Armschiene am Bogenarm
    f(7, 19, 3, 3, 'L'); f(7, 19, 1, 3, 'l'); f(7, 19, 3, 1, 'Z');
  });

ableiten('bogen_a_fl_hose', 'bs_a_hose', 'Moosgrüne Beinlinge', FL_STAND, { A: '#46552F', a: '#303C20', Z: '#54371E' }, function (platz, f) {
  f(10, 29, 4, 1, 'Z'); f(16, 29, 4, 1, 'Z');
});

flTeil('schuhe', 'Pelzstiefel', Object.assign({ S: '#5E3C20', s: '#3D2614', R: '#A8794A' }, FL_PELZ), function (f) {
  kSchuhe(f, 'S', 's', 4);
  f(9, 30, 6, 2, 'P'); f(16, 30, 6, 2, 'P'); f(9, 32, 1, 1, 'p'); f(12, 32, 1, 1, 'P'); f(17, 32, 1, 1, 'P'); f(20, 32, 1, 1, 'p');
  f(14, 30, 1, 2, 'p'); f(21, 30, 1, 2, 'p'); f(10, 30, 2, 1, 'H'); f(17, 30, 2, 1, 'H');
  f(10, 34, 4, 1, 'R'); f(16, 34, 4, 1, 'R');   // Riemen
});

flTeil('waffe', 'Hornbogen', { W: '#6E4A2A', w: '#452C17', S: '#E9E2CF', H: '#E6DCC0', h: '#B5A680', Z: '#C08A4A', F: '#8C8F8E' }, function (f) {
  bogen(f, 4);
  // Hornenden nach vorn geschwungen, Bronzeringe, Pelzgriff
  f(24, 1, 2, 3, 'H'); f(25, 0, 2, 2, 'H'); f(27, -1, 1, 2, 'h'); f(25, 3, 1, 1, 'h');
  f(24, 36, 2, 3, 'H'); f(25, 38, 2, 1, 'h'); f(27, 37, 1, 2, 'h');
  f(26, 6, 3, 1, 'Z'); f(26, 34, 3, 1, 'Z'); f(24, 18, 3, 1, 'Z'); f(24, 24, 3, 1, 'Z'); f(24, 19, 2, 5, 'F');
});

flTeil('nebenhand', 'Spurenlaterne', { B: '#C08A4A', b: '#8A5E2E', G: '#F2C65A', g: '#FFF0B0', O: '#E08A2E' }, function (f) {
  f(7, 25, 3, 1, 'b'); f(8, 26, 1, 1, 'b');
  f(6, 27, 5, 1, 'B'); f(5, 28, 7, 1, 'b');
  f(6, 29, 5, 5, 'G'); f(5, 29, 1, 5, 'B'); f(11, 29, 1, 5, 'b'); f(8, 30, 1, 3, 'g'); f(7, 31, 3, 2, 'g'); f(7, 33, 3, 1, 'O');
  f(5, 34, 7, 1, 'B'); f(6, 35, 5, 1, 'b');
});

flTeil('amulett', 'Wolfszahn', { C: '#2E1D12', V: '#F2EBDA', v: '#C9BC98', Z: '#C08A4A' }, function (f) {
  kKette(f); f(14, 16, 3, 1, 'Z'); f(14, 17, 2, 1, 'V'); f(16, 17, 1, 1, 'v'); f(15, 18, 1, 1, 'V'); f(15, 19, 1, 1, 'v');
});

flTeil('umhang', 'Wolfspelz mit Köcher', Object.assign({ K: '#5E3C20', k: '#3D2614', V: '#C0392B', v: '#6F9E3A', W: '#F2F2F2', Z: '#C08A4A' }, FL_PELZ), function (f) {
  mantelBreit(f, 'p', 'D', 35, 4);
  // gezackter Fellsaum
  for (var i = 0; i < 6; i++) { f(4 + i * 4, 35, 3, 1, i < 4 ? 'p' : 'D'); f(5 + i * 4, 36, 1, 1, i < 4 ? 'p' : 'D'); }
  // Fellbüschel am Rand
  for (var j = 0; j < 4; j++) { f(5 - (j >> 1), 20 + j * 4, 2, 2, 'P'); f(5 - (j >> 1), 20 + j * 4, 1, 1, 'H'); f(25 + (j >> 1), 21 + j * 4, 1, 2, 'p'); }
  // Köcher: Rot vom Scharfschützen, Grün vom Meisterschützen
  f(1, 5, 5, 16, 'K'); f(1, 5, 1, 16, 'k'); f(1, 7, 5, 1, 'Z'); f(1, 18, 5, 1, 'Z');
  f(1, 1, 1, 4, 'V'); f(2, 0, 1, 5, 'W'); f(3, 1, 1, 4, 'v'); f(4, 0, 1, 5, 'V'); f(5, 2, 1, 3, 'W');
});

var TITEL3_BOGENSCHUETZE = {
  klasse: 'bogen_a', stelle: 3, name: 'Fährtenleser',
  notiz: 'Wolfshaube, Lederwams mit Pelzkragen, Hornbogen, Spurenlaterne, Wolfspelz mit Köcher',
  teile: { kopf: 'bogen_a_fl_kopf', oberkoerper: 'bogen_a_fl_oberkoerper', hose: 'bogen_a_fl_hose', schuhe: 'bogen_a_fl_schuhe', waffe: 'bogen_a_fl_waffe', nebenhand: 'bogen_a_fl_nebenhand', amulett: 'bogen_a_fl_amulett', umhang: 'bogen_a_fl_umhang' }
};

if (typeof module !== 'undefined') module.exports = { TITEL3_BOGENSCHUETZE: TITEL3_BOGENSCHUETZE };
