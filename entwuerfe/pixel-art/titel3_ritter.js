// Ritterreise – neuer dritter Titel des Ritters: Burgherr (zwischen Edelritter und Bannerherr).
// Rot, Silber und Federbusch vom Edelritter, dazu mehr Gold wie beim Bannerherrn. Leitmotiv ist die Burg:
// Zinnen auf Helm, Schultern, Schild und Mantelsaum, ein Burgturm als Wappen, der Burgschlüssel an der Kette, die Glefe der Burgwache.
// Aufbau wie TITEL_BAU in titel.js, dazu ein eigenes Amulett; zusammengesetzt in titel3_sets.js.
var TITEL3_BAU = typeof TITEL3_BAU === 'undefined' ? {} : TITEL3_BAU;
TITEL3_BAU.ritter = {
  name: 'Burgherr',
  farben: { S: '#E0E6EA', s: '#9AA4AC', C: '#A9B3BC', L: '#3D2A18', B: '#E0B64A', R: '#8C2520', r: '#5E1A16', X: '#F2F5F7', x: '#B3BDC6' },
  // Brustplatte mit Goldkante, Schulterplatten mit je zwei Zinnen, geschlitzter roter Waffenrock unter dem Gürtel
  brust: function (f) {
    schultern(f, 'S', 's', false);
    f(5, 11, 2, 1, 'S'); f(8, 11, 2, 1, 'S'); f(20, 11, 2, 1, 'S'); f(23, 11, 2, 1, 's');
    f(5, 15, 6, 1, 'B'); f(19, 15, 6, 1, 'B');
    f(11, 15, 9, 7, 'S'); f(17, 15, 3, 7, 's'); f(11, 21, 9, 1, 's');
    f(10, 22, 11, 1, 'L'); f(14, 22, 3, 1, 'B');
    f(10, 23, 11, 4, 'R'); f(18, 23, 3, 4, 'r'); f(15, 23, 1, 4, 'r'); f(10, 26, 5, 1, 'B'); f(16, 26, 5, 1, 'B');
  },
  kopf: { name: 'Zinnenhelm mit Federbusch', farben: { S: '#E0E6EA', s: '#9AA4AC', d: '#2A2E33', B: '#E0B64A', R: '#C0392B', r: '#8E2F2A' }, draw: function (f) {
    busch(f, 9, -3, 11, 'R', 'r');
    f(9, -4, 3, 3, 'S'); f(14, -4, 3, 3, 'S'); f(19, -4, 3, 3, 's'); f(9, -1, 13, 2, 'S'); f(18, -1, 4, 2, 's'); f(9, 1, 13, 1, 'B');
    f(10, 2, 11, 10, 'S'); f(17, 2, 4, 10, 's');
    f(11, 6, 10, 1, 'd'); f(10, 7, 11, 1, 'B'); f(15, 8, 1, 4, 'B');
    f(17, 9, 1, 2, 'd'); f(19, 9, 1, 2, 'd'); f(12, 9, 1, 2, 's');
    f(9, 12, 13, 2, 's'); f(9, 12, 13, 1, 'B'); } },
  waffe: { name: 'Glefe der Burgwache', farben: { W: '#7A5532', w: '#55391F', X: '#F2F5F7', x: '#B3BDC6', s: '#8B959F', B: '#E0B64A', b: '#A8781E', R: '#C0392B', r: '#8E2F2A' }, draw: function (f) {
    f(23, 6, 2, 32, 'W'); f(24, 6, 1, 32, 'w'); f(23, 27, 2, 1, 'B'); f(23, 36, 2, 2, 'B');
    // lange geschwungene Klinge: Rücken links, Schneide rechts, oben nach vorn gebogen; [y, x, Breite]
    [[-7, 27, 2], [-6, 26, 3], [-5, 25, 4], [-4, 24, 5], [-3, 24, 5], [-2, 23, 6], [-1, 23, 6], [0, 23, 5], [1, 23, 5], [2, 23, 4], [3, 23, 3]].forEach(function (r) {
      f(r[1], r[0], r[2], 1, 'x'); f(r[1] + 1, r[0], r[2] - 1, 1, 'X'); f(r[1], r[0], 1, 1, 's');
    });
    f(22, 4, 4, 2, 'B'); f(25, 4, 1, 2, 'b');
    f(22, 6, 4, 3, 'R'); f(25, 6, 1, 3, 'r'); f(22, 9, 1, 1, 'R'); f(24, 9, 1, 1, 'R'); f(25, 10, 1, 1, 'r'); // rote Quaste
  } },
  neben: { name: 'Burgschild', farben: { R: '#9E2A24', r: '#6E1C18', W: '#F2EBDA', w: '#C9BFA6', d: '#2A2E33', B: '#E0B64A', b: '#A8781E' }, draw: function (f) {
    f(0, 12, 3, 2, 'B'); f(5, 12, 2, 2, 'B'); f(9, 12, 3, 2, 'B'); f(0, 14, 12, 10, 'R'); f(1, 24, 10, 2, 'R'); f(2, 26, 8, 2, 'R'); f(3, 28, 6, 1, 'R'); f(4, 29, 4, 1, 'R'); f(5, 30, 2, 1, 'B');
    f(9, 15, 2, 11, 'r'); f(8, 26, 2, 2, 'r'); f(7, 28, 2, 1, 'r');
    f(0, 14, 12, 1, 'B'); f(0, 15, 1, 9, 'B'); f(11, 15, 1, 9, 'b'); f(1, 24, 1, 2, 'B'); f(10, 24, 1, 2, 'b'); f(2, 26, 1, 2, 'B'); f(9, 26, 1, 2, 'b'); f(3, 28, 1, 1, 'B'); f(8, 28, 1, 1, 'b'); f(4, 29, 1, 1, 'B'); f(7, 29, 1, 1, 'b');
    f(3, 16, 1, 1, 'W'); f(5, 16, 2, 1, 'W'); f(8, 16, 1, 1, 'w'); f(3, 17, 6, 2, 'W'); f(8, 17, 1, 2, 'w'); // Burgturm
    f(4, 19, 4, 5, 'W'); f(7, 19, 1, 5, 'w'); f(3, 24, 6, 2, 'W'); f(8, 24, 1, 2, 'w'); f(5, 23, 2, 3, 'd'); f(5, 20, 1, 2, 'd'); } },
  umhang: { name: 'Burgherrenmantel', farben: { M: '#8C2520', m: '#5E1A16', Z: '#E0B64A', z: '#A8781E' }, draw: function (f) {
    mantelBreit(f, 'M', 'm', 38, 4); f(4, 37, 23, 1, 'Z'); f(20, 37, 7, 1, 'z');
    for (var i = 0; i < 6; i++) f(4 + i * 4, 35, 2, 2, i < 4 ? 'Z' : 'z'); } }, // Zinnensaum
  amulett: { name: 'Burgschlüssel', farben: { C: '#3D2A18', G: '#E0B64A', g: '#A8781E' }, draw: function (f) {
    kKette(f); f(14, 16, 3, 3, 'G'); f(15, 17, 1, 1, 'g'); f(15, 19, 1, 3, 'G'); f(16, 20, 1, 1, 'G'); f(16, 21, 1, 1, 'g'); } }
};
