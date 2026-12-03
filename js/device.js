// Ton (Web Audio) und wacher Bildschirm (Wake Lock). Keine Vibration auf dem iPhone.

let ctx = null;

/** Ton erst nach dem ersten Antippen freischalten (iOS-Regel). */
export function unlockAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      // Ein stummer Ton schaltet die Ausgabe auf älteren iOS-Versionen frei.
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      g.gain.value = 0.0001;
      o.connect(g).connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.02);
    }
    if (ctx.state !== 'running') ctx.resume();
  } catch {
    /* ohne Ton weiter */
  }
}

function beep({ freq = 880, dur = 0.14, count = 1, gap = 0.09, vol = 0.35 } = {}) {
  if (!ctx) return;
  if (ctx.state !== 'running') ctx.resume();
  const t0 = ctx.currentTime + 0.03;
  for (let i = 0; i < count; i++) {
    const t = t0 + i * (dur + gap);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + dur + 0.03);
  }
}

export const sound = {
  warn: () => beep({ freq: 660, dur: 0.12 }),
  end: () => beep({ freq: 880, dur: 0.2, count: 3, gap: 0.08 }),
  tick: () => beep({ freq: 520, dur: 0.1 }),
  go: () => beep({ freq: 990, dur: 0.3 }),
  target: () => beep({ freq: 880, dur: 0.16, count: 2, gap: 0.08 }),
};

// ---- Wake Lock: Bildschirm wach halten, solange ein Grund besteht ----
const reasons = new Set();
let lock = null;

async function acquire() {
  if (!reasons.size || lock || !('wakeLock' in navigator) || document.visibilityState !== 'visible') return;
  try {
    lock = await navigator.wakeLock.request('screen');
    lock.addEventListener('release', () => {
      lock = null;
    });
  } catch {
    lock = null;
  }
}

export function setAwake(reason, on) {
  if (on) reasons.add(reason);
  else reasons.delete(reason);
  if (reasons.size) acquire();
  else if (lock) {
    lock.release().catch(() => {});
    lock = null;
  }
}

export function installDeviceHooks() {
  const unlock = () => {
    unlockAudio();
    acquire();
  };
  for (const ev of ['pointerdown', 'touchend', 'click']) document.addEventListener(ev, unlock, { capture: true, passive: true });
  document.addEventListener('visibilitychange', acquire);
}

/** Bittet den Browser, die Daten nicht automatisch zu löschen. */
export function requestPersist() {
  try {
    navigator.storage?.persist?.().catch(() => {});
  } catch {
    /* nicht unterstützt */
  }
}
