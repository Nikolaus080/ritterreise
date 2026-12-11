// ⓘ je Übung: geprüfter Link zur Bewegung (nur auf Antippen geöffnet), Kernpunkte, Skizze, Notiz.
// PROJEKTPLAN Abschnitt 8 „Technik-Hinweise“, Datenmodell 5.2/5.3.

import { h, svg } from './dom.js';
import { S, save } from '../store.js';
import { LINKS } from '../links.js';
import { SKETCHES } from '../sketches.js';

export const NOTE_MAX = 500;

/** Link-Eintrag einer Übung: zuerst Ortsvariante der Stufe, dann Stufe, dann Übung. */
export function linkFor(sl, location) {
  if (sl.ladder && sl.stage) return LINKS[`${sl.ladder}/${sl.stage}@${location}`] ?? LINKS[`${sl.ladder}/${sl.stage}`] ?? null;
  return LINKS[sl.optionId ?? sl.baseKey] ?? null;
}

export function noteKey(sl) {
  return sl.ladder ? `ladder:${sl.ladder}` : sl.optionId ?? sl.baseKey;
}

export function setNote(key, text) {
  const t = String(text ?? '').slice(0, NOTE_MAX).trim();
  const notes = { ...(S.notes ?? {}) };
  if (t) notes[key] = { text: t, at: new Date().toISOString() };
  else delete notes[key];
  S.notes = notes;
  save('notes');
}

function sketchEl(key) {
  const sk = SKETCHES[key];
  if (!sk) return null;
  return h(
    'div',
    { class: 'sketch' },
    sk.frames.map((fr) =>
      h('figure', null,
        svg('svg', { viewBox: `0 0 ${sk.w} ${sk.h}`, width: sk.w * 4, height: sk.h * 4, 'shape-rendering': 'crispEdges', role: 'img', 'aria-label': fr.label },
          fr.rects.map(([x, y, w, hh, c]) => svg('rect', { x, y, width: w, height: hh, fill: c }))),
        h('figcaption', { class: 'muted small' }, fr.label))),
  );
}

/** Kleines ⓘ neben dem Übungsnamen. */
export function infoButton(sl, location = S.active?.location ?? 'home') {
  return h('button', { class: 'info-btn', type: 'button', 'aria-label': `Technik und Notiz zu ${sl.name}`, onclick: () => openInfo(sl, location) }, 'ⓘ');
}

export function openInfo(sl, location) {
  const root = document.getElementById('dialog');
  const link = linkFor(sl, location);
  const key = noteKey(sl);
  const close = () => {
    setNote(key, area.value);
    root.hidden = true;
    root.replaceChildren();
    document.removeEventListener('keydown', onKey);
  };
  const onKey = (e) => {
    if (e.key === 'Escape') close();
  };
  document.addEventListener('keydown', onKey);
  const area = h('textarea', { class: 'note', maxlength: NOTE_MAX, rows: 3, 'aria-label': 'Notiz zu dieser Übung', placeholder: 'z. B. Griff 2 cm breiter', value: S.notes?.[key]?.text ?? '' });
  const a = (href, text) => h('a', { class: 'btn btn-soft btn-block', href, target: '_blank', rel: 'noopener noreferrer', referrerpolicy: 'no-referrer' }, text);
  const box = h(
    'div',
    { class: 'dialog-box sheet', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'info-title' },
    h('h2', { id: 'info-title' }, sl.name),
    sl.ladder ? h('p', { class: 'muted small' }, `${sl.ladderName} · Stufe ${sl.level} von ${sl.maxLevel}`) : null,
    link?.points?.length ? h('ul', { class: 'points' }, link.points.map((p) => h('li', null, p))) : null,
    link?.sketch || (!link?.url && sl.ladder) ? sketchEl(`${sl.ladder}/${sl.stage}`) : null,
    link?.url ? a(link.url, `Bewegung ansehen${link.src ? ` (${link.src})` : ''}`) : h('p', { class: 'muted small' }, 'Für diese Stufe gibt es keinen geprüften Link.'),
    link?.approx ? h('p', { class: 'muted small' }, 'Zeigt eine sehr ähnliche Variante.') : null,
    link?.more?.url ? h('a', { class: 'link-btn small', href: link.more.url, target: '_blank', rel: 'noopener noreferrer', referrerpolicy: 'no-referrer' }, `Ausführlich${link.more.label ? ` · ${link.more.label}` : ''}`) : null,
    h('p', { class: 'muted small' }, 'Öffnet sich außerhalb der App. Die App selbst lädt nichts aus dem Netz.'),
    h('label', { class: 'field-label' }, 'Notiz (nur auf diesem Gerät)', area),
    h('div', { class: 'dialog-actions' }, h('button', { class: 'btn btn-primary', type: 'button', onclick: close }, 'Fertig')),
  );
  root.replaceChildren(h('div', { class: 'dialog-backdrop', onclick: close }), box);
  root.hidden = false;
}
