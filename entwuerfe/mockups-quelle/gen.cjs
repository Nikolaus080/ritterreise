// Erzeugt die Trainings-Mockups (Design-Canvas) als statische .dc.html-Dateien.
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, 'project');
fs.mkdirSync(OUT, { recursive: true });

const C = { bg: '#F3ECDD', card: '#FFFBF2', line: '#D6C9AF', s2: '#EAE1CF', text: '#2A2118', muted: '#66584A', acc: '#2F5DA6', soft: '#DCE6F5', softT: '#234A86', ok: '#2E7D4F', red: '#A3342A', goldT: '#8A5A12', hint: '#E4ECF7' };

function page(title, h, body, opts = {}) {
  const root = `width: 390px; height: ${h}px; box-sizing: border-box; background: ${C.bg}; color: ${C.text}; font-family: Inter, system-ui, sans-serif; display: flex; flex-direction: column; overflow: hidden; position: relative${opts.pad === false ? '' : '; padding: 16px 20px 20px; gap: 14px'}`;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Ritterreise – ${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&amp;family=Cinzel:wght@700&amp;display=swap" rel="stylesheet">
<style>
body{margin:0}
a{color:#2F5DA6}a:hover{color:#234A86}
</style>
</helmet>
<div style="${root}">
${body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":390,"height":${h}}}'>
${opts.logic || `class Component extends DCLogic {
  renderVals() {
    return {};
  }
}`}
</script>
</body>
</html>
`;
}

const chevL = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19"></polyline></svg>`;
const chevR = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 5 16 12 9 19"></polyline></svg>`;
const infoIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="11" x2="12" y2="16"></line><circle cx="12" cy="7.5" r="0.6" fill="currentColor"></circle></svg>`;
const extIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6"></path><line x1="20" y1="4" x2="11" y2="13"></line><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"></path></svg>`;
const clockIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>`;
const checkIcon = (label = 'erledigt') => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="${C.ok}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${label}"><polyline points="5 12 10 17 19 7"></polyline></svg>`;
const penIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"></path></svg>`;
const warnIcon = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9 16H3z"></path><line x1="12" y1="10" x2="12" y2="14"></line><circle cx="12" cy="17" r="0.6" fill="currentColor"></circle></svg>`;

function header(back, title, sub, right = '') {
  return `<div style="display: flex; align-items: center; gap: 10px; min-height: 44px; flex-shrink: 0">
  <a href="${back}" aria-label="Zurück" style="width: 44px; height: 44px; flex-shrink: 0; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; display: flex; align-items: center; justify-content: center">${chevL}</a>
  <div style="display: flex; flex-direction: column; flex-grow: 1; min-width: 0">
    <h1 style="margin: 0; font-size: 22px; font-weight: 700">${title}</h1>
    ${sub ? `<span style="font-size: 13px; color: ${C.muted}">${sub}</span>` : ''}
  </div>
  ${right}
</div>`;
}

const label = (id, text, extra = '') => `<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 8px"><span id="${id}" style="font-size: 14px; font-weight: 600; color: ${C.text}">${text}</span>${extra ? `<span style="font-size: 13px; color: ${C.muted}">${extra}</span>` : ''}</div>`;

function seg(id, items, sel, h = 44) {
  const btns = items.map((t, i) => {
    const on = i === sel;
    return `<button type="button" aria-pressed="${on}" style="height: ${h}px; border-radius: 12px; border: 1px solid ${on ? C.acc : C.line}; background: ${on ? C.soft : C.card}; color: ${on ? C.softT : C.muted}; font: ${on ? 700 : 600} 15px Inter, sans-serif; cursor: pointer">${t}</button>`;
  }).join('\n    ');
  return `<div role="group" aria-labelledby="${id}" style="display: grid; grid-template-columns: repeat(${items.length}, minmax(0, 1fr)); gap: 8px">
    ${btns}
  </div>`;
}

function stepper(id, text, value, sub = '') {
  const b = (l, s) => `<button type="button" aria-label="${l}" style="width: 44px; height: 44px; border-radius: 12px; border: 0; background: ${C.s2}; color: ${C.text}; font-size: 22px; cursor: pointer">${s}</button>`;
  return `<div style="display: flex; align-items: center; gap: 10px">
    <div style="flex-grow: 1; display: flex; flex-direction: column"><label for="${id}" style="font-size: 15px; font-weight: 600">${text}</label>${sub ? `<span style="font-size: 13px; color: ${C.muted}">${sub}</span>` : ''}</div>
    ${b(text + ' weniger', '−')}
    <output id="${id}" style="min-width: 56px; text-align: center; font-size: 20px; font-weight: 700; font-variant-numeric: tabular-nums">${value}</output>
    ${b(text + ' mehr', '+')}
  </div>`;
}

function radio(title, sub, on, badge = '') {
  return `<button type="button" role="radio" aria-checked="${on}" style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; min-height: 56px; border-radius: 14px; border: ${on ? 2 : 1}px solid ${on ? C.acc : C.line}; background: ${C.card}; text-align: left; cursor: pointer; font-family: Inter, sans-serif; color: ${C.text}">
      <span style="width: 20px; height: 20px; box-sizing: border-box; border-radius: 10px; border: ${on ? `6px solid ${C.acc}` : '2px solid #8A8072'}; flex-shrink: 0" aria-hidden="true"></span>
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">
        <span style="font-size: 15px; font-weight: ${on ? 700 : 600}">${title}</span>
        <span style="font-size: 13px; color: ${C.muted}">${sub}</span>
      </span>
      ${badge ? `<span style="font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${C.soft}; color: ${C.softT}; flex-shrink: 0">${badge}</span>` : ''}
    </button>`;
}

function checkRow(title, sub, checked, badge = '', opts = {}) {
  return `<label style="display: flex; align-items: center; gap: 12px; padding: 10px 14px; min-height: ${opts.minH || 56}px; box-sizing: border-box; border-radius: 14px; border: ${checked && opts.strong ? 2 : 1}px solid ${checked && opts.strong ? C.acc : C.line}; background: ${C.card}; cursor: pointer">
      <input type="checkbox"${checked ? ' checked' : ''} style="width: 22px; height: 22px; accent-color: ${C.acc}; margin: 0; flex-shrink: 0">
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0">
        <span style="font-size: 15px; font-weight: ${checked ? 700 : 600}">${title}</span>
        ${sub ? `<span style="font-size: 13px; color: ${C.muted}">${sub}</span>` : ''}
      </span>
      ${badge ? `<span style="font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${C.soft}; color: ${C.softT}; flex-shrink: 0">${badge}</span>` : ''}
    </label>`;
}

const hintBox = (strong, text) => `<div style="background: ${C.hint}; border-radius: 14px; padding: 12px 14px; display: flex; flex-direction: column; gap: 2px">
    ${strong ? `<span style="font-size: 15px; font-weight: 700; color: ${C.softT}">${strong}</span>` : ''}
    <span style="font-size: 14px; color: ${C.text}">${text}</span>
  </div>`;

const primary = (href, text, extra = '') => `<a href="${href}" style="height: 56px; flex-shrink: 0; border-radius: 16px; background: ${C.acc}; color: #FFFFFF; font-size: 17px; font-weight: 700; display: flex; align-items: center; justify-content: center; text-decoration: none${extra}">${text}</a>`;
const primaryBtn = (text, extra = '') => `<button type="button" style="height: 56px; flex-shrink: 0; border-radius: 16px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 17px Inter, sans-serif; cursor: pointer${extra}">${text}</button>`;
const secondaryBtn = (text, extra = '') => `<button type="button" style="height: 48px; flex-shrink: 0; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 16px Inter, sans-serif; cursor: pointer${extra}">${text}</button>`;

const WEEK = [['Mo', 'Push'], ['Di', 'Pull'], ['Mi', 'Beine'], ['Do', 'Push'], ['Fr', 'Pull'], ['Sa', 'Lauf'], ['So', 'Pause']];
function weekStrip(id) {
  const cells = WEEK.map(([d, t]) => {
    let st;
    if (t === 'Pause') st = `border: 1px dashed ${C.line}; background: transparent; color: ${C.muted}`;
    else if (t === 'Lauf') st = `border: 1px solid ${C.line}; background: ${C.s2}; color: ${C.text}`;
    else st = `border: 1px solid ${C.soft}; background: ${C.soft}; color: ${C.softT}`;
    return `<button type="button" aria-label="${d}: ${t}" style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 0; border: 0; background: transparent; cursor: pointer; font-family: Inter, sans-serif">
      <span style="font-size: 12px; font-weight: 600; color: ${C.muted}">${d}</span>
      <span style="width: 100%; height: 44px; box-sizing: border-box; border-radius: 10px; ${st}; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center">${t}</span>
    </button>`;
  }).join('\n    ');
  return `<div role="group" aria-labelledby="${id}" style="display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 5px">
    ${cells}
  </div>`;
}

function nav(active) {
  const items = [
    ['Heute', '#', `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-6 8 6v9h-5v-6H9v6H4z"></path></svg>`],
    ['Fortschritt', '#', `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 9 11 13 14 20 6"></polyline></svg>`],
    ['Abenteuer', '#', `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"></path></svg>`],
    ['Mehr', 'Mehr.dc.html', `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"></circle><circle cx="12" cy="12" r="2"></circle><circle cx="19" cy="12" r="2"></circle></svg>`],
  ];
  return `<nav aria-label="Hauptnavigation" style="height: 76px; flex-shrink: 0; border-top: 1px solid ${C.line}; background: #FBF6EA; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); padding-bottom: 8px">
  ${items.map(([n, h, svg]) => `<a href="${h}"${n === active ? ' aria-current="page"' : ''} style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; font-size: 12px; font-weight: 600; color: ${n === active ? C.softT : C.muted}; text-decoration: none">
    ${svg}
    ${n}
  </a>`).join('\n  ')}
</nav>`;
}

const tag = (t, soft) => `<span style="font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${soft ? C.soft : C.s2}; color: ${soft ? C.softT : C.muted}; flex-shrink: 0">${t}</span>`;
const steps = (n, of) => `<div style="display: flex; gap: 4px" aria-hidden="true">${Array.from({ length: of }, (_, i) => `<span style="flex-grow: 1; height: 6px; border-radius: 3px; background: ${i < n ? C.acc : C.line}"></span>`).join('')}</div>`;

const files = {};

// 1 Ersteinrichtung: Plan
files['Einrichtung.dc.html'] = page('Einrichtung: Plan', 1040, `
${header('#', 'Dein Plan', 'Einrichtung · Schritt 3 von 5')}
${steps(3, 5)}
<p style="margin: 0; font-size: 15px; color: ${C.muted}">Die App baut daraus deine Woche. Später jederzeit im Tab „Mehr“ änderbar.</p>

<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('tage-l', 'Krafttage pro Woche')}
  ${seg('tage-l', ['2', '3', '4', '5', '6'], 3)}
</section>
${stepper('laeufe', 'Läufe pro Woche', '1', 'locker und Intervalle im Wechsel')}

<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('dauer-l', 'Zeit pro Einheit')}
  ${seg('dauer-l', ['30', '45', '60', '75'].map(x => x + ' Min.'), 2)}
</section>

<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('split-l', 'Split', 'vorgewählt nach 5 Tagen')}
  <div role="radiogroup" aria-labelledby="split-l" style="display: flex; flex-direction: column; gap: 6px">
    ${radio('Push/Pull/Beine/Push/Pull + Lauf', '5 Kraft + 1 Lauf · jeder Muskel 2 × pro Woche', true, 'Vorschlag')}
    ${radio('Ober-/Unterkörper + Skill-Tag', '5 Tage · A–D plus kurzer Skill-Tag', false)}
    ${radio('Ober-/Unterkörper', 'passt zu 4 Tagen · Einheiten A–D', false)}
    ${radio('Push/Pull/Beine', 'passt zu 3 oder 6 Tagen', false)}
    ${radio('Ganzkörper', 'passt zu 2–3 Tagen', false)}
  </div>
</section>

<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('woche-l', 'Deine Woche', 'Tag antippen zum Tauschen')}
  ${weekStrip('woche-l')}
  <span style="font-size: 13px; color: ${C.muted}">An diesen Tagen zählt das Spiel verpasste Trainings. Nachholen am nächsten Tag ist erlaubt.</span>
</section>

${primary('Uebungen.dc.html', 'Weiter: Übungen wählen', '; margin-top: auto')}
`);

// 2 Übungsauswahl
const groups = [['Brust', '2', true], ['Rücken', '4'], ['Arme', '2'], ['Schultern', '2'], ['Beine', '6'], ['Rumpf', '5']];
files['Uebungen.dc.html'] = page('Übungen wählen', 844, `
${header('Einrichtung.dc.html', 'Übungen wählen', 'Einrichtung · Schritt 4 von 5')}
<section style="display: flex; flex-direction: column; gap: 8px">
  <span id="ort-l" style="font-size: 14px; color: ${C.muted}">Ort</span>
  ${seg('ort-l', ['Zuhause ✓', 'Park', 'Gym'], 1)}
</section>
<nav aria-label="Muskelgruppen" style="display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; margin: 0 -20px; padding: 0 20px; flex-shrink: 0">
  ${groups.map(([g, n, on]) => `<a href="#"${on ? ' aria-current="true"' : ''} style="flex-shrink: 0; height: 40px; box-sizing: border-box; padding: 0 12px; border-radius: 20px; border: 1px solid ${on ? C.acc : C.line}; background: ${on ? C.acc : C.card}; color: ${on ? '#FFFFFF' : C.text}; font-size: 14px; font-weight: 600; display: flex; align-items: center; gap: 6px; text-decoration: none">${g}<span style="font-size: 12px; font-weight: 700; padding: 1px 6px; border-radius: 8px; background: ${on ? 'rgba(255,255,255,0.22)' : C.s2}; color: ${on ? '#FFFFFF' : C.muted}">${n}</span></a>`).join('\n  ')}
</nav>
<div style="display: flex; align-items: baseline; justify-content: space-between">
  <h2 style="margin: 0; font-size: 20px; font-weight: 700">Brust · Park</h2>
  <span style="font-size: 14px; font-weight: 600; color: ${C.softT}">2 von höchstens 2</span>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
  ${checkRow('Dips am Barren', 'Termin 1 · Push am Montag · Leiter', true, 'Vorschlag', { strong: true })}
  ${checkRow('Liegestütz mit Defizit am Barren', 'Termin 2 · Push am Donnerstag', true, 'Vorschlag', { strong: true })}
  ${checkRow('Ring-Liegestütz', 'Ringe · instabil, mehr Rumpf', false)}
  ${checkRow('Ring-Dips', 'Ringe · Leiter mit Ring-Stütz', false)}
  ${checkRow('Archer-Liegestütz', 'Boden · Weg zum einarmigen Liegestütz', false)}
</div>
${hintBox('', '2 Übungen, 2 Push-Tage: jede Übung kommt 1 × pro Woche dran und bleibt steigerbar. Für eine andere erst eine abwählen.')}
${primary('GymEinrichten.dc.html', 'Weiter: Rücken', '; margin-top: auto')}
`);

// 3 Gym einrichten
const geraete = [['Langhantel', 1], ['Kurzhanteln', 1], ['Kabelzug', 1], ['Latzug', 1], ['Kabelrudern', 1], ['Beinpresse', 1], ['Beinbeuger', 1], ['Beinstrecker', 1], ['Klimmzugstange', 1], ['Dip-Station', 1], ['Bänke', 1], ['Brustpresse', 0], ['Hackenschmidt', 0], ['Dip-Gürtel', 0], ['Hip Thrust', 0], ['Adduktoren', 0]];
files['GymEinrichten.dc.html'] = page('Gym einrichten', 1010, `
${header('Uebungen.dc.html', 'Gym einrichten', 'Erster Besuch · ca. 2 Minuten')}
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('geraete-l', 'Was gibt es in deinem Gym?', '11 von 16')}
  <div role="group" aria-labelledby="geraete-l" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px">
    ${geraete.map(([g, on]) => `<label style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 12px; border-radius: 12px; border: 1px solid ${on ? C.acc : C.line}; background: ${on ? C.soft : C.card}; cursor: pointer; font-size: 14px; font-weight: 600; color: ${on ? C.softT : C.muted}"><input type="checkbox"${on ? ' checked' : ''} style="width: 20px; height: 20px; accent-color: ${C.acc}; margin: 0; flex-shrink: 0">${g}</label>`).join('\n    ')}
  </div>
</section>

<section style="display: flex; flex-direction: column; gap: 10px">
  ${label('schritte-l', 'Gewichtsschritte', 'für Steigerungen')}
  ${stepper('s-lh', 'Langhantel', '2,5 kg')}
  ${stepper('s-kh', 'Kurzhanteln', '2 kg')}
  ${stepper('s-kb', 'Kabel und Maschinen', '5 kg')}
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
  <h2 style="margin: 0; font-size: 17px; font-weight: 700">Übungen fürs Gym</h2>
  <span style="font-size: 14px; color: ${C.text}">17 Vorschläge passen zu deinen Geräten und sind vorausgewählt.</span>
  <div style="display: flex; gap: 8px; align-items: flex-start; font-size: 14px; color: ${C.muted}">
    <span style="color: ${C.goldT}; flex-shrink: 0; margin-top: 1px">${warnIcon}</span>
    <span>Klimmzug mit Gürtel braucht einen Dip-Gürtel. Stattdessen vorgewählt: Latzug eng.</span>
  </div>
</section>

${primary('Uebungen.dc.html', 'Weiter: Übungen fürs Gym prüfen', '; margin-top: auto')}
`);

// 4a Aufwärmen: Checkliste
files['Aufwaermen.dc.html'] = page('Aufwärmen', 844, `
${header('#', 'Aufwärmen', 'Push · Park · ca. 3 Min.')}
<div style="display: flex; align-items: center; gap: 10px">
  <div style="flex-grow: 1; height: 6px; border-radius: 3px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><div style="width: 67%; height: 6px; background: ${C.acc}"></div></div>
  <span style="font-size: 13px; color: ${C.muted}">2 von 3</span>
</div>
<div style="display: flex; flex-direction: column; gap: 8px">
  ${checkRow('1 Min. locker bewegen', 'auf der Stelle, Arme kreisen', true, '', { minH: 64 })}
  ${checkRow('Handgelenke im Vierfüßlerstand', 'vor und zurück wippen', true, '', { minH: 64 })}
  ${checkRow('Scapula-Liegestütz 10 ×', 'Arme gestreckt, nur Schulterblätter', false, '', { minH: 64, strong: true })}
</div>
<span style="font-size: 13px; color: ${C.muted}">Kein Timer: abhaken, wenn erledigt.</span>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
  <h2 style="margin: 0; font-size: 17px; font-weight: 700">Danach automatisch</h2>
  <div style="display: flex; gap: 10px; align-items: flex-start">
    ${tag('Skill', true)}
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 600">1 Aufwärmsatz vor HSPU</span><span style="font-size: 13px; color: ${C.muted}">eine Stufe leichter: Pike-Liegestütz, Füße erhöht</span></div>
  </div>
  <div style="display: flex; gap: 10px; align-items: flex-start">
    ${tag('A1')}
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 600">1 Aufwärmsatz vor Dips</span><span style="font-size: 13px; color: ${C.muted}">halbe Wiederholungen: 5 statt 10</span></div>
  </div>
  <span style="font-size: 13px; color: ${C.muted}">Aufwärmsätze zählen nicht für Volumen, Steigerung oder XP.</span>
</section>

<div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
  ${primary('Aufwaermsaetze.dc.html', 'Weiter zum Skill')}
  ${secondaryBtn('Aufwärmen überspringen')}
</div>
`);

// 4b Aufwärmsatz in der Einheit
const upcoming = (n, t) => `<li style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; background: transparent; border: 1px dashed ${C.line}">
      <span style="font-size: 14px; color: ${C.muted}; width: 52px">Satz ${n}</span>
      <span style="flex-grow: 1; font-size: 15px; color: ${C.muted}">${t}</span>
    </li>`;
files['Aufwaermsaetze.dc.html'] = page('Aufwärmsatz', 844, `
<div style="display: flex; align-items: center; gap: 8px; height: 44px; flex-shrink: 0">
  <a href="Aufwaermen.dc.html" aria-label="Zurück" style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; display: flex; align-items: center; justify-content: center">${chevL}</a>
  <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Push · Park</span>
  <span style="display: flex; align-items: center; gap: 5px; font-size: 15px; color: ${C.muted}; font-variant-numeric: tabular-nums">${clockIcon} 4:10 / 60:00</span>
</div>
<div style="display: flex; align-items: center; gap: 10px">
  <div style="flex-grow: 1; height: 6px; border-radius: 3px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><div style="width: 4%; height: 6px; background: ${C.acc}"></div></div>
  <span style="font-size: 13px; color: ${C.muted}">Übung 1 von 8</span>
</div>
<section style="display: flex; flex-direction: column; gap: 6px">
  <div style="display: flex; align-items: center; gap: 10px">
    ${tag('Skill', true)}
    <h1 style="margin: 0; font-size: 26px; font-weight: 700; flex-grow: 1">HSPU</h1>
    <button type="button" aria-label="Technik-Hinweis" style="width: 44px; height: 44px; border-radius: 22px; border: 1px solid ${C.line}; background: transparent; color: ${C.muted}; display: flex; align-items: center; justify-content: center; cursor: pointer">${infoIcon}</button>
  </div>
  <span style="font-size: 14px; color: ${C.muted}">Stufe 3 von 9 · Pike-Liegestütz mit Defizit · Ziel 3 × 3–6 · RIR ≥ 2</span>
</section>

<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  <li style="display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: 14px; background: ${C.card}; border: 2px solid ${C.acc}">
    <div style="display: flex; align-items: center; gap: 8px">
      <span style="font-size: 14px; font-weight: 700; color: ${C.softT}; flex-grow: 1">Aufwärmsatz</span>
      <span style="font-size: 12px; font-weight: 600; color: ${C.muted}">zählt nicht</span>
    </div>
    <span style="font-size: 18px; font-weight: 700">Pike-Liegestütz, Füße erhöht × 3</span>
    <span style="font-size: 14px; color: ${C.muted}">Eine Stufe leichter, ruhig und sauber. Nichts eintragen.</span>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      <button type="button" style="height: 48px; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 15px Inter, sans-serif; cursor: pointer">Überspringen</button>
      <button type="button" style="height: 48px; border-radius: 14px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 15px Inter, sans-serif; cursor: pointer">Erledigt</button>
    </div>
  </li>
  ${upcoming(1, 'Ziel 5 Wdh.')}
  ${upcoming(2, 'Ziel 5 Wdh.')}
  ${upcoming(3, 'Ziel 4 Wdh.')}
</ol>

<section style="margin-top: auto; background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
  <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">So sieht es im Gym aus</span>
  <span style="font-size: 15px; font-weight: 600">Kniebeuge · Arbeitsgewicht 60 kg</span>
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
    <div style="background: ${C.s2}; border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column"><span style="font-size: 13px; color: ${C.muted}">50 % × 8</span><span style="font-size: 17px; font-weight: 700">30 kg</span></div>
    <div style="background: ${C.s2}; border-radius: 12px; padding: 10px 12px; display: flex; flex-direction: column"><span style="font-size: 13px; color: ${C.muted}">75 % × 3</span><span style="font-size: 17px; font-weight: 700">45 kg</span></div>
  </div>
</section>
`);

// 5 Leistungsabfall (Bottom Sheet über „Heute“)
files['Leistungsabfall.dc.html'] = page('Erholung prüfen', 844, `
<div aria-hidden="true" style="padding: 20px 20px 0; display: flex; flex-direction: column; gap: 14px">
  <div style="display: flex; align-items: center; height: 44px"><span style="font-family: Cinzel, Georgia, serif; font-size: 24px; font-weight: 700; color: #8E2F2A; letter-spacing: 0.5px">Ritterreise</span></div>
  <h2 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.3px">Nächste Einheit</h2>
  <div style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 16px; display: flex; flex-direction: column; gap: 6px">
    <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Donnerstag</span>
    <span style="font-size: 22px; font-weight: 600">Push</span>
    <span style="font-size: 14px; color: ${C.muted}">ca. 60 Min. · 8 Übungen</span>
  </div>
</div>
<div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(42, 33, 24, 0.45)"></div>
<section role="dialog" aria-modal="true" aria-labelledby="erh-t" style="position: absolute; left: 0; right: 0; bottom: 0; background: ${C.card}; border-radius: 24px 24px 0 0; padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 14px">
  <span style="align-self: center; width: 40px; height: 5px; border-radius: 3px; background: ${C.line}" aria-hidden="true"></span>
  <div style="display: flex; flex-direction: column; gap: 4px">
    <h1 id="erh-t" style="margin: 0; font-size: 24px; font-weight: 700">Erholung prüfen</h1>
    <span style="font-size: 15px; color: ${C.muted}">Diese Woche sind 2 Übungen schlechter geworden.</span>
  </div>
  <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
    <li style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border-radius: 12px; background: ${C.bg}">
      <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Klimmzüge</span>
      <span style="font-size: 14px; color: ${C.muted}; font-variant-numeric: tabular-nums">9 · 8 · 8 → 7 · 6 · 6</span>
    </li>
    <li style="display: flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 14px; border-radius: 12px; background: ${C.bg}">
      <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Dips am Barren</span>
      <span style="font-size: 14px; color: ${C.muted}; font-variant-numeric: tabular-nums">12 · 11 · 10 → 10 · 9 · 8</span>
    </li>
  </ul>
  <span style="font-size: 15px">Wie waren Schlaf, Essen und Stress in den letzten Tagen?</span>
  <button type="button" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; min-height: 64px; border-radius: 16px; border: 0; background: ${C.acc}; color: #FFFFFF; font-family: Inter, sans-serif; cursor: pointer">
    <span style="font-size: 17px; font-weight: 700">Diese Woche leichter</span>
    <span style="font-size: 13px; font-weight: 500">RIR 3–4 · keine Level-ups · Sätze wie geplant · bis Sonntag</span>
  </button>
  ${secondaryBtn('Normal weitertrainieren')}
  <span style="font-size: 14px; color: ${C.muted}; text-align: center">Krank, verletzt oder im Urlaub? <a href="#" style="font-weight: 600">Pause-Modus</a></span>
</section>
`, { pad: false });

// 6 Übung mit ⓘ und Notiz
files['Technik.dc.html'] = page('Technik-Hinweis und Notiz', 844, `
<div aria-hidden="true" style="padding: 16px 20px 0; display: flex; flex-direction: column; gap: 12px">
  <div style="display: flex; align-items: center; gap: 8px; height: 44px">
    <span style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; display: flex; align-items: center; justify-content: center">${chevL}</span>
    <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Pull · Park</span>
    <span style="font-size: 15px; color: ${C.muted}">6:30 / 60:00</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px">
    ${tag('Skill', true)}
    <span style="margin: 0; font-size: 26px; font-weight: 700; flex-grow: 1">Muscle-up</span>
    <span style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 22px; border: 2px solid ${C.acc}; background: ${C.soft}; color: ${C.softT}; display: flex; align-items: center; justify-content: center">${infoIcon}</span>
  </div>
  <span style="font-size: 14px; color: ${C.muted}">Stufe 2 von 6 · Explosiver Klimmzug bis zur Hüfte · 3–4 × 3–5</span>
  <span style="display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 12px; border-radius: 12px; background: ${C.s2}; font-size: 14px">${penIcon} Stange Mitte, Griff 2 cm breiter …</span>
</div>
<div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(42, 33, 24, 0.45)"></div>
<section role="dialog" aria-modal="true" aria-labelledby="tech-t" style="position: absolute; left: 0; right: 0; bottom: 0; background: ${C.card}; border-radius: 24px 24px 0 0; padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 14px">
  <span style="align-self: center; width: 40px; height: 5px; border-radius: 3px; background: ${C.line}" aria-hidden="true"></span>
  <div style="display: flex; align-items: flex-start; gap: 10px">
    <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">
      <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Muscle-up · Stufe 2</span>
      <h1 id="tech-t" style="margin: 0; font-size: 22px; font-weight: 700">Explosiver Klimmzug bis zur Hüfte</h1>
    </div>
    <button type="button" aria-label="Schließen" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 0; background: ${C.s2}; color: ${C.text}; font-size: 20px; cursor: pointer">×</button>
  </div>
  <a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 64px; box-sizing: border-box; padding: 10px 14px; border-radius: 16px; border: 1px solid ${C.acc}; background: ${C.soft}; color: ${C.softT}; text-decoration: none">
    <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 700">Bewegung ansehen</span><span style="font-size: 13px; color: ${C.text}">kurzes Video · öffnet YouTube bzw. Safari</span></span>
    ${extIcon}
  </a>
  <span style="font-size: 13px; color: ${C.muted}">Link geprüft für genau diese Stufe. Nichts wird in der App geladen.</span>
  <div style="display: flex; flex-direction: column; gap: 6px">
    <label for="notiz" style="font-size: 14px; font-weight: 600">Deine Notiz zu Muscle-up</label>
    <textarea id="notiz" rows="3" style="box-sizing: border-box; width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid ${C.line}; background: #FFFFFF; color: ${C.text}; font: 400 16px/1.4 Inter, sans-serif; resize: none">Stange Mitte, Griff 2 cm breiter als schulterbreit. Knie leicht anziehen.</textarea>
    <span style="font-size: 13px; color: ${C.muted}">Gilt für alle Stufen dieser Übung. Nur auf diesem iPhone gespeichert.</span>
  </div>
  ${primaryBtn('Fertig', '; height: 52px')}
</section>
`, { pad: false });

// 7a Lauf eintragen (geplant, Intervalle)
const field = (id, lbl, val, unit, ro) => `<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
    <label for="${id}" style="font-size: 13px; color: ${C.muted}">${lbl}</label>
    <div style="display: flex; align-items: center; height: 48px; box-sizing: border-box; padding: 0 10px; border-radius: 12px; border: 1px solid ${ro ? C.s2 : C.line}; background: ${ro ? C.s2 : '#FFFFFF'}">
      <input id="${id}" value="${val}"${ro ? ' readonly' : ''} inputmode="decimal" style="width: 100%; min-width: 0; border: 0; background: transparent; font: 700 18px Inter, sans-serif; color: ${C.text}; font-variant-numeric: tabular-nums; padding: 0">
      <span style="font-size: 13px; color: ${C.muted}; flex-shrink: 0">${unit}</span>
    </div>
  </div>`;
files['Lauf.dc.html'] = page('Lauf eintragen', 900, `
${header('#', 'Lauf eintragen', 'Samstag · geplanter Lauf der Woche')}
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('art-l', 'Art', 'letzte Woche: locker')}
  ${seg('art-l', ['Locker', 'Intervalle'], 1, 48)}
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
  <div style="display: flex; align-items: baseline; justify-content: space-between">
    <h2 style="margin: 0; font-size: 17px; font-weight: 700">Intervalle</h2>
    <span style="font-size: 13px; color: ${C.muted}">Plan: 6–8 × 400 m, 90 s Pause</span>
  </div>
  ${stepper('anzahl', 'Anzahl', '7')}
  <div style="display: flex; flex-direction: column; gap: 6px">
    <span id="len-l" style="font-size: 14px; color: ${C.muted}">Strecke je Intervall</span>
    ${seg('len-l', ['200 m', '400 m', '800 m'], 1, 40)}
  </div>
  ${field('schnitt', 'Ø Zeit je Intervall', '1:52', 'min')}
</section>

<section style="display: flex; flex-direction: column; gap: 6px">
  <span style="font-size: 14px; font-weight: 600">Aufwärmen</span>
  ${checkRow('5 Min. locker einlaufen', '', true, '', { minH: 48 })}
  ${checkRow('3 Steigerungsläufe', 'vor Intervallen', true, '', { minH: 48 })}
</section>

<section style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
  ${field('km', 'Strecke gesamt', '5,2', 'km')}
  ${field('zeit', 'Zeit', '34:10', 'min')}
  ${field('pace', 'Pace', '6:34', '/km', true)}
</section>

<div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
  <span style="font-size: 13px; color: ${C.muted}; text-align: center">Zählt als Beintag für Spiel und Häufigkeit, nicht als harte Sätze.</span>
  ${primaryBtn('Lauf speichern')}
</div>
`);

// 7b Zusätzlicher Lauf
files['LaufExtra.dc.html'] = page('Zusätzlicher Lauf', 844, `
${header('#', 'Läufe', 'Dienstag · diese Woche')}
<div style="display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 14px; background: ${C.card}; border: 1px solid ${C.line}">
  <span style="width: 18px; height: 18px; box-sizing: border-box; border-radius: 9px; border: 2px dashed ${C.muted}; flex-shrink: 0" aria-hidden="true"></span>
  <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">
    <span style="font-size: 15px; font-weight: 700">Geplanter Lauf · Intervalle</span>
    <span style="font-size: 13px; color: ${C.muted}">Samstag · noch offen</span>
  </div>
</div>

<section style="background: ${C.card}; border: 2px solid ${C.acc}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
  <div style="display: flex; align-items: center; gap: 8px">
    <h1 style="margin: 0; font-size: 20px; font-weight: 700; flex-grow: 1">Zusätzlicher Lauf</h1>
    ${tag('freiwillig', true)}
  </div>
  <div style="display: flex; flex-direction: column; gap: 6px">
    <span id="art2-l" style="font-size: 14px; color: ${C.muted}">Art</span>
    ${seg('art2-l', ['Locker', 'Intervalle'], 0, 44)}
  </div>
  <div style="display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px">
    ${field('km2', 'Strecke', '4,0', 'km')}
    ${field('zeit2', 'Zeit', '26:30', 'min')}
    ${field('pace2', 'Pace', '6:38', '/km', true)}
  </div>
  <div style="display: flex; gap: 8px; align-items: flex-start; padding: 10px 12px; border-radius: 12px; background: ${C.hint}; font-size: 14px; color: ${C.softT}">
    <span style="flex-shrink: 0; margin-top: 1px">${infoIcon}</span>
    <span>Morgen ist Beintag. Lieber locker und kurz.</span>
  </div>
</section>

<span style="font-size: 14px; color: ${C.muted}">Zählt für Ausdauer, Spiel und Lauf-Log. Nie Pflicht: fehlt er, passiert nichts.</span>

${primaryBtn('Zusätzlichen Lauf speichern', '; margin-top: auto')}
`);

// 8a Tab „Mehr“
const row = (title, sub, right, href = '#') => `<a href="${href}" style="display: flex; align-items: center; gap: 12px; min-height: 60px; box-sizing: border-box; padding: 8px 16px; color: ${C.text}; text-decoration: none; border-top: 1px solid ${C.s2}">
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 16px; font-weight: 600">${title}</span>${sub ? `<span style="font-size: 13px; color: ${C.muted}">${sub}</span>` : ''}</span>
      ${right || `<span style="color: ${C.muted}; display: flex">${chevR}</span>`}
    </a>`;
const sw = (lbl, on) => `<button type="button" role="switch" aria-checked="${on}" aria-label="${lbl}" style="width: 51px; height: 31px; flex-shrink: 0; border-radius: 16px; border: 0; background: ${on ? C.acc : '#B9AD96'}; padding: 2px; display: flex; justify-content: ${on ? 'flex-end' : 'flex-start'}; cursor: pointer"><span style="width: 27px; height: 27px; border-radius: 14px; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,0.25)"></span></button>`;
const swRow = (title, sub, on) => `<div style="display: flex; align-items: center; gap: 12px; min-height: 60px; box-sizing: border-box; padding: 8px 16px; border-top: 1px solid ${C.s2}">
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 600">${title}</span>${sub ? `<span style="font-size: 13px; color: ${C.muted}">${sub}</span>` : ''}</span>
      ${sw(title, on)}
    </div>`;
const group = (title, rows) => `<section style="display: flex; flex-direction: column; gap: 6px">
  <h2 style="margin: 0 0 0 4px; font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">${title}</h2>
  <div style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 16px; overflow: hidden; display: flex; flex-direction: column">
    ${rows.join('\n    ').replace('border-top: 1px solid ' + C.s2, 'border-top: 0')}
  </div>
</section>`;
files['Mehr.dc.html'] = page('Mehr', 844, `
<main style="flex-grow: 1; min-height: 0; padding: 20px 20px 12px; display: flex; flex-direction: column; gap: 16px; overflow: hidden">
  <h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.3px">Mehr</h1>
  ${group('Training', [
    row('Plan anpassen', '5 Kraft + 1 Lauf · 60 Min. · Push/Pull/Beine', '', 'PlanAnpassen.dc.html'),
    row('Übungen je Ort', 'Zuhause, Park, Gym'),
    row('Orte und Ausrüstung', 'Gewichte zuhause · Gym einrichten', '', 'GymEinrichten.dc.html'),
    swRow('Aufwärmen anbieten', 'Checkliste + Aufwärmsätze', true),
    row('Pause-Modus', 'krank, verletzt, Urlaub, Prüfungen'),
  ])}
  ${group('Spiel', [swRow('Ritterreise-Spiel', 'aus: nur Training und Statistik', true)])}
  ${group('Daten', [
    row('Backup exportieren', 'zuletzt vor 6 Tagen'),
    row('Backup importieren', ''),
  ])}
  <span style="font-size: 13px; color: ${C.muted}; text-align: center">Alle Daten bleiben auf diesem iPhone.</span>
</main>
${nav('Mehr')}
`, { pad: false });

// 8b Plan anpassen
const vol = [['Brust', 14], ['Rücken', 16], ['Schultern', 12], ['Arme', 8], ['Beine', 14], ['Rumpf', 10]];
const volRow = ([g, n]) => {
  const low = n < 10;
  return `<li style="display: grid; grid-template-columns: 72px minmax(0, 1fr) 92px; align-items: center; gap: 8px; height: 28px">
      <span style="font-size: 14px; font-weight: 600">${g}</span>
      <span style="position: relative; height: 10px; border-radius: 5px; background: ${C.s2}" aria-hidden="true">
        <span style="position: absolute; top: -3px; bottom: -3px; left: 40%; width: 40%; border-left: 1px dashed ${C.muted}; border-right: 1px dashed ${C.muted}"></span>
        <span style="position: absolute; top: 0; bottom: 0; left: 0; width: ${n * 4}%; border-radius: 5px; background: ${low ? C.red : C.acc}"></span>
      </span>
      <span style="font-size: 14px; font-weight: ${low ? 700 : 500}; color: ${low ? C.red : C.muted}; text-align: right">${n}${low ? ' · zu wenig' : ''}</span>
    </li>`;
};
const chipT = (t, on) => `<button type="button" aria-pressed="${on}" style="height: 40px; padding: 0 12px; border-radius: 20px; border: 1px solid ${on ? C.acc : C.line}; background: ${on ? C.soft : C.card}; color: ${on ? C.softT : C.muted}; font: ${on ? 700 : 600} 14px Inter, sans-serif; cursor: pointer">${on ? '✓ ' : ''}${t}</button>`;
files['PlanAnpassen.dc.html'] = page('Plan anpassen', 1240, `
${header('Mehr.dc.html', 'Plan anpassen', 'Änderungen gelten ab der nächsten Einheit')}
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('t2-l', 'Krafttage pro Woche')}
  ${seg('t2-l', ['2', '3', '4', '5', '6'], 3)}
</section>
${stepper('l2', 'Läufe pro Woche', '1')}
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('d2-l', 'Zeit pro Einheit', 'geändert: vorher 60')}
  ${seg('d2-l', ['30', '45', '60', '75'].map(x => x + ' Min.'), 1)}
</section>
<a href="Einrichtung.dc.html" style="display: flex; align-items: center; gap: 12px; min-height: 60px; box-sizing: border-box; padding: 8px 14px; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; text-decoration: none">
  <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 13px; color: ${C.muted}">Split</span><span style="font-size: 15px; font-weight: 700">Push/Pull/Beine/Push/Pull + Lauf</span></span>
  <span style="color: ${C.muted}; display: flex">${chevR}</span>
</a>
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('w2-l', 'Wochentage', 'Tag antippen zum Tauschen')}
  ${weekStrip('w2-l')}
</section>
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('sp-l', 'Schwerpunkt')}
  ${seg('sp-l', ['Muskeln', 'Ausgeglichen', 'Skills'], 1)}
</section>
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('hs-l', 'Hauptskills', '4 gewählt')}
  <div role="group" aria-labelledby="hs-l" style="display: flex; flex-wrap: wrap; gap: 6px">
    ${chipT('HSPU', true)}${chipT('Muscle-up', true)}${chipT('Planche', true)}${chipT('L-Sit → V-Sit', true)}${chipT('Front Lever', false)}${chipT('Handstand frei', false)}${chipT('Pistol', false)}${chipT('Nordic Curl', false)}
  </div>
</section>
<section style="display: flex; flex-direction: column; gap: 8px">
  ${label('o-l', 'Orte')}
  <div role="group" aria-labelledby="o-l" style="display: flex; flex-wrap: wrap; gap: 6px">${chipT('Zuhause', true)}${chipT('Park', true)}${chipT('Gym', true)}</div>
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
  <div style="display: flex; align-items: baseline; justify-content: space-between">
    <h2 style="margin: 0; font-size: 17px; font-weight: 700">Harte Sätze pro Woche</h2>
    <span style="font-size: 13px; color: ${C.muted}">Ziel 10–20</span>
  </div>
  <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px">
    ${vol.map(volRow).join('\n    ')}
  </ul>
  <div style="display: flex; gap: 8px; align-items: flex-start; font-size: 14px; color: ${C.red}">
    <span style="flex-shrink: 0; margin-top: 1px">${warnIcon}</span>
    <span>Bei 45 Min. fallen zuerst Isolationsübungen weg. Arme kommen nur auf 8 Sätze.</span>
  </div>
</section>

<span style="font-size: 13px; color: ${C.muted}">Ein Planwechsel ändert keine Stufen, Gewichte oder Spielstände.</span>
${primaryBtn('Änderungen speichern', '; margin-top: auto')}
`);

require('./spiel.cjs')({ C, page, header, tag, files, nav, primary, primaryBtn, secondaryBtn, checkIcon, chevR });
require('./push.cjs')({ C, page, header, label, seg, tag, nav, checkRow, hintBox, primary, secondaryBtn, checkIcon, chevL, clockIcon, infoIcon, extIcon, penIcon, warnIcon });
for (const [n, html] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), html);

// canvas.json in project/ wird von Hand gepflegt (Lage und Titel der Artboards).
console.log('ok', Object.keys(files).length);
