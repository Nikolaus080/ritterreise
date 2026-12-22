// Tab „Mehr“: Plan, Pause-Modus, Gewichtsinventar, Gym, Pausen, Ton, Daten (Export/Import).

import { h, stepper, select, parseDecimal, fold } from './dom.js';
import { ui, render } from './core.js';
import { S, save, exportData, importData, resetAll } from '../store.js';
import { availableLoads, fmtNum } from '../logic/loads.js';
import { backupFileName, fmtDate } from '../logic/misc.js';
import { KIND_LABEL, GYM_EQUIPMENT, EQUIPMENT, LOCATIONS, skillName } from '../catalog.js';
import { SPLITS, FOCUS, WEEKDAYS } from '../splits.js';
import { strengthDays, runDays } from '../logic/week.js';
import { openPilatesSetup } from './choose.js';
import { ask, toast } from './dialog.js';
import { sound, unlockAudio } from '../device.js';
import { VERSION } from '../version.js';

const KINDS = [
  { value: 'hantel', label: 'Hantel' },
  { value: 'flasche', label: 'Flasche' },
];

function saveSettings() {
  save('settings');
  render();
}

function updateItem(i, patch) {
  const inv = S.settings.inventory.map((it, j) => (j === i ? { ...it, ...patch } : it));
  S.settings = { ...S.settings, inventory: inv };
  saveSettings();
}

function loadLine(label, mode) {
  const kgs = availableLoads(S.settings.inventory, mode, S.settings.rucksack).map((l) => fmtNum(l.kg));
  return h('li', null, h('strong', null, label), h('span', { class: 'muted' }, `${kgs.join(' · ')} kg`));
}

function inventoryCard() {
  const inv = S.settings.inventory;
  return fold({ key: 'mehr-gewichte', title: 'Gewichte zuhause', sub: inv.length ? `${inv.reduce((n, it) => n + it.count, 0)} Stück eingetragen` : 'noch nichts eingetragen' },
    h('p', { class: 'muted small' }, 'Die App schlägt nur Lasten vor, die sich daraus wirklich zusammenstellen lassen.'),
    inv.map((it, i) =>
      h(
        'div',
        { class: 'inv-row' },
        h('input', {
          class: 'txt',
          type: 'text',
          value: it.name,
          'aria-label': 'Bezeichnung',
          maxlength: '30',
          onchange: (e) => updateItem(i, { name: e.target.value.trim() || 'Gewicht' }),
        }),
        h(
          'div',
          { class: 'inv-kg' },
          h('input', {
            class: 'num',
            type: 'text',
            inputmode: 'decimal',
            value: fmtNum(it.kg),
            'aria-label': `${it.name} Gewicht in kg`,
            onchange: (e) => {
              const kg = Math.round(parseDecimal(e.target.value, it.kg) * 100) / 100;
              updateItem(i, { kg: kg > 0 && kg <= 100 ? kg : it.kg });
            },
          }),
          h('span', { class: 'unit' }, 'kg'),
        ),
        h(
          'button',
          {
            class: 'icon-btn small',
            type: 'button',
            'aria-label': `${it.name} ${fmtNum(it.kg)} kg entfernen`,
            onclick: async () => {
              if (!(await ask('Gewicht entfernen?', `${it.name} ${fmtNum(it.kg)} kg aus dem Inventar entfernen?`, { ok: 'Entfernen', danger: true }))) return;
              S.settings = { ...S.settings, inventory: inv.filter((_, j) => j !== i) };
              saveSettings();
            },
          },
          '✕',
        ),
        h('div', { class: 'inv-count' }, stepper({ value: it.count, min: 0, max: 10, unit: 'Stück', label: `${it.name} Anzahl`, onChange: (v) => updateItem(i, { count: v }) })),
        select({ value: it.kind, options: KINDS, label: `${it.name} Art`, onChange: (v) => updateItem(i, { kind: v }) }),
      ),
    ),
    h(
      'button',
      {
        class: 'btn btn-small btn-ghost',
        type: 'button',
        onclick: () => {
          S.settings = { ...S.settings, inventory: [...inv, { id: `w-${Date.now()}`, name: 'Kurzhantel', kg: 1, count: 1, kind: 'hantel' }] };
          saveSettings();
        },
      },
      '+ Gewicht',
    ),
    h('p', { class: 'muted small' }, 'Hanteln lassen sich zu mehreren in einer Tüte tragen, eine Flasche nur einzeln pro Hand.'),
    h('div', { class: 'field-label' }, 'Rucksack höchstens'),
    h(
      'div',
      { class: 'inline between' },
      h('span', null, 'Flaschen'),
      stepper({ value: S.settings.rucksack.flasche, min: 0, max: 5, label: 'Flaschen im Rucksack', onChange: (v) => { S.settings.rucksack = { ...S.settings.rucksack, flasche: v }; saveSettings(); } }),
    ),
    h(
      'div',
      { class: 'inline between' },
      h('span', null, 'Hanteln'),
      stepper({ value: S.settings.rucksack.hantel, min: 0, max: 10, label: 'Hanteln im Rucksack', onChange: (v) => { S.settings.rucksack = { ...S.settings.rucksack, hantel: v }; saveSettings(); } }),
    ),
    h('div', { class: 'field-label' }, 'Mögliche Lasten'),
    h('ul', { class: 'loads' }, loadLine('Rucksack', 'rucksack'), loadLine('Seilzug / beide Hände', 'seilzug'), loadLine('Eine Hand', 'einhand')),
  );
}

function restCard() {
  const rest = S.settings.rest;
  const row = (key, label) =>
    h(
      'div',
      { class: 'inline between' },
      h('span', null, label),
      stepper({ value: rest[key], min: 15, max: 600, step: 15, unit: 's', label: `Pause ${label}`, onChange: (v) => { S.settings.rest = { ...S.settings.rest, [key]: v }; saveSettings(); } }),
    );
  const own = Object.keys(S.settings.restByExercise ?? {}).length + Object.keys(S.settings.restBySlot ?? {}).length;
  return fold({ key: 'mehr-pausen', title: 'Pausenzeiten', sub: `${rest.isolation}–${rest.skill} s zwischen den Sätzen` },
    row('skill', KIND_LABEL.skill),
    row('compound', KIND_LABEL.compound),
    row('isolation', KIND_LABEL.isolation),
    row('superset', 'Supersatz-Partner'),
    own
      ? h(
          'div',
          { class: 'inline between' },
          h('span', { class: 'muted small' }, `${own} Übung${own > 1 ? 'en' : ''} mit eigener Pause`),
          h('button', { class: 'btn btn-small btn-ghost', type: 'button', onclick: () => { S.settings.restBySlot = {}; S.settings.restByExercise = {}; saveSettings(); } }, 'Zurücksetzen'),
        )
      : h('p', { class: 'muted small' }, 'Eigene Pausen je Übung stellst du direkt in der Einheit ein.'),
  );
}

export async function exportBackup() {
  const now = new Date();
  const name = backupFileName(now);
  const file = new File([JSON.stringify(exportData(now), null, 1)], name, { type: 'application/json' });
  const mark = () => {
    S.meta = { ...S.meta, lastBackupAt: now.toISOString() };
    save('meta');
    render();
  };
  const touch = window.matchMedia?.('(pointer: coarse)').matches;
  if (touch && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Ritterreise-Backup' });
      mark();
      toast('Backup weitergegeben. Am besten in „Dateien“ sichern.');
      return;
    } catch (e) {
      if (e?.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  mark();
  toast(`Backup „${name}“ gespeichert.`);
}

async function importFile(file) {
  if (!file) return;
  let obj;
  try {
    obj = JSON.parse(await file.text());
  } catch {
    toast('Die Datei lässt sich nicht lesen. Ist es ein Ritterreise-Backup?');
    return;
  }
  const n = Array.isArray(obj?.data?.sessions) ? obj.data.sessions.length : 0;
  const when = obj?.exportedAt ? ` vom ${fmtDate(obj.exportedAt)}` : '';
  const ok = await ask(`Backup${when} laden?`, `Es enthält ${n} ${n === 1 ? 'Einheit' : 'Einheiten'}. Alle Daten auf diesem Gerät werden ersetzt.`, { ok: 'Laden', danger: true });
  if (!ok) return;
  const r = await importData(obj).catch((e) => ({ ok: false, error: String(e?.message ?? e) }));
  if (!r.ok) {
    toast(r.error);
    return;
  }
  toast('Backup geladen.');
  render();
}

function dataCard() {
  const fileInput = h('input', { type: 'file', accept: '.json,application/json', class: 'hidden', onchange: (e) => { importFile(e.target.files?.[0]); e.target.value = ''; } });
  return fold({ key: 'mehr-daten', title: 'Backup und Daten', sub: S.meta.lastBackupAt ? `Letztes Backup: ${fmtDate(S.meta.lastBackupAt)}` : 'Noch kein Backup' },
    h('p', { class: 'small' }, 'Alle Trainingsdaten bleiben auf diesem Gerät. Kein Server, kein Upload, keine Analyse.'),
    h('button', { class: 'btn btn-primary btn-block', type: 'button', onclick: exportBackup }, 'Backup exportieren'),
    h('button', { class: 'btn btn-ghost btn-block', type: 'button', onclick: () => fileInput.click() }, 'Backup importieren'),
    fileInput,
    h(
      'button',
      {
        class: 'btn btn-ghost btn-block danger-text',
        type: 'button',
        onclick: async () => {
          if (!(await ask('Alle Daten löschen?', 'Verlauf, Stufen und Einstellungen werden gelöscht. Ohne Backup ist das endgültig.', { ok: 'Alles löschen', danger: true }))) return;
          await resetAll();
          toast('Alle Daten gelöscht.');
          render();
        },
      },
      'Alle Daten löschen',
    ),
  );
}

function gymCard() {
  const g = S.settings.gym;
  const n = Object.keys(GYM_EQUIPMENT).filter((k) => g.equipment[k] !== false).length;
  return fold({ key: 'mehr-gym', title: 'Gym', sub: g.setup ? `${n} Geräte` : 'noch nicht eingerichtet' },
    h(
      'p',
      { class: 'small muted' },
      g.setup
        ? `${n} von ${Object.keys(GYM_EQUIPMENT).length} Geräten vorhanden. Schritte: Langhantel ${fmtNum(g.steps.langhantel)} kg, Kurzhanteln ${fmtNum(g.steps.kurzhantel)} kg, Kabel ${fmtNum(g.steps.kabel)} kg, Maschinen ${fmtNum(g.steps.maschine)} kg.`
        : 'Noch nicht eingerichtet.',
    ),
    h('button', { class: 'btn btn-secondary btn-block', type: 'button', onclick: () => { ui.gymSetup = true; window.scrollTo(0, 0); render(); } }, g.setup ? 'Gym-Geräte und Übungen anpassen' : 'Gym einrichten'),
  );
}

function pilatesCard() {
  const p = S.plan.pilates;
  const eq = Object.entries(EQUIPMENT.pilates).filter(([k]) => S.plan.equipment.pilates[k] !== false).map(([, label]) => label);
  return fold({ key: 'mehr-pilates', title: 'Pilates', sub: p.setup ? `${p.minutes} Min.` : 'noch nicht eingerichtet' },
    h('p', { class: 'small muted' }, p.setup ? `${p.minutes} Min. · ${eq.join(', ')}` : 'Als vierter Ort: gleicher Plan, gleiche Muskelgruppen, Übungen auf der Matte.'),
    h('button', { class: 'btn btn-secondary btn-block', type: 'button', onclick: openPilatesSetup }, p.setup ? 'Pilates-Geräte und Übungen anpassen' : 'Pilates einrichten'),
  );
}

function planCard() {
  const p = S.plan;
  const week = WEEKDAYS.map((d, i) => (p.week[i] === 'kraft' ? d : p.week[i] === 'lauf' ? `${d} (Lauf)` : null)).filter(Boolean).join(', ');
  return fold({ key: 'mehr-plan', title: 'Dein Plan', sub: `${strengthDays(p.week)} Krafttage, ${runDays(p.week)} ${runDays(p.week) === 1 ? 'Lauf' : 'Läufe'} · ${p.minutes} Min.` },
    h('ul', { class: 'plain small' },
      h('li', null, `${SPLITS[p.split]?.name ?? p.split}: ${strengthDays(p.week)} Krafttage, ${runDays(p.week)} Lauf`),
      h('li', null, `Woche: ${week || 'noch nichts geplant'}`),
      h('li', null, `${p.minutes} Min. · ${FOCUS[p.focus] ?? ''} · Aufwärmen ${p.warmup ? 'an' : 'aus'}`),
      h('li', null, `Skills: ${p.skills.map(skillName).join(', ') || 'keine'}`),
      h('li', null, `Orte: ${p.places.map((x) => LOCATIONS[x]).join(', ')}`),
      h('li', null, `Spiel: ${p.game ? 'an' : 'aus'}`)),
    h('button', { class: 'btn btn-secondary btn-block', type: 'button', onclick: () => { ui.screen = 'setup'; ui.tab = 'training'; window.scrollTo(0, 0); render(); } }, p.setupDone ? 'Plan anpassen' : 'Plan einrichten'),
  );
}

function pauseCard() {
  const pz = S.meta.pause;
  const toggle = async () => {
    const now = new Date().toISOString();
    if (pz?.active) {
      S.meta = { ...S.meta, pause: { active: false, startedAt: pz.startedAt, endedAt: now }, pauses: [...(S.meta.pauses ?? []), { startedAt: pz.startedAt, endedAt: now }].slice(-50) };
    } else {
      if (!(await ask('Pause starten?', 'Für Urlaub oder Krankheit: Wochenziele, Hinweise und das Spiel ruhen, bis du die Pause beendest. Die erste Einheit danach zählt nicht als Leistungsabfall.', { ok: 'Pause starten' }))) return;
      S.meta = { ...S.meta, pause: { active: true, startedAt: now, endedAt: null } };
    }
    save('meta');
    render();
  };
  return fold({ key: 'mehr-pausemodus', title: 'Pause-Modus', sub: pz?.active ? `läuft seit ${fmtDate(pz.startedAt)}` : 'bei Urlaub oder Krankheit' },
    h('p', { class: 'small muted' }, pz?.active ? `Pause seit ${fmtDate(pz.startedAt)}.` : 'Urlaub oder krank? Dann ruhen Wochenziele, Hinweise und Monster.'),
    h('button', { class: ['btn', 'btn-block', pz?.active ? 'btn-primary' : 'btn-ghost'], type: 'button', onclick: toggle }, pz?.active ? 'Pause beenden' : 'Pause starten'),
  );
}

function soundCard() {
  return fold({ key: 'mehr-ton', title: 'Ton und Bildschirm', sub: 'Ton testen' },
    h('p', { class: 'small' }, 'Töne kommen nur bei geöffneter App. Stummschalter aus und Lautstärke hoch. Während einer Einheit bleibt der Bildschirm an.'),
    h('button', { class: 'btn btn-ghost btn-block', type: 'button', onclick: () => { unlockAudio(); sound.end(); } }, 'Ton testen'),
  );
}

function installCard() {
  return fold({ key: 'mehr-installieren', title: 'Auf dem iPhone installieren', sub: 'als App auf den Home-Bildschirm' },
    h('p', { class: 'small' }, 'In Safari öffnen → Teilen → „Zum Home-Bildschirm“. Danach nur noch über das Symbol starten: Die installierte App hat ihren eigenen Speicher, getrennt von Safari.'),
  );
}

export function renderSettings() {
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'page-head' }, h('h1', null, 'Mehr')),
    h('h2', { class: 'section-head' }, 'Training'),
    planCard(),
    restCard(),
    pauseCard(),
    h('h2', { class: 'section-head' }, 'Orte und Geräte'),
    inventoryCard(),
    gymCard(),
    pilatesCard(),
    h('h2', { class: 'section-head' }, 'App'),
    dataCard(),
    soundCard(),
    installCard(),
    h('p', { class: 'muted small center' }, `Ritterreise ${VERSION}`),
  );
}
