/* ==========================================================================
   Timezone-safe Countdown Utilities
   ========================================================================== */

export interface CountdownSnapshot {
  isComplete: boolean;
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const MS_PER_SECOND = 1000;
const MS_PER_MINUTE = 60 * MS_PER_SECOND;
const MS_PER_HOUR = 60 * MS_PER_MINUTE;
const MS_PER_DAY = 24 * MS_PER_HOUR;

/**
 * Computes remaining time to an absolute target epoch timestamp.
 * Uses pure arithmetic so it stays consistent regardless of the viewer's local timezone.
 */
export function getCountdownSnapshot(targetMs: number, nowMs: number): CountdownSnapshot {
  const remaining = targetMs - nowMs;

  if (remaining <= 0) {
    return {
      isComplete: true,
      totalMs: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(remaining / MS_PER_DAY);
  const hours = Math.floor((remaining % MS_PER_DAY) / MS_PER_HOUR);
  const minutes = Math.floor((remaining % MS_PER_HOUR) / MS_PER_MINUTE);
  const seconds = Math.floor((remaining % MS_PER_MINUTE) / MS_PER_SECOND);

  return {
    isComplete: false,
    totalMs: remaining,
    days,
    hours,
    minutes,
    seconds,
  };
}

const istDateFormatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true,
});

export function formatKolkataTimestamp(isoString: string): string {
  return istDateFormatter.format(new Date(isoString));
}

export function padUnit(value: number): string {
  return value.toString().padStart(2, '0');
}
