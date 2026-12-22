// Ritterreise – Endboss der Eislande: Frostriese (neu gezeichnet 11.12., Leinwand 48 × 40 wie der Rote Drache)
// Wunsch Nikolaus 11.12.: kein Yeti mehr, sondern ein Riese nach Vorbild: Hörnerhelm, langer Bart, Fellschultern,
// Schuppenpanzer, Seilwicklungen an den Armen, große Doppelaxt tief vor dem Körper. Schaut nach links wie alle Monster.
// Ersetzt den Eintrag endboss_eis aus monster.js, sobald diese Datei nach monster.js geladen wird.
// Alle Hilfsfunktionen beginnen mit fr, damit nichts mit anderen Dateien kollidiert.

function frLinie(f, x0, y0, x1, y1, c, d) {
  d = d || 1;
  var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy;
  for (;;) { f(x0, y0, d, d, c); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; } }
}
// Form in gedrehten Koordinaten: u entlang des Axtstiels, v quer dazu; farbe(u, v) gibt Farbzeichen oder null
function frForm(f, cx, cy, dx, dy, r, farbe) {
  var l = Math.sqrt(dx * dx + dy * dy); dx /= l; dy /= l;
  for (var y = Math.floor(cy - r); y <= cy + r; y++) for (var x = Math.floor(cx - r); x <= cx + r; x++) {
    var px = x + 0.5 - cx, py = y + 0.5 - cy, u = px * dx + py * dy, v = -px * dy + py * dx, c = farbe(u, v);
    if (c) f(x, y, 1, 1, c);
  }
}
// Doppelaxt-Kopf: zwei geschwungene Blätter quer zum Stiel, Schneide hell, eine Kerbe im Blatt
function frAxtkopf(f, cx, cy) {
  // Stiel läuft schräg nach oben rechts (45°), so bleiben beide Blätter im Pixelraster spiegelgleich
  frForm(f, cx, cy, 1, -1, 12, function (u, v) {
    var a = Math.abs(v), au = Math.abs(u);
    if (a < 2) return au < 2.3 ? (au < 0.8 ? 'X' : 'x') : null;      // Tülle um den Stiel
    var halb = 1.1 + Math.pow(Math.max(0, a - 3.3), 1.6) * 0.36;      // schmaler Hals, dann ausgestellt
    var rand = 10.6 - u * u / 20;                                      // gewölbte Schneide
    if (au > halb || a > rand) return null;
    if (a > rand - 1.4) return 'Y';
    if (au > halb - 1) return 'x';
    return 'X';
  });
}

var FROSTRIESE_FARBEN = {
  H: '#8B959F', h: '#5F6A76', i: '#C9D1D8',                     // Helm
  N: '#E9E2CF', n: '#B9B09A',                                   // Hörner
  S: '#9EC3DA', s: '#6F98B8',                                   // frostblaue Haut
  E: '#E8FCFF', k: '#2E4A78', K: '#15181C', T: '#F1EDE4', Q: '#3A2A3E',       // Augen, Maul, Zähne
  W: '#F2F6F8', w: '#C4D2DC', v: '#97AABB',                     // Bart
  F: '#7A6450', f: '#52412F', g: '#9C8668',                     // Fell
  M: '#7E8C9A', m: '#56626E',                                   // Schuppenpanzer
  L: '#6B4423', l: '#4A2E18', R: '#C2AC82', r: '#8E7A56',       // Leder, Seile
  P: '#34496A', p: '#22324C', B: '#4A3A2A', b: '#2E2418',       // Hose, Stiefel
  X: '#BFD9E6', x: '#7F9CB0', Y: '#F2FBFF',                     // Axtblatt
  A: '#7A5532', a: '#523720', G: '#BFF0FF'                      // Axtstiel, Frostfunken
};

function frostriese(f) {
  var i, x, y;
  // ---------- hinten: Fellumhang ----------
  gelenk('rumpf'); f(31, 13, 8, 20, 'f'); f(34, 32, 5, 2, 'f');

  // ---------- Beine, Fellwickel, Stiefel ----------
  gelenk('beine'); f(18, 28, 6, 8, 'P'); f(22, 28, 2, 8, 'p');
  f(28, 28, 6, 8, 'p');
  f(17, 31, 8, 4, 'g'); f(17, 31, 8, 1, 'F'); f(19, 33, 1, 2, 'F'); f(22, 32, 1, 2, 'F');
  f(27, 31, 8, 4, 'F'); f(27, 31, 8, 1, 'f'); f(29, 33, 1, 2, 'f'); f(32, 32, 1, 2, 'f');
  f(15, 35, 10, 4, 'B'); f(15, 38, 10, 1, 'b');
  f(26, 35, 10, 4, 'b'); f(27, 35, 8, 1, 'B');

  // ---------- Rumpf: Schuppenpanzer, Gürtel mit Seil, Lendenschurz ----------
  gelenk('rumpf'); f(15, 14, 20, 11, 'M'); f(31, 14, 4, 11, 'm');
  for (y = 15; y < 24; y += 2) for (x = 15 + ((y >> 1) % 2); x < 35; x += 2) f(x, y, 1, 1, 'm');
  f(15, 23, 20, 3, 'L'); f(15, 23, 20, 1, 'R'); f(15, 25, 20, 1, 'r');
  f(23, 23, 4, 3, 'r'); f(24, 24, 2, 1, 'i');
  f(16, 26, 18, 2, 'L'); f(16, 27, 18, 1, 'l'); f(19, 28, 3, 2, 'L'); f(28, 28, 3, 2, 'l');

  // ---------- Fellschultern ----------
  f(12, 11, 27, 5, 'F'); f(11, 13, 3, 3, 'F'); f(31, 11, 8, 5, 'f'); f(38, 12, 2, 4, 'f');
  f(13, 10, 6, 1, 'g'); f(30, 10, 7, 1, 'F');
  for (i = 0; i < 7; i++) f(12 + i * 4, 16, 2, 1, i < 5 ? 'F' : 'f');
  f(14, 12, 2, 1, 'g'); f(12, 14, 2, 1, 'g'); f(33, 12, 2, 1, 'F'); f(36, 14, 2, 1, 'F');

  // ---------- hinterer Arm: Seilwicklung, Faust oben am Stiel ----------
  gelenk('waffe'); f(36, 11, 4, 6, 'S'); f(38, 11, 2, 6, 's'); f(36, 13, 4, 1, 'R'); f(36, 15, 4, 1, 'r');
  f(34, 7, 4, 5, 'S'); f(37, 7, 1, 5, 's'); f(34, 9, 4, 1, 'R');

  // ---------- Axtstiel (vor dem Körper, hinter dem Bart, von unten links nach oben rechts) ----------
  frLinie(f, 9, 30, 36, 3, 'A', 2);
  frLinie(f, 10, 31, 37, 4, 'a');
  f(36, 1, 3, 3, 'x'); f(37, 1, 1, 1, 'X');                   // Knauf
  for (i = 0; i < 3; i++) f(27 + i * 2, 11 - i * 2, 2, 1, 'R'); // Lederwicklung

  // ---------- Bart: lang über die Brust, Spitze mit Seil gebunden ----------
  gelenk('kopf'); f(16, 11, 13, 9, 'W'); f(17, 20, 11, 2, 'W'); f(18, 22, 9, 1, 'W'); f(19, 23, 7, 1, 'w');
  f(26, 11, 3, 11, 'w'); f(25, 22, 2, 1, 'w');
  f(20, 24, 4, 1, 'R'); f(20, 25, 4, 2, 'W'); f(21, 27, 2, 1, 'w'); f(23, 25, 1, 2, 'w');
  f(18, 15, 1, 4, 'w'); f(21, 16, 1, 5, 'v'); f(24, 15, 1, 5, 'v'); f(19, 20, 1, 2, 'v'); f(23, 21, 1, 1, 'v');

  // ---------- Gesicht (nach links gewandt) ----------
  f(18, 6, 10, 5, 'S'); f(25, 6, 3, 5, 's'); f(17, 8, 1, 2, 'S');
  f(27, 7, 2, 3, 's');                                        // Ohr
  f(18, 7, 3, 1, 'k'); f(23, 7, 3, 1, 'k'); f(20, 8, 1, 1, 'k'); f(25, 8, 1, 1, 's'); // Zornbrauen
  f(18, 8, 2, 1, 'E'); f(23, 8, 2, 1, 'E');                   // glühende Augen
  f(16, 9, 2, 2, 'S'); f(16, 10, 1, 1, 's');                  // Nase
  f(16, 11, 2, 2, 'W'); f(23, 11, 3, 2, 'W');                 // Schnurrbart
  f(18, 11, 5, 3, 'K'); f(18, 11, 1, 1, 'T'); f(20, 11, 1, 1, 'T'); f(22, 11, 1, 1, 'T');  // brüllendes Maul
  f(19, 13, 1, 1, 'T'); f(21, 13, 1, 1, 'T'); f(19, 12, 3, 1, 'Q');

  // ---------- Hörnerhelm ----------
  f(20, 0, 6, 1, 'H'); f(19, 1, 8, 1, 'H'); f(18, 2, 10, 3, 'H'); f(24, 1, 3, 4, 'h');
  f(20, 1, 2, 2, 'i'); f(17, 5, 12, 1, 'h'); f(18, 5, 1, 1, 'i'); f(22, 5, 1, 1, 'i'); f(26, 5, 1, 1, 'i');
  f(21, 6, 2, 3, 'H'); f(22, 6, 1, 3, 'h');                   // Nasenschutz
  f(22, 2, 2, 2, 'G'); f(22, 2, 1, 1, 'Y');                   // Eiskristall im Helm
  // vorderes Horn: weit nach vorn und oben
  f(15, 3, 3, 3, 'N'); f(12, 2, 4, 3, 'N'); f(10, 0, 3, 3, 'N'); f(9, -1, 2, 2, 'N');
  f(12, 4, 4, 1, 'n'); f(15, 5, 3, 1, 'n'); f(10, 2, 2, 1, 'n');
  // hinteres Horn
  f(28, 3, 3, 3, 'n'); f(30, 2, 3, 3, 'n'); f(32, 0, 2, 3, 'n'); f(33, -1, 2, 2, 'n');
  f(28, 3, 4, 1, 'N'); f(32, 0, 1, 2, 'N');

  // ---------- hintere Faust über dem Stiel ----------
  gelenk('waffe'); f(32, 5, 4, 4, 'S'); f(35, 6, 1, 3, 's'); f(32, 7, 4, 1, 's');

  // ---------- Doppelaxt-Kopf tief vor dem Körper ----------
  frAxtkopf(f, 9.5, 31.5);

  // ---------- vorderer Arm mit Seilwicklung, Faust am Stiel ----------
  f(11, 13, 5, 8, 'S'); f(11, 13, 1, 8, 's');
  f(11, 15, 5, 1, 'R'); f(11, 17, 5, 1, 'r'); f(11, 19, 5, 1, 'R');
  f(13, 21, 5, 5, 'S'); f(13, 23, 5, 1, 's'); f(14, 21, 1, 1, 's'); f(16, 21, 1, 1, 's');

  // ---------- Frostfunken ----------
  gelenk('funken'); f(4, 7, 1, 1, 'G'); f(43, 22, 1, 1, 'G'); f(41, 32, 1, 1, 'G'); f(37, 2, 1, 1, 'G');
}

var FROSTRIESE = { id: 'endboss_eis', name: 'Frostriese', region: 'Eislande (Endboss)', variante: 'A', W: 48, H: 40,
  farben: FROSTRIESE_FARBEN, draw: frostriese, notiz: 'Riese mit Hörnerhelm, langem Bart, Fellschultern und Doppelaxt' };

// in die Monsterliste einhängen (ersetzt den alten Yeti-Frostriesen)
if (typeof MONSTER !== 'undefined') {
  var frStelle = MONSTER.map(function (m) { return m.id; }).indexOf('endboss_eis');
  if (frStelle >= 0) MONSTER[frStelle] = FROSTRIESE; else MONSTER.push(FROSTRIESE);
}

if (typeof module !== 'undefined') module.exports = { FROSTRIESE: FROSTRIESE, endboss_eis: frostriese };
