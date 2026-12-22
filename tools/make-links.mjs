// Erzeugt js/links.js aus entwuerfe/technik-links.md (ⓘ-Links je Leiterstufe und Übung).
// Aufruf: node tools/make-links.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { LADDERS } from '../js/catalog.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const md = readFileSync(join(root, 'entwuerfe/technik-links.md'), 'utf8');

const HEAD = {
  'HSPU': 'hspu', 'Muscle-up': 'muscleup', 'Planche': 'planche', 'L-Sit → V-Sit': 'lsit', 'Dragon Flag': 'dragonflag',
  'Pistol': 'pistol', 'Dips': 'dips', 'Pseudo-Planche-Liegestütz': 'pseudoplanche', 'Nordic Curl': 'nordic',
  'Einarmiger Liegestütz': 'einarmls', 'Front Lever': 'frontlever', 'Einarmiger Klimmzug': 'einarmklimmzug',
  'Handstand frei': 'handstand', 'Human Flag': 'humanflag', 'Back Lever': 'backlever', 'Shrimp Squat': 'shrimp',
  // Pilates (längere Überschriften zuerst, weil der Anfang verglichen wird)
  'Pilates: Pilates-Push-up': 'pilates-pushup', 'Pilates: Trizeps-Push-up': 'pilates-trizeps-pushup',
  'Pilates: Leg Pull Back': 'pilates-leg-pull-back', 'Pilates: Leg Pull Front': 'pilates-leg-pull-front',
  'Pilates: Side Bend': 'pilates-side-bend', 'Pilates: Roll-Up': 'pilates-roll-up', 'Pilates: Teaser': 'pilates-teaser',
  'Pilates: The Hundred': 'pilates-hundred', 'Pilates: Ausfallschritt': 'pilates-ausfallschritt', 'Pilates: Thigh Stretch': 'pilates-thigh-stretch',
  'Pilates: Shoulder Bridge einbeinig': 'pilates-bridge-einbeinig', 'Pilates: Shoulder Bridge': 'pilates-bridge', 'Pilates: Relevé': 'pilates-releve',
};
const BOW = { 'Tiger Bend': 'tigerbend', 'Einarmiger Curl': 'einarmcurl', 'Einarmig hängen': 'haengen' };
const ROOT = { Ritter: 'ritter', Assassine: 'assassine', Magier: 'magier', 'Mönch': 'moench', Paladin: 'paladin', Wurzel: 'bogenschuetze' };
const EX = [
  ['Kompression', ['kompression']], ['Liegestütz mit Defizit + Rucksack', ['liegestuetz-defizit']],
  ['Liegestütz mit Defizit am Barren', ['liegestuetz-defizit-barren']], ['Ring-Liegestütz', ['ring-ls']],
  ['Dips an der Station', ['dips-station']], ['Dip-Maschine', ['dip-maschine']], ['Schrägbankdrücken', ['schraegbank-kh']],
  ['Bankdrücken', ['bankdruecken-lh']], ['Brustpresse', ['brustpresse']], ['Butterfly', ['butterfly']], ['Kabel-Fly', ['kabel-fly']],
  ['Klimmzug breit', ['klimmzug-breit']], ['Klimmzug schulterbreit', ['klimmzug-schulterbreit']], ['Chin-up eng', ['chinup-eng']],
  ['Chin-up', ['chinup']], ['Ring-Rudern eng', ['ringrudern-eng']], ['Ring-Rudern breit', ['ringrudern-breit']],
  ['Australian', ['australian-pullup']], ['Latzug einarmig', ['latzug-einarmig', 'latzug-kabel-einarmig']],
  ['Rudern einarmig am Seilzug', ['rudern-seilzug']], ['Latzug breit', ['latzug-breit']], ['Latzug eng', ['latzug-eng']],
  ['Kabelrudern eng', ['kabelrudern-eng']], ['Brustgestütztes Rudern breit', ['rudern-brust-breit']],
  ['Brustgestütztes Rudern', ['rudern-brust-kh']], ['Kurzhantel-Rudern einarmig', ['kh-rudern-einarmig']],
  ['Seitheben Hantel', ['seitheben', 'seitheben-kh']], ['Seitheben einarmig am Kabel', ['seitheben-kabel']],
  ['Seitheben-Maschine', ['seitheben-maschine']], ['Y-Heben', ['y-heben']], ['T-Heben', ['t-heben']],
  ['Face Pull am Seilzug', ['facepull-seilzug', 'facepull-kabel']], ['Face Pull an den Ringen', ['facepull-ringe']],
  ['Reverse Fly Kurzhanteln', ['reverse-fly-haus', 'reverse-fly-kh', 'reverse-fly-kabel']], ['Reverse-Fly-Maschine', ['reverse-fly-maschine']],
  ['Kurzhantel-Schulterdrücken', ['kh-schulterdruecken']], ['Curls am Seilzug', ['curl-seilzug']], ['Ring-Curls', ['ring-curl']],
  ['Hammer-Curls', ['hammer-curl']], ['Curl mit Hantel', ['curl-hantel']], ['Kabel-Curl hinter', ['curl-kabel-hinten']],
  ['Schrägbank-Curls', ['curl-schraegbank']], ['SZ-Curls', ['sz-curl']], ['Bizeps-Maschine', ['bizeps-maschine']],
  ['Trizeps über Kopf am Seilzug', ['trizeps-seilzug']], ['Trizeps über Kopf am Kabel', ['trizeps-kabel']],
  ['Ring-Trizeps-Extension', ['trizeps-ringe']], ['Körpergewichts-Extension', ['trizeps-stange']], ['Diamant', ['diamant-ls']],
  ['Bank-Dips', ['bank-dips']], ['Trizeps über Kopf Kurzhantel', ['trizeps-kh', 'trizeps-sitzend']], ['SZ-Stirndrücken', ['sz-stirn']],
  ['Trizeps-Drücken am Kabel', ['trizeps-druecken-kabel']], ['Trizeps-Maschine', ['trizeps-maschine']],
  ['Bulgarischer Split Squat', ['bulgarian', 'bulgarian-kh']], ['Ausfallschritte (ohne', ['ausfallschritt']],
  ['Ausfallschritte Kurzhanteln', ['ausfallschritt-kh']], ['Sissy Squat', ['sissy']], ['Step-up', ['step-up']],
  ['Rumänisches Kreuzheben einbeinig mit Rucksack', ['rdl-rucksack']], ['Rumänisches Kreuzheben einbeinig', ['rdl-hand', 'rdl-kh-einbeinig']],
  ['Gleit-Beincurl', ['gleit-beincurl']], ['Brücke einbeinig', ['bruecke']], ['Wadenheben einbeinig', ['wadenheben']],
  ['Copenhagen', ['copenhagen']], ['Kniebeuge Langhantel', ['kniebeuge-lh']], ['Beinstrecker', ['beinstrecker']],
  ['Hackenschmidt', ['hackenschmidt']], ['Beinpresse', ['beinpresse']], ['Einbeinige Beinpresse', ['beinpresse-einbeinig']],
  ['Beinbeuger sitzend', ['beinbeuger-sitzend']], ['Beinbeuger liegend', ['beinbeuger-liegend']],
  ['Rumänisches Kreuzheben Langhantel', ['rdl-lh']], ['Hip Thrust Langhantel', ['hipthrust-lh']], ['Hip-Thrust-Maschine', ['hipthrust-maschine']],
  ['Wadenheben stehend', ['wadenheben-stehend']], ['Wadenheben sitzend', ['wadenheben-sitzend']], ['Wadenheben an der Beinpresse', ['wadenheben-beinpresse']],
  ['Adduktoren-Maschine', ['adduktoren-maschine']], ['Seitstütz', ['seitstuetz']], ['Hängendes Knieheben', ['knieheben-haengend']],
  ['Hängendes Beinheben', ['beinheben-haengend']], ['Beinheben an der Station', ['beinheben-station']], ['Kabel-Crunch', ['kabel-crunch']],
  ['Kabel-Seitbeugen', ['kabel-seitbeugen']], ['Pallof', ['pallof']], ['Lockerer Lauf', ['run:easy']], ['Intervalle', ['run:intervals']],
  // Pilates: speziellere Namen stehen vor kürzeren (Swan Prep vor Swan)
  ['Seitheben mit Band', ['pilates-seitheben-band']], ['Latzug mit Band', ['pilates-latzug-band']], ['Rudern mit Band', ['pilates-rudern-band']],
  ['Band Pull-Apart', ['pilates-pull-apart']], ['Curls mit Band', ['pilates-curl-band']], ['Trizeps-Strecken mit Band', ['pilates-trizeps-band']],
  ['Standing Leg Press', ['pilates-leg-press-band']], ['Single Leg Kick mit Band', ['pilates-leg-kick-band']], ['Clam mit Band', ['pilates-clam-band']],
  ['Pilates-Push-up mit Ring', ['pilates-pushup-ring']], ['Leg Pull Front mit Liegestütz', ['pilates-leg-pull-pushup']],
  ['Side Bend mit Armbogen', ['pilates-side-bend-arm']], ['Swimming', ['pilates-swimming']], ['Breaststroke', ['pilates-breaststroke']],
  ['Swan Prep mit T-Armen', ['pilates-swan-t']], ['Swan', ['pilates-swan']], ['Double Leg Stretch', ['pilates-double-leg-stretch']],
  ['Single Leg Stretch', ['pilates-single-leg-stretch']], ['Scissors', ['pilates-scissors']], ['Single Leg Circles', ['pilates-single-leg-circles']],
  ['Criss Cross', ['pilates-criss-cross']], ['Saw', ['pilates-saw']], ['Spine Twist', ['pilates-spine-twist']], ['Single Leg Kick', ['pilates-leg-kick']],
  ['Side Kick Series', ['pilates-side-kick']], ['Kneeling Side Kick', ['pilates-kneeling-side-kick']], ['Inner Thigh Lift', ['pilates-inner-thigh']],
  ['Ring-Squeeze', ['pilates-ring-squeeze']], ['Ball-Squeeze', ['pilates-ball-squeeze']],
];

const url = (t) => (t.match(/https:\/\/[^\s)]+/) ?? [null])[0];
const clean = (t) => t.replace(/\s*\(\[[^\]]*\]\([^)]*\)(?:,\s*\[[^\]]*\]\([^)]*\))*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim();
const more = (t) => {
  const u = url(t);
  if (!u) return null;
  const m = t.match(/\(([^()]*)\)\s*$/);
  return { url: u, label: m ? m[1] : '' };
};

const out = {};
const put = (key, cells) => {
  if (out[key]) return; // erste Zeile gewinnt (z. B. Dragon Flag 3 Knieheben)
  const link = url(cells[1] ?? '');
  const sketch = /Pixel-Skizze|⚠️/.test(cells[1] ?? '') && !link;
  const pts = clean(cells[6] ?? '');
  out[key] = {
    url: link,
    src: (cells[2] ?? '').trim() || null,
    approx: /🔸/.test(cells[1] ?? ''),
    sketch,
    more: more(cells[4] ?? ''),
    points: pts && pts !== '–' ? pts.split(' · ').map((x) => x.trim()).filter(Boolean) : [],
  };
};

let head = '';
for (const line of md.split('\n')) {
  const h3 = line.match(/^###\s+(.*)$/);
  if (/^##\s/.test(line)) head = '';
  if (h3) { head = h3[1].trim(); continue; }
  if (!line.startsWith('| ') || line.startsWith('|---')) continue;
  const cells = line.slice(2, -2).split(' | ');
  const first = cells[0].trim();
  if (/^(Stufe|Übung|Klasse|Bogenschütze)\b/.test(first) && !/·/.test(first)) continue;
  const ladderHead = Object.keys(HEAD).find((k) => head === k || head.startsWith(k + ' '));
  const lid = ladderHead ? HEAD[ladderHead] : null;
  const num = first.match(/^(\d+)\s+(Park:\s*)?/);
  if (lid && num && !head.startsWith('Liegestütz')) {
    const st = LADDERS[lid].stages[Number(num[1]) - 1];
    if (st) put(`${lid}/${st.id}${num[2] ? '@park' : ''}`, cells);
    continue;
  }
  const bow = Object.keys(BOW).find((k) => first.startsWith(k + ' '));
  if (bow) {
    const n = Number(first.slice(bow.length).trim().split(' ')[0]);
    const st = LADDERS[BOW[bow]].stages[n - 1];
    if (st) put(`${BOW[bow]}/${st.id}`, cells);
    continue;
  }
  const r = Object.keys(ROOT).find((k) => first.startsWith(k + ' ·'));
  if (r) { put(`root:${ROOT[r]}`, cells); continue; }
  const e = EX.find(([k]) => first.startsWith(k));
  if (e) for (const id of e[1]) put(id, cells);
}
if (out['root:moench']) out.hollow ??= out['root:moench'];

const body = JSON.stringify(out, null, 1).replace(/\n\s*/g, ' ');
writeFileSync(
  join(root, 'js/links.js'),
  `// Erzeugt mit node tools/make-links.mjs aus entwuerfe/technik-links.md. Nicht von Hand ändern.\n` +
    `// Links werden nur auf Antippen als Navigation geöffnet; die App lädt nichts nach (CSP default-src 'self').\n` +
    `export const LINKS = ${body.replace(/\{ "/, '{\n "').replace(/\}, "/g, '},\n "')};\n`,
);
console.log(`${Object.keys(out).length} Einträge geschrieben.`);
