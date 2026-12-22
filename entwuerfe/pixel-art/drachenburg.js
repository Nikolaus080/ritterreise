// Ritterreise – eigene Gegner der Drachenburg (Wunsch 22.12.): Lavageist (normal) und Jungdrache (Elite).
// Blick nach links wie alle Monster, Körperteile mit gelenk() markiert (siehe teile.js). Wird nach monster.js geladen.
(function () {
  function ell(f, cx, cy, rx, ry, c) { for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(1 - (y * y) / ((ry + 0.4) * (ry + 0.4)))); if (w > 0) f(cx - w, cy + y, 2 * w, 1, c); } }
  function lin(f, x0, y0, x1, y1, t, c) { var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (var i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t, t, c); }
  function poly(f, p, c) {
    for (var y = 0; y < 44; y++) for (var x = 0; x < 52; x++) {
      var inn = false;
      for (var i = 0, j = p.length - 1; i < p.length; j = i++) { var a = p[i], b = p[j]; if ((a[1] > y + 0.5) !== (b[1] > y + 0.5) && x + 0.5 < (b[0] - a[0]) * (y + 0.5 - a[1]) / (b[1] - a[1]) + a[0]) inn = !inn; }
      if (inn) f(x, y, 1, 1, c);
    }
  }

  // ---------- Lavageist: glühender Tropfen mit Flammenschopf und erstarrten Gesteinsplatten ----------
  monster('drachenburg_a', 'Lavageist', 'Drachenburg', 'A', 34, 42,
    { D: '#8E2416', R: '#CF3F1C', O: '#F2762A', G: '#FFB53A', Y: '#FFE98A', K: '#3A2428', k: '#5E3E40', E: '#FFF8D8', S: '#4A1210' },
    function (f) {
      // Flammenschopf
      gelenk('flamme');
      var zunge = [[17, 1, 17], [11, 6, 13], [23, 5, 22], [7, 12, 9], [27, 11, 26]];
      zunge.forEach(function (z) { poly(f, [[z[2] - 4, 18], [z[2] - 3, z[1] + 6], [z[0], z[1]], [z[2] + 2, z[1] + 5], [z[2] + 4, 18]], 'R'); });
      zunge.forEach(function (z) { poly(f, [[z[2] - 2, 18], [z[2] - 2, z[1] + 8], [z[0], z[1] + 4], [z[2] + 1, z[1] + 8], [z[2] + 2, 18]], 'O'); });
      poly(f, [[15, 18], [16, 9], [17, 6], [19, 10], [20, 18]], 'G'); f(17, 11, 1, 6, 'Y');
      // hinterer Arm
      gelenk('armR'); lin(f, 26, 24, 29, 28, 4, 'R'); f(28, 29, 5, 4, 'K'); f(28, 29, 5, 1, 'k'); f(29, 31, 1, 1, 'O'); f(31, 32, 1, 1, 'O');
      // Körper: Tropfen, unten zerlaufen
      gelenk('rumpf');
      ell(f, 17, 24, 11, 11, 'D'); f(5, 31, 24, 7, 'D'); f(3, 36, 28, 3, 'D');
      ell(f, 16, 24, 10, 10, 'R'); f(6, 31, 20, 6, 'R'); f(4, 36, 23, 2, 'R');
      ell(f, 15, 25, 8, 9, 'O'); f(8, 32, 14, 4, 'O');
      ell(f, 14, 28, 5, 5, 'G'); ell(f, 13, 29, 3, 2, 'Y');
      // erstarrte Platten mit Glutrissen
      f(19, 15, 6, 3, 'K'); f(21, 18, 5, 3, 'K'); f(19, 15, 4, 1, 'k'); f(22, 17, 1, 2, 'R');
      f(22, 26, 5, 4, 'K'); f(24, 30, 4, 3, 'K'); f(22, 26, 4, 1, 'k'); f(24, 28, 1, 3, 'O');
      f(6, 32, 4, 3, 'K'); f(6, 32, 3, 1, 'k'); f(17, 35, 5, 2, 'K'); f(17, 35, 4, 1, 'k');
      f(4, 38, 3, 1, 'O'); f(12, 38, 4, 1, 'G'); f(24, 38, 3, 1, 'R');
      // Gesicht
      gelenk('kopf');
      f(8, 19, 5, 4, 'S'); f(15, 19, 5, 4, 'S'); f(8, 18, 2, 1, 'S'); f(18, 18, 2, 1, 'S');
      f(9, 20, 3, 2, 'E'); f(16, 20, 3, 2, 'E');
      f(9, 26, 10, 4, 'S'); f(8, 25, 2, 2, 'S'); f(18, 25, 2, 2, 'S'); f(10, 26, 2, 1, 'O'); f(14, 26, 2, 1, 'O'); f(12, 29, 2, 1, 'O'); f(16, 29, 2, 1, 'O');
      // vorderer Arm mit Gesteinsfaust
      gelenk('armL'); lin(f, 6, 24, 2, 28, 4, 'O'); lin(f, 6, 27, 3, 30, 2, 'R'); f(0, 29, 6, 5, 'K'); f(0, 29, 5, 1, 'k'); f(2, 31, 1, 2, 'O'); f(4, 32, 1, 1, 'O');
    }, 'hüpft hin und her, Flammenschopf, Fäuste aus erstarrtem Gestein');

  // ---------- Jungdrache: großer Kopf, kleine Flügel, bronzefarben (der Rote Drache bleibt der Endboss) ----------
  monster('drachenburg_b', 'Jungdrache', 'Drachenburg', 'B', 50, 42,
    { C: '#C98A3A', c: '#8E5A24', L: '#E9B862', B: '#F4E2B4', b: '#CDB07A', W: '#A8423A', w: '#6E2830', K: '#F2EEE6', k: '#B8A98E', E: '#FFE45A', P: '#1E1412', d: '#5A3418', M: '#8E2F2A' },
    function (f) {
      // ferner Flügel
      gelenk('fluegelF'); poly(f, [[23, 22], [17, 9], [21, 4], [29, 18]], 'w'); lin(f, 23, 20, 20, 4, 1, 'c');
      // Schwanz mit Pfeilspitze, nach oben gerollt
      gelenk('schwanz'); lin(f, 32, 30, 40, 31, 4, 'C'); lin(f, 40, 30, 44, 25, 3, 'C'); lin(f, 44, 25, 44, 20, 2, 'C'); lin(f, 33, 33, 41, 33, 1, 'c'); lin(f, 43, 31, 46, 26, 1, 'c');
      poly(f, [[45, 12], [49, 20], [45, 18], [41, 20]], 'W'); f(45, 14, 1, 5, 'w'); f(35, 29, 1, 2, 'K'); f(39, 29, 1, 2, 'K');
      // Hinterbein
      gelenk('bein4'); ell(f, 32, 31, 5, 5, 'c'); f(31, 34, 4, 4, 'c'); f(28, 37, 7, 2, 'c'); f(27, 38, 1, 1, 'K'); f(29, 38, 1, 1, 'K'); f(31, 38, 1, 1, 'K');
      // Rumpf mit hellem Bauch
      gelenk('rumpf'); ell(f, 26, 27, 9, 7, 'C'); ell(f, 27, 23, 6, 2, 'L'); ell(f, 22, 30, 6, 4, 'B'); f(17, 29, 10, 1, 'b'); f(18, 32, 9, 1, 'b');
      f(29, 30, 2, 1, 'c'); f(31, 27, 2, 1, 'c'); f(28, 26, 2, 1, 'c'); f(30, 20, 1, 2, 'K'); f(33, 23, 1, 2, 'K');
      // Hals
      gelenk('hals'); lin(f, 20, 24, 14, 15, 6, 'C'); lin(f, 19, 27, 13, 20, 3, 'B'); f(16, 24, 3, 1, 'b'); f(15, 21, 3, 1, 'b'); f(22, 18, 2, 1, 'K'); f(24, 21, 2, 1, 'K');
      // Kopf: groß und rund
      gelenk('kopf'); lin(f, 17, 7, 22, 3, 2, 'K'); lin(f, 18, 9, 23, 6, 1, 'k'); poly(f, [[18, 10], [25, 9], [22, 13], [24, 16], [17, 15]], 'W');
      ell(f, 13, 11, 7, 6, 'C'); ell(f, 13, 8, 5, 2, 'L'); f(3, 11, 9, 5, 'C'); f(3, 11, 7, 1, 'L'); f(12, 16, 6, 1, 'c'); f(4, 12, 1, 1, 'd'); f(6, 11, 1, 1, 'd');
      f(10, 8, 5, 5, 'd'); f(10, 9, 4, 3, 'E'); f(11, 9, 1, 3, 'P'); f(10, 7, 5, 1, 'c'); f(16, 13, 2, 1, 'W'); f(7, 9, 1, 2, 'K');
      // Unterkiefer
      gelenk('kiefer'); f(4, 16, 9, 1, 'M'); f(5, 17, 9, 2, 'B'); f(6, 18, 7, 1, 'b'); gelenk('kopf'); f(3, 16, 1, 1, 'K'); f(6, 16, 1, 1, 'K'); f(9, 16, 1, 1, 'K');
      // Rauch
      gelenk('rauch'); f(0, 11, 2, 1, 'K'); f(0, 9, 1, 2, 'k'); f(1, 8, 2, 1, 'K');
      // Vorderbein
      gelenk('bein2'); lin(f, 20, 30, 18, 35, 4, 'C'); f(18, 35, 1, 3, 'c'); f(15, 37, 7, 2, 'C'); f(14, 38, 1, 1, 'K'); f(16, 38, 1, 1, 'K'); f(18, 38, 1, 1, 'K');
      // naher Flügel
      gelenk('fluegel'); poly(f, [[27, 23], [31, 5], [41, 7], [44, 16], [39, 15], [37, 20], [33, 19]], 'W'); poly(f, [[29, 21], [32, 8], [37, 8], [34, 18]], 'w');
      lin(f, 28, 22, 40, 7, 1, 'c'); lin(f, 28, 22, 43, 15, 1, 'c'); lin(f, 27, 22, 31, 5, 2, 'C'); lin(f, 31, 5, 40, 7, 1, 'L'); f(30, 3, 2, 2, 'K'); f(41, 6, 1, 1, 'K'); f(44, 16, 1, 1, 'K');
    }, 'bronzefarben, großer Kopf, kleine Flügel, springt und beißt');
})();
