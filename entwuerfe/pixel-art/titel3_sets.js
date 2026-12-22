// Ritterreise – baut aus TITEL3_BAU (je Klasse eine Datei titel3_*.js) die neuen dritten Titel zusammen.
// Im neuen Skilltree hat jede Klasse 5 Titel; der neue steht zwischen dem bisherigen zweiten und dritten (Assassine: siehe TITEL5).
// Die bisherigen Nummern (titel:paladin:3 usw.) bleiben, bis der Skilltree in der App ist; das neue Bild heißt dort „2b“.
// Ein Eintrag hat denselben Aufbau wie in TITEL_BAU (titel.js), dazu name. Braucht teile.js, klassen.js, titel.js und die titel3_*.js davor.
var TITEL3_SETS = [];
KLASSEN_SETS.forEach(function (k) {
  var bau = typeof TITEL3_BAU !== 'undefined' && TITEL3_BAU[k.id];
  if (!bau) return;
  var pre = k.id + '_t2b_', stand = 'Neues Set ' + bau.name, teile = {};
  ['hose', 'schuhe', 'amulett'].forEach(function (platz) {
    ableiten(pre + platz, k.teile[platz], TEILE[k.teile[platz]].name + ' · ' + bau.name, stand, Object.assign({ Z: '#E0B64A' }, bau.farben), function (p, f) { zier(p, 2, f); if (bau.zusatz && bau.zusatz[p]) bau.zusatz[p](f); });
    teile[platz] = pre + platz;
  });
  ableiten(pre + 'oberkoerper', k.teile.oberkoerper, 'Rüstung · ' + bau.name, stand, Object.assign({ Z: '#E0B64A' }, bau.farben, bau.brustFarben || {}), function (p, f) { bau.brust(f); });
  teile.oberkoerper = pre + 'oberkoerper';
  [['kopf', bau.kopf], ['waffe', bau.waffe], ['nebenhand', bau.neben], ['umhang', bau.umhang]].forEach(function (e) {
    teil(pre + e[0], e[0], e[1].name, stand, e[1].farben, e[1].draw); teile[e[0]] = pre + e[0];
  });
  if (bau.amulett) teil(pre + 'amulett', 'amulett', bau.amulett.name, stand, bau.amulett.farben, bau.amulett.draw); // eigenes Amulett statt des umgefärbten
  TITEL3_SETS.push({ klasse: k.id, name: bau.name, teile: teile });
});

// Die fünf Titel im neuen Skilltree, je Titel Name und Bild (Schlüssel wie in js/art.js, „2b“ = neues Set).
// Assassine (Wunsch Nikolaus 22.12.): Bilder von Titel 1 und 2 sowie 3 und 4 getauscht, damit sie mit jedem Titel prächtiger werden.
// Deshalb trägt die Nachtklinge die rote Maske und der Meister der Klinge das Mondsichel-Set.
var TITEL5 = {};
TITEL3_SETS.forEach(function (n) {
  var alt = TITEL_SETS.filter(function (r) { return r.klasse === n.klasse; })[0].titel;
  var namen = [alt[0].name, alt[1].name, n.name, alt[2].name, alt[3].name], bilder = ['1', '2', '2b', '3', '4'];
  if (n.klasse === 'assassine') { namen = ['Assassine', 'Schattenläufer', 'Nachtklinge', 'Meister der Klinge', 'Schattenfürst']; bilder = ['1', '2', '3', '2b', '4']; }
  TITEL5[n.klasse] = namen.map(function (name, i) { return { name: name, bild: bilder[i], teile: bilder[i] === '2b' ? n.teile : alt[bilder[i] - 1].teile }; });
});

function titel3Blatt() {
  var el = document.getElementById('titel3'); if (!el) return;
  var KN = { ritter: 'Ritter', paladin: 'Paladin', assassine: 'Assassine', magier: 'Magier', moench: 'Mönch', bogen_a: 'Bogenschütze' };
  el.innerHTML = Object.keys(TITEL5).map(function (k) {
    return '<div class="paar"><h3>' + KN[k] + '</h3><div class="zwei" style="flex-wrap:wrap">' + TITEL5[k].map(function (x, i) {
      return '<figure>' + alsSvg(figur(x.teile), 3, false, x.name) + '<figcaption><b>Titel ' + (i + 1) + (x.bild === '2b' ? ' · neu' : '') + '</b>' + x.name + '</figcaption></figure>';
    }).join('') + '</div></div>';
  }).join('');
}
if (typeof module !== 'undefined') module.exports = { TITEL3_SETS: TITEL3_SETS, TITEL5: TITEL5 };
