// Spiel-Bildschirme (Abschnitt 9). Wird von gen.js mit den gemeinsamen Bausteinen aufgerufen.
const fs = require('fs');
const path = require('path');

module.exports = function spiel(h) {
  const { C, page, header, tag, files, nav, primary, primaryBtn, secondaryBtn, checkIcon, chevR } = h;
  const G = { red: '#8E2F2A', red2: '#B83A2C', goldT: '#8A5A12', goldB: '#C99A3E', goldF: '#FBF1D9' };
  const figDir = path.join(__dirname, 'figs');
  const fig = (i, w, label) => {
    let s = fs.readFileSync(path.join(figDir, i + '.svg'), 'utf8');
    s = s.replace(/width="\d+" height="\d+"/, `width="${w}" height="${w * 1.25}"`);
    if (label) s = s.replace(/aria-label="[^"]*"/, `aria-label="${label}"`);
    return s;
  };
  const cinzel = (txt, size = 26, tagName = 'h1', id = '') => `<${tagName}${id ? ` id="${id}"` : ''} style="margin: 0; font-family: Cinzel, Georgia, serif; font-size: ${size}px; font-weight: 700; color: ${G.red}; letter-spacing: 0.3px">${txt}</${tagName}>`;
  const goldTag = (t) => `<span style="font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${G.goldF}; color: ${G.goldT}; border: 1px solid ${G.goldB}; flex-shrink: 0">${t}</span>`;
  const bar = (pct, color, h = 8, bg = C.s2) => `<span style="display: block; height: ${h}px; border-radius: ${h / 2}px; background: ${bg}; overflow: hidden" aria-hidden="true"><span style="display: block; width: ${pct}%; height: ${h}px; background: ${color}"></span></span>`;
  const lockIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path></svg>`;
  const gateIcon = (open) => open
    ? `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"></path><path d="M6 21V10a6 6 0 0 1 12 0v11"></path><polyline points="9 14 11 16 15 12"></polyline></svg>`
    : `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V9a8 8 0 0 1 16 0v12z"></path><line x1="12" y1="5" x2="12" y2="21"></line><line x1="4" y1="13" x2="20" y2="13"></line></svg>`;

  // Siegel: broken (früher gebrochen), now (bricht gerade), locked
  function seal(state, n, size = 52) {
    const lab = { broken: `Siegel ${n}: gebrochen`, now: `Siegel ${n}: bricht jetzt`, locked: `Siegel ${n}: verschlossen` }[state];
    if (state === 'locked') return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" role="img" aria-label="${lab}"><circle cx="20" cy="20" r="17" fill="${C.s2}" stroke="${C.line}" stroke-width="2"></circle><rect x="14" y="19" width="12" height="9" rx="2" fill="none" stroke="${C.muted}" stroke-width="2"></rect><path d="M16.5 19v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="${C.muted}" stroke-width="2"></path></svg>`;
    if (state === 'broken') return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" role="img" aria-label="${lab}"><circle cx="20" cy="20" r="17" fill="${G.goldF}" stroke="${G.goldB}" stroke-width="2"></circle><polyline points="13 20 18 25 27 15" fill="none" stroke="${G.goldT}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></polyline></svg>`;
    return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" role="img" aria-label="${lab}"><circle cx="20" cy="20" r="19" fill="none" stroke="${G.goldB}" stroke-width="2" stroke-dasharray="3 3"></circle><path d="M20 4 L31 9 L36 20 L31 31 L20 36 L9 31 L4 20 L9 9 Z" fill="${G.red}"></path><circle cx="20" cy="20" r="9" fill="none" stroke="#B4564F" stroke-width="2"></circle><polyline points="20 4 18 12 22 17 17 24 21 29 19 36" fill="none" stroke="${C.bg}" stroke-width="2" stroke-linejoin="round"></polyline></svg>`;
  }

  // 1 Stand-Aufstieg: Knappe
  const talent = (n, t) => `<li style="display: flex; align-items: center; gap: 10px; min-height: 40px">${checkIcon('gesetzt')}<span style="flex-grow: 1; font-size: 15px; font-weight: 600">${n}</span><span style="font-size: 13px; color: ${C.muted}">${t}</span></li>`;
  files['SpielStand.dc.html'] = page('Stand-Aufstieg: Knappe', 844, `
<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding-top: 12px; text-align: center">
  <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Neuer Stand · 3 von 4</span>
  ${cinzel('Du bist jetzt Knappe', 28)}
  <span style="font-size: 15px; color: ${C.muted}">Alle vier Bauern-Talente sind gesetzt.</span>
</div>

<div style="display: flex; align-items: flex-end; justify-content: center; gap: 18px; padding: 16px; border-radius: 20px; background: ${G.goldF}; border: 2px solid ${G.goldB}">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; opacity: 0.7">${fig(1, 64, 'Freibauer, vorher')}<span style="font-size: 12px; font-weight: 600; color: ${C.muted}">Freibauer</span></div>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="${G.goldT}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="margin-bottom: 52px"><line x1="4" y1="12" x2="19" y2="12"></line><polyline points="13 6 19 12 13 18"></polyline></svg>
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px">${fig(3, 96, 'Knappe, jetzt')}<span style="font-size: 13px; font-weight: 700; color: ${G.goldT}">Knappe</span></div>
</div>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 12px 16px; display: flex; flex-direction: column; gap: 2px">
  <h2 style="margin: 0 0 4px; font-size: 15px; font-weight: 700">Bauern-Talente</h2>
  <ul style="list-style: none; margin: 0; padding: 0">
    ${talent('Fleiß', '+5 % Spieler-XP')}
    ${talent('Zähigkeit', '+10 % Lebenspunkte')}
    ${talent('Feldscher', 'Training heilt mehr')}
    ${talent('Glückspilz', 'Truhen öfter selten')}
  </ul>
</section>

<section style="display: flex; flex-direction: column; gap: 8px">
  <h2 style="margin: 0; font-size: 15px; font-weight: 700">Neu ab jetzt</h2>
  <div style="display: flex; gap: 10px; align-items: center; font-size: 15px"><span style="color: ${G.red}; display: flex">${gateIcon(false)}</span>Die fünf Klassentore werden sichtbar.</div>
  <div style="display: flex; gap: 10px; align-items: center; font-size: 15px; flex-wrap: wrap">${goldTag('Gambeson')}${goldTag('Faustschild')}${goldTag('Kurzschwert')}</div>
</section>

<div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
  ${primary('SpielWegkreuzung.dc.html', 'Zur Wegkreuzung')}
  ${secondaryBtn('Später ansehen')}
</div>
`);

  // 2 Wegkreuzung: Klassentore
  const gates = [
    ['Ritter', 'Brust', '30 saubere Liegestütz', 80, '24 von 30', false, 2],
    ['Assassine', 'Rücken', '10 strikte Klimmzüge', 100, 'seit der Einstufung', true, 1],
    ['Magier', 'Schultern', 'Wand-Handstand 60 s', 100, 'seit Woche 3', true, 3],
    ['Mönch', 'Arme + Rumpf', 'Hollow Hold 30 s', 100, 'seit der Einstufung', true, 2],
    ['Paladin', 'Beine', 'tiefe Kniebeuge, Sprunggelenk beweglich', 50, 'Hocke 30 s von 60 s', false, 1],
  ];
  const gateRow = ([k, g, w, pct, st, open, sp]) => `<li style="display: flex; gap: 12px; padding: 12px 14px; border-radius: 16px; background: ${C.card}; border: ${open ? 2 : 1}px solid ${open ? G.goldB : C.line}">
      <span style="width: 40px; height: 40px; flex-shrink: 0; border-radius: 12px; background: ${open ? G.goldF : C.s2}; color: ${open ? G.goldT : C.muted}; display: flex; align-items: center; justify-content: center">${gateIcon(open)}</span>
      <span style="flex-grow: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
        <span style="display: flex; align-items: baseline; gap: 8px"><span style="font-family: Cinzel, Georgia, serif; font-size: 17px; font-weight: 700; color: ${G.red}">${k}</span><span style="font-size: 13px; color: ${C.muted}">${g}</span></span>
        <span style="font-size: 14px">Tor: ${w}</span>
        ${bar(pct, open ? G.goldB : C.acc, 6)}
        <span style="display: flex; justify-content: space-between; gap: 8px; font-size: 13px; color: ${C.muted}"><span>${open ? 'Tor offen ' : ''}${st}</span><span style="font-weight: 700; color: ${G.goldT}; white-space: nowrap">${sp} ${sp === 1 ? 'Punkt' : 'Punkte'}</span></span>
      </span>
    </li>`;
  files['SpielWegkreuzung.dc.html'] = page('Wegkreuzung: Klassentore', 960, `
${header('SpielStand.dc.html', '', '')}
<div style="display: flex; flex-direction: column; gap: 6px; margin-top: -6px">
  ${cinzel('Die Wegkreuzung', 26)}
  <span style="font-size: 15px; color: ${C.muted}">Du musst nicht wählen. Alle fünf Klassen wachsen gleichzeitig, jede mit den Übungen ihrer Muskelgruppe.</span>
</div>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px">
  ${gates.map(gateRow).join('\n  ')}
</ul>
<div style="background: ${C.hint}; border-radius: 14px; padding: 12px 14px; font-size: 14px">Skillpunkte kommen aus dem Klassenlevel und warten am Tor, bis es offen ist. Welche Äste wachsen, entscheidet dein Training.</div>
${primary('#', 'Zum Talentbaum', '; margin-top: auto')}
`);
  // Kopfzeile ohne Titel aufräumen
  files['SpielWegkreuzung.dc.html'] = files['SpielWegkreuzung.dc.html'].replace(/<div style="display: flex; flex-direction: column; flex-grow: 1; min-width: 0">\s*<h1[^>]*><\/h1>\s*<\/div>/, '<span style="flex-grow: 1; font-size: 15px; font-weight: 600">Abenteuer</span>');

  // 3 Klassenprüfung: Siegel bricht
  files['SpielSiegel.dc.html'] = page('Siegel bricht', 844, `
<div style="display: flex; flex-direction: column; align-items: center; gap: 6px; padding-top: 12px; text-align: center">
  <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Prüfung beim Waffenmeister bestanden</span>
  ${cinzel('Ein Siegel bricht', 28)}
  <span style="font-size: 15px; color: ${C.muted}">Magier · Ast HSPU</span>
</div>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 16px; display: flex; flex-direction: column; gap: 14px">
  <div style="display: flex; flex-direction: column; gap: 6px">
    <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 8px"><span style="font-size: 15px; font-weight: 700">Wand-HSPU negativ</span><span style="font-size: 14px; color: ${C.muted}">Stufe 5 von 9</span></div>
    <div style="position: relative">${bar(56, G.goldB, 10)}
      <span style="position: absolute; top: -3px; bottom: -3px; left: 25%; border-left: 2px solid ${C.card}"></span><span style="position: absolute; top: -3px; bottom: -3px; left: 50%; border-left: 2px solid ${C.card}"></span><span style="position: absolute; top: -3px; bottom: -3px; left: 75%; border-left: 2px solid ${C.card}"></span>
    </div>
  </div>
  <ol style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; text-align: center">
    <li style="display: flex; flex-direction: column; align-items: center; gap: 4px">${seal('broken', 1)}<span style="font-size: 12px; color: ${C.muted}">25 %</span></li>
    <li style="display: flex; flex-direction: column; align-items: center; gap: 4px">${seal('now', 2, 60)}<span style="font-size: 12px; font-weight: 700; color: ${G.red}">50 %</span></li>
    <li style="display: flex; flex-direction: column; align-items: center; gap: 4px">${seal('locked', 3)}<span style="font-size: 12px; color: ${C.muted}">75 %</span></li>
    <li style="display: flex; flex-direction: column; align-items: center; gap: 4px">${seal('locked', 4)}<span style="font-size: 12px; color: ${C.muted}">gemeistert</span></li>
  </ol>
</section>

<section style="background: ${G.goldF}; border: 2px solid ${G.goldB}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
  <div style="display: flex; align-items: center; gap: 8px">${goldTag('Talent 2 frei')}<span style="font-size: 13px; color: ${G.goldT}">Spezialattacke</span></div>
  <span style="font-family: Cinzel, Georgia, serif; font-size: 22px; font-weight: 700; color: ${G.red}">Meteor</span>
  <span style="font-size: 15px">Großer Feuerschaden. Aufgeladen, wenn HSPU in der Einheit trainiert wurde.</span>
  <span style="font-size: 14px; color: ${G.goldT}; font-weight: 600">3 Magier-Skillpunkte warten.</span>
</section>

<div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 14px; background: ${C.card}; border: 1px solid ${C.line}">
  <span style="flex-grow: 1; font-size: 15px">Neuer Titel: <b style="font-family: Cinzel, Georgia, serif; color: ${G.red}">Zauberer</b></span>
  ${goldTag('+ Spitzhut')}
</div>
<span style="font-size: 13px; color: ${C.muted}; text-align: center">Ein gebrochenes Siegel bleibt offen, auch nach einem Downgrade.</span>

<div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
  ${primary('#', 'Talent setzen')}
  ${secondaryBtn('Später')}
</div>
`);

  // 4 Ritual halten: Halte-Zauber im Halte-Timer
  const N = 20, lit = 14, cx = 120, cy = 120, r = 104;
  const runes = Array.from({ length: N }, (_, i) => {
    const a = (i / N) * 2 * Math.PI - Math.PI / 2;
    const x = (cx + r * Math.cos(a)).toFixed(1), y = (cy + r * Math.sin(a)).toFixed(1);
    const on = i < lit;
    return `<rect x="${(x - 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="12" height="12" transform="rotate(45 ${x} ${y})" fill="${on ? G.goldB : C.s2}" stroke="${on ? G.goldT : C.line}" stroke-width="1.5"></rect>`;
  }).join('');
  const setRow = (n, t, state) => `<li style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; background: ${state === 'next' ? 'transparent' : C.card}; border: 1px ${state === 'next' ? 'dashed' : 'solid'} ${C.line}">
      ${state === 'done' ? checkIcon() : state === 'now' ? `<span style="width: 18px; height: 18px; box-sizing: border-box; border-radius: 9px; border: 5px solid ${C.acc}" aria-hidden="true"></span>` : `<span style="width: 18px" aria-hidden="true"></span>`}
      <span style="font-size: 14px; color: ${C.muted}; width: 52px">Satz ${n}</span>
      <span style="flex-grow: 1; font-size: 15px; font-weight: ${state === 'next' ? 400 : 600}; color: ${state === 'next' ? C.muted : C.text}">${t}</span>
      ${state === 'done' ? `<span style="font-size: 13px; font-weight: 700; color: ${G.goldT}">20 Runen</span>` : ''}
    </li>`;
  files['SpielRitual.dc.html'] = page('Ritual: Halte-Zauber', 844, `
<div style="display: flex; align-items: center; gap: 8px; height: 44px; flex-shrink: 0">
  <a href="#" aria-label="Zurück" style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; display: flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 5 8 12 15 19"></polyline></svg></a>
  <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Push · Park</span>
  ${goldTag('Ritual: Halte-Zauber')}
</div>
<section style="display: flex; flex-direction: column; gap: 4px">
  <div style="display: flex; align-items: center; gap: 10px">${tag('Skill', true)}<h1 style="margin: 0; font-size: 26px; font-weight: 700">Planche</h1></div>
  <span style="font-size: 14px; color: ${C.muted}">Stufe 3 von 5 · Tuck Planche · Ziel 20 s</span>
</section>

<div style="align-self: center; position: relative; width: 240px; height: 240px">
  <svg width="240" height="240" viewBox="0 0 240 240" role="img" aria-label="14 von 20 Runen leuchten">${runes}</svg>
  <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px">
    <span style="font-size: 56px; font-weight: 700; color: ${C.softT}; font-variant-numeric: tabular-nums">0:14</span>
    <span style="font-size: 15px; color: ${C.muted}">Ziel 0:20</span>
  </div>
</div>
<button type="button" style="height: 56px; flex-shrink: 0; border-radius: 16px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 17px Inter, sans-serif; cursor: pointer">Stopp – Zeit eintragen</button>

<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  ${setRow(1, '22 s', 'done')}
  ${setRow(2, 'läuft …', 'now')}
  ${setRow(3, 'Ziel 20 s', 'next')}
</ol>

<div style="margin-top: auto; display: flex; gap: 10px; align-items: center; padding: 12px 14px; border-radius: 14px; background: ${G.goldF}; border: 1px solid ${G.goldB}">
  <span style="flex-grow: 1; font-size: 14px; color: ${C.text}">Jede Sekunde eine Rune. Alle Halte-Sätze mit vollen Runen: <b style="color: ${G.goldT}">+10 % Magier-XP</b></span>
  <span style="font-size: 15px; font-weight: 700; color: ${G.goldT}; white-space: nowrap">1 / 3</span>
</div>
`);

  // 5 Einheit beendet mit XP nach Qualität
  const Q = {
    rek: ['Rekord × 1,5', G.goldF, G.goldT, G.goldB],
    ueb: ['übertroffen × 1,2', C.soft, C.softT, C.soft],
    err: ['erreicht × 1,0', C.s2, C.text, C.s2],
    ver: ['verfehlt × 0,5', '#F6E3DF', '#8E2F2A', '#F6E3DF'],
  };
  const ex = [
    ['HSPU', 'Ziel 4 → 6 Wdh. · Level-up', 'rek', 96, 'Magier 67 · Mönch 29'],
    ['Planche', 'Ziel 20 s → 20 s', 'err', 39, 'Magier 27 · Mönch 12'],
    ['Dips am Barren', 'Ziel 10 → 12 Wdh.', 'ueb', 40, 'Ritter 28 · Mönch 12'],
    ['Liegestütz mit Defizit', 'Ziel 10 → 10 Wdh.', 'err', 28, 'Ritter'],
    ['Trizeps-Extension', 'Ziel 12 → 12 Wdh.', 'err', 22, 'Mönch'],
    ['Y-Heben an den Ringen', 'Ziel 15 → 11 Wdh.', 'ver', 10, 'Magier'],
  ];
  const exRow = ([n, res, q, xp, cls]) => `<li style="display: flex; flex-direction: column; gap: 4px; padding: 10px 0; border-top: 1px solid ${C.s2}">
      <span style="display: flex; align-items: baseline; gap: 8px"><span style="flex-grow: 1; font-size: 15px; font-weight: 600">${n}</span><span style="font-size: 15px; font-weight: 700; color: ${G.goldT}">+${xp} XP</span></span>
      <span style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap"><span style="font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 6px; background: ${Q[q][1]}; color: ${Q[q][2]}; border: 1px solid ${Q[q][3]}">${Q[q][0]}</span><span style="font-size: 13px; color: ${C.muted}">${res}</span></span>
      <span style="font-size: 12px; color: ${C.muted}">→ ${cls}</span>
    </li>`;
  const clsRow = (k, lvl, from, to, max, plus, up) => `<li style="display: flex; flex-direction: column; gap: 4px">
      <span style="display: flex; align-items: baseline; gap: 8px"><span style="font-family: Cinzel, Georgia, serif; font-size: 15px; font-weight: 700; color: ${G.red}; flex-grow: 1">${k} <span style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 500; color: ${C.muted}">Klassenlevel ${lvl}</span></span><span style="font-size: 14px; font-weight: 700; color: ${G.goldT}">+${plus}</span></span>
      <span style="position: relative; display: block; height: 8px; border-radius: 4px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: ${to}%; background: ${G.goldB}"></span><span style="position: absolute; left: 0; top: 0; bottom: 0; width: ${from}%; background: ${G.goldT}"></span></span>
      ${up ? `<span style="font-size: 13px; font-weight: 700; color: ${G.goldT}">Klassenlevel 5 · +1 Skillpunkt</span>` : `<span style="font-size: 12px; color: ${C.muted}">${max}</span>`}
    </li>`;
  files['SpielEinheitXP.dc.html'] = page('Einheit beendet mit XP', 1160, `
<div style="display: flex; flex-direction: column; gap: 4px; padding-top: 8px">
  <h1 style="margin: 0; font-size: 28px; font-weight: 700">Einheit beendet</h1>
  <span style="font-size: 15px; color: ${C.muted}">Push · Park · 58 Min. · 6 Übungen</span>
</div>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
  <div style="display: flex; align-items: baseline; gap: 8px"><span style="flex-grow: 1; font-size: 15px; font-weight: 700">Spielerlevel 6</span><span style="font-size: 14px; font-weight: 700; color: ${G.goldT}">+60 Grund-XP</span></div>
  <span style="position: relative; display: block; height: 10px; border-radius: 5px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: 89%; background: ${G.goldB}"></span><span style="position: absolute; left: 0; top: 0; bottom: 0; width: 54%; background: ${G.goldT}"></span></span>
  <span style="font-size: 13px; color: ${C.muted}">155 von 175 XP · 50 Grund + 10 Boni</span>
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 6px 16px 10px; display: flex; flex-direction: column">
  <h2 style="margin: 8px 0 4px; font-size: 15px; font-weight: 700">Übungen · gemessen an deinem Tagesziel</h2>
  <ul style="list-style: none; margin: 0; padding: 0">
    ${ex.map(exRow).join('\n    ')}
  </ul>
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
  <h2 style="margin: 0; font-size: 15px; font-weight: 700">Klassen-XP</h2>
  <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px">
    ${clsRow('Magier', 4, 50, 100, '', 130, true)}
    ${clsRow('Mönch', 3, 30, 73, '146 von 200', 86)}
    ${clsRow('Ritter', 3, 40, 72, '144 von 200', 64)}
  </ul>
  <span style="font-size: 13px; color: ${C.muted}">Boni: Wachfeuer 3 Wochen +15 % · Ritual Halte-Zauber +10 % (nur Magier). Grenze +50 %.</span>
</section>

${primary('#', 'Weiter zum Kampf', '; margin-top: auto')}
`);

  // 6a Spiel aus: Einheit beendet
  const qOff = (q) => `<span style="font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 6px; background: ${{ rek: C.soft, ueb: C.soft, err: C.s2, ver: '#F6E3DF' }[q]}; color: ${{ rek: C.softT, ueb: C.softT, err: C.text, ver: '#8E2F2A' }[q]}">${{ rek: 'Rekord', ueb: 'übertroffen', err: 'erreicht', ver: 'verfehlt' }[q]}</span>`;
  const offRow = ([n, res, q]) => `<li style="display: flex; align-items: center; gap: 8px; min-height: 48px; border-top: 1px solid ${C.s2}">
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 600">${n}</span><span style="font-size: 13px; color: ${C.muted}">${res}</span></span>
      ${qOff(q)}
    </li>`;
  files['SpielAusEinheit.dc.html'] = page('Einheit beendet (Spiel aus)', 844, `
<div style="display: flex; flex-direction: column; gap: 4px; padding-top: 8px">
  <h1 style="margin: 0; font-size: 28px; font-weight: 700">Einheit beendet</h1>
  <span style="font-size: 15px; color: ${C.muted}">Push · Park · 58 Min. · 6 Übungen</span>
</div>
<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 6px 16px 6px; display: flex; flex-direction: column">
  <h2 style="margin: 8px 0 4px; font-size: 15px; font-weight: 700">Gemessen an deinem Tagesziel</h2>
  <ul style="list-style: none; margin: 0; padding: 0">
    ${ex.map(offRow).join('\n    ')}
  </ul>
</section>
<section style="background: ${C.card}; border: 2px solid ${C.acc}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
  <span style="font-size: 13px; font-weight: 600; color: ${C.softT}; text-transform: uppercase; letter-spacing: 0.8px">Vorschlag</span>
  <span style="font-size: 16px; font-weight: 700">HSPU: weiter zu Stufe 6</span>
  <span style="font-size: 14px; color: ${C.muted}">Wand-HSPU mit Teilbewegung · Start bei 3 Wdh.</span>
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
    <button type="button" style="height: 46px; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 15px Inter, sans-serif; cursor: pointer">Ablehnen</button>
    <button type="button" style="height: 46px; border-radius: 12px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 15px Inter, sans-serif; cursor: pointer">Bestätigen</button>
  </div>
</section>
<div style="display: flex; align-items: center; gap: 10px; font-size: 14px; color: ${C.muted}">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.2-4 2.5-5 0 2 1 3.2 2.5 3.2C12 8 11 6 12 3z"></path></svg>
  Diese Woche 3 von 6 · Serie 3 Wochen
</div>
${primaryBtn('Fertig', '; margin-top: auto')}
`);

  // 6b Spiel aus: Fortschritt mit Netzdiagramm
  const axes = [['Brust', 0.7], ['Rücken', 0.85], ['Schultern', 0.75], ['Arme + Rumpf', 0.6], ['Beine', 0.45]];
  const R2 = 78, X0 = 170, Y0 = 108;
  const pt = (i, f) => { const a = (i / 5) * 2 * Math.PI - Math.PI / 2; return [(X0 + R2 * f * Math.cos(a)).toFixed(1), (Y0 + R2 * f * Math.sin(a)).toFixed(1)]; };
  const poly = (f) => axes.map((_, i) => pt(i, f).join(',')).join(' ');
  const grid = [0.25, 0.5, 0.75, 1].map(f => `<polygon points="${poly(f)}" fill="none" stroke="${C.line}" stroke-width="1"></polygon>`).join('');
  const spokes = axes.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${X0}" y1="${Y0}" x2="${x}" y2="${y}" stroke="${C.line}" stroke-width="1"></line>`; }).join('');
  const data = `<polygon points="${axes.map(([, v], i) => pt(i, v).join(',')).join(' ')}" fill="rgba(47, 93, 166, 0.18)" stroke="${C.acc}" stroke-width="2"></polygon>`;
  const labels = axes.map(([l], i) => { const [x, y] = pt(i, 1.22); return `<text x="${x}" y="${(+y + 4).toFixed(1)}" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="${C.muted}">${l}</text>`; }).join('');
  const ms = (t, s, pct) => `<li style="display: flex; flex-direction: column; gap: 4px; padding: 10px 0; border-top: 1px solid ${C.s2}">
      <span style="display: flex; justify-content: space-between; gap: 8px"><span style="font-size: 15px; font-weight: 600">${t}</span><span style="font-size: 13px; color: ${C.muted}">${s}</span></span>
      ${bar(pct, C.acc, 6)}
    </li>`;
  files['SpielAusFortschritt.dc.html'] = page('Fortschritt (Spiel aus)', 844, `
<main style="flex-grow: 1; min-height: 0; padding: 20px 20px 12px; display: flex; flex-direction: column; gap: 14px; overflow: hidden">
  <h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.3px">Fortschritt</h1>
  <section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 12px 16px; display: flex; flex-direction: column; gap: 4px">
    <div style="display: flex; justify-content: space-between; align-items: baseline"><h2 style="margin: 0; font-size: 15px; font-weight: 700">Ausgeglichenheit</h2><span style="font-size: 13px; color: ${C.muted}">harte Sätze, 4 Wochen</span></div>
    <svg width="340" height="210" viewBox="0 0 340 210" role="img" aria-label="Netzdiagramm: Rücken am stärksten, Beine am schwächsten" style="align-self: center; max-width: 100%">${grid}${spokes}${data}${labels}</svg>
  </section>
  <div style="display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-radius: 16px; background: ${C.card}; border: 1px solid ${C.line}">
    <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 700">Wochen-Serie: 3</span><span style="font-size: 13px; color: ${C.muted}">diese Woche 3 von 6, ab 4 zählt sie</span></span>
    <span style="font-size: 28px; font-weight: 700; color: ${C.softT}">3</span>
  </div>
  <section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 6px 16px 8px; display: flex; flex-direction: column">
    <h2 style="margin: 8px 0 2px; font-size: 15px; font-weight: 700">Ziele auf den Leitern</h2>
    <ul style="list-style: none; margin: 0; padding: 0">
      ${ms('HSPU', 'Stufe 5 von 9 · Hälfte geschafft', 56)}
      ${ms('30 saubere Liegestütz', '24 von 30', 80)}
      ${ms('Planche', 'Stufe 3 von 5', 60)}
    </ul>
  </section>
</main>
${nav('Fortschritt')}
`, { pad: false });
};
