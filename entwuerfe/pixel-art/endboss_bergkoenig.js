// Ritterreise – Endboss des Gebirges: Bergkönig (neu gezeichnet 11.12., Leinwand 48 × 40 wie die anderen neuen Endbosse)
// Vorbild von Nikolaus (11.12.): massiger Bergtroll in Plattenschuppen-Rüstung, Spitzhelm mit Nieten, Spitzohren, Hauer,
// Kettenhemd an den Schultern, Stachel-Schulterpanzer, Totenkopf-Medaillons, rundes Gürtelschild mit Zackenfratze,
// Schädel am Gürtel, Fellmanschetten mit Stacheln, gewickelte Beine, schwere Stiefel, großes Horn über der Schulter.
// Goldspitze am Helm und goldene Medaillons zeigen den König. Schaut leicht nach links wie alle Monster.
// Ersetzt den Eintrag endboss_gebirge aus monster.js, sobald diese Datei nach monster.js geladen wird.

var BERGKOENIG = (function () {
  var farben = {
    S: '#7F8E63', s: '#5B6945', d: '#3E4A2E',                     // graugrüne Trollhaut
    H: '#8A9098', h: '#5C626A', i: '#C6CBD1',                     // Helm
    Z: '#E0B64A', z: '#A8781E',                                   // Gold
    P: '#8F877A', p: '#625B51', q: '#36312B',                     // Plattenschuppen
    C: '#A6ABB1', c: '#6B7077',                                   // Kettenhemd
    F: '#7A6450', f: '#52412F',                                   // Fell
    T: '#EDE6D2', t: '#B9B09A',                                   // Zähne, Horn, Knochen
    E: '#FFC23A', N: '#15181C', K: '#2A1A1A', M: '#7A2A24',                     // Augen, Maul
    L: '#6B4423', l: '#4A2E18',                                   // Leder
    W: '#B8A888', w: '#8E7F62',                                   // Wickel
    B: '#5A4632', b: '#3A2C1E',                                   // Stiefel
    X: '#D5DADF', x: '#9AA0A6'                                    // Stacheln
  };

  function draw(f) {
    var x, y, i;
    // ---------- großes Horn hinter der linken Schulter ----------
    gelenk('rumpf'); f(11, 10, 4, 4, 'T'); f(9, 8, 4, 4, 'T'); f(7, 6, 4, 3, 'T'); f(5, 4, 4, 3, 'T'); f(4, 2, 3, 3, 'T'); f(3, 0, 2, 2, 'T'); f(4, -1, 1, 1, 'T');
    f(11, 13, 4, 1, 't'); f(9, 11, 3, 1, 't'); f(7, 8, 3, 1, 't'); f(5, 6, 3, 1, 't'); f(4, 4, 2, 1, 't');
    f(12, 10, 1, 1, 't'); f(10, 8, 1, 1, 't'); f(8, 6, 1, 1, 't'); f(6, 4, 1, 1, 't');

    // ---------- drei Stacheln auf der rechten Schulter ----------
    f(34, 5, 2, 5, 'X'); f(34, 3, 1, 2, 'X'); f(35, 5, 1, 5, 'x');
    f(37, 4, 2, 6, 'X'); f(38, 1, 1, 3, 'x'); f(38, 4, 1, 6, 'x');
    f(40, 5, 2, 5, 'X'); f(41, 2, 1, 3, 'x'); f(41, 5, 1, 5, 'x');

    // ---------- Beine: Wickel mit Zacken, Stiefel ----------
    gelenk('beine'); f(17, 31, 6, 5, 'W'); f(26, 31, 6, 5, 'w');
    for (i = 0; i < 3; i++) { f(17 + i * 2, 33, 1, 1, 'w'); f(18 + i * 2, 34, 1, 1, 'w'); f(26 + i * 2, 33, 1, 1, 'q'); f(27 + i * 2, 34, 1, 1, 'q'); }
    f(17, 31, 6, 1, 'S'); f(26, 31, 6, 1, 's');
    f(15, 35, 9, 4, 'B'); f(15, 38, 9, 1, 'b'); f(15, 35, 9, 1, 'F');
    f(25, 35, 9, 4, 'b'); f(26, 35, 7, 1, 'f');
    f(15, 37, 1, 1, 'b'); f(17, 38, 1, 1, 'B'); f(19, 38, 1, 1, 'B');

    // ---------- Rumpf: Plattenschuppen ----------
    gelenk('rumpf'); f(14, 14, 20, 17, 'P'); f(30, 14, 4, 17, 'p');
    for (y = 15; y < 31; y += 2) {
      f(14, y, 20, 1, 'q');
      for (x = 14 + ((y >> 1) % 2) * 2; x < 34; x += 4) f(x, y - 1, 1, 1, 'q');
    }
    f(14, 30, 20, 1, 'p');
    for (x = 14; x < 34; x += 2) f(x, 31, 1, 1, x < 30 ? 'P' : 'p');   // ausgefranster Saum
    // Fellschurz zwischen den Beinen
    f(22, 31, 4, 3, 'f'); f(23, 34, 2, 1, 'f');

    // ---------- Gürtel, Schädel, Rundschild mit Zackenfratze ----------
    f(14, 24, 20, 2, 'L'); f(14, 25, 20, 1, 'l');
    // Schädel links und rechts
    f(15, 26, 3, 3, 'T'); f(15, 27, 1, 1, 'K'); f(17, 27, 1, 1, 'K'); f(16, 29, 1, 1, 't');
    f(30, 26, 3, 3, 't'); f(30, 27, 1, 1, 'K'); f(32, 27, 1, 1, 'K'); f(31, 29, 1, 1, 'p');
    // Rundschild
    f(20, 21, 8, 8, 'P'); f(19, 22, 10, 6, 'P'); f(21, 20, 6, 10, 'P');
    f(21, 20, 6, 1, 'Z'); f(21, 29, 6, 1, 'z'); f(19, 22, 1, 6, 'Z'); f(28, 22, 1, 6, 'z'); f(20, 21, 1, 1, 'Z'); f(27, 21, 1, 1, 'Z'); f(20, 28, 1, 1, 'z'); f(27, 28, 1, 1, 'z');
    f(21, 23, 2, 1, 'q'); f(25, 23, 2, 1, 'q'); f(22, 24, 1, 1, 'q'); f(25, 24, 1, 1, 'q');           // böse Augen
    f(21, 26, 6, 2, 'q'); f(21, 26, 1, 1, 'T'); f(23, 26, 1, 1, 'T'); f(25, 26, 1, 1, 'T'); f(22, 27, 1, 1, 'T'); f(24, 27, 1, 1, 'T'); f(26, 27, 1, 1, 'T');
    // Hauer-Anhänger unter dem Schild
    f(22, 30, 1, 3, 'T'); f(25, 30, 1, 3, 't'); f(23, 32, 1, 1, 'T');

    // ---------- Schultern: Kettenhemd, Fell rechts ----------
    f(9, 13, 9, 7, 'C'); f(31, 13, 9, 7, 'c');
    for (y = 13; y < 20; y++) for (x = 9 + (y % 2); x < 18; x += 2) f(x, y, 1, 1, 'c');
    for (y = 13; y < 20; y++) for (x = 31 + (y % 2); x < 40; x += 2) f(x, y, 1, 1, 'h');
    // linke Plattenschulter, gewölbt, mit Nieten
    f(10, 10, 7, 1, 'P'); f(9, 11, 9, 3, 'P'); f(8, 12, 1, 2, 'p'); f(9, 14, 9, 1, 'p');
    f(10, 11, 2, 1, 'i'); f(10, 12, 1, 1, 'i'); f(12, 13, 1, 1, 'i'); f(15, 13, 1, 1, 'i'); f(16, 11, 1, 2, 'p');
    // rechte Schulter: Fellwulst mit Stachelplatte
    f(33, 9, 9, 2, 'P'); f(34, 9, 7, 1, 'i'); f(41, 9, 1, 2, 'p');
    f(31, 11, 13, 2, 'F'); f(32, 13, 11, 1, 'F'); f(30, 12, 1, 1, 'F');
    for (i = 0; i < 6; i++) f(32 + i * 2, 14, 1, 1, 'f');
    f(33, 12, 1, 1, 'f'); f(36, 11, 1, 1, 'f'); f(39, 12, 1, 1, 'f'); f(42, 11, 1, 1, 'f');

    // ---------- Goldene Totenkopf-Medaillons ----------
    function medaillon(mx, my) {
      f(mx, my + 1, 5, 3, 'Z'); f(mx + 1, my, 3, 5, 'Z'); f(mx + 1, my + 4, 3, 1, 'z'); f(mx + 4, my + 1, 1, 3, 'z');
      f(mx + 1, my + 1, 3, 2, 'T'); f(mx + 1, my + 2, 1, 1, 'K'); f(mx + 3, my + 2, 1, 1, 'K'); f(mx + 2, my + 3, 1, 1, 't');
    }
    medaillon(15, 15); medaillon(28, 15);
    // Zopf mit Knochenperlen vom linken Medaillon
    f(16, 20, 1, 3, 'L'); f(16, 21, 1, 1, 'T'); f(17, 22, 1, 1, 'L');

    // ---------- Arme (dunkle Fuge zum Rumpf, damit sie sich abheben) ----------
    f(13, 18, 1, 15, 'N'); f(34, 18, 1, 15, 'N');
    // linker Arm: kräftiger Oberarm, Fellmanschette mit Stacheln, Faust
    gelenk('armL'); f(7, 18, 6, 4, 'S'); f(7, 18, 1, 4, 's'); f(10, 19, 2, 1, 's');
    f(6, 21, 7, 5, 'L'); f(6, 21, 7, 1, 'F'); f(6, 25, 7, 1, 'F'); f(6, 23, 7, 1, 'l');
    f(7, 22, 1, 1, 'X'); f(9, 24, 1, 1, 'X'); f(11, 22, 1, 1, 'X');
    f(4, 23, 2, 1, 'X'); f(3, 23, 1, 1, 'x');
    f(6, 26, 7, 6, 'S'); f(6, 26, 1, 6, 's'); f(6, 31, 7, 1, 's');
    f(7, 28, 1, 2, 'd'); f(9, 28, 1, 2, 'd'); f(11, 28, 1, 2, 'd'); f(12, 26, 1, 4, 's');
    // rechter Arm
    gelenk('armR'); f(35, 18, 6, 4, 's'); f(40, 18, 1, 4, 'd'); f(36, 19, 2, 1, 'd');
    f(35, 21, 7, 5, 'l'); f(35, 21, 7, 1, 'f'); f(35, 25, 7, 1, 'f'); f(35, 23, 7, 1, 'q');
    f(36, 22, 1, 1, 'x'); f(38, 24, 1, 1, 'x'); f(40, 22, 1, 1, 'x');
    f(42, 23, 2, 1, 'x'); f(44, 23, 1, 1, 'x');
    f(35, 26, 7, 6, 's'); f(41, 26, 1, 6, 'd'); f(35, 31, 7, 1, 'd');
    f(36, 28, 1, 2, 'd'); f(38, 28, 1, 2, 'd'); f(40, 28, 1, 2, 'd');

    // ---------- Kopf ----------
    // Ohren (spitz, nach außen)
    gelenk('kopf'); f(14, 8, 3, 2, 'S'); f(12, 7, 2, 2, 'S'); f(11, 6, 1, 1, 'S'); f(13, 9, 4, 1, 'd'); f(16, 8, 1, 1, 's');
    f(31, 8, 3, 2, 's'); f(34, 7, 2, 2, 's'); f(36, 6, 1, 1, 's'); f(31, 9, 4, 1, 'd'); f(31, 8, 1, 1, 'd');
    // Gesicht
    f(17, 6, 14, 9, 'S'); f(27, 6, 4, 9, 's'); f(16, 10, 16, 5, 'S'); f(28, 10, 4, 5, 's');
    f(18, 15, 12, 1, 'S'); f(26, 15, 4, 1, 's');
    // Zornbrauen und Augen
    f(18, 8, 4, 1, 'd'); f(25, 8, 4, 1, 'd'); f(21, 9, 1, 1, 'd'); f(25, 9, 1, 1, 'd');
    f(19, 9, 2, 1, 'E'); f(26, 9, 2, 1, 'E');
    // Nase mit Ring
    f(22, 10, 3, 2, 's'); f(22, 11, 1, 1, 'd'); f(24, 11, 1, 1, 'd'); f(23, 12, 1, 1, 'Z');
    // Maul mit Unterbiss und Hauern
    f(18, 13, 11, 2, 'K'); f(20, 14, 7, 1, 'M');
    f(19, 13, 1, 1, 'T'); f(21, 13, 1, 1, 'T'); f(23, 13, 1, 1, 'T'); f(25, 13, 1, 1, 'T'); f(27, 13, 1, 1, 'T');
    f(18, 11, 2, 3, 'T'); f(18, 11, 1, 1, 't'); f(27, 11, 2, 3, 't'); f(28, 11, 1, 1, 'T');  // große Hauer
    f(17, 15, 13, 1, 's');                                              // Kinn

    // ---------- Spitzhelm mit Nieten und Goldspitze ----------
    f(23, 1, 2, 1, 'H'); f(22, 2, 4, 1, 'H'); f(21, 3, 6, 1, 'H'); f(20, 4, 8, 1, 'H'); f(19, 5, 10, 1, 'H');
    f(24, 1, 1, 1, 'h'); f(24, 2, 2, 1, 'h'); f(25, 3, 2, 1, 'h'); f(25, 4, 3, 1, 'h'); f(26, 5, 3, 1, 'h');
    f(22, 3, 1, 1, 'i'); f(21, 4, 1, 1, 'i'); f(20, 5, 1, 1, 'i');
    f(17, 6, 14, 2, 'h'); f(17, 6, 14, 1, 'H');
    for (x = 18; x < 31; x += 3) f(x, 7, 1, 1, 'i');                  // Nieten am Rand
    f(23, -1, 1, 2, 'Z'); f(24, 0, 1, 1, 'z');                        // Goldspitze
    f(23, 8, 2, 2, 'h'); f(23, 8, 1, 2, 'H');                         // Nasenschutz
  }

  var eintrag = { id: 'endboss_gebirge', name: 'Bergkönig', region: 'Gebirge (Endboss)', variante: 'A', W: 48, H: 40,
    farben: farben, draw: draw, notiz: 'Bergtroll in Plattenschuppen-Rüstung mit Spitzhelm, Hauern, Stachelschulter, Horn und Gürtelschild' };
  if (typeof MONSTER !== 'undefined') {
    var stelle = MONSTER.findIndex(function (m) { return m.id === eintrag.id; });
    if (stelle >= 0) MONSTER[stelle] = eintrag; else MONSTER.push(eintrag);
  }
  return eintrag;
})();

if (typeof module !== 'undefined') module.exports = BERGKOENIG;
