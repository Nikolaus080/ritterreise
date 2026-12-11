// Rotation, Wochenzähler, Backup (rein).

export const APP_ID = 'ritterreise';
export const BACKUP_FORMAT = 2;
export const BACKUP_DAYS = 7;

/** Krafteinheit (alte Einheiten ohne kind sind Krafteinheiten). */
export const isStrength = (s) => (s?.kind ?? 'strength') === 'strength';
export const isRun = (s) => s?.kind === 'run';

/** Montag 00:00 (lokale Zeit) der Woche von date. */
export function weekStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

export function inWeek(s, now) {
  const start = weekStart(now);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  const t = Date.parse(s.endedAt ?? s.startedAt);
  return t >= start.getTime() && t < end.getTime();
}

/** Krafteinheiten dieser Woche (Mo–So). */
export function countThisWeek(sessions, now, pred = isStrength) {
  return (sessions ?? []).filter((s) => pred(s) && inWeek(s, now)).length;
}

/** ISO-Kalenderwoche als Text, z. B. „2026-W50“. */
export function isoWeek(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const y = d.getFullYear();
  const jan4 = new Date(y, 0, 4);
  const w = 1 + Math.round(((d - jan4) / 864e5 - 3 + ((jan4.getDay() + 6) % 7)) / 7);
  return `${y}-W${String(w).padStart(2, '0')}`;
}

/** Sonntag 23:59:59,999 (lokal) der Woche von date. */
export function weekEnd(date) {
  const e = weekStart(date);
  e.setDate(e.getDate() + 7);
  e.setMilliseconds(-1);
  return e;
}

/** Wöchentliche Erinnerung an ein Backup, sobald es Trainingsdaten gibt. */
export function backupDue(lastBackupAt, now, sessionCount) {
  if (!sessionCount) return false;
  if (!lastBackupAt) return true;
  const last = Date.parse(lastBackupAt);
  if (Number.isNaN(last)) return true;
  return new Date(now).getTime() - last >= BACKUP_DAYS * 24 * 3600 * 1000;
}

export function makeBackup(data, now) {
  return { app: APP_ID, format: BACKUP_FORMAT, schema: 2, exportedAt: new Date(now).toISOString(), data };
}

export function backupFileName(now) {
  const d = new Date(now);
  const p = (n) => String(n).padStart(2, '0');
  return `ritterreise-backup-${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}.json`;
}

const isObj = (x) => x != null && typeof x === 'object' && !Array.isArray(x);

/** Prüft eine Backup-Datei. @returns {{ok:true, data, exportedAt} | {ok:false, error:string}} */
export function validateBackup(obj) {
  const fail = (error) => ({ ok: false, error });
  if (!isObj(obj)) return fail('Die Datei enthält kein gültiges Backup.');
  if (obj.app !== APP_ID) return fail('Diese Datei ist kein Ritterreise-Backup.');
  if (obj.format !== 1 && obj.format !== 2) return fail(`Unbekanntes Backup-Format (${obj.format}).`);
  const d = obj.data;
  if (!isObj(d)) return fail('Das Backup enthält keine Daten.');
  if (!Array.isArray(d.sessions)) return fail('Im Backup fehlt der Trainingsverlauf.');
  for (const s of d.sessions) {
    if (!isObj(s) || typeof s.id !== 'string' || !Array.isArray(s.entries)) {
      return fail('Eine Einheit im Backup ist beschädigt.');
    }
  }
  for (const k of ['settings', 'ladders', 'exState', 'placement', 'meta', 'plan', 'custom', 'notes', 'game']) {
    if (d[k] != null && !isObj(d[k])) return fail(`Der Bereich „${k}“ im Backup ist beschädigt.`);
  }
  for (const [k, v] of Object.entries(d.ladders ?? {})) {
    const ok = obj.format === 1 ? Number.isInteger(v) && v >= 1 : typeof v === 'string' || (Number.isInteger(v) && v >= 1);
    if (!ok) return fail(`Ungültige Stufe für „${k}“.`);
  }
  for (const s of d.sessions) {
    if (s.kind === 'run' && (!(Number(s.durationSec) >= 0) || !(Number(s.distanceM) >= 0))) {
      return fail('Ein Lauf im Backup ist beschädigt.');
    }
  }
  if (d.settings != null && d.settings.inventory != null && !Array.isArray(d.settings.inventory)) {
    return fail('Das Gewichtsinventar im Backup ist beschädigt.');
  }
  if (d.active != null && !isObj(d.active)) return fail('Die laufende Einheit im Backup ist beschädigt.');
  return {
    ok: true,
    exportedAt: obj.exportedAt ?? null,
    format: obj.format,
    data: {
      plan: d.plan ?? null,
      custom: d.custom ?? {},
      notes: Object.fromEntries(Object.entries(d.notes ?? {}).map(([k, v]) => [k, { ...v, text: String(v?.text ?? '').slice(0, 500) }])),
      game: d.game ?? null,
      settings: d.settings ?? null,
      ladders: d.ladders ?? {},
      exState: d.exState ?? {},
      placement: d.placement ?? {},
      meta: d.meta ?? {},
      active: d.active ?? null,
      sessions: d.sessions,
    },
  };
}

export function fmtClock(sec) {
  const s = Math.max(0, Math.round(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function fmtDate(iso) {
  const d = new Date(iso);
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getDate())}.${p(d.getMonth() + 1)}.`;
}
