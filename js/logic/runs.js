// Läufe: Wochenaufgabe, Wechsel locker/Intervalle, Pace (rein). Datenmodell Teil 4.

import { isRun, inWeek } from './misc.js';

const time = (s) => Date.parse(s.endedAt ?? s.startedAt ?? 0) || 0;

/** Geplante Läufe dieser Woche: { goal, done, open }. Freiwillige Läufe zählen nicht als Plan-Lauf. */
export function runsDue(plan, sessions, now) {
  const goal = (plan?.week ?? []).filter((x) => x === 'lauf').length;
  const done = (sessions ?? []).filter((s) => isRun(s) && s.planned !== false && inWeek(s, now)).length;
  return { goal, done, open: Math.max(0, goal - done) };
}

/** Gegenteil des letzten geplanten Laufs, beim ersten Mal locker. */
export function nextRunType(sessions) {
  const last = (sessions ?? []).filter((s) => isRun(s) && s.planned !== false).sort((a, b) => time(b) - time(a))[0];
  if (!last) return 'easy';
  return last.runType === 'easy' ? 'intervals' : 'easy';
}

/** Pace in Sekunden je km (null, wenn Strecke fehlt). */
export function pace(durationSec, distanceM) {
  const s = Number(durationSec);
  const m = Number(distanceM);
  if (!(s > 0) || !(m > 0)) return null;
  return s / (m / 1000);
}

/** 5:32 /km */
export function fmtPace(secPerKm) {
  if (secPerKm == null || !Number.isFinite(secPerKm)) return '–';
  const r = Math.round(secPerKm);
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, '0')} /km`;
}

/** 6,2 km */
export function fmtKm(distanceM) {
  const km = Math.round((Number(distanceM) || 0) / 100) / 10;
  return `${String(km).replace('.', ',')} km`;
}

/** Morgen laut Wochenleiste ein Krafttag mit Beinen? (weicher Hinweis bei freiwilligem Lauf) */
export function legDayTomorrow(plan, nextDayType, now) {
  const i = (new Date(now).getDay() + 6) % 7;
  const tomorrow = (plan?.week ?? [])[(i + 1) % 7];
  return tomorrow === 'kraft' && /^(beine|beine2|B|D|G\d)$/.test(nextDayType ?? '');
}

/** Lauf-Eintrag bauen und prüfen. Gibt { ok, session } oder { ok:false, error } zurück. */
export function makeRun(input, now = new Date()) {
  const durationSec = Math.round(Number(input.minutes) * 60 + Number(input.seconds ?? 0));
  const distanceM = Math.round(Number(input.km ?? 0) * 1000);
  if (!(durationSec > 0)) return { ok: false, error: 'Bitte die Dauer eintragen.' };
  if (durationSec > 6 * 3600) return { ok: false, error: 'Die Dauer ist zu lang.' };
  if (distanceM < 0 || distanceM > 100000) return { ok: false, error: 'Die Strecke passt nicht.' };
  const intervals = input.runType === 'intervals' && Number(input.count) > 0
    ? {
        count: Math.round(Number(input.count)),
        distanceM: Math.round(Number(input.intervalM) || 0),
        avgSec: Math.round(Number(input.avgSec) || 0),
        restSec: Math.round(Number(input.restSec) || 0),
        laps: [],
      }
    : null;
  const effort = input.effort == null || input.effort === '' ? null : Math.max(0, Math.min(10, Math.round(Number(input.effort))));
  const end = new Date(now);
  return {
    ok: true,
    session: {
      id: `r-${end.getTime()}`,
      kind: 'run',
      planned: !!input.planned,
      runType: input.runType === 'intervals' ? 'intervals' : 'easy',
      startedAt: new Date(end.getTime() - durationSec * 1000).toISOString(),
      endedAt: end.toISOString(),
      distanceM,
      durationSec,
      intervals,
      effort,
      talk: input.runType === 'easy' ? !!input.talk : null,
      warmup: input.warmup ?? null,
      note: String(input.note ?? '').slice(0, 500),
      entries: [],
    },
  };
}

/** Kilometer im Monat von now. */
export function monthKm(sessions, now) {
  const d = new Date(now);
  return (sessions ?? [])
    .filter((s) => isRun(s) && new Date(s.endedAt).getMonth() === d.getMonth() && new Date(s.endedAt).getFullYear() === d.getFullYear())
    .reduce((m, s) => m + (Number(s.distanceM) || 0), 0) / 1000;
}
