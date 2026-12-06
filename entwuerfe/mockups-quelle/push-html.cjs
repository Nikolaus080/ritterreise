// Baut aus den Push-Bildschirmen (push-zuhause/project/*.dc.html) eine einzige, eigenständige HTML-Datei
// für das iPhone: entwuerfe/push-zuhause.html. Kein Canvas-Runtime, keine externen Dateien, Vanilla-JS.
// Aufruf: node gen.cjs (ruft push.cjs, das ruft diese Datei) oder direkt: node push-html.cjs
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'push-zuhause', 'project');
const OUT = path.join(__dirname, '..', 'push-zuhause.html');
const ORDER = ['Main', 'PushAufwaermen', 'PushAufwaermsatz', 'PushHSPU', 'PushPlanche', 'PushRingDips', 'PushPause', 'PushTechnik', 'PushTrizeps', 'PushEnde'];
const BG = '#F3ECDD';

// Halte-Timer: Start, 3-2-1 mit Ton, hochzählen, Ton bei Tagesziel 22 s und Zielzeit 30 s, Stopp trägt ein
const PLANCHE = `class Component extends DCLogic {
  constructor() { super(); this.state = { phase: 'idle' }; this.lastSec = -1; }
  elapsed() { const s = this.state; if (s.phase === 'stopped') return s.el; if (s.phase === 'idle') return 0; return (Date.now() - s.t0) / 1000; }
  tick() {
    const s = this.state;
    if (s.phase !== 'count' && s.phase !== 'run') return;
    const el = this.elapsed();
    const sec = Math.floor(el);
    if (sec !== this.lastSec) {
      this.lastSec = sec;
      if (sec < 3) beep(660, 0.12);
      else if (sec === 3) beep(990, 0.3);
      else if (sec - 3 === 22) beep(880, 0.35);
      else if (sec - 3 === 30) beep3();
    }
    if (s.phase === 'count' && el >= 3) this.state.phase = 'run';
    this.forceUpdate();
  }
  begin() { this.lastSec = -1; keepAwake(); this.setState({ phase: 'count', t0: Date.now() }); }
  renderVals() {
    const s = this.state;
    const el = this.elapsed();
    const held = Math.max(0, Math.floor(el - 3));
    const mmss = (x) => Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0');
    const counting = s.phase === 'count' && el < 3;
    let sub = 'Ziel heute 0:22';
    let subColor = '#66584A';
    if (s.phase === 'idle') sub = 'Start tippen, dann 3 s Countdown';
    else if (counting) sub = 'gleich geht es los';
    else if (held >= 30) { sub = 'Zielzeit der Stufe erreicht'; subColor = '#2E7D4F'; }
    else if (held >= 22) { sub = 'Tagesziel erreicht'; subColor = '#2E7D4F'; }
    const p = (s.phase === 'idle' || counting) ? 0 : Math.min(1, held / 30);
    let rowTxt = 'bereit';
    if (counting) rowTxt = 'Countdown …';
    else if (s.phase === 'run') rowTxt = 'läuft …';
    else if (s.phase === 'stopped') rowTxt = held + ' s eingetragen';
    return {
      big: s.phase === 'idle' ? '0:00' : (counting ? String(Math.ceil(3 - el)) : mmss(held)),
      sub, subColor, rowTxt,
      off: String((__CIRC__ * (1 - p)).toFixed(1)),
      ringColor: held >= 22 ? '#2E7D4F' : '#2F5DA6',
      aria: 'Halte-Timer ' + held + ' Sekunden',
      idle: s.phase === 'idle',
      running: s.phase === 'count' || s.phase === 'run',
      stopped: s.phase === 'stopped',
      start: () => this.begin(),
      stop: () => this.setState({ phase: 'stopped', el: Math.max(el, 3) }),
      again: () => this.begin(),
    };
  }
}`;

// Pausen-Timer: startet beim Öffnen, Pause/Weiter, Neu starten, ±15 s, Ton 10 s vor Ende und am Ende
const PAUSE = `class Component extends DCLogic {
  constructor() { super(); this.state = { dur: 90, t0: null, left: null }; this.lastR = null; }
  onShow() { this.lastR = null; keepAwake(); this.setState({ t0: Date.now(), left: null }); }
  rest() { const s = this.state; if (s.left != null) return s.left; if (s.t0 == null) return s.dur; return Math.max(0, s.dur - (Date.now() - s.t0) / 1000); }
  tick() {
    const s = this.state;
    if (s.t0 == null || s.left != null) return;
    const r = Math.ceil(this.rest());
    if (r !== this.lastR) { if (this.lastR != null) { if (r === 10) beep(880, 0.3); if (r === 0) beep3(); } this.lastR = r; }
    this.forceUpdate();
  }
  renderVals() {
    const s = this.state;
    const rest = Math.ceil(this.rest());
    const paused = s.left != null;
    let sub = 'von ' + Math.floor(s.dur / 60) + ':' + String(s.dur % 60).padStart(2, '0');
    let subColor = '#66584A';
    if (rest === 0) { sub = 'Los geht es'; subColor = '#2E7D4F'; }
    else if (paused) { sub = 'angehalten'; subColor = '#234A86'; }
    else if (rest <= 10) { sub = 'Ton · gleich geht es los'; subColor = '#234A86'; }
    return {
      left: Math.floor(rest / 60) + ':' + String(rest % 60).padStart(2, '0'),
      sub, subColor,
      off: String((__CIRC__ * (1 - rest / s.dur)).toFixed(1)),
      aria: 'Pause, noch ' + rest + ' Sekunden',
      toggleTxt: paused ? 'Weiter' : 'Anhalten',
      minus: () => { const r = this.rest(); this.setState({ dur: Math.max(15, s.dur - 15), left: paused ? Math.max(0, r - 15) : null }); },
      plus: () => { const r = this.rest(); this.setState({ dur: s.dur + 15, left: paused ? r + 15 : null }); },
      toggle: () => {
        if (paused) this.setState({ t0: Date.now() - (s.dur - s.left) * 1000, left: null });
        else this.setState({ left: this.rest() });
      },
      restart: () => this.onShow(),
    };
  }
}`;

const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? undefined : a[k]), o);

function convert(name) {
  const html = fs.readFileSync(path.join(SRC, name + '.dc.html'), 'utf8');
  let body = html.split('<x-dc>')[1].split('</x-dc>')[0];
  body = body.replace(/<helmet>[\s\S]*?<\/helmet>/, '').trim();
  let js = html.split('data-dc-script')[1].split('>').slice(1).join('>').split('</script>')[0].trim();

  // Wurzel: volle Breite und Höhe statt fester 390 × h, darf scrollen
  body = body.replace(/width: 390px; height: \d+px;/, 'width: 100%; min-height: calc(var(--vh, 1vh) * 100);');
  body = body.replace(/(<div style="width: 100%[^"]*?)overflow: hidden/, '$1overflow: visible');
  body = body.replace(/(<main style="[^"]*?)overflow: hidden/, '$1overflow: visible');

  if (name === 'PushPlanche') {
    const circ = (body.match(/stroke-dasharray="([\d.]+)"/) || [])[1];
    js = PLANCHE.replace(/__CIRC__/g, circ);
    body = body.replace('<sc-if value="{{ running }}"', `<sc-if value="{{ idle }}" hint-placeholder-val="{{ true }}">
  <button type="button" onClick="{{ start }}" style="height: 56px; flex-shrink: 0; border-radius: 16px; border: 0; background: #2F5DA6; color: #FFFFFF; font: 700 17px Inter, sans-serif; cursor: pointer">Start</button>
</sc-if>
<sc-if value="{{ running }}"`);
  }
  if (name === 'PushPause') {
    const circ = (body.match(/stroke-dasharray="([\d.]+)"/) || [])[1];
    js = PAUSE.replace(/__CIRC__/g, circ);
    body = body.replace(/(\+ 15 s<\/button>\s*<\/div>)/, `$1
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
  <button type="button" onClick="{{ toggle }}" style="height: 48px; border-radius: 14px; border: 1px solid #2F5DA6; background: #DCE6F5; color: #234A86; font: 700 16px Inter, sans-serif; cursor: pointer">{{ toggleTxt }}</button>
  <button type="button" onClick="{{ restart }}" style="height: 48px; border-radius: 14px; border: 1px solid #D6C9AF; background: #FFFBF2; color: #2A2118; font: 600 16px Inter, sans-serif; cursor: pointer">Neu starten</button>
</div>`);
  }

  // sc-for: Liste aufklappen (Länge aus einem Probelauf der Logik)
  body = body.replace(/<sc-for list="\{\{\s*([\w.]+)\s*\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (_, list, as, inner) => {
    const n = probeLen(js, list);
    let out = '';
    for (let i = 0; i < n; i++) out += inner.replace(new RegExp('\\{\\{\\s*' + as + '\\.', 'g'), '{{ ' + list + '.' + i + '.');
    return out;
  });
  // sc-if → div mit data-if (als Spalte, damit Knöpfe die volle Breite haben)
  body = body.replace(/<sc-if value="\{\{\s*([\w.]+)\s*\}\}"[^>]*>/g, '<div data-if="$1" style="display: flex; flex-direction: column; gap: 8px">').replace(/<\/sc-if>/g, '</div>');
  // Attribute mit Löchern: onClick → data-act, sonst data-tpl-<name>
  body = body.replace(/<[a-zA-Z][^>]*\{\{[^>]*>/g, (tag) => tag.replace(/\s([\w-]+)="([^"]*\{\{[^"]*)"/g, (m, attr, val) => {
    if (/^on[A-Z]/.test(attr)) return ` data-act="${val.replace(/[{}\s]/g, '')}"`;
    return ` data-tpl-${attr.toLowerCase()}="${val}"`;
  }));
  // Text-Löcher
  body = body.replace(/>([^<]*)</g, (m, txt) => '>' + txt.replace(/\{\{\s*([\w.]+)\s*\}\}/g, '<span data-t="$1"></span>') + '<');
  // Links zwischen Bildschirmen
  body = body.replace(/href="(\w+)\.dc\.html"/g, 'href="#$1"');
  // Schriften: kein Webfont, iPhone-Systemschrift
  body = body.replace(/Inter, sans-serif/g, '-apple-system, system-ui, sans-serif').replace(/Inter, system-ui, sans-serif/g, '-apple-system, system-ui, sans-serif');
  return { body, js };
}

function probeLen(js, list) {
  class DCLogic { constructor() { this.props = {}; this.state = null; } setState() {} forceUpdate() {} }
  const C = new Function('DCLogic', 'beep', 'beep3', 'keepAwake', js + '\nreturn Component;')(DCLogic, () => {}, () => {}, () => {});
  const v = get(new C().renderVals(), list);
  return Array.isArray(v) ? v.length : 0;
}

module.exports = function build() {
  const screens = ORDER.map((n) => Object.assign({ name: n }, convert(n)));
  const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="theme-color" content="${BG}">
<title>Push zuhause</title>
<style>
/* Ritterreise Mockup, Design Pergament. Ein Bildschirm sichtbar, Wechsel über #Hash. */
html, body { margin: 0; background: ${BG}; -webkit-text-size-adjust: 100%; }
body { font-family: -apple-system, system-ui, sans-serif; padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); }
.scr { max-width: 430px; margin: 0 auto; }
.scr[hidden], [hidden] { display: none !important; }
a { color: #2F5DA6; -webkit-tap-highlight-color: rgba(47, 93, 166, 0.15); }
button { -webkit-tap-highlight-color: rgba(47, 93, 166, 0.15); touch-action: manipulation; }
a, button { touch-action: manipulation; }
h1, h2 { font-family: inherit; }
</style>
</head>
<body>
${screens.map((s) => `<section class="scr" id="s-${s.name}" hidden>\n${s.body}\n</section>`).join('\n')}
<script>
(function () {
  'use strict';
  function setVh() { document.documentElement.style.setProperty('--vh', (window.innerHeight / 100) + 'px'); }
  setVh(); window.addEventListener('resize', setVh);

  // Ton (Web Audio, erst nach dem ersten Antippen erlaubt)
  var AC = null;
  function audio() {
    try {
      if (!AC) { var K = window.AudioContext || window.webkitAudioContext; if (K) AC = new K(); }
      if (AC && AC.state === 'suspended') AC.resume();
    } catch (e) { AC = null; }
    return AC;
  }
  function beep(f, d) {
    var a = audio(); if (!a) return;
    try {
      var o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
      o.frequency.value = f; g.gain.setValueAtTime(0.3, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + d + 0.02);
    } catch (e) {}
  }
  function beep3() { beep(990, 0.18); setTimeout(function () { beep(990, 0.18); }, 250); setTimeout(function () { beep(1320, 0.4); }, 500); }
  var lock = null;
  function keepAwake() {
    try { if (navigator.wakeLock && !lock) navigator.wakeLock.request('screen').then(function (l) { lock = l; l.addEventListener('release', function () { lock = null; }); }).catch(function () {}); } catch (e) {}
  }
  document.addEventListener('touchstart', audio, true);
  document.addEventListener('click', audio, true);

  class DCLogic {
    constructor() { this.props = {}; this.state = null; this._r = null; }
    setState(o) { this.state = Object.assign({}, this.state || {}, o); if (this._r) this._r(); }
    forceUpdate() { if (this._r) this._r(); }
  }
  function get(o, p) { return p.split('.').reduce(function (a, k) { return a == null ? undefined : a[k]; }, o); }
  function str(x) { return (x == null || typeof x === 'function') ? '' : String(x); }
  function fill(t, v) { return t.replace(/\\{\\{\\s*([\\w.]+)\\s*\\}\\}/g, function (m, p) { return str(get(v, p)); }); }

  var makers = {
${screens.map((s) => `    '${s.name}': function () {\n${s.js}\nreturn new Component();\n    }`).join(',\n')}
  };

  var screens = {};
  Object.keys(makers).forEach(function (n) {
    var el = document.getElementById('s-' + n);
    var comp = makers[n]();
    var tpls = [];
    Array.prototype.forEach.call(el.querySelectorAll('*'), function (e) {
      Array.prototype.forEach.call(e.attributes, function (a) {
        if (a.name.indexOf('data-tpl-') === 0) tpls.push([e, a.name.slice(9), a.value]);
      });
    });
    var s = { name: n, el: el, comp: comp, tpls: tpls, vals: {},
      texts: el.querySelectorAll('[data-t]'), ifs: el.querySelectorAll('[data-if]') };
    comp._r = function () { render(s); };
    screens[n] = s;
    render(s);
  });

  function render(s) {
    var v = s.comp.renderVals(); s.vals = v;
    Array.prototype.forEach.call(s.texts, function (e) { var t = str(get(v, e.getAttribute('data-t'))); if (e.textContent !== t) e.textContent = t; });
    s.tpls.forEach(function (x) { var t = fill(x[2], v); if (x[0].getAttribute(x[1]) !== t) x[0].setAttribute(x[1], t); });
    Array.prototype.forEach.call(s.ifs, function (e) { e.hidden = !get(v, e.getAttribute('data-if')); });
  }

  var cur = null;
  function show() {
    var n = (location.hash || '').slice(1) || 'Main';
    if (!screens[n]) { if (cur) return; n = 'Main'; }
    if (cur === screens[n]) return;
    if (cur) cur.el.hidden = true;
    cur = screens[n]; cur.el.hidden = false;
    if (cur.comp.onShow) cur.comp.onShow(); else render(cur);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', show);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href="#"]') : null;
    if (a) { e.preventDefault(); return; }
    var b = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!b || !cur) return;
    var fn = get(cur.vals, b.getAttribute('data-act'));
    if (typeof fn === 'function') { e.preventDefault(); fn(); }
  });
  setInterval(function () {
    Object.keys(screens).forEach(function (n) { var c = screens[n].comp; if (c.tick) c.tick(); });
  }, 200);
  show();
})();
</script>
</body>
</html>
`;
  fs.writeFileSync(OUT, html);
  console.log('push-html ok', OUT);
};

if (require.main === module) module.exports();
