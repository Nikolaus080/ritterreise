// Vorschau für die neuen dritten Titel (titel3_*.js): node titel3_vorschau.js <klasse|alle> <out.png> [faktor]
// Je Klasse eine Reihe: Titel 1, Titel 2, NEU, dann die bisherigen Titel 3 und 4.
var fs = require('fs'), vm = require('vm'), zlib = require('zlib');
function src(n) { return fs.readFileSync(__dirname + '/' + n, 'utf8').replace(/\nif \(typeof module[\s\S]*$/, ''); }
var neu = fs.readdirSync(__dirname).filter(function (n) { return /^titel3_(paladin|assassine|bogen_a|ritter|magier|moench)\.js$/.test(n); }).sort();
var ctx = { document: { getElementById: function () { return null; } }, console: console };
vm.createContext(ctx);
vm.runInContext(['teile.js', 'klassen.js', 'titel.js'].concat(neu, 'titel3_sets.js').map(src).join('\n') + '\n;this.A = { TITEL_SETS: TITEL_SETS, TITEL3_SETS: TITEL3_SETS, figur: figur };', ctx);
var A = ctx.A, wahl = process.argv[2], S = +process.argv[4] || 6, GAP = 3, BG = '#F3ECDD';
var reihen = A.TITEL3_SETS.filter(function (n) { return wahl === 'alle' || n.klasse === wahl; }).map(function (n) {
  var t = A.TITEL_SETS.filter(function (r) { return r.klasse === n.klasse; })[0].titel;
  var v = n.klasse === 'assassine' ? [t[1], t[0]] : [t[0], t[1]]; // Skilltree: Assassine ist dort Titel 1, Schattenläufer Titel 2
  return [v[0], v[1], n, t[2], t[3]].map(function (x) { return A.figur(x.teile); });
});
if (!reihen.length) throw new Error('Kein neues Set für ' + wahl);
var FH = reihen[0][0].length, FW = reihen[0][0][0].length, W = 5 * (FW + GAP) + GAP, H = reihen.length * (FH + GAP) + GAP, pix = [];
for (var i = 0; i < W * H; i++) pix.push(BG);
reihen.forEach(function (r, ry) { r.forEach(function (o, n) {
  o.forEach(function (z, y) { z.forEach(function (c, x) { if (c) pix[(ry * (FH + GAP) + GAP + y) * W + n * (FW + GAP) + GAP + x] = c; }); });
}); });
var w = W * S, h = H * S, raw = Buffer.alloc((w * 3 + 1) * h);
for (var Y = 0; Y < h; Y++) for (var X = 0; X < w; X++) raw.writeUIntBE(parseInt(pix[((Y / S) | 0) * W + ((X / S) | 0)].slice(1), 16), Y * (w * 3 + 1) + 1 + X * 3, 3);
function chunk(t, d) { var l = Buffer.alloc(4), td = Buffer.concat([Buffer.from(t), d]), c = Buffer.alloc(4); l.writeUInt32BE(d.length); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
function crc32(b) { var c, crc = -1; for (var n = 0; n < b.length; n++) { c = (crc ^ b[n]) & 255; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return (crc ^ -1) >>> 0; }
var ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(process.argv[3], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log(reihen.length + ' Klasse(n), ' + w + ' × ' + h);
