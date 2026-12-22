// Ritterreise – neuer dritter Titel des Paladins: Ordensmarschall (zwischen Ordensritter und Hochpaladin).
// Der Heerführer des Ordens: Silber und Weiß vom Ordensritter, dazu das Blau, das der Hochpaladin am Flügelhelm trägt.
// Aufbau wie TITEL_BAU in titel.js, zusammengesetzt in titel3_sets.js.
var TITEL3_BAU = typeof TITEL3_BAU === 'undefined' ? {} : TITEL3_BAU;
TITEL3_BAU.paladin = {
  name: 'Ordensmarschall',
  farben: { W: '#F7F1E2', w: '#CFC5AC', B: '#E8BF55', C: '#B4BEC7', S: '#E3E8EC', s: '#9AA4AC', A: '#3A4A66', a: '#28344A' },
  brustFarben: { H: '#4A78B0', h: '#2E5080' },
  brust: function (f) {
    f(13, 15, 5, 5, 'W'); f(10, 22, 11, 1, 'H'); f(14, 22, 3, 1, 'B'); // alte Sonne weg, blaue Schärpe
    f(15, 15, 2, 7, 'H'); f(12, 17, 8, 2, 'H'); f(18, 17, 2, 2, 'h'); f(15, 17, 2, 2, 'B'); // blaues Ordenskreuz
    f(10, 27, 8, 1, 'B'); f(18, 27, 3, 1, 'B');
    schultern(f, 'S', 's', false); f(4, 11, 7, 1, 'S'); f(19, 11, 7, 1, 'S'); f(5, 15, 6, 1, 'B'); f(19, 15, 6, 1, 'B');
  },
  kopf: { name: 'Marschallshelm mit blauem Kamm', farben: { S: '#E3E8EC', s: '#9AA4AC', X: '#FFFFFF', B: '#E8BF55', b: '#A8781E', H: '#4A78B0', h: '#2E5080', L: '#7FA8D8' }, draw: function (f) {
    // hoher Kamm von der Stirn bis in den Nacken
    f(12, -6, 6, 1, 'H'); f(10, -5, 10, 1, 'H'); f(8, -4, 12, 1, 'H'); f(7, -3, 12, 1, 'H'); f(6, -2, 6, 2, 'H'); f(6, 0, 4, 3, 'H'); f(6, 3, 3, 3, 'h'); f(6, 6, 2, 2, 'h');
    f(13, -5, 1, 2, 'L'); f(16, -5, 1, 2, 'L'); f(10, -4, 1, 2, 'L'); f(8, -2, 1, 2, 'L'); f(7, 1, 1, 2, 'L');
    // offene Glocke mit Goldreif, Nasenschutz und Wangenklappen
    f(12, -2, 7, 1, 'B'); f(11, -1, 9, 1, 'S'); f(10, 0, 11, 5, 'S'); f(17, 0, 4, 5, 's'); f(12, 0, 1, 3, 'X');
    f(10, 4, 11, 2, 'B'); f(18, 4, 3, 2, 'b'); f(15, 3, 2, 2, 'B'); f(15, 4, 1, 1, 'H');
    f(10, 6, 2, 7, 'S'); f(12, 10, 1, 3, 'S'); f(19, 6, 2, 7, 's'); f(16, 6, 1, 3, 'B'); f(10, 13, 11, 1, 'B');
  } },
  waffe: { name: 'Marschallslanze mit Ordenswimpel', farben: { W: '#6B4423', w: '#4A2E18', X: '#F2F5F7', x: '#B3BDC6', B: '#E8BF55', H: '#4A78B0', h: '#2E5080', K: '#F7F1E2' }, draw: function (f) {
    f(23, 0, 2, 38, 'W'); f(24, 0, 1, 38, 'w'); f(23, 25, 2, 1, 'B'); f(23, 36, 2, 2, 'B');
    f(23, -8, 1, 1, 'X'); f(23, -7, 2, 1, 'X'); f(22, -6, 4, 4, 'X'); f(24, -6, 2, 4, 'x'); f(23, -2, 2, 1, 'x'); f(22, -1, 4, 1, 'B');
    f(25, 1, 7, 7, 'H'); f(32, 1, 3, 2, 'H'); f(32, 6, 3, 2, 'h'); f(32, 3, 1, 3, 'H'); f(25, 7, 7, 1, 'h'); f(25, 0, 10, 1, 'B');
    f(28, 2, 1, 4, 'K'); f(27, 3, 3, 1, 'K');
  } },
  neben: { name: 'Mandelschild des Ordens', farben: { W: '#F7F1E2', w: '#CFC5AC', B: '#E8BF55', b: '#A8781E', H: '#4A78B0', h: '#2E5080' }, draw: function (f) {
    var b = [[3, 6], [1, 10], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [0, 12], [1, 10], [1, 10], [1, 10], [2, 8], [2, 8], [3, 6], [3, 6], [4, 4], [4, 4], [5, 2]];
    b.forEach(function (r, i) { f(r[0], 12 + i, r[1], 1, 'W'); if (r[1] > 5) f(8, 12 + i, r[0] + r[1] - 8, 1, 'w'); });
    f(5, 13, 2, 18, 'H'); f(1, 17, 10, 2, 'H'); f(6, 13, 1, 18, 'h'); f(8, 18, 3, 1, 'h');
    b.forEach(function (r, i) { f(r[0], 12 + i, 1, 1, 'B'); f(r[0] + r[1] - 1, 12 + i, 1, 1, 'b'); });
    f(3, 12, 6, 1, 'B'); f(1, 13, 2, 1, 'B'); f(9, 13, 2, 1, 'B'); f(5, 17, 2, 2, 'B');
  } },
  umhang: { name: 'Blauer Marschallsmantel', farben: { M: '#4A78B0', m: '#2E5080', B: '#E8BF55', W: '#F7F1E2' }, draw: function (f) {
    mantelBreit(f, 'M', 'm', 38, 4); f(4, 36, 23, 1, 'W'); f(4, 37, 23, 1, 'B');
  } }
};
