// Pixel-Landschaften je Region für die Kampfbühne, dazu ein Turnierplatz. Alles wird gerechnet, keine Bilddateien.
// paintScenery zeichnet einmal in ein Canvas, ambient liefert die bewegten Teilchen (Schnee, Glut, Blätter …).

export function rand(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tools(ctx, W, H, seed) {
  const r = rand(seed);
  const f = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const T = {
    W, H, r, f,
    /** Himmel in Bändern mit gepunkteten Übergängen */
    sky(cols, h) {
      const n = cols.length;
      const bh = h / n;
      cols.forEach((c, i) => f(0, i * bh, W, bh + 1, c));
      for (let i = 1; i < n; i++) {
        const y = Math.round(i * bh);
        for (let x = 0; x < W; x++) {
          if (x % 2) f(x, y - 1, 1, 1, cols[i]); else f(x, y, 1, 1, cols[i - 1]);
          if (x % 4 === 0) f(x, y - 3, 1, 1, cols[i]);
          if (x % 4 === 2) f(x, y + 2, 1, 1, cols[i - 1]);
        }
      }
    },
    /** Höhenzug: base = Grundlinie, amp = Höhe */
    ridge(base, amp, c, light, { step = 9, rough = 1, bottom = H } = {}) {
      const pts = [];
      for (let i = 0; i <= Math.ceil(W / step) + 1; i++) pts.push(base - amp * (0.25 + 0.75 * r()));
      const top = [];
      for (let x = 0; x < W; x++) {
        const i = Math.floor(x / step);
        const k = (x % step) / step;
        top.push(Math.round(pts[i] + (pts[i + 1] - pts[i]) * k + (rough ? (r() - 0.5) * rough : 0)));
      }
      top.forEach((y, x) => { f(x, y, 1, bottom - y, c); if (light && (x === 0 || top[x - 1] >= y)) f(x, y, 1, 2, light); });
      return top;
    },
    hills(base, amp, c, light, len = 60) {
      const p = r() * 9;
      for (let x = 0; x < W; x++) {
        const y = Math.round(base - amp * (0.5 + 0.5 * Math.sin(x / len * 6.28 + p)) - amp * 0.3 * Math.sin(x / len * 14 + p * 2));
        f(x, y, 1, H - y, c);
        if (light) f(x, y, 1, 1, light);
      }
    },
    /** Boden mit Tupfen, vorn gröber als hinten */
    ground(y0, base, dark, light, n = 1) {
      f(0, y0, W, H - y0, base);
      f(0, y0, W, 1, light);
      const m = Math.round((W * (H - y0)) / 26 * n);
      for (let i = 0; i < m; i++) {
        const y = y0 + 1 + Math.floor((H - y0 - 1) * Math.sqrt(r()));
        const w = 1 + Math.floor(((y - y0) / (H - y0)) * 4 * r());
        f(r() * W, y, w, 1, r() < 0.55 ? dark : light);
      }
    },
    circle(cx, cy, rad, c) { for (let y = -rad; y <= rad; y++) { const w = Math.round(Math.sqrt(rad * rad - y * y)); f(cx - w, cy + y, 2 * w, 1, c); } },
    tri(cx, top, bottom, half, c, shade) {
      for (let y = top; y <= bottom; y++) { const w = Math.round(half * (y - top) / (bottom - top)); f(cx - w, y, 2 * w + 1, 1, c); if (shade) f(cx, y, w + 1, 1, shade); }
    },
    cloud(x, y, w, c, d) { f(x + 2, y, w - 6, 2, c); f(x, y + 2, w, 3, c); f(x + 3, y + 5, w - 5, 1, d); f(x + w * 0.3, y - 2, w * 0.35, 2, c); },
  };
  return T;
}

// ---------- Unterwelt: gemeinsame Maße für Bild und Bewegung ----------
const swirls = (W) => [{ x: Math.round(W * 0.2), y: 17, r: 19, v: 0.55, big: false }, { x: Math.round(W * 0.56), y: 22, r: 27, v: 0.62, big: true }, { x: Math.round(W * 0.83), y: 13, r: 14, v: 0.5, big: false }];
/** Obere und untere Wasserlinie des Styx. */
const styx = (H) => [Math.round(H * 0.6) - 4, Math.round(H * 0.725)];
const SKULL = ['.#####.', '#######', '#oo#oo#', '#oo#oo#', '###o###', '.#####.', '.#.#.#.'];
const SKULL_BIG = ['..#######..', '.#########.', '###########', '#ooo###ooo#', '#ooo###ooo#', '#ooo###ooo#', '####.o.####', '.###ooo###.', '..#######..', '..#.#.#.#..', '..#.#.#.#..'];
function skull(f, cx, cy, big) {
  const rows = big ? SKULL_BIG : SKULL;
  const [x0, y0] = [cx - (rows[0].length >> 1), cy - (rows.length >> 1)];
  rows.forEach((row, j) => [...row].forEach((c, i) => { if (c !== '.') f(x0 + i, y0 + j, 1, 1, c === 'o' ? '#061014' : j < 2 ? '#86A8A2' : j < rows.length - 3 ? '#5F827F' : '#3A5A5A'); }));
}
// Charon im Kahn: K Umriss, M/m Mantel, H Schädel, W/w Holz, S Stange, L Laterne, G/g verstorbene Seele
const BOAT = [
  '.......................S......',
  '..................KKK..S......',
  '.................KMMMK.S......',
  '................KMMMMMKS......',
  '................KMHHMMKS......',
  '................KMHKMMKS......',
  '..LL............KMHHMMKS......',
  '.LLLL...........KMMMMMHS......',
  '..LL.....GG.....KMmMMMHS......',
  '..K.....GGGG....KMmMMMKS......',
  'KKK.....GKGG....KMmMMMKS......',
  'KWK.....gGGG...KMMmMMMKS...KKK',
  'KWWK....gGGGG..KMMmMMMMK..KWWK',
  '.KWWKKKKgGGGGKKKMMmMMMMKKKKWK.',
  '.KwWWWWWWWWWWWWWWWWWWWWWWWWwK.',
  '..KwWwwWWwwwWWWwwWWWwwwWWwwK..',
  '...KKwwwwwwwwwwwwwwwwwwwwKK...',
  '.....KKKKKKKKKKKKKKKKKKKK.....',
];
const BOAT_COL = { K: '#05090C', M: '#243039', m: '#3A4C57', H: '#D9E6D6', W: '#7A5A3C', w: '#4E3826', S: '#9A7A52', L: '#FFC24A', G: '#8FB8B0', g: '#557F7C' };

/** Weiche Nebelschwade: übereinander gelegte, durchscheinende Ellipsen ohne harte Kante. */
function puff(f, cx, cy, rx, ry, alpha) {
  const c = `rgba(112,150,150,${alpha})`;
  for (const k of [1, 0.72, 0.42]) {
    const h = Math.max(1, Math.round(ry * k));
    for (let j = -h; j <= h; j++) {
      const w = Math.round(rx * k * Math.sqrt(1 - (j / (h + 0.5)) ** 2) + 1.5 * Math.sin(j * 1.9 + rx));
      if (w > 0) f(cx - w + Math.round(2 * Math.sin(j * 1.3)), cy + j, 2 * w, 1, c);
    }
  }
}

/** Bewegte Teile der Landschaft, je Bild über den Hintergrund gezeichnet. t = Ticks. */
export function live(id, f, W, H, t) {
  if (id !== 'unterwelt') return;
  const horizon = Math.round(H * 0.6) - 5;
  // Nebelschwaden kreisen träge um die Schädel und verdecken sie teilweise
  swirls(W).forEach((s, n) => {
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + (n % 2 ? -1 : 1) * t * 0.007 + n;
      const far = s.r * (0.55 + 0.3 * Math.sin(i * 2.3 + t * 0.011));
      puff(f, s.x + Math.cos(a) * far * 1.25, s.y + Math.sin(a) * far * 0.6, s.r * (0.5 + 0.12 * (i % 3)), s.r * 0.24, 0.075);
    }
  });
  // Nebelbänke ziehen über Horizont und Wasser
  for (let i = 0; i < 9; i++) {
    const w = 24 + (i % 4) * 9;
    const span = W + 2 * w;
    const x = ((i * 61 + t * (0.05 + 0.025 * (i % 3))) % span) - w;
    puff(f, x, horizon - 7 + (i % 5) * 4 + 1.5 * Math.sin(t * 0.02 + i), w, 4 + (i % 3) * 1.5, 0.06);
  }
  // Strömung
  const [y0, y1] = styx(H);
  for (let i = 0; i < 34; i++) {
    const y = y0 + 1 + ((i * 7) % (y1 - y0 - 3));
    const depth = (y - y0) / (y1 - y0);
    const x = W + 8 - ((i * 53 + t * (0.12 + 0.25 * depth)) % (W + 16));
    f(x, y, 2 + Math.round(depth * 5), 1, i % 3 ? '#16393F' : '#2B5C60');
  }
  // Kahn: treibt nach links, wippt, Spiegelbild und Kielwasser
  const w = BOAT[0].length;
  const span = W + w + 30;
  const x = Math.round(W + 15 - ((t * 0.17 + (W + w) / 2 + 15) % span));
  const y = y1 - 4 + (Math.sin(t / 14) > 0.3 ? 1 : 0);
  const glow = (t >> 2) % 3;
  f(x - 1 - glow, y - 10, 5 + 2 * glow, 1, 'rgba(255,194,74,.25)');
  f(x, y - 13 - glow, 3, 5 + 2 * glow, 'rgba(255,194,74,.22)');
  BOAT.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] !== '.') f(x + i, y - BOAT.length + 1 + j, 1, 1, BOAT_COL[row[i]]); });
  for (let i = 0; i < 4; i++) f(x + 4 + i, y + 1 + (i & 1), w - 8 - 2 * i, 1, 'rgba(5,9,12,.45)');
  f(x + 1, y + 1, 4 + glow, 1, '#FFC24A');
  for (let i = 0; i < 3; i++) f(x + w + i * 5 + ((t >> 3) % 4), y - (i & 1), 4 - i, 1, '#2B5C60');
}

const S = {
  dorf(T, g) {
    T.sky(['#7FBCE6', '#9CCDEB', '#BFE0EE', '#E4EFE2'], g);
    T.circle(T.W * 0.82, 14, 6, '#FFF3C4');
    T.cloud(T.W * 0.12, 12, 26, '#F6FBFC', '#D3E6EE'); T.cloud(T.W * 0.5, 8, 20, '#F6FBFC', '#D3E6EE');
    T.hills(g - 6, 12, '#9CC08A', '#AFCF9A', 90); T.hills(g - 2, 8, '#7FAE62', '#93C074', 60);
    const house = (x, w, h, roof) => {
      const y = g + 1;
      T.f(x, y - h, w, h, '#EADFC4'); T.f(x + w - 3, y - h, 3, h, '#CDBE9C');
      T.f(x, y - h, 1, h, '#6B4423'); T.f(x + w - 1, y - h, 1, h, '#6B4423'); T.f(x + (w >> 1), y - h, 1, h, '#6B4423'); T.f(x, y - (h >> 1), w, 1, '#6B4423');
      for (let i = 0; i < 9; i++) { T.f(x - 3 + i * 0.9, y - h - i, w + 6 - i * 1.8, 1, i % 3 === 2 ? '#6E2A22' : roof); }
      T.f(x + 3, y - 7, 4, 7, '#4A2E18'); T.f(x + w - 8, y - h + 3, 4, 3, '#F6D98A'); T.f(x + w - 6, y - h + 3, 1, 3, '#6B4423');
      T.f(x + w - 6, y - h - 12, 3, 6, '#8B8578');
    };
    house(T.W * 0.06, 24, 14, '#9E4A32'); house(T.W * 0.42, 20, 12, '#A8693A'); house(T.W * 0.78, 26, 15, '#9E4A32');
    T.ground(g, '#7DB054', '#5F9440', '#93C468');
    for (let x = 2; x < T.W; x += 9) { T.f(x, g - 4, 2, 7, '#8A6440'); T.f(x, g - 4, 1, 7, '#A98158'); }
    T.f(0, g - 2, T.W, 1, '#A98158'); T.f(0, g + 1, T.W, 1, '#8A6440');
    T.path = ['#C9A874', '#B08F5C', '#DBBE8E'];
  },
  wald(T, g) {
    T.sky(['#5E9A86', '#86B79A', '#B5D6A8', '#DCEBBE'], g);
    T.hills(g - 8, 14, '#6F9E78', null, 40);
    const trunk = (x, w, c, d, top = 0) => { T.f(x, top, w, g - top + 3, c); T.f(x + w - Math.max(1, w >> 1), top, Math.max(1, w >> 1), g - top + 3, d); T.f(x - 1, g, w + 2, 3, c); };
    for (let i = 0; i < T.W / 9; i++) trunk(i * 9 + T.r() * 6, 2, '#5B7F5E', '#4E7054');
    for (let i = 0; i < T.W / 22; i++) trunk(i * 22 + T.r() * 12, 5, '#4F4A34', '#3B3828');
    for (let i = 0; i < T.W * 1.6; i++) { const x = T.r() * T.W, y = Math.pow(T.r(), 1.6) * 26; T.f(x - 3, y, 7 - (y >> 3), 3, ['#2F5A34', '#3B6B3A', '#4A7F42', '#264A2C'][i & 3]); }
    for (let k = 0; k < 3; k++) { const x0 = T.W * (0.2 + 0.28 * k); for (let y = 18; y < g; y += 1) if (y % 2) T.f(x0 - y * 0.35, y, 6, 1, 'rgba(255,250,200,.16)'); }
    T.ground(g, '#56783A', '#41602C', '#6E9348');
    for (let i = 0; i < T.W / 7; i++) { const x = T.r() * T.W; T.f(x, g - 3, 1, 4, '#41602C'); T.f(x + 1, g - 5, 1, 6, '#6E9348'); T.f(x + 2, g - 2, 1, 3, '#41602C'); }
    T.path = ['#7E6A44', '#6A5736', '#947E54'];
  },
  gebirge(T, g) {
    T.sky(['#86AEDB', '#A3C3E4', '#C4D9EC', '#E6EEF2'], g);
    T.cloud(T.W * 0.6, 14, 30, '#F6FAFC', '#CFDDE8');
    for (const [cx, top, half, c, s] of [[0.18, 8, 46, '#8FA2B8', '#74879F'], [0.52, 16, 38, '#9BADC0', '#8093A8'], [0.86, 4, 52, '#8598AF', '#6B7E96']]) {
      const X = Math.round(T.W * cx);
      T.tri(X, top, g, half, c, s);
      for (let y = top; y < top + 16; y++) { const w = Math.round(half * (y - top) / (g - top)); const e = y > top + 10 ? Math.floor(T.r() * 4) : 0; T.f(X - w + e, y, w - e, 1, '#F4F8FB'); T.f(X, y, w - e + 1, 1, '#D5E1EB'); }
    }
    T.ridge(g + 2, 16, '#6E7682', '#8A929C', { step: 7, rough: 2 });
    T.ground(g, '#8C8A84', '#706E6A', '#A5A39C');
    for (let i = 0; i < T.W / 16; i++) { const x = T.r() * T.W, y = g + T.r() * 5, w = 3 + T.r() * 5; T.f(x, y - 2, w, 3, '#6A6864'); T.f(x, y - 3, w - 1, 1, '#B8B6AE'); T.f(x + w - 1, y - 2, 1, 3, '#55534F'); }
    T.path = ['#A39C8C', '#878172', '#BBB4A4'];
  },
  suempfe(T, g) {
    T.sky(['#3E4F4A', '#566A58', '#768762', '#A0A872'], g);
    T.circle(T.W * 0.24, 18, 7, '#DDE2A8'); T.circle(T.W * 0.24 + 2, 17, 5, '#EDF0C4');
    T.hills(g - 4, 10, '#4A5C48', null, 50);
    const dead = (x, h, c) => {
      T.f(x, g - h, 3, h + 2, c); T.f(x - 1, g, 5, 2, c);
      for (let k = 0; k < 4; k++) { const y = g - h + 3 + k * 7, s = k % 2 ? 1 : -1; for (let i = 0; i < 9 - k; i++) T.f(x + 1 + s * (i + 1), y - (i >> 1), 1, 1, c); for (let i = 0; i < 4; i++) T.f(x + 1 + s * (5 + (i >> 1)), y - 3 - i, 1, 1, c); if (k < 2) T.f(x + 1 + s * 6, y - 2, 1, 6 + k * 2, '#5E7040'); }
    };
    dead(T.W * 0.1, 42, '#2C352B'); dead(T.W * 0.55, 34, '#364234'); dead(T.W * 0.9, 46, '#2C352B');
    T.ground(g, '#4D5A34', '#3A4628', '#647244');
    for (let i = 0; i < T.W / 28; i++) { const x = T.r() * T.W, y = g + 3 + T.r() * 14, w = 14 + T.r() * 18; T.f(x + 2, y - 1, w - 4, 1, '#2A3A34'); T.f(x, y, w, 2, '#324840'); T.f(x + 2, y + 2, w - 5, 1, '#2A3A34'); T.f(x + 4, y, w / 3, 1, '#6A8A70'); }
    for (let i = 0; i < T.W / 10; i++) { const x = T.r() * T.W; T.f(x, g - 6, 1, 8, '#6E7038'); T.f(x, g - 9, 1, 3, '#5E3E20'); }
    T.path = ['#5C5636', '#4A452A', '#6E6844'];
  },
  drachenburg(T, g) {
    T.sky(['#2E1A38', '#54243F', '#8C3440', '#C9573C', '#EE9A4E'], g);
    T.circle(T.W * 0.7, g - 14, 9, '#FFD98A');
    T.ridge(g, 18, '#4A2238', null, { step: 12 });
    const X = Math.round(T.W * 0.3);
    const wall = '#2A1826', lit = '#FFC85A';
    const tower = (x, w, h) => { T.f(x, g - h, w, h, wall); T.f(x + w - 2, g - h, 2, h, '#1E101C'); for (let i = 0; i < w + 2; i += 3) T.f(x - 1 + i, g - h - 3, 2, 3, wall); T.f(x + (w >> 1), g - h + 5, 1, 3, lit); T.f(x + (w >> 1), g - h + 14, 1, 3, lit); };
    T.f(X - 24, g - 22, 58, 22, wall); for (let i = 0; i < 58; i += 4) T.f(X - 24 + i, g - 25, 2, 3, wall);
    tower(X - 30, 10, 38); tower(X, 13, 52); tower(X + 28, 10, 34);
    T.f(X + 5, g - 62, 1, 8, wall); T.f(X + 6, g - 62, 6, 4, '#C8402E');
    T.f(X - 12, g - 10, 8, 10, '#120A12'); T.f(X - 11, g - 12, 6, 2, '#120A12');
    T.ground(g, '#4A3A40', '#36282E', '#5E4C50');
    for (let k = 0; k < 6; k++) { let x = T.r() * T.W, y = g + 3 + T.r() * 16; for (let i = 0; i < 14; i++) { T.f(x, y, 2, 1, '#FF8A3A'); T.f(x, y + 1, 2, 1, '#8E2F1A'); x += 2; y += Math.round(T.r() * 2 - 1); if (y < g + 2) y = g + 2; } }
    T.path = ['#5C4A4C', '#46363A', '#705C5C'];
  },
  wueste(T, g) {
    T.sky(['#5FB0D8', '#92CBDC', '#CFE2C8', '#F6E2A8'], g);
    T.circle(T.W * 0.16, 14, 8, '#FFF6CF');
    T.tri(Math.round(T.W * 0.62), g - 40, g, 44, '#DDB468', '#B88C48'); T.tri(Math.round(T.W * 0.88), g - 24, g, 26, '#D3A95E', '#AE8242'); T.tri(Math.round(T.W * 0.36), g - 18, g, 20, '#D3A95E', '#AE8242');
    for (let y = g - 36; y < g; y += 4) { const w = Math.round(44 * (y - g + 40) / 40); T.f(T.W * 0.62 - w, y, w, 1, '#CFA458'); }
    T.hills(g + 1, 7, '#E3BC74', '#F2D292', 80);
    T.ground(g, '#E2B96E', '#CC9F54', '#F2D292');
    const pal = (x) => { for (let i = 0; i < 24; i++) T.f(x + Math.round(i * i / 160), g - i, 2, 1, i % 4 ? '#8A6236' : '#6B4926'); const tx = x + 4, ty = g - 24; for (const [dx, dy] of [[-1, 0], [1, 0], [-1, -0.6], [1, -0.6]]) for (let i = 0; i < 10; i++) T.f(tx + dx * i, ty + dy * i + i * i / 14, 2, 2, i & 1 ? '#4E7F3A' : '#6A9E4A'); };
    pal(Math.round(T.W * 0.06)); pal(Math.round(T.W * 0.95));
    T.path = ['#EBC883', '#D6AC62', '#F7DEA6'];
  },
  eislande(T, g) {
    T.sky(['#16294A', '#234670', '#3F719A', '#83B4CC'], g);
    for (let i = 0; i < 26; i++) T.f(T.r() * T.W, T.r() * 30, 1, 1, '#E8F6FF');
    for (let x = 0; x < T.W; x++) { const y = 12 + 5 * Math.sin(x / 17) + 3 * Math.sin(x / 7); T.f(x, y, 1, 8, 'rgba(120,240,190,.30)'); T.f(x, y + 3, 1, 9, 'rgba(120,200,240,.22)'); }
    for (let i = 0; i < 9; i++) { const x = (i + T.r()) * T.W / 9, h = 14 + T.r() * 30; T.tri(Math.round(x), Math.round(g - h), g + 2, 7 + T.r() * 8, '#A9D6EA', '#6FA6C6'); T.f(x - 1, g - h + 5, 1, h * 0.5, '#E8F8FF'); }
    T.ground(g, '#DCEBF2', '#B9D2E0', '#FFFFFF');
    T.path = ['#C6DCE8', '#A9C6D6', '#EAF5FA'];
  },
  // Totenreich am Styx: Schädel im Nebel, Ruinen, fahles Licht am Horizont. Der Kahn kommt aus live().
  unterwelt(T, g) {
    const { W, H, f, r } = T;
    const tone = ['#04070A', '#070F13', '#0A181D', '#0E2329', '#143037', '#1C4046', '#285257', '#37676A', '#4A7D7E'];
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const dot = (x, y, v) => f(x, y, 1, 1, tone[Math.max(0, Math.min(8, Math.floor(v * 8 + bayer[(y & 3) * 4 + (x & 3)] / 16)))]);
    const horizon = g - 5;
    // weiches Rauschen, waagerecht gestreckt: ruhende Nebelschleier
    const grid = Array.from({ length: 900 }, () => r());
    const noise = (x, y) => {
      const [i, j] = [Math.floor(x), Math.floor(y)];
      const e = (k) => k * k * (3 - 2 * k);
      const [u, w] = [e(x - i), e(y - j)];
      const at = (a, b) => grid[(a * 7 + b * 131) % 900];
      return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - w) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * w;
    };
    const mist = (x, y) => 0.65 * noise(x / 17, y / 7) + 0.35 * noise(x / 7 + 40, y / 3.5);
    const swirl = swirls(W);
    for (let y = 0; y <= horizon; y++) {
      for (let x = 0; x < W; x++) {
        const side = Math.abs(x / W - 0.5) * 2;
        let v = 0.1 + 0.24 * (y / horizon) ** 2 - 0.12 * side ** 3;
        v += 0.5 * Math.exp(-(((x - W * 0.5) / (W * 0.2)) ** 2) - ((y - horizon) / 13) ** 2);
        for (const s of swirl) {
          const dx = x - s.x;
          const dy = (y - s.y) * 1.15;
          const d = Math.hypot(dx, dy);
          v += s.v * Math.exp(-((d / s.r) ** 2) * 1.5) * (0.35 + 0.65 * mist(x, y));
        }
        dot(x, y, v + 0.16 * (mist(x + 90, y) - 0.5));
      }
    }
    for (const s of swirl) skull(f, s.x, s.y, s.big);
    // ferne Ruinen im Dunst, davor dunkle Türme mit einzelnen Lichtern
    const ruin = (x, w, h, c, edge, lamp) => {
      for (let i = 0; i < w; i++) { const k = Math.abs(i - w * 0.45) / w; const top = h * (1 - k * 0.9) - r() * h * 0.16; f(x + i, horizon + 1 - top, 1, top + 1, c); f(x + i, horizon + 1 - top, 1, i < w * 0.45 ? 2 : 1, edge); if (i === 0) f(x, horizon + 1 - top, 1, top, edge); else if (r() < 0.5) f(x + i, horizon - top * r() * 0.8, 1, 2, edge); }
      if (lamp) { f(x + (w >> 1), horizon - h * 0.3, 1, 2, '#F0762A'); f(x + (w >> 1), horizon - h * 0.3, 1, 1, '#FFC24A'); }
    };
    for (let i = 0; i < W / 14; i++) ruin(r() * W, 4 + r() * 5, 5 + r() * 9, '#10292E', '#173A3E');
    ruin(W * 0.03, 11, 30, '#09161C', '#142E33', true);
    ruin(W * 0.36, 9, 25, '#0A191F', '#122B31');
    ruin(W * 0.62, 7, 20, '#0A191F', '#122B31');
    ruin(W * 0.86, 14, 36, '#09161C', '#142E33', true);
    // Tropfsteine am oberen Rand, außen lang
    for (let x = 0; x < W; x += 5 + r() * 4) {
      const h = 3 + r() * 5 + 22 * Math.abs(x / W - 0.5) ** 2 * 4 * r();
      for (let y = 0; y < h; y++) { const w = Math.round(3 * (1 - y / h)); f(x - w, y, 2 * w + 1, 1, '#04070A'); }
    }
    T.ground(g, '#172328', '#0F181C', '#23343A');
    // Der Styx: zum Horizont hell, vorn dunkel
    const [y0, y1] = styx(H);
    for (let y = y0; y <= y1; y++) {
      const k = (y - y0) / (y1 - y0);
      for (let x = 0; x < W; x++) dot(x, y, 0.2 + 0.1 * (1 - k) + 0.5 * (1 - k * 0.65) * Math.exp(-(((x - W * 0.5) / (W * (0.13 + 0.1 * k))) ** 2)) + (Math.sin(x * 0.35 + y * 2.1) > 0.75 ? 0.09 : 0));
    }
    for (let x = 0; x < W; x++) { const h = Math.round(1 + Math.sin(x / 11) + r()); f(x, y1 - h + 1, 1, h + 2, '#121D22'); if (r() < 0.4) f(x, y1 - h + 1, 1, 1, '#2B4549'); }
    // Ufer: kahle Bäume und Grabsteine
    const tree = (x, y, d) => { for (let i = 0; i < 17; i++) f(x + d * Math.round(i * i / 90), y - i, i < 8 ? 2 : 1, 1, '#05090C'); for (const [s, a, n] of [[7, -1, 6], [10, 1, 8], [14, -1, 5]]) for (let i = 1; i < n; i++) f(x + d * Math.round(s * s / 90) + a * i, y - s - Math.round(i * 0.8), 1, 1, '#05090C'); };
    tree(Math.round(W * 0.1), y1 + 2, 1); tree(Math.round(W * 0.93), y1 + 2, -1);
    const grave = (x, y) => { f(x, y - 6, 5, 6, '#33484D'); f(x + 1, y - 7, 3, 1, '#4C686C'); f(x, y - 6, 1, 6, '#4C686C'); f(x + 2, y - 5, 1, 3, '#16242A'); f(x + 1, y - 4, 3, 1, '#16242A'); };
    grave(Math.round(W * 0.4), y1 + 3); grave(Math.round(W * 0.6), y1 + 4); grave(Math.round(W * 0.02), H - 1); grave(Math.round(W * 0.52), H);
    T.path = ['#2B3B40', '#1D2B30', '#3B4F53'];
  },
  turnier(T, g) {
    T.sky(['#6FB0E0', '#93C6EA', '#BCDDF0', '#E8EFDC'], g);
    T.cloud(T.W * 0.2, 7, 26, '#F6FBFC', '#D3E6EE'); T.cloud(T.W * 0.68, 11, 22, '#F6FBFC', '#D3E6EE');
    const y0 = g - 34;
    // Tribüne mit Zuschauern
    T.f(0, y0, T.W, 34, '#7A5532'); for (let k = 0; k < 3; k++) { T.f(0, y0 + 9 + k * 8, T.W, 2, '#A0703F'); T.f(0, y0 + 11 + k * 8, T.W, 1, '#55391F'); }
    T.crowd = [];
    const cloth = ['#8E2F2A', '#2F5DA6', '#C99A3E', '#4E7F3A', '#6B4A8A', '#DCCDA8'];
    const hair = ['#4A2E18', '#6B4423', '#2A2118', '#C9A86A', '#8B8578'];
    for (let k = 0; k < 3; k++) for (let x = 2 + (k % 2) * 3; x < T.W - 3; x += 6) if (T.r() < 0.9) T.crowd.push({ x: x + Math.round(T.r()), y: y0 + 3 + k * 8, c: cloth[Math.floor(T.r() * 6)], h: hair[Math.floor(T.r() * 5)], p: Math.floor(T.r() * 40) });
    T.f(0, g - 6, T.W, 7, '#6B4423'); T.f(0, g - 6, T.W, 1, '#A0703F');
    for (let x = 0; x < T.W; x += 12) { const left = x < T.W / 2; T.f(x + 1, g - 5, 10, 5, (x / 12) % 2 ? '#E9E2CF' : left ? '#2F5DA6' : '#A3342A'); T.f(x + 5, g, 2, 1, '#E0B64A'); }
    T.ground(g, '#DDBE86', '#C6A468', '#EFD6A4');
    T.path = null;
  },
};

/** Zeichnet die Landschaft. Ergebnis: { ground, crowd } */
export function paintScenery(ctx, W, H, id, seed = 7) {
  const g = Math.round(H * 0.6);
  const T = tools(ctx, W, H, seed + id.length * 131);
  (S[id] ?? S.dorf)(T, g);
  if (T.path) {
    // Weg, auf dem gekämpft wird
    const [c, d, l] = T.path;
    const y0 = Math.round(H * 0.74);
    const y1 = Math.round(H * 0.93);
    for (let x = 0; x < W; x++) {
      const a = y0 + Math.round(1.5 * Math.sin(x / 13) + T.r());
      const b = y1 + Math.round(1.5 * Math.sin(x / 9 + 2) + T.r());
      T.f(x, a, 1, b - a, c);
      T.f(x, a, 1, 1, d);
      T.f(x, b, 1, 1, d);
    }
    for (let i = 0; i < W * 0.5; i++) T.f(T.r() * W, y0 + 2 + T.r() * (y1 - y0 - 4), 1 + T.r() * 3, 1, T.r() < 0.5 ? d : l);
  }
  return { ground: g, crowd: T.crowd ?? null };
}

/** Bewegte Teilchen je Region: gibt je Tick neue Teilchen zurück. */
export function ambient(id, W, H, r) {
  const g = H * 0.6;
  switch (id) {
    case 'dorf': return r() < 0.012 ? [{ x: -4, y: 8 + r() * 26, vx: 0.9 + r() * 0.4, vy: 0, life: W * 1.2, bird: true, back: true }] : [];
    case 'wald': return r() < 0.06 ? [{ x: r() * W, y: 6, vx: -0.25 - r() * 0.2, vy: 0.35, sway: 1, life: 200, c: ['#A9C25A', '#7FA848', '#D3B24E'][Math.floor(r() * 3)], back: r() < 0.6 }] : [];
    case 'gebirge': return r() < 0.05 ? [{ x: r() * W, y: 0, vx: -0.4, vy: 0.4, sway: 1, life: 260, c: '#FFFFFF', back: true }] : [];
    case 'suempfe': return r() < 0.08 ? [{ x: r() * W, y: g + r() * 12, vx: (r() - 0.5) * 0.2, vy: -0.12, sway: 1, life: 70 + r() * 50, c: r() < 0.5 ? '#D8FFB0' : '#7FE07A', blink: true, back: r() < 0.5 }] : [];
    case 'drachenburg': return r() < 0.14 ? [{ x: r() * W, y: g + r() * (H - g), vx: 0.12, vy: -0.35 - r() * 0.3, sway: 1, life: 80, c: r() < 0.5 ? '#FF8A3A' : '#FFD25A', blink: true, back: r() < 0.6 }] : [];
    case 'wueste': return r() < 0.12 ? [{ x: W + 2, y: g + r() * (H - g), vx: -1.6 - r(), vy: 0.02, life: W, w: 3, c: '#F7E2AE', back: r() < 0.6 }] : [];
    case 'eislande': return r() < 0.4 ? [{ x: r() * (W + 30), y: 0, vx: -0.35 - r() * 0.3, vy: 0.5 + r() * 0.4, sway: 1, life: 260, c: r() < 0.6 ? '#FFFFFF' : '#CFE8F4', back: r() < 0.6 }] : [];
    case 'unterwelt': {
      const k = r();
      if (k < 0.02) return [{ x: W * (0.3 + r() * 0.5), y: g - 14 - r() * 14, vx: (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.5), vy: -0.12, life: 160, bird: true, c: '#04070A', back: true }];
      return k < 0.07 ? [{ x: r() * W, y: g + r() * (H - g) * 0.8, vx: (r() - 0.5) * 0.25, vy: -0.25 - r() * 0.25, sway: 1, life: 70 + r() * 40, c: r() < 0.5 ? '#5F827F' : '#285257', back: r() < 0.7 }] : [];
    }
    default: return [];
  }
}
export const SCENES = Object.keys(S);
