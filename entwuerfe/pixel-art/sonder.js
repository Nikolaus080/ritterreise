// Ritterreise – Sonderklassen-Sets (seit 11.12. eigene Datei, von Hand gezeichnet).
// Wunsch Nikolaus 11.12.: Sonderklassen sollen sich extravagant abheben, Stil wie die Titel-Sets.
// Schattenmagier: großer Hut, funkelnder Kristall, Gesicht im Schatten. Templer: Kreuzritter. Runenritter: Elektrizität.
// Braucht teil(), TEILE, kette() aus teile.js und kArme(), kBeine(), kSchuhe(), koecher() aus klassen.js.
// Leinwand 40×48: Teile dürfen bei x −4…35 und y −8…39 zeichnen. Alle Hilfsfunktionen beginnen mit sk, damit nichts mit titel.js kollidiert.

function skLinie(f, x0, y0, x1, y1, c) {
  var dx = Math.abs(x1 - x0), dy = Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1, e = dx - dy;
  for (;;) { f(x0, y0, 1, 1, c); if (x0 === x1 && y0 === y1) break; var e2 = 2 * e; if (e2 > -dy) { e -= dy; x0 += sx; } if (e2 < dx) { e += dx; y0 += sy; } }
}
function skBlitz(f, p, c, k) { for (var i = 0; i + 3 < p.length; i += 2) skLinie(f, p[i], p[i + 1], p[i + 2], p[i + 3], c); if (k) f(p[0], p[1], 1, 1, k); }
function skFunkel(f, x, y, c, k) { f(x - 1, y, 3, 1, c); f(x, y - 1, 1, 3, c); f(x, y, 1, 1, k); }
function skStern(f, x, y, c, k) { f(x - 2, y, 5, 1, c); f(x, y - 2, 1, 5, c); f(x - 1, y - 1, 3, 3, c); f(x, y, 1, 1, k); }
function skAbleiten(id, basisId, platz, name, set, farben, extra) {
  var b = TEILE[basisId], fa = {};
  Object.keys(b.farben).forEach(function (k) { fa[k] = b.farben[k]; });
  Object.keys(farben || {}).forEach(function (k) { fa[k] = farben[k]; });
  teil(id, platz, name, 'Sonderklasse ' + set, fa, function (f) { b.draw(f); if (extra) extra(f); });
}
function skTeil(id, platz, name, set, farben, draw) { teil(id, platz, name, 'Sonderklasse ' + set, farben, draw); }

// ===================== Schattenmagier (Mönch + Magier) =====================
var SK_SM = 'Schattenmagier';
skTeil('sk_sm_hut', 'kopf', 'Riesiger Schattenhut', SK_SM, { V: '#2E2245', v: '#1B1430', B: '#9B5FD6', b: '#6A3BA8', n: '#0C0912', L: '#F0C8FF', M: '#241A36', m: '#150F22', K: '#C89BFF' }, function (f) {
  // Schatten statt Gesicht, nur zwei glühende Augen; hoher Kragen bis unter die Augen
  f(10, 6, 11, 8, 'n'); f(20, 9, 1, 1, 'n'); f(13, 9, 2, 1, 'L'); f(17, 9, 2, 1, 'L');
  f(9, 11, 13, 3, 'M'); f(18, 11, 4, 3, 'm'); f(8, 10, 2, 4, 'M'); f(21, 10, 2, 4, 'm'); f(15, 11, 1, 3, 'm');
  // breite, hängende Krempe
  f(2, 6, 27, 1, 'V'); f(3, 7, 25, 1, 'v'); f(1, 7, 2, 1, 'V'); f(28, 7, 2, 1, 'v'); f(0, 8, 2, 1, 'V'); f(29, 8, 2, 1, 'v'); f(20, 6, 9, 1, 'v');
  // hoher Kegel, Spitze knickt weit nach hinten
  var reihen = [[3, 9, 13], [2, 10, 11], [1, 10, 10], [0, 11, 9], [-1, 11, 8], [-2, 12, 7], [-3, 12, 6], [-4, 13, 5], [-5, 12, 4], [-6, 10, 4], [-7, 7, 5], [-8, 4, 5]];
  reihen.forEach(function (r) { f(r[1], r[0], r[2], 1, 'V'); f(r[1] + r[2] - 2, r[0], 2, 1, 'v'); });
  f(3, -7, 2, 2, 'V'); f(2, -6, 2, 2, 'v'); f(1, -5, 2, 1, 'B');
  // Band mit Mondsichel
  f(9, 4, 13, 2, 'B'); f(18, 4, 4, 2, 'b'); f(14, 3, 3, 1, 'K'); f(13, 2, 1, 1, 'K'); f(14, 1, 1, 1, 'K');
  f(16, -2, 1, 1, 'B'); f(12, -4, 1, 1, 'B');
});
skTeil('sk_sm_stab', 'waffe', 'Stab des funkelnden Abgrunds', SK_SM, { W: '#3A2A3E', w: '#22182A', K: '#D8B4FF', k: '#8A4FD8', j: '#5A2A9E', X: '#FFFFFF', G: '#B07FE0' }, function (f) {
  f(23, 3, 2, 34, 'W'); f(24, 3, 1, 34, 'w');
  // Klauen halten den Kristall
  f(20, 0, 1, 4, 'w'); f(21, 3, 2, 1, 'W'); f(27, 0, 1, 4, 'w'); f(25, 3, 2, 1, 'w'); f(19, -1, 1, 1, 'w'); f(28, -1, 1, 1, 'w');
  // großer Kristall
  f(23, -7, 2, 1, 'K'); f(22, -6, 4, 1, 'K'); f(21, -5, 6, 6, 'k'); f(22, 1, 4, 1, 'j'); f(23, 2, 2, 1, 'j');
  f(21, -5, 2, 4, 'K'); f(23, -5, 1, 2, 'X'); f(25, -5, 2, 6, 'j'); f(22, -1, 1, 1, 'K');
  // Funkeln rundherum
  skStern(f, 31, -5, 'K', 'X'); skFunkel(f, 18, -6, 'K', 'X'); skFunkel(f, 30, 3, 'G', 'X'); f(28, -8, 1, 1, 'K'); f(33, 0, 1, 1, 'G'); f(19, 4, 1, 1, 'G');
});
skAbleiten('sk_sm_robe', 'ma_robe', 'oberkoerper', 'Schattenrobe mit Gürtelstrick', SK_SM, { V: '#2E2442', v: '#1D162C', S: '#9B5FD6', B: '#C89BFF', O: '#6A3BA8' }, function (f) {
  f(10, 23, 11, 1, 'O'); f(11, 24, 1, 5, 'O'); f(14, 14, 3, 1, 'v'); f(10, 29, 3, 1, 'S'); f(11, 14, 1, 8, 'S'); f(19, 14, 1, 8, 'O');
});
skTeil('sk_sm_kugel', 'nebenhand', 'Schattenkugel', SK_SM, { n: '#140E20', k: '#7A3FC0', K: '#D8B4FF', X: '#FFFFFF' }, function (f) {
  f(4, 15, 4, 6, 'n'); f(3, 16, 6, 4, 'n'); f(4, 16, 1, 1, 'K'); f(6, 17, 2, 1, 'k'); f(5, 18, 2, 1, 'k'); f(4, 19, 1, 1, 'k');
  f(5, 21, 1, 1, 'k'); f(6, 22, 1, 1, 'k'); skFunkel(f, 1, 13, 'K', 'X'); f(9, 13, 1, 1, 'K');
});
skAbleiten('sk_sm_kristall', 'ma_kristall', 'amulett', 'Violetter Kristallanhänger', SK_SM, { K: '#C89BFF', k: '#7A3FC0' });
skTeil('sk_sm_mantel', 'umhang', 'Zerfließender Schattenmantel', SK_SM, { M: '#1E1630', m: '#110C1C', S: '#9B5FD6', R: '#3A2A50' }, function (f) {
  f(7, 12, 17, 25, 'M'); f(20, 12, 4, 25, 'm');
  for (var y = 16; y < 37; y++) { var w = Math.min(4, 1 + ((y - 16) >> 2)); f(7 - w, y, w, 1, 'M'); f(24, y, w, 1, 'm'); }
  // zerfließender Saum und Rauchfetzen
  f(3, 37, 2, 1, 'M'); f(8, 37, 2, 1, 'M'); f(21, 37, 2, 1, 'm'); f(26, 37, 2, 1, 'm');
  f(1, 33, 1, 2, 'R'); f(0, 29, 1, 1, 'R'); f(30, 31, 1, 2, 'R'); f(31, 27, 1, 1, 'R'); f(1, 38, 1, 1, 'R'); f(29, 38, 1, 1, 'R');
  f(4, 25, 1, 1, 'S'); f(26, 21, 1, 1, 'S'); f(5, 33, 1, 1, 'S'); f(25, 34, 1, 1, 'S');
});
skAbleiten('sk_sm_hose', 'mo_hose', 'hose', 'Weite Schattenhose', SK_SM, { A: '#2A2236', a: '#1A1424' });
skAbleiten('sk_sm_schuhe', 'ma_schuhe', 'schuhe', 'Spitze Schattenschuhe', SK_SM, { S: '#2A2236', s: '#140E20' });

// ===================== Templer (Mönch + Assassine) – Kreuzritter =====================
var SK_TP = 'Templer';
skTeil('sk_tp_helm', 'kopf', 'Zuckerhut-Helm mit Kreuz und Helmtuch', SK_TP, { S: '#E3E8EC', s: '#9AA4AC', d: '#1E2226', R: '#B3261E', r: '#7A1712', W: '#F2EEE2', w: '#C9C1AC', C: '#9AA4AC', c: '#5F686F' }, function (f) {
  // Helmtuch weht nach hinten links
  f(3, 2, 8, 2, 'W'); f(1, 4, 9, 2, 'w'); f(-1, 6, 6, 2, 'W'); f(-2, 8, 4, 1, 'w'); f(5, 5, 4, 1, 'R'); f(1, 7, 3, 1, 'R');
  // Kettenkragen unter dem Helm
  kette(f, 9, 12, 13, 3);
  // spitz zulaufender Helm, ganz geschlossen
  f(14, -4, 3, 1, 'S'); f(13, -3, 5, 1, 'S'); f(12, -2, 7, 1, 'S'); f(11, -1, 9, 1, 'S'); f(10, 0, 11, 12, 'S');
  f(17, -2, 2, 14, 's'); f(19, -1, 2, 13, 's');
  // rotes Kreuz, Sehschlitz durch den Querbalken
  f(15, -3, 2, 14, 'R'); f(11, 4, 10, 2, 'R'); f(16, -3, 1, 14, 'r'); f(18, 4, 3, 2, 'r');
  f(11, 6, 4, 1, 'd'); f(17, 6, 4, 1, 'd');
  f(18, 8, 1, 1, 'd'); f(20, 8, 1, 1, 'd'); f(18, 10, 1, 1, 'd'); f(20, 10, 1, 1, 'd'); f(12, 9, 1, 1, 'd'); f(12, 11, 1, 1, 'd');
});
skTeil('sk_tp_rock', 'oberkoerper', 'Wappenrock mit großem Kreuz', SK_TP, { C: '#9AA4AC', c: '#5F686F', W: '#F2EEE2', w: '#C9C1AC', R: '#B3261E', r: '#7A1712', L: '#3D2A18', B: '#D9AE4A' }, function (f) {
  kette(f, 7, 14, 3, 8); kette(f, 20, 14, 3, 3); kette(f, 21, 17, 2, 2);
  f(9, 14, 13, 16, 'W'); f(18, 14, 4, 16, 'w'); f(14, 14, 3, 1, 'C');
  f(14, 15, 3, 12, 'R'); f(10, 17, 11, 3, 'R'); f(16, 15, 1, 12, 'r'); f(18, 17, 3, 3, 'r');
  f(9, 22, 13, 1, 'L'); f(14, 22, 3, 1, 'B');
  f(9, 29, 2, 1, 'w'); f(13, 29, 1, 1, 'R'); f(17, 29, 1, 1, 'R');
});
skTeil('sk_tp_schwert', 'waffe', 'Kreuzfahrerschwert', SK_TP, { X: '#FFFFFF', x: '#B3BDC6', B: '#D9AE4A', b: '#8A5A12', G: '#7A1712', R: '#B3261E' }, function (f) {
  f(23, -7, 2, 26, 'X'); f(24, -7, 1, 26, 'x'); f(23, -8, 1, 1, 'X'); f(23, 4, 1, 12, 'x');
  f(17, 19, 14, 2, 'B'); f(17, 20, 14, 1, 'b'); f(16, 18, 2, 1, 'B'); f(30, 18, 2, 1, 'B');
  f(23, 21, 2, 3, 'G'); f(22, 24, 4, 2, 'B'); f(23, 24, 2, 1, 'R');
});
skTeil('sk_tp_schild', 'nebenhand', 'Großer Kreuzschild', SK_TP, { W: '#F2EEE2', w: '#C9C1AC', R: '#B3261E', r: '#7A1712', B: '#D9AE4A' }, function (f) {
  f(0, 13, 12, 11, 'W'); f(1, 24, 10, 2, 'W'); f(2, 26, 8, 2, 'W'); f(3, 28, 6, 2, 'W'); f(4, 30, 4, 1, 'W'); f(5, 31, 2, 1, 'W');
  f(9, 14, 3, 12, 'w');
  f(5, 14, 2, 17, 'R'); f(1, 17, 10, 2, 'R'); f(6, 14, 1, 17, 'r');
  f(0, 13, 12, 1, 'B'); f(0, 13, 1, 11, 'B'); f(11, 13, 1, 11, 'B'); f(1, 24, 1, 2, 'B'); f(10, 24, 1, 2, 'B'); f(2, 26, 1, 2, 'B'); f(9, 26, 1, 2, 'B'); f(3, 28, 1, 2, 'B'); f(8, 28, 1, 2, 'B'); f(4, 30, 1, 1, 'B'); f(7, 30, 1, 1, 'B');
});
skTeil('sk_tp_rosenkranz', 'amulett', 'Gebetskette mit Kreuz', SK_TP, { K: '#5A3A22', k: '#3D2A18', B: '#D9AE4A' }, function (f) {
  f(19, 23, 1, 1, 'K'); f(20, 24, 1, 1, 'k'); f(20, 25, 1, 1, 'K'); f(19, 26, 1, 1, 'k'); f(19, 27, 1, 1, 'K');
  f(19, 28, 1, 4, 'B'); f(18, 29, 3, 1, 'B');
});
skTeil('sk_tp_mantel', 'umhang', 'Weißer Ordensmantel', SK_TP, { M: '#F2EEE2', m: '#C9C1AC', R: '#B3261E', r: '#7A1712' }, function (f) {
  f(7, 12, 17, 26, 'M'); f(20, 12, 4, 26, 'm');
  for (var y = 15; y < 38; y++) { var w = Math.min(4, 1 + ((y - 15) >> 2)); f(7 - w, y, w, 1, 'M'); f(24, y, w, 1, 'm'); }
  f(3, 37, 25, 1, 'R'); f(3, 36, 1, 1, 'r'); f(27, 36, 1, 1, 'r');
  f(25, 24, 3, 1, 'R'); f(26, 23, 1, 4, 'R'); f(3, 26, 1, 3, 'r');
});
skAbleiten('sk_tp_hose', 'ri_beine', 'hose', 'Kettenbeinlinge', SK_TP, {});
skAbleiten('sk_tp_schuhe', 'as_schuhe', 'schuhe', 'Lederstiefel', SK_TP, { S: '#4A3020', s: '#2E1D12' });

// ===================== Runenritter (Magier + Ritter) – Elektrizität =====================
var SK_RR = 'Runenritter';
var RR_F = { S: '#5A6680', s: '#3A4458', d: '#10141E', X: '#E6FCFF', x: '#5FD8F5', K: '#9FF0FF', T: '#AAB6CC', C: '#4A5468', c: '#2C3444', M: '#1E2648', m: '#121834', L: '#2A2018' };
skTeil('sk_rr_helm', 'kopf', 'Sturmhelm mit Blitzkamm', SK_RR, RR_F, function (f) {
  // Blitzkamm: drei Zacken aus Elektrizität
  skBlitz(f, [15, -1, 13, -4, 16, -5, 14, -8], 'x', 'X'); skBlitz(f, [18, 0, 20, -3, 18, -4, 21, -7], 'x'); f(14, -7, 1, 1, 'X'); f(20, -6, 1, 1, 'X');
  // runder, geschlossener Helm mit leuchtendem Visier
  f(12, -1, 7, 1, 'S'); f(11, 0, 9, 1, 'S'); f(10, 1, 11, 12, 'S'); f(17, 0, 4, 13, 's');
  f(11, 6, 10, 2, 'd'); f(12, 6, 3, 1, 'K'); f(17, 6, 3, 1, 'K'); f(15, 8, 1, 4, 'd');
  f(10, 3, 11, 1, 'T'); f(15, 1, 1, 2, 'K'); f(9, 12, 13, 2, 's'); f(12, 12, 1, 1, 'x'); f(18, 12, 1, 1, 'x');
});
skTeil('sk_rr_brust', 'oberkoerper', 'Runenpanzer', SK_RR, RR_F, function (f) {
  kette(f, 7, 14, 3, 8); kette(f, 20, 14, 3, 3); kette(f, 21, 17, 2, 2); kette(f, 10, 14, 11, 10);
  f(11, 15, 9, 7, 'S'); f(17, 15, 3, 7, 's');
  // Schulterplatten mit Leuchtkante
  f(5, 12, 6, 4, 'S'); f(5, 15, 6, 1, 'x'); f(19, 12, 6, 4, 's'); f(19, 15, 6, 1, 'x'); f(7, 11, 3, 1, 'T'); f(21, 11, 3, 1, 'T');
  // Rune ᛉ leuchtet auf der Brust
  f(15, 16, 1, 6, 'K'); f(13, 16, 1, 2, 'K'); f(14, 18, 1, 1, 'K'); f(17, 16, 1, 2, 'K'); f(16, 18, 1, 1, 'K');
  f(10, 22, 11, 1, 'L'); f(14, 22, 3, 1, 'x');
});
skTeil('sk_rr_schwert', 'waffe', 'Donnerklinge', SK_RR, RR_F, function (f) {
  // Blitze springen von der Klinge (hinter allem anderen)
  skBlitz(f, [26, -4, 29, -2, 28, 1, 32, 3, 31, 6, 34, 8], 'x', 'X');
    skBlitz(f, [29, 20, 31, 23, 30, 26, 33, 29, 32, 31], 'x', 'X');
  f(22, -6, 4, 25, 'x'); f(23, -6, 2, 25, 'X'); f(23, -7, 2, 1, 'x'); f(23, -8, 1, 1, 'X');
  f(23, -2, 1, 1, 'x'); f(24, 3, 1, 1, 'x'); f(23, 8, 1, 1, 'x'); f(24, 13, 1, 1, 'x');
  f(18, 19, 12, 1, 'T'); f(18, 18, 2, 1, 'x'); f(28, 18, 2, 1, 'x'); f(23, 20, 2, 3, 'L'); f(23, 23, 2, 1, 'K');
});
skTeil('sk_rr_kugel', 'nebenhand', 'Gefangener Blitz', SK_RR, RR_F, function (f) {
  skBlitz(f, [4, 18, 1, 15, 2, 12, -1, 10], 'x', 'X');
    skBlitz(f, [8, 23, 9, 27, 7, 30, 9, 33], 'x', 'X');
  f(4, 17, 4, 7, 'x'); f(3, 18, 6, 5, 'x'); f(4, 18, 4, 5, 'K'); f(5, 19, 2, 3, 'X');
});
skAbleiten('sk_rr_kristall', 'ma_kristall', 'amulett', 'Sturmkristall', SK_RR, { K: '#9FF0FF', k: '#5FD8F5' });
skTeil('sk_rr_mantel', 'umhang', 'Sturmmantel mit Runensaum', SK_RR, RR_F, function (f) {
  skBlitz(f, [33, 12, 31, 15, 34, 17, 32, 20], 'x');
  f(7, 12, 17, 25, 'M'); f(20, 12, 4, 25, 'm');
  for (var y = 16; y < 37; y++) { var w = Math.min(4, 1 + ((y - 16) >> 2)); f(7 - w, y, w, 1, 'M'); f(24, y, w, 1, 'm'); }
  f(3, 36, 25, 1, 'x'); skBlitz(f, [5, 20, 4, 24, 6, 27, 4, 31], 'K'); skBlitz(f, [26, 22, 27, 26, 25, 29, 27, 33], 'K');
});
skAbleiten('sk_rr_beine', 'ri_beine', 'hose', 'Dunkle Kettenbeinlinge', SK_RR, { C: '#4A5468', c: '#2C3444', S: '#5A6680' }, function (f) { f(12, 31, 1, 1, 'S'); });
skAbleiten('sk_rr_schuhe', 'ri_schuhe', 'schuhe', 'Sturmschuhe', SK_RR, { S: '#5A6680', s: '#3A4458', d: '#5FD8F5' });

// ===================== Klingentänzer (Assassine + Ritter) =====================
var SK_KT = 'Klingentänzer';
var KT_F = { G: '#5A1F2A', g: '#3A1018', T: '#2A0E14', R: '#D0402F', r: '#8E2F2A', X: '#F2F5F7', x: '#B3BDC6', B: '#E0B64A', b: '#9A7020', S: '#DDE3E8', s: '#9AA4AC', C: '#9AA4AC', c: '#5F686F', L: '#3D2A18', Y: '#C8402E' };
skTeil('sk_kt_kapuze', 'kopf', 'Kapuze mit Goldreif und Schal', SK_KT, KT_F, function (f) {
  // langer Schal weht nach hinten
  f(1, 11, 9, 2, 'R'); f(-2, 10, 4, 2, 'R'); f(-4, 9, 3, 2, 'r'); f(2, 13, 7, 1, 'r'); f(-1, 13, 3, 2, 'R'); f(-3, 15, 3, 1, 'r');
  f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g'); f(19, 2, 2, 4, 'g'); f(11, 6, 1, 7, 'g');
  f(10, 4, 11, 1, 'B'); f(15, 3, 1, 1, 'B'); f(15, 4, 1, 1, 'Y'); f(19, 4, 2, 1, 'b');
  // Halbmaske bis über die Nase
  f(12, 9, 9, 4, 'T'); f(12, 9, 9, 1, 'R'); f(10, 13, 11, 1, 'R'); f(18, 13, 3, 1, 'r');
});
skAbleiten('sk_kt_brust', 'ri_brust', 'oberkoerper', 'Brustplatte mit Schärpe', SK_KT, KT_F, function (f) {
  for (var i = 0; i < 8; i++) f(11 + i, 15 + i, 2, 1, 'R');
  f(10, 22, 11, 1, 'B'); f(4, 12, 6, 3, 'S'); f(4, 14, 6, 1, 'B'); f(4, 11, 3, 1, 'B'); f(20, 12, 5, 3, 'S'); f(20, 14, 5, 1, 'B'); f(23, 11, 2, 1, 'B');
});
skTeil('sk_kt_saebel', 'waffe', 'Tanzsäbel', SK_KT, KT_F, function (f) {
  // breite, gebogene Klinge, zur Spitze hin breiter
  for (var y = -3; y <= 18; y++) { var x = 22 + Math.round(6 * Math.pow((18 - y) / 21, 2)), w = y < 6 ? 4 : 3; f(x, y, w, 1, 'X'); f(x + w - 1, y, 1, 1, 'x'); }
  f(27, -4, 2, 1, 'X'); f(28, -5, 1, 1, 'X'); f(23, 4, 1, 1, 'Y'); f(24, 10, 1, 1, 'Y');
  f(20, 19, 8, 1, 'B'); f(20, 18, 1, 1, 'B'); f(27, 20, 1, 1, 'B'); f(23, 20, 2, 3, 'L'); f(23, 23, 2, 1, 'Y');
});
skTeil('sk_kt_saebel2', 'nebenhand', 'Zweiter Säbel', SK_KT, KT_F, function (f) {
  f(5, 23, 6, 1, 'B'); f(7, 21, 2, 2, 'L'); f(7, 20, 2, 1, 'Y');
  for (var y = 24; y <= 36; y++) { var x = 7 - Math.round(8 * Math.pow((y - 24) / 12, 2)), w = y > 30 ? 3 : 2; f(x, y, w, 1, 'X'); f(x, y, 1, 1, 'x'); }
});
skAbleiten('sk_kt_stein', 'as_stein', 'amulett', 'Blutstein', SK_KT, { K: '#D0402F', k: '#8E2F2A' });
skTeil('sk_kt_umhang', 'umhang', 'Wehender Tänzerumhang', SK_KT, { M: '#6E1C26', m: '#3E0E16', B: '#E0B64A' }, function (f) {
  f(8, 13, 15, 21, 'M'); f(20, 13, 3, 21, 'm');
  for (var y = 15; y < 34; y++) { var w = Math.min(6, (y - 13) >> 1); f(8 - w, y, w, 1, 'M'); }
  f(23, 18, 2, 16, 'm');
  // zerfranster Saum, nach links wehend
  f(-1, 32, 3, 3, 'M'); f(3, 34, 3, 2, 'M'); f(9, 34, 3, 1, 'M'); f(17, 34, 2, 2, 'm'); f(22, 34, 2, 1, 'm');
  f(2, 31, 6, 1, 'B'); f(-1, 34, 2, 1, 'B');
});
skAbleiten('sk_kt_hose', 'as_hose', 'hose', 'Dunkle Hose', SK_KT, { A: '#2E2E36', a: '#1C1C22' });
skAbleiten('sk_kt_schuhe', 'ri_schuhe', 'schuhe', 'Eisenschuhe', SK_KT, { d: '#9A7020' });

// ===================== Waldläufer (Assassine + Bogenschütze) =====================
var SK_WL = 'Waldläufer';
var WL_F = { G: '#2F4A2C', g: '#1F331E', T: '#26301F', n: '#121A12', Y: '#B8E06A', V: '#6E9E3A', v: '#3E6A2A', W: '#6B4423', w: '#4A2E18', S: '#E9E2CF', K: '#1E1E26', k: '#3A3A4A', B: '#E0B64A', L: '#6B4A2A', l: '#4A3220', M: '#2A3E26', m: '#18261A', A: '#C9A86A' };
skTeil('sk_wl_kapuze', 'kopf', 'Blätterkapuze', SK_WL, WL_F, function (f) {
  // langer Zipfel nach hinten, Blätterkranz am Rand, Gesicht im Schatten mit hellen Augen
  f(3, 3, 4, 2, 'G'); f(1, 5, 4, 2, 'g'); f(0, 7, 2, 1, 'g');
  f(12, 0, 7, 1, 'G'); f(10, 1, 11, 5, 'G'); f(7, 3, 5, 11, 'G'); f(7, 6, 2, 8, 'g'); f(19, 1, 2, 5, 'g');
  f(11, 6, 10, 4, 'n'); f(20, 9, 1, 1, 'n'); f(13, 8, 2, 1, 'Y'); f(17, 8, 2, 1, 'Y');
  f(11, 10, 10, 3, 'T'); f(10, 13, 11, 1, 'G'); f(11, 6, 1, 7, 'g');
  // drei Blätter am Kapuzenrand
  f(12, -1, 2, 1, 'V'); f(11, 0, 1, 1, 'v'); f(15, -2, 1, 2, 'V'); f(16, -1, 1, 1, 'v'); f(18, -1, 2, 1, 'V'); f(20, 0, 1, 1, 'v');
});
skAbleiten('sk_wl_wams', 'bs_a_wams', 'oberkoerper', 'Lederwams mit Blätterschulter', SK_WL, { L: '#4A3A2A', l: '#2E2418', T: '#2F4A2C', t: '#1F331E', B: '#2A1E12', V: '#6E9E3A', v: '#3E6A2A' }, function (f) {
  f(19, 12, 6, 2, 'V'); f(20, 14, 5, 2, 'v'); f(18, 11, 2, 1, 'V'); f(23, 11, 2, 1, 'v'); f(25, 13, 1, 2, 'V');
});
skAbleiten('sk_wl_bogen', 'bs_a_bogen', 'waffe', 'Rankenbogen', SK_WL, { W: '#5A3A22', w: '#3A2414', S: '#E9E2CF', V: '#6E9E3A', v: '#3E6A2A', Y: '#B8E06A' }, function (f) {
  f(26, -1, 2, 3, 'W'); f(27, -3, 2, 2, 'w'); f(26, 38, 2, 1, 'w');
  f(28, 4, 2, 1, 'V'); f(29, 5, 1, 1, 'v'); f(29, 9, 2, 1, 'V'); f(29, 14, 2, 1, 'v'); f(28, 25, 2, 1, 'V'); f(29, 30, 2, 1, 'v'); f(28, 34, 2, 1, 'V');
  f(29, -4, 1, 1, 'V'); f(30, -5, 1, 2, 'Y');
});
skTeil('sk_wl_rabe', 'nebenhand', 'Rabe auf der Schulter', SK_WL, { K: '#1C2030', k: '#3E4862', j: '#5E6A88', B: '#E0B64A', N: '#55505A' }, function (f) {
  // sitzt auf der linken Schulter, Schnabel nach außen
  f(4, 6, 6, 6, 'K'); f(3, 7, 8, 4, 'K'); f(5, 12, 4, 1, 'K'); f(9, 11, 2, 3, 'K'); f(10, 13, 2, 2, 'k');
  f(5, 8, 5, 3, 'k'); f(6, 9, 4, 1, 'j'); f(7, 10, 3, 1, 'k');
  f(2, 2, 4, 4, 'K'); f(3, 1, 2, 1, 'K'); f(-1, 4, 3, 1, 'N'); f(0, 3, 2, 1, 'N'); f(3, 3, 1, 1, 'B'); f(4, 2, 1, 1, 'k');
  f(6, 13, 1, 1, 'N'); f(8, 13, 1, 1, 'N');
});
skAbleiten('sk_wl_feder', 'bs_a_feder', 'amulett', 'Rabenfeder', SK_WL, { V: '#3A3A4A', v: '#1E1E26' });
skAbleiten('sk_wl_umhang', 'bs_a_umhang', 'umhang', 'Blättermantel mit Köcher', SK_WL, { M: '#2A3E26', m: '#18261A', V: '#E9E2CF', v: '#6E9E3A' }, function (f) {
  [[4, 35, 'M'], [7, 35, 'M'], [10, 35, 'M'], [14, 35, 'm'], [18, 35, 'm'], [22, 35, 'm'], [25, 35, 'm']].forEach(function (p) { f(p[0], p[1], 2, 1, p[2]); });
  f(5, 36, 1, 1, 'M'); f(11, 36, 1, 1, 'M'); f(19, 36, 1, 1, 'm'); f(25, 36, 1, 1, 'm');
  f(5, 22, 1, 1, 'v'); f(24, 26, 1, 1, 'v'); f(6, 30, 1, 1, 'v'); f(23, 31, 1, 1, 'v'); f(4, 34, 1, 1, 'v'); f(26, 34, 1, 1, 'v');
});
skAbleiten('sk_wl_hose', 'as_hose', 'hose', 'Dunkelgrüne Hose', SK_WL, { A: '#2A3226', a: '#1A2018' });
skAbleiten('sk_wl_stiefel', 'bs_a_stiefel', 'schuhe', 'Weiche Stiefel', SK_WL, { S: '#4A3A2A', s: '#2E2418' });

// Sonderklassen (Brückenskill in Klammern); teile = fertig, damit titelBlatt() und build2.js sie wie bisher zeigen
var SONDER_SETS = [
  { id: 'klingentaenzer', name: 'Klingentänzer', wie: 'Assassine + Ritter (Muscle-up)',
    teile: { kopf: 'sk_kt_kapuze', oberkoerper: 'sk_kt_brust', hose: 'sk_kt_hose', schuhe: 'sk_kt_schuhe', waffe: 'sk_kt_saebel', nebenhand: 'sk_kt_saebel2', amulett: 'sk_kt_stein', umhang: 'sk_kt_umhang' } },
  { id: 'runenritter', name: 'Runenritter', wie: 'Magier + Ritter (Planche)',
    teile: { kopf: 'sk_rr_helm', oberkoerper: 'sk_rr_brust', hose: 'sk_rr_beine', schuhe: 'sk_rr_schuhe', waffe: 'sk_rr_schwert', nebenhand: 'sk_rr_kugel', amulett: 'sk_rr_kristall', umhang: 'sk_rr_mantel' } },
  { id: 'schattenmagier', name: 'Schattenmagier', wie: 'Mönch + Magier (Human Flag)',
    teile: { kopf: 'sk_sm_hut', oberkoerper: 'sk_sm_robe', hose: 'sk_sm_hose', schuhe: 'sk_sm_schuhe', waffe: 'sk_sm_stab', nebenhand: 'sk_sm_kugel', amulett: 'sk_sm_kristall', umhang: 'sk_sm_mantel' } },
  { id: 'templer', name: 'Templer', wie: 'Mönch + Assassine (Back Lever)',
    teile: { kopf: 'sk_tp_helm', oberkoerper: 'sk_tp_rock', hose: 'sk_tp_hose', schuhe: 'sk_tp_schuhe', waffe: 'sk_tp_schwert', nebenhand: 'sk_tp_schild', amulett: 'sk_tp_rosenkranz', umhang: 'sk_tp_mantel' } },
  { id: 'waldlaeufer', name: 'Waldläufer (Arbeitsname)', wie: 'Assassine + Bogenschütze (Archer-Klimmzug)',
    teile: { kopf: 'sk_wl_kapuze', oberkoerper: 'sk_wl_wams', hose: 'sk_wl_hose', schuhe: 'sk_wl_stiefel', waffe: 'sk_wl_bogen', nebenhand: 'sk_wl_rabe', amulett: 'sk_wl_feder', umhang: 'sk_wl_umhang' } }
];
SONDER_SETS.forEach(function (s) { s.fertig = s.teile; });

if (typeof module !== 'undefined') module.exports = { SONDER_SETS: SONDER_SETS };
