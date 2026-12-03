// Rotation, Wochenzähler, Backup (rein).

export const APP_ID = 'ritterreise';
export const BACKUP_FORMAT = 1;
export const WEEK_GOAL = 4;
export const BACKUP_DAYS = 7;

/** Nächste Einheit der Rotation A → B → C → D → A. */
export function nextUnit(order, lastUnit) {
  const i = order.indexOf(lastUnit);
  return i < 0 ? order[0] : order[(i + 1) % order.length];
}

/** Montag 00:00 (lokale Zeit) der Woche von date. */
export function weekStart(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

export function countThisWeek(sessions, now) {
  const start = weekStart(now);
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return (sessions ?? []).filter((s) => {
    const t = Date.parse(s.endedAt ?? s.startedAt);
    return t >= start.getTime() && t < end.getTime();
  }).length;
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
  return { app: APP_ID, format: BACKUP_FORMAT, exportedAt: new Date(now).toISOString(), data };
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
  if (obj.format !== BACKUP_FORMAT) return fail(`Unbekanntes Backup-Format (${obj.format}).`);
  const d = obj.data;
  if (!isObj(d)) return fail('Das Backup enthält keine Daten.');
  if (!Array.isArray(d.sessions)) return fail('Im Backup fehlt der Trainingsverlauf.');
  for (const s of d.sessions) {
    if (!isObj(s) || typeof s.id !== 'string' || !Array.isArray(s.entries)) {
      return fail('Eine Einheit im Backup ist beschädigt.');
    }
  }
  for (const k of ['settings', 'ladders', 'exState', 'placement', 'meta']) {
    if (d[k] != null && !isObj(d[k])) return fail(`Der Bereich „${k}“ im Backup ist beschädigt.`);
  }
  for (const [k, v] of Object.entries(d.ladders ?? {})) {
    if (!Number.isInteger(v) || v < 1) return fail(`Ungültige Stufe für „${k}“.`);
  }
  if (d.settings != null && d.settings.inventory != null && !Array.isArray(d.settings.inventory)) {
    return fail('Das Gewichtsinventar im Backup ist beschädigt.');
  }
  if (d.active != null && !isObj(d.active)) return fail('Die laufende Einheit im Backup ist beschädigt.');
  return {
    ok: true,
    exportedAt: obj.exportedAt ?? null,
    data: {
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
