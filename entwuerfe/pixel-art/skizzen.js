// Ritterreise – Technik-Skizzen für Leiterstufen ohne geprüften Link (K3, entschieden 10.12.)
// Seitenansicht der Grundfigur (Haut, Bruche), Start- und Endposition je Stufe, 40 × 36 Pixel.
// Nutzt zeichne/alsSvg aus teile.js. Die Figur schaut nach rechts.

var SK_FARBEN = { F: '#E2B087', f: '#B98058', P: '#E39A7B', E: '#2A2118', H: '#6B4423', U: '#E6D9BA', u: '#B8A880', W: '#8A6440', w: '#5E4228', R: '#6F8F3E', r: '#4E6A2A', M: '#CC9266', K: '#15181C' };

function skStrich(f, x0, y0, x1, y1, dicke, c) {
  var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (var i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), dicke, dicke, c);
}
// Parallettes (Holz), Griff oben bei y = 18
function skParallettes(f) {
  f(6, 18, 20, 2, 'W'); f(6, 19, 20, 1, 'w');
  f(8, 20, 2, 13, 'w'); f(22, 20, 2, 13, 'w');
  f(6, 33, 6, 2, 'W'); f(20, 33, 6, 2, 'W');
}
// Oberkörper im Stütz: Kopf, Rumpf senkrecht, gestreckter Arm bis zum Griff, Bruche an der Hüfte (18, 21)
function skStuetz(f) {
  f(12, 3, 6, 6, 'F'); f(12, 3, 6, 2, 'H'); f(12, 5, 2, 2, 'H'); f(16, 5, 1, 1, 'E'); f(18, 6, 1, 1, 'F');
  f(14, 9, 3, 1, 'f');
  f(12, 10, 6, 10, 'F'); f(12, 10, 1, 10, 'f');
  // gestreckter Arm vor dem Rumpf, mit dunkler Kante abgesetzt, Hand umgreift den Griff
  f(15, 10, 1, 7, 'K'); f(16, 10, 3, 7, 'M'); f(18, 11, 1, 5, 'f');
  f(15, 16, 4, 2, 'P'); f(19, 17, 1, 2, 'P');
  f(12, 19, 7, 4, 'U'); f(12, 22, 7, 1, 'u');
}
// Beine von der Hüfte bis zum Knöchel (fx, fy), Fuß gestreckt mit sichtbaren Zehen
function skBeine(f, fx, fy) {
  skStrich(f, 18, 20, fx, fy, 3, 'F');
  if (fy === 20) skStrich(f, 18, 22, fx, fy + 2, 1, 'f'); // Schattenkante nur bei waagerechten Beinen, schräg wird sie unruhig
  f(18, 19, 4, 4, 'U'); f(18, 22, 4, 1, 'u');
  var dx = fx - 18, dy = fy - 20, n = Math.sqrt(dx * dx + dy * dy), ux = dx / n, uy = dy / n;
  var p = function (t, q) { return [Math.round(fx + 1 + ux * t - uy * q), Math.round(fy + 1 + uy * t + ux * q)]; };
  // gestreckter Fuß: wird schmaler, Zehen als hellere Spitze mit dunkler Fuge davor
  var px = function (t, q, c) { var a = p(t, q); f(a[0], a[1], 1, 1, c); };
  px(2, -1, 'F'); px(2, 0, 'F'); px(2, 1, 'F'); px(3, 0, 'F'); px(3, 1, 'F'); px(4, 0, 'F'); px(4, 1, 'f');
  px(5, 0, 'P'); px(5, 1, 'P'); px(6, 0, 'P');
}

// Gelenk-Figur für freie Haltungen: Punkte als [x, y]; hinterer Arm/hinteres Bein zuerst und dunkler
// p: kopf, schulter, huefte, knie, fuss, ellbogen, hand; optional knie2, fuss2, ellbogen2, hand2; zehen = ±1 (Fußrichtung)
function skGlied(f, a, b, d, c) { skStrich(f, a[0], a[1], b[0], b[1], d, c); }
function skFigur(f, p) {
  if (p.knie2) { skGlied(f, p.huefte, p.knie2, 3, 'f'); skGlied(f, p.knie2, p.fuss2, 2, 'f'); }
  if (p.ellbogen2) { skGlied(f, p.schulter, p.ellbogen2, 2, 'f'); skGlied(f, p.ellbogen2, p.hand2, 2, 'f'); f(p.hand2[0], p.hand2[1], 2, 2, 'f'); }
  skGlied(f, p.schulter, p.huefte, 4, 'F');
  skGlied(f, p.huefte, p.knie, 3, 'F'); skGlied(f, p.knie, p.fuss, 2, 'F');
  f(p.fuss[0] + (p.zehen > 0 ? 1 : -2), p.fuss[1] + 1, 3, 1, 'F');
  f(p.huefte[0] - 1, p.huefte[1] - 1, 5, 4, 'U'); f(p.huefte[0] - 1, p.huefte[1] + 2, 5, 1, 'u');
  if (p.rucksack) { var r = p.rucksack; f(r[0], r[1], r[2], r[3], 'R'); f(r[0], r[1] + r[3] - 1, r[2], 1, 'r'); }
  var k = p.kopf; f(k[0], k[1], 5, 5, 'F'); f(k[0], k[1], 5, 2, 'H'); f(k[0], k[1], 1, 4, 'H'); f(k[0] + 3, k[1] + 2, 1, 1, 'E');
  if (p.ellbogen) { skGlied(f, p.schulter, p.ellbogen, 2, 'M'); skGlied(f, p.ellbogen, p.hand, 2, 'M'); f(p.hand[0], p.hand[1], 2, 2, 'P'); }
}
function skBoden(f) { f(0, 35, 40, 1, 'w'); }
function skGriffe(f, x) { f(x - 2, 28, 7, 2, 'W'); f(x - 1, 30, 1, 5, 'w'); f(x + 3, 30, 1, 5, 'w'); }

var SKIZZEN = [
  { id: 'lsit_hoch', stufe: 'L-Sit mit höheren Beinen', start: 'L-Sit: Beine waagerecht', ende: 'Beine etwa 30° höher, Hüfte bleibt über den Händen',
    start_draw: function (f) { skParallettes(f); skBeine(f, 29, 20); skStuetz(f); },
    ende_draw: function (f) { skParallettes(f); skBeine(f, 28, 14); skStuetz(f); } }
];

function skizzeBild(s, welche) {
  return zeichne([{ name: s.stufe, farben: SK_FARBEN, draw: s[welche + '_draw'] }], false, 40, 36);
}
function skizzenBlatt() {
  var el = document.getElementById('skizzen'); if (!el) return;
  el.innerHTML = SKIZZEN.map(function (s) {
    return '<div class="paar"><h3>' + s.stufe + '</h3><div class="zwei">' +
      '<figure>' + alsSvg(skizzeBild(s, 'start'), 4, false, s.stufe + ', Start') + '<figcaption><b>Start</b>' + s.start + '</figcaption></figure>' +
      '<span class="pfeil" aria-hidden="true">→</span>' +
      '<figure>' + alsSvg(skizzeBild(s, 'ende'), 4, false, s.stufe + ', Ende') + '<figcaption><b>Ende</b>' + s.ende + '</figcaption></figure></div></div>';
  }).join('');
}
if (typeof module !== 'undefined') module.exports = { SKIZZEN: SKIZZEN, skizzeBild: skizzeBild };
