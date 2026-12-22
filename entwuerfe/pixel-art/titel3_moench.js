// Ritterreise – neuer dritter Titel des Mönchs: Meister der Faust (zwischen Kampfmönch und Meister des Gleichgewichts).
// Kahler Kopf mit langem Zopf, karminrote Kutte, Tigerfell und zwei schwere Eisenfäuste statt eines Stabs.
// Farben: das Orange des Kampfmönchs steckt noch im Tigerfell, das Schwarz-Weiß des nächsten Titels kündigt sich in Streifen und Bandagen an.
// Aufbau wie TITEL_BAU in titel.js, zusammengesetzt in titel3_sets.js. Kämpft mit bloßen Fäusten (Bewegung „faust“).
var TITEL3_BAU = typeof TITEL3_BAU === 'undefined' ? {} : TITEL3_BAU;
var t3mo_EISEN = { S: '#A9B4BD', s: '#6A757E', X: '#E6ECF0', d: '#353D44', B: '#E0B64A' };
TITEL3_BAU.moench = {
  name: 'Meister der Faust',
  farben: { O: '#A8322C', o: '#701D1E', B: '#1E1814', A: '#3C302B', a: '#261D1A', J: '#6FBF85', Z: '#E0B64A' },
  brustFarben: { W: '#EFE8D6', w: '#B3A98F', T: '#DB8630', t: '#A85A1C' },
  brust: function (f) {
    for (var i = 0; i < 6; i++) f(13 + i, 14 + i, 1, 1, 'Z');                       // Wickelkante in Gold
    f(14, 22, 3, 2, 'Z'); f(15, 22, 1, 2, 'B'); f(11, 24, 2, 4, 'B'); f(10, 27, 1, 1, 'Z'); f(13, 27, 8, 1, 'Z');
    // Bandagen an den Unterarmen (eigene Rechtecke je Arm, damit sie sich im Kampf mitbewegen)
    f(7, 18, 3, 5, 'W'); f(7, 19, 3, 1, 'w'); f(7, 21, 3, 1, 'w');
    f(21, 17, 2, 2, 'W'); f(21, 18, 2, 1, 'w'); f(22, 19, 1, 1, 'W'); f(22, 20, 3, 3, 'W'); f(22, 21, 3, 1, 'w');
    // Tigerfell über den Schultern
    f(5, 12, 6, 4, 'T'); f(7, 11, 4, 1, 'T'); f(5, 16, 5, 1, 'W'); f(6, 13, 1, 3, 'B'); f(8, 12, 1, 3, 'B');
    f(19, 12, 6, 4, 'T'); f(23, 12, 2, 4, 't'); f(20, 16, 5, 1, 'W'); f(21, 12, 1, 3, 'B'); f(23, 13, 1, 3, 'B');
  },
  kopf: { name: 'Kahler Kopf mit Zopf', farben: { F: '#E2B087', f: '#B98058', H: '#1E1814', h: '#5A4A3E', R: '#C0392B', B: '#E0B64A' }, draw: function (f) {
    f(12, 2, 6, 1, 'F'); f(11, 3, 9, 4, 'F'); f(18, 3, 2, 4, 'f'); f(12, 7, 4, 1, 'F'); f(10, 5, 2, 5, 'f'); f(11, 6, 1, 1, 'F');
    // Zopf: Ansatz oben am Hinterkopf, Goldring, fällt nach hinten über die Schulter
    f(10, 0, 4, 2, 'H'); f(9, 1, 3, 2, 'H'); f(8, 2, 2, 2, 'B'); f(6, 3, 2, 2, 'H'); f(7, 3, 1, 1, 'h');
    for (var i = 0; i < 6; i++) { f(5 - (i >> 1), 5 + i * 2, 3, 2, 'H'); f(5 - (i >> 1) + (i % 2), 5 + i * 2, 1, 1, 'h'); }
    f(8, 9, 1, 1, 'H'); f(3, 17, 2, 1, 'B'); f(2, 18, 3, 1, 'R'); f(1, 19, 3, 2, 'R');
    // starke Braue, Schnurrbart, Kinnbart
    f(16, 7, 3, 1, 'H'); f(16, 11, 3, 1, 'Q'); f(15, 10, 5, 1, 'H'); f(15, 11, 1, 2, 'H'); f(17, 12, 2, 2, 'H'); f(17, 14, 1, 1, 'H');
  } },
  waffe: { name: 'Eisenfaust', farben: t3mo_EISEN, draw: function (f) {
    f(21, 18, 5, 7, 's'); f(21, 18, 5, 1, 'B'); f(21, 24, 5, 1, 'B');                 // Stulpe um das Handgelenk
    f(25, 17, 6, 8, 'S'); f(26, 16, 4, 1, 'S'); f(26, 17, 4, 1, 'X'); f(25, 24, 6, 1, 's');
    f(29, 19, 2, 1, 'd'); f(29, 21, 2, 1, 'd'); f(29, 23, 2, 1, 'd');                 // Finger
    f(31, 18, 1, 1, 'B'); f(31, 20, 1, 1, 'B'); f(31, 22, 1, 1, 'B');                 // Nieten auf den Knöcheln
    f(25, 20, 4, 2, 's'); f(25, 20, 4, 1, 'd'); f(26, 21, 2, 1, 'X');                 // Daumen
  } },
  neben: { name: 'Zweite Eisenfaust', farben: t3mo_EISEN, draw: function (f) {
    f(6, 21, 5, 2, 's'); f(6, 21, 5, 1, 'B');                                         // Stulpe
    f(5, 23, 7, 7, 'S'); f(6, 30, 5, 1, 's'); f(5, 23, 1, 7, 's'); f(7, 23, 4, 1, 'X');
    f(7, 28, 1, 3, 'd'); f(9, 28, 1, 3, 'd'); f(6, 31, 1, 1, 'B'); f(8, 31, 1, 1, 'B'); f(10, 31, 1, 1, 'B');
    f(9, 25, 3, 3, 's'); f(9, 25, 3, 1, 'd'); f(10, 26, 1, 1, 'X');                   // Daumen
  } },
  umhang: { name: 'Tigerfell', farben: { T: '#DB8630', t: '#A85A1C', K: '#1E1814', W: '#F0E2C4' }, draw: function (f) {
    mantelBreit(f, 'T', 't', 33, 4);
    [18, 22, 26, 30].forEach(function (y, i) { var a = i > 1 ? 4 : 5; f(a, y, 4, 1, 'K'); f(a, y + 1, 2, 1, 'K'); f(23, y + 1, 4, 1, 'K'); f(25, y, 2, 1, 'K'); });
    // Pranken mit Krallen
    f(3, 33, 5, 3, 'T'); f(3, 35, 5, 1, 'W'); f(4, 36, 1, 1, 'W'); f(6, 36, 1, 1, 'W');
    f(23, 33, 5, 3, 't'); f(23, 35, 5, 1, 'W'); f(24, 36, 1, 1, 'W'); f(26, 36, 1, 1, 'W');
  } }
};
