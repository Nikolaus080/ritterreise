// Katalog: Leitern mit festen Stufen-IDs, Übungen, Geräte, Rollen (PROJEKTPLAN Abschnitt 3–5).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LADDERS, LADDER_ORDER, EXERCISES, AREAS, MUSCLES, SUBS, EQUIPMENT, PLACES, REST_DEFAULTS, DEFAULT_INVENTORY, DEFAULT_RUCKSACK, DEFAULT_PILATES_EQUIPMENT,
  optionInfo, optionNeeds, stageIdOf, levelOf, subOptions, skillCandidates, skillOption, skillDay, LADDER_PREFIX,
} from '../js/catalog.js';
import { ROLES, DAY_TYPES, SPLITS, DEFAULT_SKILLS, WARMUP } from '../js/splits.js';
import { resolveSlot, loadsFor, restFor, ladderLevel } from '../js/logic/resolve.js';
import { kgList } from '../js/logic/loads.js';

const settings = { inventory: DEFAULT_INVENTORY, rucksack: DEFAULT_RUCKSACK, rest: REST_DEFAULTS, restBySlot: {}, restByExercise: {} };

test('Leitern: eindeutige Stufen-IDs, Zahl ↔ ID hin und zurück', () => {
  for (const [id, L] of Object.entries(LADDERS)) {
    const ids = L.stages.map((s) => s.id);
    assert.equal(new Set(ids).size, ids.length, `${id}: doppelte Stufen-ID`);
    ids.forEach((sid, i) => {
      assert.match(sid, /^[a-z0-9-]+$/, `${id}/${sid}`);
      assert.equal(stageIdOf(id, i + 1), sid);
      assert.equal(levelOf(id, sid), i + 1);
    });
  }
  assert.equal(ladderLevel({ hspu: 'wand-halten' }, 'hspu'), 4);
  assert.equal(ladderLevel({ hspu: 3 }, 'hspu'), 3, 'alte Zahl wird verstanden');
  assert.equal(ladderLevel({}, 'hspu'), 1);
});

test('jede Übung und Leiter hat Bereich, Muskeln, Untergruppe und Orte', () => {
  for (const [id, x] of [...Object.entries(LADDERS), ...Object.entries(EXERCISES)]) {
    assert.ok(AREAS[x.area], `${id}: Bereich`);
    assert.ok(Array.isArray(x.muscles) && x.muscles.length, `${id}: Muskeln`);
    for (const m of x.muscles) assert.ok(MUSCLES[m], `${id}: ${m}`);
    assert.ok(SUBS[x.sub], `${id}: Untergruppe ${x.sub}`);
    assert.ok(x.places.length && x.places.every((p) => PLACES.includes(p)), `${id}: Orte`);
  }
});

test('Geräte-Bedarf nennt nur bekannte Geräte des Orts', () => {
  for (const id of [...Object.keys(EXERCISES), ...Object.keys(LADDERS).map((l) => LADDER_PREFIX + l)]) {
    const info = optionInfo(id);
    for (const p of info.places) for (const n of optionNeeds(id, p)) assert.ok(EQUIPMENT[p][n], `${id} ${p}: Gerät ${n}`);
  }
});

test('jede Stufe jeder Leiter ist an jedem Ort auflösbar', () => {
  for (const [id, L] of Object.entries(LADDERS)) {
    for (const p of L.places) {
      L.stages.forEach((st, i) => {
        const r = resolveSlot({ id: 'x', option: LADDER_PREFIX + id, sets: [3, 3] }, p, { [id]: st.id });
        assert.equal(r.level, i + 1);
        assert.equal(r.stage, st.id);
        assert.ok(r.name && r.range[0] > 0 && r.range[0] < r.range[1], `${id}/${st.id}@${p}`);
        assert.equal(r.exKey, `${id}/${st.id}@${p}`);
        assert.equal(r.baseKey, `${id}/${st.id}`);
      });
    }
  }
});

test('Rollen: Vorschläge gibt es, passen zur Untergruppe und zum Ort', () => {
  for (const [role, R] of Object.entries(ROLES)) {
    assert.ok(SUBS[R.sub], role);
    for (const p of PLACES) {
      const opts = R.opts[p] ?? [];
      assert.ok(opts.length, `${role} ${p}: kein Vorschlag`);
      for (const id of opts) {
        const info = optionInfo(id);
        assert.ok(info, `${role}: ${id} unbekannt`);
        assert.ok(info.places.includes(p), `${role}: ${id} nicht für ${p}`);
      }
    }
  }
});

test('Tag-Typen: Plätze sind vollständig, Splits nennen nur bekannte Typen', () => {
  for (const [t, T] of Object.entries(DAY_TYPES)) {
    assert.ok(WARMUP[T.warmup], `${t}: Aufwärmen`);
    const keys = T.slots.map((s) => s.key);
    assert.equal(new Set(keys).size, keys.length, `${t}: doppelter Platz`);
    for (const s of T.slots) {
      assert.ok(s.sets[0] >= 1 && s.sets[0] <= s.sets[1], `${t}/${s.key} Sätze`);
      assert.ok([1, 2, 3, 4].includes(s.prio), `${t}/${s.key} prio`);
      if (s.role) assert.ok(ROLES[s.role], `${t}/${s.key}: Rolle ${s.role}`);
    }
  }
  for (const [id, sp] of Object.entries(SPLITS)) for (const t of sp.types) assert.ok(DAY_TYPES[t], `${id}: ${t}`);
});

test('Skills: Standard-Skills sind Kandidaten ihres Tages', () => {
  for (const s of DEFAULT_SKILLS) {
    assert.ok(skillCandidates(skillDay(s)).includes(s), s);
    assert.ok(optionInfo(skillOption(s)), s);
  }
  assert.ok(skillCandidates('push').includes('hspu'));
  assert.ok(!subOptions('schulter-druck', 'home').includes('ladder:hspu'), 'Skill-Leitern sind keine Tausch-Option');
});

test('Lasten je Ort: im Park nur mit Rucksack', () => {
  assert.deepEqual(kgList(loadsFor('rucksack', 'park', false, settings)), [0]);
  assert.deepEqual(kgList(loadsFor('rucksack', 'park', true, settings)), [0, 2, 4, 11, 13, 15]);
  assert.deepEqual(kgList(loadsFor('seilzug', 'park', true, settings)), [0]);
  assert.equal(kgList(loadsFor('seilzug', 'home', false, settings)).at(-1), 34);
  assert.deepEqual(kgList(loadsFor(null, 'home', false, settings)), [0]);
});

test('Pausen: eigene Pause je Übung vor Standard', () => {
  const r = resolveSlot({ id: 'push-A1', option: 'ladder:dips', kind: 'compound', sets: [3, 3] }, 'home', {});
  assert.equal(restFor(r, settings), REST_DEFAULTS.compound);
  assert.equal(restFor(r, { ...settings, restByExercise: { 'ladder:dips': 105 } }), 105);
  const sk = resolveSlot({ id: 'push-S1', option: 'ladder:hspu', kind: 'skill', sets: [3, 3] }, 'home', {});
  assert.equal(restFor(sk, settings), REST_DEFAULTS.skill);
});

test('Einstufung gilt je Leiter bzw. je Übung, nicht je Stufe oder Ort', () => {
  const slot = { id: 'x', option: 'ladder:hspu', sets: [3, 3] };
  assert.equal(resolveSlot(slot, 'home', { hspu: 'pike' }).testKey, 'hspu');
  assert.equal(resolveSlot(slot, 'park', { hspu: 'wand-negativ' }).testKey, 'hspu');
});

test('Pilates: Rollen sind mit Matte allein besetzt, nur Bizeps braucht Band oder Ringe', () => {
  const ok = (id) => optionNeeds(id, 'pilates').every((n) => DEFAULT_PILATES_EQUIPMENT[n]);
  const leer = [];
  for (const [role, R] of Object.entries(ROLES)) {
    const all = [...R.opts.pilates, ...(R.alt?.pilates ?? [])];
    assert.equal(new Set(all).size, all.length, role);
    for (const id of all) assert.ok(optionInfo(id)?.places.includes('pilates'), `${role}: ${id}`);
    if (!all.some(ok)) leer.push(role);
  }
  assert.deepEqual(leer, ['bizeps']);
});

test('Pilates: Band-Übungen brauchen das Band, Leitern haben 3–5 Stufen, jede Muskelgruppe ist Hauptmuskel', () => {
  const groups = new Set();
  for (const [id, x] of [...Object.entries(LADDERS), ...Object.entries(EXERCISES)]) {
    if (!id.startsWith('pilates-')) continue;
    assert.deepEqual(x.places, ['pilates'], id);
    assert.equal(new Set(x.muscles).size, x.muscles.length, id);
    if (x.stages) assert.ok(x.stages.length >= 3 && x.stages.length <= 5, id);
    if (x.load === 'band') assert.deepEqual(x.needs.pilates, ['band'], id);
    if (x.related) assert.ok(optionInfo(x.related), id);
    groups.add(MUSCLES[x.muscles[0]].group);
  }
  assert.equal(groups.size, 6);
});

test('Pilates: Plätze ohne Rolle nennen eine Ersatzrolle, Checklisten sind da', () => {
  for (const [t, T] of Object.entries(DAY_TYPES)) for (const s of T.slots) if (s.pilates) assert.ok(ROLES[s.pilates], `${t}/${s.key}`);
  for (const s of DAY_TYPES.S.slots) assert.ok(s.role || s.pilates, s.key);
  assert.equal(WARMUP.pilates.length, 3);
  assert.equal(WARMUP.pilatesAus.length, 2);
});
