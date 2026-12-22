// Baut uebersicht.html: Stände aus Ebenen, Ankleidepuppe, Teile-Katalog. Zeichen-Code (teile.js) wird eingebettet.
var fs = require('fs'), alt = require('./figuren.js');
var teileQuelle = fs.readFileSync(__dirname + '/teile.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var monsterQuelle = fs.readFileSync(__dirname + '/monster.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var drachenburgQuelle = fs.readFileSync(__dirname + '/drachenburg.js', 'utf8');
var seltenheitQuelle = fs.readFileSync(__dirname + '/seltenheit.js', 'utf8');
var klassenQuelle = fs.readFileSync(__dirname + '/klassen.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var titelQuelle = fs.readFileSync(__dirname + '/titel.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var titel3Quelle = fs.readdirSync(__dirname).filter(function (n) { return /^titel3_(?!sets|vorschau)[a-z_]+\.js$/.test(n); }).sort().concat('titel3_sets.js').map(function (n) { return fs.readFileSync(__dirname + '/' + n, 'utf8').replace(/\nif \(typeof module[\s\S]*$/, ''); }).join('\n');
var sonderQuelle = fs.readFileSync(__dirname + '/sonder.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var endbosseQuelle = fs.readdirSync(__dirname).filter(function (n) { return /^endboss(e|_[a-z]+)\.js$/.test(n); }).sort().map(function (n) { return fs.readFileSync(__dirname + '/' + n, 'utf8').replace(/\nif \(typeof module[\s\S]*$/, ''); }).join('\n');
var skizzenQuelle = fs.readFileSync(__dirname + '/skizzen.js', 'utf8').replace(/if \(typeof module[\s\S]*$/, '');
var ritterSvg = alt.svg('ritter', 96);

var css = [
'/* Layout: Pergament-Blatt; oben die Reihe der Stände, darunter Ankleidepuppe und Teile-Katalog je Platz */',
':root{--bg:#F3ECDD;--karte:#FFFBF2;--rand:#D6C9AF;--flaeche:#EAE1CF;--text:#2A2118;--leise:#66584A;--rot:#8E2F2A;--gold:#8A5A12;--goldrand:#C99A3E;--goldflaeche:#FBF1D9;--blau:#2F5DA6;--blauweich:#DCE6F5;--blautext:#234A86;--display:"Cinzel",Georgia,serif;--sans:"Inter",system-ui,-apple-system,sans-serif;color-scheme:light}',
'body{background:var(--bg);color:var(--text);font-family:var(--sans);font-size:15px;line-height:1.5}',
'main{max-width:1100px;margin:0 auto;padding-block:28px 48px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));display:flex;flex-direction:column;gap:30px}',
'h1{font-family:var(--display);color:var(--rot);font-size:30px;margin:0;letter-spacing:.02em;text-wrap:balance}',
'h2{font-family:var(--display);color:var(--rot);font-size:19px;margin:0;letter-spacing:.03em}',
'.einl{margin:6px 0 0;color:var(--leise);max-width:68ch}',
'section{display:flex;flex-direction:column;gap:12px}',
'.werkzeug{display:flex;flex-wrap:wrap;gap:8px;align-items:center;color:var(--leise);font-size:13px}',
'button{font:600 13px var(--sans);border:1px solid var(--rand);background:var(--karte);color:var(--text);border-radius:8px;padding:6px 12px;cursor:pointer;font-variant-numeric:tabular-nums}',
'button[aria-pressed=true]{background:var(--blau);border-color:var(--blau);color:#fff}',
'button:focus-visible,select:focus-visible{outline:2px solid var(--blau);outline-offset:2px}',
'.scroll{overflow-x:auto;padding-bottom:6px}',
'.reise{display:grid;grid-template-columns:repeat(5,minmax(140px,1fr));gap:12px;min-width:740px}',
'.stand{background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}',
'.stand .bild{display:flex;align-items:flex-end;justify-content:center;min-height:130px}',
'.ober{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--leise)}',
'.stand b{font-family:var(--display);font-size:16px}',
'.wann{font-size:13px;color:var(--blautext)}',
'.liste{font-size:12px;color:var(--leise)}',
'.puppe{display:grid;grid-template-columns:auto minmax(0,1fr);gap:20px;align-items:start;background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:18px}',
'@media (max-width:640px){.puppe{grid-template-columns:1fr}}',
'.puppe-bild{display:flex;justify-content:center;align-items:flex-end;background:var(--bg);border-radius:10px;padding:16px;min-width:160px}',
'.puppe-bild svg{display:block}',
'.felder{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px 14px}',
'.feld{display:flex;flex-direction:column;gap:3px;min-width:0}',
'.feld label{font-size:12px;color:var(--leise)}',
'select{font:14px var(--sans);color:var(--text);background:var(--bg);border:1px solid var(--rand);border-radius:8px;padding:7px 8px;width:100%}',
'select:disabled{color:var(--leise)}',
'.vorlagen{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;color:var(--leise);margin-bottom:12px}',
'.katalog{display:flex;flex-direction:column;gap:14px}',
'.platz{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:start;border-top:1px solid var(--rand);padding-top:12px}',
'@media (max-width:640px){.platz{grid-template-columns:1fr}}',
'.platz h3{font-family:var(--display);font-size:15px;margin:0;color:var(--text)}',
'.teile{display:flex;flex-wrap:wrap;gap:10px}',
'.teil{background:var(--karte);border:1px solid var(--rand);border-radius:10px;padding:10px;display:flex;flex-direction:column;align-items:center;gap:6px;width:128px;text-align:center}',
'.teil .ikon{height:126px;display:flex;align-items:center;justify-content:center}',
'.teil .ikon svg{display:block;max-height:126px;width:auto}',
'.teil b{font-size:13px;font-weight:600}',
'.teil span{font-size:11px;color:var(--gold);background:var(--goldflaeche);border:1px solid var(--goldrand);border-radius:6px;padding:1px 7px}',
'.leer{font-size:13px;color:var(--leise);margin:0}',
'.notiz{background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:14px 18px;max-width:72ch}',
'.notiz h2{font-size:17px;margin-bottom:6px}',
'.notiz ul{margin:0;padding-left:18px}',
'.notiz li{margin:4px 0}',
'.regel{font-size:13px;color:var(--leise);border-top:1px solid var(--rand);padding-top:12px;margin:0}',
'.monster{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}',
'.paar{background:var(--karte);border:1px solid var(--rand);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0}',
'.paar h3{font-family:var(--display);font-size:16px;margin:0}',
'.paar .wo{font-size:12px;color:var(--blautext)}',
'.zwei{display:flex;gap:10px;justify-content:space-around;align-items:flex-end;overflow-x:auto}',
'.zwei figure{margin:0;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0}',
'.zwei svg{display:block}',
'.zwei figcaption{font-size:12px;color:var(--leise);max-width:150px}',
'.zwei figcaption b{display:block;color:var(--text);font-size:13px}',
'.rolle{display:inline-block;font-size:11px;font-weight:600;color:var(--gold);background:var(--goldflaeche);border:1px solid var(--goldrand);border-radius:6px;padding:1px 7px;margin-bottom:3px}',
'.rolle.aus{color:var(--leise);background:var(--flaeche);border-color:var(--rand)}',
'.zwei figure.aus svg{opacity:.5}',
'.annahme{font-size:11px;font-weight:600;color:var(--blautext);background:var(--blauweich);border-radius:6px;padding:1px 7px;margin-left:6px;vertical-align:2px}',
'.gruppen{display:flex;flex-direction:column;gap:14px}',
'.gruppe{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:start;border-top:1px solid var(--rand);padding-top:12px}',
'@media (max-width:640px){.gruppe{grid-template-columns:1fr}}',
'.gruppe h3{font-family:var(--display);font-size:15px;margin:0}',
'.icons{display:flex;flex-wrap:wrap;gap:10px}',
'.icon{background:var(--karte);border:1px solid var(--rand);border-radius:10px;padding:10px;width:120px;display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}',
'.icon .ikon{height:100px;display:flex;align-items:center;justify-content:center}',
'.icon svg{display:block}',
'.icon b{font-size:13px;font-weight:600}',
'.icon small{font-size:11px;color:var(--leise)}',
'.rahmenreihe{display:flex;flex-wrap:wrap;gap:10px}',
'.rahmen{width:120px;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center}',
'.rahmen .feld{width:100px;height:116px;display:flex;align-items:center;justify-content:center;background:var(--rf);border:3px solid var(--r);border-radius:10px;box-shadow:inset 0 0 0 2px var(--karte)}',
'.rahmen b{font-size:13px;color:var(--rt)}',
'.rahmen small{font-size:11px;color:var(--leise)}',
'.skizzen{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,440px),1fr));gap:12px}',
'.skizzen .zwei{align-items:flex-start;justify-content:center}',
'.skizzen figcaption{max-width:170px}',
'.pfeil{font-size:28px;color:var(--leise);align-self:center;margin-top:-40px}'
].join('\n');

var html = '<!DOCTYPE html>\n<html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Ritterreise Stände-Figuren</title>\n' +
'<meta name="claude:search" content="Übersichtsblatt der Pixel-Art für ein Ritter-Trainingsspiel: Stände vom Bauern zum Waffenträger, Ankleidepuppe, Teile-Katalog, Monster je Region, Item-Icons, Seltenheitsrahmen und Verbesserungsstufen. Pixelfiguren im Retro-Rollenspiel-Stil auf Pergament.">\n' +
'<meta name="claude:viewport-fit-sides" content="cover">\n' +
'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Inter:wght@400;600&display=swap">\n' +
'<style>\n' + css + '\n</style>\n' +
'<main>\n' +
'<header><h1>Der Weg der Stände</h1><p class="einl">Vom Bauern zum König: die Stände bis zum Waffenträger, Variante A (gewählt 04.12.). Sie sind für alle Klassen neutral; Rot und Gold sind die Farben der Ritterreise, der Ritter rechts ist nur ein Beispiel für eine Klasse (P1, 10.12.). Die Kleidung ist Ausrüstung: Jede Figur ist eine Grundfigur mit Teilen für Kopf, Oberkörper, Hose, Schuhe, Waffe und Nebenhand darüber. Alle Teile haben dieselbe Haltung und passen deshalb zueinander.</p></header>\n' +
'<div class="werkzeug" role="group" aria-label="Größe der Figuren">Größe <button type="button" id="g32" data-px="32" aria-pressed="false">32 px</button><button type="button" id="g64" data-px="64" aria-pressed="false">64 px</button><button type="button" id="g96" data-px="96" aria-pressed="true">96 px</button><button type="button" id="g128" data-px="128" aria-pressed="false">128 px</button></div>\n' +
'<section><h2>Stände mit Startausrüstung</h2><div class="scroll"><div class="reise" id="reise"></div></div></section>\n' +
'<section><h2>Ankleidepuppe</h2><p class="einl">Wähle je Platz ein Teil aus. So siehst du, wie gemischte Ausrüstung aussieht, zum Beispiel ein Bauer mit Eisenhut.</p>' +
'<div class="puppe"><div class="puppe-bild" id="puppe-bild"></div><div><div class="vorlagen" id="vorlagen">Vorlage:</div><div class="felder" id="felder"></div></div></div></section>\n' +
'<section><h2>Teile-Katalog</h2><p class="einl">Jedes Teil einzeln, so wie es später im Inventar und in Truhen erscheint. Hier nur die Stände und Titel 1; Titel 2–4 und Sonderklassen stehen weiter unten und in der Ankleidepuppe.</p><div class="katalog" id="katalog"></div></section>\n' +
'<section><h2>Klassen-Sets, Titel 1</h2><p class="einl">Entschieden 10.12.: Jede Klasse trägt ihr Titel-Set als Teile auf der Grundfigur, für alle 8 Plätze, im schlichten Stil des gewählten Bogenschützen A. Alle Teile stehen auch in der Ankleidepuppe und im Katalog.</p><div class="skizzen" id="klassen"></div></section>\n' +
'<section><h2>Titel 2 bis 4</h2><p class="einl">Neu gezeichnet 11.12.: Jeder Titel hat eigenen Helm oder Hut, eigene Waffe, eigene Nebenhand und eigenen Umhang. Titel 4 hebt sich mit Gold, Krone, Flügeln oder Aura deutlich ab.</p><div class="skizzen" id="titel"></div></section>\n' +
'<section><h2>Fünf Titel je Klasse</h2><p class="einl">Gezeichnet 22.12.: Im neuen Skilltree hat jede Klasse 5 Titel. Je Klasse ist ein Bild neu. Beim Assassinen sind die Bilder von Titel 1 und 2 sowie 3 und 4 getauscht.</p><div class="skizzen" id="titel3"></div></section>\n' +
'<section><h2>Sonderklassen</h2><p class="einl">Neu gezeichnet 11.12.: Jede Sonderklasse hat eigene Teile und hebt sich mit Effekten ab (Blitze, funkelnder Kristall, Kreuzritter-Rüstung).</p><div id="sonder"></div></section>\n' +
'<section><h2>Monster</h2><p class="einl">Die Gegner, die der Plan schon nennt. Gewählt (04.12.): je Monster A und B, die zweite als Elite; beim Drachen der rote als Endboss. Regionen bestätigt (10.12.): Wolf Dorf, Ork Wald, Troll Gebirge. Neu für die Sümpfe (10.12.): Schleim als normales Monster, Hexe als Elite; gewählt sind Irrlichtschleim und Moorhexe. Sie schauen nach links, weil sie im Kampf oben rechts stehen. Der Ork-Hauptmann ist das Vorbild aus dem Mockup.</p><div class="monster" id="monster"></div></section>\n' +
'<section><h2>Endbosse</h2><p class="einl">Stand 11.12.: Alle Regions-Endbosse sind nach den Vorbildern neu gezeichnet. Der Rote Drache bleibt Endboss der Drachenburg.</p><div id="bosse"></div></section>\n' +
'<section><h2>Items</h2><p class="einl">Allgemeine Items bis Waffenträger, dazu Truhen, Gold, Materialien und Handelswaren. Icons 16 × 16 Pixel, Truhen 24 × 24, hier vierfach vergrößert.</p><div class="gruppen" id="items"></div></section>\n' +
'<section><h2>Seltenheit und Verbesserungsstufen</h2><p class="einl">Entschieden 10.12.: Die Seltenheit zeigt der Rahmen im Inventar und in der Truhe (Grau, Pergament, Grün, Violett, Gold; Blau bleibt die Aktionsfarbe der App). Verbesserungsstufen behalten die Form, das Material wird besser und je Stufe kommt ein kleines Detail dazu. Beispiel: das Schwert des Waffenträgers.</p><div class="rahmenreihe" id="seltenheit"></div><div class="icons" id="stufen"></div></section>\n' +
'<section><h2>Technik-Skizze</h2><p class="einl">Entschieden 10.12. (K3): Für Leiterstufen ohne geprüften Technik-Link zeigt das ⓘ eine eigene Skizze, Start- und Endposition in Seitenansicht. Für alle anderen Stufen reichen die Bilder von calisthenics.com (entschieden 10.12.), eine Skizze braucht nur L-Sit mit höheren Beinen.</p><div class="skizzen" id="skizzen"></div></section>\n' +
'<section class="notiz"><h2>Annahmen bei Monstern und Items</h2><ul>' +

'<li>Monster auf 32 × 40 Pixel wie die Figuren, der Drache als Endboss auf 48 × 40.</li>' +
'<li>Item-Icons 16 × 16, Truhen 24 × 24. In der App zweifach (32 bzw. 48 px), im Truhen-Moment größer.</li>' +
'<li>Joker-Amulett mit Flamme, weil es das Wachfeuer schützt. Der Glücksbringer ist ein tragbares Amulett für den Platz Amulett.</li>' +

'</ul></section>\n' +
'<section class="notiz"><h2>Entschieden</h2><ul>' +
'<li>Freibauer, Knappe und Waffenträger: jeweils Variante A.</li>' +
'<li>Das Gesicht darf sichtbar bleiben, ein Helm darf es aber auch verdecken.</li>' +
'<li>Die Kleidung der Stände ist Ausrüstung, die man bekommt und verbessern kann. Gefundene Ausrüstung ersetzt sie Platz für Platz.</li>' +
'<li>10.12.: Item-Icons abgenommen. Grundfigur bleibt so (nackter Oberkörper, Bruche, barfuß). Seltenheitsfarben Grau, Pergament, Grün, Violett, Gold. Verbesserungsstufen: gleiche Form, besseres Material, kleines Detail.</li>' +
'</ul></section>\n' +
'<section class="notiz"><h2>Offen</h2><ul>' +
'<li>Herkunft der Stand-Teile (Aufstieg, Truhen, Schmied) hängt an den Spielzahlen.</li>' +
'<li>Der Ritter ist noch eine feste Figur. Er wird zerlegt, sobald die Klassen-Sets anstehen.</li>' +
'</ul></section>\n' +
'<p class="regel">32 × 40 Pixel, dunkle Kontur, nur ganzzahlig skaliert. Zeichen-Code wie im Mockup: Rechtecke füllen, Kontur automatisch, ein SVG-Pfad pro Farbe, dazu Ebenen in fester Reihenfolge (Umhang, Waffe, Körper, Hose, Schuhe, Oberkörper, Kopf, Nebenhand, Amulett).</p>\n' +
'</main>\n' +
'<template id="ritter">' + ritterSvg + '</template>\n' +
'<script>\n' + teileQuelle + '\n' + klassenQuelle + '\n' + titelQuelle + '\n' + titel3Quelle + '\n' + sonderQuelle + '\n' + monsterQuelle + '\n' + drachenburgQuelle + '\n' + endbosseQuelle + '\n' + seltenheitQuelle + '\n' + skizzenQuelle + '\n' +
'var ROLLE = { wolf_a: "normal", wolf_b: "Elite", ork_a: "Elite", ork_b: "normal", troll_a: "normal", troll_b: "Elite", drache_a: "Endboss", drache_b: "verworfen", moorschleim_a: "verworfen", moorschleim_b: "normal", sumpfhexe_a: "verworfen", sumpfhexe_b: "Elite", wueste_a: "normal", wueste_b: "Elite", eis_a: "normal", eis_b: "Elite", unterwelt_a: "normal", unterwelt_b: "Elite", drachenburg_a: "normal", drachenburg_b: "Elite" };\n' +
'function bossReihe() {\n' +
'  document.getElementById("bosse").innerHTML = \'<div class="paar"><h3>Endbosse</h3><div class="zwei" style="flex-wrap:wrap">\' + MONSTER.filter(function (m) { return m.id.indexOf("endboss_") === 0 || m.id === "drache_a"; }).sort(function (x, y) { var R = ["endboss_dorf","endboss_wald","endboss_gebirge","endboss_suempfe","endboss_wueste","endboss_eis","endboss_unterwelt","drache_a"]; return R.indexOf(x.id) - R.indexOf(y.id); }).map(function (m) {\n' +
'    return \'<figure>\' + alsSvg(zeichne([m], false, m.W, m.H), 3, false, m.name) + \'<figcaption><b>\' + m.name + \'</b>\' + m.region.replace(" (Endboss)", "") + " · " + m.notiz + \'</figcaption></figure>\';\n' +
'  }).join("") + "</div></div>";\n' +
'}\n' +
'function monsterReihe() {\n' +
'  var paare = {}, reihen = [];\n' +
'  MONSTER.forEach(function (m) { if (m.id.indexOf("endboss_") === 0) return; var k = m.id.replace(/_[ab]$/, ""); if (!paare[k]) { paare[k] = []; reihen.push(k); } paare[k].push(m); });\n' +
'  document.getElementById("monster").innerHTML = reihen.map(function (k) {\n' +
'    var p = paare[k];\n' +
'    return \'<div class="paar"><h3>\' + ({ wolf: "Wolf", ork: "Ork", troll: "Troll", moorschleim: "Moorschleim", sumpfhexe: "Sumpfhexe", drache: "Drache", wueste: "Wüste", eis: "Eislande", unterwelt: "Unterwelt", drachenburg: "Drachenburg" })[k] + \'</h3><span class="wo">\' + p[0].region + \'</span><div class="zwei">\' + p.map(function (m) {\n' +
'      var r = ROLLE[m.id];\n' +
'      return \'<figure class="\' + (r === "verworfen" ? "aus" : "") + \'">\' + alsSvg(zeichne([m], false, m.W, m.H), px / 32, false, m.name) + \'<figcaption><span class="rolle \' + (r === "verworfen" ? "aus" : "") + \'">\' + r + \'</span><b>\' + m.variante + \' · \' + m.name + \'</b>\' + m.notiz + \'</figcaption></figure>\';\n' +
'    }).join("") + "</div></div>";\n' +
'  }).join("");\n' +
'}\n' +
'function itemReihe() {\n' +
'  var gruppen = [["Verbrauch", "Tränke und Joker"], ["Ausrüstung", "Taschen und Amulette"], ["Gold", "Gold"], ["Material", "Materialien"], ["Handelsware", "Handelswaren"], ["Truhe", "Truhen"], ["Feld", "Feldkarte (Entwurf 11.12.)"]];\n' +
'  document.getElementById("items").innerHTML = gruppen.map(function (g) {\n' +
'    var liste = ITEMS.filter(function (i) { return i.gruppe === g[0]; }).map(function (i) {\n' +
'      return \'<div class="icon"><div class="ikon">\' + alsSvg(zeichne([i], false, i.W, i.H), 4, false, i.name) + \'</div><b>\' + i.name + \'</b>\' + (i.notiz ? "<small>" + i.notiz + "</small>" : "") + \'</div>\';\n' +
'    });\n' +
'    if (g[0] === "Ausrüstung") liste.push(\'<div class="icon"><div class="ikon">\' + alsSvg(einzelteil("gluecksbringer"), 4, true, "Glücksbringer") + \'</div><b>Glücksbringer</b><small>Amulett zum Tragen</small></div>\');\n' +
'    return \'<div class="gruppe"><h3>\' + g[1] + \'</h3><div class="icons">\' + liste.join("") + "</div></div>";\n' +
'  }).join("");\n' +
'}\n' +
'var px = 96, NAME = {}; PLAETZE.forEach(function (p) { NAME[p[0]] = p[1]; });\n' +
'var puppe = {}; Object.keys(STAENDE[3].teile).forEach(function (k) { puppe[k] = STAENDE[3].teile[k]; });\n' +
'function reise() {\n' +
'  var h = STAENDE.map(function (s, i) {\n' +
'    var l = PLAETZE.filter(function (p) { return s.teile[p[0]]; }).map(function (p) { return TEILE[s.teile[p[0]]].name; }).join(", ");\n' +
'    return \'<div class="stand"><div class="bild">\' + alsSvg(figur(s.teile), px / 32, false, s.name) + \'</div><span class="ober">Stand \' + (i + 1) + \'</span><b>\' + s.name + \'</b><span class="wann">\' + s.wann + \'</span><span class="liste">\' + l + \'</span></div>\';\n' +
'  }).join("");\n' +
'  var r = document.getElementById("ritter").innerHTML.replace(/width="\\d+" height="\\d+"/, \'width="\' + px + \'" height="\' + (px * 40 / 32) + \'"\');\n' +
'  h += \'<div class="stand"><div class="bild">\' + r + \'</div><span class="ober">Beispiel Klasse</span><b>Ritter</b><span class="wann">erster Klassen-Titel</span><span class="liste">noch feste Figur, nicht zerlegt</span></div>\';\n' +
'  document.getElementById("reise").innerHTML = h;\n' +
'}\n' +
'function zeigePuppe() { document.getElementById("puppe-bild").innerHTML = alsSvg(figur(puppe), Math.max(px, 96) / 32, false, "Ankleidepuppe"); }\n' +
'function felder() {\n' +
'  var h = "";\n' +
'  PLAETZE.forEach(function (p) {\n' +
'    if (p[0] === "koerper") return;\n' +
'    var ids = Object.keys(TEILE).filter(function (id) { return TEILE[id].platz === p[0]; });\n' +
'    h += \'<div class="feld"><label for="p-\' + p[0] + \'">\' + p[1] + \'</label><select id="p-\' + p[0] + \'" data-platz="\' + p[0] + \'"\' + (ids.length ? "" : " disabled") + \'>\';\n' +
'    h += \'<option value="">\' + (ids.length ? "nichts" : "noch keine Teile") + \'</option>\';\n' +
'    ids.forEach(function (id) { h += \'<option value="\' + id + \'">\' + TEILE[id].name + " · " + TEILE[id].stand + \'</option>\'; });\n' +
'    h += "</select></div>";\n' +
'  });\n' +
'  document.getElementById("felder").innerHTML = h;\n' +
'  document.querySelectorAll("#felder select").forEach(function (s) {\n' +
'    s.value = puppe[s.dataset.platz] || "";\n' +
'    s.addEventListener("change", function () { puppe[s.dataset.platz] = s.value || null; zeigePuppe(); });\n' +
'  });\n' +
'}\n' +
'function vorlagen() {\n' +
'  var v = document.getElementById("vorlagen");\n' +
'  [{ name: "Grundfigur", teile: {} }].concat(STAENDE, KLASSEN_SETS).forEach(function (s) {\n' +
'    var b = document.createElement("button"); b.type = "button"; b.textContent = s.name;\n' +
'    b.addEventListener("click", function () { puppe = {}; Object.keys(s.teile).forEach(function (k) { puppe[k] = s.teile[k]; }); document.querySelectorAll("#felder select").forEach(function (x) { x.value = puppe[x.dataset.platz] || ""; }); zeigePuppe(); });\n' +
'    v.appendChild(b);\n' +
'  });\n' +
'}\n' +
'function katalog() {\n' +
'  var h = "";\n' +
'  PLAETZE.forEach(function (p) {\n' +
'    if (p[0] === "koerper") return;\n' +
'    var ids = Object.keys(TEILE).filter(function (id) { return TEILE[id].platz === p[0] && !/_t(2|3|4|2b)_/.test(id) && id.indexOf("sk_") !== 0; });\n' +
'    h += \'<div class="platz"><h3>\' + p[1] + \'</h3>\' + (ids.length ? \'<div class="teile">\' + ids.map(function (id) {\n' +
'      return \'<div class="teil"><div class="ikon">\' + alsSvg(einzelteil(id), 3, true, TEILE[id].name) + \'</div><b>\' + TEILE[id].name + \'</b><span>\' + TEILE[id].stand + \'</span></div>\';\n' +
'    }).join("") + "</div>" : \'<p class="leer">noch keine Teile</p>\') + "</div>";\n' +
'  });\n' +
'  document.getElementById("katalog").innerHTML = h;\n' +
'}\n' +
'document.querySelectorAll(".werkzeug button").forEach(function (b) { b.addEventListener("click", function () {\n' +
'  px = +b.dataset.px; document.querySelectorAll(".werkzeug button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); reise(); zeigePuppe(); monsterReihe();\n' +
'}); });\n' +
'reise(); vorlagen(); felder(); zeigePuppe(); katalog(); monsterReihe(); itemReihe(); seltenheitBlatt(); skizzenBlatt(); klassenBlatt(); titelBlatt(); titel3Blatt(); bossReihe();\n' +
'</script>\n';
fs.writeFileSync(__dirname + '/uebersicht.html', html);
console.log('html', html.length);
