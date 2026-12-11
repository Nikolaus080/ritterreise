// node png3.js out.png monster|items  -> alle Monster bzw. Items nebeneinander (Faktor 6 bzw. 8)
var zlib = require('zlib'), fs = require('fs');
var T = require('./teile.js'), M = require('./monster.js');
var art = process.argv[3], liste = art === 'items' ? M.ITEMS : M.MONSTER, S = art === 'items' ? 8 : 6, GAP = 2, BG = [0xF3, 0xEC, 0xDD];
function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
var bilder = liste.map(function (m) { return T.zeichne([m], false, m.W, m.H); });
var Wt = GAP, Ht = 0; bilder.forEach(function (o) { Wt += o[0].length + GAP; Ht = Math.max(Ht, o.length); }); Ht += 2 * GAP;
var pix = []; for (var y = 0; y < Ht; y++) { pix.push([]); for (var x = 0; x < Wt; x++) pix[y].push(BG); }
var ox = GAP; bilder.forEach(function (o) { var oy = Ht - GAP - o.length; for (var y = 0; y < o.length; y++) for (var x = 0; x < o[0].length; x++) if (o[y][x]) pix[oy + y][ox + x] = hex(o[y][x]); ox += o[0].length + GAP; });
var w = Wt * S, h = Ht * S, raw = Buffer.alloc((w * 3 + 1) * h);
for (var Y = 0; Y < h; Y++) { raw[Y * (w * 3 + 1)] = 0; for (var X = 0; X < w; X++) { var p = pix[(Y / S) | 0][(X / S) | 0], i = Y * (w * 3 + 1) + 1 + X * 3; raw[i] = p[0]; raw[i + 1] = p[1]; raw[i + 2] = p[2]; } }
function crc32(b) { var c, crc = -1; for (var n = 0; n < b.length; n++) { c = (crc ^ b[n]) & 255; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return (crc ^ -1) >>> 0; }
function chunk(t, d) { var l = Buffer.alloc(4); l.writeUInt32BE(d.length); var td = Buffer.concat([Buffer.from(t), d]); var c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
var ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(process.argv[2], Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log('ok', liste.length);
