// Ritterreise – Titel-Set „Nachtklinge“: dritter Titel des Assassinen im Skilltree mit 5 Titeln (22.12.).
// Reihenfolge: Assassine (Knochenmaske) → Schattenläufer (Kapuze) → Nachtklinge → Meister der Klinge → Schattenfürst.
// Leitidee: Neumond. Mitternachtsblau (führt zum Samurai des Schattenfürsten), Mondsichel auf der Stirn und als Wurfklinge,
// die rote Schärpe bleibt als Farbe der Klasse.
// Gleicher Aufbau wie die Einträge in TITEL_BAU (titel.js), damit das Set dort eingehängt werden kann.
// Braucht teil(), TEILE aus teile.js, KLASSEN_SETS aus klassen.js, ableiten() und mantelBreit() aus titel.js.
// Kampf-Animationen: tools/make-rigs.mjs ordnet Figurenteile nach Platz und Lage zu, gelenk() brauchen nur Monster.

var TITEL3_ASSASSINE = {
  klasse: 'assassine', name: 'Nachtklinge', pre: 'assassine_nk_',
  farben: { D: '#222B42', d: '#151C2E', L: '#4A5A7C', X: '#DCE6F2', A: '#252A3A', a: '#171B28', S: '#3D2A18', s: '#24180E', C: '#5B6E92', K: '#E9F1FA', k: '#9DB2D0', R: '#9E2A24', r: '#6E1C18', M: '#9DB2D0', Z: '#5B6E92' },
  brust: function (f) {
    // Lamellenpanzer aus dunklem Stahl, Schulterplatten mit Mondsilber, rote Schärpe mit hängendem Ende
    f(11, 15, 9, 7, 'D'); f(17, 15, 3, 7, 'd');
    for (var y = 17; y < 22; y += 2) { f(11, y, 9, 1, 'a'); f(11, y - 1, 6, 1, 'L'); }
    f(5, 13, 6, 3, 'D'); f(5, 13, 6, 1, 'M'); f(5, 15, 6, 1, 'd'); f(20, 13, 5, 3, 'd'); f(20, 13, 5, 1, 'M');
    f(7, 19, 3, 2, 'L'); f(7, 19, 1, 2, 'd');
    f(10, 22, 11, 2, 'R'); f(18, 22, 3, 2, 'r'); f(11, 24, 2, 4, 'R'); f(12, 24, 1, 4, 'r'); f(15, 22, 2, 2, 'M');
  },
  hose: function (f) { f(10, 30, 4, 2, 'Z'); f(16, 30, 4, 2, 'Z'); },
  kopf: { name: 'Neumond-Kapuze', farben: { G: '#222B42', g: '#151C2E', n: '#0D111C', W: '#E9F1FA', w: '#9DB2D0', E: '#CFEAF8', T: '#3A486A', t: '#2A3550' }, draw: function (f) {
    f(12, 0, 5, 1, 'G'); f(11, 1, 9, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g'); f(19, 2, 2, 4, 'g');
    f(7, 4, 2, 3, 'G'); f(6, 6, 2, 3, 'g');                                    // Zipfel nach hinten
    f(12, 5, 9, 8, 'n'); f(11, 6, 1, 7, 'g');
    f(13, 7, 2, 1, 'E'); f(17, 7, 2, 1, 'E');
    f(12, 9, 9, 4, 'T'); f(18, 9, 3, 4, 't'); f(15, 9, 2, 1, 'w'); f(14, 11, 1, 1, 'n'); f(16, 11, 1, 1, 'n'); f(18, 11, 1, 1, 'n');
    f(10, 13, 11, 1, 'G');
    // liegende Mondsichel auf der Stirn
    f(13, 1, 1, 2, 'W'); f(17, 1, 1, 2, 'w'); f(14, 3, 3, 1, 'W'); f(14, 2, 1, 1, 'W'); f(16, 2, 1, 1, 'w');
  } },
  waffe: { name: 'Nachtklinge', farben: { K: '#2B3650', X: '#E9F1FA', x: '#9DB2D0', B: '#9DB2D0', R: '#9E2A24', r: '#6E1C18' }, draw: function (f) {
    // geschwungene dunkle Klinge, nur die Schneide leuchtet wie Mondlicht
    [[23, 13, 19], [24, 7, 13], [25, 3, 7], [26, 0, 3], [27, -2, 0]].forEach(function (s) { f(s[0], s[1], 2, s[2] - s[1], 'K'); f(s[0] + 2, s[1], 1, s[2] - s[1], 'X'); });
    f(28, -3, 1, 1, 'X'); f(25, 15, 1, 4, 'x');
    f(21, 19, 7, 1, 'B'); f(23, 20, 2, 5, 'R'); f(23, 23, 2, 1, 'r'); f(23, 25, 2, 1, 'B');
  } },
  neben: { name: 'Mondsichel-Wurfklinge', farben: { X: '#E9F1FA', x: '#9DB2D0', K: '#2B3650', R: '#9E2A24' }, draw: function (f) {
    // Sichel in der linken Hand, Spitzen nach außen
    [[2, 14, 2], [3, 15, 3], [4, 16, 3], [5, 17, 3]].forEach(function (z) { f(z[0], z[1], z[2], 1, 'X'); f(z[0], 47 - z[1], z[2], 1, 'x'); });
    f(5, 18, 3, 2, 'X'); f(6, 20, 3, 8, 'X'); f(5, 28, 3, 2, 'x'); f(8, 20, 1, 8, 'x');
    f(6, 22, 3, 3, 'R'); f(6, 23, 3, 1, 'K');
  } },
  umhang: { name: 'Mitternachtsmantel', farben: { M: '#1B2236', m: '#101522', W: '#E9F1FA', w: '#7F95B8', B: '#9DB2D0', R: '#9E2A24' }, draw: function (f) {
    mantelBreit(f, 'M', 'm', 34, 4);
    f(4, 34, 3, 2, 'M'); f(9, 34, 2, 1, 'M'); f(13, 34, 3, 2, 'M'); f(19, 34, 2, 1, 'm'); f(23, 34, 4, 2, 'm'); f(4, 36, 1, 1, 'M'); f(26, 36, 1, 1, 'm');
    [[5, 27], [25, 23], [7, 32], [23, 31]].forEach(function (s, i) { f(s[0], s[1], 1, 1, i % 2 ? 'w' : 'W'); });
  } }
};

(function (bau) {
  var basis = KLASSEN_SETS.filter(function (k) { return k.id === bau.klasse; })[0].teile, stand = 'Titel ' + bau.name, teile = {};
  [['hose', bau.hose], ['schuhe'], ['amulett'], ['oberkoerper', bau.brust]].forEach(function (e) {
    var name = e[0] === 'oberkoerper' ? 'Rüstung' : TEILE[basis[e[0]]].name;
    ableiten(bau.pre + e[0], basis[e[0]], name + ' · ' + bau.name, stand, bau.farben, function (p, f) { if (e[1]) e[1](f); });
    teile[e[0]] = bau.pre + e[0];
  });
  [['kopf', bau.kopf], ['waffe', bau.waffe], ['nebenhand', bau.neben], ['umhang', bau.umhang]].forEach(function (e) {
    teil(bau.pre + e[0], e[0], e[1].name, stand, e[1].farben, e[1].draw); teile[e[0]] = bau.pre + e[0];
  });
  bau.teile = teile;
})(TITEL3_ASSASSINE);

if (typeof module !== 'undefined') module.exports = { TITEL3_ASSASSINE: TITEL3_ASSASSINE };
