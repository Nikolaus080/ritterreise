// Ritterreise – Seltenheitsrahmen und Verbesserungsstufen am Beispiel Schwert (entschieden 10.12.)
// Wird von build2.js ins Übersichtsblatt eingebettet und nutzt zeichne/alsSvg/TEILE aus teile.js.

// Seltenheit: Farbe des Rahmens (PROJEKTPLAN 9.7, Bonus je Stufe). Blau bleibt Aktionsfarbe der App.
var SELTENHEIT = [
  { id: 'abgenutzt', name: 'abgenutzt', bonus: '+ 3 %', rand: '#8B8F94', flaeche: '#EEEDEA', text: '#55595E' },
  { id: 'gewoehnlich', name: 'gewöhnlich', bonus: '+ 5 %', rand: '#B89E6A', flaeche: '#FBF3E0', text: '#6B5530' },
  { id: 'selten', name: 'selten', bonus: '+ 8 %', rand: '#4E8A3E', flaeche: '#E6F1DF', text: '#2F5A24' },
  { id: 'episch', name: 'episch', bonus: '+ 12 %', rand: '#7A4FA8', flaeche: '#EFE6F7', text: '#55337A' },
  { id: 'legendaer', name: 'legendär', bonus: '+ 15 % und Zweiteffekt', rand: '#C99A3E', flaeche: '#FBF1D9', text: '#8A5A12' }
];

// Verbesserungsstufen: gleiche Form wie das Schwert des Waffenträgers, besseres Material, je Stufe ein kleines Detail.
function schwertForm(f) {
  f(23, 3, 2, 16, 'X'); f(24, 3, 1, 16, 'x'); f(23, 2, 1, 1, 'X');
  f(20, 19, 8, 1, 'N'); f(20, 19, 1, 1, 's'); f(27, 19, 1, 1, 's');
  f(23, 20, 2, 3, 'G'); f(23, 23, 2, 1, 'N');
}
var SCHWERT_STUFEN = [
  { name: 'Eisenschwert', stufe: 1, notiz: 'Grundform, Eisen, Lederheft',
    farben: { X: '#D9DEE2', x: '#9AA3AB', N: '#6E7984', s: '#8B959F', G: '#6B4423' },
    draw: function (f) { schwertForm(f); } },
  { name: 'Stahlschwert', stufe: 2, notiz: 'hellerer Stahl, Messing-Parierstange, Blutrinne',
    farben: { X: '#F2F5F7', x: '#B3BDC6', N: '#B8893A', s: '#8A5A12', G: '#523720', r: '#8B959F' },
    draw: function (f) { schwertForm(f); f(23, 5, 1, 12, 'r'); } },
  { name: 'Runenschwert', stufe: 3, notiz: 'Klinge mit Runen, Gold-Parierstange, Edelstein im Knauf',
    farben: { X: '#E8F1FA', x: '#9DB4CC', N: '#E0B64A', s: '#8A5A12', G: '#2F2A3A', R: '#4FA3E0', E: '#C8402E' },
    draw: function (f) { schwertForm(f); f(23, 6, 1, 1, 'R'); f(23, 9, 1, 1, 'R'); f(23, 12, 1, 1, 'R'); f(23, 15, 1, 1, 'R'); f(23, 23, 2, 1, 'E'); f(19, 19, 1, 1, 's'); f(28, 19, 1, 1, 's'); } }
];

function seltenheitBlatt() {
  var schwert = zeichne([{ name: 'Schwert', farben: SCHWERT_STUFEN[1].farben, draw: SCHWERT_STUFEN[1].draw }], true);
  document.getElementById('seltenheit').innerHTML = SELTENHEIT.map(function (r) {
    return '<div class="rahmen" style="--r:' + r.rand + ';--rf:' + r.flaeche + ';--rt:' + r.text + '"><div class="feld">' + alsSvg(schwert, 4, true, 'Stahlschwert, ' + r.name) + '</div><b>' + r.name + '</b><small>' + r.bonus + '</small></div>';
  }).join('');
  document.getElementById('stufen').innerHTML = SCHWERT_STUFEN.map(function (st) {
    return '<div class="icon"><div class="ikon">' + alsSvg(zeichne([{ name: st.name, farben: st.farben, draw: st.draw }], true), 4, true, st.name) + '</div><b>Stufe ' + st.stufe + ' · ' + st.name + '</b><small>' + st.notiz + '</small></div>';
  }).join('');
}
