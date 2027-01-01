import type { DailyEssentialItem, PlannerCategory, PlannerTask } from '../types/sanctuary';

export interface PlannerCategoryMeta {
  key: PlannerCategory;
  label: string;
  subtitle: string;
}

export const PLANNER_CATEGORIES: readonly PlannerCategoryMeta[] = [
  { key: 'spiritual', label: 'Spiritual', subtitle: 'Anchored in Word & prayer' },
  { key: 'self-care', label: 'Self-care', subtitle: 'Body, joy & lighthearted connection' },
  { key: 'responsibilities', label: 'Responsibilities', subtitle: 'Meaningful work done calmly' },
  { key: 'future-building', label: 'Future-building', subtitle: 'Reflection, clarity & steady steps' },
] as const;

export function inferEssentialCategory(item: DailyEssentialItem): PlannerCategory {
  if (item.category) {
    return item.category;
  }
  switch (item.kind) {
    case 'spiritual':
      return 'spiritual';
    case 'health':
    case 'care':
    case 'connection':
      return 'self-care';
    default:
      return 'responsibilities';
  }
}

export function inferTaskCategory(task: PlannerTask): PlannerCategory {
  return task.category ?? 'responsibilities';
}

export function parseIsoLocal(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y ?? 2027, (m ?? 1) - 1, d ?? 1);
}

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function taskAppearsOnDate(task: PlannerTask, targetIso: string): boolean {
  const recurrence = task.recurrence ?? 'none';
  if (recurrence === 'none') {
    return task.dateIso === targetIso;
  }
  if (targetIso < task.dateIso) {
    return false;
  }
  const targetDay = parseIsoLocal(targetIso).getDay();
  const originDay = parseIsoLocal(task.dateIso).getDay();
  if (recurrence === 'daily') {
    return true;
  }
  if (recurrence === 'weekdays') {
    return targetDay >= 1 && targetDay <= 5;
  }
  if (recurrence === 'weekly') {
    return targetDay === originDay;
  }
  return task.dateIso === targetIso;
}

export function isTaskDoneOnDate(task: PlannerTask, dateIso: string): boolean {
  const recurrence = task.recurrence ?? 'none';
  if (recurrence === 'none') {
    return task.completed;
  }
  return (task.completedDates ?? []).includes(dateIso);
}

export function isTaskSkippedOnDate(task: PlannerTask, dateIso: string): boolean {
  const recurrence = task.recurrence ?? 'none';
  if (recurrence === 'none') {
    return Boolean(task.skipped);
  }
  return (task.skippedDates ?? []).includes(dateIso);
}

export function getLast7Days(anchorIso?: string): { iso: string; shortLabel: string; dayNum: string }[] {
  const days: { iso: string; shortLabel: string; dayNum: string }[] = [];
  const base = anchorIso ? parseIsoLocal(anchorIso) : new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() - i);
    days.push({
      iso: toIsoDate(d.getFullYear(), d.getMonth(), d.getDate()),
      shortLabel: new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(d),
      dayNum: String(d.getDate()),
    });
  }
  return days;
}
