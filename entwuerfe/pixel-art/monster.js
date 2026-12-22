// Ritterreise – Monster (32 × 40, Endboss 48 × 40) und Item-Icons (16 × 16, Truhen 24 × 24)
// Gleicher Zeichen-Code wie teile.js (zeichne, alsSvg): Rechtecke füllen, Kontur automatisch, ein Pfad pro Farbe.
// Monster schauen nach links, weil sie im Kampf oben rechts stehen und die Figur unten links.

var gelenk = typeof gelenk === 'function' ? gelenk : function () {}; // Marke für die Kampf-Animationen, siehe teile.js
var MONSTER = [];
function monster(id, name, region, variante, W, H, farben, draw, notiz) {
  MONSTER.push({ id: id, name: name, region: region, variante: variante, W: W, H: H, farben: farben, draw: draw, notiz: notiz || '' });
}

// ---------- Wolf (Handelsware Wolfsfell) ----------
monster('wolf_a', 'Grauwolf', 'Dorf', 'A', 32, 40,
  { G: '#9A9A96', g: '#6B6C6A', D: '#4A4B4C', W: '#D9D6CC', E: '#E8B04B', N: '#2A2118', T: '#F1EDE4', M: '#8E2F2A' },
  function (f) {
    // Schwanz
    gelenk('schwanz'); f(27, 17, 3, 3, 'G'); f(28, 14, 3, 4, 'G'); f(29, 12, 2, 3, 'W'); f(27, 19, 1, 1, 'g');
    // Hinterbeine
    gelenk('bein3'); f(21, 28, 3, 8, 'g'); f(20, 36, 4, 2, 'g');
    gelenk('bein4'); f(22, 22, 6, 8, 'G'); f(24, 30, 3, 6, 'G'); f(24, 36, 4, 2, 'G'); f(26, 23, 2, 6, 'g');
    // Rumpf
    gelenk('rumpf'); f(10, 19, 17, 10, 'G'); f(12, 19, 14, 2, 'D'); f(12, 27, 12, 2, 'W'); f(23, 27, 3, 2, 'g');
    f(13, 18, 1, 1, 'D'); f(16, 18, 1, 1, 'D'); f(19, 18, 1, 1, 'D'); f(22, 18, 1, 1, 'D');
    // Vorderbeine
    gelenk('bein1'); f(14, 29, 3, 7, 'g'); f(14, 36, 3, 2, 'g');
    gelenk('bein2'); f(10, 29, 3, 7, 'G'); f(9, 36, 4, 2, 'G'); f(12, 29, 1, 7, 'g');
    // Hals, Brust
    gelenk('rumpf'); f(9, 16, 6, 10, 'G'); f(9, 21, 4, 6, 'W'); f(12, 16, 3, 3, 'D');
    // Kopf mit offenem Maul
    gelenk('kopf'); f(6, 13, 7, 8, 'G'); f(8, 10, 2, 3, 'G'); f(11, 10, 2, 3, 'G'); f(9, 11, 1, 2, 'D'); f(12, 11, 1, 2, 'D');
    f(1, 16, 6, 4, 'G'); f(1, 16, 1, 1, 'N'); f(2, 16, 4, 1, 'g');
    gelenk('kiefer'); f(2, 20, 5, 1, 'M'); f(2, 21, 5, 2, 'G'); gelenk('kopf'); f(2, 20, 1, 1, 'T'); f(5, 20, 1, 1, 'T'); f(3, 19, 1, 1, 'T');
    f(7, 14, 4, 1, 'D'); f(8, 15, 2, 1, 'E'); f(10, 15, 1, 1, 'D');
    f(6, 19, 3, 2, 'W');
  }, 'knurrt, schaut nach links');

monster('wolf_b', 'Schattenwolf', 'Dorf', 'B', 32, 40,
  { G: '#5D6470', g: '#3F4550', D: '#2B2F37', W: '#A9B2BE', E: '#FF5A4A', N: '#15181C', T: '#F1EDE4', M: '#8E2F2A', S: '#C9D1D8' },
  function (f) {
    // gleiche Form wie der Grauwolf, dazu Stachelmähne, rote Augen, Narbe
    MONSTER[0].draw(f);
    gelenk('rumpf'); f(13, 17, 1, 2, 'D'); f(15, 16, 1, 3, 'D'); f(17, 17, 1, 2, 'D'); f(19, 16, 1, 3, 'D'); f(21, 17, 1, 2, 'D'); f(23, 18, 1, 1, 'D');
    gelenk('kopf'); f(10, 13, 1, 3, 'D'); f(12, 12, 1, 4, 'D'); f(14, 14, 1, 2, 'D');
    f(8, 15, 2, 1, 'E'); f(9, 13, 1, 1, 'S'); f(10, 16, 1, 2, 'S');
    gelenk('kiefer'); f(4, 21, 1, 1, 'T');
  }, 'Grauwolf-Form mit Stachelmähne und roten Augen');

// ---------- Ork (Handelsware Orkzahn) ----------
monster('ork_a', 'Ork-Hauptmann', 'Wald', 'A', 32, 40,
  { L: '#6B4423', X: '#C9D1D8', x: '#8B959F', W: '#F2F5F7', H: '#2A2420', O: '#6FAE5A', o: '#4C7F3E', Q: '#9ACD7E', E: '#FF5A4A', T: '#F1EDE4', A: '#7A5532', a: '#523720', M: '#A2ACB6', m: '#626C76', P: '#3D2E22', K: '#15181C' },
  function (f) {
    gelenk('waffe'); f(26, 2, 2, 31, 'L'); f(27, 2, 1, 31, 'a');
    f(28, 2, 3, 9, 'X'); f(28, 1, 2, 1, 'X'); f(28, 11, 2, 1, 'X');
    f(28, 2, 1, 9, 'x'); f(30, 3, 1, 7, 'W');
    f(24, 4, 2, 2, 'm');
    gelenk('kopf'); f(14, 2, 4, 1, 'H'); f(13, 3, 6, 3, 'H');
    f(12, 6, 8, 1, 'O'); f(11, 7, 10, 8, 'O'); f(12, 15, 8, 1, 'O');
    f(12, 7, 3, 2, 'Q');
    f(8, 8, 1, 1, 'O'); f(9, 9, 2, 2, 'O'); f(23, 8, 1, 1, 'O'); f(21, 9, 2, 2, 'O');
    f(11, 9, 10, 1, 'o');
    f(19, 7, 2, 8, 'o');
    f(13, 10, 2, 1, 'E'); f(17, 10, 2, 1, 'E');
    f(15, 11, 2, 2, 'o');
    f(13, 14, 6, 1, 'K');
    f(13, 12, 1, 2, 'T'); f(18, 12, 1, 2, 'T');
    gelenk('rumpf'); f(8, 16, 16, 11, 'O');
    f(8, 16, 2, 10, 'o'); f(22, 16, 2, 10, 'o');
    f(11, 17, 3, 3, 'Q');
    for (var i = 0; i < 9; i++) f(10 + i, 16 + i, 2, 1, 'A');
    f(10, 22, 12, 4, 'A'); f(10, 25, 12, 1, 'a'); f(15, 23, 2, 2, 'M');
    gelenk('armL'); f(5, 15, 6, 4, 'M'); f(5, 18, 6, 1, 'm'); f(6, 14, 1, 1, 'M'); f(9, 14, 1, 1, 'M');
    gelenk('armR'); f(21, 15, 6, 4, 'M'); f(21, 18, 6, 1, 'm'); f(22, 14, 1, 1, 'M'); f(25, 14, 1, 1, 'M');
    gelenk('armL'); f(3, 19, 4, 8, 'O'); f(3, 19, 1, 8, 'o'); f(3, 24, 4, 2, 'a');
    f(2, 27, 5, 3, 'O'); f(2, 29, 5, 1, 'o');
    gelenk('armR'); f(24, 16, 3, 5, 'O'); f(26, 16, 1, 5, 'o');
    f(25, 11, 3, 6, 'O'); f(25, 13, 3, 2, 'a');
    f(24, 8, 4, 3, 'O'); f(24, 8, 4, 1, 'Q');
    gelenk('beine'); f(10, 27, 5, 8, 'P'); f(17, 27, 5, 8, 'P');
    gelenk('rumpf'); f(13, 26, 6, 5, 'a'); f(14, 31, 4, 1, 'a');
    gelenk('beine'); f(9, 35, 6, 3, 'A'); f(17, 35, 6, 3, 'A'); f(9, 35, 6, 1, 'a'); f(17, 35, 6, 1, 'a');
  }, 'vorhanden aus dem Mockup');

monster('ork_b', 'Ork-Krieger', 'Wald', 'B', 32, 40,
  { O: '#8A9A4C', o: '#627036', Q: '#A9B86A', E: '#FFD24A', T: '#F1EDE4', t: '#C9BFA8', M: '#A2ACB6', m: '#626C76', A: '#7A5532', a: '#523720', F: '#8A6E4B', p: '#5C4630', W: '#A0703F', w: '#6B4423', X: '#C9D1D8', x: '#8B959F', R: '#8E2F2A', K: '#15181C' },
  function (f) {
    // Hackbeil rechts, erhoben
    gelenk('waffe'); f(26, 12, 2, 10, 'w'); f(24, 5, 7, 7, 'X'); f(24, 5, 7, 1, 'x'); f(30, 6, 1, 6, 'x'); f(24, 11, 7, 1, 'x'); f(25, 7, 1, 1, 'R');
    // Kopf mit Hörnerhelm
    gelenk('kopf'); f(12, 7, 8, 1, 'O'); f(11, 8, 10, 7, 'O'); f(12, 15, 8, 1, 'O'); f(19, 8, 2, 7, 'o');
    f(9, 9, 2, 2, 'O'); f(21, 9, 2, 2, 'O');
    f(13, 10, 2, 1, 'E'); f(17, 10, 2, 1, 'E'); f(12, 9, 8, 1, 'o');
    f(15, 11, 2, 2, 'o'); f(13, 14, 6, 1, 'K'); f(13, 12, 1, 2, 'T'); f(18, 12, 1, 2, 'T');
    f(12, 2, 8, 1, 'M'); f(11, 3, 10, 5, 'M'); f(18, 3, 3, 5, 'm'); f(10, 7, 12, 1, 'm'); f(15, 3, 2, 4, 'm');
    f(8, 4, 3, 2, 'T'); f(6, 2, 3, 2, 'T'); f(6, 0, 2, 2, 't'); f(8, 5, 3, 1, 't');
    f(21, 4, 3, 2, 'T'); f(23, 2, 3, 2, 'T'); f(24, 0, 2, 2, 't'); f(21, 5, 3, 1, 't');
    // Rumpf mit Lederriemen über Kreuz
    gelenk('rumpf'); f(8, 16, 16, 11, 'O'); f(8, 16, 2, 10, 'o'); f(22, 16, 2, 10, 'o'); f(11, 17, 3, 3, 'Q');
    for (var i = 0; i < 8; i++) { f(10 + i, 16 + i, 2, 1, 'A'); f(20 - i, 16 + i, 2, 1, 'A'); }
    f(15, 19, 2, 2, 'M');
    f(9, 24, 14, 2, 'a'); f(15, 24, 2, 2, 'M');
    // rechter Arm hält das Beil
    gelenk('armR'); f(24, 16, 3, 4, 'O'); f(26, 16, 1, 4, 'o'); f(25, 12, 3, 5, 'O'); f(25, 14, 3, 2, 'a');
    // linker Arm mit Rundschild (Holz, Eisenbuckel mit Dorn)
    gelenk('armL'); f(4, 17, 4, 8, 'O'); f(4, 17, 1, 8, 'o');
    f(2, 19, 9, 9, 'W'); f(3, 18, 7, 1, 'W'); f(3, 28, 7, 1, 'W'); f(1, 20, 1, 7, 'W'); f(11, 20, 1, 7, 'w');
    f(8, 19, 3, 9, 'w'); f(5, 21, 3, 3, 'M'); f(6, 22, 1, 1, 'X'); f(0, 23, 1, 1, 'M');
    f(1, 20, 1, 7, 'm'); f(3, 18, 7, 1, 'm'); f(3, 28, 7, 1, 'm');
    // Fellschurz, Beine, Fellstiefel
    gelenk('rumpf'); f(10, 26, 12, 5, 'F'); f(11, 31, 2, 1, 'F'); f(15, 31, 2, 1, 'F'); f(19, 31, 2, 1, 'F'); f(18, 26, 4, 5, 'p');
    gelenk('beine'); f(10, 31, 5, 4, 'O'); f(17, 31, 5, 4, 'O'); f(13, 31, 2, 4, 'o'); f(20, 31, 2, 4, 'o');
    f(9, 35, 6, 3, 'F'); f(17, 35, 6, 3, 'F'); f(9, 37, 6, 1, 'p'); f(17, 37, 6, 1, 'p');
  }, 'Hörnerhelm, Hackbeil, Rundschild');

// ---------- Steintroll (Verwundbarkeit: Bein-Übungen) ----------
function trollKoerper(f) {
    // Schultern und Buckel
    gelenk('rumpf'); f(5, 12, 22, 9, 'R'); f(4, 14, 24, 6, 'R'); f(6, 12, 8, 2, 'L'); f(20, 14, 8, 6, 'r');
    f(7, 11, 5, 2, 'M'); f(19, 11, 5, 2, 'M'); f(7, 12, 2, 1, 'm'); f(22, 12, 2, 1, 'm');
    // kleiner Kopf, tief zwischen den Schultern
    gelenk('kopf'); f(12, 6, 8, 8, 'R'); f(13, 5, 6, 1, 'R'); f(17, 6, 3, 8, 'r'); f(13, 5, 4, 1, 'M');
    f(12, 8, 8, 1, 'r'); f(13, 9, 2, 1, 'E'); f(17, 9, 2, 1, 'E');
    f(13, 12, 6, 1, 'K'); f(13, 11, 1, 1, 'T'); f(18, 11, 1, 1, 'T'); f(14, 10, 2, 1, 'r');
    // Rumpf
    gelenk('rumpf'); f(7, 20, 18, 9, 'R'); f(20, 20, 5, 9, 'r'); f(10, 21, 3, 1, 'r'); f(15, 23, 1, 3, 'r'); f(9, 20, 4, 2, 'L');
    // linker Arm bis zum Boden
    gelenk('armL'); f(1, 16, 5, 12, 'R'); f(1, 16, 1, 12, 'r'); f(1, 28, 6, 4, 'R'); f(1, 31, 6, 1, 'r'); f(3, 20, 2, 1, 'r');
    // Lendenschurz, kurze Beine, breite Füße
    gelenk('rumpf'); f(8, 27, 16, 4, 'A'); f(8, 30, 16, 1, 'a'); f(15, 27, 2, 4, 'a');
    gelenk('beine'); f(9, 31, 6, 4, 'R'); f(17, 31, 6, 4, 'R'); f(13, 31, 2, 4, 'r'); f(21, 31, 2, 4, 'r');
    f(7, 35, 8, 3, 'R'); f(17, 35, 8, 3, 'R'); f(7, 37, 8, 1, 'r'); f(17, 37, 8, 1, 'r');
    f(7, 35, 1, 1, 'L'); f(9, 35, 1, 1, 'L'); f(17, 35, 1, 1, 'L'); f(19, 35, 1, 1, 'L');
}

monster('troll_a', 'Steintroll', 'Gebirge', 'A', 32, 40,
  { R: '#8E9096', r: '#64666B', L: '#B5B7B9', M: '#6F8F3E', m: '#4E6A2A', E: '#E8B04B', T: '#F1EDE4', A: '#7A5532', a: '#523720', W: '#8A6440', w: '#5E4228', K: '#15181C' },
  function (f) {
    // Holzkeule, am Boden geschleift
    gelenk('waffe'); f(25, 26, 2, 6, 'w'); f(23, 31, 7, 7, 'W'); f(24, 30, 5, 1, 'W'); f(28, 31, 2, 7, 'w'); f(24, 33, 1, 1, 'w'); f(26, 35, 1, 1, 'w'); f(25, 32, 2, 1, 'w');
    trollKoerper(f);
    // rechter Arm hält die Keule
    gelenk('armR'); f(25, 18, 5, 8, 'R'); f(29, 18, 1, 8, 'r'); f(24, 25, 5, 3, 'R'); f(24, 27, 5, 1, 'r');
  }, 'Moos auf den Schultern, Holzkeule');

monster('troll_b', 'Kristalltroll', 'Gebirge', 'B', 32, 40,
  { R: '#8B7F70', r: '#655B4F', L: '#ADA292', M: '#ADA292', m: '#655B4F', I: '#8ED8EE', i: '#3E8FB0', E: '#8ED8EE', T: '#F1EDE4', A: '#5A4A3A', a: '#3D3228', K: '#15181C' },
  function (f) {
    // Kristalle wachsen aus dem Rücken
    gelenk('rumpf'); f(4, 4, 2, 9, 'I'); f(5, 2, 1, 2, 'I'); f(5, 4, 1, 9, 'i');
    f(8, 7, 2, 6, 'I'); f(9, 6, 1, 1, 'I'); f(9, 7, 1, 6, 'i');
    f(24, 3, 2, 10, 'I'); f(24, 1, 1, 2, 'I'); f(25, 3, 1, 10, 'i');
    f(21, 6, 2, 7, 'I'); f(21, 5, 1, 1, 'I'); f(22, 6, 1, 7, 'i');
    f(27, 8, 2, 5, 'I'); f(27, 7, 1, 1, 'I'); f(28, 8, 1, 5, 'i');
    trollKoerper(f);
    // rechter Arm ebenfalls bis zum Boden
    gelenk('armR'); f(26, 16, 5, 12, 'R'); f(30, 16, 1, 12, 'r'); f(25, 28, 6, 4, 'R'); f(25, 31, 6, 1, 'r'); f(27, 20, 2, 1, 'r');
    gelenk('rumpf'); f(11, 22, 2, 3, 'I'); f(12, 23, 1, 2, 'i');
  }, 'Kristalle auf dem Rücken, leuchtende Augen, Fäuste am Boden');

// ---------- Sümpfe: Moorschleim (normal, Handelsware Moorschleim-Glibber) ----------
function schleimKoerper(f, oben) {
    // Kuppel von oben bis zum Boden, unten zur Pfütze verlaufen; Licht von links, Schatten rechts
    for (var y = oben; y <= 35; y++) {
      var dy = Math.max(0, 28 - y), r = 12, h = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy * (r * r) / ((28 - oben) * (28 - oben)))));
      if (y > 28) h = 12 + Math.round((y - 28) / 2);
      f(16 - h, y, 2 * h, 1, 'S'); f(16 + h - Math.max(2, Math.round(h / 3)), y, Math.max(2, Math.round(h / 3)), 1, 's');
    }
    f(1, 36, 30, 2, 's'); f(3, 36, 24, 1, 'S');
    // Glanz oben links
    f(9, oben + 3, 3, 1, 'H'); f(8, oben + 4, 2, 2, 'H'); f(12, oben + 2, 2, 1, 'H');
    // Tropfen, die oben abfließen
    f(19, oben + 2, 1, 3, 's'); f(23, oben + 6, 1, 4, 's');
}
monster('moorschleim_a', 'Moorschleim', 'Sümpfe', 'A', 32, 40,
  { S: '#6E8B3D', s: '#4F6B2A', H: '#B5CF78', B: '#D4E3A8', E: '#F1EDE4', K: '#15181C', M: '#2A2118', T: '#E9E2CF', t: '#B9B09A' },
  function (f) {
    schleimKoerper(f, 15);
    // Augen (schauen nach links) und offenes Maul
    f(7, 21, 3, 3, 'E'); f(7, 22, 1, 1, 'K'); f(12, 21, 3, 3, 'E'); f(12, 22, 1, 1, 'K');
    f(6, 27, 9, 3, 'M'); f(7, 27, 1, 1, 'T'); f(10, 27, 1, 1, 'T'); f(13, 27, 1, 1, 'T'); f(8, 29, 1, 1, 'T'); f(12, 29, 1, 1, 'T');
    // verschluckter Knochen und Blasen im Inneren
    f(18, 30, 6, 1, 'T'); f(17, 29, 1, 1, 'T'); f(17, 31, 1, 1, 'T'); f(24, 29, 1, 1, 'T'); f(24, 31, 1, 1, 't'); f(19, 31, 4, 1, 't');
    f(20, 22, 2, 2, 'B'); f(24, 25, 1, 1, 'B'); f(16, 33, 1, 1, 'B'); f(10, 33, 2, 1, 'B');
  }, 'grüne Kuppel, offenes Maul, verschluckter Knochen');

monster('moorschleim_b', 'Irrlichtschleim', 'Sümpfe', 'B', 32, 40,
  { S: '#4E5E3A', s: '#343F27', H: '#8A9A5E', B: '#9FE0B8', I: '#D8FFB0', i: '#7FE07A', E: '#D8FFB0', K: '#15181C', M: '#1C1A14', R: '#8A7A3A', r: '#5E5226', G: '#6F8F3E' },
  function (f) {
    // Schilf wächst aus dem Rücken
    gelenk('schilf'); f(22, 6, 1, 12, 'R'); f(22, 4, 1, 2, 'r'); f(22, 8, 1, 3, 'r');
    f(25, 9, 1, 11, 'R'); f(25, 7, 1, 2, 'r');
    f(19, 9, 1, 8, 'G'); f(20, 8, 1, 1, 'G'); f(27, 12, 1, 8, 'G'); f(28, 11, 1, 1, 'G');
    gelenk('rumpf'); schleimKoerper(f, 13);
    // Seerosenblatt als Hut
    f(7, 13, 8, 2, 'G'); f(6, 14, 1, 1, 'G'); f(10, 13, 1, 1, 's');
    // leuchtende Augen ohne Pupille, breites Grinsen
    gelenk('auge'); f(7, 20, 3, 2, 'E'); f(12, 20, 3, 2, 'E');
    gelenk('rumpf'); f(6, 26, 10, 2, 'M'); f(5, 25, 1, 1, 'M'); f(16, 25, 1, 1, 'M'); f(8, 26, 1, 1, 'i'); f(12, 26, 1, 1, 'i');
    // Irrlicht im Bauch
    f(19, 27, 4, 4, 'i'); f(20, 28, 2, 2, 'I'); f(20, 26, 2, 1, 'i'); f(23, 28, 1, 2, 'i'); f(18, 28, 1, 2, 'i');
    f(13, 32, 1, 1, 'B'); f(24, 23, 1, 1, 'B'); f(9, 31, 1, 1, 'B');
  }, 'dunkler, mit Schilf und Seerosenblatt, Irrlicht im Bauch');

// ---------- Sümpfe: Sumpfhexe (Elite) ----------
function hexenKoerper(f) {
    // gebückt, Kapuzenumhang mit zerfranstem Saum
    gelenk('rumpf'); f(10, 14, 14, 6, 'U'); f(9, 18, 16, 8, 'U'); f(8, 25, 18, 10, 'U'); f(7, 33, 20, 3, 'U');
    f(20, 14, 4, 21, 'u'); f(22, 33, 5, 3, 'u');
    f(7, 36, 2, 1, 'U'); f(11, 36, 3, 1, 'U'); f(16, 36, 2, 1, 'u'); f(20, 36, 3, 1, 'u'); f(25, 36, 2, 1, 'u');
    f(12, 37, 1, 1, 'U'); f(21, 37, 1, 1, 'u');
    // Buckel
    f(15, 12, 9, 3, 'U'); f(20, 12, 4, 3, 'u');
    // Kapuze, Gesicht nach links vorgereckt
    gelenk('kopf'); f(7, 8, 10, 9, 'U'); f(8, 7, 8, 1, 'U'); f(13, 8, 4, 9, 'u');
    f(7, 10, 6, 6, 'F'); f(7, 10, 6, 1, 'f');
    f(4, 12, 3, 2, 'F'); f(3, 13, 1, 2, 'F'); f(3, 15, 1, 1, 'f');   // Hakennase
    f(8, 11, 2, 1, 'E'); f(8, 11, 1, 1, 'K');
    f(7, 15, 4, 1, 'M'); f(8, 15, 1, 1, 'T');
    f(11, 16, 2, 3, 'h'); f(12, 19, 1, 2, 'h'); f(7, 16, 1, 2, 'h'); // Haarsträhnen
    f(5, 13, 1, 1, 'w');                                           // Warze
    // Arm zum Stab
    gelenk('armL'); f(6, 19, 5, 3, 'U'); f(4, 19, 3, 3, 'F'); f(4, 21, 3, 1, 'f');
}
monster('sumpfhexe_a', 'Sumpfhexe', 'Sümpfe', 'A', 32, 40,
  { U: '#3F5A3A', u: '#2A3D28', F: '#9DB07A', f: '#7A8C5A', E: '#E8D24B', K: '#15181C', M: '#3A1F1A', T: '#E9E2CF', h: '#B9B6AE', w: '#5E6B3A',
    L: '#6B4423', l: '#4A2F18', G: '#7FE07A', g: '#D8FFB0', N: '#5E5226', B: '#C9A86A' },
  function (f) {
    // knorriger Stab mit Irrlicht-Laterne
    f(5, 9, 2, 29, 'L'); f(6, 9, 1, 29, 'l'); f(4, 14, 1, 2, 'L'); f(7, 25, 1, 2, 'l');
    f(4, 1, 4, 1, 'N'); f(5, 0, 2, 1, 'N'); f(3, 2, 6, 6, 'N'); f(4, 3, 4, 4, 'G'); f(5, 4, 2, 2, 'g'); f(4, 8, 4, 1, 'N');
    hexenKoerper(f);
    // Gürtel mit Kräuterbeutel
    f(9, 24, 12, 1, 'l'); f(17, 25, 3, 4, 'B'); f(18, 24, 1, 1, 'B');
  }, 'gebückt, Hakennase, Stab mit Irrlicht-Laterne');

monster('sumpfhexe_b', 'Moorhexe', 'Sümpfe', 'B', 32, 40,
  { U: '#4A3B5A', u: '#30263D', F: '#8FA88A', f: '#6E8A6A', E: '#FF5A4A', K: '#15181C', M: '#2A1A1A', T: '#E9E2CF', h: '#DCD8CE', w: '#4E6A2A',
    L: '#5E4228', l: '#3D2A18', S: '#6F8F3E', s: '#4E6A2A', A: '#E9E2CF', a: '#B9B09A', R: '#9E3A2E' },
  function (f) {
    // Stab mit Tierschädel und Geweih
    gelenk('waffe'); f(5, 9, 2, 29, 'L'); f(6, 9, 1, 29, 'l');
    f(3, 4, 6, 4, 'A'); f(4, 8, 4, 1, 'A'); f(4, 5, 1, 1, 'K'); f(7, 5, 1, 1, 'K'); f(5, 7, 2, 1, 'a');
    f(2, 1, 1, 3, 'a'); f(1, 0, 1, 1, 'a'); f(3, 2, 1, 1, 'a'); f(9, 1, 1, 3, 'a'); f(10, 0, 1, 1, 'a'); f(8, 2, 1, 1, 'a');
    hexenKoerper(f);
    // Kette aus Knochen und Moosbehang am Umhang
    gelenk('rumpf'); f(9, 19, 1, 1, 'A'); f(11, 20, 1, 1, 'A'); f(13, 20, 1, 1, 'R'); f(15, 20, 1, 1, 'A'); f(17, 19, 1, 1, 'A');
    f(8, 26, 2, 3, 'S'); f(14, 27, 3, 2, 'S'); f(22, 25, 2, 4, 's'); f(10, 31, 2, 2, 's');
  }, 'violetter Umhang, rote Augen, Stab mit Tierschädel und Geweih');

// ---------- Drache (Endboss der Drachenburg, 48 × 40) ----------
function linie(f, x0, y0, x1, y1, c) {
  var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (var i = 0; i <= n; i++) f(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1, c);
}
// Flügel: Schulter (sx, sy) → Handgelenk (wx, wy) → Spitze (tx, ty); Flughaut bis zur Unterkante,
// zwischen den Fingerknochen nach oben gewellt
function fluegel(f, sx, sy, wx, wy, tx, ty, finger, unten) {
  for (var x = sx; x <= tx; x++) {
    var oben = Math.round(x <= wx ? sy + (wy - sy) * (x - sx) / (wx - sx) : wy + (ty - wy) * (x - wx) / (tx - wx));
    var d = 99; finger.forEach(function (fx) { d = Math.min(d, Math.abs(x - fx)); });
    var u = unten - Math.min(d, 3);
    if (u >= oben) f(x, oben, 1, u - oben + 1, 'W');
  }
  finger.forEach(function (fx) { linie(f, wx, wy, fx, unten, 'w'); });
  linie(f, sx, sy, wx, wy, 'd'); linie(f, wx, wy, tx, ty, 'd'); f(tx, ty - 1, 1, 1, 'T');
}
function drache(f, offen) {
  // Schwanz nach rechts, Spitze nach oben
  f(34, 28, 6, 3, 'R'); f(39, 26, 4, 3, 'R'); f(42, 22, 3, 5, 'R'); f(43, 18, 3, 4, 'R');
  f(43, 15, 4, 3, 'd'); f(44, 14, 2, 1, 'd'); f(42, 16, 1, 1, 'd');
  f(34, 30, 6, 1, 'r'); f(42, 25, 1, 2, 'r');
  // Flügel
  if (offen) fluegel(f, 23, 17, 31, 3, 41, 1, [25, 30, 36, 41], 18);
  else fluegel(f, 24, 18, 29, 9, 36, 10, [26, 31, 36], 19);
  // Hinterbein
  f(30, 24, 7, 8, 'R'); f(32, 32, 4, 4, 'R'); f(31, 36, 6, 2, 'R'); f(30, 37, 1, 1, 'T'); f(33, 37, 1, 1, 'T'); f(35, 24, 2, 8, 'r');
  // Rumpf
  f(16, 18, 20, 12, 'R'); f(18, 17, 16, 1, 'R'); f(17, 30, 16, 2, 'R');
  f(16, 25, 14, 6, 'B'); f(18, 31, 12, 1, 'B'); f(16, 27, 14, 1, 'b'); f(16, 29, 14, 1, 'b');
  for (var i = 0; i < 6; i++) f(19 + i * 3, 16, 2, 1, 'r');
  f(30, 18, 6, 6, 'r');
  // Vorderbein
  f(17, 29, 4, 6, 'R'); f(15, 35, 6, 3, 'R'); f(15, 37, 1, 1, 'T'); f(17, 37, 1, 1, 'T'); f(19, 37, 1, 1, 'T'); f(20, 29, 1, 6, 'r');
  // Hals mit Bauchschuppen und Rückenzacken
  f(11, 12, 7, 9, 'R'); f(13, 18, 6, 7, 'R'); f(11, 15, 3, 6, 'B'); f(13, 20, 3, 4, 'B');
  f(14, 11, 2, 1, 'd'); f(17, 13, 2, 1, 'd'); f(18, 16, 1, 1, 'd');
  // Kopf mit zurückgebogenen Hörnern
  f(5, 8, 9, 7, 'R'); f(1, 11, 6, 4, 'R'); f(2, 10, 4, 1, 'R'); f(11, 8, 3, 7, 'r');
  f(10, 6, 2, 2, 'T'); f(12, 5, 2, 1, 'T'); f(14, 4, 1, 1, 'T');
  f(12, 9, 2, 1, 'T'); f(14, 8, 2, 1, 'T'); f(16, 7, 1, 1, 'T');
  f(6, 9, 4, 1, 'd'); f(7, 10, 2, 1, 'E'); f(2, 11, 1, 1, 'd');
  if (offen) {
    f(1, 15, 8, 1, 'd'); f(2, 16, 7, 2, 'R'); f(2, 15, 1, 1, 'T'); f(5, 15, 1, 1, 'T'); f(8, 15, 1, 1, 'T');
  } else {
    f(1, 14, 8, 1, 'd'); f(3, 14, 1, 1, 'T');
  }
}
monster('drache_a', 'Roter Drache', 'Drachenburg (Endboss)', 'A', 48, 40,
  { R: '#B83A2C', r: '#8E2F2A', d: '#5E1F1B', B: '#E9C07A', b: '#C99A3E', W: '#E07A55', w: '#A3342A', T: '#F1EDE4', E: '#FFE08A' },
  function (f) { drache(f, true); }, 'Flügel offen, Maul offen');

monster('drache_b', 'Schwarzer Drache', 'Drachenburg (Endboss)', 'B', 48, 40,
  { R: '#3B3447', r: '#262030', d: '#15181C', B: '#C99A3E', b: '#8A5A12', W: '#6E5A86', w: '#3B3447', T: '#E9E2CF', E: '#FF5A4A' },
  function (f) { drache(f, false); }, 'Flügel angelegt, Gold am Bauch, rote Augen');

// ---------- Wüste: Riesenskorpion (normal, Handelsware Skorpionstachel) ----------
monster('wueste_a', 'Riesenskorpion', 'Wüste', 'A', 32, 40,
  { S: '#B8863A', s: '#8A5E22', d: '#5E3E14', E: '#1C1A14', T: '#3A2A18', X: '#E9D9A6' },
  function (f) {
    // Schwanz über dem Rücken, Stachel zeigt nach links
    gelenk('schwanz'); f(24, 24, 4, 4, 'S'); f(27, 24, 1, 4, 's'); f(26, 19, 4, 5, 'S'); f(29, 19, 1, 5, 's'); gelenk('schwanz2'); f(25, 14, 4, 5, 'S'); f(28, 14, 1, 5, 's');
    f(21, 10, 5, 4, 'S'); f(21, 13, 5, 1, 's'); f(17, 10, 4, 4, 'S'); f(17, 13, 4, 1, 's');
    f(15, 12, 3, 3, 'T'); f(14, 14, 2, 2, 'T'); f(14, 16, 1, 1, 'T'); f(18, 11, 2, 1, 'X');
    // hintere Schere
    gelenk('schereH'); f(3, 31, 5, 2, 's'); f(0, 29, 3, 2, 's'); f(0, 33, 3, 2, 's');
    // Beine
    gelenk('beine'); for (var i = 0; i < 4; i++) { f(11 + i * 3, 33, 1, 3, 'd'); f(10 + i * 3, 36, 1, 2, 'd'); }
    // Rumpf mit Segmenten, Kopf
    gelenk('rumpf'); f(10, 27, 14, 6, 'S'); f(10, 32, 14, 1, 's'); f(14, 27, 1, 6, 's'); f(18, 27, 1, 6, 's'); f(11, 28, 3, 1, 'X');
    gelenk('kopf'); f(5, 28, 6, 5, 'S'); f(5, 32, 6, 1, 's'); f(6, 29, 1, 1, 'E'); f(8, 29, 1, 1, 'E');
    // vordere Schere, geöffnet
    gelenk('schereV'); f(3, 25, 4, 2, 'S'); f(0, 21, 4, 3, 'S'); f(0, 21, 1, 1, 'X'); f(0, 26, 3, 2, 'S'); f(1, 24, 1, 2, 'S');
  }, 'Schere offen, Stachel über dem Kopf');

// ---------- Wüste: Mumienwächter (Elite) ----------
monster('wueste_b', 'Mumienwächter', 'Wüste', 'B', 32, 40,
  { B: '#D9CDA8', b: '#A89A72', K: '#5E5240', E: '#7FE07A', G: '#E0B64A', g: '#8A5A12', Q: '#3E9E9A', X: '#E8EDF0', x: '#9AA4AC', L: '#6B4423' },
  function (f) {
    // Beine
    gelenk('beine'); f(10, 27, 5, 9, 'B'); f(17, 27, 5, 9, 'B'); f(13, 27, 2, 9, 'b'); f(20, 27, 2, 9, 'b');
    f(9, 36, 6, 2, 'B'); f(17, 36, 6, 2, 'B'); f(9, 37, 6, 1, 'b'); f(17, 37, 6, 1, 'b');
    // Rumpf, hinterer Arm
    gelenk('armR'); f(22, 15, 4, 11, 'b'); f(22, 25, 4, 2, 'B');
    gelenk('rumpf'); f(9, 14, 14, 13, 'B'); f(19, 14, 4, 13, 'b');
    // Bandagen-Streifen am Körper
    for (var y = 16; y < 36; y += 3) { gelenk(y < 27 ? 'rumpf' : 'beine'); f(9, y, 14, 1, 'b'); }
    // Kopf mit schrägen Binden, Augenschlitz frei
    gelenk('kopf'); f(11, 3, 8, 10, 'B'); f(16, 3, 3, 10, 'b'); f(10, 5, 1, 6, 'B');
    f(11, 4, 8, 1, 'b'); f(11, 10, 8, 1, 'b'); f(12, 12, 6, 1, 'b');
    f(11, 7, 6, 2, 'K'); f(12, 7, 1, 1, 'E'); f(15, 7, 1, 1, 'E');
    // Goldkragen mit Türkis
    gelenk('rumpf'); f(9, 13, 14, 2, 'G'); f(9, 14, 14, 1, 'g'); f(12, 13, 1, 1, 'Q'); f(15, 13, 1, 1, 'Q'); f(18, 13, 1, 1, 'Q');
    // vorderer Arm mit Sichelschwert
    gelenk('armL'); f(5, 15, 4, 10, 'B'); f(5, 18, 4, 1, 'b'); f(5, 22, 4, 1, 'b'); f(4, 24, 5, 3, 'B');
    gelenk('waffe'); f(5, 25, 2, 3, 'L'); f(4, 14, 2, 11, 'X'); f(4, 14, 1, 11, 'x'); f(2, 11, 3, 4, 'X'); f(1, 9, 3, 3, 'X'); f(1, 9, 1, 3, 'x'); f(4, 10, 1, 1, 'X');
    gelenk('rumpf'); f(9, 26, 1, 4, 'b'); f(8, 29, 1, 2, 'b');   // loser Streifen
  }, 'Bandagen, grüne Augen, Goldkragen, Sichelschwert');

// ---------- Eislande: Frostgeist (normal, Handelsware Eiskristall) ----------
monster('eis_a', 'Frostgeist', 'Eislande', 'A', 32, 40,
  { W: '#E8F4FA', w: '#A9D2E6', d: '#6FA8C8', E: '#1C2A3A', G: '#BFF0FF' },
  function (f) {
    // Schweif nach rechts unten
    gelenk('schwanz'); f(15, 26, 9, 5, 'w'); f(20, 30, 6, 3, 'w'); f(24, 32, 4, 2, 'd'); f(27, 33, 2, 1, 'd');
    // Körper
    gelenk('rumpf'); f(9, 14, 13, 12, 'W'); f(18, 14, 4, 12, 'w'); f(11, 26, 9, 2, 'W');
    // Kopf mit Eiskrone
    gelenk('kopf'); f(9, 5, 12, 10, 'W'); f(17, 5, 4, 10, 'w'); f(10, 4, 10, 1, 'W');
    f(10, 1, 1, 3, 'G'); f(13, 0, 1, 4, 'G'); f(16, 1, 1, 3, 'G'); f(19, 2, 1, 2, 'G');
    f(10, 8, 3, 3, 'E'); f(14, 8, 3, 3, 'E'); f(11, 9, 1, 1, 'G'); f(15, 9, 1, 1, 'G');
    f(11, 12, 5, 1, 'd');
    // Arme greifen nach links
    gelenk('armL'); f(3, 16, 7, 3, 'W'); f(3, 18, 7, 1, 'w'); f(1, 15, 2, 1, 'G'); f(1, 17, 2, 1, 'G'); f(1, 19, 2, 1, 'G');
    f(4, 21, 6, 2, 'w'); f(2, 21, 2, 1, 'G'); f(2, 23, 2, 1, 'G');
    // Frostfunken
    gelenk('funken'); f(24, 10, 1, 1, 'G'); f(26, 16, 1, 1, 'G'); f(5, 28, 1, 1, 'G');
  }, 'schwebt, Eiskrone, Krallen aus Eis');

// ---------- Eislande: Yeti (Elite) ----------
monster('eis_b', 'Yeti', 'Eislande', 'B', 32, 40,
  { R: '#EEF2F4', r: '#C4CED6', L: '#FFFFFF', M: '#BFF0FF', m: '#8EC8E0', E: '#E8B04B', T: '#F1EDE4', K: '#15181C', A: '#C4CED6', a: '#8E9AA6', B: '#7A9AB8', b: '#5A7A98', H: '#8E9AA6' },
  function (f) {
    // Hörner
    gelenk('kopf'); f(10, 3, 2, 3, 'H'); f(9, 1, 2, 2, 'H'); f(20, 3, 2, 3, 'H'); f(21, 1, 2, 2, 'H');
    trollKoerper(f);
    // blaues Gesicht, Augen, Maul mit Zähnen
    gelenk('kopf'); f(13, 8, 6, 5, 'B'); f(17, 8, 2, 5, 'b');
    f(13, 9, 2, 1, 'E'); f(17, 9, 2, 1, 'E');
    f(13, 12, 6, 1, 'K'); f(13, 11, 1, 1, 'T'); f(18, 11, 1, 1, 'T'); f(15, 12, 1, 1, 'T');
    // rechter Arm ebenfalls zur Faust am Boden
    gelenk('armR'); f(26, 16, 5, 12, 'R'); f(30, 16, 1, 12, 'r'); f(25, 28, 6, 4, 'R'); f(25, 31, 6, 1, 'r');
    // Fellzotteln
    gelenk('rumpf'); f(5, 20, 1, 2, 'r'); f(24, 21, 1, 2, 'r'); f(10, 26, 1, 2, 'r'); f(21, 26, 1, 2, 'r');
  }, 'Steintroll-Körper mit Fell, Hörnern und blauem Gesicht');

// ---------- Unterwelt: Skelettkrieger (normal, Handelsware Knochenstaub) ----------
monster('unterwelt_a', 'Skelettkrieger', 'Unterwelt', 'A', 32, 40,
  { X: '#E9E2CF', x: '#B9B09A', K: '#2A2420', E: '#FF5A4A', R: '#9A8A7A', r: '#6E5E50', W: '#6B4423', w: '#4A2E18', N: '#8B959F' },
  function (f) {
    // Schild hinten rechts
    gelenk('armR'); f(20, 15, 8, 10, 'W'); f(21, 14, 6, 1, 'W'); f(21, 25, 6, 1, 'W'); f(25, 15, 3, 10, 'w'); f(23, 19, 2, 2, 'N');
    // Beine
    gelenk('beine'); f(12, 27, 2, 9, 'X'); f(18, 27, 2, 9, 'X'); f(13, 27, 1, 9, 'x'); f(19, 27, 1, 9, 'x');
    f(12, 31, 2, 1, 'x'); f(18, 31, 2, 1, 'x'); f(10, 36, 4, 2, 'X'); f(18, 36, 4, 2, 'X');
    // Becken, Wirbelsäule, Rippen
    gelenk('rumpf'); f(11, 24, 10, 3, 'X'); f(11, 26, 10, 1, 'x'); f(15, 12, 2, 12, 'x');
    for (var y = 14; y <= 20; y += 2) { f(11, y, 10, 1, 'X'); f(18, y, 3, 1, 'x'); }
    // Schädel
    gelenk('kopf'); f(11, 3, 8, 7, 'X'); f(16, 3, 3, 7, 'x'); f(10, 5, 1, 3, 'X');
    f(11, 6, 3, 2, 'K'); f(15, 6, 2, 2, 'K'); f(12, 6, 1, 1, 'E'); f(15, 6, 1, 1, 'E'); f(13, 8, 1, 1, 'K');
    gelenk('kiefer'); f(11, 10, 7, 2, 'X'); f(12, 10, 1, 1, 'K'); f(14, 10, 1, 1, 'K'); f(16, 10, 1, 1, 'K');
    // Schulter, vorderer Arm mit rostigem Schwert
    gelenk('armL'); f(9, 13, 3, 2, 'X'); f(8, 15, 2, 5, 'X'); f(7, 20, 2, 4, 'X'); f(6, 23, 3, 2, 'X');
    gelenk('waffe'); f(4, 5, 2, 18, 'R'); f(5, 5, 1, 18, 'r'); f(4, 4, 1, 1, 'R'); f(2, 22, 7, 1, 'r'); f(5, 24, 2, 3, 'w');
  }, 'rostiges Schwert, Holzschild, rote Augenglut');

// ---------- Unterwelt: Dämon (Elite) ----------
monster('unterwelt_b', 'Dämon', 'Unterwelt', 'B', 32, 40,
  { R: '#A3342A', r: '#6E1F1A', d: '#3A1210', H: '#E9E2CF', h: '#B9B09A', E: '#FFE08A', K: '#15181C', T: '#F1EDE4', W: '#4A1F1E', w: '#2E1210', F: '#E8B04B', f: '#E07A55', G: '#FFF2B0' },
  function (f) {
    // Flügel hinten
    gelenk('fluegel'); for (var i = 0; i < 9; i++) { f(1 + i, 4 + i, 1, 16 - i, 'W'); f(22 + i, 12 - i, 1, 8 + i, 'W'); }
    linie(f, 1, 4, 9, 14, 'w'); linie(f, 30, 4, 22, 14, 'w');
    // Schwanz mit Spitze
    gelenk('schwanz'); f(22, 29, 3, 2, 'r'); f(24, 31, 3, 2, 'r'); f(26, 33, 2, 2, 'r'); f(28, 32, 3, 3, 'd');
    // Bocksbeine mit Hufen
    gelenk('beine'); f(10, 27, 5, 4, 'R'); f(17, 27, 5, 4, 'R'); f(11, 31, 4, 3, 'r'); f(18, 31, 4, 3, 'r');
    f(10, 34, 5, 4, 'd'); f(17, 34, 5, 4, 'd');
    // Rumpf
    gelenk('rumpf'); f(9, 14, 14, 13, 'R'); f(19, 14, 4, 13, 'r'); f(12, 18, 1, 5, 'r'); f(15, 18, 1, 5, 'r'); f(11, 17, 3, 1, 'r'); f(15, 17, 3, 1, 'r');
    f(9, 25, 14, 2, 'd');
    // Kopf mit Hörnern
    gelenk('kopf'); f(11, 5, 9, 9, 'R'); f(17, 5, 3, 9, 'r');
    f(10, 3, 2, 3, 'H'); f(9, 1, 2, 2, 'H'); f(8, 0, 1, 1, 'h'); f(19, 3, 2, 3, 'h'); f(20, 1, 2, 2, 'h');
    f(11, 8, 3, 1, 'E'); f(15, 8, 2, 1, 'E'); f(11, 7, 6, 1, 'd');
    f(11, 11, 6, 1, 'K'); f(12, 11, 1, 1, 'T'); f(15, 11, 1, 1, 'T');
    // Arme, Feuerball in der vorderen Klaue
    gelenk('armR'); f(23, 15, 3, 10, 'r'); f(23, 24, 3, 2, 'R');
    gelenk('armL'); f(5, 15, 4, 9, 'R'); f(5, 15, 1, 9, 'r'); f(4, 23, 4, 2, 'R');
    gelenk('feuer'); f(1, 18, 5, 5, 'F'); f(2, 17, 3, 1, 'f'); f(0, 19, 1, 3, 'f'); f(2, 19, 2, 2, 'G'); f(3, 15, 1, 2, 'f'); f(1, 16, 1, 1, 'f');
  }, 'Hörner, Fledermausflügel, Feuerball in der Klaue');

// ---------- Endbosse je Region (Entwurf 11.12.): Elite-Form mit Krone, eigener Farbe und Beute-Glanz ----------
// Der Rote Drache bleibt Endboss der Drachenburg. Die anderen Bosse bauen auf dem Elite-Monster ihrer Region auf.
function krone(f, x, y) { f(x, y + 2, 7, 2, 'Z'); f(x, y, 1, 2, 'Z'); f(x + 3, y, 1, 2, 'Z'); f(x + 6, y, 1, 2, 'Z'); f(x + 3, y + 2, 1, 1, 'Y'); }
function endboss(id, name, region, basisId, farben, extra, notiz) {
  var b = MONSTER.filter(function (m) { return m.id === basisId; })[0];
  var fa = Object.assign({}, b.farben, farben, { Z: '#E0B64A', Y: '#C8402E' });
  monster(id, name, region + ' (Endboss)', 'A', b.W, b.H, fa, function (f) { b.draw(f); extra(f); }, notiz);
}
endboss('endboss_dorf', 'Wolfskönig', 'Dorf', 'wolf_b', { G: '#3F4550', g: '#2B2F37', D: '#15181C', E: '#FFE08A' },
  function (f) { krone(f, 6, 7); }, 'Schattenwolf mit Krone und goldenen Augen');
endboss('endboss_wald', 'Orkhäuptling', 'Wald', 'ork_a', { O: '#4F8A3E', o: '#356A2A', H: '#8E2F2A' },
  function (f) { krone(f, 12, 0); f(8, 20, 1, 3, 'T'); f(23, 20, 1, 3, 'T'); }, 'Ork-Hauptmann mit Krone und Knochentrophäen');
endboss('endboss_gebirge', 'Bergkönig', 'Gebirge', 'troll_b', { I: '#E8B04B', i: '#A86E1A', E: '#E8B04B' },
  function (f) { krone(f, 12, 2); }, 'Kristalltroll mit Goldkristallen und Krone');
endboss('endboss_suempfe', 'Moorkönigin', 'Sümpfe', 'sumpfhexe_b', { U: '#2E4A3A', u: '#1E3226', E: '#7FE07A' },
  function (f) { krone(f, 8, 4); }, 'Moorhexe mit Krone und grün glühenden Augen');
endboss('endboss_wueste', 'Pharao', 'Wüste', 'wueste_b', { B: '#E9DDB4', E: '#4FC3E0' },
  function (f) { f(10, 1, 10, 3, 'G'); f(9, 4, 2, 7, 'G'); f(19, 4, 2, 6, 'Q'); f(10, 2, 10, 1, 'Q'); f(14, 0, 2, 1, 'Z'); f(14, 13, 3, 1, 'Y'); }, 'Mumie mit Goldhaube und Türkisstreifen');
endboss('endboss_eis', 'Frostriese', 'Eislande', 'eis_b', { R: '#DCE8F0', B: '#4A6A98', b: '#2E4A78', E: '#BFF0FF' },
  function (f) { krone(f, 12, 2); f(13, 2, 1, 1, 'M'); f(18, 2, 1, 1, 'M'); }, 'Yeti mit Eiskrone und blauem Gesicht');
endboss('endboss_unterwelt', 'Dämonenfürst', 'Unterwelt', 'unterwelt_b', { R: '#6E1F1A', r: '#4A1410', W: '#1E0C0C', w: '#0E0606', E: '#FF5A4A' },
  function (f) { krone(f, 12, 1); f(1, 17, 5, 1, 'G'); }, 'dunkler Dämon mit Krone und Höllenfeuer');

// ---------- Item-Icons ----------
var ITEMS = [];
function item(id, name, gruppe, W, H, farben, draw, notiz) {
  ITEMS.push({ id: id, name: name, gruppe: gruppe, W: W, H: H, farben: farben, draw: draw, notiz: notiz || '' });
}
function flasche(f) { // runde Flasche 16 × 16
  f(7, 1, 2, 2, 'C'); f(6, 3, 4, 1, 'G'); f(7, 4, 2, 1, 'G');
  f(5, 5, 6, 1, 'L'); f(4, 6, 8, 6, 'L'); f(5, 12, 6, 1, 'L'); f(6, 13, 4, 1, 'L');
  f(4, 6, 8, 1, 'G'); f(5, 5, 6, 1, 'G');
  f(10, 7, 2, 5, 'l'); f(8, 12, 3, 1, 'l');
  f(5, 7, 1, 2, 'W');
}
item('heiltrank', 'Heiltrank', 'Verbrauch', 16, 16, { C: '#7A5532', G: '#D6E4E8', L: '#C0392B', l: '#8E2F2A', W: '#FFFFFF' }, flasche);
item('xptrank', 'XP-Trank', 'Verbrauch', 16, 16, { C: '#7A5532', G: '#D6E4E8', L: '#E8B04B', l: '#A8742A', W: '#FFFFFF', S: '#FFF6D0' }, function (f) {
  flasche(f); f(8, 8, 1, 3, 'S'); f(7, 9, 3, 1, 'S');
});
item('vergessen', 'Trank des Vergessens', 'Verbrauch', 16, 16, { C: '#7A5532', G: '#D6E4E8', L: '#6B3FA0', l: '#46287A', W: '#FFFFFF', S: '#B9A2E0' }, function (f) {
  f(7, 0, 2, 2, 'C'); f(7, 2, 2, 2, 'G');
  f(6, 4, 4, 1, 'G'); f(5, 5, 6, 9, 'L'); f(6, 14, 4, 1, 'L'); f(9, 5, 2, 9, 'l'); f(5, 5, 6, 1, 'G');
  f(6, 7, 1, 2, 'W'); f(7, 9, 2, 1, 'S'); f(8, 10, 1, 1, 'S'); f(6, 11, 2, 1, 'S');
});
item('jokeramulett', 'Joker-Amulett', 'Verbrauch', 16, 16, { S: '#7A5532', G: '#E8B04B', g: '#A8742A', O: '#E8743B', Y: '#FFE08A', R: '#B83A2C' }, function (f) {
  f(3, 0, 1, 2, 'S'); f(4, 2, 1, 2, 'S'); f(5, 4, 1, 2, 'S'); f(12, 0, 1, 2, 'S'); f(11, 2, 1, 2, 'S'); f(10, 4, 1, 2, 'S');
  f(5, 6, 6, 1, 'G'); f(4, 7, 8, 6, 'G'); f(5, 13, 6, 1, 'G'); f(10, 8, 2, 5, 'g'); f(6, 13, 5, 1, 'g');
  f(6, 8, 4, 4, 'R'); f(7, 8, 2, 4, 'O'); f(7, 10, 2, 2, 'Y'); f(8, 7, 1, 1, 'O');
}, 'Medaillon mit Flamme, weil es das Wachfeuer schützt');
item('gold', 'Gold', 'Gold', 16, 16, { G: '#E8B04B', g: '#A8742A', Y: '#FFE08A' }, function (f) {
  f(2, 11, 7, 3, 'G'); f(2, 13, 7, 1, 'g'); f(3, 11, 2, 1, 'Y');
  f(7, 9, 7, 3, 'G'); f(7, 11, 7, 1, 'g'); f(8, 9, 2, 1, 'Y');
  f(4, 6, 7, 3, 'G'); f(4, 8, 7, 1, 'g'); f(5, 6, 2, 1, 'Y');
  f(6, 3, 7, 3, 'G'); f(6, 5, 7, 1, 'g'); f(7, 3, 2, 1, 'Y'); f(10, 4, 1, 1, 'g');
});
item('eisenerz', 'Eisenerz', 'Material', 16, 16, { S: '#6E6A66', s: '#4B4845', M: '#C9D1D8', R: '#A0522D' }, function (f) {
  f(3, 6, 10, 7, 'S'); f(5, 4, 6, 2, 'S'); f(2, 9, 1, 3, 'S'); f(13, 8, 1, 4, 'S'); f(9, 6, 4, 7, 's'); f(4, 13, 8, 1, 's');
  f(5, 7, 2, 1, 'M'); f(8, 10, 1, 1, 'M'); f(10, 8, 1, 1, 'M'); f(4, 10, 1, 1, 'R'); f(7, 5, 1, 1, 'R');
}, 'Push-Sätze');
item('leder', 'Leder', 'Material', 16, 16, { A: '#A0703F', a: '#7A5532', L: '#C69A63', C: '#4A2E18' }, function (f) {
  // gerollte Lederhaut mit Schnur
  f(4, 5, 10, 7, 'A'); f(4, 10, 10, 2, 'a'); f(5, 5, 8, 1, 'L');
  f(1, 5, 4, 7, 'L'); f(2, 4, 2, 1, 'L'); f(2, 12, 2, 1, 'L'); f(2, 7, 2, 3, 'a'); f(3, 8, 1, 1, 'L');
  f(9, 4, 1, 9, 'C'); f(10, 12, 2, 1, 'C'); f(12, 13, 1, 1, 'C');
}, 'Pull-Sätze');
item('seil', 'Seil', 'Material', 16, 16, { Y: '#C9B27A', y: '#96804F' }, function (f) {
  f(4, 3, 8, 2, 'Y'); f(2, 5, 2, 7, 'Y'); f(12, 5, 2, 7, 'Y'); f(4, 12, 8, 2, 'Y');
  f(6, 6, 4, 1, 'y'); f(5, 7, 1, 3, 'y'); f(10, 7, 1, 3, 'y'); f(6, 10, 4, 1, 'y');
  f(5, 3, 1, 1, 'y'); f(8, 3, 1, 1, 'y'); f(11, 4, 1, 1, 'y'); f(2, 7, 1, 1, 'y'); f(13, 9, 1, 1, 'y'); f(6, 13, 1, 1, 'y'); f(9, 13, 1, 1, 'y');
  f(12, 12, 2, 3, 'Y');
}, 'Pull-Sätze');
item('holz', 'Holz', 'Material', 16, 16, { W: '#A0703F', w: '#6B4423', R: '#D9B07A', r: '#B08550' }, function (f) {
  f(2, 9, 12, 4, 'W'); f(2, 12, 12, 1, 'w'); f(1, 9, 3, 4, 'R'); f(2, 10, 1, 2, 'r');
  f(4, 4, 10, 4, 'W'); f(4, 7, 10, 1, 'w'); f(3, 4, 3, 4, 'R'); f(4, 5, 1, 2, 'r');
}, 'Bein-Sätze');
item('stein', 'Stein', 'Material', 16, 16, { S: '#A8A9AD', s: '#7A7B80', L: '#CDCED0' }, function (f) {
  f(3, 5, 10, 8, 'S'); f(2, 7, 1, 5, 'S'); f(13, 6, 1, 6, 'S'); f(4, 4, 7, 1, 'S');
  f(10, 5, 4, 8, 's'); f(3, 12, 10, 1, 's'); f(4, 5, 4, 2, 'L'); f(7, 9, 2, 1, 's');
}, 'Bein-Sätze');
item('kristall', 'Kristall', 'Material', 16, 16, { I: '#8ED8EE', i: '#3E8FB0', W: '#FFFFFF' }, function (f) {
  f(7, 1, 2, 13, 'I'); f(8, 1, 1, 13, 'i'); f(6, 3, 4, 11, 'I'); f(9, 3, 1, 11, 'i');
  f(3, 7, 3, 7, 'I'); f(4, 6, 1, 1, 'I'); f(5, 7, 1, 7, 'i');
  f(11, 5, 2, 9, 'I'); f(12, 5, 1, 9, 'i'); f(13, 8, 1, 6, 'i');
  f(7, 3, 1, 3, 'W'); f(3, 14, 11, 1, 'i');
}, 'Rumpf-Sätze, Halteübungen');
item('kraeuter', 'Kräuter', 'Material', 16, 16, { G: '#5E9A3A', g: '#3F6B28', L: '#8CC35E', B: '#C9B27A' }, function (f) {
  f(7, 9, 2, 6, 'g');
  f(3, 3, 3, 5, 'G'); f(4, 2, 1, 1, 'G'); f(5, 6, 2, 3, 'G'); f(3, 4, 1, 2, 'L');
  f(10, 2, 3, 5, 'G'); f(11, 1, 1, 1, 'G'); f(9, 6, 2, 3, 'G'); f(12, 3, 1, 3, 'g');
  f(6, 4, 4, 5, 'G'); f(7, 2, 2, 2, 'G'); f(7, 4, 1, 3, 'L');
  f(6, 10, 4, 2, 'B');
}, 'Laufen');
item('wolfsfell', 'Wolfsfell', 'Handelsware', 16, 16, { G: '#9A9A96', g: '#6B6C6A', W: '#D9D6CC' }, function (f) {
  f(3, 3, 10, 10, 'G'); f(1, 2, 2, 3, 'G'); f(13, 2, 2, 3, 'G'); f(1, 11, 2, 3, 'G'); f(13, 11, 2, 3, 'G');
  f(6, 1, 4, 2, 'G'); f(7, 13, 2, 2, 'g'); f(5, 5, 6, 6, 'W'); f(10, 3, 3, 10, 'g');
});
item('orkzahn', 'Orkzahn', 'Handelsware', 16, 16, { T: '#F1EDE4', t: '#C9BFA8', R: '#8E2F2A' }, function (f) {
  // gebogener Hauer, Wurzel unten links
  f(3, 9, 5, 4, 'T'); f(5, 7, 4, 4, 'T'); f(8, 4, 3, 4, 'T'); f(10, 2, 2, 3, 'T'); f(11, 1, 1, 1, 'T');
  f(5, 11, 3, 2, 't'); f(7, 9, 2, 2, 't'); f(9, 6, 2, 2, 't'); f(11, 3, 1, 2, 't');
  f(2, 12, 2, 2, 'R'); f(4, 13, 3, 1, 'R');
});
item('tasche', 'Tasche', 'Ausrüstung', 16, 16, { A: '#A0703F', a: '#6B4423', L: '#4A2E18', M: '#C3CBD2' }, function (f) {
  f(5, 1, 6, 1, 'L'); f(4, 2, 1, 3, 'L'); f(11, 2, 1, 3, 'L');
  f(2, 5, 12, 9, 'A'); f(3, 14, 10, 1, 'A'); f(11, 5, 3, 9, 'a');
  f(2, 5, 12, 4, 'a'); f(3, 5, 10, 3, 'A'); f(7, 8, 2, 2, 'M');
}, '+ Plätze im Rucksack');

function truhe(f) { // 24 × 24
  f(4, 4, 16, 1, 'H'); f(3, 5, 18, 5, 'H'); f(3, 9, 18, 1, 'h');
  f(3, 11, 18, 9, 'H'); f(3, 19, 18, 1, 'h'); f(17, 11, 4, 8, 'h'); f(17, 5, 4, 4, 'h');
  f(3, 14, 14, 1, 'h');
  f(6, 4, 2, 16, 'B'); f(16, 4, 2, 16, 'B'); f(3, 10, 18, 1, 'B'); f(6, 4, 1, 16, 'b'); f(16, 4, 1, 16, 'b');
  f(10, 9, 4, 4, 'B'); f(11, 10, 2, 2, 'b'); f(11, 11, 1, 1, 'K');
  f(2, 20, 2, 1, 'h'); f(20, 20, 2, 1, 'h');
}
item('truhe_holz', 'Holztruhe', 'Truhe', 24, 24, { H: '#A0703F', h: '#6B4423', B: '#8B959F', b: '#C9D1D8', K: '#15181C' }, truhe, 'normales Monster');
item('truhe_silber', 'Silbertruhe', 'Truhe', 24, 24, { H: '#7A5532', h: '#523720', B: '#DDE3E8', b: '#FFFFFF', K: '#15181C' }, truhe, 'ohne Schaden besiegt, Schatzfeld');
item('truhe_gold', 'Goldtruhe', 'Truhe', 24, 24, { H: '#8E2F2A', h: '#5E1F1B', B: '#E8B04B', b: '#FFE08A', K: '#15181C' }, truhe, 'Elite-Monster');
item('truhe_legendaer', 'Legendäre Truhe', 'Truhe', 24, 24, { H: '#3B3447', h: '#262030', B: '#E8B04B', b: '#FFE08A', K: '#15181C', I: '#8ED8EE' }, function (f) {
  truhe(f); f(11, 6, 2, 2, 'I'); f(4, 15, 1, 1, 'I'); f(19, 15, 1, 1, 'I');
}, 'Endboss');

// ---------- Handelswaren der neuen Regionen (Entwurf 11.12.) ----------
item('moorglibber', 'Moorglibber', 'Handelsware', 16, 16, { G: '#6F8F3E', g: '#4E6A2A', H: '#B5CF78', K: '#C9DDF0', k: '#8AA0B8' }, function (f) {
  f(5, 2, 6, 2, 'K'); f(6, 1, 4, 1, 'k'); f(4, 4, 8, 10, 'K'); f(4, 13, 8, 1, 'k');
  f(5, 7, 6, 6, 'G'); f(9, 7, 2, 6, 'g'); f(6, 8, 1, 1, 'H'); f(7, 10, 1, 1, 'H');
}, 'Sümpfe, Moorschleim');
item('skorpionstachel', 'Skorpionstachel', 'Handelsware', 16, 16, { S: '#B8863A', s: '#8A5E22', T: '#3A2A18' }, function (f) {
  f(3, 11, 4, 3, 'S'); f(5, 8, 4, 4, 'S'); f(8, 5, 3, 4, 'S'); f(7, 11, 1, 2, 's'); f(10, 7, 1, 2, 's');
  f(10, 3, 3, 3, 'T'); f(12, 2, 2, 2, 'T'); f(13, 1, 1, 1, 'T');
}, 'Wüste, Riesenskorpion');
item('eiskristall', 'Eiskristall', 'Handelsware', 16, 16, { W: '#E8F4FA', w: '#A9D2E6', d: '#6FA8C8' }, function (f) {
  f(7, 1, 2, 14, 'w'); f(1, 7, 14, 2, 'w'); f(7, 1, 1, 14, 'W'); f(1, 7, 14, 1, 'W');
  for (var i = 0; i < 4; i++) { f(3 + i, 3 + i, 1, 1, 'd'); f(12 - i, 3 + i, 1, 1, 'd'); f(3 + i, 12 - i, 1, 1, 'd'); f(12 - i, 12 - i, 1, 1, 'd'); }
}, 'Eislande, Frostgeist');
item('knochenstaub', 'Knochenstaub', 'Handelsware', 16, 16, { L: '#8A6440', l: '#5E4228', X: '#E9E2CF', x: '#B9B09A', K: '#C9A86A' }, function (f) {
  f(4, 6, 8, 8, 'L'); f(3, 7, 10, 6, 'L'); f(10, 6, 2, 8, 'l'); f(5, 4, 6, 2, 'K'); f(7, 3, 2, 1, 'K');
  f(5, 2, 2, 1, 'X'); f(9, 1, 2, 2, 'X'); f(7, 0, 1, 1, 'x'); f(11, 3, 1, 1, 'x');
}, 'Unterwelt, Skelettkrieger');
// ---------- Feldkarte: Symbole der Felder (16 × 16, Entwurf 11.12.) ----------
item('feld_monster', 'Monster', 'Feld', 16, 16, { X: '#E8EDF0', x: '#9AA4AC', G: '#6B4423', B: '#C99A3E' }, function (f) {
  for (var i = 0; i < 9; i++) { f(2 + i, 2 + i, 2, 1, 'X'); f(12 - i, 2 + i, 2, 1, 'x'); }
  f(9, 10, 4, 1, 'B'); f(3, 10, 4, 1, 'B'); f(11, 11, 2, 3, 'G'); f(3, 11, 2, 3, 'G');
});
item('feld_elite', 'Elite', 'Feld', 16, 16, { X: '#E9E2CF', x: '#B9B09A', K: '#2A2420', E: '#FF5A4A' }, function (f) {
  f(1, 1, 2, 4, 'x'); f(13, 1, 2, 4, 'x'); f(2, 4, 2, 2, 'x'); f(12, 4, 2, 2, 'x');
  f(4, 3, 8, 8, 'X'); f(5, 11, 6, 3, 'X'); f(5, 6, 2, 2, 'K'); f(9, 6, 2, 2, 'K'); f(6, 7, 1, 1, 'E'); f(9, 7, 1, 1, 'E'); f(7, 9, 2, 1, 'K'); f(6, 13, 1, 1, 'K'); f(9, 13, 1, 1, 'K');
});
item('feld_schatz', 'Schatz', 'Feld', 16, 16, { W: '#8A5A32', w: '#5E3C20', B: '#C99A3E', b: '#8A5A12', G: '#F2D06B' }, function (f) {
  f(2, 4, 12, 4, 'W'); f(2, 8, 12, 6, 'W'); f(2, 7, 12, 1, 'B'); f(2, 13, 12, 1, 'w'); f(7, 7, 2, 3, 'b'); f(7, 8, 2, 1, 'G'); f(4, 2, 8, 2, 'G');
});
item('feld_dorf', 'Dorf', 'Feld', 16, 16, { R: '#8E2F2A', r: '#5E1F1B', W: '#E9DDB4', w: '#B9AA80', T: '#6B4423' }, function (f) {
  for (var i = 0; i < 6; i++) f(7 - i, 2 + i, 2 + 2 * i, 1, 'R'); f(1, 7, 14, 1, 'r');
  f(2, 8, 12, 6, 'W'); f(11, 8, 3, 6, 'w'); f(7, 10, 2, 4, 'T'); f(3, 9, 2, 2, 'T');
});
item('feld_magier', 'Magierhütte', 'Feld', 16, 16, { V: '#4A3B6B', v: '#30264A', W: '#8A6440', w: '#5E4228', S: '#F2D06B' }, function (f) {
  for (var i = 0; i < 7; i++) f(7 - i, 1 + i, 2 + 2 * i, 1, 'V'); f(1, 8, 14, 1, 'v'); f(10, 1, 1, 1, 'S'); f(7, 4, 2, 1, 'S');
  f(3, 9, 10, 5, 'W'); f(10, 9, 3, 5, 'w'); f(7, 11, 2, 3, 'v');
});
item('feld_burg', 'Burg', 'Feld', 16, 16, { S: '#B5B7B9', s: '#7E8186', R: '#8E2F2A', K: '#3A3A3A', W: '#6B4423' }, function (f) {
  f(7, 0, 1, 4, 'W'); f(8, 0, 4, 2, 'R');
  f(2, 4, 12, 10, 'S'); f(10, 4, 4, 10, 's'); f(2, 3, 2, 1, 'S'); f(6, 3, 2, 1, 'S'); f(10, 3, 2, 1, 's'); f(13, 3, 1, 1, 's');
  f(6, 9, 4, 5, 'K'); f(4, 6, 1, 2, 'K'); f(11, 6, 1, 2, 'K');
});
item('feld_lager', 'Lagerfeuer', 'Feld', 16, 16, { F: '#E8B04B', f: '#E07A55', G: '#FFF2B0', W: '#6B4423', w: '#4A2E18' }, function (f) {
  f(5, 3, 6, 8, 'f'); f(6, 2, 3, 1, 'f'); f(6, 5, 4, 6, 'F'); f(7, 7, 2, 4, 'G');
  for (var i = 0; i < 10; i++) { f(2 + i, 10 + (i >> 2), 2, 1, 'W'); f(12 - i, 10 + (i >> 2), 2, 1, 'w'); }
});
item('feld_ereignis', 'Ereignis', 'Feld', 16, 16, { P: '#E9DDB4', p: '#B9AA80', K: '#5E3C20' }, function (f) {
  f(3, 2, 10, 12, 'P'); f(2, 2, 12, 1, 'p'); f(2, 13, 12, 1, 'p');
  f(6, 4, 4, 1, 'K'); f(9, 5, 1, 2, 'K'); f(7, 7, 2, 1, 'K'); f(7, 8, 1, 2, 'K'); f(7, 11, 1, 1, 'K');
});
item('feld_endboss', 'Endboss', 'Feld', 16, 16, { X: '#E9E2CF', x: '#B9B09A', K: '#2A2420', E: '#FF5A4A', Z: '#E0B64A', Y: '#C8402E' }, function (f) {
  f(4, 4, 8, 7, 'X'); f(5, 11, 6, 3, 'X'); f(5, 6, 2, 2, 'K'); f(9, 6, 2, 2, 'K'); f(6, 7, 1, 1, 'E'); f(9, 7, 1, 1, 'E'); f(7, 9, 2, 1, 'K');
  f(4, 2, 8, 2, 'Z'); f(4, 0, 1, 2, 'Z'); f(7, 0, 2, 2, 'Z'); f(11, 0, 1, 2, 'Z'); f(7, 2, 2, 1, 'Y');
});
if (typeof module !== 'undefined') module.exports = { MONSTER: MONSTER, ITEMS: ITEMS };
