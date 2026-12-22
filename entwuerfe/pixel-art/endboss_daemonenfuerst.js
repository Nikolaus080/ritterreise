// Ritterreise – Endboss der Unterwelt: Dämonenfürst (48 × 40), neu gezeichnet am 11.12. nach Nikolaus' Vorbild.
// Klar abgehoben vom Elite-Dämon (rote Haut, kleine Flügel, Bocksbeine, Feuerball):
// dunkle, schiefergrüne Haut, riesige rote Fledermausflügel über die ganze Breite, hohe Lyra-Hörner mit
// Knochenkrone, glühende Augen und Grinsen, Lendentuch in Fetzen, schwebt über einer Feuersäule.
// Ersetzt den Eintrag 'endboss_unterwelt' aus monster.js (gleiche id), alles in einer Kapsel,
// damit sich nichts mit monster.js oder den anderen endboss_*.js beißt.
var ENDBOSS_DAEMONENFUERST = (function () {
  var LISTE = typeof MONSTER !== 'undefined' ? MONSTER : require('./monster.js').MONSTER;
  var W = 48, H = 40;

  var farben = {
    K: '#3A4A45', k: '#25302D', h: '#5A6E66',                // Haut: dunkel schiefergrün
    W: '#C8402E', w: '#8E2A22', V: '#EE7A3A', v: '#F6A54A',  // Flughaut: rot, Falten, Glut
    B: '#3A1A16',                                             // Flügelknochen
    H: '#4A403A', J: '#A8998A',                               // Hörner, Knochenspitzen und Krallen
    E: '#FFB23A', G: '#FFF2B0', T: '#F1EDE4', M: '#6E1F1A',  // Augen, Glut, Zähne, Rachen
    L: '#4E4842', l: '#302C28', Z: '#C99A3E',                 // Lendentuch, Falten, Gürtelschnalle
    R: '#C8402E', F: '#E8742E', f: '#F2A23A', g: '#FFE08A'    // Flammen von außen nach innen
  };

  // Spiegeln an der Mittelachse (zwischen x 23 und 24): alles links zeichnen, rechts entsteht von selbst
  function spiegel(f) {
    return function (x, y, w, h, c) { f(x, y, w, h, c); f(W - x - w, y, w, h, c); };
  }
  function linie(f, x0, y0, x1, y1, c) {
    var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (var i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, c);
  }
  function innen(px, py, pts) { // Punkt-in-Polygon (Strahl nach rechts)
    var drin = false;
    for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      var xi = pts[i][0], yi = pts[i][1], xj = pts[j][0], yj = pts[j][1];
      if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) drin = !drin;
    }
    return drin;
  }
  function flaeche(f, pts, c) {
    for (var y = 0; y < H; y++) for (var x = 0; x < W / 2; x++) if (innen(x + 0.5, y + 0.5, pts)) f(x, y, 1, 1, c);
  }

  // Linker Flügel: Schulter → Handgelenk → Spitze, Finger fächern nach unten, Flughaut dazwischen eingebuchtet
  var GELENK = [9, 4], SPITZE = [1, 0], SCHULTER = [19, 14];
  var FINGER = [[0, 12], [1, 22], [6, 29], [12, 28], [17, 28]];
  function fluegel(f) {
    gelenk('fluegel'); var pts = [SPITZE, GELENK, SCHULTER, [19, 27]];
    var enden = FINGER.slice().reverse(); // von innen nach außen
    var vorher = [19, 27];
    enden.forEach(function (e) {
      var mx = (vorher[0] + e[0]) / 2, my = (vorher[1] + e[1]) / 2;
      pts.push([Math.round(mx + (GELENK[0] - mx) * 0.22), Math.round(my + (GELENK[1] - my) * 0.22)]);
      pts.push(e); vorher = e;
    });
    pts.push([3, 6]);
    flaeche(f, pts, 'W');
    // Glut und Falten in der Flughaut
    flaeche(f, [[8, 8], [4, 13], [5, 18], [9, 13]], 'V');
    flaeche(f, [[11, 10], [9, 18], [10, 22], [13, 15]], 'V');
    flaeche(f, [[14, 13], [14, 19], [16, 17]], 'V');
    f(6, 12, 1, 2, 'v'); f(10, 15, 1, 2, 'v'); f(4, 17, 1, 1, 'v');
    linie(f, 9, 6, 2, 20, 'w'); linie(f, 10, 7, 8, 25, 'w'); linie(f, 11, 6, 15, 21, 'w');
    // Knochen: Vorderkante doppelt, Finger einfach, Daumenkralle am Gelenk
    linie(f, SCHULTER[0], SCHULTER[1], GELENK[0], GELENK[1], 'B'); linie(f, SCHULTER[0], SCHULTER[1] - 1, GELENK[0], GELENK[1] - 1, 'B');
    linie(f, GELENK[0], GELENK[1], SPITZE[0], SPITZE[1], 'B');
    FINGER.forEach(function (e) { linie(f, GELENK[0], GELENK[1], e[0], e[1], 'B'); });
    f(9, 2, 1, 2, 'J'); f(8, 1, 1, 1, 'J'); f(0, 0, 1, 1, 'J');
  }

  function flammen(f) { // Feuersäule unter ihm: verschluckt die Beine, Mitte am höchsten
    gelenk('flammen'); var hoehe = [1, 2, 2, 3, 2, 4, 3, 5, 4, 6, 5, 7, 6, 8, 7, 9]; // x 8 … 23
    for (var i = 0; i < hoehe.length; i++) {
      var x = 8 + i, h = hoehe[i], y0 = H - h;
      f(x, y0, 1, h, 'R');
      if (h > 2) f(x, y0 + 1, 1, h - 1, 'F');
      if (h > 4) f(x, y0 + 3, 1, h - 3, 'f');
      if (h > 6) f(x, y0 + 5, 1, h - 5, 'g');
    }
    // Zungen, die abreißen
    f(12, 34, 1, 1, 'F'); f(16, 32, 1, 1, 'R'); f(19, 30, 1, 1, 'F');
    // kleine Flammen an den Flügelspitzen
    gelenk('fluegel'); f(1, 2, 1, 2, 'F'); f(2, 3, 1, 1, 'f'); f(0, 4, 1, 1, 'R');
  }

  function koerper(f) {
    // Hörner: zwei hohe Lyra-Hörner (erst nach außen, oben wieder nach innen) und eine Knochenkrone
    gelenk('kopf'); f(20, 7, 2, 2, 'H'); f(19, 5, 2, 2, 'H'); f(18, 3, 2, 2, 'H'); f(18, 1, 2, 2, 'H'); f(19, 0, 2, 1, 'J');
    f(19, 6, 1, 1, 'J'); f(18, 4, 1, 1, 'J'); f(18, 2, 1, 1, 'J');
    f(22, 6, 1, 2, 'J'); f(23, 5, 1, 3, 'J');
    // Kopf: langes, schmales Gesicht mit spitzen Ohren
    f(20, 8, 4, 8, 'K'); f(21, 16, 3, 1, 'K'); f(20, 9, 1, 7, 'k');
    f(18, 10, 2, 1, 'K'); f(17, 9, 1, 1, 'K');
    f(21, 10, 3, 1, 'k'); f(21, 11, 2, 1, 'E'); f(22, 11, 1, 1, 'G'); f(23, 12, 1, 2, 'k');
    f(21, 14, 3, 1, 'M'); f(21, 14, 1, 1, 'T'); f(23, 14, 1, 1, 'T'); f(22, 15, 1, 1, 'T');
    // Hals, Schultern, V-förmiger Oberkörper, schmale Taille
    gelenk('rumpf'); f(22, 17, 2, 1, 'k');
    f(15, 18, 9, 2, 'K'); f(19, 20, 5, 4, 'K'); f(20, 24, 4, 4, 'K');
    f(19, 18, 3, 2, 'h'); f(15, 18, 2, 1, 'h');
    f(20, 20, 4, 1, 'k'); f(23, 19, 1, 8, 'k'); f(21, 22, 2, 1, 'k'); f(21, 24, 2, 1, 'k'); f(19, 21, 1, 3, 'k');
    // Arme hängen frei neben dem Körper, lange Krallen
    gelenk('arme'); f(14, 20, 2, 5, 'K'); f(14, 20, 1, 5, 'k');
    f(13, 25, 2, 5, 'K'); f(13, 25, 1, 5, 'k');
    f(12, 30, 3, 2, 'K'); f(12, 32, 1, 2, 'J'); f(13, 32, 1, 3, 'J'); f(14, 32, 1, 2, 'J');
    // Lendentuch in Fetzen, Gürtel mit Schnalle
    gelenk('rumpf'); f(19, 27, 5, 1, 'l'); f(23, 27, 1, 1, 'Z');
    f(20, 28, 4, 5, 'L'); f(21, 33, 3, 3, 'L'); f(22, 36, 2, 1, 'L');
    f(21, 29, 1, 6, 'l'); f(23, 30, 1, 7, 'l');
    // Beine, die im Feuer verschwinden
    f(18, 28, 2, 6, 'K'); f(18, 28, 1, 6, 'k'); f(19, 34, 1, 2, 'K');
  }

  function draw(f) {
    var s = spiegel(f);
    fluegel(s);
    koerper(s);
    flammen(s);
  }

  var eintrag = { id: 'endboss_unterwelt', name: 'Dämonenfürst', region: 'Unterwelt (Endboss)', variante: 'A', W: W, H: H,
    farben: farben, draw: draw, notiz: 'neu 11.12.: riesige rote Flügel, Lyra-Hörner, dunkle Haut, schwebt über Flammen' };
  var i = -1; LISTE.forEach(function (m, j) { if (m.id === eintrag.id) i = j; });
  if (i >= 0) LISTE[i] = eintrag; else LISTE.push(eintrag);
  return eintrag;
})();
if (typeof module !== 'undefined') module.exports = { ENDBOSS_DAEMONENFUERST: ENDBOSS_DAEMONENFUERST };
