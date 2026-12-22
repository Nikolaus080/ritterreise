// Ritterreise – Roter Drache neu gezeichnet (11.12., Vorbild Nikolaus: Drache von der Seite mit großem Flügel, aber rot).
// Ersetzt drache_a in MONSTER. 64 × 40, Kopf links, Rauch aus den Nüstern.
var ROTER_DRACHE = (function () {
  var farben = { R: '#B8322A', r: '#7A1E1A', d: '#3A0C0C', H: '#E0584A', B: '#F2D6A8', b: '#C9A878', W: '#A82E26', w: '#741C18', K: '#F2EEE6', k: '#B8B0A0', E: '#FFE45A', S: '#D8DEE3', s: '#9AA4AC' };
  function ell(f, cx, cy, rx, ry, c) { for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry))); if (w > 0) f(cx - w, cy + y, 2 * w, 1, c); } }
  function lin(f, x0, y0, x1, y1, t, c) { var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (var i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); }
  function poly(f, p, c) {
    var x0 = 99, x1 = -99, y0 = 99, y1 = -99; p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
      var px = x + 0.5, py = y + 0.5, inn = false;
      for (var i = 0, j = p.length - 1; i < p.length; j = i++) { var a = p[i], b = p[j]; if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) inn = !inn; }
      if (inn) f(x, y, 1, 1, c);
    }
  }
  function draw(f0) {
    var f = function (x, y, w, h, c) { f0(x + 1, y + 2, w, h, c); };
    var S0 = [29, 19], T1 = [35, 1], T2 = [47, 2], T3 = [58, 6], T4 = [62, 15];
    // ferner Flügel (dahinter)
    gelenk('fluegelF'); poly(f, [[25, 20], [22, 7], [28, 3], [31, 14]], 'w'); lin(f, 25, 19, 28, 3, 1, 'r');
    // Schwanz mit Stacheln
    gelenk('schwanz'); for (var i = 0; i < 22; i++) { var x = 42 + i, y = 27 + Math.round(i * i / 100), t = Math.max(1, 5 - Math.floor(i / 5)); f(x, y - (t >> 1), 1, t, 'R'); if (i < 12) f(x, y + t - (t >> 1) - 1, 1, 1, 'B'); if (i % 4 === 1) f(x, y - (t >> 1) - 2, 1, 2, 'K'); }
    f(61, 30, 3, 1, 'K'); f(62, 29, 1, 3, 'K');
    // Hinterbein
    gelenk('bein4'); ell(f, 40, 28, 5, 5, 'r'); lin(f, 42, 31, 41, 35, 3, 'r'); f(37, 36, 7, 2, 'r'); f(36, 37, 1, 2, 'K'); f(38, 38, 1, 1, 'K'); f(40, 38, 1, 1, 'K');
    // Körper
    gelenk('rumpf'); ell(f, 32, 23, 11, 4, 'H'); ell(f, 32, 25, 12, 5, 'R'); ell(f, 31, 28, 10, 2, 'B'); for (var x2 = 23; x2 < 41; x2 += 3) f(x2, 27, 1, 3, 'b');
    for (var x3 = 25; x3 < 43; x3 += 3) f(x3, 18 + (x3 > 38 ? 1 : 0), 1, 2, 'K');
    // naher Flügel: drei Felder, Knochen, Vorderkante
    gelenk('fluegel'); poly(f, [S0, T1, T2], 'W'); poly(f, [S0, T2, T3], 'w'); poly(f, [S0, T3, T4, [56, 16], [53, 20], [48, 18], [45, 22], [39, 20]], 'W');
    for (var g = 0; g < 4; g++) { lin(f, 36 + g * 5, 5 + g, 35 + g * 3, 14 + g, 1, 'w'); }
    lin(f, S0[0], S0[1], T2[0], T2[1], 1, 'r'); lin(f, S0[0], S0[1], T3[0], T3[1], 1, 'r'); lin(f, S0[0], S0[1], T4[0], T4[1], 1, 'r');
    lin(f, S0[0], S0[1], T1[0], T1[1], 2, 'R'); lin(f, T1[0], T1[1], T2[0], T2[1], 1, 'H'); f(34, 0, 2, 1, 'K'); f(46, 1, 2, 1, 'K'); f(58, 5, 2, 1, 'K'); f(62, 14, 1, 2, 'K');
    // Hals
    gelenk('hals'); lin(f, 25, 21, 14, 18, 5, 'R'); lin(f, 24, 25, 13, 22, 2, 'B'); for (var n = 0; n < 4; n++) f(22 - n * 3, 16 - (n > 1 ? 1 : 0), 1, 2, 'K');
    // Kopf nach links
    gelenk('kopf'); f(8, 16, 8, 6, 'R'); f(2, 18, 8, 4, 'R'); f(3, 18, 11, 1, 'H'); f(8, 16, 7, 1, 'r'); f(9, 17, 3, 1, 'd');
    f(9, 18, 2, 1, 'E'); f(11, 18, 1, 1, 'd'); f(3, 19, 1, 1, 'd');
    gelenk('kiefer'); f(3, 22, 11, 1, 'd'); f(4, 23, 10, 1, 'B'); f(3, 22, 1, 1, 'K'); f(5, 22, 1, 1, 'K'); f(7, 22, 1, 1, 'K'); f(9, 22, 1, 1, 'K'); f(11, 22, 1, 1, 'K'); gelenk('kopf'); f(5, 21, 1, 1, 'K'); f(8, 21, 1, 1, 'K');
    lin(f, 13, 16, 20, 9, 1, 'K'); lin(f, 14, 16, 21, 10, 1, 'k'); lin(f, 15, 19, 22, 15, 1, 'K'); f(14, 21, 3, 1, 'K'); f(15, 22, 2, 1, 'k'); f(12, 15, 2, 1, 'K');
    // Rauch aus den Nüstern
    gelenk('rauch'); f(0, 18, 2, 1, 'S'); f(0, 16, 1, 2, 's'); f(1, 15, 2, 1, 'S'); f(2, 13, 1, 2, 's');
    // Vorderbein
    gelenk('bein2'); lin(f, 24, 26, 22, 32, 3, 'R'); lin(f, 22, 32, 23, 35, 3, 'r'); f(19, 36, 7, 2, 'R'); f(18, 37, 1, 2, 'K'); f(20, 38, 1, 1, 'K'); f(22, 38, 1, 1, 'K'); f(24, 38, 1, 1, 'K');
  }
  var eintrag = { id: 'drache_a', name: 'Roter Drache', region: 'Drachenburg (Endboss)', variante: 'A', W: 66, H: 42,
    farben: farben, draw: draw, notiz: 'neu 11.12.: von der Seite, großer Flügel, Hörner, Rauch aus den Nüstern' };
  if (typeof MONSTER !== 'undefined') {
    var stelle = MONSTER.findIndex(function (m) { return m.id === eintrag.id; });
    if (stelle >= 0) MONSTER[stelle] = eintrag; else MONSTER.push(eintrag);
  }
  return eintrag;
})();

if (typeof module !== 'undefined') module.exports = ROTER_DRACHE;
