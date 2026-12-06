// Klickbarer Durchlauf: eine Push-Einheit zuhause (Montag, 45 Min., Spiel an).
// Wird von gen.cjs mit den gemeinsamen Bausteinen aufgerufen und schreibt in push-zuhause/project/.
// Eigenes Artifact (Design-Canvas), Play startet bei Main.dc.html.
const fs = require('fs');
const path = require('path');

module.exports = function push(h) {
  const { C, page, label, seg, tag, nav, checkRow, primary, secondaryBtn, checkIcon, chevL, clockIcon, infoIcon, extIcon, penIcon } = h;
  const G = { red: '#8E2F2A', goldT: '#8A5A12', goldB: '#C99A3E', goldF: '#FBF1D9' };
  const OUT = path.join(__dirname, 'push-zuhause', 'project');
  fs.mkdirSync(OUT, { recursive: true });
  const files = {};

  // ---------- Bausteine ----------
  const sessTop = (back, clock) => `<div style="display: flex; align-items: center; gap: 8px; height: 44px; flex-shrink: 0">
  <a href="${back}" aria-label="Zurück" style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; display: flex; align-items: center; justify-content: center">${chevL}</a>
  <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Push · Zuhause</span>
  <span style="display: flex; align-items: center; gap: 5px; font-size: 15px; color: ${C.muted}; font-variant-numeric: tabular-nums">${clockIcon} ${clock} / 45:00</span>
</div>`;
  const prog = (pct, txt) => `<div style="display: flex; align-items: center; gap: 10px">
  <div style="flex-grow: 1; height: 6px; border-radius: 3px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><div style="width: ${pct}%; height: 6px; background: ${C.acc}"></div></div>
  <span style="font-size: 13px; color: ${C.muted}">${txt}</span>
</div>`;
  const infoBtn = `<button type="button" aria-label="Technik-Hinweis und Notiz" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; border: 1px solid ${C.line}; background: transparent; color: ${C.muted}; display: flex; align-items: center; justify-content: center; cursor: pointer">${infoIcon}</button>`;
  const exHead = (t, name, sub, extraTag = '') => `<section style="display: flex; flex-direction: column; gap: 6px">
  <div style="display: flex; align-items: center; gap: 10px">
    ${t}
    <h1 style="margin: 0; font-size: 24px; font-weight: 700; flex-grow: 1; line-height: 1.15">${name}</h1>
    ${infoBtn}
  </div>
  <span style="font-size: 14px; color: ${C.muted}">${sub}</span>
  ${extraTag}
</section>`;
  const lastTime = (last, ziel) => `<div style="display: flex; align-items: center; gap: 10px; min-height: 44px; box-sizing: border-box; padding: 8px 14px; border-radius: 12px; background: ${C.hint}">
  <span style="flex-grow: 1; font-size: 14px; color: ${C.text}">Letztes Mal <b style="font-variant-numeric: tabular-nums">${last}</b></span>
  <span style="font-size: 14px; font-weight: 700; color: ${C.softT}; white-space: nowrap">Tagesziel ${ziel}</span>
</div>`;
  const doneRow = (n, t, extra = '') => `<li style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; background: ${C.card}; border: 1px solid ${C.line}">
      ${checkIcon()}
      <span style="font-size: 14px; color: ${C.muted}; width: 56px">${n}</span>
      <span style="flex-grow: 1; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums">${t}</span>
      ${extra ? `<span style="font-size: 13px; color: ${C.muted}">${extra}</span>` : ''}
    </li>`;
  const nextRow = (n, t) => `<li style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; border: 1px dashed ${C.line}">
      <span style="width: 18px" aria-hidden="true"></span>
      <span style="font-size: 14px; color: ${C.muted}; width: 56px">${n}</span>
      <span style="flex-grow: 1; font-size: 15px; color: ${C.muted}">${t}</span>
    </li>`;
  const btnA = (href, text, kind = 'primary', extra = '') => {
    const st = kind === 'primary'
      ? `border: 0; background: ${C.acc}; color: #FFFFFF; font-weight: 700`
      : `border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font-weight: 600`;
    return `<a href="${href}" style="height: 48px; box-sizing: border-box; border-radius: 14px; ${st}; font-size: 15px; display: flex; align-items: center; justify-content: center; text-decoration: none${extra}">${text}</a>`;
  };
  const stepBtn = (lbl, s, fn) => `<button type="button" aria-label="${lbl}" onClick="{{ ${fn} }}" style="width: 44px; height: 44px; border-radius: 12px; border: 0; background: ${C.s2}; color: ${C.text}; font-size: 22px; cursor: pointer">${s}</button>`;

  // Satz-Editor: Wiederholungen (Stepper), Gewicht, RIR-Knöpfe, Speichern
  const editor = ({ n, ziel, weight, weightSub, rirHint, next, saveText, afterSave }) => `<li style="display: flex; flex-direction: column; gap: 12px; padding: 14px; border-radius: 14px; background: ${C.card}; border: 2px solid ${C.acc}">
      <div style="display: flex; align-items: baseline; gap: 8px">
        <span style="font-size: 14px; font-weight: 700; color: ${C.softT}; flex-grow: 1">${n}</span>
        <span style="font-size: 13px; color: ${C.muted}">vorbefüllt vom letzten Mal</span>
      </div>
      <div style="display: flex; align-items: center; gap: 10px">
        <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 600">Wiederholungen</span><span style="font-size: 13px; font-weight: 600; color: {{ zielColor }}">{{ zielTxt }}</span></span>
        ${stepBtn('eine Wiederholung weniger', '−', 'dec')}
        <output style="min-width: 48px; text-align: center; font-size: 28px; font-weight: 700; font-variant-numeric: tabular-nums">{{ reps }}</output>
        ${stepBtn('eine Wiederholung mehr', '+', 'inc')}
      </div>
      <div style="display: flex; align-items: center; gap: 10px; min-height: 40px; padding: 0 12px; border-radius: 12px; background: ${C.s2}">
        <span style="flex-grow: 1; font-size: 14px; color: ${C.muted}">Gewicht</span>
        <span style="display: flex; flex-direction: column; align-items: flex-end"><span style="font-size: 15px; font-weight: 700">${weight}</span>${weightSub ? `<span style="font-size: 12px; color: ${C.muted}">${weightSub}</span>` : ''}</span>
      </div>
      <div style="display: flex; flex-direction: column; gap: 6px">
        <div style="display: flex; justify-content: space-between; gap: 8px"><span id="rir-l" style="font-size: 14px; font-weight: 600">RIR · Wdh. in Reserve</span><span style="font-size: 13px; color: ${C.muted}">${rirHint}</span></div>
        <div role="group" aria-labelledby="rir-l" style="display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px">
          <sc-for list="{{ rirs }}" as="r" hint-placeholder-count="5">
            <button type="button" aria-pressed="{{ r.pressed }}" onClick="{{ r.pick }}" style="{{ r.st }}">{{ r.r }}</button>
          </sc-for>
        </div>
      </div>
      <a href="${next}" style="height: 52px; border-radius: 14px; background: ${C.acc}; color: #FFFFFF; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; text-decoration: none">${saveText}</a>
      ${afterSave ? `<span style="font-size: 13px; color: ${C.muted}; text-align: center; margin-top: -4px">${afterSave}</span>` : ''}
    </li>`;
  const rirOn = `height: 44px; border-radius: 12px; border: 1px solid ${C.acc}; background: ${C.soft}; color: ${C.softT}; font: 700 16px Inter, sans-serif; cursor: pointer`;
  const rirOff = `height: 44px; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.muted}; font: 600 16px Inter, sans-serif; cursor: pointer`;
  // Logik des Satz-Editors: reps/rir im State, Rückmeldung zum Tagesziel und zum oberen Bereichsende
  const setLogic = (reps, rir, ziel, top) => `class Component extends DCLogic {
  renderVals() {
    const s = Object.assign({ reps: ${reps}, rir: ${rir} }, this.state || {});
    const rirs = [0, 1, 2, 3, 4].map((r) => ({
      r: String(r),
      pressed: String(r === s.rir),
      st: r === s.rir ? '${rirOn}' : '${rirOff}',
      pick: () => this.setState({ rir: r }),
    }));
    let zielTxt = 'Tagesziel ${ziel} · noch ' + (${ziel} - s.reps);
    let zielColor = '${C.muted}';
    if (s.reps >= ${top}) { zielTxt = 'oberes Ende (${top}) erreicht'; zielColor = '${C.ok}'; }
    else if (s.reps > ${ziel}) { zielTxt = 'Tagesziel ${ziel} übertroffen'; zielColor = '${C.ok}'; }
    else if (s.reps === ${ziel}) { zielTxt = 'Tagesziel ${ziel} erreicht'; zielColor = '${C.ok}'; }
    return {
      reps: s.reps,
      inc: () => this.setState({ reps: Math.min(${top}, s.reps + 1), rir: s.rir }),
      dec: () => this.setState({ reps: Math.max(0, s.reps - 1), rir: s.rir }),
      rirs, zielTxt, zielColor,
    };
  }
}`;

  // ---------- 1 Heute ----------
  const planRow = (t, name, sub, extra = '') => `<li style="display: flex; align-items: center; gap: 10px; min-height: 46px; border-top: 1px solid ${C.s2}">
      <span style="width: 44px; flex-shrink: 0; display: flex">${t}</span>
      <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 1px; min-width: 0"><span style="font-size: 15px; font-weight: 600">${name}</span><span style="font-size: 13px; color: ${C.muted}">${sub}</span></span>
      ${extra}
    </li>`;
  const navHeute = nav('Heute').replace('Mehr.dc.html', '#');
  files['Main.dc.html'] = page('Heute: Push zuhause', 844, `
<main style="flex-grow: 1; min-height: 0; padding: 16px 20px 14px; display: flex; flex-direction: column; gap: 12px; overflow: hidden">
  <div style="display: flex; align-items: center; height: 40px; gap: 8px">
    <span style="flex-grow: 1; font-family: Cinzel, Georgia, serif; font-size: 24px; font-weight: 700; color: ${G.red}; letter-spacing: 0.5px">Ritterreise</span>
    <span style="font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; background: ${G.goldF}; color: ${G.goldT}; border: 1px solid ${G.goldB}">Level 4</span>
  </div>
  <div style="display: flex; flex-direction: column; gap: 2px">
    <h1 style="margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.3px">Heute: Push</h1>
    <span style="font-size: 14px; color: ${C.muted}">Montag · Termin 1 von 2 · ca. 45 Min.</span>
  </div>
  <section style="display: flex; flex-direction: column; gap: 6px">
    <span id="ort-l" style="font-size: 14px; color: ${C.muted}">Ort</span>
    ${seg('ort-l', ['Zuhause', 'Park', 'Gym'], 0, 40)}
  </section>
  <section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 4px 14px 4px; display: flex; flex-direction: column">
    <div style="display: flex; align-items: baseline; justify-content: space-between; padding: 8px 0 6px"><h2 style="margin: 0; font-size: 15px; font-weight: 700">6 Übungen</h2><span style="font-size: 13px; color: ${C.muted}">Aufwärmen ca. 3 Min. vorab</span></div>
    <ul style="list-style: none; margin: 0; padding: 0">
      ${planRow(tag('Skill', true), 'HSPU', 'Stufe 2 · Pike-Liegestütz, Füße erhöht · 3 × 3–6')}
      ${planRow(tag('Skill', true), 'Planche', 'Stufe 1 · Planche Lean · 3 Halte-Sätze, Ziel 30 s')}
      ${planRow(tag('A1'), 'Ring-Dips', 'Stufe 3 · 3 × 6–12')}
      ${planRow(tag('A2'), 'Seitheben einarmig', '8 kg (2 × 4 kg in der Tüte) · 3 × 10–25')}
      ${planRow(tag('B1'), 'Trizepsdrücken im Sitzen', 'je Hand 1 Flasche, 11 kg · 3 × 8–15', tag('eigene'))}
      ${planRow(tag('B2'), 'Seitstütz', 'je Seite · 2 × 30–45 s')}
    </ul>
  </section>
  <span style="font-size: 13px; color: ${C.muted}">Donnerstag (Termin 2): Liegestütz mit Defizit statt Ring-Dips.</span>
  ${primary('PushAufwaermen.dc.html', 'Einheit starten', '; margin-top: auto')}
</main>
${navHeute}
`, { pad: false });

  // ---------- 2a Aufwärmen ----------
  files['PushAufwaermen.dc.html'] = page('Aufwärmen: Push zuhause', 844, `
${h.header('Main.dc.html', 'Aufwärmen', 'Push · Zuhause · ca. 3 Min.')}
${prog(67, '2 von 3')}
<div style="display: flex; flex-direction: column; gap: 8px">
  ${checkRow('1 Min. locker bewegen', 'auf der Stelle, Arme kreisen', true, '', { minH: 64 })}
  ${checkRow('Handgelenke im Vierfüßlerstand', 'vor und zurück wippen, auf der Isomatte', true, '', { minH: 64 })}
  ${checkRow('Scapula-Liegestütz 10 ×', 'Arme gestreckt, nur Schulterblätter', false, '', { minH: 64, strong: true })}
</div>
<span style="font-size: 13px; color: ${C.muted}">Kein Timer: abhaken, wenn erledigt.</span>
<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 10px">
  <h2 style="margin: 0; font-size: 17px; font-weight: 700">Danach automatisch</h2>
  <div style="display: flex; gap: 10px; align-items: flex-start">
    ${tag('Skill', true)}
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 600">1 Aufwärmsatz vor HSPU</span><span style="font-size: 13px; color: ${C.muted}">eine Stufe leichter: Pike-Liegestütz</span></div>
  </div>
  <div style="display: flex; gap: 10px; align-items: flex-start">
    ${tag('A1')}
    <div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 15px; font-weight: 600">1 Aufwärmsatz vor Ring-Dips</span><span style="font-size: 13px; color: ${C.muted}">halbe Wiederholungen: 5 statt 10</span></div>
  </div>
  <span style="font-size: 13px; color: ${C.muted}">Aufwärmsätze zählen nicht für Volumen, Steigerung oder XP.</span>
</section>
<div style="margin-top: auto; display: flex; flex-direction: column; gap: 8px">
  ${primary('PushAufwaermsatz.dc.html', 'Weiter zum Skill')}
  ${btnA('PushHSPU.dc.html', 'Aufwärmen überspringen', 'secondary')}
</div>
`);

  // ---------- 2b Aufwärmsatz vor HSPU ----------
  files['PushAufwaermsatz.dc.html'] = page('Aufwärmsatz vor HSPU', 844, `
${sessTop('PushAufwaermen.dc.html', '3:40')}
${prog(4, 'Übung 1 von 6')}
${exHead(tag('Skill', true), 'HSPU', 'Stufe 2 von 9 · Pike-Liegestütz, Füße erhöht · 3 × 3–6 · RIR ≥ 2')}
${lastTime('6 · 5 · 5', '6')}
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  <li style="display: flex; flex-direction: column; gap: 10px; padding: 14px; border-radius: 14px; background: ${C.card}; border: 2px solid ${C.acc}">
    <div style="display: flex; align-items: center; gap: 8px">
      <span style="font-size: 14px; font-weight: 700; color: ${C.softT}; flex-grow: 1">Aufwärmsatz</span>
      <span style="font-size: 12px; font-weight: 600; color: ${C.muted}">zählt nicht</span>
    </div>
    <span style="font-size: 18px; font-weight: 700">Pike-Liegestütz × 3</span>
    <span style="font-size: 14px; color: ${C.muted}">Eine Stufe leichter (Stufe 1), ruhig und sauber. Nichts eintragen.</span>
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      ${btnA('PushHSPU.dc.html', 'Überspringen', 'secondary')}
      ${btnA('PushHSPU.dc.html', 'Erledigt')}
    </div>
  </li>
  ${nextRow('Satz 1', 'Tagesziel 6 Wdh.')}
  ${nextRow('Satz 2', 'Tagesziel 6 Wdh.')}
  ${nextRow('Satz 3', 'Tagesziel 6 Wdh.')}
</ol>
<span style="margin-top: auto; font-size: 13px; color: ${C.muted}; text-align: center">Skill-Pause 2:30 · startet nach jedem Satz automatisch</span>
`);

  // ---------- 3a Skill: HSPU, Wiederholungs-Satz ----------
  files['PushHSPU.dc.html'] = page('HSPU: Satz eintragen', 844, `
${sessTop('PushAufwaermsatz.dc.html', '8:15')}
${prog(10, 'Übung 1 von 6')}
${exHead(tag('Skill', true), 'HSPU', 'Stufe 2 von 9 · Pike-Liegestütz, Füße erhöht · 3 × 3–6 · RIR ≥ 2')}
${lastTime('6 · 5 · 5', '6')}
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  ${doneRow('Aufw.', 'Pike-Liegestütz × 3', 'zählt nicht')}
  ${doneRow('Satz 1', '6 Wdh.', 'RIR 3')}
  ${editor({ n: 'Satz 2', weight: 'Körpergewicht', weightSub: 'Füße auf dem Stuhl', rirHint: 'Skill: mind. 2', next: 'PushPlanche.dc.html', saveText: 'Satz speichern', afterSave: 'danach Pause 2:30, dann Satz 3' })}
  ${nextRow('Satz 3', 'Tagesziel 6 Wdh.')}
</ol>
`, { logic: setLogic(5, 2, 6, 6) });

  // ---------- 3b Skill: Planche, Halte-Satz mit Timer ----------
  const R = 96, CIRC = (2 * Math.PI * R).toFixed(1);
  files['PushPlanche.dc.html'] = page('Planche: Halte-Timer', 844, `
${sessTop('PushHSPU.dc.html', '16:05')}
${prog(22, 'Übung 2 von 6')}
${exHead(tag('Skill', true), 'Planche', 'Stufe 1 von 5 · Planche Lean · Ziel 30 s · heute 3 Sätze')}
${lastTime('21 · 20 · 19 s', '22 s')}
<div style="align-self: center; position: relative; width: 220px; height: 220px; flex-shrink: 0">
  <svg width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="{{ aria }}">
    <circle cx="110" cy="110" r="${R}" fill="none" stroke="${C.s2}" stroke-width="12"></circle>
    <circle cx="110" cy="110" r="${R}" fill="none" stroke="{{ ringColor }}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${CIRC}" stroke-dashoffset="{{ off }}" transform="rotate(-90 110 110)"></circle>
  </svg>
  <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px">
    <span style="font-size: 52px; font-weight: 700; color: ${C.softT}; font-variant-numeric: tabular-nums">{{ big }}</span>
    <span style="font-size: 14px; font-weight: 600; color: {{ subColor }}">{{ sub }}</span>
  </div>
</div>
<sc-if value="{{ running }}" hint-placeholder-val="{{ true }}">
  <button type="button" onClick="{{ stop }}" style="height: 56px; flex-shrink: 0; border-radius: 16px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 17px Inter, sans-serif; cursor: pointer">Stopp – Zeit eintragen</button>
</sc-if>
<sc-if value="{{ stopped }}" hint-placeholder-val="{{ false }}">
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
    <button type="button" onClick="{{ again }}" style="height: 48px; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 15px Inter, sans-serif; cursor: pointer">Nochmal</button>
    ${btnA('PushRingDips.dc.html', 'Weiter: Supersatz A')}
  </div>
</sc-if>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  ${doneRow('Satz 1', '23 s', 'RIR 2')}
  <li style="display: flex; align-items: center; gap: 10px; height: 44px; box-sizing: border-box; padding: 0 14px; border-radius: 12px; background: ${C.card}; border: 1px solid ${C.acc}">
    <span style="width: 18px; height: 18px; box-sizing: border-box; border-radius: 9px; border: 5px solid ${C.acc}" aria-hidden="true"></span>
    <span style="font-size: 14px; color: ${C.muted}; width: 56px">Satz 2</span>
    <span style="flex-grow: 1; font-size: 15px; font-weight: 600; font-variant-numeric: tabular-nums">{{ rowTxt }}</span>
  </li>
  ${nextRow('Satz 3', 'Tagesziel 22 s')}
</ol>
<span style="margin-top: auto; font-size: 13px; color: ${C.muted}; text-align: center">3 Sätze = 60 s ÷ letzter Schnitt 20 s · Ton bei 22 s und bei 30 s</span>
`, { logic: `class Component extends DCLogic {
  componentDidMount() { this.t0 = Date.now(); this.iv = setInterval(() => this.forceUpdate(), 250); }
  componentWillUnmount() { clearInterval(this.iv); }
  renderVals() {
    const st = this.state || {};
    const el = st.stopped != null ? st.stopped : (this.t0 ? (Date.now() - this.t0) / 1000 : 0);
    const held = Math.max(0, Math.floor(el - 3));
    const mmss = (s) => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    const counting = el < 3 && st.stopped == null;
    let sub = 'Ziel heute 0:22';
    let subColor = '${C.muted}';
    if (counting) sub = 'gleich geht es los';
    else if (held >= 30) { sub = 'Zielzeit der Stufe erreicht'; subColor = '${C.ok}'; }
    else if (held >= 22) { sub = 'Tagesziel erreicht'; subColor = '${C.ok}'; }
    const p = counting ? 0 : Math.min(1, held / 30);
    return {
      big: counting ? String(Math.ceil(3 - el)) : mmss(held),
      sub, subColor,
      off: String((${CIRC} * (1 - p)).toFixed(1)),
      ringColor: held >= 22 ? '${C.ok}' : '${C.acc}',
      aria: 'Halte-Timer ' + held + ' Sekunden',
      running: st.stopped == null,
      stopped: st.stopped != null,
      rowTxt: st.stopped != null ? held + ' s eingetragen' : (counting ? 'Countdown …' : 'läuft …'),
      stop: () => this.setState({ stopped: Math.max(el, 3) }),
      again: () => { this.t0 = Date.now(); this.setState({ stopped: null }); },
    };
  }
}` });

  // ---------- 4a Supersatz A: Ring-Dips ----------
  const partner = (t, name, sub) => `<div style="display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 14px; border: 1px dashed ${C.line}">
  ${t}
  <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px; min-width: 0"><span style="font-size: 15px; font-weight: 600">${name}</span><span style="font-size: 13px; color: ${C.muted}">${sub}</span></span>
</div>`;
  files['PushRingDips.dc.html'] = page('Supersatz A: Ring-Dips', 844, `
${sessTop('PushPlanche.dc.html', '22:40')}
${prog(40, 'Supersatz A · Runde 1 von 3')}
${exHead(tag('A1'), 'Ring-Dips', 'Stufe 3 von 6 · 3 × 6–12 · RIR 1–2')}
${lastTime('10 · 9 · 8', '9')}
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  ${doneRow('Aufw.', '5 Wdh. (halb)', 'zählt nicht')}
  ${editor({ n: 'Satz 1', weight: 'Körpergewicht', weightSub: '', rirHint: 'Ziel 1–2', next: 'PushPause.dc.html', saveText: 'Satz speichern', afterSave: '' })}
</ol>
${partner(tag('A2'), 'Danach: Seitheben einarmig', '8 kg · Satz 1 · Tagesziel 15 · Pause 1:30 dazwischen')}
<span style="margin-top: auto; font-size: 13px; color: ${C.muted}; text-align: center">Supersatz: A1 und A2 im Wechsel, ohne gemeinsame Hauptmuskeln.</span>
`, { logic: setLogic(10, 2, 9, 12) });

  // ---------- 5 Pausen-Timer ----------
  const R2 = 104, CIRC2 = (2 * Math.PI * R2).toFixed(1);
  files['PushPause.dc.html'] = page('Pausen-Timer', 844, `
${sessTop('PushRingDips.dc.html', '23:30')}
${prog(44, 'Supersatz A · Runde 1 von 3')}
<div style="display: flex; flex-direction: column; gap: 2px; align-items: center; text-align: center; padding-top: 6px">
  <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Pause</span>
  <span style="font-size: 15px; color: ${C.text}">Ring-Dips Satz 1: <b>10 Wdh. · RIR 2</b> ${checkIcon('gespeichert')}</span>
</div>
<div style="align-self: center; position: relative; width: 240px; height: 240px; flex-shrink: 0">
  <svg width="240" height="240" viewBox="0 0 240 240" role="img" aria-label="{{ aria }}">
    <circle cx="120" cy="120" r="${R2}" fill="none" stroke="${C.s2}" stroke-width="12"></circle>
    <circle cx="120" cy="120" r="${R2}" fill="none" stroke="${C.acc}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${CIRC2}" stroke-dashoffset="{{ off }}" transform="rotate(-90 120 120)"></circle>
  </svg>
  <div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px">
    <span style="font-size: 60px; font-weight: 700; color: ${C.softT}; font-variant-numeric: tabular-nums">{{ left }}</span>
    <span style="font-size: 14px; font-weight: 600; color: {{ subColor }}">{{ sub }}</span>
  </div>
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
  <button type="button" onClick="{{ minus }}" style="height: 48px; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 16px Inter, sans-serif; cursor: pointer">− 15 s</button>
  <button type="button" onClick="{{ plus }}" style="height: 48px; border-radius: 14px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 16px Inter, sans-serif; cursor: pointer">+ 15 s</button>
</div>
<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 6px">
  <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Gleich dran</span>
  <div style="display: flex; align-items: center; gap: 10px">${tag('A2')}<span style="font-size: 17px; font-weight: 700; flex-grow: 1">Seitheben einarmig</span></div>
  <span style="font-size: 14px; color: ${C.muted}">Satz 1 · 8 kg (2 × 4 kg in der Tüte) · Tagesziel 15 · vorbefüllt 16</span>
</section>
<div style="margin-top: auto; display: flex; flex-direction: column; gap: 6px">
  ${primary('PushTechnik.dc.html', 'Jetzt starten: Seitheben')}
  <span style="font-size: 13px; color: ${C.muted}; text-align: center">Supersatz-Pause 1:30 · Ton 10 s vor Ende und am Ende</span>
</div>
`, { logic: `class Component extends DCLogic {
  componentDidMount() { this.t0 = Date.now(); this.iv = setInterval(() => this.forceUpdate(), 250); }
  componentWillUnmount() { clearInterval(this.iv); }
  renderVals() {
    const st = Object.assign({ dur: 90 }, this.state || {});
    const el = this.t0 ? (Date.now() - this.t0) / 1000 : 0;
    const rest = Math.max(0, Math.ceil(st.dur - el));
    let sub = 'von ' + Math.floor(st.dur / 60) + ':' + String(st.dur % 60).padStart(2, '0');
    let subColor = '${C.muted}';
    if (rest === 0) { sub = 'Los geht es'; subColor = '${C.ok}'; }
    else if (rest <= 10) { sub = 'Ton · gleich geht es los'; subColor = '${C.softT}'; }
    return {
      left: Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0'),
      sub, subColor,
      off: String((${CIRC2} * (1 - rest / st.dur)).toFixed(1)),
      aria: 'Pause, noch ' + rest + ' Sekunden',
      minus: () => this.setState({ dur: Math.max(15, st.dur - 15) }),
      plus: () => this.setState({ dur: st.dur + 15 }),
    };
  }
}` });

  // ---------- 6 ⓘ und Notiz (Seitheben) ----------
  files['PushTechnik.dc.html'] = page('Seitheben: ⓘ und Notiz', 844, `
<div aria-hidden="true" style="padding: 16px 20px 0; display: flex; flex-direction: column; gap: 12px">
  <div style="display: flex; align-items: center; gap: 8px; height: 44px">
    <span style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; display: flex; align-items: center; justify-content: center">${chevL}</span>
    <span style="flex-grow: 1; font-size: 15px; font-weight: 600">Push · Zuhause</span>
    <span style="font-size: 15px; color: ${C.muted}">25:05 / 45:00</span>
  </div>
  <div style="display: flex; align-items: center; gap: 10px">
    ${tag('A2')}
    <span style="font-size: 24px; font-weight: 700; flex-grow: 1">Seitheben einarmig</span>
    <span style="width: 44px; height: 44px; box-sizing: border-box; border-radius: 22px; border: 2px solid ${C.acc}; background: ${C.soft}; color: ${C.softT}; display: flex; align-items: center; justify-content: center">${infoIcon}</span>
  </div>
  <span style="font-size: 14px; color: ${C.muted}">8 kg · 3 × 10–25 · Isolation, letzter Satz RIR 0–1 erlaubt</span>
  <span style="display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 12px; border-radius: 12px; background: ${C.s2}; font-size: 14px">${penIcon} Tüte mit 2 × 4 kg, Henkel kurz greifen …</span>
</div>
<div style="position: absolute; top: 0; right: 0; bottom: 0; left: 0; background: rgba(42, 33, 24, 0.45)"></div>
<section role="dialog" aria-modal="true" aria-labelledby="tech-t" style="position: absolute; left: 0; right: 0; bottom: 0; background: ${C.card}; border-radius: 24px 24px 0 0; padding: 10px 20px 24px; display: flex; flex-direction: column; gap: 14px">
  <span style="align-self: center; width: 40px; height: 5px; border-radius: 3px; background: ${C.line}" aria-hidden="true"></span>
  <div style="display: flex; align-items: flex-start; gap: 10px">
    <div style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px">
      <span style="font-size: 13px; font-weight: 600; color: ${C.muted}; text-transform: uppercase; letter-spacing: 0.8px">Schultern seitlich · A2</span>
      <h1 id="tech-t" style="margin: 0; font-size: 22px; font-weight: 700">Seitheben einarmig</h1>
    </div>
    <a href="PushTrizeps.dc.html" aria-label="Schließen" style="width: 44px; height: 44px; flex-shrink: 0; border-radius: 22px; background: ${C.s2}; color: ${C.text}; font-size: 20px; display: flex; align-items: center; justify-content: center; text-decoration: none">×</a>
  </div>
  <a href="#" style="display: flex; align-items: center; gap: 12px; min-height: 64px; box-sizing: border-box; padding: 10px 14px; border-radius: 16px; border: 1px solid ${C.acc}; background: ${C.soft}; color: ${C.softT}; text-decoration: none">
    <span style="flex-grow: 1; display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 700">Bewegung ansehen</span><span style="font-size: 13px; color: ${C.text}">kurzes Video · öffnet YouTube bzw. Safari</span></span>
    ${extIcon}
  </a>
  <span style="font-size: 13px; color: ${C.muted}">Link geprüft für genau diese Übung. Nichts wird in der App geladen.</span>
  <div style="display: flex; flex-direction: column; gap: 6px">
    <label for="notiz" style="font-size: 14px; font-weight: 600">Deine Notiz zu Seitheben</label>
    <textarea id="notiz" rows="3" style="box-sizing: border-box; width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid ${C.line}; background: #FFFFFF; color: ${C.text}; font: 400 16px/1.4 Inter, sans-serif; resize: none">Tüte mit 2 × 4 kg, Henkel kurz greifen. Freie Hand am Türrahmen, Arm nur bis Schulterhöhe.</textarea>
    <span style="font-size: 13px; color: ${C.muted}">Gilt für diese Übung an allen Orten. Nur auf diesem iPhone gespeichert.</span>
  </div>
  ${primary('PushTrizeps.dc.html', 'Fertig', '; height: 52px')}
</section>
`, { pad: false });

  // ---------- 6b Supersatz B: Trizeps, letzter Satz ----------
  files['PushTrizeps.dc.html'] = page('Supersatz B: Trizepsdrücken', 844, `
${sessTop('PushTechnik.dc.html', '39:50')}
${prog(92, 'Supersatz B · Runde 3 von 3')}
${exHead(tag('B1'), 'Trizepsdrücken im Sitzen', 'je Hand 1 Flasche über dem Kopf · 3 × 8–15 · RIR 1–2', `<span style="display: flex; gap: 6px">${tag('eigene Übung')}${tag('Supersatz A fertig ✓')}</span>`)}
${lastTime('14 · 13 · 13', '14')}
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
  ${doneRow('Satz 1', '15 Wdh. · 11 kg', 'RIR 2')}
  ${doneRow('Satz 2', '15 Wdh. · 11 kg', 'RIR 1')}
  ${editor({ n: 'Satz 3', weight: '11 kg je Hand', weightSub: 'schwerstes Gewicht für eine Hand', rirHint: 'Ziel 1–2', next: 'PushEnde.dc.html', saveText: 'Speichern und Einheit beenden', afterSave: '' })}
</ol>
${partner(tag('B2'), 'Seitstütz ✓ 2 von 2', 'je Seite 40 s · 36 s · Supersatz B fertig nach diesem Satz')}
`, { logic: setLogic(13, 1, 14, 15) });

  // ---------- 7 Einheit beendet (Spiel an) ----------
  const Q = {
    rek: ['Rekord × 1,5', G.goldF, G.goldT, G.goldB],
    ueb: ['übertroffen × 1,2', C.soft, C.softT, C.soft],
    err: ['erreicht × 1,0', C.s2, C.text, C.s2],
    ver: ['verfehlt × 0,5', '#F6E3DF', '#8E2F2A', '#F6E3DF'],
  };
  const ex = [
    ['HSPU', 'Ziel 6 → 6 · 6 · 6 · erstmals 3 × 6 · Level-up +20 %', 'rek', 54, 'Magier 38 · Mönch 16'],
    ['Planche Lean', 'Ziel 22 s → 23 · 22 · 20 s', 'err', 25, 'Magier 18 · Mönch 7'],
    ['Ring-Dips', 'Ziel 9 → 10 · 10 · 9', 'ueb', 36, 'Ritter 25 · Mönch 11'],
    ['Seitheben einarmig', 'Ziel 15 → 16 · 15 · 15 · 8 kg', 'err', 20, 'Magier'],
    ['Trizepsdrücken im Sitzen', 'Ziel 14 → 15 · 15 · 15 · 11 kg', 'ueb', 24, 'Mönch'],
    ['Seitstütz', 'Ziel 42 s → 40 · 36 s', 'ver', 10, 'Mönch'],
  ];
  const exRow = ([n, res, q, xp, cls]) => `<li style="display: flex; flex-direction: column; gap: 4px; padding: 10px 0; border-top: 1px solid ${C.s2}">
      <span style="display: flex; align-items: baseline; gap: 8px"><span style="flex-grow: 1; font-size: 15px; font-weight: 600">${n}</span><span style="font-size: 15px; font-weight: 700; color: ${G.goldT}">+${xp} XP</span></span>
      <span style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap"><span style="font-size: 12px; font-weight: 700; padding: 2px 8px; border-radius: 6px; background: ${Q[q][1]}; color: ${Q[q][2]}; border: 1px solid ${Q[q][3]}">${Q[q][0]}</span><span style="font-size: 13px; color: ${C.muted}">${res}</span></span>
      <span style="font-size: 12px; color: ${C.muted}">→ ${cls}</span>
    </li>`;
  const clsRow = (k, lvl, from, to, plus, info, up) => `<li style="display: flex; flex-direction: column; gap: 4px">
      <span style="display: flex; align-items: baseline; gap: 8px"><span style="font-family: Cinzel, Georgia, serif; font-size: 15px; font-weight: 700; color: ${G.red}; flex-grow: 1">${k} <span style="font-family: Inter, sans-serif; font-size: 13px; font-weight: 500; color: ${C.muted}">Klassenlevel ${lvl}</span></span><span style="font-size: 14px; font-weight: 700; color: ${G.goldT}">+${plus}</span></span>
      <span style="position: relative; display: block; height: 8px; border-radius: 4px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: ${to}%; background: ${G.goldB}"></span><span style="position: absolute; left: 0; top: 0; bottom: 0; width: ${from}%; background: ${G.goldT}"></span></span>
      <span style="font-size: ${up ? 13 : 12}px; font-weight: ${up ? 700 : 400}; color: ${up ? G.goldT : C.muted}">${info}</span>
    </li>`;
  // Vorschlag mit Bestätigen/Ablehnen (State je Karte)
  const proposal = (key, kicker, title, text) => `<section style="background: ${C.card}; border: 2px solid ${C.acc}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
  <span style="font-size: 13px; font-weight: 600; color: ${C.softT}; text-transform: uppercase; letter-spacing: 0.8px">${kicker}</span>
  <span style="font-size: 16px; font-weight: 700">${title}</span>
  <span style="font-size: 14px; color: ${C.muted}">${text}</span>
  <sc-if value="{{ ${key}Open }}" hint-placeholder-val="{{ true }}">
    <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
      <button type="button" onClick="{{ ${key}No }}" style="height: 46px; border-radius: 12px; border: 1px solid ${C.line}; background: ${C.card}; color: ${C.text}; font: 600 15px Inter, sans-serif; cursor: pointer">Ablehnen</button>
      <button type="button" onClick="{{ ${key}Yes }}" style="height: 46px; border-radius: 12px; border: 0; background: ${C.acc}; color: #FFFFFF; font: 700 15px Inter, sans-serif; cursor: pointer">Bestätigen</button>
    </div>
  </sc-if>
  <sc-if value="{{ ${key}Done }}" hint-placeholder-val="{{ false }}">
    <span style="display: flex; align-items: center; gap: 8px; min-height: 46px; font-size: 15px; font-weight: 700; color: {{ ${key}Color }}">{{ ${key}Txt }}</span>
  </sc-if>
</section>`;
  files['PushEnde.dc.html'] = page('Einheit beendet (Spiel an)', 1620, `
<div style="display: flex; flex-direction: column; gap: 4px; padding-top: 8px">
  <h1 style="margin: 0; font-size: 28px; font-weight: 700">Einheit beendet</h1>
  <span style="font-size: 15px; color: ${C.muted}">Push · Zuhause · 46 Min. · 6 Übungen</span>
</div>

${proposal('lv', 'Level-up bereit', 'HSPU: weiter zu Stufe 3', '3 × 6 sauber mit RIR ≥ 2. Nächste Stufe: Pike-Liegestütz mit Defizit, Start bei 3 Wdh.')}
${proposal('st', 'Steigerung bereit', 'Trizepsdrücken: Tempo statt Gewicht', 'Alle Sätze am oberen Ende (15) mit RIR ≥ 1. Schwerer geht es für eine Hand nicht: 11 kg ist die schwerste Flasche. Nächstes Mal 3 s absenken, Start wieder bei 8 Wdh.')}

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 8px">
  <div style="display: flex; align-items: baseline; gap: 8px"><span style="flex-grow: 1; font-size: 15px; font-weight: 700">Spielerlevel 4</span><span style="font-size: 14px; font-weight: 700; color: ${G.goldT}">+50 Grund-XP</span></div>
  <span style="position: relative; display: block; height: 10px; border-radius: 5px; background: ${C.s2}; overflow: hidden" aria-hidden="true"><span style="position: absolute; left: 0; top: 0; bottom: 0; width: 72%; background: ${G.goldB}"></span><span style="position: absolute; left: 0; top: 0; bottom: 0; width: 32%; background: ${G.goldT}"></span></span>
  <span style="font-size: 13px; color: ${C.muted}">90 von 125 XP · diese Woche 1 von 6 Trainings</span>
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 6px 16px 10px; display: flex; flex-direction: column">
  <h2 style="margin: 8px 0 4px; font-size: 15px; font-weight: 700">Übungen · gemessen an deinem Tagesziel</h2>
  <ul style="list-style: none; margin: 0; padding: 0">
    ${ex.map(exRow).join('\n    ')}
  </ul>
</section>

<section style="background: ${C.card}; border: 1px solid ${C.line}; border-radius: 20px; padding: 14px 16px; display: flex; flex-direction: column; gap: 12px">
  <h2 style="margin: 0; font-size: 15px; font-weight: 700">Klassen-XP · 169</h2>
  <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px">
    ${clsRow('Magier', 2, 53, 100, 76, 'Klassenlevel 3 · +1 Skillpunkt', true)}
    ${clsRow('Mönch', 2, 33, 79, 68, '118 von 150')}
    ${clsRow('Ritter', 2, 60, 77, 25, '115 von 150')}
  </ul>
  <span style="font-size: 13px; color: ${C.muted}">XP je Übung = Grundwert × Qualität, Level-up +20 %. Beispielzahlen.</span>
</section>

${primary('Main.dc.html', 'Fertig', '; margin-top: auto')}
`, { logic: `class Component extends DCLogic {
  renderVals() {
    const s = Object.assign({ lv: null, st: null }, this.state || {});
    const side = (k, yes, no) => ({
      [k + 'Open']: s[k] == null,
      [k + 'Done']: s[k] != null,
      [k + 'Txt']: s[k] === 'yes' ? yes : no,
      [k + 'Color']: s[k] === 'yes' ? '${C.ok}' : '${C.muted}',
      [k + 'Yes']: () => this.setState({ [k]: 'yes' }),
      [k + 'No']: () => this.setState({ [k]: 'no' }),
    });
    return Object.assign({},
      side('lv', '✓ Bestätigt: Donnerstag startet HSPU auf Stufe 3', 'Abgelehnt: HSPU bleibt auf Stufe 2'),
      side('st', '✓ Bestätigt: nächstes Mal 3 s absenken', 'Abgelehnt: weiter wie bisher'));
  }
}` });

  for (const [n, html] of Object.entries(files)) fs.writeFileSync(path.join(OUT, n), html);

  // canvas.json nur anlegen, wenn es fehlt (danach von Hand bzw. im Canvas gepflegt)
  const cj = path.join(OUT, 'canvas.json');
  if (!fs.existsSync(cj)) {
    const order = Object.keys(files);
    const titles = {
      'Main.dc.html': '1 · Heute: Push zuhause',
      'PushAufwaermen.dc.html': '2a · Aufwärmen: Checkliste',
      'PushAufwaermsatz.dc.html': '2b · Aufwärmsatz vor HSPU',
      'PushHSPU.dc.html': '3a · Skill HSPU: Satz eintragen',
      'PushPlanche.dc.html': '3b · Skill Planche: Halte-Timer',
      'PushRingDips.dc.html': '4a · Supersatz A: Ring-Dips',
      'PushPause.dc.html': '5 · Pausen-Timer 1:30',
      'PushTechnik.dc.html': '6 · ⓘ und Notiz: Seitheben',
      'PushTrizeps.dc.html': '4b · Supersatz B: letzter Satz',
      'PushEnde.dc.html': '7 · Einheit beendet (Spiel an, scrollt)',
    };
    const boards = {};
    order.forEach((n, i) => { boards[n] = { x: i * 470, y: 0, w: 390, h: n === 'PushEnde.dc.html' ? 1620 : 844, title: titles[n], radius: 28, is_interactive: true }; });
    const canvas = {
      v: 3, createdOnFiles: { v: 1, at: '2026-12-06T20:00:00Z' }, title: 'Ritterreise – Push zuhause (Durchlauf)',
      launch: { view: 'canvas' }, pages: [], boards, order,
      notes: { t1: { x: 0, y: -260, text: 'Push zuhause: eine ganze Einheit, Montag, 45 Min.', kind: 'title1', maxW: order.length * 470 - 80 } },
      designSystems: [],
    };
    fs.writeFileSync(cj, JSON.stringify(canvas));
  }
  console.log('push ok', Object.keys(files).length);
  // Eigenständige HTML-Datei fürs iPhone (ohne Canvas-Runtime)
  require('./push-html.cjs')();
};
