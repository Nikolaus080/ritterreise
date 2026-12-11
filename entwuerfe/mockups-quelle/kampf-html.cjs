// Baut die Spiel-Bildschirme Kampf, Truhe öffnen und Feldkarte als eine eigenständige HTML-Datei
// für das iPhone: entwuerfe/spiel-kampf-truhe-karte.html. Keine externen Dateien, Vanilla-JS.
// Aufruf: node kampf-html.cjs (im Ordner entwuerfe/mockups-quelle)
// Wolf, Truhe und Glücksbringer sind einfache Platzhalter-Pixel, bis die Pixel-Art-Entwürfe eingebunden sind.
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'spiel-kampf-truhe-karte.html');

const knappe = fs.readFileSync(path.join(__dirname, 'figs', '3.svg'), 'utf8')
  .replace(/width="\d+" height="\d+"/, 'width="84" height="105"')
  .replace(/aria-label="[^"]*"/, 'aria-label="Deine Figur: Knappe"');

// Pixel-Karten: ein Zeichen je Pixel, '.' = leer
const PAL = { k: '#2A2118', g: '#8C8A86', G: '#5E5C59', w: '#CFCAC0', r: '#B83A2C', W: '#FFFBF2',
  b: '#9A6A3A', B: '#B9824A', I: '#6E6A66', Y: '#E0B84A', n: '#8B5A2B', J: '#3E8E6A', j: '#7CC4A0' };
function pix(rows, scale, label) {
  const w = Math.max(...rows.map((r) => r.length)), h = rows.length;
  const p = {};
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (PAL[c]) (p[c] = p[c] || []).push(`M${x} ${y}h1v1h-1z`); }));
  const paths = Object.entries(p).map(([c, d]) => `<path fill="${PAL[c]}" d="${d.join('')}"/>`).join('');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${a11y} style="display:block">${paths}</svg>`;
}
const WOLF = [
  '...kk.....................',
  '..kGGk....................',
  '..kGgGk...................',
  '.kgggggkk.................',
  'kgrggggggk..........kk....',
  'kggggggggGkkkkkkkkkkGGk...',
  '.kWkggggggggggggggggggGk..',
  'kWkWkgggggggggggggggggggk.',
  '.kkkwggggggggggggggggGkk..',
  '...kwwgggggggggggggGGk....',
  '...kwwwgggggggggggggk.....',
  '...kgGk.kGgk.kGgk..kGgk...',
  '...kgGk.kGgk.kgGk..kgGk...',
  '...kgk..kgk..kgk...kgk....',
  '..kkk..kkk..kkk...kkk.....',
];
const LID = [
  '..kkkkkkkkkkkk..',
  '.kBBBBBBBBBBBBk.',
  'kbBBBBBBBBBBBBbk',
  'kbbbbbbbbbbbbbbk',
  'kIIIIIIIIIIIIIIk',
];
const BODY = [
  'kbbbbbbkkbbbbbbk',
  'kbbbbbkYYkbbbbbk',
  'kbbbbbkYYkbbbbbk',
  'kbbbbbbkkbbbbbbk',
  'kbbbbbbbbbbbbbbk',
  'kIIIIIIIIIIIIIIk',
  'kbbbbbbbbbbbbbbk',
  '.kkkkkkkkkkkkkk.',
];
const AMU = [
  '....kkkk....',
  '...k....k...',
  '...k....k...',
  '....k..k....',
  '...kkkkkk...',
  '..knnnnnnk..',
  '.knnJJJJnnk.',
  '.knJJjjJJnk.',
  '.knJJjjJJnk.',
  '.knnJJJJnnk.',
  '..knnnnnnk..',
  '...kkkkkk...',
];

// Feldkarte Dorf: Knoten [x, y, Art, Zustand] und Wege
const N = [
  [40, 165, 'start', 'done'], [120, 90, 'monster', 'done'], [120, 240, 'ereignis', ''],
  [200, 90, 'monster', 'done'], [200, 240, 'monster', ''], [280, 165, 'monster', 'here'],
  [370, 80, 'elite', 'next'], [370, 165, 'feuer', 'next'], [370, 250, 'monster', 'next'],
  [460, 110, 'dorf', ''], [460, 230, 'schatz', ''], [550, 75, 'monster', ''], [550, 170, 'magier', ''],
  [550, 265, 'monster', ''], [640, 165, 'burg', ''], [730, 165, 'boss', ''],
];
const E = [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [5, 6], [5, 7], [5, 8], [6, 9], [7, 9], [7, 10], [8, 10], [9, 11], [9, 12], [10, 12], [10, 13], [11, 14], [12, 14], [13, 14], [14, 15]];
const WALKED = ['0-1', '1-3', '3-5'];
const ICON = {
  start: '<path d="M-6 6V-2l6-5 6 5v8z"/>',
  monster: '<path d="M-6-6l-2 12M-1-7l-1 14M4-6l0 12"/>',
  elite: '<path d="M-7 5l-1-10 4 4 4-6 4 6 4-4-1 10z"/>',
  ereignis: '<path d="M-3-4a3.5 3.5 0 1 1 5 3c-2 1-2 2-2 3"/><circle cx="0" cy="6" r="1"/>',
  schatz: '<rect x="-7" y="-3" width="14" height="9" rx="1"/><path d="M-7-3a7 4 0 0 1 14 0M-1 0h2"/>',
  dorf: '<path d="M-7 6V-1l7-6 7 6v7zM-2 6V1h4v5"/>',
  magier: '<path d="M-8 6h16M-5 6l5-14 5 14"/>',
  burg: '<path d="M-7 7V-6h3v3h2v-3h4v3h2v-3h3V7zM-2 7V2h4v5"/>',
  feuer: '<path d="M0-8c4 4 6 7 5 10a5 5 0 0 1-10 0c0-3 2-4 3-7 1 2 1 3 2 4z"/>',
  boss: '<path d="M-8 4l-1-11 5 5 4-7 4 7 5-5-1 11zM-8 7h16"/>',
};
const NAMES = { start: 'Start', monster: 'Monster', elite: 'Elite-Route', ereignis: 'Ereignis', schatz: 'Schatz', dorf: 'Dorf mit Händler', magier: 'Magierhütte', burg: 'Burg mit Schmied', feuer: 'Lagerfeuer', boss: 'Endboss' };
const INFO = {
  6: ['Elite-Route', 'Schattenwolf, deutlich stärker als der Grauwolf.', 'etwa 3 Einheiten · Goldtruhe'],
  7: ['Lagerfeuer', 'Heilt deine Lebenspunkte voll. Kein Kampf, danach wählst du gleich weiter.', 'sofort besucht'],
  8: ['Monster', 'Grauwolf, verwundbar gegen Bein-Übungen.', 'etwa 2 Einheiten · Holztruhe'],
};
function mapSvg() {
  const lines = E.map(([a, b]) => {
    const A = N[a], B = N[b];
    const walked = WALKED.includes(a + '-' + b);
    const open = a === 5 && B[3] === 'next';
    const col = walked ? '#C99A3E' : open ? '#2F5DA6' : '#C2B396';
    return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" stroke="${col}" stroke-width="${walked || open ? 4 : 3}"${walked || open ? '' : ' stroke-dasharray="2 7"'} stroke-linecap="round"/>`;
  }).join('');
  const nodes = N.map(([x, y, t, s], i) => {
    const r = t === 'boss' ? 24 : 18;
    const fill = s === 'done' || s === 'here' ? '#FBF1D9' : s === 'next' ? '#FFFBF2' : '#EAE1CF';
    const stroke = s === 'next' ? '#2F5DA6' : s ? '#C99A3E' : t === 'boss' ? '#8E2F2A' : '#B9AD96';
    const ink = s === 'next' ? '#234A86' : t === 'boss' ? '#8E2F2A' : s ? '#8A5A12' : '#66584A';
    const attrs = s === 'next' ? ` class="nx" tabindex="0" role="button" data-i="${i}" aria-label="${INFO[i][0]} wählen"` : ` aria-label="${NAMES[t]}${s === 'done' ? ', besucht' : s === 'here' ? ', hier bist du' : ''}"`;
    const ring = s === 'next' ? `<circle class="ring" r="${r + 6}" fill="none" stroke="#2F5DA6" stroke-width="2"/>` : '';
    const check = s === 'done' ? '<circle cx="13" cy="-13" r="6" fill="#2E7D4F"/><path d="M10-13l2 2 4-4" stroke="#fff" stroke-width="1.8" fill="none"/>' : '';
    return `<g transform="translate(${x} ${y})"${attrs}>${ring}<circle class="dot" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${s === 'next' ? 3 : 2}"/><g fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" transform="scale(${t === 'boss' ? 1.4 : 1})">${ICON[t]}</g>${check}</g>`;
  }).join('');
  const zones = [[0, 160, 'Dorfrand'], [160, 330, 'Felder'], [330, 600, 'Mühlbach'], [600, 780, 'Burghof']]
    .map(([a, b, t], i) => `<rect x="${a}" y="0" width="${b - a}" height="330" fill="${i % 2 ? '#EFE6D2' : '#F6F0E3'}"/><text x="${(a + b) / 2}" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#66584A" letter-spacing="0.8">${t.toUpperCase()}</text>`).join('');
  const here = N[5];
  const mini = knappe.replace('width="84" height="105"', 'width="44" height="55"').replace(/role="img" aria-label="[^"]*"/, 'aria-hidden="true"');
  return `<svg width="780" height="330" viewBox="0 0 780 330" role="group" aria-label="Feldkarte Dorf">${zones}${lines}${nodes}<g transform="translate(${here[0] - 22} ${here[1] - 76})">${mini}</g><text x="${here[0]}" y="${here[1] + 36}" text-anchor="middle" font-size="12" font-weight="700" fill="#8A5A12">Du</text><text x="730" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#8E2F2A">Endboss</text></svg>`;
}

// Runden: Übung, Klasse, Fähigkeit, Schaden, Heilung, Zusatz
const ROUNDS = [
  ['Trizeps (Isolation)', 'Bogenschütze', 'Pfeil, schießt zuerst', 12, 0, ''],
  ['HSPU · Stufe 5', 'Magier', 'Zauber: Feuer', 60, 0, 'verwundbar × 1,5'],
  ['Planche · Stufe 1', 'Magier', 'Zauber: Eis', 52, 0, 'verwundbar × 1,5'],
  ['Ring-Dips', 'Ritter', 'Schlag + Abwehr', 30, 0, ''],
  ['Seitstütz', 'Mönch', 'Faust, heilt dich', 10, 6, ''],
];

const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="#F3ECDD">
<title>Ritterreise – Kampf, Truhe, Feldkarte</title>
<meta name="claude:search" content="Klickbares Handy-Mockup für ein Fitness-Rollenspiel im Pergament-Stil. Man kämpft rundenbasiert gegen einen Pixel-Wolf, wobei jede Trainingsübung eine Runde ist, öffnet danach eine Holztruhe mit Lichtstrahl und wählt auf einer verzweigten Feldkarte das nächste Feld.">
<style>
/* Ritterreise Mockup, Design „Pergament“. Bildschirme über #kampf, #truhe, #karte. Erzeugt von mockups-quelle/kampf-html.cjs */
:root{--bg:#F3ECDD;--card:#FFFBF2;--line:#D6C9AF;--s2:#EAE1CF;--text:#2A2118;--muted:#66584A;--acc:#2F5DA6;--soft:#DCE6F5;--softT:#234A86;--ok:#2E7D4F;--red:#8E2F2A;--goldT:#8A5A12;--goldB:#C99A3E;--goldF:#FBF1D9;--serif:"Cinzel",Georgia,"Times New Roman",serif}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--text);font:15px/1.4 -apple-system,BlinkMacSystemFont,"Inter",system-ui,sans-serif;-webkit-text-size-adjust:100%}
.screen{display:none;max-width:430px;margin:0 auto;min-height:100vh;min-height:100dvh;padding:max(10px,env(safe-area-inset-top)) 18px max(16px,env(safe-area-inset-bottom));flex-direction:column;gap:12px}
.screen.on{display:flex}
h1{margin:0;font:700 24px var(--serif);color:var(--red);letter-spacing:.3px}
h2{margin:0;font-size:15px;font-weight:700}
.top{display:flex;align-items:center;gap:10px}
.sub{font-size:13px;color:var(--muted)}
.jump{display:flex;gap:6px;justify-content:center}
.jump a{font-size:12px;font-weight:600;color:var(--muted);text-decoration:none;padding:4px 10px;border-radius:12px;border:1px solid var(--line);background:var(--card)}
.jump a[aria-current]{background:var(--soft);color:var(--softT);border-color:var(--acc)}
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px 14px}
.btn{height:56px;border-radius:16px;border:0;background:var(--acc);color:#fff;font-weight:700;font-size:17px;font-family:inherit;width:100%;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}
.btn2{height:48px;border-radius:14px;border:1px solid var(--line);background:var(--card);color:var(--text);font-weight:600;font-size:16px;font-family:inherit;width:100%;cursor:pointer;display:flex;align-items:center;justify-content:center;text-decoration:none}
.btn:disabled{background:#B9AD96;cursor:default}
.bar{display:block;height:10px;border-radius:5px;background:var(--s2);overflow:hidden}
.bar>i{display:block;height:100%;border-radius:5px;transition:width .6s ease}
.tag{font-size:12px;font-weight:700;padding:3px 8px;border-radius:6px;background:var(--s2);color:var(--muted);white-space:nowrap}
.tag.gold{background:var(--goldF);color:var(--goldT);border:1px solid var(--goldB)}
.foot{margin-top:auto;display:flex;flex-direction:column;gap:8px}
.hide{display:none!important}
/* Kampf */
.arena{position:relative;height:290px;flex-shrink:0;border-radius:20px;background:linear-gradient(#E9F0E4 0 55%,#DCCFA9 55%);border:2px solid var(--goldB);overflow:hidden}
.plate{position:absolute;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 10px;width:172px;box-shadow:0 2px 0 rgba(0,0,0,.06)}
.plate b{font-size:14px}.plate small{font-size:12px;color:var(--muted)}
.plate .hp{display:flex;justify-content:space-between;gap:6px;font-size:12px;color:var(--muted);margin-top:3px;font-variant-numeric:tabular-nums}
#mPlate{left:10px;top:10px}#pPlate{right:10px;bottom:12px}
.ground{position:absolute;border-radius:50%;background:rgba(120,96,50,.22)}
#wolf{position:absolute;right:20px;top:58px}#me{position:absolute;left:30px;bottom:12px}
.hit{animation:hit .4s}
@keyframes hit{20%{transform:translateX(6px)}40%{transform:translateX(-5px);filter:brightness(1.8)}60%{transform:translateX(4px)}}
.lunge{animation:lunge .35s}
@keyframes lunge{50%{transform:translate(18px,-10px)}}
.float{position:absolute;font:800 22px var(--serif);color:var(--red);pointer-events:none;animation:up 1s forwards}
.float.heal{color:var(--ok)}
@keyframes up{to{transform:translateY(-34px);opacity:0}}
.gone{opacity:0;transition:opacity .8s,transform .8s;transform:translateY(10px)}
.log{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.log li{display:flex;gap:10px;align-items:center;min-height:44px;padding:6px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:14px}
.log li.wait{background:transparent;border-style:dashed;color:var(--muted)}
.log li.wait .d{color:var(--muted);font-weight:600}
.log .n{width:24px;height:24px;flex-shrink:0;border-radius:12px;background:var(--s2);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
.log li:not(.wait) .n{background:var(--goldF);color:var(--goldT)}
.log .t{flex-grow:1;min-width:0}.log .t small{display:block;color:var(--muted);font-size:12px}
.log .d{font-weight:800;font-variant-numeric:tabular-nums;color:var(--red);white-space:nowrap}
.sp{display:flex;gap:10px;align-items:center;padding:10px 12px;border-radius:14px;border:2px solid var(--goldB);background:var(--goldF);width:100%;font:inherit;color:inherit;text-align:left;cursor:pointer}
.sp[disabled]{border:1px dashed var(--line);background:transparent;color:var(--muted);cursor:default}
.xprow{display:grid;grid-template-columns:78px 1fr 44px;gap:8px;align-items:center;font-size:14px}
.xprow span:last-child{text-align:right;font-weight:700;color:var(--goldT);font-variant-numeric:tabular-nums}
/* Truhe */
.stage{position:relative;height:370px;flex-shrink:0;display:flex;align-items:flex-end;justify-content:center;border-radius:20px;background:radial-gradient(circle at 50% 80%,#FBF1D9,#F3ECDD 70%);overflow:hidden}
.chest{position:relative;width:128px;height:104px;margin-bottom:44px;cursor:pointer;border:0;background:none;padding:0}
.chest .lid{position:absolute;left:0;top:0;transform-origin:50% 100%;transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.chest .body{position:absolute;left:0;top:40px}
.chest.wobble{animation:wob .7s}
@keyframes wob{15%{transform:rotate(-6deg)}30%{transform:rotate(6deg)}45%{transform:rotate(-5deg)}60%{transform:rotate(4deg) translateY(-4px)}80%{transform:translateY(-8px)}}
.chest.open .lid{transform:translateY(-14px) scaleY(.45)}
.beam{position:absolute;pointer-events:none;bottom:118px;left:50%;width:150px;margin-left:-75px;height:0;background:linear-gradient(to top,rgba(255,226,140,.95),rgba(255,240,190,0));transition:height .7s ease .1s;clip-path:polygon(32% 100%,68% 100%,100% 0,0 0)}
.beam.on{height:260px}
.item{position:absolute;pointer-events:none;left:50%;bottom:120px;transform:translate(-50%,40px);opacity:0;transition:transform 1s ease .35s,opacity .6s ease .35s;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center;width:240px}
.item.on{transform:translate(-50%,-40px);opacity:1}
.item b{font:700 20px var(--serif);color:var(--text)}
.rar{font-size:12px;font-weight:700;padding:3px 10px;border-radius:10px;background:#E3F1E8;color:var(--ok);border:1px solid var(--ok)}
.thint{font-size:14px;color:var(--muted);text-align:center;position:absolute;bottom:14px;left:0;right:0}
.loot{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.loot li{display:flex;justify-content:space-between;align-items:center;min-height:40px;border-top:1px solid var(--s2);font-size:15px}
.loot li:first-child{border-top:0}
/* Karte */
.mapwrap{overflow-x:auto;-webkit-overflow-scrolling:touch;border-radius:18px;border:1px solid var(--line);background:var(--card);flex-shrink:0}
.mapwrap svg{display:block}
.nx{cursor:pointer;outline:none}.nx .ring{animation:pulse 1.6s infinite}
.nx.sel .dot{fill:#DCE6F5}
.nx:focus-visible .dot{stroke-width:5}
@keyframes pulse{50%{opacity:.15}}
.legend{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:12px;color:var(--muted)}
.stat{display:flex;gap:10px}.stat .card{flex:1;padding:10px 12px}
.stat small{display:block;font-size:12px;color:var(--muted)}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>

<section class="screen" id="kampf" aria-labelledby="kT">
  <nav class="jump" aria-label="Bildschirme"><a href="#kampf" aria-current="page">Kampf</a><a href="#truhe">Truhe</a><a href="#karte">Karte</a></nav>
  <div class="top"><div><h1 id="kT">Kampf</h1><div class="sub">Dorf · Feld 5 · nach „Push zuhause“</div></div><span class="tag gold" style="margin-left:auto">Einheit beendet</span></div>
  <div class="arena">
    <div class="ground" style="right:4px;top:122px;width:170px;height:34px"></div>
    <div class="ground" style="left:4px;bottom:4px;width:150px;height:30px"></div>
    <div class="plate" id="mPlate"><b>Grauwolf</b> <small>Monster</small><span class="bar" style="margin-top:4px"><i id="mBar" style="width:73%;background:#B83A2C"></i></span><div class="hp"><span>Schwäche: Schultern</span><span id="mHp">190/260</span></div></div>
    <div id="wolf">${pix(WOLF, 5, 'Grauwolf')}</div>
    <div id="me">${knappe}</div>
    <div class="plate" id="pPlate"><b>Zauberer</b> <small>Knappe · Lv 6</small><span class="bar" style="margin-top:4px"><i id="pBar" style="width:90%;background:#2E7D4F"></i></span><div class="hp"><span>Training: +30 %</span><span id="pHp">144/160</span></div></div>
  </div>

  <div id="phaseRounds">
    <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px"><h2>Jede Übung ist eine Runde</h2><span class="sub" id="rCount">0 / 5</span></div>
    <ol class="log">
      ${ROUNDS.map((r, i) => `<li class="wait" id="r${i}"><span class="n">${i + 1}</span><span class="t">${r[0]}<small>${r[1]} · ${r[2]}${r[5] ? ' · ' + r[5] : ''}</small></span><span class="d">${r[4] ? `<span style="color:var(--ok)">+${r[4]}</span> ` : ''}−${r[3]}</span></li>`).join('\n      ')}
    </ol>
  </div>

  <div id="phaseSpecial" class="hide" style="flex-direction:column;gap:8px">
    <h2>Spezialattacke einsetzen <span style="font-weight:400;color:var(--muted);font-size:13px">· eine pro Einheit</span></h2>
    <button type="button" class="sp" id="meteor"><span class="tag gold">geladen</span><span style="flex-grow:1"><b>Meteor</b><br><small style="color:var(--muted)">Magier · Ast HSPU · großer Feuerschaden</small></span><b style="color:var(--red)">−80</b></button>
    <button type="button" class="sp" disabled><span class="tag">nicht frei</span><span style="flex-grow:1"><b>Schwebender Blitz</b><br><small>Planche · Siegel 2 noch verschlossen</small></span></button>
    <div class="sub">Grauwolf hat noch <b id="left">26</b> Lebenspunkte.</div>
  </div>

  <div id="phaseWin" class="hide card" style="flex-direction:column;gap:8px;border:2px solid var(--goldB);background:var(--goldF)">
    <div style="display:flex;align-items:baseline;justify-content:space-between"><h1 style="font-size:22px">Sieg!</h1><span style="font-size:13px;color:var(--goldT);font-weight:700">Holztruhe · ein Feld weiter</span></div>
    <div class="xprow"><span>Spieler</span><span class="bar"><i class="xp" data-w="82" style="width:40%;background:var(--acc)"></i></span><span>+210</span></div>
    <div class="xprow"><span>Magier</span><span class="bar"><i class="xp" data-w="64" style="width:20%;background:var(--goldB)"></i></span><span>+120</span></div>
    <div class="xprow"><span>Ritter</span><span class="bar"><i class="xp" data-w="47" style="width:38%;background:var(--goldB)"></i></span><span>+30</span></div>
    <div class="xprow"><span>Bogensch.</span><span class="bar"><i class="xp" data-w="52" style="width:30%;background:var(--goldB)"></i></span><span>+35</span></div>
    <div class="xprow"><span>Mönch</span><span class="bar"><i class="xp" data-w="50" style="width:44%;background:var(--goldB)"></i></span><span>+15</span></div>
  </div>

  <div class="foot">
    <button type="button" class="btn" id="kBtn">Runde 1 kämpfen</button>
    <button type="button" class="btn2" id="kSkip">Überspringen, nur Ergebnis</button>
  </div>
</section>

<section class="screen" id="truhe" aria-labelledby="tT">
  <nav class="jump" aria-label="Bildschirme"><a href="#kampf">Kampf</a><a href="#truhe" aria-current="page">Truhe</a><a href="#karte">Karte</a></nav>
  <div style="text-align:center;display:flex;flex-direction:column;gap:2px;padding-top:6px"><span style="font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.8px">Grauwolf besiegt</span><h1 id="tT">Holztruhe</h1></div>
  <div class="stage">
    <div class="beam" id="beam"></div>
    <button type="button" class="chest" id="chest" aria-label="Truhe öffnen">
      <span class="body">${pix(BODY, 8, '')}</span>
      <span class="lid">${pix(LID, 8, '')}</span>
    </button>
    <div class="item" id="item" aria-live="polite">${pix(AMU, 6, 'Glücksbringer')}<b>Glücksbringer</b><span class="rar">gewöhnlich · + 5 %</span><small style="color:var(--muted)">Platz Amulett</small></div>
    <div class="thint" id="tHint">Tippe auf die Truhe</div>
  </div>
  <div class="card hide" id="lootCard"><h2 style="margin-bottom:4px">Außerdem in der Truhe</h2>
    <ul class="loot"><li><span>Gold</span><b style="color:var(--goldT)">+ 18</b></li><li><span>Wolfsfell <small style="color:var(--muted)">Handelsware</small></span><b>× 1</b></li><li><span>Heiltrank</span><b>× 1</b></li></ul>
  </div>
  <div class="foot hide" id="tFoot">
    <button type="button" class="btn" id="equip">Anlegen</button>
    <a class="btn2" href="#karte">In den Rucksack, weiter zur Karte</a>
  </div>
</section>

<section class="screen" id="karte" aria-labelledby="mT">
  <nav class="jump" aria-label="Bildschirme"><a href="#kampf">Kampf</a><a href="#truhe">Truhe</a><a href="#karte" aria-current="page">Karte</a></nav>
  <div class="top"><div><h1 id="mT">Dorf</h1><div class="sub">Region 1 von 8 · Woche 2 von etwa 4</div></div><span class="tag" style="margin-left:auto">5 / ~10 Kämpfe</span></div>
  <div class="stat">
    <div class="card"><small>Lebenspunkte</small><b>150 / 160</b><span class="bar" style="margin-top:4px;height:6px"><i style="width:94%;background:var(--ok)"></i></span></div>
    <div class="card"><small>Wachfeuer</small><b>3 Wochen</b> <span style="color:var(--goldT);font-size:13px">+ 15 %</span></div>
  </div>
  <div class="mapwrap" id="mapwrap">${mapSvg()}</div>
  <div class="legend"><span>gold = besucht</span><span style="color:var(--softT)">blau = jetzt wählbar</span><span>gestrichelt = noch offen</span><span>seitlich wischen</span></div>
  <div class="card" style="display:flex;flex-direction:column;gap:4px;border:2px solid var(--acc)">
    <span style="font-size:12px;font-weight:700;color:var(--softT);text-transform:uppercase;letter-spacing:.6px">Nächstes Feld wählen</span>
    <b id="pT" style="font:700 18px var(--serif);color:var(--red)">Tippe ein blaues Feld</b>
    <span id="pD" style="font-size:14px">Drei Wege führen weiter. Das Monster dort greift nur an, wenn ein geplantes Training ausfällt.</span>
    <span id="pM" class="sub"></span>
  </div>
  <div class="foot"><button type="button" class="btn" id="go" disabled>Hierhin reisen</button></div>
</section>

<script>
(function(){
  var ROUNDS=${JSON.stringify(ROUNDS)};
  var INFO=${JSON.stringify(INFO)};
  function $(id){return document.getElementById(id)}
  function show(){var h=(location.hash||'#kampf').slice(1);if(!$(h))h='kampf';document.querySelectorAll('.screen').forEach(function(s){s.classList.toggle('on',s.id===h)});window.scrollTo(0,0);if(h==='karte')$('mapwrap').scrollLeft=170}
  window.addEventListener('hashchange',show);show();
  function unhide(id){var e=$(id);e.classList.remove('hide');if(e.style.flexDirection)e.style.display='flex'}

  // Kampf
  var mHp=190,mMax=260,pHp=144,pMax=160,round=0,phase='rounds';
  function upd(){$('mBar').style.width=(Math.max(0,mHp)/mMax*100)+'%';$('mHp').textContent=Math.max(0,mHp)+'/'+mMax;$('pBar').style.width=(pHp/pMax*100)+'%';$('pHp').textContent=pHp+'/'+pMax;$('left').textContent=Math.max(0,mHp)}
  function pop(txt,heal,onMe){var f=document.createElement('span');f.className='float'+(heal?' heal':'');f.textContent=txt;f.style.left=onMe?'80px':'250px';f.style.top=onMe?'150px':'60px';document.querySelector('.arena').appendChild(f);setTimeout(function(){f.remove()},1000)}
  function anim(el,c){el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
  function hit(dmg,heal){anim($('me'),'lunge');setTimeout(function(){mHp-=dmg;if(heal)pHp=Math.min(pMax,pHp+heal);anim($('wolf'),'hit');pop('−'+dmg,false,false);if(heal)pop('+'+heal,true,true);upd()},180)}
  function win(){phase='win';$('wolf').classList.add('gone');$('phaseSpecial').classList.add('hide');$('phaseRounds').classList.add('hide');unhide('phaseWin');$('kBtn').textContent='Truhe öffnen';$('kSkip').classList.add('hide');setTimeout(function(){document.querySelectorAll('.xp').forEach(function(b){b.style.width=b.dataset.w+'%'})},300)}
  $('kBtn').onclick=function(){
    if(phase==='rounds'){var r=ROUNDS[round];hit(r[3],r[4]);$('r'+round).classList.remove('wait');round++;$('rCount').textContent=round+' / 5';
      if(round<5)this.textContent='Runde '+(round+1)+' kämpfen';else{phase='special';var b=this;b.disabled=true;setTimeout(function(){$('phaseRounds').classList.add('hide');unhide('phaseSpecial');b.disabled=false;b.textContent='Meteor einsetzen'},800)}}
    else if(phase==='special'){$('meteor').click()}
    else if(phase==='win'){location.hash='#truhe'}
  };
  $('meteor').onclick=function(){if(phase!=='special')return;phase='busy';hit(80,0);setTimeout(win,900)};
  $('kSkip').onclick=function(){mHp=0;pHp=150;upd();win()};

  // Truhe
  var opened=false;
  $('chest').onclick=function(){if(opened)return;opened=true;var c=this;c.classList.add('wobble');$('tHint').textContent='';
    setTimeout(function(){c.classList.remove('wobble');c.classList.add('open');$('beam').classList.add('on');$('item').classList.add('on')},700);
    setTimeout(function(){unhide('lootCard');unhide('tFoot')},1700)};
  $('equip').onclick=function(){this.textContent='Angelegt ✓';this.disabled=true;setTimeout(function(){location.hash='#karte'},700)};

  // Karte
  document.querySelectorAll('.nx').forEach(function(g){
    function pick(){document.querySelectorAll('.nx').forEach(function(x){x.classList.remove('sel')});g.classList.add('sel');var i=INFO[g.getAttribute('data-i')];$('pT').textContent=i[0];$('pD').textContent=i[1];$('pM').textContent=i[2];$('go').disabled=false;$('go').textContent=g.getAttribute('data-i')==='7'?'Ans Lagerfeuer':'Hierhin reisen'}
    g.addEventListener('click',pick);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})});
  $('go').onclick=function(){this.textContent='Unterwegs …';this.disabled=true};
})();
</script>
</body>
</html>
`;
fs.writeFileSync(OUT, html);
console.log('geschrieben:', OUT, html.length, 'Zeichen');
