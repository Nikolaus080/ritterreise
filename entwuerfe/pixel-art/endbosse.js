// Ritterreise – Endbosse neu (11.12.): Wolfskönig als dreiköpfiger Cerberus (Dorf)
// Wird nach monster.js eingelesen und ersetzt den alten Eintrag endboss_dorf (gleiche id, gleicher Name).
// Pharao, Frostriese und Dämonenfürst entstehen in eigenen Dateien (endboss_pharao.js, endboss_frostriese.js, endboss_daemonenfuerst.js).
// Gleicher Zeichen-Code wie monster.js: f(x, y, b, h, farbe), Kontur automatisch. Größe 48 × 40 wie der Rote Drache.
// Orkhäuptling, Bergkönig, Moorkönigin und der Rote Drache bleiben unverändert in monster.js.
// Ohne require: build2.js hängt die Datei hinter monster.js an und schneidet die letzte Zeile ab.

MONSTER = MONSTER.filter(function (m) { return ['endboss_dorf'].indexOf(m.id) < 0; });

(function () {
  // ---------- Dorf: Wolfskönig als dreiköpfiger Cerberus (Vorbild von Nikolaus, 11.12.) ----------
  // Von vorn: linker Kopf schaut nach links, mittlerer nach vorn, rechter nach rechts.
  // Silberkette mit Totenkopf um die Hälse, Schlangenschwanz, rote Krallen, hellbraune Abzeichen.
  // Kopf im Profil (nach links); spiegel = true zeichnet ihn nach rechts schauend
  function profilkopf(f, dx, dy, spiegel) {
    function k(x, y, b, h, c) { var X = x + dx; if (spiegel) X = 47 - (X + b - 1); f(X, y + dy, b, h, c); }
    function teile(k) {
      k(6, 12, 8, 9, 'G'); k(9, 8, 2, 4, 'G'); k(10, 6, 1, 2, 'G'); k(12, 8, 2, 4, 'G'); k(13, 6, 1, 2, 'G');
      k(1, 15, 6, 4, 'G'); k(1, 19, 6, 2, 'M'); k(2, 21, 6, 2, 'G'); k(9, 18, 5, 5, 'G');
    }
    teile(function (x, y, b, h) { k(x - 1, y - 1, b + 2, h + 2, '.'); });
    teile(k);
    k(10, 9, 1, 3, 'P'); k(13, 9, 1, 2, 'g');                         // Ohren innen
    k(0, 15, 2, 2, 'N'); k(2, 15, 4, 1, 'g'); k(13, 12, 1, 6, 'g'); k(12, 18, 2, 5, 'g');
    k(7, 14, 4, 1, 'D'); k(8, 15, 2, 1, 'E'); k(7, 13, 1, 1, 'B');     // Braue, Auge, Abzeichen
    k(5, 17, 3, 2, 'B'); k(3, 22, 5, 1, 'B'); k(7, 20, 2, 2, 'B');     // hellbraune Backe und Kiefer
    k(1, 19, 1, 1, 'T'); k(4, 19, 1, 1, 'T'); k(2, 20, 1, 1, 'T'); k(5, 20, 1, 1, 'T'); k(6, 19, 1, 1, 'T');
    k(0, 20, 3, 1, 'R'); k(0, 21, 1, 2, 'R');                        // Zunge hängt heraus
  }
  monster('endboss_dorf', 'Wolfskönig', 'Dorf (Endboss)', 'A', 48, 40,
    { G: '#4E4E56', g: '#34343B', L: '#6C6C76', D: '#1E1E23', K: '#15181C', N: '#0E0D10', E: '#FFB040', M: '#5E1F1B', R: '#E06A5A',
      T: '#F1EDE4', P: '#E39A7B', B: '#C89A5E', b: '#9A6E3A', X: '#D4DAE0', x: '#8B959F', W: '#E9E2CF', w: '#B9B09A',
      Y: '#C8402E', S: '#3A3A40', s: '#E0A070' },
    function (f) {
      // Schlangenschwanz links hinten, Bauch hell, rote Stacheln
      gelenk('schwanz'); f(6, 28, 5, 3, 'S'); f(3, 27, 4, 3, 'S'); f(1, 23, 3, 5, 'S'); f(2, 22, 3, 1, 'S'); f(4, 23, 1, 1, 'S');
      f(3, 29, 3, 1, 's'); f(1, 26, 2, 1, 's'); f(6, 30, 5, 1, 's');
      f(5, 26, 1, 1, 'Y'); f(8, 27, 1, 1, 'Y'); f(3, 22, 1, 1, 'Y');
      // Hinterbeine außen (dunkler)
      gelenk('beineH'); f(9, 25, 5, 11, 'g'); f(8, 36, 6, 2, 'g'); f(34, 25, 5, 11, 'g'); f(34, 36, 6, 2, 'g');
      f(9, 33, 1, 3, 'B'); f(38, 33, 1, 3, 'B');
      f(8, 38, 1, 1, 'Y'); f(10, 38, 1, 1, 'Y'); f(12, 38, 1, 1, 'Y'); f(35, 38, 1, 1, 'Y'); f(37, 38, 1, 1, 'Y'); f(39, 38, 1, 1, 'Y');
      // breiter Rumpf von vorn
      gelenk('rumpf'); f(12, 16, 24, 14, 'G'); f(13, 30, 22, 2, 'G'); f(30, 16, 6, 14, 'g'); f(17, 19, 3, 6, 'L'); f(28, 19, 3, 6, 'L');
      f(12, 24, 2, 5, 'B'); f(34, 24, 2, 5, 'Y'); f(35, 20, 1, 4, 'Y');
      // Vorderbeine mit Abzeichen und roten Krallen
      gelenk('beine'); f(14, 28, 6, 8, 'G'); f(28, 28, 6, 8, 'g'); f(13, 36, 8, 2, 'G'); f(27, 36, 8, 2, 'g');
      f(14, 33, 1, 3, 'B'); f(33, 33, 1, 3, 'B'); f(19, 30, 1, 6, 'g');
      f(13, 38, 1, 1, 'Y'); f(15, 38, 1, 1, 'Y'); f(17, 38, 1, 1, 'Y'); f(19, 38, 1, 1, 'Y');
      f(27, 38, 1, 1, 'Y'); f(29, 38, 1, 1, 'Y'); f(31, 38, 1, 1, 'Y'); f(33, 38, 1, 1, 'Y');
      // seitliche Köpfe
      gelenk('kopfL'); profilkopf(f, 0, -2, false);
      gelenk('kopfR'); profilkopf(f, 0, -2, true);
      // mittlerer Kopf von vorn, mit spitzen Ohren
      gelenk('kopf'); function mitte(k) {
        k(18, 2, 3, 5, 'G'); k(18, 0, 2, 2, 'G'); k(27, 2, 3, 5, 'G'); k(28, 0, 2, 2, 'G');
        k(19, 4, 10, 9, 'G'); k(21, 11, 6, 5, 'G'); k(20, 13, 8, 5, 'G');
      }
      mitte(function (x, y, b, h) { f(x - 1, y - 1, b + 2, h + 2, '.'); });
      mitte(f);
      f(19, 2, 1, 4, 'P'); f(28, 2, 1, 4, 'P'); f(18, 0, 1, 1, 'B'); f(29, 0, 1, 1, 'B');
      f(26, 4, 3, 9, 'g'); f(22, 4, 1, 3, 'D'); f(25, 4, 1, 3, 'D');
      f(20, 6, 3, 1, 'D'); f(25, 6, 3, 1, 'D'); f(21, 7, 2, 1, 'E'); f(25, 7, 2, 1, 'E');
      f(20, 8, 2, 1, 'B'); f(26, 8, 2, 1, 'B');
      f(22, 8, 4, 3, 'L'); f(23, 9, 2, 2, 'N'); f(21, 11, 2, 2, 'B'); f(25, 11, 2, 2, 'B');
      f(21, 13, 6, 3, 'M'); f(21, 13, 1, 2, 'T'); f(26, 13, 1, 2, 'T'); f(22, 13, 1, 1, 'T'); f(25, 13, 1, 1, 'T');
      f(23, 14, 2, 4, 'R'); f(23, 18, 2, 1, 'R'); f(21, 16, 2, 1, 'T'); f(25, 16, 2, 1, 'T');
      // Silberkette um die Hälse, Totenkopf-Anhänger, Kette hängt bis zur Brust
      gelenk('rumpf'); for (var x = 11; x <= 36; x += 2) f(x, 17 + (x > 15 && x < 32 ? 1 : 0) + (x > 19 && x < 28 ? 1 : 0), 2, 1, x % 4 === 3 ? 'X' : 'x');
      f(21, 19, 6, 5, 'W'); f(20, 20, 8, 2, 'W'); f(22, 21, 1, 1, 'D'); f(25, 21, 1, 1, 'D'); f(23, 22, 2, 1, 'w'); f(22, 23, 4, 1, 'w');
      f(23, 24, 2, 7, 'X'); f(23, 25, 2, 1, 'x'); f(23, 27, 2, 1, 'x'); f(23, 29, 2, 1, 'x'); f(22, 30, 4, 2, 'X'); f(23, 30, 2, 1, 'x');
    }, 'dreiköpfiger Höllenhund von vorn, Silberkette mit Totenkopf, Schlangenschwanz, rote Krallen');

})();

if (typeof module !== 'undefined') module.exports = { MONSTER: MONSTER };
