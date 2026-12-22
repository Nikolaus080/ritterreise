// Ritterreise – Magier, neuer dritter Titel „Runenwirker“ (Skilltree mit fünf Titeln, 22.12.).
// Liegt zwischen Zauberer (grün, Sterne, kurzer Bart) und Erzmagier (rot, Feuer, langer Bart):
// kobaltblaue Robe, graue Runensteine und Runen, die mintgrün leuchten.
// Gleicher Aufbau wie ein Eintrag in TITEL_BAU (titel.js). Braucht mantelBreit() aus titel.js.
// Eigene gelenk()-Marken sind nicht nötig: Bei Titel-Sets ordnet tools/make-rigs.mjs die Pixel über den Platz zu.

// Runen, je 3 × 5 Pixel
var t3ma_runen = {
  algiz: ['X.X', 'XXX', '.X.', '.X.', '.X.'],
  tiwaz: ['.X.', 'XXX', 'X.X', '.X.', '.X.'],
  berkano: ['XX.', 'X.X', 'XX.', 'X.X', 'XX.'],
  thurisaz: ['X..', 'XX.', 'X.X', 'XX.', 'X..']
};
function t3ma_rune(f, name, x, y, c) {
  t3ma_runen[name].forEach(function (zeile, j) { for (var i = 0; i < 3; i++) if (zeile[i] === 'X') f(x + i, y + j, 1, 1, c); });
}

var TITEL3_BAU = typeof TITEL3_BAU === 'undefined' ? {} : TITEL3_BAU;
TITEL3_BAU.magier = {
  name: 'Runenwirker',
  farben: { V: '#2F55A4', v: '#1F3A78', S: '#E0B64A', B: '#E0B64A' },
  brustFarben: { N: '#16264F', L: '#7CF5C4' },
  brust: function (f) { // dunkle Stola mit Runen, Goldsaum
    f(12, 23, 7, 11, 'N'); f(11, 23, 1, 11, 'B'); f(19, 23, 1, 11, 'B');
    t3ma_rune(f, 'tiwaz', 14, 24, 'L'); t3ma_rune(f, 'berkano', 14, 30, 'L');
    f(10, 22, 11, 1, 'S'); f(7, 20, 3, 1, 'B'); f(9, 34, 13, 1, 'B');
  },
  kopf: { name: 'Runenhut mit geflochtenem Bart', farben: { V: '#2F55A4', v: '#1F3A78', N: '#16264F', B: '#E0B64A', L: '#7CF5C4', W: '#E4E8EC', w: '#B4BCC4' }, draw: function (f) {
    // Bart: länger als beim Zauberer, unten geflochten mit Goldring
    f(13, 10, 7, 5, 'W'); f(14, 15, 5, 3, 'W'); f(15, 18, 3, 1, 'W'); f(15, 19, 3, 1, 'B'); f(15, 20, 3, 2, 'W'); f(18, 10, 2, 5, 'w'); f(17, 15, 2, 3, 'w'); f(17, 18, 1, 1, 'w'); f(17, 20, 1, 2, 'w'); f(16, 11, 3, 1, 'Q');
    // Hut: breite Krempe, dunkles Runenband, Spitze knickt nach hinten, daran ein Runenstein
    f(5, 5, 21, 1, 'V'); f(7, 6, 17, 1, 'v'); f(10, 1, 11, 4, 'N'); f(10, 0, 11, 1, 'B'); f(10, 4, 11, 1, 'B');
    f(11, 1, 1, 3, 'L'); f(12, 2, 1, 1, 'L'); f(14, 1, 1, 1, 'L'); f(16, 1, 1, 1, 'L'); f(15, 2, 1, 2, 'L'); f(18, 1, 1, 3, 'L'); f(19, 2, 1, 1, 'L');
    f(11, -2, 9, 2, 'V'); f(12, -4, 7, 2, 'V'); f(12, -6, 5, 2, 'V'); f(9, -7, 6, 1, 'V'); f(7, -6, 4, 1, 'V'); f(17, -2, 3, 2, 'v'); f(16, -4, 3, 2, 'v'); f(15, -6, 2, 2, 'v');
    f(7, -5, 1, 2, 'B'); f(6, -3, 3, 3, 'w'); f(7, -2, 1, 1, 'L');
  } },
  waffe: { name: 'Runensteinstab', farben: { W: '#5A3E28', w: '#3A2718', S: '#A3ADB8', s: '#737E8A', H: '#CBD3DB', N: '#2B3442', B: '#E0B64A', L: '#7CF5C4' }, draw: function (f) {
    f(23, 3, 2, 35, 'W'); f(24, 3, 1, 35, 'w');
    f(22, -7, 5, 1, 'S'); f(21, -6, 7, 8, 'S'); f(26, -6, 2, 8, 's'); f(22, -7, 3, 1, 'H'); f(21, -6, 1, 5, 'H'); f(22, 2, 5, 1, 's');
    f(22, -5, 5, 6, 'N'); t3ma_rune(f, 'algiz', 23, -5, 'L'); // eingelassenes Feld, damit die Rune leuchtet
    f(20, 1, 1, 2, 'B'); f(28, 1, 1, 2, 'B'); f(21, 3, 7, 1, 'B'); f(23, 4, 2, 1, 'B');
    f(23, 9, 1, 2, 'L'); f(23, 13, 1, 2, 'L'); f(23, 26, 1, 2, 'L'); f(23, 30, 1, 2, 'L');
  } },
  neben: { name: 'Schwebender Runenstein', farben: { S: '#A3ADB8', s: '#737E8A', H: '#CBD3DB', N: '#2B3442', L: '#7CF5C4' }, draw: function (f) {
    f(1, 11, 5, 1, 'S'); f(0, 12, 7, 7, 'S'); f(1, 19, 5, 1, 's'); f(6, 12, 1, 7, 's'); f(1, 11, 3, 1, 'H'); f(0, 12, 1, 4, 'H');
    f(1, 13, 5, 5, 'N'); t3ma_rune(f, 'thurisaz', 2, 13, 'L');
    f(5, 22, 1, 1, 'L'); f(2, 23, 1, 1, 'L');
  } },
  umhang: { name: 'Runenmantel', farben: { M: '#1B2F66', m: '#111F47', B: '#E0B64A', L: '#7CF5C4' }, draw: function (f) {
    mantelBreit(f, 'M', 'm', 38, 4); f(4, 37, 23, 1, 'B');
    f(6, 26, 1, 3, 'L'); f(7, 27, 1, 1, 'L'); f(5, 32, 1, 3, 'L'); f(6, 32, 1, 1, 'L'); f(6, 34, 1, 1, 'L');
    f(25, 25, 1, 3, 'L'); f(24, 25, 1, 1, 'L'); f(25, 31, 1, 3, 'L'); f(24, 32, 1, 1, 'L');
  } }
};
if (typeof module !== 'undefined') module.exports = { TITEL3_BAU: TITEL3_BAU };
