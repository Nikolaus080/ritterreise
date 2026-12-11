// Ritterreise – Klassen-Sets (Titel-Set 1) als Teile auf der Grundfigur, wie die Stände.
// Probe 10.12.: zuerst nur der Bogenschütze, zwei Varianten. Braucht teil() und kette() aus teile.js.

// Langbogen: Stab mit zwei Bögen nach rechts, Griff in der rechten Hand (y 20–22), Sehne links davon
function bogen(f, tief) {
  for (var y = 2; y <= 38; y++) {
    var x = 24 + Math.round(tief * Math.abs(Math.sin(Math.PI * (y - 2) / 18)));
    f(x, y, 2, 1, 'W'); f(x + 1, y, 1, 1, 'w');
  }
  f(23, 3, 1, 35, 'S');
  f(24, 2, 1, 1, 'w'); f(24, 38, 1, 1, 'w');
}
// Köcher hinter der linken Schulter, Federn ragen über die Schulter
function koecher(f, d) {
  d = d || 0;
  f(6 + d, 8, 4, 12, 'K'); f(6 + d, 8, 1, 12, 'k'); f(6 + d, 8, 4, 1, 'k');
  f(6 + d, 5, 1, 3, 'V'); f(8 + d, 4, 1, 4, 'v'); f(9 + d, 6, 1, 2, 'V');
  f(7 + d, 6, 1, 2, 'A'); f(8 + d, 8, 1, 1, 'A');
}

// ---------- Variante A: Waldläufer (Grün und Leder) ----------
teil('bs_a_kapuze', 'kopf', 'Waldläufer-Kapuze', 'Bogenschütze A', { G: '#3F6B3A', g: '#2A4A28' }, function (f) {
  f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g');
  f(12, 5, 8, 1, 'g'); f(11, 6, 1, 7, 'g'); f(20, 4, 1, 2, 'g');
  f(7, 3, 3, 2, 'G'); f(6, 5, 2, 3, 'G'); f(6, 5, 1, 3, 'g');   // Zipfel nach hinten
  f(10, 13, 11, 2, 'G'); f(10, 14, 11, 1, 'g');
});
teil('bs_a_wams', 'oberkoerper', 'Lederwams', 'Bogenschütze A', { L: '#8A5A32', l: '#5E3C20', T: '#4E6E3A', t: '#35502A', B: '#3D2A18', M: '#C3CBD2' }, function (f) {
  f(7, 14, 3, 8, 'T'); f(7, 14, 1, 8, 't'); f(20, 14, 3, 3, 'T'); f(22, 14, 1, 3, 't'); f(21, 17, 2, 2, 'T');
  f(10, 14, 11, 12, 'L'); f(18, 14, 3, 12, 'l'); f(14, 14, 3, 1, 'f');
  f(15, 15, 1, 6, 'l'); f(14, 16, 1, 1, 'B'); f(16, 16, 1, 1, 'B'); f(14, 18, 1, 1, 'B'); f(16, 18, 1, 1, 'B');
  for (var i = 0; i < 8; i++) f(19 - i, 14 + i, 1, 1, 'B');            // Köchergurt quer über die Brust
  f(10, 22, 11, 1, 'B'); f(14, 22, 2, 1, 'M');
});
teil('bs_a_hose', 'hose', 'Grüne Beinlinge', 'Bogenschütze A', { A: '#4E5A35', a: '#363F25' }, function (f) {
  f(10, 24, 11, 4, 'A');
  f(10, 28, 5, 7, 'A'); f(16, 28, 5, 7, 'A'); f(14, 24, 1, 11, 'a'); f(20, 24, 1, 11, 'a');
});
teil('bs_a_stiefel', 'schuhe', 'Weiche Lederstiefel', 'Bogenschütze A', { S: '#7A5532', s: '#55391F' }, function (f) {
  f(10, 30, 5, 5, 'S'); f(16, 30, 5, 5, 'S'); f(10, 30, 5, 1, 's'); f(16, 30, 5, 1, 's');
  f(9, 35, 6, 3, 'S'); f(16, 35, 6, 3, 'S'); f(9, 37, 6, 1, 's'); f(16, 37, 6, 1, 's');
  f(14, 31, 1, 4, 's'); f(20, 31, 1, 4, 's');
});
teil('bs_a_bogen', 'waffe', 'Eibenlangbogen', 'Bogenschütze A', { W: '#A0703F', w: '#6B4423', S: '#E9E2CF' }, function (f) { bogen(f, 3); });
teil('bs_a_pfeil', 'nebenhand', 'Pfeil', 'Bogenschütze A', { X: '#C3CBD2', x: '#6E7984', W: '#C9A86A', V: '#E9E2CF', v: '#3F6B3A' }, function (f) {
  f(8, 14, 1, 20, 'W');
  f(7, 12, 1, 3, 'V'); f(9, 12, 1, 3, 'v'); f(8, 12, 1, 2, 'v');
  f(7, 34, 3, 1, 'X'); f(8, 35, 1, 1, 'x');
});
teil('bs_a_feder', 'amulett', 'Federanhänger', 'Bogenschütze A', { C: '#3D2A18', V: '#E9E2CF', v: '#8A8A80' }, function (f) {
  f(13, 14, 1, 1, 'C'); f(17, 14, 1, 1, 'C'); f(14, 15, 1, 1, 'C'); f(16, 15, 1, 1, 'C');
  f(15, 16, 1, 3, 'V'); f(15, 17, 1, 1, 'v');
});
teil('bs_a_umhang', 'umhang', 'Waldmantel mit Köcher', 'Bogenschütze A', { M: '#2F4A2C', m: '#1F331E', K: '#6B4423', k: '#4A2E18', V: '#E9E2CF', v: '#3F6B3A', A: '#C9A86A' }, function (f) {
  f(8, 13, 15, 22, 'M'); f(6, 18, 2, 17, 'M'); f(23, 18, 2, 17, 'm'); f(20, 13, 3, 22, 'm');
  f(6, 34, 3, 1, 'm'); f(22, 34, 3, 1, 'm');
  koecher(f, -3);  // weiter außen, sonst verdeckt ihn der Kapuzenzipfel
});

// ---------- Variante B: Schütze mit Federhut (Ocker und Braun) ----------
teil('bs_b_hut', 'kopf', 'Federhut', 'Bogenschütze B', { H: '#6E4A2A', h: '#4A2E18', B: '#C99A3E', V: '#8E2F2A', v: '#5E1F1B' }, function (f) {
  f(11, 1, 9, 4, 'H'); f(17, 1, 3, 4, 'h'); f(11, 4, 9, 1, 'B');
  f(8, 5, 15, 1, 'H'); f(19, 5, 4, 1, 'h');
  f(6, 0, 2, 1, 'V'); f(7, 1, 2, 1, 'V'); f(8, 2, 2, 1, 'V'); f(9, 3, 2, 1, 'v'); f(5, 0, 1, 1, 'v');  // Feder nach hinten
});
teil('bs_b_wams', 'oberkoerper', 'Gesteppter Schützenrock', 'Bogenschütze B', { O: '#B8893A', o: '#8A6428', B: '#4A2E18', M: '#C3CBD2' }, function (f) {
  f(7, 14, 3, 8, 'O'); f(7, 14, 1, 8, 'o'); f(20, 14, 3, 3, 'O'); f(22, 14, 1, 3, 'o'); f(21, 17, 2, 2, 'O');
  f(10, 14, 11, 13, 'O'); f(18, 14, 3, 13, 'o'); f(14, 14, 3, 1, 'f');
  f(12, 15, 1, 7, 'o'); f(15, 15, 1, 7, 'o'); f(10, 26, 11, 1, 'o');
  for (var i = 0; i < 8; i++) f(19 - i, 14 + i, 1, 1, 'B');
  f(10, 22, 11, 1, 'B'); f(15, 22, 2, 1, 'M');
});
teil('bs_b_hose', 'hose', 'Lederhose', 'Bogenschütze B', { A: '#5E4A3A', a: '#3F3228', p: '#7A6450' }, function (f) {
  f(10, 24, 11, 4, 'A');
  f(10, 28, 5, 7, 'A'); f(16, 28, 5, 7, 'A'); f(14, 24, 1, 11, 'a'); f(20, 24, 1, 11, 'a');
  f(11, 30, 2, 2, 'p'); f(17, 30, 2, 2, 'p');
});
teil('bs_b_stiefel', 'schuhe', 'Stulpenstiefel', 'Bogenschütze B', { S: '#4A3020', s: '#2E1D12', T: '#7A5532' }, function (f) {
  f(9, 29, 7, 2, 'T'); f(15, 29, 7, 2, 'T'); f(9, 30, 7, 1, 's'); f(15, 30, 7, 1, 's');
  f(10, 31, 5, 4, 'S'); f(16, 31, 5, 4, 'S');
  f(9, 35, 6, 3, 'S'); f(16, 35, 6, 3, 'S'); f(9, 37, 6, 1, 's'); f(16, 37, 6, 1, 's');
});
teil('bs_b_bogen', 'waffe', 'Reiterbogen', 'Bogenschütze B', { W: '#6B4423', w: '#3D2A18', S: '#E9E2CF', B: '#C99A3E' }, function (f) {
  bogen(f, 2);
  f(26, 2, 1, 2, 'B'); f(26, 37, 1, 2, 'B'); f(24, 19, 2, 1, 'B'); f(24, 23, 2, 1, 'B');  // zurückgebogene Enden, Griffwicklung
});
teil('bs_b_armschiene', 'nebenhand', 'Armschiene', 'Bogenschütze B', { L: '#4A2E18', l: '#2E1D12', B: '#C99A3E' }, function (f) {
  f(7, 17, 3, 5, 'L'); f(7, 17, 1, 5, 'l'); f(8, 18, 1, 1, 'B'); f(8, 20, 1, 1, 'B');
});
teil('bs_b_pfeilspitze', 'amulett', 'Pfeilspitzen-Anhänger', 'Bogenschütze B', { C: '#3D2A18', X: '#E8EDF0', x: '#8B959F' }, function (f) {
  f(13, 14, 1, 1, 'C'); f(17, 14, 1, 1, 'C'); f(14, 15, 1, 1, 'C'); f(16, 15, 1, 1, 'C');
  f(15, 16, 1, 1, 'X'); f(14, 17, 3, 1, 'X'); f(15, 18, 1, 1, 'x');
});
teil('bs_b_umhang', 'umhang', 'Kurzer Schultermantel mit Köcher', 'Bogenschütze B', { M: '#6B6E70', m: '#4A4C4E', K: '#4A2E18', k: '#2E1D12', V: '#8E2F2A', v: '#E9E2CF', A: '#C9A86A' }, function (f) {
  f(8, 13, 15, 12, 'M'); f(6, 16, 2, 9, 'M'); f(23, 16, 2, 9, 'm'); f(20, 13, 3, 12, 'm');
  koecher(f);
});

// ---------- Bausteine für die schlichten Titel-Sets (Stil A Waldläufer, gewählt 10.12.) ----------
function kArme(f, c, s) { f(7, 14, 3, 8, c); f(7, 14, 1, 8, s); f(20, 14, 3, 3, c); f(22, 14, 1, 3, s); f(21, 17, 2, 2, c); }
function kRumpf(f, c, s, bis) { f(10, 14, 11, bis - 14, c); f(18, 14, 3, bis - 14, s); f(14, 14, 3, 1, 'f'); }
function kBeine(f, c, s) { f(10, 24, 11, 4, c); f(10, 28, 5, 7, c); f(16, 28, 5, 7, c); f(14, 24, 1, 11, s); f(20, 24, 1, 11, s); }
function kSchuhe(f, c, s, hoch) {
  if (hoch) { f(10, 35 - hoch, 5, hoch, c); f(16, 35 - hoch, 5, hoch, c); f(14, 35 - hoch, 1, hoch, s); f(20, 35 - hoch, 1, hoch, s); }
  f(9, 35, 6, 3, c); f(16, 35, 6, 3, c); f(9, 37, 6, 1, s); f(16, 37, 6, 1, s);
}
function kMantel(f, c, s, bis) { f(8, 13, 15, bis - 13, c); f(6, 18, 2, bis - 18, c); f(23, 18, 2, bis - 18, s); f(20, 13, 3, bis - 13, s); }
function kKette(f) { f(13, 14, 1, 1, 'C'); f(17, 14, 1, 1, 'C'); f(14, 15, 1, 1, 'C'); f(16, 15, 1, 1, 'C'); }

// ---------- Ritter (Brust) · Titel 1 „Ritter“ ----------
teil('ri_helm', 'kopf', 'Topfhelm', 'Ritter', { S: '#C9D1D8', s: '#8B959F', d: '#2A2E33', B: '#C99A3E' }, function (f) {
  // geschlossen, flaches Dach, Sehschlitz und Atemlöcher; deutlich anders als die Kettenhaube des Paladins
  f(11, 0, 9, 1, 'S'); f(10, 1, 11, 12, 'S'); f(17, 1, 4, 12, 's'); f(9, 12, 13, 2, 's');
  f(11, 6, 10, 1, 'd'); f(15, 1, 1, 5, 'B'); f(15, 7, 1, 5, 'B');
  f(18, 9, 1, 1, 'd'); f(18, 11, 1, 1, 'd'); f(20, 9, 1, 1, 'd'); f(20, 11, 1, 1, 'd');
});
teil('ri_brust', 'oberkoerper', 'Brustplatte über Kette', 'Ritter', { C: '#9AA4AC', c: '#5F686F', S: '#C9D1D8', s: '#8B959F', L: '#55391F', B: '#C99A3E' }, function (f) {
  kette(f, 7, 14, 3, 8); kette(f, 20, 14, 3, 3); kette(f, 21, 17, 2, 2);
  kette(f, 10, 14, 11, 10);
  f(11, 15, 9, 7, 'S'); f(17, 15, 3, 7, 's'); f(12, 16, 2, 2, 'C'); f(15, 15, 1, 7, 's');
  f(10, 22, 11, 1, 'L'); f(14, 22, 2, 1, 'B');
});
teil('ri_beine', 'hose', 'Kettenbeinlinge', 'Ritter', { C: '#9AA4AC', c: '#5F686F', S: '#C9D1D8' }, function (f) {
  kette(f, 10, 24, 11, 4); kette(f, 10, 28, 5, 7); kette(f, 16, 28, 5, 7);
  f(10, 30, 5, 2, 'S'); f(16, 30, 5, 2, 'S');
});
teil('ri_schuhe', 'schuhe', 'Eisenschuhe', 'Ritter', { S: '#C9D1D8', s: '#8B959F', d: '#5B656E' }, function (f) {
  kSchuhe(f, 'S', 's', 0); f(10, 36, 4, 1, 'd'); f(17, 36, 4, 1, 'd');
});
teil('ri_schwert', 'waffe', 'Langschwert', 'Ritter', { X: '#F2F5F7', x: '#B3BDC6', N: '#8B959F', B: '#C99A3E', G: '#4A2E18' }, function (f) {
  f(23, 1, 2, 18, 'X'); f(24, 1, 1, 18, 'x'); f(23, 0, 1, 1, 'X');
  f(19, 19, 10, 1, 'B'); f(23, 20, 2, 3, 'G'); f(23, 23, 2, 1, 'B');
});
teil('ri_schild', 'nebenhand', 'Dreieckschild', 'Ritter', { S: '#C9D1D8', s: '#8B959F', W: '#E9E2CF', w: '#B9B09A', B: '#C99A3E' }, function (f) {
  f(2, 15, 9, 8, 'W'); f(3, 23, 7, 2, 'W'); f(4, 25, 5, 2, 'W'); f(5, 27, 3, 1, 'W'); f(6, 28, 1, 1, 'W');
  f(8, 16, 2, 9, 'w');
  f(2, 15, 9, 1, 'S'); f(2, 15, 1, 8, 's'); f(10, 15, 1, 8, 's');
  f(6, 17, 1, 8, 'B'); f(4, 19, 5, 1, 'B');
});
teil('ri_kreuz', 'amulett', 'Silberkreuz', 'Ritter', { C: '#3D2A18', X: '#E8EDF0', x: '#8B959F' }, function (f) {
  kKette(f); f(15, 16, 1, 3, 'X'); f(14, 17, 3, 1, 'X'); f(15, 18, 1, 1, 'x');
});
teil('ri_mantel', 'umhang', 'Reitermantel', 'Ritter', { M: '#4A5568', m: '#323A48' }, function (f) { kMantel(f, 'M', 'm', 35); });

// ---------- Paladin (Beine, Schild) · Titel 1 „Paladin“ ----------
teil('pa_haube', 'kopf', 'Kettenhaube mit Stirnreif', 'Paladin', { C: '#9AA4AC', c: '#5F686F', B: '#C99A3E', b: '#8A5A12' }, function (f) {
  kette(f, 10, 2, 11, 4); kette(f, 10, 6, 2, 8); kette(f, 19, 6, 2, 7); kette(f, 12, 12, 8, 2); f(12, 1, 7, 1, 'C');
  f(10, 5, 11, 1, 'B'); f(15, 4, 1, 1, 'B'); f(18, 5, 3, 1, 'b');
});
teil('pa_rock', 'oberkoerper', 'Weißer Wappenrock', 'Paladin', { C: '#9AA4AC', c: '#5F686F', W: '#EDE6D4', w: '#BFB59C', B: '#C99A3E', L: '#55391F' }, function (f) {
  kette(f, 7, 14, 3, 8); kette(f, 20, 14, 3, 3); kette(f, 21, 17, 2, 2);
  f(10, 14, 11, 14, 'W'); f(18, 14, 3, 14, 'w'); f(14, 14, 3, 1, 'C');
  f(14, 16, 3, 3, 'B'); f(15, 15, 1, 5, 'B'); f(13, 17, 5, 1, 'B');   // Sonne
  f(10, 22, 11, 1, 'L'); f(15, 23, 1, 5, 'w');
});
teil('pa_beinschienen', 'hose', 'Beinschienen', 'Paladin', { A: '#6F5B43', a: '#4E3F2E', S: '#C9D1D8', s: '#8B959F' }, function (f) {
  kBeine(f, 'A', 'a'); f(10, 28, 5, 7, 'S'); f(16, 28, 5, 7, 'S'); f(13, 28, 2, 7, 's'); f(19, 28, 2, 7, 's');
  f(11, 29, 2, 2, 's'); f(17, 29, 2, 2, 's');
});
teil('pa_schuhe', 'schuhe', 'Eisenschuhe', 'Paladin', { S: '#C9D1D8', s: '#8B959F' }, function (f) { kSchuhe(f, 'S', 's', 0); });
teil('pa_kolben', 'waffe', 'Streitkolben', 'Paladin', { W: '#6B4423', w: '#4A2E18', S: '#C9D1D8', s: '#8B959F', B: '#C99A3E' }, function (f) {
  f(23, 10, 2, 16, 'W'); f(24, 10, 1, 16, 'w');
  f(21, 4, 6, 6, 'S'); f(25, 4, 2, 6, 's'); f(23, 3, 2, 1, 'S'); f(20, 6, 1, 2, 'S'); f(27, 6, 1, 2, 's'); f(23, 10, 2, 1, 'B');
});
teil('pa_turmschild', 'nebenhand', 'Turmschild', 'Paladin', { W: '#EDE6D4', w: '#BFB59C', S: '#C9D1D8', s: '#8B959F', B: '#C99A3E' }, function (f) {
  f(1, 13, 10, 17, 'W'); f(2, 30, 8, 1, 'W'); f(8, 13, 3, 17, 'w');
  f(1, 13, 10, 1, 'S'); f(1, 13, 1, 17, 's'); f(10, 13, 1, 17, 's'); f(1, 29, 10, 1, 's');
  f(4, 18, 3, 3, 'B'); f(5, 16, 1, 7, 'B'); f(3, 19, 5, 1, 'B');
});
teil('pa_sonne', 'amulett', 'Sonnenamulett', 'Paladin', { C: '#3D2A18', B: '#E0B64A', b: '#8A5A12' }, function (f) {
  kKette(f); f(14, 16, 3, 3, 'B'); f(15, 17, 1, 1, 'b');
});
teil('pa_mantel', 'umhang', 'Weißer Mantel', 'Paladin', { M: '#DCD3BC', m: '#A89E84' }, function (f) { kMantel(f, 'M', 'm', 36); });

// ---------- Assassine (Rücken) · Titel 1 „Schattenläufer“ ----------
teil('as_kapuze', 'kopf', 'Kapuze mit Gesichtstuch', 'Assassine', { G: '#3A3A44', g: '#24242C', T: '#4A4A56' }, function (f) {
  f(12, 1, 7, 1, 'G'); f(10, 2, 11, 4, 'G'); f(9, 4, 3, 10, 'G'); f(9, 6, 1, 7, 'g');
  f(12, 5, 8, 1, 'g'); f(11, 6, 1, 7, 'g'); f(19, 2, 2, 4, 'g');
  f(12, 9, 9, 4, 'T'); f(18, 9, 3, 4, 'g'); f(10, 13, 11, 1, 'G');
});
teil('as_wams', 'oberkoerper', 'Schattenwams', 'Assassine', { D: '#3A3A44', d: '#24242C', L: '#55391F', X: '#C3CBD2' }, function (f) {
  kArme(f, 'D', 'd'); kRumpf(f, 'D', 'd', 24);
  for (var i = 0; i < 9; i++) f(11 + i, 15 + i, 1, 1, 'L');
  f(10, 22, 11, 1, 'L'); f(12, 21, 1, 1, 'X'); f(17, 21, 1, 1, 'X');
});
teil('as_hose', 'hose', 'Enge dunkle Hose', 'Assassine', { A: '#2E2E36', a: '#1C1C22' }, function (f) { kBeine(f, 'A', 'a'); f(10, 31, 5, 1, 'a'); f(16, 31, 5, 1, 'a'); });
teil('as_schuhe', 'schuhe', 'Schleichschuhe', 'Assassine', { S: '#3D2A18', s: '#24180E' }, function (f) { kSchuhe(f, 'S', 's', 2); });
teil('as_dolch', 'waffe', 'Dolch', 'Assassine', { X: '#F2F5F7', x: '#B3BDC6', N: '#5B656E', G: '#24180E' }, function (f) {
  f(23, 11, 2, 8, 'X'); f(24, 11, 1, 8, 'x'); f(23, 10, 1, 1, 'X'); f(21, 19, 6, 1, 'N'); f(23, 20, 2, 3, 'G');
});
teil('as_dolch2', 'nebenhand', 'Zweiter Dolch', 'Assassine', { X: '#F2F5F7', x: '#B3BDC6', N: '#5B656E' }, function (f) {
  f(7, 25, 1, 7, 'X'); f(8, 25, 1, 6, 'x'); f(6, 24, 4, 1, 'N');
});
teil('as_stein', 'amulett', 'Rauchquarz', 'Assassine', { C: '#3D2A18', K: '#6E6A80', k: '#3A3A44' }, function (f) {
  kKette(f); f(15, 16, 1, 2, 'K'); f(15, 17, 1, 1, 'k');
});
teil('as_umhang', 'umhang', 'Zerfranster Umhang', 'Assassine', { M: '#2A2A32', m: '#1A1A20' }, function (f) {
  kMantel(f, 'M', 'm', 33);
  f(7, 33, 2, 2, 'M'); f(11, 33, 2, 1, 'M'); f(17, 33, 2, 2, 'm'); f(22, 33, 2, 1, 'm');
});

// ---------- Magier (Schultern) · Titel 1 „Magier“ ----------
teil('ma_hut', 'kopf', 'Spitzhut', 'Magier', { V: '#4A3B6B', v: '#30264A', B: '#C99A3E', S: '#F2D06B' }, function (f) {
  // breite Krempe, hoher Kegel, Spitze knickt nach hinten
  f(7, 5, 17, 1, 'V'); f(8, 6, 15, 1, 'v'); f(19, 5, 5, 1, 'v');
  f(10, 3, 11, 2, 'V'); f(17, 3, 4, 2, 'v'); f(10, 4, 11, 1, 'B');
  f(11, 1, 9, 2, 'V'); f(17, 1, 3, 2, 'v'); f(12, -1, 7, 2, 'V'); f(16, -1, 3, 2, 'v');
  f(12, -3, 5, 2, 'V'); f(11, -4, 3, 1, 'V'); f(9, -5, 3, 1, 'V'); f(8, -4, 2, 1, 'v');
  f(14, 1, 1, 1, 'S');
});
teil('ma_robe', 'oberkoerper', 'Robe', 'Magier', { V: '#5A4A80', v: '#3B2F58', S: '#C9A86A', B: '#C99A3E' }, function (f) {
  kArme(f, 'V', 'v'); f(6, 20, 4, 2, 'V'); f(20, 17, 3, 2, 'V');
  f(10, 14, 11, 21, 'V'); f(18, 14, 3, 21, 'v'); f(9, 28, 13, 7, 'V'); f(19, 28, 3, 7, 'v'); f(14, 14, 3, 1, 'f');
  f(10, 22, 11, 1, 'S'); f(12, 23, 1, 4, 'S'); f(15, 15, 1, 6, 'B'); f(15, 27, 1, 8, 'v');
});
teil('ma_hose', 'hose', 'Leinenhose', 'Magier', { A: '#6F5B43', a: '#4E3F2E' }, function (f) { kBeine(f, 'A', 'a'); });
teil('ma_schuhe', 'schuhe', 'Spitze Schuhe', 'Magier', { S: '#3B2F58', s: '#241C38' }, function (f) { kSchuhe(f, 'S', 's', 0); f(8, 36, 1, 1, 'S'); f(22, 36, 1, 1, 'S'); });
teil('ma_stab', 'waffe', 'Kristallstab', 'Magier', { W: '#8A6440', w: '#5E4228', K: '#9FE0F0', k: '#4FA3C8' }, function (f) {
  f(23, 6, 2, 31, 'W'); f(24, 6, 1, 31, 'w');
  f(22, 4, 1, 3, 'W'); f(25, 4, 1, 3, 'w'); f(23, 1, 2, 4, 'K'); f(24, 2, 1, 3, 'k'); f(23, 0, 1, 1, 'K');
});
teil('ma_buch', 'nebenhand', 'Zauberbuch', 'Magier', { R: '#6B2E4A', r: '#4A1F33', P: '#E9E2CF', B: '#C99A3E' }, function (f) {
  f(3, 20, 6, 7, 'R'); f(3, 20, 1, 7, 'r'); f(8, 21, 1, 5, 'P'); f(5, 22, 2, 2, 'B');
});
teil('ma_kristall', 'amulett', 'Kristallanhänger', 'Magier', { C: '#3D2A18', K: '#9FE0F0', k: '#4FA3C8' }, function (f) {
  kKette(f); f(15, 16, 1, 3, 'K'); f(15, 18, 1, 1, 'k');
});
teil('ma_mantel', 'umhang', 'Sternenmantel', 'Magier', { M: '#2E2648', m: '#1E1830', S: '#E0B64A' }, function (f) {
  kMantel(f, 'M', 'm', 36); f(6, 21, 1, 1, 'S'); f(23, 25, 1, 1, 'S'); f(7, 30, 1, 1, 'S'); f(24, 32, 1, 1, 'S');
});

// ---------- Mönch (Rumpf, Heiler) · Titel 1 „Mönch“ – Arme bedeckt ----------
teil('mo_stirnband', 'kopf', 'Stirnband', 'Mönch', { O: '#C8692A', o: '#8E4A1E' }, function (f) {
  f(10, 5, 11, 2, 'O'); f(18, 5, 3, 2, 'o'); f(8, 6, 2, 1, 'O'); f(7, 7, 2, 2, 'O'); f(8, 9, 1, 2, 'o');
});
teil('mo_kutte', 'oberkoerper', 'Safrankutte', 'Mönch', { O: '#D08A3A', o: '#9E6226', B: '#6B4423' }, function (f) {
  kArme(f, 'O', 'o'); f(7, 21, 3, 1, 'o'); f(22, 19, 1, 1, 'O');
  f(10, 14, 11, 14, 'O'); f(18, 14, 3, 14, 'o');
  for (var i = 0; i < 6; i++) f(13 + i, 14 + i, 1, 1, 'o');   // Wickelkante
  f(10, 22, 11, 2, 'B'); f(11, 24, 2, 3, 'B');
});
teil('mo_hose', 'hose', 'Weite Hose', 'Mönch', { A: '#7A5A3A', a: '#55402A' }, function (f) {
  kBeine(f, 'A', 'a'); f(9, 29, 1, 5, 'A'); f(21, 29, 1, 5, 'a'); f(10, 33, 5, 2, 'a'); f(16, 33, 5, 2, 'a');
});
teil('mo_sandalen', 'schuhe', 'Bastsandalen', 'Mönch', { S: '#C9A86A', s: '#8A6440' }, function (f) {
  f(9, 37, 6, 1, 'S'); f(16, 37, 6, 1, 'S'); f(11, 35, 1, 2, 's'); f(18, 35, 1, 2, 's'); f(9, 36, 6, 1, 's'); f(16, 36, 6, 1, 's');
});
teil('mo_wickel', 'waffe', 'Faustwickel', 'Mönch', { W: '#E9E2CF', w: '#B9B09A' }, function (f) {
  f(22, 20, 3, 3, 'W'); f(22, 21, 3, 1, 'w'); f(22, 19, 1, 1, 'W');
});
teil('mo_kette', 'nebenhand', 'Gebetskette', 'Mönch', { K: '#6B4423', k: '#4A2E18', J: '#5E9E6E' }, function (f) {
  f(8, 25, 1, 1, 'K'); f(7, 26, 1, 1, 'k'); f(9, 26, 1, 1, 'k'); f(7, 27, 1, 1, 'K'); f(9, 27, 1, 1, 'K'); f(8, 28, 1, 1, 'k'); f(8, 29, 1, 2, 'J');
});
teil('mo_perle', 'amulett', 'Jadeperle', 'Mönch', { C: '#3D2A18', J: '#5E9E6E', j: '#3E6E4A' }, function (f) {
  kKette(f); f(15, 16, 1, 1, 'J'); f(15, 17, 1, 1, 'j');
});
teil('mo_mantel', 'umhang', 'Pilgermantel', 'Mönch', { M: '#7A5A3A', m: '#55402A' }, function (f) { kMantel(f, 'M', 'm', 34); });

var KLASSEN_SETS = [
  { id: 'ritter', name: 'Ritter · Ritter', notiz: 'Geschlossener Topfhelm, Brustplatte über Kette, Langschwert, Dreieckschild, Reitermantel',
    teile: { umhang: 'ri_mantel', waffe: 'ri_schwert', hose: 'ri_beine', schuhe: 'ri_schuhe', oberkoerper: 'ri_brust', kopf: 'ri_helm', nebenhand: 'ri_schild', amulett: 'ri_kreuz' } },
  { id: 'paladin', name: 'Paladin · Paladin', notiz: 'Kettenhaube mit Stirnreif, weißer Wappenrock mit Sonne, Beinschienen, Streitkolben, Turmschild',
    teile: { umhang: 'pa_mantel', waffe: 'pa_kolben', hose: 'pa_beinschienen', schuhe: 'pa_schuhe', oberkoerper: 'pa_rock', kopf: 'pa_haube', nebenhand: 'pa_turmschild', amulett: 'pa_sonne' } },
  { id: 'assassine', name: 'Assassine · Schattenläufer', notiz: 'Kapuze mit Gesichtstuch, Schattenwams, zwei Dolche, zerfranster Umhang',
    teile: { umhang: 'as_umhang', waffe: 'as_dolch', hose: 'as_hose', schuhe: 'as_schuhe', oberkoerper: 'as_wams', kopf: 'as_kapuze', nebenhand: 'as_dolch2', amulett: 'as_stein' } },
  { id: 'magier', name: 'Magier · Magier', notiz: 'Breitkrempiger Spitzhut, Robe, Kristallstab, Zauberbuch, Sternenmantel',
    teile: { umhang: 'ma_mantel', waffe: 'ma_stab', hose: 'ma_hose', schuhe: 'ma_schuhe', oberkoerper: 'ma_robe', kopf: 'ma_hut', nebenhand: 'ma_buch', amulett: 'ma_kristall' } },
  { id: 'moench', name: 'Mönch · Mönch', notiz: 'Stirnband, Safrankutte mit bedeckten Armen, Faustwickel, Gebetskette, Pilgermantel',
    teile: { umhang: 'mo_mantel', waffe: 'mo_wickel', hose: 'mo_hose', schuhe: 'mo_sandalen', oberkoerper: 'mo_kutte', kopf: 'mo_stirnband', nebenhand: 'mo_kette', amulett: 'mo_perle' } },
  { id: 'bogen_a', name: 'Bogenschütze · Bogenschütze (A, gewählt)', notiz: 'Grüne Kapuze, Lederwams, Eibenlangbogen, Pfeil in der Hand, Waldmantel mit Köcher',
    teile: { umhang: 'bs_a_umhang', waffe: 'bs_a_bogen', hose: 'bs_a_hose', schuhe: 'bs_a_stiefel', oberkoerper: 'bs_a_wams', kopf: 'bs_a_kapuze', nebenhand: 'bs_a_pfeil', amulett: 'bs_a_feder' } },
  { id: 'bogen_b', name: 'Bogenschütze B · Federhut (verworfen)', notiz: 'Federhut, gesteppter Schützenrock, Reiterbogen mit Goldenden, Armschiene, kurzer Mantel mit Köcher',
    teile: { umhang: 'bs_b_umhang', waffe: 'bs_b_bogen', hose: 'bs_b_hose', schuhe: 'bs_b_stiefel', oberkoerper: 'bs_b_wams', kopf: 'bs_b_hut', nebenhand: 'bs_b_armschiene', amulett: 'bs_b_pfeilspitze' } }
];
function klassenBlatt() {
  var el = document.getElementById('klassen'); if (!el) return;
  el.innerHTML = '<div class="paar" style="grid-column:1/-1"><h3>Titel-Set 1 je Klasse</h3><div class="zwei" style="flex-wrap:wrap">' + KLASSEN_SETS.map(function (k) {
    return '<figure' + (k.id === 'bogen_b' ? ' class="aus"' : '') + '>' + alsSvg(figur(k.teile), 3, false, k.name) + '<figcaption><b>' + k.name + '</b>' + k.notiz + '</figcaption></figure>';
  }).join('') + '</div></div>';
}
if (typeof module !== 'undefined') module.exports = { KLASSEN_SETS: KLASSEN_SETS };
