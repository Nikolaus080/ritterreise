// Ritterreise – Endboss der Wüste: Pharao (Neuentwurf 11.12., nach Nikolaus' Vorbild: Goldmaske des Tutanchamun)
// Nemes-Kopftuch Gold/Lapis, Kobra (Uräus) an der Stirn, geflochtener Götterbart, Halskragen,
// Arme vor der Brust gekreuzt mit Krummstab (rechts) und Geißel (links). 40 × 40 (breiter wegen Krummstab-Haken und Geißel).
// Ersetzt den Eintrag endboss_wueste aus monster.js, wenn diese Datei danach geladen wird.
(function () {
  var farben = {
    G: '#E0B64A', N: '#D9A02E', g: '#8A5A12',  // Gold, Kopftuch-Gold, dunkles Gold
    B: '#2F4A9E', b: '#1C2C66',              // Lapislazuli
    F: '#EFC766', f: '#C08A32',              // goldene Haut / Maske
    K: '#15181C', E: '#4FC3E0',              // Kajal, glühende Türkis-Augen
    Q: '#3EB5A8', R: '#C8402E',              // Türkis, Karneol
    W: '#EDE6D2', w: '#BDB39A'               // Leinen-Schurz
  };
  function linie(f, x0, y0, x1, y1, c, dicke, wechsel) { // Bresenham, optional zwei Farben im Wechsel (gestreifter Stab)
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy, n = 0;
    for (;;) {
      var farbe = wechsel && (n >> 1) % 2 ? wechsel : c;
      f(x0, y0, dicke || 1, 1, farbe); n++;
      if (x0 === x1 && y0 === y1) break;
      var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; }
    }
  }
  function draw(g) {
    var f = function (x, y, w, h, c) { g(x + 4, y, w, h, c); }, y, x; // Figur um 4 nach rechts, Platz für Geißel und Haken
    // Beine, Sandalen
    gelenk('beine'); f(11, 33, 3, 3, 'F'); f(18, 33, 3, 3, 'F'); f(13, 33, 1, 3, 'f'); f(20, 33, 1, 3, 'f');
    f(10, 36, 4, 2, 'g'); f(18, 36, 4, 2, 'g'); f(10, 36, 4, 1, 'G'); f(18, 36, 4, 1, 'G');
    // Leinen-Schurz, unten ausgestellt, Goldschurz in der Mitte
    gelenk('rumpf'); f(9, 27, 14, 3, 'W'); f(8, 30, 16, 3, 'W'); f(20, 27, 3, 3, 'w'); f(21, 30, 3, 3, 'w');
    f(10, 28, 1, 1, 'w'); f(9, 31, 1, 1, 'w');
    f(14, 27, 4, 7, 'G'); f(14, 28, 4, 1, 'B'); f(14, 30, 4, 1, 'R'); f(14, 32, 4, 1, 'B'); f(14, 33, 4, 1, 'g'); f(17, 27, 1, 7, 'g');
    // Gürtel
    f(9, 25, 14, 2, 'G'); f(9, 26, 14, 1, 'g'); for (x = 10; x < 22; x += 3) f(x, 25, 1, 1, 'R');
    // Rumpf im Lapis-Federgewand, Oberarme mit Armreifen
    f(9, 18, 14, 7, 'B'); f(22, 18, 1, 7, 'b');
    f(6, 15, 3, 6, 'F'); f(6, 17, 3, 1, 'Q');
    f(23, 15, 3, 3, 'f'); f(23, 17, 1, 1, 'Q');
    // breiter Halskragen (Usech)
    f(7, 14, 18, 1, 'Q'); f(6, 15, 20, 1, 'G'); f(7, 16, 18, 1, 'R'); f(8, 17, 16, 1, 'N');
    for (x = 8; x < 24; x += 2) f(x, 16, 1, 1, 'Q');
    // Nemes-Kopftuch: Kappe, Flügel, vordere Laschen, Streifen Gold/Lapis
    gelenk('kopf'); f(12, 1, 8, 1, 'N'); f(11, 2, 10, 1, 'B'); f(10, 3, 12, 1, 'N'); f(10, 4, 12, 1, 'B');
    for (y = 5; y < 14; y++) { var w = y < 9 ? 3 : y < 12 ? 4 : 5, c = y % 2 ? 'N' : 'B'; f(12 - w, y, w, 1, c); f(20, y, w, 1, c); }
    for (y = 14; y < 19; y++) { var c2 = y % 2 ? 'N' : 'B'; f(9, y, 3, 1, c2); f(20, y, 3, 1, c2); }
    f(9, 18, 3, 1, 'g'); f(20, 18, 3, 1, 'g');
    f(10, 5, 12, 1, 'N'); // Stirnband
    // Gesicht (Goldmaske) mit Ohren
    f(12, 6, 8, 7, 'F'); f(13, 13, 6, 1, 'F'); f(18, 6, 2, 7, 'f'); f(11, 7, 1, 3, 'F'); f(20, 7, 1, 3, 'f');
    f(12, 7, 3, 1, 'B'); f(17, 7, 3, 1, 'B');
    f(12, 8, 3, 1, 'K'); f(17, 8, 3, 1, 'K'); f(13, 8, 1, 1, 'E'); f(18, 8, 1, 1, 'E');
    f(16, 9, 1, 2, 'f'); f(14, 11, 4, 1, 'g');
    // Uräus-Kobra an der Stirn
    f(15, 0, 2, 1, 'N'); f(14, 1, 4, 3, 'N'); f(15, 1, 2, 2, 'R'); f(15, 3, 2, 3, 'Q');
    // geflochtener Götterbart
    f(15, 13, 2, 5, 'N'); for (y = 14; y < 18; y += 2) f(15, y, 2, 1, 'g'); f(15, 18, 2, 1, 'g');
    // Geißel (links): Goldstiel schräg durch die Faust, Kappe oben, drei Perlenschnüre mit Tropfen
    gelenk('armR'); linie(f, 4, 10, 20, 29, 'N', 1);
    f(-1, 10, 6, 1, 'N'); f(-1, 11, 6, 1, 'g');
    [-1, 1, 3].forEach(function (sx, k) {
      var ende = 17 + k;
      for (var yy = 12; yy < ende; yy++) f(sx, yy, 1, 1, ['B', 'N', 'R', 'N', 'Q', 'N'][(yy + k) % 6]);
      f(sx, ende, 1, 3, 'N'); f(sx, ende + 2, 1, 1, 'g');
    });
    // Krummstab (rechts): Lapis/Gold gestreift, Haken oben außen
    gelenk('armL'); linie(f, 26, 8, 13, 33, 'B', 1, 'N');
    f(26, 5, 1, 3, 'N'); f(27, 4, 2, 1, 'B'); f(29, 4, 1, 1, 'N'); f(30, 5, 1, 2, 'B'); f(30, 7, 1, 2, 'N'); f(29, 9, 1, 1, 'B');
    // Arme vor der Brust gekreuzt: rechter Unterarm oben/hinten (Schatten), linker unten/vorn, Manschetten, Fäuste um die Stäbe
    gelenk('armR'); f(13, 18, 10, 2, 'f'); f(23, 18, 3, 3, 'f'); f(15, 18, 2, 2, 'Q');
    f(10, 17, 3, 4, 'F'); f(10, 20, 3, 1, 'f');              // Faust mit Geißel
    gelenk('armL'); f(6, 22, 12, 2, 'F'); f(6, 21, 3, 3, 'F'); f(7, 23, 10, 1, 'f'); f(13, 22, 2, 2, 'Q');
    f(17, 21, 3, 4, 'F'); f(17, 24, 3, 1, 'f');              // Faust mit Krummstab
  }
  var eintrag = { id: 'endboss_wueste', name: 'Pharao', region: 'Wüste (Endboss)', variante: 'A', W: 40, H: 40,
    farben: farben, draw: draw, notiz: 'Goldmaske mit Nemes-Kopftuch, Kobra und Götterbart, Krummstab und Geißel gekreuzt' };
  if (typeof MONSTER !== 'undefined') {
    var i = MONSTER.findIndex(function (m) { return m.id === eintrag.id; });
    if (i >= 0) MONSTER[i] = eintrag; else MONSTER.push(eintrag);
  }
  if (typeof module !== 'undefined') module.exports = eintrag;
})();
