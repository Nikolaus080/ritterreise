// Ritterreise – Titel-Sets 2–4 und Sonderklassen-Sets, abgeleitet aus den Titel-Sets 1 (klassen.js).
// Regel wie bei den Verbesserungsstufen (entschieden 10.12.): gleiche Form, edleres Material und Farben,
// je Titel ein sichtbares Detail mehr: Titel 2 Silbersaum, Titel 3 Goldsaum und Wappen, Titel 4 Krone und Edelstein.
// Braucht teil(), TEILE und KLASSEN_SETS aus teile.js und klassen.js.

var TITEL_NAMEN = {
  ritter: ['Ritter', 'Edelritter', 'Bannerherr', 'Prinz'],
  paladin: ['Paladin', 'Ordensritter', 'Hochpaladin', 'Großmeister des Ordens'],
  assassine: ['Schattenläufer', 'Assassine', 'Meister der Klinge', 'Schattenfürst'],
  magier: ['Magier', 'Zauberer', 'Erzmagier', 'Hüter des Turms'],
  moench: ['Mönch', 'Kampfmönch', 'Meister des Gleichgewichts', 'Erleuchteter'],
  bogen_a: ['Bogenschütze', 'Scharfschütze', 'Meisterschütze', 'Falkenauge']
};
var STEIN = '#C8402E';
function ableiten(neueId, basisId, name, stand, farben, extra) {
  var b = TEILE[basisId], fa = {};
  Object.keys(b.farben).forEach(function (k) { fa[k] = farben && farben[k] && k in b.farben ? farben[k] : b.farben[k]; });
  Object.keys(farben || {}).forEach(function (k) { if (!(k in fa)) fa[k] = farben[k]; });
  if (!fa.Z) fa.Z = '#D8DEE3'; fa.Y = STEIN;
  teil(neueId, b.platz, name, stand, fa, function (f) { b.draw(f); if (extra) extra(b.platz, f); });
}
function zier(platz, t, f) {
  if (t < 2) return;
  if (platz === 'oberkoerper') { f(13, 14, 5, 1, 'Z'); f(10, 26, 11, 1, 'Z'); }
  if (platz === 'umhang') f(6, 34, 19, 1, 'Z');
  if (platz === 'hose') f(10, 24, 11, 1, 'Z');
}

// ---------- Bausteine für die Titel 2–4 (seit 11.12. alle von Hand, Figur hat Rand: x −4…35, y −8…39) ----------
function busch(f, x, y, n, c, c2) { // Federbusch vom Helm nach hinten links
  for (var i = 0; i < n; i++) { var yy = y - Math.round(4 * Math.sin(Math.PI * i / (n * 1.3))); f(x - i, yy, 1, 3 + (i % 2), i % 3 ? c : c2); }
}
function schultern(f, c, s, gross) {
  f(5, 12, 6, 4, c); f(5, 15, 6, 1, s); f(19, 12, 6, 4, c); f(23, 12, 2, 4, s); f(19, 15, 6, 1, s);
  if (gross) { f(4, 11, 7, 2, c); f(19, 11, 7, 2, c); f(4, 9, 1, 2, s); f(7, 9, 1, 2, s); f(22, 9, 1, 2, s); f(25, 9, 1, 2, s); }
}
function mantelBreit(f, c, s, bis, breite) { f(8, 12, 15, bis - 12, c); f(20, 12, 3, bis - 12, s); for (var y = 16; y < bis; y++) { var w = Math.min(breite, 2 + ((y - 16) >> 2)); f(8 - w, y, w, 1, c); f(23, y, w, 1, s); } }
function ring(f, cx, cy, r, c) { for (var a = 0; a < 64; a++) f(Math.round(cx + r * Math.cos(a / 64 * 2 * Math.PI)), Math.round(cy + 0.55 * r * Math.sin(a / 64 * 2 * Math.PI)), 1, 1, c); }
function kugel(f, x, y, c, h) { f(x + 1, y, 3, 5, c); f(x, y + 1, 5, 3, c); f(x + 1, y + 1, 1, 1, h); }
function stachelkugel(f, x, y, c, s) { kugel(f, x, y, c, s); f(x + 2, y - 1, 1, 1, s); f(x + 2, y + 5, 1, 1, s); f(x - 1, y + 2, 1, 1, s); f(x + 5, y + 2, 1, 1, s); }

// Jeder Titel: neue Teile für Kopf, Waffe, Nebenhand, Umhang; Oberkörper aus Titel 1 mit neuen Farben und Aufsatz; Hose, Schuhe, Amulett umgefärbt
var TITEL_BAU = {
  ritter: [null, null,
    { farben: { S: '#DDE3E8', s: '#9AA4AC', C: '#A9B3BC', L: '#3D2A18', B: '#C99A3E', R: '#9E2A24', r: '#6E1C18', W: '#E9E2CF', X: '#F2F5F7', x: '#B3BDC6' },
      brust: function (f) { f(11, 15, 9, 11, 'R'); f(17, 15, 3, 11, 'r'); f(14, 16, 3, 7, 'W'); f(13, 18, 5, 2, 'W'); schultern(f, 'S', 's', false); f(5, 15, 6, 1, 'R'); f(19, 15, 6, 1, 'R'); },
      kopf: { name: 'Hundsgugel mit Federbusch', farben: { S: '#DDE3E8', s: '#9AA4AC', d: '#2A2E33', R: '#C0392B', r: '#8E2F2A' }, draw: function (f) {
        busch(f, 13, -2, 10, 'R', 'r'); f(12, -1, 6, 1, 'S'); f(11, 0, 9, 1, 'S'); f(10, 1, 11, 12, 'S'); f(17, 1, 4, 12, 's');
        f(19, 5, 4, 5, 'S'); f(22, 6, 1, 3, 's'); f(13, 5, 7, 1, 'd'); f(20, 6, 1, 1, 'd'); f(20, 8, 1, 1, 'd'); f(9, 12, 13, 2, 's'); } },
      waffe: { name: 'Edles Langschwert', farben: { X: '#F2F5F7', x: '#B3BDC6', B: '#E0B64A', G: '#6E1C18', Y: STEIN }, draw: function (f) {
        f(23, -5, 2, 24, 'X'); f(24, -5, 1, 24, 'x'); f(23, -6, 1, 1, 'X'); f(18, 19, 12, 1, 'B'); f(18, 18, 1, 1, 'B'); f(29, 18, 1, 1, 'B'); f(23, 20, 2, 3, 'G'); f(23, 23, 2, 2, 'B'); f(23, 19, 2, 1, 'Y'); } },
      neben: { name: 'Wappenschild', farben: { R: '#9E2A24', W: '#E9E2CF', S: '#DDE3E8', s: '#9AA4AC', B: '#E0B64A' }, draw: function (f) {
        f(1, 14, 11, 9, 'W'); f(2, 23, 9, 2, 'W'); f(3, 25, 7, 2, 'W'); f(4, 27, 5, 2, 'W'); f(5, 29, 3, 1, 'W'); f(6, 30, 1, 1, 'W');
        f(1, 14, 5, 6, 'R'); f(6, 20, 6, 5, 'R'); f(6, 25, 3, 3, 'R'); f(1, 14, 11, 1, 'B'); f(1, 14, 1, 9, 's'); f(11, 14, 1, 9, 's'); } },
      umhang: { name: 'Roter Umhang', farben: { M: '#9E2A24', m: '#6E1C18', Z: '#C99A3E' }, draw: function (f) { mantelBreit(f, 'M', 'm', 37, 3); f(5, 36, 21, 1, 'Z'); } } },
    { farben: { S: '#E3E8EC', s: '#9AA4AC', C: '#A9B3BC', L: '#3D2A18', B: '#E0B64A', R: '#7A1F1F', r: '#521414', W: '#F2EBDA', X: '#FFFFFF', x: '#C3CBD2' },
      brust: function (f) { schultern(f, 'S', 's', true); f(4, 11, 7, 1, 'B'); f(19, 11, 7, 1, 'B'); f(11, 15, 9, 1, 'B'); f(14, 17, 3, 4, 'B'); f(15, 16, 1, 6, 'B'); f(10, 22, 11, 1, 'R'); } ,
      kopf: { name: 'Bannerherrenhelm mit Doppelbusch', farben: { S: '#E3E8EC', s: '#9AA4AC', d: '#2A2E33', B: '#E0B64A', R: '#C0392B', W: '#F2EBDA' }, draw: function (f) {
        busch(f, 14, -3, 13, 'R', 'W'); busch(f, 12, -1, 9, 'W', 'R');
        f(12, -2, 6, 1, 'B'); f(11, -1, 9, 2, 'S'); f(10, 1, 11, 12, 'S'); f(17, 1, 4, 12, 's'); f(15, -3, 1, 4, 'B');
        f(11, 6, 10, 1, 'd'); f(11, 5, 10, 1, 'B'); f(11, 7, 10, 1, 'B'); f(18, 9, 3, 1, 'd'); f(18, 11, 3, 1, 'd'); f(9, 12, 13, 2, 'B'); } },
      waffe: { name: 'Zweihand-Streitaxt', farben: { X: '#E3E8EC', x: '#8B959F', d: '#4A4C4E', W: '#6B4423', w: '#4A2E18', B: '#E0B64A' }, draw: function (f) {
        f(23, -6, 2, 42, 'W'); f(24, -6, 1, 42, 'w'); f(22, -8, 4, 2, 'B'); f(23, 14, 2, 1, 'B'); f(23, 30, 2, 1, 'B');
        f(25, -5, 4, 10, 'X'); f(29, -6, 2, 12, 'X'); f(31, -5, 1, 10, 'x'); f(25, -1, 3, 2, 'd');
        f(19, -4, 4, 8, 'X'); f(17, -5, 2, 10, 'X'); f(16, -4, 1, 8, 'x'); f(20, -1, 3, 2, 'd'); } },
      neben: { name: 'Banner', farben: { W: '#6B4423', w: '#4A2E18', R: '#9E2A24', r: '#6E1C18', B: '#E0B64A' }, draw: function (f) {
        f(8, -8, 1, 45, 'W'); f(7, -8, 3, 1, 'B'); f(-4, -6, 12, 14, 'R'); f(-4, 8, 3, 2, 'R'); f(1, 8, 3, 2, 'R'); f(5, 8, 3, 2, 'R');
        f(-2, -3, 7, 1, 'B'); f(0, -2, 4, 6, 'B'); f(1, -4, 2, 1, 'B'); f(-1, 4, 2, 1, 'B'); f(3, 4, 2, 1, 'B'); f(-4, -6, 12, 1, 'r'); } },
      umhang: { name: 'Bannerherrenmantel', farben: { M: '#7A1F1F', m: '#521414', Z: '#E0B64A' }, draw: function (f) { mantelBreit(f, 'M', 'm', 38, 4); f(4, 37, 23, 1, 'Z'); f(8, 12, 15, 1, 'Z'); } } },
    { farben: { S: '#D4B05A', s: '#8A6E2A', C: '#C9A64A', c: '#7A6230', L: '#2A2418', B: '#F2D06B', R: '#2A2418', r: '#1A140C', W: '#F2D06B', X: '#E8F4FF', x: '#9FC8E8', G: '#F2D06B', A: '#C9A64A', a: '#8A6E2A' },
      brust: function (f) { schultern(f, 'G', 'g', true); f(4, 9, 1, 2, 'G'); f(25, 9, 1, 2, 'G'); f(5, 13, 6, 1, 'e'); f(19, 13, 6, 1, 'e');
        f(11, 15, 9, 8, 'G'); f(17, 15, 3, 8, 'g'); f(15, 15, 1, 7, 'e'); f(12, 17, 1, 1, 'e'); f(18, 17, 1, 1, 'e'); f(13, 19, 1, 1, 'e'); f(17, 19, 1, 1, 'e'); f(15, 18, 1, 1, 'Y');
        f(10, 22, 11, 2, 'F'); f(11, 23, 1, 1, 'f'); f(14, 22, 1, 1, 'f'); f(17, 23, 1, 1, 'f'); f(19, 22, 1, 1, 'f'); },
      brustFarben: { G: '#F2D06B', g: '#A8781E', e: '#7A5A1E', F: '#F2C230', f: '#B8861E', Y: STEIN },
      kopf: { name: 'Prunkhelm mit Federbusch', farben: { G: '#F2D06B', g: '#A8781E', e: '#7A5A1E', d: '#1A1410', P: '#2A2418', p: '#4A3E28', Y: '#F2C230', y: '#C9961E' }, draw: function (f) {
        f(8, -6, 14, 7, 'P'); f(10, -8, 4, 2, 'P'); f(15, -8, 5, 2, 'P'); f(5, -4, 3, 5, 'P'); f(21, -5, 3, 5, 'P'); f(3, -1, 3, 4, 'P'); f(24, -2, 2, 3, 'P');
        f(9, -5, 2, 1, 'p'); f(17, -7, 2, 1, 'p'); f(22, -3, 1, 2, 'p'); f(4, 0, 1, 2, 'p');
        f(6, -3, 3, 2, 'Y'); f(11, -7, 3, 2, 'Y'); f(16, -4, 3, 2, 'Y'); f(20, -7, 2, 2, 'Y'); f(3, 0, 2, 2, 'Y'); f(13, -3, 2, 2, 'y'); f(22, -2, 2, 2, 'Y'); f(8, -7, 2, 1, 'y'); f(18, -6, 1, 1, 'y');
        f(11, -1, 9, 2, 'G'); f(10, 1, 11, 12, 'G'); f(17, 1, 4, 12, 'g'); f(15, -1, 1, 6, 'e');
        f(10, 5, 11, 1, 'd'); f(12, 7, 7, 4, 'g'); f(13, 8, 1, 1, 'd'); f(15, 8, 1, 1, 'd'); f(17, 8, 1, 1, 'd'); f(14, 9, 1, 1, 'd'); f(16, 9, 1, 1, 'd'); f(13, 10, 1, 1, 'd'); f(15, 10, 1, 1, 'd'); f(17, 10, 1, 1, 'd');
        f(11, 2, 1, 2, 'e'); f(19, 2, 1, 2, 'e'); f(9, 12, 13, 2, 'g'); f(10, 12, 11, 1, 'G'); } },
      waffe: { name: 'Goldene Flamberge', farben: { X: '#E8F4FF', x: '#9FC8E8', G: '#F2D06B', g: '#A8781E', V: '#2A2418', Y: STEIN }, draw: function (f) {
        for (var y = -8; y < 18; y++) { var o = (y % 4 < 2) ? 0 : 1; f(22 + o, y, 3, 1, 'X'); f(24 + o, y, 1, 1, 'x'); }
        f(17, 18, 14, 2, 'G'); f(17, 17, 1, 1, 'G'); f(30, 17, 1, 1, 'G'); f(16, 16, 1, 1, 'G'); f(31, 16, 1, 1, 'G'); f(23, 20, 2, 3, 'V'); f(22, 23, 4, 2, 'G'); f(23, 18, 2, 1, 'Y'); } },
      neben: { name: 'Prunkschild mit Löwe', farben: { G: '#F2D06B', g: '#A8781E', V: '#1E1A14', v: '#120E0A', Y: '#F2C230' }, draw: function (f) {
        f(0, 13, 12, 10, 'V'); f(1, 23, 10, 2, 'V'); f(2, 25, 8, 2, 'V'); f(3, 27, 6, 2, 'V'); f(4, 29, 4, 1, 'V'); f(5, 30, 2, 1, 'V');
        f(0, 13, 12, 1, 'G'); f(0, 13, 1, 10, 'G'); f(11, 13, 1, 10, 'g'); f(1, 23, 1, 2, 'G'); f(10, 23, 1, 2, 'g'); f(7, 14, 4, 13, 'v');
        f(3, 16, 4, 3, 'Y'); f(4, 15, 2, 1, 'Y'); f(6, 17, 2, 1, 'Y'); f(3, 19, 5, 3, 'Y'); f(3, 22, 1, 2, 'Y'); f(6, 22, 1, 2, 'Y'); f(8, 19, 2, 1, 'Y'); f(4, 16, 1, 1, 'v'); } },
      umhang: { name: 'Goldsamtmantel mit Pelz', farben: { M: '#D9A82A', m: '#A87A1A', F: '#F2DC9A', f: '#C9A85A' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 39, 6); f(6, 11, 19, 3, 'F'); for (var i = 0; i < 10; i++) f(6 + i * 2, 12 + (i % 2), 1, 1, 'f');
        f(2, 37, 27, 2, 'F'); for (var j = 0; j < 9; j++) f(3 + j * 3, 38 - (j % 2), 1, 1, 'f'); for (var k = 16; k < 37; k += 3) { f(4, k, 1, 1, 'F'); f(26, k, 1, 1, 'F'); } } } }
  ],
  paladin: [null, null,
    { farben: { W: '#F2ECDD', w: '#C9BFA6', B: '#E0B64A', C: '#A9B3BC', S: '#DDE3E8', s: '#9AA4AC' },
      brust: function (f) { f(14, 16, 3, 3, 'W'); f(15, 15, 1, 8, 'B'); f(13, 17, 5, 1, 'B'); schultern(f, 'S', 's', false); },
      kopf: { name: 'Mitra-Helm', farben: { W: '#F2ECDD', w: '#C9BFA6', B: '#E0B64A', C: '#9AA4AC', c: '#5F686F' }, draw: function (f) {
        kette(f, 10, 6, 2, 8); kette(f, 19, 6, 2, 7); kette(f, 12, 12, 8, 2);
        f(15, -7, 2, 1, 'W'); f(14, -6, 4, 2, 'W'); f(13, -4, 6, 2, 'W'); f(12, -2, 8, 3, 'W'); f(10, 1, 11, 5, 'W'); f(18, -2, 2, 8, 'w');
        f(15, -4, 2, 8, 'B'); f(13, -1, 6, 2, 'B'); f(10, 5, 11, 1, 'B'); } },
      waffe: { name: 'Morgenstern', farben: { W: '#6B4423', w: '#4A2E18', S: '#C9D1D8', s: '#5F686F', B: '#E0B64A' }, draw: function (f) {
        f(23, 10, 2, 14, 'W'); f(24, 10, 1, 14, 'w'); f(22, 9, 4, 1, 'B');
        for (var i = 0; i < 6; i++) f(24 + (i >> 1), 8 - i, 1, 1, i % 2 ? 's' : 'S');
        stachelkugel(f, 25, -3, 'S', 's'); f(29, -5, 1, 2, 's'); f(24, -5, 1, 2, 's'); } },
      neben: { name: 'Kreuzschild', farben: { W: '#F2ECDD', w: '#C9BFA6', S: '#DDE3E8', s: '#9AA4AC', B: '#E0B64A' }, draw: function (f) {
        f(1, 13, 10, 17, 'W'); f(2, 30, 8, 1, 'W'); f(8, 13, 3, 17, 'w'); f(1, 13, 10, 1, 'B'); f(1, 13, 1, 17, 'B'); f(10, 13, 1, 17, 'B'); f(1, 29, 10, 1, 'B');
        f(5, 15, 2, 12, 'B'); f(2, 19, 8, 2, 'B'); } },
      umhang: { name: 'Ordensmantel', farben: { M: '#F2ECDD', m: '#C9BFA6', B: '#E0B64A' }, draw: function (f) { mantelBreit(f, 'M', 'm', 37, 3); f(5, 36, 21, 1, 'B'); } } },
    { farben: { W: '#FFF8E6', w: '#D8CBA8', B: '#F2D06B', C: '#C9D1D8', S: '#F2D06B', s: '#A8781E' },
      brust: function (f) { schultern(f, 'S', 's', true); f(12, 15, 7, 7, 'B'); f(13, 16, 5, 5, 'W'); f(14, 17, 3, 3, 'B'); f(11, 18, 1, 1, 'B'); f(19, 18, 1, 1, 'B'); f(15, 14, 1, 1, 'B'); },
      kopf: { name: 'Blauer Flügelhelm', farben: { H: '#4A78B0', h: '#2E5080', B: '#F2D06B', b: '#A8781E', W: '#FFFFFF', w: '#C9CED4' }, draw: function (f) {
        var L = [[6, -7, 3], [4, -6, 6], [3, -5, 8], [2, -4, 9], [2, -3, 9], [3, -2, 8], [4, -1, 7], [5, 0, 6], [7, 1, 4], [8, 2, 3]];
        L.forEach(function (r) { f(r[0], r[1], r[2], 1, 'W'); f(31 - r[0] - r[2], r[1], r[2], 1, 'W'); });
        f(4, -5, 1, 1, 'w'); f(3, -3, 3, 1, 'w'); f(4, -1, 3, 1, 'w'); f(6, 1, 2, 1, 'w'); f(26, -5, 1, 1, 'w'); f(25, -3, 3, 1, 'w'); f(24, -1, 3, 1, 'w'); f(23, 1, 2, 1, 'w');
        f(11, -1, 9, 1, 'H'); f(10, 0, 11, 6, 'H'); f(17, 0, 4, 6, 'h'); f(10, 4, 11, 1, 'B'); f(15, -2, 1, 6, 'B'); f(14, -1, 3, 1, 'B');
        f(10, 5, 2, 8, 'H'); f(19, 5, 2, 8, 'h'); f(10, 12, 2, 1, 'B'); f(19, 12, 2, 1, 'b'); f(15, 5, 1, 4, 'B'); } },
      waffe: { name: 'Geflügelter Kriegshammer', farben: { W: '#6B4423', w: '#4A2E18', S: '#E3E8EC', s: '#8B959F', B: '#F2D06B', H: '#4A78B0', h: '#2E5080', X: '#FFFFFF', x: '#C9CED4' }, draw: function (f) {
        f(23, 1, 2, 30, 'W'); f(24, 1, 1, 30, 'w'); f(23, 14, 2, 1, 'B'); f(23, 29, 2, 2, 'B');
        f(21, 3, 10, 7, 'H'); f(27, 3, 4, 7, 'h'); f(21, 3, 10, 1, 'B'); f(21, 9, 10, 1, 'B'); f(31, 4, 1, 5, 'h'); f(24, 5, 3, 3, 'S'); f(23, 1, 2, 2, 'B');
        f(32, 1, 3, 3, 'X'); f(33, 4, 3, 2, 'X'); f(32, 6, 3, 1, 'x'); f(31, 0, 2, 1, 'X'); } },
      neben: { name: 'Sonnenschild', farben: { B: '#F2D06B', b: '#A8781E', W: '#FFF8E6', w: '#D8CBA8' }, draw: function (f) {
        for (var y = 0; y < 15; y++) { var w = Math.round(6 * Math.sqrt(1 - Math.pow((y - 7) / 7.5, 2))); f(6 - w, 14 + y, 2 * w, 1, 'W'); f(6 - w, 14 + y, 1, 1, 'B'); f(5 + w, 14 + y, 1, 1, 'b'); }
        f(0, 20, 12, 1, 'B'); f(5, 14, 2, 15, 'B'); f(4, 19, 4, 3, 'B'); f(2, 16, 1, 1, 'B'); f(9, 16, 1, 1, 'B'); f(2, 25, 1, 1, 'B'); f(9, 25, 1, 1, 'B'); } },
      umhang: { name: 'Sonnenmantel', farben: { M: '#FFF8E6', m: '#D8CBA8', B: '#F2D06B' }, draw: function (f) { mantelBreit(f, 'M', 'm', 38, 4); f(4, 37, 23, 1, 'B'); f(14, 22, 3, 3, 'B'); } } },
    { farben: { W: '#FFFFFF', w: '#E0D6BC', B: '#F2D06B', C: '#F2D06B', c: '#A8781E', S: '#F2D06B', s: '#A8781E' },
      brust: function (f) { schultern(f, 'B', 'b', true); f(11, 15, 9, 9, 'B'); f(12, 16, 7, 7, 'W'); f(14, 15, 3, 9, 'B'); f(11, 18, 9, 2, 'B'); f(15, 18, 1, 1, 'Y'); },
      brustFarben: { b: '#A8781E', Y: '#4FC3E0' },
      kopf: { name: 'Großmeisterhelm mit Heiligenschein', farben: { G: '#F2D06B', g: '#A8781E', d: '#3A2A10', W: '#FFFFFF', H: '#FFF2B0' }, draw: function (f) {
        ring(f, 15, -5, 7, 'H');
        f(11, -2, 9, 2, 'G'); f(10, 0, 11, 13, 'G'); f(17, 0, 4, 13, 'g'); f(14, -4, 3, 2, 'G'); f(15, -6, 1, 2, 'W');
        f(11, 5, 10, 1, 'd'); f(15, 6, 1, 6, 'd'); f(9, 12, 13, 2, 'g'); f(12, 1, 1, 3, 'W'); } },
      waffe: { name: 'Vortragekreuz', farben: { W: '#FFFFFF', w: '#C9CED4', G: '#F2D06B', g: '#A8781E', K: '#15181C' }, draw: function (f) {
        f(23, -2, 2, 40, 'g'); f(24, -2, 1, 40, 'G');
        f(23, -8, 2, 8, 'W'); f(18, -5, 12, 2, 'W'); f(17, -6, 1, 4, 'W'); f(30, -6, 1, 4, 'W'); f(22, -9, 4, 1, 'W');
        ring(f, 24, -4, 3, 'G'); f(23, -5, 2, 2, 'K'); } },
      neben: { name: 'Goldener Turmschild', farben: { G: '#F2D06B', g: '#A8781E', W: '#FFFFFF', Y: '#4FC3E0' }, draw: function (f) {
        f(0, 11, 12, 21, 'G'); f(1, 32, 10, 1, 'G'); f(9, 11, 3, 21, 'g'); f(2, 13, 8, 17, 'W');
        f(5, 15, 2, 13, 'G'); f(3, 19, 6, 2, 'G'); f(1, 17, 2, 1, 'G'); f(9, 17, 2, 1, 'G'); f(1, 23, 2, 1, 'G'); f(9, 23, 2, 1, 'G'); f(5, 19, 2, 2, 'Y'); } },
      umhang: { name: 'Engelsflügel', farben: { W: '#FFFFFF', w: '#D8DEE3', G: '#F2D06B' }, draw: function (f) {
        for (var i = 0; i < 12; i++) { f(9 - i, 6 + i, 3, 22 - i * 1.5 | 0, 'W'); f(20 + i, 6 + i, 3, 22 - i * 1.5 | 0, 'W'); }
        for (var j = 0; j < 4; j++) { f(-2 + j * 3, 22 + j, 2, 1, 'w'); f(23 + j * 3, 25 - j, 2, 1, 'w'); }
        f(8, 12, 15, 24, 'W'); f(8, 12, 15, 1, 'G'); } } }
  ],
  assassine: [null, null,
    { farben: { D: '#2A2632', d: '#1A1620', L: '#3D2A18', X: '#E8EDF0', R: '#9E2A24' },
      brust: function (f) { for (var i = 0; i < 9; i++) { f(11 + i, 15 + i, 1, 1, 'L'); f(19 - i, 15 + i, 1, 1, 'L'); } f(12, 17, 1, 2, 'X'); f(18, 17, 1, 2, 'X'); f(14, 20, 1, 2, 'X'); f(10, 22, 11, 2, 'R'); },
      kopf: { name: 'Knochenmaske', farben: { G: '#2A2632', g: '#1A1620', X: '#E9E2CF', x: '#B9B09A', K: '#15181C', E: '#FF5A4A' }, draw: function (f) {
        f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g'); f(19, 2, 2, 4, 'g');
        f(12, 5, 9, 8, 'X'); f(18, 5, 3, 8, 'x'); f(13, 7, 2, 2, 'K'); f(17, 7, 2, 2, 'K'); f(14, 8, 1, 1, 'E'); f(17, 8, 1, 1, 'E'); f(14, 11, 5, 1, 'K'); f(15, 10, 1, 1, 'x'); f(10, 13, 11, 1, 'G'); } },
      waffe: { name: 'Krisdolch', farben: { X: '#F2F5F7', x: '#B3BDC6', N: '#9E2A24', G: '#24180E' }, draw: function (f) {
        for (var y = 2; y < 19; y++) { var o = (y % 4 < 2) ? 0 : 1; f(23 + o, y, 2, 1, 'X'); f(24 + o, y, 1, 1, 'x'); } f(23, 1, 1, 1, 'X'); f(20, 19, 8, 1, 'N'); f(23, 20, 2, 3, 'G'); } },
      neben: { name: 'Wurfmesser', farben: { X: '#F2F5F7', x: '#B3BDC6', N: '#5B656E' }, draw: function (f) {
        f(3, 16, 1, 7, 'X'); f(5, 15, 1, 8, 'X'); f(7, 16, 1, 7, 'X'); f(4, 17, 1, 6, 'x'); f(6, 16, 1, 7, 'x'); f(3, 23, 5, 1, 'N'); } },
      umhang: { name: 'Umhang mit rotem Schal', farben: { M: '#24202C', m: '#14101A', R: '#9E2A24', r: '#6E1C18' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 34, 3); for (var i = 0; i < 12; i++) f(7 - i, 13 + (i >> 1) + (i % 3 === 0 ? 1 : 0), 2, 3, i % 2 ? 'R' : 'r'); } } },
    { farben: { D: '#1E1A26', d: '#100C16', L: '#5E1F1B', X: '#E8EDF0', R: '#C0392B' },
      brust: function (f) { f(19, 11, 7, 5, 'D'); f(19, 11, 7, 1, 'R'); f(20, 13, 5, 1, 'd'); f(11, 15, 9, 1, 'R'); f(15, 15, 1, 8, 'R'); f(10, 22, 11, 2, 'R'); },
      kopf: { name: 'Dämonenmaske', farben: { G: '#1E1A26', g: '#100C16', R: '#9E2A24', r: '#6E1C18', H: '#E9E2CF', E: '#FFE08A', K: '#15181C' }, draw: function (f) {
        f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(19, 2, 2, 4, 'g');
        f(12, 5, 9, 8, 'R'); f(18, 5, 3, 8, 'r'); f(13, 7, 2, 1, 'E'); f(17, 7, 2, 1, 'E'); f(13, 11, 7, 1, 'K'); f(14, 11, 1, 1, 'H'); f(18, 11, 1, 1, 'H');
        f(11, -2, 2, 4, 'H'); f(10, -4, 2, 2, 'H'); f(19, -2, 2, 4, 'H'); f(20, -4, 2, 2, 'H'); f(10, 13, 11, 1, 'G'); } },
      waffe: { name: 'Langklinge', farben: { X: '#F2F5F7', x: '#B3BDC6', R: '#9E2A24', K: '#15181C', B: '#C99A3E' }, draw: function (f) {
        for (var y = -8; y < 18; y++) f(23 + (y < -2 ? 1 : 0), y, 2, 1, 'X'); f(24, -2, 1, 20, 'x'); f(21, 18, 6, 2, 'B'); f(23, 20, 2, 5, 'R'); f(23, 21, 2, 1, 'K'); f(23, 23, 2, 1, 'K'); } },
      neben: { name: 'Kurzklinge', farben: { X: '#F2F5F7', x: '#B3BDC6', R: '#9E2A24', B: '#C99A3E' }, draw: function (f) { f(7, 24, 2, 12, 'X'); f(8, 24, 1, 12, 'x'); f(6, 23, 4, 1, 'B'); f(7, 21, 2, 2, 'R'); } },
      umhang: { name: 'Wehender Schal', farben: { M: '#1A1620', m: '#0E0A12', R: '#C0392B', r: '#8E2F2A' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 33, 3); f(7, 33, 2, 3, 'M'); f(12, 33, 2, 2, 'M'); f(19, 33, 2, 3, 'm');
        for (var i = 0; i < 16; i++) f(8 - i, 12 + (i >> 1) - (i > 8 ? (i - 8) : 0), 2, 3, i % 2 ? 'R' : 'r'); } } },
    { farben: { D: '#2C2440', d: '#1A1428', L: '#3E2E58', X: '#B07FE0', R: '#B0302A' },
      brust: function (f) { schultern(f, 'H', 'h', true); f(5, 13, 6, 1, 'B'); f(19, 13, 6, 1, 'B'); f(5, 15, 6, 1, 'B'); f(19, 15, 6, 1, 'B'); f(4, 9, 1, 2, 'B'); f(25, 9, 1, 2, 'B');
        f(11, 15, 9, 8, 'H'); f(17, 15, 3, 8, 'h'); f(11, 17, 9, 1, 'B'); f(11, 19, 9, 1, 'B'); f(11, 21, 9, 1, 'B'); f(14, 15, 3, 2, 'R'); f(10, 22, 11, 2, 'R'); },
      brustFarben: { H: '#22324A', h: '#152034', B: '#E0B64A' },
      kopf: { name: 'Samurai-Helm mit Oni-Maske', farben: { H: '#22324A', h: '#152034', B: '#E0B64A', b: '#A8781E', K: '#16121C', d: '#08060C', E: '#FF4A3A', W: '#F2EEE6', R: '#B0302A' }, draw: function (f) {
        for (var k = 0; k < 10; k++) { var y = 3 - Math.round(k * k / 11); f(14 - k, y, 2, 2, 'B'); f(16 + k, y, 2, 2, k > 6 ? 'b' : 'B'); }
        f(5, -6, 1, 2, 'B'); f(26, -6, 1, 2, 'b');
        f(11, 0, 9, 1, 'H'); f(10, 1, 11, 4, 'H'); f(18, 1, 3, 4, 'h'); f(13, 1, 1, 4, 'B'); f(17, 1, 1, 4, 'B'); f(14, -2, 3, 4, 'B'); f(15, -3, 1, 1, 'B'); f(15, -1, 1, 2, 'R');
        f(6, 4, 4, 4, 'H'); f(6, 4, 4, 1, 'B'); f(21, 4, 4, 4, 'h'); f(21, 4, 4, 1, 'B'); f(8, 5, 15, 1, 'B');
        f(7, 8, 3, 6, 'H'); f(21, 8, 3, 6, 'h'); f(7, 9, 3, 1, 'B'); f(21, 9, 3, 1, 'B'); f(7, 11, 3, 1, 'B'); f(21, 11, 3, 1, 'B'); f(7, 13, 3, 1, 'B'); f(21, 13, 3, 1, 'B');
        f(10, 6, 11, 7, 'K'); f(11, 7, 3, 1, 'B'); f(17, 7, 3, 1, 'B'); f(12, 8, 2, 1, 'E'); f(17, 8, 2, 1, 'E'); f(15, 8, 1, 2, 'h');
        f(12, 10, 7, 2, 'd'); f(12, 10, 1, 2, 'W'); f(18, 10, 1, 2, 'W'); f(14, 11, 3, 1, 'W'); f(10, 13, 11, 1, 'H'); } },
      waffe: { name: 'Schattensense', farben: { W: '#3E2E58', w: '#22183A', X: '#E8DCFF', x: '#9A6FD0', V: '#C9A0F0' }, draw: function (f) {
        f(23, -6, 2, 44, 'W'); f(24, -6, 1, 44, 'w');
        for (var i = 0; i < 10; i++) f(25 + i, -7 + Math.round(i * i / 14), 2, 3 - (i > 7 ? 1 : 0), i < 8 ? 'X' : 'x'); f(22, -8, 3, 2, 'V'); f(25, -5, 8, 1, 'x');
        for (var j = 1; j < 9; j += 3) f(26 + j, -3 + Math.round(j * j / 14), 1, 1, 'V'); } },
      neben: { name: 'Schattenkugel', farben: { V: '#B07FE0', v: '#7A3FA8', W: '#F2E6FF' }, draw: function (f) { kugel(f, 3, 18, 'v', 'W'); f(4, 19, 3, 3, 'V'); f(5, 20, 1, 1, 'W'); f(2, 16, 1, 1, 'V'); f(8, 15, 1, 1, 'V'); f(1, 23, 1, 1, 'v'); } },
      umhang: { name: 'Rauchmantel', farben: { M: '#2A2040', m: '#1A1428', V: '#7A3FA8', v: '#B07FE0' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 37, 7); for (var y = 18; y < 37; y += 2) { var w = Math.min(7, 2 + ((y - 16) >> 2)); f(8 - w, y, 1, 1, 'V'); f(22 + w, y, 1, 1, 'V'); }
        for (var i = 0; i < 8; i++) { f(1 + i * 4, 37 + (i % 2), 2, 1, 'V'); f(-2 + (i % 3), 18 + i * 2, 1, 1, 'v'); f(31 + (i % 3), 18 + i * 2, 1, 1, 'v'); } } } }
  ],
  magier: [null, null,
    { farben: { V: '#2F6A6A', v: '#1F4A4A', S: '#E0B64A', B: '#E0B64A' },
      brust: function (f) { f(12, 17, 1, 1, 'S'); f(17, 20, 1, 1, 'S'); f(11, 26, 1, 1, 'S'); f(18, 30, 1, 1, 'S'); f(14, 32, 1, 1, 'S'); f(10, 34, 11, 1, 'S'); },
      kopf: { name: 'Sternenhut mit Bart', farben: { V: '#2F6A6A', v: '#1F4A4A', S: '#F2D06B', W: '#D8DCE0', w: '#A9B0B8' }, draw: function (f) {
        f(13, 9, 7, 6, 'W'); f(14, 15, 5, 3, 'W'); f(15, 18, 3, 2, 'W'); f(17, 9, 3, 9, 'w'); f(16, 11, 3, 1, 'Q');
        f(6, 5, 19, 1, 'V'); f(8, 6, 15, 1, 'v'); f(10, 3, 11, 2, 'V'); f(11, 1, 9, 2, 'V'); f(12, -1, 7, 2, 'V'); f(13, -3, 5, 2, 'V'); f(13, -5, 3, 2, 'V'); f(11, -6, 3, 1, 'V'); f(9, -7, 3, 1, 'V'); f(8, -8, 2, 1, 'v');
        f(17, -1, 2, 6, 'v'); f(14, 1, 1, 1, 'S'); f(12, 3, 1, 1, 'S'); f(16, -3, 1, 1, 'S'); f(11, 4, 9, 1, 'S'); f(15, 0, 2, 2, 'S'); f(16, 0, 1, 1, 'V'); } },
      waffe: { name: 'Mondstab', farben: { W: '#6B4423', w: '#4A2E18', S: '#E0B64A', K: '#9FE0F0', k: '#4FA3C8', R: '#4FA3C8' }, draw: function (f) {
        f(23, 2, 2, 36, 'W'); f(24, 2, 1, 36, 'w'); for (var y = 4; y < 30; y += 3) f(22 + (y % 2) * 3, y, 1, 2, 'R');
        f(20, -4, 2, 6, 'S'); f(26, -4, 2, 6, 'S'); f(21, 1, 6, 1, 'S'); f(20, -5, 1, 1, 'S'); f(27, -5, 1, 1, 'S'); kugel(f, 22, -5, 'K', 'k'); } },
      neben: { name: 'Schwebendes Buch', farben: { P: '#F2EBDA', p: '#C9BFA6', R: '#2F6A6A', K: '#9FE0F0' }, draw: function (f) { f(1, 14, 9, 5, 'P'); f(5, 14, 1, 5, 'p'); f(1, 19, 9, 1, 'R'); f(2, 15, 2, 1, 'p'); f(7, 16, 2, 1, 'p'); f(4, 11, 1, 1, 'K'); f(6, 10, 1, 1, 'K'); f(3, 9, 1, 1, 'K'); } },
      umhang: { name: 'Nachtmantel', farben: { M: '#1A3A3A', m: '#0E2626', S: '#F2D06B' }, draw: function (f) { mantelBreit(f, 'M', 'm', 37, 3); f(5, 22, 1, 1, 'S'); f(25, 26, 1, 1, 'S'); f(6, 32, 1, 1, 'S'); f(24, 34, 1, 1, 'S'); f(4, 28, 1, 1, 'S'); } } },
    { farben: { V: '#8E2F2A', v: '#5E1F1B', S: '#E0B64A', B: '#E0B64A' },
      brust: function (f) { f(6, 10, 4, 5, 'V'); f(21, 10, 4, 5, 'v'); f(6, 10, 4, 1, 'B'); f(21, 10, 4, 1, 'B'); f(15, 14, 1, 21, 'B'); f(10, 34, 11, 1, 'B'); f(13, 16, 5, 1, 'B'); },
      kopf: { name: 'Erzmagierhut mit langem Bart', farben: { V: '#6B1F3A', v: '#4A1428', B: '#E0B64A', W: '#F2F2F2', w: '#C9CED4', R: '#FF7A55' }, draw: function (f) {
        f(13, 9, 7, 6, 'W'); f(13, 15, 6, 6, 'W'); f(14, 21, 4, 3, 'W'); f(15, 24, 2, 2, 'W'); f(17, 9, 3, 14, 'w');
        f(5, 5, 21, 1, 'V'); f(7, 6, 17, 1, 'v'); f(10, 3, 11, 2, 'V'); f(10, 4, 11, 1, 'B'); f(11, 1, 9, 2, 'V'); f(12, -1, 7, 2, 'V'); f(13, -3, 5, 2, 'V'); f(14, -5, 3, 2, 'V'); f(15, -7, 1, 2, 'V'); f(18, -1, 1, 6, 'v');
        f(14, 3, 3, 1, 'R'); f(15, 2, 1, 1, 'R'); f(21, -6, 2, 2, 'R'); f(22, -7, 1, 1, 'R'); } },
      waffe: { name: 'Ringstab', farben: { W: '#3D2A18', w: '#24180E', B: '#E0B64A', R: '#E85A3A', r: '#FFB08A' }, draw: function (f) {
        f(23, 0, 2, 38, 'W'); f(24, 0, 1, 38, 'w'); ring(f, 24, -3, 5, 'B'); f(23, -6, 3, 5, 'R'); f(24, -5, 1, 2, 'r'); f(22, -4, 1, 2, 'R'); f(26, -4, 1, 2, 'R'); f(22, 10, 4, 1, 'B'); } },
      neben: { name: 'Feuerball', farben: { F: '#E8B04B', f: '#E07A55', G: '#FFF2B0' }, draw: function (f) { kugel(f, 2, 17, 'f', 'G'); f(3, 18, 3, 3, 'F'); f(4, 19, 1, 1, 'G'); f(3, 15, 1, 2, 'f'); f(5, 14, 1, 3, 'F'); f(1, 16, 1, 1, 'f'); } },
      umhang: { name: 'Erzmagiermantel', farben: { M: '#4A1428', m: '#2E0C18', B: '#E0B64A' }, draw: function (f) { mantelBreit(f, 'M', 'm', 38, 5); f(3, 37, 25, 1, 'B'); f(6, 9, 19, 2, 'M'); f(6, 9, 19, 1, 'B'); } } },
    { farben: { V: '#F2ECDD', v: '#C9BFA6', S: '#E0B64A', B: '#E0B64A' },
      brust: function (f) { schultern(f, 'B', 'b', false); f(13, 16, 5, 1, 'B'); f(15, 17, 1, 17, 'B'); f(12, 25, 7, 1, 'B'); f(11, 30, 9, 1, 'B'); f(10, 34, 11, 1, 'B'); f(15, 20, 1, 1, 'Y'); },
      brustFarben: { b: '#A8781E', Y: '#4FC3E0' },
      kopf: { name: 'Turmkapuze mit Stirnauge', farben: { W: '#FFFFFF', w: '#D8DEE3', B: '#F2D06B', b: '#A8781E', Y: '#4FC3E0', G: '#F2F2F2' }, draw: function (f) {
        f(13, 9, 7, 6, 'G'); f(13, 15, 6, 8, 'G'); f(14, 23, 4, 4, 'G'); f(17, 9, 3, 16, 'w');
        f(15, -4, 2, 1, 'W'); f(13, -3, 6, 2, 'W'); f(11, -1, 10, 2, 'W'); f(10, 1, 11, 5, 'W'); f(9, 4, 3, 10, 'W'); f(9, 6, 1, 7, 'w'); f(19, 1, 2, 5, 'w');
        f(11, 4, 10, 1, 'B'); f(14, 2, 4, 3, 'B'); f(15, 3, 2, 1, 'Y'); f(12, 3, 1, 1, 'b'); f(19, 3, 1, 1, 'b'); } },
      waffe: { name: 'Turmstab', farben: { W: '#F2ECDD', w: '#C9BFA6', B: '#F2D06B', b: '#A8781E', Y: '#4FC3E0', H: '#FFF2B0' }, draw: function (f) {
        f(23, 2, 2, 36, 'B'); f(24, 2, 1, 36, 'b');
        f(20, -5, 8, 7, 'W'); f(25, -5, 3, 7, 'w'); f(20, -6, 2, 1, 'W'); f(23, -6, 2, 1, 'W'); f(26, -6, 2, 1, 'w'); f(22, -3, 4, 2, 'B'); f(23, -3, 2, 2, 'Y');
        f(19, -8, 1, 1, 'H'); f(28, -8, 1, 1, 'H'); f(24, -8, 1, 1, 'H'); f(19, 0, 1, 1, 'H'); f(28, 1, 1, 1, 'H'); } },
      neben: { name: 'Lichtkugel', farben: { H: '#FFF2B0', W: '#FFFFFF', B: '#F2D06B' }, draw: function (f) { kugel(f, 2, 16, 'H', 'W'); f(1, 15, 1, 1, 'B'); f(7, 15, 1, 1, 'B'); f(1, 21, 1, 1, 'B'); f(7, 21, 1, 1, 'B'); f(4, 13, 1, 1, 'B'); } },
      umhang: { name: 'Hütermantel mit Orbitkugeln', farben: { M: '#F2ECDD', m: '#C9BFA6', B: '#F2D06B', R: '#E85A3A', G: '#5E9E6E', V: '#B07FE0', H: '#FFF2B0' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 38, 4); f(4, 37, 23, 1, 'B'); kugel(f, -4, 8, 'R', 'H'); kugel(f, 31, 4, 'V', 'H'); kugel(f, -3, 28, 'G', 'H'); } } }
  ],
  moench: [null, null,
    { farben: { O: '#C85A2A', o: '#8E3E1E', B: '#15181C', A: '#4A3B2E', a: '#2E241C' },
      brust: function (f) { f(7, 18, 3, 4, 'B'); f(21, 17, 2, 2, 'B'); f(8, 19, 1, 1, 'O'); f(10, 22, 11, 2, 'B'); f(11, 24, 2, 4, 'B'); },
      kopf: { name: 'Haarknoten und Kampfband', farben: { H: '#3D2A18', R: '#C0392B', r: '#8E2F2A' }, draw: function (f) {
        f(14, -3, 4, 3, 'H'); f(15, 0, 2, 2, 'H'); f(10, 4, 11, 2, 'R'); f(18, 4, 3, 2, 'r'); f(6, 5, 4, 1, 'R'); f(3, 6, 4, 1, 'r'); f(1, 7, 3, 1, 'R'); f(7, 6, 2, 2, 'R'); f(5, 8, 2, 1, 'r'); } },
      waffe: { name: 'Kampfstab', farben: { W: '#8A6440', w: '#5E4228', B: '#15181C' }, draw: function (f) {
        for (var i = 0; i < 46; i++) f(13 + Math.round(i * 0.4), -7 + i, 2, 1, i % 12 < 2 ? 'B' : (i % 2 ? 'W' : 'w')); } },
      neben: { name: 'Faustbandage', farben: { B: '#15181C', W: '#E9E2CF' }, draw: function (f) { f(7, 22, 3, 3, 'W'); f(7, 23, 3, 1, 'B'); f(7, 20, 3, 2, 'B'); } },
      umhang: { name: 'Wehende Gürtelbänder', farben: { R: '#C0392B', r: '#8E2F2A' }, draw: function (f) { f(7, 23, 3, 2, 'R'); f(5, 24, 3, 2, 'R'); f(3, 25, 3, 2, 'r'); f(2, 27, 2, 2, 'R'); f(3, 29, 2, 2, 'r'); f(6, 26, 2, 2, 'r'); f(5, 28, 2, 3, 'R'); } } },
    { farben: { O: '#F2F2F2', o: '#C9CED4', A: '#2A2A2E', a: '#15181C', B: '#15181C' },
      brust: function (f) { f(16, 14, 5, 14, 'B'); f(19, 14, 2, 14, 'b'); f(20, 14, 3, 3, 'B'); f(21, 17, 2, 2, 'B'); kugel(f, 13, 17, 'W', 'K'); f(13, 17, 2, 5, 'K'); f(14, 18, 1, 1, 'W'); f(16, 20, 1, 1, 'K'); f(10, 22, 11, 1, 'R'); },
      brustFarben: { b: '#2A2A2E', W: '#F2F2F2', K: '#15181C', R: '#C0392B' },
      kopf: { name: 'Strohhut', farben: { S: '#D9B86A', s: '#A8863A', d: '#7A5A2A' }, draw: function (f) {
        f(14, -3, 3, 1, 'S'); f(12, -2, 7, 1, 'S'); f(10, -1, 11, 1, 'S'); f(8, 0, 15, 1, 'S'); f(6, 1, 19, 1, 'S'); f(4, 2, 23, 2, 'S'); f(4, 3, 23, 1, 's');
        f(18, -2, 1, 4, 's'); f(21, 0, 1, 3, 's'); f(11, -1, 1, 3, 'd'); f(14, -3, 1, 5, 'd'); f(8, 1, 1, 2, 'd'); f(24, 2, 1, 1, 'd'); } },
      waffe: { name: 'Ringstab', farben: { W: '#3D2A18', w: '#24180E', B: '#E0B64A', b: '#A8781E' }, draw: function (f) {
        f(23, -2, 2, 40, 'W'); f(24, -2, 1, 40, 'w'); ring(f, 24, -4, 4, 'B'); f(24, -8, 1, 3, 'B'); f(19, -3, 1, 3, 'b'); f(29, -3, 1, 3, 'b'); f(21, 0, 1, 2, 'b'); f(27, 0, 1, 2, 'b'); } },
      neben: { name: 'Große Gebetskette', farben: { K: '#6B4423', k: '#4A2E18', J: '#5E9E6E' }, draw: function (f) { for (var i = 0; i < 7; i++) { f(7 + (i % 2), 24 + i * 2, 2, 2, i % 2 ? 'k' : 'K'); } f(7, 38, 2, 1, 'J'); } },
      umhang: { name: 'Grauer Wandermantel', farben: { M: '#6E6A66', m: '#4A4744' }, draw: function (f) { mantelBreit(f, 'M', 'm', 36, 3); } } },
    { farben: { O: '#FFF8E6', o: '#E0D2A8', A: '#F2E6C8', a: '#C9BC98', B: '#F2D06B' },
      brust: function (f) { f(10, 22, 11, 2, 'B'); f(9, 24, 2, 10, 'B'); f(13, 15, 5, 1, 'B'); f(15, 16, 1, 1, 'B'); f(7, 20, 3, 2, 'B'); f(20, 16, 3, 1, 'B'); },
      kopf: { name: 'Stirnreif mit drittem Auge', farben: { B: '#F2D06B', b: '#A8781E', Y: '#4FC3E0', F: '#E2B087' }, draw: function (f) {
        f(11, 2, 9, 3, 'F'); f(10, 5, 11, 1, 'B'); f(15, 4, 1, 1, 'Y'); f(14, 5, 3, 1, 'b'); } },
      waffe: { name: 'Goldene Faust', farben: { G: '#F2D06B', g: '#FFF2B0', H: '#E8B04B' }, draw: function (f) {
        f(21, 18, 6, 7, 'H'); f(22, 19, 4, 5, 'G'); f(23, 20, 2, 3, 'g'); f(20, 16, 1, 2, 'G'); f(27, 17, 1, 2, 'G'); f(26, 14, 1, 2, 'g'); f(21, 26, 1, 2, 'G'); f(27, 24, 1, 2, 'g'); } },
      neben: { name: 'Energiekugel', farben: { G: '#F2D06B', g: '#FFF2B0', H: '#E8B04B' }, draw: function (f) { kugel(f, 2, 19, 'H', 'g'); f(3, 20, 3, 3, 'G'); f(4, 21, 1, 1, 'g'); f(1, 17, 1, 1, 'G'); f(7, 18, 1, 1, 'g'); f(0, 24, 1, 1, 'G'); } },
      umhang: { name: 'Heiligenschein und Bänder', farben: { G: '#F2D06B', g: '#FFF2B0', S: '#F2E6C8', s: '#C9BC98' }, draw: function (f) {
        for (var a = 0; a < 80; a++) { var x = Math.round(15.5 + 10 * Math.cos(a / 80 * 2 * Math.PI)), y = Math.round(6 + 10 * Math.sin(a / 80 * 2 * Math.PI)); f(x, y, 2, 2, a % 10 < 5 ? 'G' : 'g'); }
        for (var i = 0; i < 12; i++) { var w = Math.round(1.5 * Math.sin(i / 2)); f(7 - i + w, 24 + i, 3, 1, i % 4 < 2 ? 'S' : 's'); f(22 + i - w, 24 + i, 3, 1, i % 4 < 2 ? 's' : 'S'); } } } }
  ],
  bogen_a: [null, null,
    { farben: { L: '#6B4423', l: '#4A2E18', T: '#2F5A4A', t: '#1F3E33', B: '#2E1D12', A: '#2F5A4A', a: '#1F3E33', S: '#5E3C20', s: '#3D2614' },
      brust: function (f) { f(4, 11, 7, 5, 'L'); f(4, 15, 7, 1, 'l'); f(5, 12, 1, 1, 'B'); f(9, 12, 1, 1, 'B'); for (var i = 0; i < 4; i++) f(12 + i * 2, 23, 1, 3, 'X'); },
      brustFarben: { X: '#E9E2CF' },
      kopf: { name: 'Jägerhut mit Langfeder', farben: { H: '#5E3C20', h: '#3D2614', W: '#F2F2F2', R: '#C0392B', G: '#2F5A4A' }, draw: function (f) {
        f(10, 1, 11, 4, 'H'); f(17, 1, 4, 4, 'h'); f(8, 5, 15, 1, 'H'); f(20, 4, 4, 1, 'h'); f(10, 4, 11, 1, 'G');
        for (var i = 0; i < 14; i++) f(10 - i, 2 - Math.round(4 * Math.sin(i / 10)), 1, 2, i < 4 ? 'R' : 'W'); } },
      waffe: { name: 'Kompositbogen', farben: { W: '#3D2614', w: '#24180E', S: '#E9E2CF', B: '#C0392B' }, draw: function (f) { bogen(f, 4); f(24, 2, 2, 1, 'B'); f(24, 38, 2, 1, 'B'); f(23, 19, 3, 1, 'B'); f(23, 23, 3, 1, 'B'); } },
      neben: { name: 'Drei Pfeile', farben: { X: '#C3CBD2', W: '#C9A86A', V: '#C0392B', v: '#F2F2F2' }, draw: function (f) { for (var i = 0; i < 3; i++) { f(6 + i * 2, 13 + i, 1, 19, 'W'); f(5 + i * 2, 11 + i, 3, 2, i % 2 ? 'v' : 'V'); f(6 + i * 2, 32 + i, 1, 2, 'X'); } } },
      umhang: { name: 'Jägermantel mit großem Köcher', farben: { M: '#24403A', m: '#142A24', K: '#5E3C20', k: '#3D2614', V: '#C0392B', v: '#F2F2F2', A: '#C9A86A' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 36, 3); f(1, 4, 6, 18, 'K'); f(1, 4, 1, 18, 'k'); f(1, 4, 6, 1, 'k'); for (var i = 0; i < 5; i++) f(1 + i, -1 + (i % 2), 1, 5, i % 2 ? 'V' : 'v'); } } },
    { farben: { L: '#4E6E2A', l: '#35501C', T: '#C99A3E', t: '#8A6420', B: '#2E1D12', A: '#35501C', a: '#24380F', S: '#6B4423', s: '#4A2E18' },
      brust: function (f) { for (var i = 0; i < 3; i++) { f(4 + i * 2, 11 + i, 3, 3, 'G'); f(19 + i * 2, 13 - i, 3, 3, 'G'); } f(4, 13, 7, 2, 'g'); f(19, 13, 7, 2, 'g'); f(11, 15, 9, 1, 'T'); f(15, 16, 1, 6, 'T'); },
      brustFarben: { G: '#6F9E3A', g: '#4E6E2A' },
      kopf: { name: 'Kapuze mit Geweihkrone', farben: { G: '#35501C', g: '#24380F', H: '#C9A86A', h: '#8A6440', L: '#6F9E3A' }, draw: function (f) {
        f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g'); f(12, 5, 8, 1, 'g'); f(11, 6, 1, 7, 'g'); f(10, 13, 11, 2, 'G');
        f(11, -3, 1, 5, 'H'); f(9, -5, 1, 3, 'H'); f(10, -4, 1, 1, 'H'); f(12, -6, 1, 3, 'H'); f(19, -3, 1, 5, 'h'); f(21, -5, 1, 3, 'h'); f(20, -4, 1, 1, 'h'); f(18, -6, 1, 3, 'h');
        f(13, 0, 2, 2, 'L'); f(16, -1, 2, 2, 'L'); f(14, 4, 3, 1, 'H'); } },
      waffe: { name: 'Blätterbogen', farben: { W: '#C99A3E', w: '#8A6420', S: '#F2F2F2', L: '#6F9E3A' }, draw: function (f) { bogen(f, 4); f(27, 8, 2, 2, 'L'); f(28, 12, 2, 2, 'L'); f(27, 28, 2, 2, 'L'); f(28, 24, 2, 2, 'L'); f(23, 1, 2, 2, 'L'); f(23, 38, 2, 1, 'L'); } },
      neben: { name: 'Goldene Armschiene', farben: { G: '#E0B64A', g: '#A8781E', V: '#7FE07A', W: '#C9A86A' }, draw: function (f) { f(7, 16, 3, 6, 'G'); f(7, 16, 1, 6, 'g'); f(8, 12, 1, 22, 'W'); f(7, 10, 3, 2, 'V'); f(7, 34, 3, 1, 'V'); } },
      umhang: { name: 'Blättermantel', farben: { M: '#35501C', m: '#24380F', L: '#6F9E3A', G: '#C99A3E', K: '#6B4423', k: '#4A2E18', V: '#6F9E3A', v: '#C99A3E', A: '#C9A86A' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 37, 4); for (var i = 0; i < 7; i++) f(4 + i * 4, 36 + (i % 2), 3, 2, 'L'); for (var j = 0; j < 5; j++) { f(3, 18 + j * 4, 2, 2, 'L'); f(26, 20 + j * 4, 2, 2, 'L'); } koecher(f, -3); } } },
    { farben: { L: '#8A5A32', l: '#5E3C20', T: '#F2D06B', t: '#A8781E', B: '#2E1D12', A: '#5E3C20', a: '#3D2614', S: '#F2D06B', s: '#A8781E' },
      brust: function (f) { for (var i = 0; i < 4; i++) { f(3 + i, 10 + i * 2, 8 - i, 2, i % 2 ? 'W' : 'F'); f(19, 10 + i * 2, 8 - i, 2, i % 2 ? 'W' : 'F'); } f(11, 15, 9, 8, 'T'); f(13, 16, 5, 5, 't'); f(14, 17, 3, 3, 'T'); },
      brustFarben: { F: '#8A5A32', W: '#F2F2F2' },
      kopf: { name: 'Falkenhelm', farben: { B: '#6B4423', b: '#4A2E18', W: '#F2F2F2', G: '#F2D06B', g: '#A8781E', E: '#E8B04B', K: '#15181C' }, draw: function (f) {
        f(11, -2, 9, 3, 'B'); f(10, 1, 11, 6, 'B'); f(17, -2, 4, 9, 'b'); f(12, -3, 6, 1, 'B');
        f(19, 3, 3, 3, 'G'); f(22, 4, 2, 3, 'G'); f(23, 7, 1, 1, 'g'); f(20, 6, 3, 1, 'g'); f(14, 2, 3, 2, 'W'); f(15, 2, 2, 1, 'E'); f(16, 2, 1, 1, 'K');
        for (var i = 0; i < 6; i++) { f(9 - i, -2 + i, 2, 4, i % 2 ? 'W' : 'B'); f(21 + i, -3 + i, 2, 3, i % 2 ? 'W' : 'b'); } } },
      waffe: { name: 'Großer Goldbogen', farben: { W: '#F2D06B', w: '#A8781E', S: '#FFF2B0', H: '#FFF2B0' }, draw: function (f) {
        for (var y = -6; y <= 38; y++) { var x = 24 + Math.round(5 * Math.abs(Math.sin(Math.PI * (y + 6) / 22))); f(x, y, 2, 1, 'W'); f(x + 1, y, 1, 1, 'w'); }
        f(23, -5, 1, 43, 'S'); f(29, 4, 1, 1, 'H'); f(30, 30, 1, 1, 'H'); f(22, -7, 1, 1, 'H'); } },
      neben: { name: 'Falke', farben: { B: '#6B4423', b: '#4A2E18', W: '#F2F2F2', G: '#E8B04B', K: '#15181C', L: '#5E3C20' }, draw: function (f) {
        f(6, 19, 4, 4, 'L'); f(3, 12, 6, 7, 'B'); f(2, 13, 2, 5, 'b'); f(5, 14, 3, 4, 'W'); f(6, 9, 4, 4, 'B'); f(7, 10, 2, 2, 'W'); f(8, 10, 1, 1, 'K'); f(10, 11, 1, 1, 'G');
        f(0, 18, 4, 2, 'b'); f(-1, 19, 2, 2, 'B'); f(5, 18, 1, 2, 'G'); f(7, 18, 1, 2, 'G'); } },
      umhang: { name: 'Federmantel', farben: { M: '#6B4423', m: '#4A2E18', W: '#F2F2F2', G: '#F2D06B' }, draw: function (f) {
        mantelBreit(f, 'M', 'm', 38, 6); for (var y = 18; y < 38; y += 4) for (var x = 2 - ((y - 18) >> 2); x < 30 + ((y - 18) >> 2); x += 4) f(x, y, 2, 2, 'W'); f(8, 12, 15, 1, 'G'); } } }
  ]
};

var TITEL_SETS = [];
KLASSEN_SETS.forEach(function (k) {
  if (!TITEL_NAMEN[k.id]) return;
  var reihe = { klasse: k.id, titel: [{ name: TITEL_NAMEN[k.id][0], teile: k.teile }] };
  for (var t = 2; t <= 4; t++) (function (t) {
    var bau = TITEL_BAU[k.id][t], titel = TITEL_NAMEN[k.id][t - 1], stand = 'Titel ' + t + ' ' + titel, teile = {}, pre = k.id + '_t' + t + '_';
    // umgefärbte Teile aus Titel 1
    ['hose', 'schuhe', 'amulett'].forEach(function (platz) {
      ableiten(pre + platz, k.teile[platz], TEILE[k.teile[platz]].name + ' · ' + titel, stand, Object.assign({ Z: '#E0B64A' }, bau.farben), function (p, f) { zier(p, t, f); });
      teile[platz] = pre + platz;
    });
    ableiten(pre + 'oberkoerper', k.teile.oberkoerper, 'Rüstung · ' + titel, stand, Object.assign({ Z: '#E0B64A' }, bau.farben, bau.brustFarben || {}), function (p, f) { bau.brust(f); });
    teile.oberkoerper = pre + 'oberkoerper';
    // neu gezeichnete Teile
    [['kopf', bau.kopf], ['waffe', bau.waffe], ['nebenhand', bau.neben], ['umhang', bau.umhang]].forEach(function (e) {
      teil(pre + e[0], e[0], e[1].name, stand, e[1].farben, e[1].draw); teile[e[0]] = pre + e[0];
    });
    reihe.titel.push({ name: titel, teile: teile });
  })(t);
  TITEL_SETS.push(reihe);
});


function titelBlatt() {
  var el = document.getElementById('titel'); if (!el) return;
  var KN = { ritter: 'Ritter', paladin: 'Paladin', assassine: 'Assassine', magier: 'Magier', moench: 'Mönch', bogen_a: 'Bogenschütze' };
  el.innerHTML = TITEL_SETS.map(function (r) {
    return '<div class="paar"><h3>' + KN[r.klasse] + '</h3><div class="zwei">' + r.titel.map(function (t, i) {
      return '<figure>' + alsSvg(figur(t.teile), 3, false, t.name) + '<figcaption><b>Titel ' + (i + 1) + '</b>' + t.name + '</figcaption></figure>';
    }).join('') + '</div></div>';
  }).join('');
  var sk = document.getElementById('sonder'); if (!sk) return;
  sk.innerHTML = '<div class="paar"><h3>Sonderklassen</h3><div class="zwei">' + SONDER_SETS.map(function (s) {
    return '<figure>' + alsSvg(figur(s.fertig), 3, false, s.name) + '<figcaption><b>' + s.name + '</b>' + s.wie + '</figcaption></figure>';
  }).join('') + '</div></div>';
}
if (typeof module !== 'undefined') module.exports = { TITEL_SETS: TITEL_SETS };
