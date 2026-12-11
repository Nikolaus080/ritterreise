// Baut das Übersichtsblatt der Stände (uebersicht.html): Bauer → Freibauer → Knappe → Waffenträger → Ritter, je 2 Varianten
var fs = require('fs'), lib = require('./figuren.js');

var SPALTEN = [
  { titel: 'Bauer', stand: 'Stand 1', wann: 'Start', fest: ['bauer', 'Stofffetzen, Lederhose, Mistgabel'] },
  { titel: 'Freibauer', stand: 'Stand 2', wann: 'Level 2', a: ['freibauer', 'Gugel mit gezacktem Kragen, Tunika, Gürteltasche, Stiefel, Eichenknüppel'], b: ['freibauer_b', 'Strohhut, Leinenhemd mit Lederweste, Wadenwickel, Kampfstab mit Eisenkappen'] },
  { titel: 'Knappe', stand: 'Stand 3', wann: '4 Bauern-Talente', a: ['knappe', 'Gesteppter Gambeson, rote Beinlinge, Faustschild, Kurzschwert'], b: ['knappe_b', 'Lederhaube, roter Wappenrock mit Goldkante, Schwert in der Scheide, Lanze mit Wimpel'] },
  { titel: 'Waffenträger', stand: 'Stand 4', wann: 'Level 10 + Endboss', a: ['waffentraeger', 'Eisenhut, Kettenhemd, roter Waffenrock, Holzschild, Schwert'], b: ['waffentraeger_b', 'Nasalhelm, Kettenhemd mit genieteter Brigantine, Speer, roter Mandelschild'] },
  { titel: 'Ritter', stand: 'Ziel', wann: 'erster Klassen-Titel', fest: ['ritter', 'Topfhelm, Platte, Federbusch, blauer Schild'] }
];

function figur(id, was, marke, cls) {
  return '<figure class="fig ' + cls + '"><div class="bild">' + lib.svg(id, 96) + '</div>' +
    '<figcaption><span class="marke">' + marke + '</span><span class="was">' + was + '</span></figcaption></figure>';
}

var zellen = '';
SPALTEN.forEach(function (s, i) {
  var col = 'grid-column:' + (i + 1);
  zellen += '<div class="kopfzelle' + (i === 4 ? ' letzte' : '') + '" style="' + col + ';grid-row:1"><span class="ober">' + s.stand + '</span><b>' + s.titel + '</b><span class="wann">' + s.wann + '</span></div>';
  if (s.fest) {
    zellen += '<div class="zelle fest" style="' + col + ';grid-row:2 / span 2">' + figur(s.fest[0], s.fest[1], 'vorhanden', 'alt') + '</div>';
  } else {
    zellen += '<div class="zelle" style="' + col + ';grid-row:2">' + figur(s.a[0], s.a[1], 'Variante A · gewählt', 'neu') + '</div>';
    zellen += '<div class="zelle" style="' + col + ';grid-row:3">' + figur(s.b[0], s.b[1], 'Variante B', 'alt verworfen') + '</div>';
  }
});

var html = '<title>Ritterreise Stände-Figuren</title>\n' +
'<meta name="claude:viewport-fit-sides" content="cover">\n' +
'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Inter:wght@400;600&display=swap">\n' +
'<style>\n' +
'/* Layout: Pergament-Blatt; eine Reihe Bauer → Ritter, Varianten A und B übereinander, Bauer und Ritter über beide Zeilen */\n' +
':root{--bg:#F3ECDD;--karte:#FFFBF2;--rand:#D6C9AF;--flaeche:#EAE1CF;--text:#2A2118;--leise:#66584A;--rot:#8E2F2A;--gold:#8A5A12;--goldrand:#C99A3E;--goldflaeche:#FBF1D9;--blau:#2F5DA6;--blautext:#234A86;' +
'--display:"Cinzel",Georgia,serif;--sans:"Inter",system-ui,-apple-system,sans-serif;color-scheme:light}\n' +
'body{background:var(--bg);color:var(--text);font-family:var(--sans);font-size:15px;line-height:1.5}\n' +
'main{max-width:1100px;margin:0 auto;padding-block:28px 48px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:22px}\n' +
'h1{font-family:var(--display);color:var(--rot);font-size:30px;margin:0;letter-spacing:.02em;text-wrap:balance}\n' +
'.kopf p{margin:6px 0 0;color:var(--leise);max-width:65ch}\n' +
'.werkzeug{display:flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--leise);font-size:13px}\n' +
'.werkzeug button{font:600 13px var(--sans);border:1px solid var(--rand);background:var(--karte);color:var(--text);border-radius:8px;padding:6px 12px;cursor:pointer;font-variant-numeric:tabular-nums}\n' +
'.werkzeug button[aria-pressed=true]{background:var(--blau);border-color:var(--blau);color:#fff}\n' +
'.werkzeug button:focus-visible{outline:2px solid var(--blau);outline-offset:2px}\n' +
'.scroll{overflow-x:auto;padding-bottom:6px}\n' +
'.reise{display:grid;grid-template-columns:repeat(5,minmax(150px,1fr));gap:10px 12px;min-width:800px;position:relative}\n' +
'.kopfzelle{display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 6px;border-bottom:2px solid var(--goldrand);position:relative}\n' +
'.kopfzelle:not(.letzte)::after{content:"";position:absolute;right:-12px;bottom:-7px;width:12px;height:12px;background:var(--goldrand);clip-path:polygon(0 0,100% 50%,0 100%)}\n' +
'.ober{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--leise)}\n' +
'.kopfzelle b{font-family:var(--display);font-size:17px}\n' +
'.wann{font-size:13px;color:var(--blautext)}\n' +
'.zelle{display:flex;min-width:0}\n' +
'.zelle.fest{align-items:center}\n' +
'.fig{margin:0;flex:1;background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;min-width:0}\n' +
'.fig.neu{border-color:var(--goldrand);border-width:2px}\n' +
'.fig.verworfen .bild{opacity:.55}\n' +
'.bild{display:flex;align-items:flex-end;justify-content:center;max-width:100%}\n' +
'.bild svg{display:block}\n' +
'figcaption{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px}\n' +
'.marke{font-size:11px;font-weight:600;padding:2px 8px;border-radius:6px;background:var(--goldflaeche);color:var(--gold);border:1px solid var(--goldrand)}\n' +
'.alt .marke{background:var(--flaeche);color:var(--leise);border-color:var(--rand)}\n' +
'.was{font-size:12px;color:var(--leise)}\n' +
'.fragen{background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:14px 18px;max-width:70ch}\n' +
'.fragen h2{font-family:var(--display);color:var(--rot);font-size:17px;margin:0 0 6px}\n' +
'.fragen ul{margin:0;padding-left:18px;color:var(--text)}\n' +
'.fragen li{margin:4px 0}\n' +
'.regel{font-size:13px;color:var(--leise);border-top:1px solid var(--rand);padding-top:12px;margin:0}\n' +
'</style>\n' +
'<main>\n' +
'<header class="kopf"><h1>Der Weg der Stände</h1><p>Vom Bauern zum Ritter: dieselbe Person, Kleidung, Kopf und Waffe werden mit jedem Stand besser. Gewählt ist bei allen drei Ständen Variante A (der Nutzer, 04.12.).</p></header>\n' +
'<div class="werkzeug" role="group" aria-label="Größe der Figuren">Größe <button type="button" id="g32" data-px="32" aria-pressed="false">32 px</button><button type="button" id="g64" data-px="64" aria-pressed="false">64 px</button><button type="button" id="g96" data-px="96" aria-pressed="true">96 px</button><button type="button" id="g128" data-px="128" aria-pressed="false">128 px</button></div>\n' +
'<div class="scroll"><div class="reise">' + zellen + '</div></div>\n' +
'<section class="fragen"><h2>Entschieden</h2><ul>' +
'<li>Freibauer, Knappe und Waffenträger: jeweils Variante A.</li>' +
'<li>Das Gesicht darf sichtbar bleiben, ein Helm darf es aber auch verdecken.</li>' +
'<li>Die Kleidung der Stände ist selbst Ausrüstung: Man bekommt sie, kann sie verbessern, und gefundene Ausrüstung ersetzt sie Platz für Platz.</li>' +
'</ul></section>\n' +
'<p class="regel">32 × 40 Pixel, dunkle Kontur, nur ganzzahlig skaliert. Zeichen-Code wie im Mockup: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe.</p>\n' +
'</main>\n' +
'<script>\n' +
'document.querySelectorAll(".werkzeug button").forEach(function(b){b.addEventListener("click",function(){var px=+b.dataset.px;' +
'document.querySelectorAll(".werkzeug button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});' +
'document.querySelectorAll(".bild svg").forEach(function(s){s.setAttribute("width",px);s.setAttribute("height",px*40/32)})})});\n' +
'</script>\n';
fs.writeFileSync('uebersicht.html', html);
console.log('html', html.length);
