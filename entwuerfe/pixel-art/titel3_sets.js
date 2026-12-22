// Ritterreise – baut aus TITEL3_BAU (je Klasse eine Datei titel3_*.js) die neuen dritten Titel zusammen.
// Im neuen Skilltree hat jede Klasse 5 Titel; der neue steht zwischen dem bisherigen zweiten und dritten.
// Die bisherigen Nummern (titel:paladin:3 usw.) bleiben, bis der Skilltree in der App ist; das neue Bild heißt dort „2b“.
// Ein Eintrag hat denselben Aufbau wie in TITEL_BAU (titel.js), dazu name. Braucht teile.js, klassen.js, titel.js und die titel3_*.js davor.
var TITEL3_SETS = [];
KLASSEN_SETS.forEach(function (k) {
  var bau = typeof TITEL3_BAU !== 'undefined' && TITEL3_BAU[k.id];
  if (!bau) return;
  var pre = k.id + '_t2b_', stand = 'Neuer Titel 3 ' + bau.name, teile = {};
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

function titel3Blatt() {
  var el = document.getElementById('titel3'); if (!el) return;
  var KN = { ritter: 'Ritter', paladin: 'Paladin', assassine: 'Assassine', magier: 'Magier', moench: 'Mönch', bogen_a: 'Bogenschütze' };
  el.innerHTML = TITEL3_SETS.map(function (n) {
    var t = TITEL_SETS.filter(function (r) { return r.klasse === n.klasse; })[0].titel;
    return '<div class="paar"><h3>' + KN[n.klasse] + '</h3><div class="zwei">' + [t[n.klasse === 'assassine' ? 0 : 1], n, t[2]].map(function (x, i) {
      return '<figure>' + alsSvg(figur(x.teile), 3, false, x.name) + '<figcaption><b>Titel ' + (i + 2) + (i === 1 ? ' · neu' : '') + '</b>' + x.name + '</figcaption></figure>';
    }).join('') + '</div></div>';
  }).join('');
}
if (typeof module !== 'undefined') module.exports = { TITEL3_SETS: TITEL3_SETS };
