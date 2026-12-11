// node png2.js out.png  -> Reihe 1: alte A-Entwürfe, Reihe 2: aus Ebenen zusammengesetzt, Reihe 3: Mischungen
var zlib = require('zlib'), fs = require('fs');
var T = require('./teile.js'), alt = require('./figuren.js');
var S = 6, GAP = 2, BG = [0xF3, 0xEC, 0xDD];
function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
function altRaster(id) { var o = alt.raster(alt.FIGUREN[id].draw), c = alt.FIGUREN[id].farben; return o.map(function (r) { return r.map(function (k) { return k === '.' ? null : c[k]; }); }); }
var st = {}; T.STAENDE.forEach(function (s) { st[s.id] = s.teile; });
function mix(basis, extra) { var o = {}; Object.keys(st[basis]).forEach(function (k) { o[k] = st[basis][k]; }); Object.keys(extra).forEach(function (k) { o[k] = extra[k]; }); return T.figur(o); }
var reihen = [
  [altRaster('bauer'), altRaster('freibauer'), altRaster('knappe'), altRaster('waffentraeger'), null],
  [T.figur(st.bauer), T.figur(st.freibauer), T.figur(st.knappe), T.figur(st.waffentraeger), T.figur({})],
  [mix('bauer', { kopf: 'eisenhut' }), mix('freibauer', { kopf: null, nebenhand: 'faustschild' }), mix('knappe', { kopf: 'gugel', waffe: 'mistgabel' }), mix('waffentraeger', { nebenhand: null, oberkoerper: 'tunika' }), T.figur({ waffe: 'schwert', hose: 'beinlinge' })]
];
var Wt = 5 * (32 + GAP) + GAP, Ht = reihen.length * (40 + GAP) + GAP;
var pix = []; for (var y = 0; y < Ht; y++) { pix.push([]); for (var x = 0; x < Wt; x++) pix[y].push(BG); }
reihen.forEach(function (r, ry) { r.forEach(function (o, n) { if (!o) return; for (var y = 0; y < 40; y++) for (var x = 0; x < 32; x++) if (o[y][x]) pix[ry * (40 + GAP) + y + GAP][n * (32 + GAP) + x + GAP] = hex(o[y][x]); }); });
var w = Wt * S, h = Ht * S, raw = Buffer.alloc((w * 3 + 1) * h);
for (var Y = 0; Y < h; Y++) { raw[Y * (w * 3 + 1)] = 0; for (var X = 0; X < w; X++) { var p = pix[(Y / S) | 0][(X / S) | 0], i = Y * (w * 3 + 1) + 1 + X * 3; raw[i] = p[0]; raw[i + 1] = p[1]; raw[i + 2] = p[2]; } }
function crc32(b) { var c, crc = -1; for (var n = 0; n < b.length; n++) { c = (crc ^ b[n]) & 255; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return (crc ^ -1) >>> 0; }
function chunk(t, d) { var l = Buffer.alloc(4); l.writeUInt32BE(d.length); var td = Buffer.concat([Buffer.from(t), d]); var c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
var ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(process.argv[2], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log('ok');
