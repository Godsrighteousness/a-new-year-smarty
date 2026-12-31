/* ==========================================================================
   Safe Local Storage Helpers (v2 format, backward-compatible with v1)
   ========================================================================== */

export const STORAGE_KEY = 'smarty-sanctuary-v1';

export function readStorage<T>(fallback: T): T {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return fallback;
    }
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      ((parsed as { version?: number }).version === 1 ||
        (parsed as { version?: number }).version === 2)
    ) {
      return parsed as T;
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(value: T): { ok: true } | { ok: false; error: string } {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: 'Browser storage is full or unavailable. Consider removing large photos or exporting a backup.',
    };
  }
}

export function createId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function downloadJsonBackup(data: unknown, filename = 'a-new-year-smarty-backup.json'): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
