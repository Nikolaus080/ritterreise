// Ritterreise – Endboss des Waldes: Orkhäuptling (neu gezeichnet 11.12., Leinwand 48 × 40 wie der Rote Drache)
// Wunsch Nikolaus 11.12., nach Vorbild (Ork-Kriegsherr): Haarknoten mit Knochennadeln, Hauer, geflochtener Bart,
// Fellmantel mit Stachel-Schulterpanzer, Knochen-Trophäen an Schnüren, linke Faust erhoben mit Seil und Wolfsschädel,
// rechte Hand hält ein großes gezacktes Hackbeil, Gürtel mit Schädelschnalle, Fellschurz, beschlagene Stiefel.
// Ersetzt den Eintrag endboss_wald aus monster.js, sobald diese Datei nach monster.js geladen wird (ohne require).
// Alle Hilfsnamen beginnen mit ork, damit nichts mit anderen Dateien kollidiert.

var ORK_FARBEN = {
  O: '#4F8A3E', o: '#356A2A', Q: '#7DBA62',              // Orkhaut, Schatten, Licht
  H: '#2A2420', h: '#4A3C32',                            // Haar, Haar hell
  E: '#FF5A4A', K: '#15181C', R: '#8E2F2A',              // Augenglut, Mund, Kriegsbemalung / Stoff
  T: '#F1EDE4', t: '#C9BFA8',                            // Knochen, Hauer
  F: '#8A6E4B', p: '#5C4630', U: '#B09470',              // Fell, Fellschatten, Fell hell
  A: '#7A5532', a: '#523720',                            // Leder
  M: '#A2ACB6', m: '#626C76', X: '#C9D1D8', W: '#F2F5F7', // Eisen, Schatten, Klinge, Schneide
  S: '#C2A36B', s: '#8A7040',                            // Seil
  Z: '#E0B64A'                                           // Gold (Häuptlingsschmuck)
};

function orkLinie(f, x0, y0, x1, y1, c, d) {
  d = d || 1;
  var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy;
  for (;;) { f(x0, y0, d, 1, c); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; } }
}

function orkhaeuptling(f) {
  var i, y;
  // ---------- Seil aus der erhobenen Faust, daran ein Wolfsschädel als Trophäe ----------
  gelenk('trophaee'); for (y = 4; y < 17; y++) f(4, y, 1, 1, y % 2 ? 'S' : 's');
  f(3, 8, 3, 2, 'S'); f(3, 9, 3, 1, 's');                 // Knoten
  f(1, 17, 7, 4, 'T'); f(2, 16, 5, 1, 'T'); f(2, 21, 5, 2, 't');
  f(2, 18, 2, 1, 'K'); f(5, 18, 2, 1, 'K'); f(4, 20, 1, 1, 'K');
  f(2, 22, 1, 1, 'K'); f(4, 22, 1, 1, 'K'); f(6, 22, 1, 1, 'K');
  f(2, 23, 1, 2, 'F'); f(4, 23, 1, 3, 'F'); f(6, 23, 1, 2, 'p');

  // ---------- Beine mit Lederwickeln, beschlagene Stiefel ----------
  gelenk('beine'); f(14, 28, 6, 7, 'O'); f(18, 28, 2, 7, 'o'); f(14, 29, 2, 2, 'Q');
  f(24, 28, 6, 7, 'O'); f(28, 28, 2, 7, 'o'); f(24, 29, 2, 2, 'Q');
  f(14, 32, 6, 1, 'a'); f(24, 32, 6, 1, 'a');
  f(12, 34, 8, 5, 'A'); f(24, 34, 8, 5, 'A'); f(12, 38, 8, 1, 'a'); f(24, 38, 8, 1, 'a');
  f(12, 34, 8, 1, 'U'); f(24, 34, 8, 1, 'U');
  f(13, 36, 3, 2, 'M'); f(25, 36, 3, 2, 'M'); f(13, 37, 3, 1, 'm'); f(25, 37, 3, 1, 'm');
  f(11, 37, 1, 1, 'X'); f(32, 37, 1, 1, 'X');             // Stiefeldornen

  // ---------- Fellschurz: kurzer Fellrock, vorn langer roter Latz ----------
  gelenk('rumpf'); f(13, 27, 18, 3, 'F'); f(27, 27, 4, 3, 'p'); f(15, 27, 1, 2, 'U'); f(25, 27, 1, 2, 'U');
  f(13, 30, 2, 1, 'F'); f(17, 30, 2, 1, 'F'); f(25, 30, 2, 1, 'F'); f(29, 30, 2, 1, 'p');
  f(20, 27, 4, 7, 'R'); f(21, 34, 2, 1, 'R'); f(23, 27, 1, 7, 'a');

  // ---------- nackter Oberkörper ----------
  f(13, 15, 19, 11, 'O'); f(28, 15, 4, 11, 'o');
  f(15, 17, 5, 3, 'Q'); f(22, 17, 4, 2, 'Q');            // Brustmuskeln im Licht
  f(14, 20, 6, 1, 'o'); f(21, 20, 6, 1, 'o'); f(20, 17, 1, 8, 'o');
  f(18, 22, 2, 1, 'o'); f(22, 22, 2, 1, 'o'); f(18, 24, 2, 1, 'o'); f(22, 24, 2, 1, 'o');
  // Kriegsbemalung: drei rote Striche quer über die Brust
  f(23, 18, 4, 1, 'R'); f(23, 21, 3, 1, 'R'); f(24, 23, 2, 1, 'R');

  // ---------- Gürtel mit Schädelschnalle und Trophäen ----------
  f(13, 25, 19, 3, 'A'); f(13, 27, 19, 1, 'a');
  f(19, 24, 5, 4, 'T'); f(20, 25, 1, 1, 'K'); f(22, 25, 1, 1, 'K'); f(20, 27, 3, 1, 't'); f(21, 27, 1, 1, 'K');
  f(15, 25, 1, 1, 'M'); f(27, 25, 1, 1, 'M'); f(30, 25, 1, 1, 'M');
  f(15, 28, 1, 4, 'T'); f(14, 31, 3, 1, 'T');            // Knochen am Gürtel

  // ---------- großes Hackbeil, schräg über die rechte Schulter erhoben ----------
  gelenk('waffe'); orkLinie(f, 34, 30, 44, 8, 'a', 2);                      // Stiel
  for (y = 12; y < 30; y += 3) f(Math.round(34 + (30 - y) * 10 / 22), y, 2, 1, 'A'); // Lederwicklung
  f(33, 30, 3, 2, 'M'); f(34, 32, 1, 1, 'X');              // Knauf
  // Klinge: breites gezacktes Blatt nach außen, helle Schneide rechts, Dorn nach innen
  f(40, 1, 7, 11, 'X'); f(39, 2, 1, 8, 'X'); f(40, 12, 5, 1, 'X');
  f(46, 1, 1, 11, 'W'); f(47, 3, 1, 7, 'W'); f(45, 12, 1, 1, 'W');
  f(40, 1, 7, 1, 'M'); f(39, 9, 1, 1, 'm'); f(40, 12, 3, 1, 'm');
  f(41, 0, 1, 1, 'M'); f(43, 0, 1, 1, 'M'); f(45, 0, 1, 1, 'M');   // Zacken am Rücken
  f(42, 4, 2, 2, 'K'); f(44, 8, 1, 2, 'R');               // Loch im Blatt, Blutfleck
  f(43, 7, 3, 2, 'M');                                    // Tülle
  f(37, 6, 2, 1, 'M'); f(36, 5, 1, 1, 'X');                // Dorn
  // rechter Arm (für uns rechts): Oberarm hängt, Unterarm greift den Stiel
  gelenk('armR'); f(32, 16, 5, 8, 'O'); f(35, 16, 2, 8, 'o'); f(32, 17, 2, 3, 'Q');
  f(33, 23, 5, 2, 'F'); f(33, 23, 5, 1, 'U');             // Fellmanschette
  f(35, 24, 5, 4, 'O'); f(38, 24, 2, 4, 'o'); f(35, 24, 3, 1, 'Q'); f(36, 26, 3, 1, 'o'); // Faust

  // ---------- Fellmantel über beiden Schultern ----------
  gelenk('rumpf'); f(10, 12, 25, 5, 'F'); f(9, 14, 4, 4, 'F'); f(11, 16, 6, 2, 'F');
  f(10, 12, 25, 1, 'U'); f(12, 13, 1, 3, 'U'); f(16, 13, 1, 2, 'U'); f(26, 13, 1, 2, 'p'); f(9, 17, 3, 1, 'p');
  for (i = 0; i < 4; i++) f(13 + i * 2, 17, 1, 1 + (i % 2), 'p');

  // ---------- Stachel-Schulterpanzer rechts ----------
  f(29, 11, 9, 6, 'M'); f(28, 13, 1, 4, 'M'); f(29, 16, 9, 1, 'm'); f(36, 12, 2, 5, 'm');
  f(29, 11, 9, 1, 'X'); f(31, 13, 1, 1, 'Z'); f(34, 13, 1, 1, 'Z');
  f(30, 8, 1, 3, 'T'); f(30, 7, 1, 1, 't');               // Stacheln aus Knochen
  f(33, 7, 1, 4, 'T'); f(33, 6, 1, 1, 't');
  f(36, 8, 1, 3, 'T'); f(37, 7, 1, 1, 't');

  // ---------- Knochen-Trophäen an einer Schnur über die linke Brust ----------
  orkLinie(f, 12, 16, 18, 20, 'S'); f(12, 18, 1, 3, 'T'); f(14, 19, 1, 3, 'T'); f(16, 20, 1, 3, 'T'); f(18, 21, 1, 2, 'Z');

  // ---------- Kopf ----------
  // Hals und Unterkiefer breit
  gelenk('kopf'); f(18, 13, 8, 3, 'O');
  f(17, 4, 10, 10, 'O'); f(18, 3, 8, 1, 'O'); f(25, 4, 2, 10, 'o');
  f(18, 4, 3, 2, 'Q');
  // spitze Ohren mit Goldringen
  f(14, 7, 3, 2, 'O'); f(13, 6, 1, 1, 'O'); f(15, 9, 2, 1, 'o'); f(14, 9, 1, 1, 'Z');
  f(27, 7, 3, 2, 'o'); f(30, 6, 1, 1, 'o'); f(28, 9, 1, 1, 'Z');
  // schwere Stirn, glühende Augen, breite Nase
  f(17, 7, 10, 1, 'o'); f(18, 8, 3, 1, 'E'); f(23, 8, 2, 1, 'E'); f(18, 8, 1, 1, 'K');
  f(20, 6, 1, 1, 'R'); f(23, 6, 1, 1, 'R');             // Bemalung über den Augen
  f(21, 9, 2, 2, 'o'); f(20, 10, 1, 1, 'o');
  // Unterbiss mit großen Hauern
  f(18, 12, 8, 1, 'K'); f(19, 11, 1, 1, 'K'); f(24, 11, 1, 1, 'K');
  f(18, 10, 1, 2, 'T'); f(24, 10, 1, 2, 'T'); f(18, 9, 1, 1, 't'); f(24, 9, 1, 1, 't');
  f(18, 13, 8, 1, 'O'); f(25, 13, 1, 1, 'o');
  // geflochtener Bart mit Knochenperlen, zwei Zöpfe
  f(19, 14, 6, 2, 'h'); f(20, 16, 4, 1, 'h'); f(19, 14, 1, 2, 'H'); f(24, 14, 1, 2, 'H');
  f(20, 17, 1, 3, 'h'); f(23, 17, 1, 3, 'h'); f(20, 18, 1, 1, 'T'); f(23, 18, 1, 1, 'T');
  f(20, 20, 1, 1, 'Z'); f(23, 20, 1, 1, 'Z'); f(21, 15, 2, 1, 'H');
  // Haarknoten oben mit Knochennadeln, seitlich geschoren
  f(20, 0, 4, 4, 'H'); f(19, 2, 6, 2, 'H'); f(21, 0, 1, 3, 'h'); f(19, 3, 6, 1, 'Z');
  f(17, 1, 3, 1, 'T'); f(16, 0, 1, 1, 't'); f(24, 1, 3, 1, 'T'); f(27, 0, 1, 1, 't');
  f(17, 4, 1, 3, 'H'); f(26, 4, 1, 3, 'H');               // seitliche Zöpfe am Kopf
  f(16, 5, 1, 5, 'H'); f(16, 10, 1, 1, 'T');

  // ---------- linker Arm erhoben, Faust hält das Seil ----------
  gelenk('armL'); f(9, 9, 5, 8, 'O'); f(9, 9, 1, 8, 'o'); f(11, 10, 2, 3, 'Q');                 // Oberarm
  f(6, 4, 5, 6, 'O'); f(6, 4, 1, 6, 'o'); f(6, 6, 5, 3, 'A'); f(6, 7, 5, 1, 'a'); // Unterarm mit Lederschiene
  f(7, 6, 1, 1, 'M'); f(9, 6, 1, 1, 'M');
  f(5, 0, 6, 4, 'O'); f(5, 0, 6, 1, 'Q'); f(5, 2, 5, 1, 'o'); f(5, 3, 1, 1, 'o'); // Faust
  f(4, 1, 1, 3, 'S'); f(4, 0, 1, 1, 's');                  // Seil durch die Faust
}

var ORKHAEUPTLING = { id: 'endboss_wald', name: 'Orkhäuptling', region: 'Wald (Endboss)', variante: 'A', W: 48, H: 40,
  farben: ORK_FARBEN, draw: orkhaeuptling,
  notiz: 'neu 11.12.: Ork-Kriegsherr mit Haarknoten, Hauern, Stachel-Schulterpanzer, Wolfsschädel am Seil und Hackbeil' };

// in die Monsterliste einhängen (ersetzt den alten Ork-Hauptmann mit Krone)
if (typeof MONSTER !== 'undefined') {
  var orkStelle = MONSTER.map(function (m) { return m.id; }).indexOf('endboss_wald');
  if (orkStelle >= 0) MONSTER[orkStelle] = ORKHAEUPTLING; else MONSTER.push(ORKHAEUPTLING);
}

if (typeof module !== 'undefined') module.exports = { ORKHAEUPTLING: ORKHAEUPTLING, endboss_wald: orkhaeuptling };
