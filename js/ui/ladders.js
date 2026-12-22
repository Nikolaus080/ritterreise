// Stufenleitern: aktuelle Stufe, manuell hoch- und runterstufen.

import { h, fold, more } from './dom.js';
import { render } from './core.js';
import { S } from '../store.js';
import { LADDERS, LADDER_ORDER, AREAS } from '../catalog.js';
import { infoButton } from './info.js';
import { ladderLevel } from '../logic/resolve.js';
import { setLadderLevel } from '../session.js';
import { ask } from './dialog.js';
import { PILATES } from '../logic/pilates.js';

/** Reine Pilates-Leitern: eigene Gruppe, nur wenn Pilates ein Ort im Plan ist. */
const onlyPilates = (id) => LADDERS[id].places.every((p) => p === PILATES);

async function manual(id, level) {
  const L = LADDERS[id];
  const cur = ladderLevel(S.ladders, id);
  const ok = await ask(`${L.name}: Stufe ${level}`, `Auf „${L.stages[level - 1].name}“ ${level > cur ? 'hoch' : 'runter'}stufen?`, { ok: 'Umstufen' });
  if (!ok) return;
  setLadderLevel(id, level, 'manuell', { location: S.meta.lastLocation ?? 'home', rucksack: false });
  render();
}

function ladderCard(id) {
  const L = LADDERS[id];
  const n = L.stages.length;
  const level = ladderLevel(S.ladders, id);
  const st = L.stages[level - 1];
  const tested = S.placement[id]?.done;
  // Zugeklappt nur Name, aktuelle Stufe und Weg; Umstufen und alle Stufen nach dem Antippen.
  return fold(
    {
      key: `leiter-${id}`,
      cls: 'ladder',
      title: L.name,
      sub: [h('span', null, st.name), h('span', { class: 'stage-bar', 'aria-hidden': 'true' }, L.stages.map((_, i) => h('span', { class: ['sbar', i < level && 'on'] })))],
      side: `${level} / ${n}`,
    },
    tested ? null : h('p', { class: 'muted small' }, 'Noch nicht eingestuft: Beim ersten Training kommt ein kurzer Test.'),
    h(
      'ol',
      { class: 'stages' },
      L.stages.map((s, i) => h('li', { class: [i + 1 === level && 'now', i + 1 < level && 'past'] }, s.name, s.hold ? h('span', { class: 'muted' }, ` · ${s.hold} s`) : null,
        i + 1 === level ? infoButton({ ladder: id, stage: st.id, optionId: `ladder:${id}`, name: st.name }, 'home') : null)),
    ),
    h(
      'div',
      { class: 'grid-2' },
      h('button', { class: 'btn btn-secondary', type: 'button', disabled: level <= 1, 'aria-label': `${L.name} eine Stufe tiefer`, onclick: () => manual(id, level - 1) }, 'Stufe tiefer'),
      h('button', { class: 'btn btn-secondary', type: 'button', disabled: level >= n, 'aria-label': `${L.name} eine Stufe höher`, onclick: () => manual(id, level + 1) }, 'Stufe höher'),
    ),
  );
}

export function renderLadders() {
  return h(
    'div',
    { class: 'page' },
    h('header', { class: 'title-block' }, h('h1', null, 'Stufenleitern')),
    h('h2', { class: 'section-head' }, 'Deine Skills'),
    LADDER_ORDER.filter((id) => LADDERS[id].skill && S.plan.skills.includes(id)).map(ladderCard),
    h('h2', { class: 'section-head' }, 'Übungs-Leitern'),
    LADDER_ORDER.filter((id) => !LADDERS[id].skill && !onlyPilates(id)).map(ladderCard),
    S.plan.places.includes(PILATES)
      ? fold({ key: 'leitern-pilates', title: 'Pilates-Leitern', sub: 'nur für die Matte' }, LADDER_ORDER.filter((id) => !LADDERS[id].skill && onlyPilates(id)).map(ladderCard))
      : null,
    fold({ key: 'leitern-weitere', title: 'Weitere Skills', sub: 'nicht in deinem Plan' },
      LADDER_ORDER.filter((id) => LADDERS[id].skill && !S.plan.skills.includes(id)).map(ladderCard)),
    more('leitern-hilfe', 'Wie funktionieren die Leitern?',
      h('p', { class: 'muted small' }, 'Beim ersten Training jeder Übung stuft dich ein kurzer Test ein. Neu testen geht in der Einheit unter „Übung anpassen“. Vorschläge zum Auf- und Absteigen kommen nach jeder Einheit.')),
  );
}
