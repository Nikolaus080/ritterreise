// Ritterreise – Endboss der Sümpfe: Moorkönigin (neu gezeichnet 11.12., Leinwand 48 × 40 wie die anderen neuen Endbosse)
// Nach Nikolaus' Vorbildern (Ork-Schamanen): Sumpf-Schamanin mit zerfetzter Moos-Kapuze und Goldkrone mit Smaragd,
// grüne Haut, leuchtende Augen im Kapuzenschatten, Hauer, lange weiße Zöpfe, Stachel-Schulterpanzer mit Hörnern,
// Totenkopf auf der Brust, roter Schärpe, Gürtel mit Tränken. Großer Hörnerschädel-Stab mit blauem Geisterlicht
// und angehängten Schädeln; in der hinteren Hand ein Schädel mit Geisterglut. Steht im Moorwasser.
// Schaut nach links wie alle Monster. Ersetzt den Eintrag endboss_suempfe aus monster.js (gleiche id).
var ENDBOSS_MOORKOENIGIN;
(function () {
  var farben = {
    U: '#3E5A3A', u: '#27392A', d: '#121A15',               // Kapuze Moosgrün, Schatten, Kapuzeninneres
    O: '#7FAE5A', o: '#557F3C',                             // Haut
    E: '#D8FF6A', T: '#F1EDE4', M: '#3A1A16',               // leuchtende Augen, Hauer, Mund
    W: '#ECE8DE', w: '#B9B5A8',                             // weiße Zöpfe
    P: '#4A3A30', p: '#2F241D',                             // Gewand
    R: '#A8322A', r: '#6E1F1A',                             // rote Schärpe
    A: '#E9E2CF', a: '#B9B09A', K: '#15181C',               // Knochen, Schädelhöhlen
    H: '#8A7A62', h: '#5E523F', N: '#D9CFB4',               // Schulterpanzer, Hörner
    L: '#6B4423', l: '#4A2E18', Q: '#2F5E8A',               // Stab, blaue Wicklung
    B: '#4FD0F0', G: '#BFF6FF',                             // Geisterlicht
    S: '#6F8F3E', s: '#4E6A2A',                             // Moos
    V: '#C8402E', v: '#7FE07A', g: '#CFE6EA',               // Tränke, Glas
    X: '#2E4A44', x: '#4A6E66',                             // Moorwasser
    Z: '#E0B64A', z: '#A8781E'                              // Krone
  };
  function linie(f, x0, y0, x1, y1, c, d) {
    d = d || 1;
    var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy;
    for (;;) { f(x0, y0, d, 1, c); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; } }
  }
  function schaedel(f, x, y) { // kleiner Schädel 3 × 3
    f(x, y, 3, 2, 'A'); f(x, y + 1, 1, 1, 'K'); f(x + 2, y + 1, 1, 1, 'K'); f(x + 1, y + 2, 1, 1, 'a');
  }
  function draw(g) {
    var f = function (x, y, w, h, c) { g(x, y + 2, w, h, c); }, x, y, i; // Figur 2 nach unten, Platz für Krone und Hörner

    // ---------- Gewand, unten ausgestellt und zerfetzt ----------
    gelenk('rumpf'); f(19, 14, 16, 12, 'P'); f(31, 14, 4, 12, 'p');
    f(17, 26, 20, 8, 'P'); f(15, 30, 23, 6, 'P'); f(31, 26, 7, 10, 'p');
    for (x = 15; x < 38; x += 3) f(x, 36, 2, 1, x > 30 ? 'p' : 'P');
    f(20, 28, 1, 6, 'p'); f(24, 29, 1, 6, 'p');
    f(15, 34, 3, 2, 'S'); f(21, 35, 3, 1, 'S'); f(33, 34, 2, 2, 's'); f(36, 33, 2, 3, 's');  // Moos am Saum
    // rote Schärpe schräg über die Brust und als Bahn nach unten
    for (i = 0; i < 9; i++) f(21 + i, 14 + i, 3, 1, i < 6 ? 'R' : 'r');
    f(27, 24, 3, 12, 'R'); f(29, 24, 1, 12, 'r');
    // Gürtel mit Tränken und Knochen-Anhänger
    f(18, 24, 17, 2, 'l'); f(18, 24, 17, 1, 'L'); f(23, 24, 2, 2, 'H');
    f(19, 26, 2, 3, 'V'); f(19, 26, 2, 1, 'g');
    f(32, 26, 2, 3, 'v'); f(32, 26, 2, 1, 'g');
    schaedel(f, 23, 27);

    // ---------- Kapuze: rund, Zipfel fällt nach hinten auf den Rücken ----------
    gelenk('kopf'); f(21, 1, 7, 1, 'U'); f(19, 2, 11, 1, 'U'); f(18, 3, 13, 10, 'U');
    f(28, 2, 2, 11, 'u'); f(30, 4, 2, 10, 'u'); f(31, 14, 2, 1, 'u');
    f(17, 6, 1, 8, 'U'); f(18, 13, 4, 2, 'U'); f(25, 13, 5, 2, 'u');
    f(17, 14, 1, 1, 'U'); f(19, 15, 2, 1, 'U'); f(26, 15, 2, 1, 'u');   // Fransen
    // tiefe Kapuzenöffnung nach links, Gesicht darin
    f(18, 4, 7, 10, 'd');
    f(16, 7, 7, 5, 'O'); f(17, 12, 5, 1, 'O'); f(21, 7, 2, 6, 'o');
    f(16, 6, 6, 1, 'd');                                        // Schatten über den Augen
    f(17, 7, 2, 1, 'E'); f(20, 7, 2, 1, 'E');                   // leuchtende Augen
    f(15, 8, 1, 2, 'O'); f(15, 9, 1, 1, 'o');                   // Nase
    f(16, 10, 5, 1, 'M');                                       // Maul
    f(16, 9, 1, 1, 'T'); f(20, 9, 1, 1, 'T');                   // Hauer
    f(16, 11, 5, 1, 'o');
    // weiße Haarsträhnen quellen unter dem Kinn hervor, ein langer Zopf über die Brust
    f(17, 13, 5, 1, 'W'); f(18, 14, 3, 1, 'w');
    f(19, 15, 2, 7, 'W'); for (y = 15; y < 22; y++) f(19 + (y % 2), y, 1, 1, 'w'); f(19, 22, 2, 1, 'Q'); f(19, 23, 1, 1, 'W');

    // ---------- hinterer Arm mit Schädelbündel ----------
    gelenk('armR'); f(36, 16, 4, 8, 'p'); f(36, 16, 1, 8, 'P'); f(36, 22, 4, 1, 'Q');
    f(36, 24, 4, 3, 'O'); f(38, 24, 2, 3, 'o');
    f(38, 27, 1, 1, 'l');
    f(36, 28, 5, 3, 'A'); f(37, 31, 3, 1, 'a'); f(37, 29, 1, 1, 'B'); f(39, 29, 1, 1, 'B'); f(38, 31, 1, 1, 'K');
    f(41, 27, 1, 1, 'G'); f(42, 26, 1, 1, 'B');

    // ---------- Stachel-Schulterpanzer (hintere Schulter) mit gebogenen Hörnern ----------
    gelenk('rumpf'); f(29, 12, 9, 4, 'H'); f(30, 11, 7, 1, 'H'); f(33, 11, 5, 5, 'h'); f(30, 15, 8, 1, 'h'); f(31, 13, 5, 1, 'h');
    f(30, 9, 2, 2, 'N'); f(31, 7, 1, 2, 'N'); f(32, 6, 1, 1, 'N');
    f(34, 9, 2, 2, 'N'); f(35, 7, 2, 2, 'N'); f(37, 5, 1, 2, 'N'); f(38, 4, 1, 1, 'N');
    f(37, 11, 2, 2, 'N'); f(39, 10, 2, 2, 'N'); f(41, 9, 1, 1, 'N');
    f(31, 9, 1, 1, 'a'); f(35, 9, 1, 1, 'a'); f(38, 12, 1, 1, 'a');
    f(32, 12, 1, 1, 'A'); f(35, 14, 1, 1, 'A');

    // ---------- Totenkopf auf der Brust ----------
    f(23, 16, 4, 3, 'A'); f(24, 19, 2, 1, 'a'); f(23, 17, 1, 1, 'K'); f(26, 17, 1, 1, 'K'); f(25, 16, 2, 1, 'a');

    // ---------- Goldkrone mit Smaragd auf der Kapuze ----------
    gelenk('kopf'); f(20, 0, 8, 2, 'Z'); f(20, 1, 8, 1, 'z');
    f(20, -2, 1, 2, 'Z'); f(23, -2, 2, 2, 'Z'); f(27, -2, 1, 2, 'Z'); f(23, 0, 2, 1, 'v');

    // ---------- Stab mit Hörnerschädel ----------
    gelenk('waffe'); linie(f, 9, 9, 7, 36, 'L', 2);
    linie(f, 10, 9, 8, 36, 'l');
    f(8, 17, 3, 1, 'Q'); f(8, 19, 3, 1, 'R'); f(7, 29, 3, 1, 'Q');
    // großer Hörnerschädel mit Kriegsbemalung
    f(5, 2, 9, 5, 'A'); f(6, 7, 7, 2, 'A'); f(12, 2, 2, 7, 'a'); f(7, 9, 5, 1, 'a');
    f(6, 4, 2, 2, 'K'); f(10, 4, 2, 2, 'K'); f(6, 4, 1, 1, 'B'); f(10, 4, 1, 1, 'B'); f(6, 5, 1, 1, 'B'); f(10, 5, 1, 1, 'B');
    f(8, 6, 2, 1, 'K'); f(7, 8, 1, 1, 'K'); f(9, 8, 1, 1, 'K'); f(11, 8, 1, 1, 'K');
    f(7, 3, 5, 1, 'R'); f(9, 2, 1, 1, 'R');
    // Hörner geschwungen nach außen und oben
    f(3, 3, 2, 3, 'N'); f(1, 1, 2, 3, 'N'); f(1, -1, 1, 2, 'N'); f(3, 5, 2, 1, 'a'); f(1, 3, 1, 1, 'a');
    f(14, 3, 2, 3, 'N'); f(16, 1, 2, 3, 'N'); f(17, -1, 1, 2, 'N'); f(14, 5, 2, 1, 'a'); f(17, 3, 1, 1, 'a');
    // blaues Geisterlicht: glühende Augenhöhlen, Rauchfaden steigt aus dem Schädel
    f(7, 4, 1, 1, 'G'); f(11, 4, 1, 1, 'G');
    f(9, 1, 2, 1, 'B'); f(10, 0, 1, 1, 'G'); f(9, -1, 1, 1, 'B'); f(10, -2, 2, 1, 'B'); f(12, -1, 1, 1, 'G');
    // angehängte Schädel an Schnüren
    f(4, 9, 1, 4, 'l'); schaedel(f, 3, 13); f(4, 14, 1, 1, 'B');
    f(13, 10, 1, 3, 'l'); schaedel(f, 12, 13); f(13, 14, 1, 1, 'B');

    // ---------- vorderer Arm, Faust am Stab ----------
    gelenk('armL'); f(15, 15, 4, 7, 'P'); f(15, 15, 1, 7, 'p'); f(15, 20, 4, 1, 'Q');
    f(11, 19, 5, 3, 'P'); f(11, 21, 5, 1, 'p');
    f(7, 18, 4, 4, 'O'); f(7, 20, 4, 1, 'o'); f(10, 18, 1, 4, 'o');

    // ---------- Moorwasser, Saum steht darin ----------
    gelenk('boden'); g(10, 38, 32, 2, 'X'); g(12, 38, 4, 1, 'x'); g(26, 39, 5, 1, 'x'); g(37, 38, 3, 1, 'x'); g(5, 39, 5, 1, 'X');
    // ---------- Geisterfunken ----------
    gelenk('funken'); f(1, 8, 1, 1, 'G'); f(41, 26, 1, 1, 'B'); f(43, 31, 1, 1, 'G'); f(44, 20, 1, 1, 'B');
  }
  var eintrag = { id: 'endboss_suempfe', name: 'Moorkönigin', region: 'Sümpfe (Endboss)', variante: 'A', W: 48, H: 40,
    farben: farben, draw: draw, notiz: 'Sumpf-Schamanin mit Kapuze, Goldkrone, Hörnerschädel-Stab mit Geisterlicht, Tränken und Schädeln' };
  if (typeof MONSTER !== 'undefined') {
    var i = MONSTER.findIndex(function (m) { return m.id === eintrag.id; });
    if (i >= 0) MONSTER[i] = eintrag; else MONSTER.push(eintrag);
  }
  ENDBOSS_MOORKOENIGIN = eintrag;
})();
if (typeof module !== 'undefined') module.exports = ENDBOSS_MOORKOENIGIN;
