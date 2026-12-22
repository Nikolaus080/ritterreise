// Kampf-Animationen (js/battle/): Rigs passen zur Pixel-Art, alle Bewegungen zeichnen, das Drehbuch stimmt mit der Engine überein.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ART } from '../js/art.js';
import { RIGS } from '../js/battle/rigs.js';
import { loadRig, drawPose, enlarge } from '../js/battle/pose.js';
import { clipsOf, isMonster, isBoss, MONSTER_IDS } from '../js/battle/clips.js';
import { SCENES, live } from '../js/battle/scenery.js';
import { attack } from '../js/battle/moves.js';
import { unitReplay, nightReplay, foeByName, split, rounds, specialFx } from '../js/battle/replay.js';
import { simulate } from '../js/game/engine.js';
import { REGIONS, MONSTER_NAMES } from '../js/game/world.js';
import { TALENTS } from '../js/game/talents.js';
import { defaultPlan } from '../js/logic/week.js';

/** Pixel-Art aus js/art.js als Menge „x,y“. */
function artPixels(entry) {
  const out = [];
  for (const [, d] of entry.p) {
    for (const m of d.matchAll(/M(\d+) (\d+)h(\d+)v(\d+)/g)) {
      const [x, y, w, k] = m.slice(1).map(Number);
      for (let j = 0; j < k; j++) for (let i = 0; i < w; i++) out.push([x + i, y + j]);
    }
  }
  return out;
}

test('Jede Figur und jedes Monster aus der Pixel-Art hat ein Rig', () => {
  for (const id of [...Object.keys(ART.figures), ...Object.keys(ART.monsters)]) assert.ok(RIGS[id], id);
  for (const r of REGIONS) for (const id of [r.normal, r.elite, r.boss]) assert.ok(MONSTER_IDS.includes(id), id);
});

test('Jedes Monster gehört zu genau einer Region', () => {
  const ids = REGIONS.flatMap((r) => [r.normal, r.elite, r.boss]);
  assert.equal(new Set(ids).size, ids.length);
});

test('Der neue Skilltree hat je Klasse fünf Titel mit fünf verschiedenen Bildern', () => {
  assert.equal(Object.keys(ART.titles).length, 6);
  for (const [c, list] of Object.entries(ART.titles)) {
    assert.equal(new Set(list.map((t) => t.figure)).size, 5, c);
    assert.equal(new Set(list.map((t) => t.name)).size, 5, c);
    for (const t of list) assert.ok(ART.figures[t.figure], `${c} ${t.name}`);
  }
});

test('In Ruhe sieht jedes Rig aus wie das fertige Bild', () => {
  for (const [id, entry] of [...Object.entries(ART.figures), ...Object.entries(ART.monsters)]) {
    const art = artPixels(entry);
    assert.ok(art.length > 100, `${id}: Bild nicht lesbar`);
    const d = drawPose(loadRig(id, RIGS), {});
    const on = [];
    for (let i = 0; i < d.px.length; i++) if (d.px[i]) on.push([i % d.w, Math.floor(i / d.w)]);
    const set = new Set(on.map((p) => p.join()));
    // Bilder sind auf ihren Inhalt zugeschnitten: beste Lage in kleinem Umkreis suchen
    const min = (l, k) => l.reduce((m, p) => Math.min(m, p[k]), 1e9);
    const [ox, oy] = [min(on, 0) - min(art, 0), min(on, 1) - min(art, 1)];
    let miss = 1e9;
    for (let dy = -1; dy <= 2; dy++) for (let dx = -1; dx <= 2; dx++) miss = Math.min(miss, art.filter(([x, y]) => !set.has(`${x + ox + dx},${y + oy + dy}`)).length);
    assert.equal(miss, 0, `${id}: ${miss} Pixel fehlen`);
    assert.ok(on.length - art.length < 90, `${id}: ${on.length - art.length} Pixel zu viel`);
  }
});

test('Endbosse stehen doppelt so groß da, alle anderen in Originalgröße', () => {
  for (const r of REGIONS) {
    assert.ok(isBoss(r.boss) && !isBoss(r.normal) && !isBoss(r.elite), r.id);
    const rig = loadRig(r.boss, RIGS);
    const height = (d) => { let [a, b] = [1e9, 0]; d.px.forEach((v, i) => { if (v) { const y = Math.floor(i / d.w); a = Math.min(a, y); b = Math.max(b, y); } }); return b - a + 1; };
    const [small, big] = [height(drawPose(rig, {})), height(drawPose(enlarge(rig), {}))];
    assert.ok(Math.abs(big - 2 * small) <= 3 && big > 70, `${r.boss}: ${small} → ${big}`);
    for (const c of Object.values(clipsOf(r.boss))) if (c.at) for (let t = 0; t < c.len; t += 5) assert.ok(drawPose(enlarge(rig), c.at(t)).px.some(Boolean));
    // Zug des Helden gegen den Endboss
    const st = dummyStage();
    const [a, b] = [unitOf('titel:ritter:1', 32, 1), unitOf(r.boss, 141, -1)];
    st.all(attack(st, a, b, { kind: 'schlag', dmg: 9, hp: 0.5 }));
    assert.equal(shownDamage(st, b), 9);
  }
});

test('Alle Bewegungen zeichnen in jedem Bild eine Figur', () => {
  for (const id of Object.keys(RIGS)) {
    const rig = loadRig(id, RIGS);
    const clips = clipsOf(id);
    for (const need of ['idle', 'run', 'hurt', 'ko']) assert.ok(clips[need], `${id}: ${need}`);
    if (isMonster(id)) assert.ok(clips.attack, id);
    for (const [name, c] of Object.entries(clips)) {
      if (!c.at) continue;
      for (let t = 0; t < (c.len ?? 30); t += 3) assert.ok(drawPose(rig, c.at(t)).px.some(Boolean), `${id} ${name} ${t}`);
    }
  }
});

test('Jede Region hat eine Landschaft, dazu der Turnierplatz', () => {
  for (const r of REGIONS) assert.ok(SCENES.includes(r.id), r.id);
  assert.ok(SCENES.includes('turnier'));
});

test('Unterwelt: Der Kahn fährt über den Styx und kommt wieder', () => {
  const wood = (t) => { const xs = []; live('unterwelt', (x, y, w, h, c) => { if (c === '#7A5A3C') xs.push(x); }, 172, 107, t); return Math.min(...xs); };
  assert.ok(wood(0) > 50 && wood(0) < 100, 'am Anfang in der Mitte');
  assert.ok(wood(200) < wood(0));
  const all = Array.from({ length: 1500 }, (_, t) => wood(t));
  assert.ok(Math.min(...all) < -25 && Math.max(...all) > 170, 'verlässt links das Bild und taucht rechts auf');
});

/** Bühne ohne Bildschirm: gerade genug, um die Züge durchlaufen zu lassen. */
function dummyStage() {
  const jobs = [];
  const st = {
    W: 172, H: 107, t: 0, stop: 0, parts: [], fx: [], r: () => 0.5, darkTo: 0,
    play(u, c) { assert.ok(u.clips[c], `${u.id}: Bewegung ${c} fehlt`); u.clip = c; u.t0 = 0; }, wield() {}, dust() {}, spark() {}, arc() {}, ring() {}, bolt() {}, shake() {},
    numbers: [], number(u, s) { this.numbers.push([u, String(s)]); }, mid: (u) => [u.x, u.y - 20], tip: (u) => [u.x + 10, u.y - 20], point: (u) => [u.x, u.y - 20],
    run(g) { jobs.push(g); }, all(g) { for (let n = 0; !g.next().done; n++) assert.ok(n < 2000); while (jobs.length) { const j = jobs.shift(); while (!j.next().done); } },
  };
  return st;
}
const unitOf = (id, x, dir) => ({ id, rig: isBoss(id) ? enlarge(loadRig(id, RIGS)) : { ...RIGS[id] }, clips: clipsOf(id), native: isMonster(id) ? -1 : 1, dir, x, y: 90, home: [x, 90], hp: 1, clip: 'idle', gone: 0, bar: true });
const shownDamage = (st, u) => st.numbers.filter(([x, s]) => x === u && /^-\d/.test(s)).reduce((m, [, s]) => m + parseInt(s.slice(1), 10), 0);

test('Jeder Zug zeigt genau den Schaden der Engine und endet am Ausgangspunkt', () => {
  const hits = ['schlag', 'klinge', 'zauber', 'pfeil', 'schild', 'faust'].map((kind) => ({ kind }));
  for (const l of Object.values(TALENTS)) if (l[1]?.special) hits.push({ special: l[1].fx });
  for (const h of hits) {
    for (const last of [false, true]) {
      const st = dummyStage();
      const [a, b] = [unitOf('titel:ritter:1', 41, 1), unitOf('ork_b', 127, -1)];
      st.all(attack(st, a, b, { ...h, dmg: 47, hp: last ? 0 : 0.4, last }));
      assert.equal(shownDamage(st, b), 47, JSON.stringify(h));
      assert.equal(b.hp, last ? 0 : 0.4, JSON.stringify(h));
      assert.deepEqual([a.x, a.dir], [41, 1], JSON.stringify(h));
      assert.equal(b.gone > 0, last, JSON.stringify(h));
    }
  }
  for (const id of MONSTER_IDS) {
    const st = dummyStage();
    const [a, b] = [unitOf(id, 127, -1), unitOf('stand:bauer', 41, 1)];
    st.all(attack(st, a, b, { dmg: 31, hp: 0.5 }));
    assert.equal(shownDamage(st, b), 31, id);
    assert.equal(a.x, 127, id);
  }
});

test('Schaden aufteilen: Summe bleibt gleich', () => {
  assert.deepEqual(split(10, [1, 1, 1]), [3, 4, 3]);
  for (const n of [0, 1, 7, 123]) assert.equal(split(n, [3, 1, 9, 2]).reduce((a, b) => a + b, 0), n);
  const many = { entries: Array.from({ length: 11 }, (_, i) => ({ name: `Ü${i}`, muscles: ['brust'], goal: 10, sets: [{ value: 10 }] })) };
  assert.equal(rounds(many).length, 6);
});

test('Namen führen zu Monster, Region und Ablauf', () => {
  for (const r of REGIONS) for (const id of [r.normal, r.elite, r.boss]) {
    const f = foeByName(MONSTER_NAMES[id], REGIONS.indexOf(r));
    assert.equal(f.id, id);
    assert.equal(f.scene, r.id);
  }
  for (const l of Object.values(TALENTS)) if (l[1]?.special) assert.equal(specialFx(l[1].name), l[1].fx);
});

// Verlauf über viele Wochen: Das Drehbuch jeder Einheit muss den Verlauf der Engine genau nacherzählen.
const set = (value) => ({ value, rir: 2 });
const unit = (d) => ({
  id: `s${d.getTime()}`, kind: 'strength', endedAt: d.toISOString(), location: 'home', entries: [
    { kind: 'skill', name: 'Pike', ladder: 'hspu', stage: 'pike', muscles: ['schultern', 'trizeps'], area: 'push', goal: 5, baseKey: 'h', exKey: 'h@home', sets: [set(5), set(5), set(5)] },
    { kind: 'compound', name: 'Liegestütz', muscles: ['brust', 'trizeps'], area: 'push', goal: 10, baseKey: 'b', exKey: 'b@home', sets: [set(10), set(10), set(10)] },
    { kind: 'compound', name: 'Kniebeuge', muscles: ['quadrizeps', 'gesaess'], area: 'beine', goal: 10, baseKey: 'q', exKey: 'q@home', sets: [set(10), set(10), set(10)] },
  ],
});
test('Drehbuch einer Einheit: Schaden, Siege und Endstand wie in der Engine', () => {
  const start = new Date(2026, 0, 5, 18);
  const sessions = [];
  for (let i = 0; i < 160; i++) { const d = new Date(start); d.setDate(d.getDate() + i); if (i % 7 < 5) sessions.push(unit(d)); }
  const at = (list, now) => simulate({ sessions: list, plan: defaultPlan(), game: { startedAt: start.toISOString() }, now });
  let fights = 0;
  let wins = 0;
  let nights = 0;
  let regions = 0;
  for (let i = 0; i < sessions.length; i += 1) {
    const s = sessions[i];
    const now = new Date(Date.parse(s.endedAt) + 1000);
    const [before, after] = [at(sessions.slice(0, i), now), at(sessions.slice(0, i + 1), now)];
    const ev = after.events.filter((e) => e.at === s.endedAt);
    const dealt = ev.filter((e) => ['hit', 'arrow', 'special'].includes(e.type)).reduce((m, e) => m + e.damage, 0);
    const r = unitReplay(s, before, after);
    if (!dealt) { assert.equal(r, null); continue; }
    fights++;
    const hero = r.steps.filter((x) => x.type === 'attack');
    assert.equal(hero.reduce((m, x) => m + x.hit.dmg, 0), dealt);
    assert.equal(hero.filter((x) => x.hit.last).length, ev.filter((e) => e.type === 'win').length);
    wins += hero.filter((x) => x.hit.last).length;
    if (ev.some((e) => e.type === 'region')) regions++;
    // Am Ende steht das Monster da, das auch im Abenteuer wartet – mit denselben Lebenspunkten.
    const foe = r.steps.filter((x) => x.type === 'enter').at(-1)?.foe ?? r.foe;
    const tail = r.steps.slice(r.steps.findLastIndex((x) => x.type === 'enter') + 1).filter((x) => x.hit);
    assert.equal(foe.name, after.monster.name);
    assert.ok(Math.abs((tail.at(-1)?.hit.hp ?? foe.hp) - after.monster.hp / after.monster.hpMax) < 0.02);
    const n = nightReplay(after, null);
    if (n) { nights++; assert.ok(n.steps.length >= 1 && n.heroHp <= 1); }
  }
  assert.ok(fights > 60 && wins > 15 && regions > 0 && nights > 20, `${fights} ${wins} ${regions} ${nights}`);
});

test('Nächtliche Angriffe: nur Ungesehenes, Niederlage mit Aufstehen', () => {
  const g = {
    hp: 80, hpMax: 100, regionIdx: 0, lap: 0, monster: { name: 'Grauwolf', hp: 10, hpMax: 20 },
    events: [
      { type: 'attack', at: '2026-01-01T00:00:00Z', monster: 'Grauwolf', damage: 5 },
      { type: 'attack', at: '2026-01-02T00:00:00Z', monster: 'Grauwolf', damage: 20, missed: true },
      { type: 'defeat', at: '2026-01-02T00:00:00Z' },
    ],
  };
  const all = nightReplay(g, '2026-01-01T00:00:00Z');
  assert.deepEqual(all.steps.map((s) => s.type), ['attack', 'defeat']);
  assert.equal(all.steps[0].hit.last, true);
  assert.equal(nightReplay(g, all.until), null);
});
