// node png.js out.png bauer freibauer ...  -> Figuren nebeneinander, 8-fach skaliert
var zlib = require('zlib'), fs = require('fs');
var lib = require('./figuren.js');
var args = process.argv.slice(2), out = args.shift(), ids = args, S = 8, GAP = 2;
function hex(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
var Wt = ids.length * (32 + GAP) + GAP, Ht = 40 + 2 * GAP;
var pix = []; for (var y = 0; y < Ht; y++) { pix.push([]); for (var x = 0; x < Wt; x++) pix[y].push(hex('#F3ECDD')); }
ids.forEach(function (id, n) {
  var o = lib.raster(lib.FIGUREN[id].draw), c = lib.FIGUREN[id].farben;
  for (var y = 0; y < 40; y++) for (var x = 0; x < 32; x++) if (o[y][x] !== '.') {
    if (!c[o[y][x]]) throw new Error(id + ' Farbe ' + o[y][x]);
    pix[y + GAP][x + GAP + n * (32 + GAP)] = hex(c[o[y][x]]);
  }
});
var w = Wt * S, h = Ht * S, raw = Buffer.alloc((w * 3 + 1) * h);
for (var Y = 0; Y < h; Y++) { raw[Y * (w * 3 + 1)] = 0; for (var X = 0; X < w; X++) { var p = pix[(Y / S) | 0][(X / S) | 0], i = Y * (w * 3 + 1) + 1 + X * 3; raw[i] = p[0]; raw[i + 1] = p[1]; raw[i + 2] = p[2]; } }
function crc32(b) { var c, crc = -1; for (var n = 0; n < b.length; n++) { c = (crc ^ b[n]) & 255; for (var k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; crc = (crc >>> 8) ^ c; } return (crc ^ -1) >>> 0; }
function chunk(t, d) { var l = Buffer.alloc(4); l.writeUInt32BE(d.length); var td = Buffer.concat([Buffer.from(t), d]); var c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([l, td, c]); }
var ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
fs.writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]));
console.log('ok', out);
