// Baut entwuerfe/pvp-autobattler-mockup.html aus der Vorlage und den Pixel-Figuren in js/art.js.
// Aufruf: node entwuerfe/mockups-quelle/pvp-autobattler.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { ART } from '../../js/art.js';
const dir = new URL('.', import.meta.url);
const klassen = ['ritter', 'paladin', 'assassine', 'magier', 'bogenschuetze', 'moench'];
const figures = {};
for (const k of klassen) for (let t = 1; t <= 4; t++) figures[`titel:${k}:${t}`] = ART.figures[`titel:${k}:${t}`];
const monsters = Object.fromEntries(['ork_a', 'ork_b', 'endboss_wald'].map((m) => [m, ART.monsters[m]]));
const tpl = readFileSync(new URL('pvp-autobattler.html', dir), 'utf8');
const out = tpl.replace('/*ART*/{}', JSON.stringify({ figures, monsters }));
writeFileSync(new URL('../pvp-autobattler-mockup.html', dir), out);
console.log('ok', out.length);
