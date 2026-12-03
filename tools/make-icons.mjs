// Erzeugt die App-Icons (eigener Pixel-Stil, keine fremden Grafiken).
// Aufruf: node tools/make-icons.mjs
import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../icons/', import.meta.url));
mkdirSync(out, { recursive: true });

// 16 × 16 Topfhelm mit Feder.
const ART = [
  '................',
  '..........GG....',
  '.........gGg....',
  '........gGg.....',
  '.....oooGoo.....',
  '....ollllllo....',
  '...ollllllllo...',
  '...ollllllllo...',
  '...okkkkkkkko...',
  '...olllmmlllo...',
  '...olllmmlllo...',
  '...olklmmlklo...',
  '...olllmmlllo...',
  '....ollmmllo....',
  '.....oooooo.....',
  '................',
];

// Farben aus dem Design „Pergament“ (PROJEKTPLAN Abschnitt 1).
const COLORS = {
  g: [0x8e, 0x2f, 0x2a], // Feder dunkel (Logo-Rot)
  G: [0xb8, 0x3a, 0x2c], // Feder hell
  l: [0xdd, 0xe2, 0xea], // Stahl hell
  m: [0x9a, 0xa3, 0xb2], // Stahl mittel
  o: [0x2a, 0x21, 0x18], // dunkle Kontur
  k: [0x2a, 0x21, 0x18], // Sehschlitz
};
const BG = [0xf3, 0xec, 0xdd];

function crc32(buf) {
  let c;
  const table = crc32.table ??= Array.from({ length: 256 }, (_, n) => {
    c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  let crc = 0xffffffff;
  for (const b of buf) crc = table[(crc ^ b) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function png(size, scale) {
  const cell = Math.floor((size * scale) / 16);
  const off = Math.floor((size - cell * 16) / 2);
  const raw = Buffer.alloc((size * 3 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 3 + 1)] = 0; // Filter: keiner
    for (let x = 0; x < size; x++) {
      const gx = Math.floor((x - off) / cell);
      const gy = Math.floor((y - off) / cell);
      const ch = gx >= 0 && gx < 16 && gy >= 0 && gy < 16 ? ART[gy][gx] : '.';
      const [r, g, b] = COLORS[ch] ?? BG;
      const i = y * (size * 3 + 1) + 1 + x * 3;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // Bittiefe
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function svg() {
  const hex = (c) => `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  const rects = [];
  ART.forEach((row, y) => {
    let x = 0;
    while (x < 16) {
      const ch = row[x];
      let w = 1;
      while (x + w < 16 && row[x + w] === ch) w++;
      if (COLORS[ch]) rects.push(`<rect x="${x}" y="${y}" width="${w}" height="1" fill="${hex(COLORS[ch])}"/>`);
      x += w;
    }
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges"><rect width="16" height="16" rx="3" fill="${hex(BG)}"/>${rects.join('')}</svg>\n`;
}

writeFileSync(out + 'apple-touch-icon.png', png(180, 0.8));
writeFileSync(out + 'icon-192.png', png(192, 0.8));
writeFileSync(out + 'icon-512.png', png(512, 0.8));
writeFileSync(out + 'icon-maskable-512.png', png(512, 0.6));
writeFileSync(out + 'icon.svg', svg());
console.log('Icons geschrieben nach', out);
