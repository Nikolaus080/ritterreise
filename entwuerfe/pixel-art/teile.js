// Ritterreise – Figur aus Ebenen: Grundfigur + Ausrüstung je Platz (32 × 40 Pixel)
// Stil wie Knight/Ork/Farmer.dc.html: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.
// Alle Teile teilen dieselbe Haltung: rechte Hand greift bei x 22–24, y 20–22 (Waffenschaft x 23–24),
// linke Hand hängt bei x 7–9, y 22–24. Dadurch passt jedes Teil zu jedem anderen.

var KONTUR = '#15181C';
// Gelenk-Marke für die Kampf-Animationen: Alles, was danach gezeichnet wird, gehört zu diesem Körperteil
// (tools/make-rigs.mjs liest die Marken, das Bild selbst ändert sich dadurch nicht).
var GELENK = null;
function gelenk(name) { GELENK = name; }
var HAUT = { F: '#E2B087', f: '#B98058', P: '#E39A7B', E: '#2A2118', Q: '#9C4A3A', H: '#6B4423', h: '#4A2E18' };

// Zeichenreihenfolge: was weiter hinten liegt, kommt zuerst
var PLAETZE = [
  ['umhang', 'Umhang'], ['waffe', 'Waffe'], ['koerper', 'Körper'], ['hose', 'Hose'], ['schuhe', 'Schuhe'],
  ['oberkoerper', 'Oberkörper'], ['kopf', 'Kopf'], ['nebenhand', 'Nebenhand'], ['amulett', 'Amulett']
];

// Kettengeflecht: Grundfarbe C, jede zweite Zeile Punkte c
function kette(f, x0, y0, w, h) {
  f(x0, y0, w, h, 'C');
  for (var y = y0; y < y0 + h; y++) if (y % 2 === 1) for (var x = x0; x < x0 + w; x++) if ((x + (y >> 1)) % 2 === 0) f(x, y, 1, 1, 'c');
}

var GRUNDFIGUR = {
  name: 'Grundfigur', farben: { U: '#E6D9BA', u: '#B8A880' },
  draw: function (f) {
    // Kopf wie beim Bauern
    f(12, 2, 6, 1, 'H'); f(11, 3, 9, 3, 'H'); f(10, 5, 2, 5, 'H');
    f(12, 6, 8, 7, 'F'); f(18, 6, 2, 7, 'f'); f(20, 9, 1, 1, 'F');
    f(12, 5, 7, 2, 'H'); f(13, 7, 1, 1, 'H'); f(16, 7, 2, 1, 'h');
    f(10, 7, 1, 3, 'h'); f(11, 5, 1, 3, 'h'); f(12, 8, 1, 2, 'f');
    f(17, 8, 1, 2, 'E'); f(13, 10, 2, 1, 'P'); f(16, 11, 3, 1, 'Q');
    f(14, 13, 4, 1, 'f');
    // Oberkörper
    f(10, 14, 11, 10, 'F'); f(18, 14, 3, 10, 'f');
    f(12, 17, 2, 1, 'f'); f(15, 17, 2, 1, 'f'); f(15, 21, 1, 1, 'f');
    // Arme und Hände
    f(7, 14, 3, 8, 'F'); f(7, 14, 1, 8, 'f'); f(7, 22, 3, 3, 'F'); f(7, 24, 3, 1, 'f');
    f(20, 14, 3, 3, 'F'); f(22, 14, 1, 3, 'f'); f(21, 17, 2, 2, 'F'); f(22, 19, 1, 1, 'F');
    f(22, 20, 3, 3, 'F'); f(22, 22, 3, 1, 'f');
    // Bruche (Leinen-Unterhose), Beine, nackte Füße
    f(10, 24, 11, 4, 'U'); f(18, 24, 3, 4, 'u'); f(15, 26, 1, 2, 'u');
    f(10, 28, 5, 7, 'F'); f(16, 28, 5, 7, 'F'); f(14, 28, 1, 7, 'f'); f(20, 28, 1, 7, 'f');
    f(9, 35, 6, 3, 'F'); f(16, 35, 6, 3, 'F'); f(9, 37, 6, 1, 'f'); f(16, 37, 6, 1, 'f');
  }
};

var TEILE = {};
function teil(id, platz, name, stand, farben, draw) { TEILE[id] = { id: id, platz: platz, name: name, stand: stand, farben: farben, draw: draw }; }

// ---------- Bauer (Startausrüstung) ----------
teil('mistgabel', 'waffe', 'Mistgabel', 'Bauer', { W: '#A0703F', w: '#6B4423', M: '#C3CBD2', N: '#6E7984' }, function (f) {
  f(23, 6, 2, 30, 'W'); f(24, 6, 1, 30, 'w');
  f(20, 5, 8, 1, 'M'); f(22, 6, 4, 1, 'N');
  f(20, 1, 1, 4, 'M'); f(23, 0, 2, 5, 'M'); f(27, 1, 1, 4, 'M'); f(24, 0, 1, 5, 'N');
});
teil('stofffetzen', 'oberkoerper', 'Stofffetzen', 'Bauer', { U: '#DCCDA8', u: '#B3A07A' }, function (f) {
  f(10, 14, 11, 9, 'U'); f(18, 15, 3, 8, 'u');
  f(14, 14, 4, 1, 'f'); f(15, 15, 2, 1, 'f');
  f(12, 18, 2, 1, 'F'); f(16, 21, 1, 1, 'F'); f(19, 17, 1, 2, 'F');
  f(13, 16, 1, 1, 'u'); f(15, 19, 2, 1, 'u'); f(10, 18, 1, 5, 'u');
  f(10, 23, 2, 1, 'U'); f(13, 23, 3, 1, 'U'); f(17, 23, 2, 1, 'U'); f(20, 23, 1, 1, 'U');
  f(7, 14, 3, 4, 'U'); f(7, 14, 1, 4, 'u');
  f(20, 14, 3, 3, 'U'); f(22, 14, 1, 3, 'u');
});
teil('lederhose', 'hose', 'Lederhose', 'Bauer', { R: '#C9B27A', A: '#7A5532', a: '#55391F', p: '#96683E' }, function (f) {
  f(10, 24, 11, 1, 'R');
  f(10, 25, 11, 3, 'A');
  f(10, 28, 5, 7, 'A'); f(16, 28, 5, 7, 'A');
  f(14, 25, 1, 10, 'a'); f(20, 25, 1, 10, 'a');
  f(11, 30, 2, 2, 'p');
  f(10, 34, 5, 1, 'p'); f(16, 34, 5, 1, 'p');
  f(12, 25, 1, 2, 'R');
});
teil('bauernschuhe', 'schuhe', 'Einfache Schuhe', 'Bauer', { S: '#4A3020', s: '#2E1D12', W: '#A0703F' }, function (f) {
  f(9, 35, 6, 3, 'S'); f(16, 35, 6, 3, 'S');
  f(9, 37, 6, 1, 's'); f(16, 37, 6, 1, 's');
  f(11, 35, 2, 1, 'W'); f(18, 35, 2, 1, 'W');
});

// ---------- Freibauer ----------
teil('eichenknueppel', 'waffe', 'Eichenknüppel', 'Freibauer', { W: '#A0703F', w: '#6B4423' }, function (f) {
  f(23, 10, 2, 17, 'W'); f(24, 10, 1, 17, 'w');
  f(22, 3, 4, 8, 'W'); f(25, 3, 1, 8, 'w'); f(23, 2, 2, 1, 'W'); f(22, 10, 4, 1, 'w');
  f(23, 5, 1, 1, 'w'); f(24, 8, 1, 1, 'w');
});
teil('gugel', 'kopf', 'Gugel', 'Freibauer', { G: '#5E7A3A', g: '#3F5528' }, function (f) {
  f(8, 3, 2, 2, 'G'); f(7, 5, 2, 7, 'G'); f(7, 5, 1, 7, 'g');
  f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g');
  f(12, 5, 8, 1, 'g'); f(11, 6, 1, 7, 'g'); f(17, 6, 2, 1, 'F');
  f(7, 13, 16, 4, 'G'); f(7, 16, 16, 1, 'g'); f(14, 13, 4, 1, 'f');
  for (var i = 0; i < 8; i++) f(7 + i * 2, 17, 1, 1, 'G');
});
teil('tunika', 'oberkoerper', 'Tunika', 'Freibauer', { T: '#A8683A', t: '#74431F', L: '#4A2E18', M: '#C3CBD2', A: '#7A5532', a: '#55391F' }, function (f) {
  f(10, 14, 11, 13, 'T'); f(18, 14, 3, 13, 't'); f(15, 24, 1, 3, 't'); f(14, 14, 3, 1, 'f');
  f(10, 22, 11, 1, 'L'); f(13, 22, 2, 1, 'M');
  f(11, 23, 2, 3, 'A'); f(11, 25, 2, 1, 'a');
  f(7, 14, 3, 8, 'T'); f(7, 14, 1, 8, 't');
  f(20, 14, 3, 3, 'T'); f(22, 14, 1, 3, 't'); f(21, 17, 2, 2, 'T');
});
teil('wollhose', 'hose', 'Wollhose', 'Freibauer', { A: '#6F5B43', a: '#4E3F2E' }, function (f) {
  f(10, 24, 11, 4, 'A');
  f(10, 28, 5, 7, 'A'); f(16, 28, 5, 7, 'A'); f(14, 24, 1, 11, 'a'); f(20, 24, 1, 11, 'a');
});
teil('stiefel', 'schuhe', 'Stiefel', 'Freibauer', { S: '#4A3020', s: '#2E1D12' }, function (f) {
  f(10, 32, 5, 3, 'S'); f(16, 32, 5, 3, 'S'); f(10, 32, 5, 1, 's'); f(16, 32, 5, 1, 's');
  f(9, 35, 6, 3, 'S'); f(16, 35, 6, 3, 'S'); f(9, 37, 6, 1, 's'); f(16, 37, 6, 1, 's');
});

// ---------- Knappe ----------
teil('kurzschwert', 'waffe', 'Kurzschwert', 'Knappe', { X: '#F2F5F7', x: '#B3BDC6', N: '#6E7984', M: '#C3CBD2' }, function (f) {
  f(23, 7, 2, 12, 'X'); f(24, 7, 1, 12, 'x'); f(23, 6, 1, 1, 'X');
  f(21, 19, 6, 1, 'N'); f(21, 19, 1, 1, 'M');
  f(23, 23, 2, 1, 'N');
});
teil('gambeson', 'oberkoerper', 'Gambeson', 'Knappe', { J: '#DCCDA8', j: '#A8946C', R: '#8E2F2A', r: '#5E1F1B', L: '#4A2E18', M: '#C3CBD2', A: '#7A5532', a: '#55391F' }, function (f) {
  f(10, 14, 11, 12, 'J'); f(18, 14, 3, 12, 'j');
  f(12, 15, 1, 7, 'j'); f(15, 15, 1, 7, 'j'); f(12, 23, 1, 3, 'j'); f(15, 23, 1, 3, 'j');
  f(12, 14, 8, 1, 'R'); f(14, 14, 4, 1, 'r');
  f(10, 22, 11, 1, 'L'); f(13, 22, 2, 1, 'M');
  f(7, 14, 3, 8, 'J'); f(7, 14, 1, 8, 'j'); f(7, 22, 3, 3, 'A'); f(7, 24, 3, 1, 'a');
  f(20, 14, 3, 3, 'J'); f(22, 14, 1, 3, 'j'); f(21, 17, 2, 2, 'J'); f(22, 19, 1, 1, 'J');
  f(22, 20, 3, 3, 'A'); f(22, 22, 3, 1, 'a');
});
teil('beinlinge', 'hose', 'Rote Beinlinge', 'Knappe', { R: '#8E2F2A', r: '#5E1F1B' }, function (f) {
  f(10, 24, 11, 4, 'R');
  f(10, 28, 5, 7, 'R'); f(16, 28, 5, 7, 'R'); f(14, 24, 1, 11, 'r'); f(20, 24, 1, 11, 'r');
});
teil('reitstiefel', 'schuhe', 'Reitstiefel', 'Knappe', { S: '#4A3020', s: '#2E1D12', W: '#7A5532' }, function (f) {
  f(10, 31, 5, 4, 'S'); f(16, 31, 5, 4, 'S'); f(10, 31, 5, 1, 'W'); f(16, 31, 5, 1, 'W');
  f(9, 35, 6, 3, 'S'); f(16, 35, 6, 3, 'S'); f(9, 37, 6, 1, 's'); f(16, 37, 6, 1, 's');
});
teil('faustschild', 'nebenhand', 'Faustschild', 'Knappe', { W: '#A0703F', w: '#6B4423', M: '#C3CBD2', N: '#6E7984' }, function (f) {
  f(3, 16, 5, 1, 'W'); f(2, 17, 7, 5, 'W'); f(3, 22, 5, 1, 'W');
  f(7, 17, 2, 5, 'w'); f(6, 22, 2, 1, 'w');
  f(4, 18, 3, 3, 'N'); f(4, 18, 2, 2, 'M');
});

// ---------- Waffenträger ----------
teil('schwert', 'waffe', 'Schwert', 'Waffenträger', { X: '#F2F5F7', x: '#B3BDC6', N: '#6E7984', s: '#8B959F' }, function (f) {
  f(23, 3, 2, 16, 'X'); f(24, 3, 1, 16, 'x'); f(23, 2, 1, 1, 'X');
  f(20, 19, 8, 1, 'N'); f(20, 19, 1, 1, 's'); f(27, 19, 1, 1, 's');
  f(23, 23, 2, 1, 'N');
});
teil('eisenhut', 'kopf', 'Eisenhut mit Kettenhaube', 'Waffenträger', { C: '#9AA4AC', c: '#5F686F', S: '#C9D1D8', s: '#8B959F', d: '#5B656E', X: '#F2F5F7' }, function (f) {
  f(11, 2, 1, 2, '.'); f(19, 2, 1, 2, '.');
  kette(f, 10, 4, 11, 2); kette(f, 10, 6, 3, 9); kette(f, 20, 6, 1, 3); kette(f, 20, 10, 1, 5); kette(f, 13, 12, 7, 3);
  f(13, 6, 7, 1, 'f');
  f(13, 0, 5, 1, 'S'); f(12, 1, 7, 3, 'S'); f(17, 1, 2, 3, 's'); f(13, 1, 1, 2, 'X');
  f(8, 4, 15, 1, 's'); f(8, 5, 15, 1, 'd');
});
teil('kettenhemd', 'oberkoerper', 'Kettenhemd mit Waffenrock', 'Waffenträger', { C: '#9AA4AC', c: '#5F686F', T: '#9E3A33', t: '#6E2622', G: '#E8B04B', g: '#A8742A', L: '#4A2E18', A: '#7A5532', a: '#55391F' }, function (f) {
  kette(f, 10, 14, 11, 13);
  f(12, 15, 7, 12, 'T'); f(17, 15, 2, 12, 't'); f(12, 26, 7, 1, 'G'); f(17, 26, 2, 1, 'g');
  f(14, 17, 2, 3, 'G');
  f(10, 22, 11, 1, 'L'); f(14, 22, 2, 1, 'G');
  kette(f, 7, 14, 3, 8); f(7, 22, 3, 3, 'A'); f(7, 24, 3, 1, 'a');
  kette(f, 20, 14, 3, 3); kette(f, 21, 17, 2, 2); kette(f, 22, 19, 1, 1); f(22, 14, 1, 3, 'c');
  f(22, 20, 3, 3, 'A'); f(22, 22, 3, 1, 'a');
});
teil('kniehose', 'hose', 'Lederhose mit Kniekacheln', 'Waffenträger', { A: '#7A5532', a: '#55391F', S: '#C9D1D8', s: '#8B959F' }, function (f) {
  f(10, 24, 11, 4, 'A');
  f(10, 28, 5, 7, 'A'); f(16, 28, 5, 7, 'A'); f(14, 24, 1, 11, 'a'); f(20, 24, 1, 11, 'a');
  f(10, 29, 5, 2, 'S'); f(16, 29, 5, 2, 's'); f(10, 30, 5, 1, 's');
});
teil('schaftstiefel', 'schuhe', 'Schaftstiefel', 'Waffenträger', { B: '#3F2A1A', b: '#2E1D12' }, function (f) {
  f(10, 33, 5, 2, 'B'); f(16, 33, 5, 2, 'B');
  f(9, 35, 6, 3, 'B'); f(16, 35, 6, 3, 'B');
  f(10, 33, 5, 1, 'b'); f(16, 33, 5, 1, 'b'); f(9, 37, 6, 1, 'b'); f(16, 37, 6, 1, 'b');
});
teil('holzschild', 'nebenhand', 'Holzschild', 'Waffenträger', { W: '#A0703F', w: '#6B4423', T: '#9E3A33', t: '#6E2622', S: '#C9D1D8', s: '#8B959F', d: '#5B656E' }, function (f) {
  f(2, 13, 9, 10, 'W'); f(3, 23, 7, 2, 'W'); f(4, 25, 5, 2, 'W'); f(5, 27, 3, 1, 'W'); f(6, 28, 1, 1, 'W');
  f(4, 14, 1, 14, 'w'); f(7, 14, 1, 14, 'w');
  f(3, 14, 7, 3, 'T'); f(7, 14, 3, 3, 't');
  f(5, 19, 2, 2, 'S'); f(6, 20, 1, 1, 's');
  f(2, 13, 9, 1, 'S'); f(2, 13, 1, 10, 's'); f(10, 13, 1, 10, 'd');
  f(3, 23, 1, 2, 's'); f(9, 23, 1, 2, 'd'); f(4, 25, 1, 2, 's'); f(8, 25, 1, 2, 'd');
  f(5, 27, 1, 1, 's'); f(7, 27, 1, 1, 'd'); f(6, 28, 1, 1, 'd');
});

// ---------- Allgemeines Amulett (Annahme: tragbar am Platz Amulett, bis Waffenträger erhältlich) ----------
teil('gluecksbringer', 'amulett', 'Glücksbringer', 'allgemein', { S: '#4A2E18', W: '#A0703F', w: '#6B4423', J: '#4E9A6A' }, function (f) {
  f(13, 14, 1, 1, 'S'); f(18, 14, 1, 1, 'S'); f(13, 15, 1, 1, 'S'); f(18, 15, 1, 1, 'S'); f(14, 16, 1, 1, 'S'); f(17, 16, 1, 1, 'S');
  f(15, 17, 2, 3, 'W'); f(16, 17, 1, 3, 'w'); f(15, 18, 1, 1, 'J');
});

// Startausrüstung je Stand (Variante A, gewählt 04.12.)
var STAENDE = [
  { id: 'bauer', name: 'Bauer', wann: 'Start', teile: { oberkoerper: 'stofffetzen', hose: 'lederhose', schuhe: 'bauernschuhe' } },
  { id: 'freibauer', name: 'Freibauer', wann: 'Level 2', teile: { waffe: 'eichenknueppel', kopf: 'gugel', oberkoerper: 'tunika', hose: 'wollhose', schuhe: 'stiefel' } },
  { id: 'knappe', name: 'Knappe', wann: '4 Bauern-Talente', teile: { waffe: 'kurzschwert', oberkoerper: 'gambeson', hose: 'beinlinge', schuhe: 'reitstiefel', nebenhand: 'faustschild' } },
  { id: 'waffentraeger', name: 'Waffenträger', wann: 'Level 10 + Endboss', teile: { waffe: 'schwert', kopf: 'eisenhut', oberkoerper: 'kettenhemd', hose: 'kniehose', schuhe: 'schaftstiefel', nebenhand: 'holzschild' } }
];

// Raster aus Ebenen; jede Zelle hält direkt die Farbe (null = leer)
// ox/oy: Rand um die 32 × 40-Figur, damit hohe Helme, Federbüsche und große Waffen Platz haben (seit 11.12.)
var RAND_X = 4, RAND_Y = 8, FIG_W = 32 + 2 * RAND_X, FIG_H = 40 + RAND_Y;
function zeichne(ebenen, nurTeil, W, H, ox, oy) {
  W = W || 32; H = H || 40; ox = ox || 0; oy = oy || 0; var g = [], x, y;
  for (y = 0; y < H; y++) { g.push([]); for (x = 0; x < W; x++) g[y].push(null); }
  ebenen.forEach(function (e) {
    e.draw(function (x0, y0, w, h, c) {
      x0 += ox; y0 += oy;
      var farbe = c === '.' ? null : (e.farben[c] || HAUT[c]);
      if (farbe === undefined) throw new Error(e.name + ': Farbe fehlt für ' + c);
      if (nurTeil && !e.farben[c] && c !== '.') return; // Einzelansicht: Haut des Trägers weglassen
      for (var j = y0; j < y0 + h; j++) for (var i = x0; i < x0 + w; i++) if (i >= 0 && i < W && j >= 0 && j < H) g[j][i] = farbe;
    });
  });
  var o = g.map(function (r) { return r.slice(); });
  for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
    if (g[y][x]) continue;
    if ((y > 0 && g[y - 1][x]) || (y < H - 1 && g[y + 1][x]) || (x > 0 && g[y][x - 1]) || (x < W - 1 && g[y][x + 1])) o[y][x] = KONTUR;
  }
  return o;
}
function figur(ausruestung) {
  var ebenen = [];
  PLAETZE.forEach(function (p) {
    if (p[0] === 'koerper') ebenen.push(GRUNDFIGUR);
    else if (ausruestung[p[0]]) ebenen.push(TEILE[ausruestung[p[0]]]);
  });
  return zeichne(ebenen, false, FIG_W, FIG_H, RAND_X, RAND_Y);
}
function einzelteil(id) { return zeichne([TEILE[id]], true, FIG_W, FIG_H, RAND_X, RAND_Y); }

// Ein SVG-Pfad pro Farbe; optional auf den belegten Bereich zuschneiden
function alsSvg(o, s, zuschneiden, label) { // s = ganzzahliger Vergrößerungsfaktor
  var H = o.length, W = o[0].length, x0 = 0, y0 = 0, x1 = W - 1, y1 = H - 1, x, y;
  if (zuschneiden) {
    x0 = W; y0 = H; x1 = -1; y1 = -1;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) if (o[y][x]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  var d = {}, reihen = [];
  for (y = y0; y <= y1; y++) {
    x = x0;
    while (x <= x1) {
      var c = o[y][x];
      if (!c) { x++; continue; }
      var a = x; // nicht s: das ist der Vergrößerungsfaktor
      while (x <= x1 && o[y][x] === c) x++;
      if (!d[c]) { d[c] = ''; reihen.push(c); }
      d[c] += 'M' + (a - x0) + ' ' + (y - y0) + 'h' + (x - a) + 'v1h-' + (x - a) + 'z';
    }
  }
  var w = x1 - x0 + 1, h = y1 - y0 + 1;
  return '<svg width="' + w * s + '" height="' + h * s + '" viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges" role="img" aria-label="' + (label || '') + '">' +
    reihen.map(function (c) { return '<path d="' + d[c] + '" fill="' + c + '"/>'; }).join('') + '</svg>';
}

if (typeof module !== 'undefined') module.exports = { PLAETZE: PLAETZE, GRUNDFIGUR: GRUNDFIGUR, TEILE: TEILE, STAENDE: STAENDE, zeichne: zeichne, figur: figur, einzelteil: einzelteil, alsSvg: alsSvg };
