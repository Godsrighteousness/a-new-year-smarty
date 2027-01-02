import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  ALL_FIVE_ANCHORS_CELEBRATION,
  MILESTONE_70_CELEBRATION,
  pickNextEncouragement,
} from '../data/encouragementLines';
import {
  createCatalogTracks,
  createInitialState,
  PINNED_DAILY_ANCHORS,
} from '../data/initialState';
import { PREPOPULATED_LETTERS } from '../data/lettersData';
import {
  mergeMissingCuratedLetters,
  upgradeUntouchedCuratedLetters,
} from '../utils/migrations';
import type {
  AchievementRecord,
  AudioTrackRecord,
  ContentReflection,
  DailyEssentialItem,
  EncouragementCycleState,
  HabitItem,
  JournalEntry,
  LetterRecord,
  MemoryPhotoRecord,
  PlannerCategory,
  PlannerTask,
  SanctuaryState,
  SermonRecord,
  TaskRecurrence,
  UserSettings,
  WeeklyGoal,
} from '../types/sanctuary';
import { createId, downloadJsonBackup, getTodayIso, readStorage, writeStorage } from '../utils/storage';

export interface ActiveEncouragementToast {
  toastId: string;
  title: string;
  message: string;
  tone: 'task' | 'milestone' | 'anchors' | 'reflection' | 'goal';
}

export interface AddTaskOptions {
  category?: PlannerCategory;
  scheduleTime?: string;
  reminderEnabled?: boolean;
  recurrence?: TaskRecurrence;
}

interface AppDataContextValue {
  state: SanctuaryState;
  storageWarning: string | null;
  dismissStorageWarning: () => void;

  // Encouragement celebration toast (60-message no-repeat cycle)
  activeEncouragement: ActiveEncouragementToast | null;
  dismissEncouragement: () => void;
  triggerEncouragement: (options?: {
    title?: string;
    tone?: ActiveEncouragementToast['tone'];
    dedupeKey?: string;
  }) => void;
  triggerCustomCelebration: (
    title: string,
    message: string,
    tone: ActiveEncouragementToast['tone'],
  ) => void;
  recordMilestone70: (dateIso: string) => void;
  recordFiveAnchorsComplete: (dateIso: string) => void;

  // Letters (add, edit, delete, reorder, favorite)
  saveLetter: (letter: Omit<LetterRecord, 'updatedAt'>) => void;
  deleteLetter: (id: string) => void;
  moveLetter: (id: string, direction: -1 | 1) => void;
  toggleFavoriteLetter: (id: string) => void;

  // Memory Gallery
  saveMemory: (memory: MemoryPhotoRecord) => void;
  deleteMemory: (id: string) => void;

  // Favorites
  toggleFavoritePrayer: (id: string) => void;
  toggleFavoriteOpenWhen: (id: string) => void;
  recordDrawnPrayer: (id: string) => void;

  // Daily Planner Anchors & Essentials
  toggleEssential: (dateIso: string, essentialId: string) => void;
  toggleSkipEssential: (dateIso: string, essentialId: string) => void;
  toggleRestDay: (dateIso: string) => void;
  addEssential: (
    label: string,
    kind?: DailyEssentialItem['kind'],
    category?: PlannerCategory,
  ) => void;
  updateEssentialLabel: (id: string, label: string) => void;
  updateEssential: (id: string, patch: Partial<DailyEssentialItem>) => void;
  removeEssential: (id: string) => void;
  moveEssential: (id: string, direction: -1 | 1) => void;

  // Water Tracker
  setWaterGlasses: (dateIso: string, count: number) => void;
  setWaterGoal: (goal: number) => void;

  // Tasks, Notes, Goals & Habits
  addTask: (
    title: string,
    dateIso: string,
    priority: PlannerTask['priority'],
    notes?: string,
    options?: AddTaskOptions,
  ) => void;
  updateTask: (id: string, patch: Partial<PlannerTask>) => void;
  duplicateTask: (id: string, targetDateIso?: string) => void;
  toggleTask: (id: string, dateIso?: string) => void;
  toggleSkipTask: (id: string, dateIso?: string) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, direction: -1 | 1) => void;
  saveDailyNote: (dateIso: string, note: string) => void;
  addWeeklyGoal: (
    title: string,
    target: number,
    unit: string,
    category?: string,
    dreamNote?: string,
  ) => void;
  updateWeeklyGoalProgress: (id: string, delta: number) => void;
  deleteWeeklyGoal: (id: string) => void;
  addHabit: (name: string, category: string) => void;
  toggleHabitDate: (habitId: string, dateIso: string) => void;
  deleteHabit: (id: string) => void;

  // Rooted / 30 Days / Declarations
  toggleDevotionalDay: (day: number) => void;
  saveDevotionalNote: (day: number, note: string) => void;
  saveDeclarationTeaching: (chapterId: string, line: string) => void;
  saveDeclarationReflection: (chapterId: string, text: string) => void;

  // Structured Personal Reflections under devotional content (Supabase-ready)
  saveContentReflection: (reflection: Omit<ContentReflection, 'updatedAt'>) => void;

  // Sermons
  saveSermon: (sermon: Omit<SermonRecord, 'updatedAt'>) => void;
  deleteSermon: (id: string) => void;

  // Worship tracks
  updateTrack: (track: AudioTrackRecord) => void;
  addTrack: (track: Omit<AudioTrackRecord, 'id'>) => void;
  deleteTrack: (id: string) => void;
  toggleFavoriteTrack: (id: string) => void;

  // Journals
  saveJournalEntry: (entry: Omit<JournalEntry, 'updatedAt'>) => void;
  toggleFavoriteJournal: (id: string) => void;
  deleteJournalEntry: (id: string) => void;

  // Quiet Room surprise
  unlockSurprise: () => void;

  // Settings & Backup
  updateSettings: (patch: Partial<UserSettings>) => void;
  exportBackup: () => void;
  importBackup: (rawJson: string) => { ok: true } | { ok: false; error: string };
  resetAllData: () => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

const LEGACY_DEFAULT_IDS = new Set([
  'ess-bible',
  'ess-sermon',
  'ess-prayer',
  'ess-jal',
  'ess-workout',
  'ess-selfcare',
  'ess-career-1',
  'ess-career-2',
]);

function inferCategoryForEssential(item: DailyEssentialItem): PlannerCategory {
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
    case 'career':
      return 'responsibilities';
    default:
      return 'responsibilities';
  }
}

function ensurePinnedAnchors(existing: DailyEssentialItem[]): DailyEssentialItem[] {
  const isUnmodifiedLegacyDefaults =
    existing.length > 0 &&
    existing.every((item) => LEGACY_DEFAULT_IDS.has(item.id) && !item.isPinnedAnchor);

  if (existing.length === 0 || isUnmodifiedLegacyDefaults) {
    return PINNED_DAILY_ANCHORS.map((item) => ({ ...item, subtasks: [] }));
  }

  const byId = new Map(existing.map((item) => [item.id, item]));
  const result: DailyEssentialItem[] = [];

  for (const anchor of PINNED_DAILY_ANCHORS) {
    const saved = byId.get(anchor.id);
    if (saved) {
      result.push({
        ...anchor,
        ...saved,
        isPinnedAnchor: true,
        category: saved.category ?? anchor.category,
        subtasks: Array.isArray(saved.subtasks) ? saved.subtasks : [],
      });
      byId.delete(anchor.id);
    } else {
      result.push({ ...anchor, subtasks: [] });
    }
  }

  // Keep any user-added custom essentials after the five pinned anchors
  for (const leftover of byId.values()) {
    result.push({
      ...leftover,
      category: inferCategoryForEssential(leftover),
      subtasks: Array.isArray(leftover.subtasks) ? leftover.subtasks : [],
    });
  }

  return result;
}

const LEGACY_EMPTY_TRACK_IDS = new Set([
  'track-worship-1',
  'track-prayer-1',
  'track-prayer-2',
  'track-prayer-3',
]);

function ensureCatalogTracks(existing: AudioTrackRecord[]): AudioTrackRecord[] {
  const catalog = createCatalogTracks();
  if (existing.length === 0) {
    return catalog;
  }
  const catalogById = new Map(catalog.map((t) => [t.id, t]));
  // Drop untouched legacy placeholder slots while keeping any track with user-attached audio
  const cleaned = existing
    .filter((t) => !(LEGACY_EMPTY_TRACK_IDS.has(t.id) && !t.sourceUrl && !t.sourceName))
    .map((t) => {
      const cat = catalogById.get(t.id);
      if (!cat) {
        return t;
      }
      const isUntouchedLegacyPlaceholder =
        t.sourceName === null &&
        typeof t.durationHint === 'string' &&
        t.durationHint.includes('Awaiting upload');
      const isUntouchedCountLabel =
        t.sourceUrl === null &&
        t.sourceName === null &&
        typeof t.artistOrLabel === 'string' &&
        t.artistOrLabel.includes('of 5');

      return {
        ...t,
        mood: t.mood ?? cat.mood,
        ...(isUntouchedLegacyPlaceholder
          ? {
              artistOrLabel: cat.artistOrLabel,
              durationHint: cat.durationHint,
              sourceUrl: null,
              notes: cat.notes,
              isStaticAssetExpected: false,
            }
          : isUntouchedCountLabel
            ? { artistOrLabel: cat.artistOrLabel }
            : {}),
      };
    });
  const existingIds = new Set(cleaned.map((t) => t.id));
  const merged = [...cleaned];
  for (const entry of catalog) {
    if (!existingIds.has(entry.id)) {
      merged.push(entry);
    }
  }
  return merged;
}

function normalizeImportedState(input: unknown): SanctuaryState | null {
  if (typeof input !== 'object' || input === null) {
    return null;
  }
  const candidate = input as Record<string, unknown>;
  if (candidate.version !== 1 && candidate.version !== 2) {
    return null;
  }
  const base = createInitialState();

  const rawLetters = Array.isArray(candidate.letters)
    ? (candidate.letters as LetterRecord[])
    : base.letters;

  const baseLetters =
    rawLetters.length === 1 && rawLetters[0]?.id === 'letter-template-new-year'
      ? PREPOPULATED_LETTERS.map((l) => ({ ...l }))
      : rawLetters;

  const letters = upgradeUntouchedCuratedLetters(mergeMissingCuratedLetters(baseLetters));

  const rawGoals = Array.isArray(candidate.weeklyGoals)
    ? (candidate.weeklyGoals as Partial<WeeklyGoal>[])
    : base.weeklyGoals;

  const weeklyGoals: WeeklyGoal[] = rawGoals.map((g, i) => ({
    id: g.id ?? `goal-${i}`,
    title: g.title ?? 'Goal',
    target: typeof g.target === 'number' && g.target > 0 ? g.target : 1,
    current: typeof g.current === 'number' ? g.current : 0,
    unit: g.unit ?? 'times',
    category: g.category ?? 'Growth',
    dreamNote: g.dreamNote ?? '',
  }));

  const rawWater = candidate.waterTracker as Partial<SanctuaryState['waterTracker']> | undefined;
  const rawEssentials = Array.isArray(candidate.dailyEssentialsConfig)
    ? (candidate.dailyEssentialsConfig as DailyEssentialItem[])
    : [];
  const rawEnc = candidate.encouragementState as Partial<EncouragementCycleState> | undefined;
  const rawTracks = Array.isArray(candidate.tracks)
    ? (candidate.tracks as AudioTrackRecord[])
    : [];

  return {
    version: 2,
    letters,
    memories: Array.isArray(candidate.memories)
      ? (candidate.memories as MemoryPhotoRecord[])
      : [],
    favoritePrayerIds: Array.isArray(candidate.favoritePrayerIds)
      ? (candidate.favoritePrayerIds as string[])
      : [],
    favoriteOpenWhenIds: Array.isArray(candidate.favoriteOpenWhenIds)
      ? (candidate.favoriteOpenWhenIds as string[])
      : [],
    favoriteLetterIds: Array.isArray(candidate.favoriteLetterIds)
      ? (candidate.favoriteLetterIds as string[])
      : [],
    lastDrawnPrayerId:
      typeof candidate.lastDrawnPrayerId === 'string' ? candidate.lastDrawnPrayerId : null,
    dailyEssentialsConfig: ensurePinnedAnchors(rawEssentials),
    completedEssentialIdsByDate:
      candidate.completedEssentialIdsByDate &&
      typeof candidate.completedEssentialIdsByDate === 'object'
        ? (candidate.completedEssentialIdsByDate as Record<string, string[]>)
        : {},
    skippedEssentialIdsByDate:
      candidate.skippedEssentialIdsByDate &&
      typeof candidate.skippedEssentialIdsByDate === 'object'
        ? (candidate.skippedEssentialIdsByDate as Record<string, string[]>)
        : {},
    restDays: Array.isArray(candidate.restDays) ? (candidate.restDays as string[]) : [],
    waterTracker: {
      goalGlasses:
        typeof rawWater?.goalGlasses === 'number' && rawWater.goalGlasses > 0
          ? rawWater.goalGlasses
          : 6,
      glassesByDate:
        rawWater?.glassesByDate && typeof rawWater.glassesByDate === 'object'
          ? rawWater.glassesByDate
          : {},
    },
    tasks: Array.isArray(candidate.tasks) ? (candidate.tasks as PlannerTask[]) : [],
    dailyNotes:
      candidate.dailyNotes && typeof candidate.dailyNotes === 'object'
        ? (candidate.dailyNotes as Record<string, string>)
        : {},
    weeklyGoals,
    habits: Array.isArray(candidate.habits)
      ? (candidate.habits as HabitItem[])
      : base.habits,
    completedDevotionalDays: Array.isArray(candidate.completedDevotionalDays)
      ? (candidate.completedDevotionalDays as number[])
      : [],
    devotionalNotes:
      candidate.devotionalNotes && typeof candidate.devotionalNotes === 'object'
        ? (candidate.devotionalNotes as Record<number, string>)
        : {},
    declarationTeachings:
      candidate.declarationTeachings && typeof candidate.declarationTeachings === 'object'
        ? (candidate.declarationTeachings as Record<string, string>)
        : {},
    declarationReflections:
      candidate.declarationReflections && typeof candidate.declarationReflections === 'object'
        ? (candidate.declarationReflections as Record<string, string>)
        : {},
    sermons: Array.isArray(candidate.sermons)
      ? (candidate.sermons as SermonRecord[]).filter(
          (s) => !(s.id === 'sermon-slot-1' && !s.url?.trim()),
        )
      : base.sermons,
    tracks: ensureCatalogTracks(rawTracks),
    favoriteTrackIds: Array.isArray(candidate.favoriteTrackIds)
      ? (candidate.favoriteTrackIds as string[])
      : [],
    journals: Array.isArray(candidate.journals)
      ? (candidate.journals as JournalEntry[])
      : [],
    contentReflections:
      candidate.contentReflections && typeof candidate.contentReflections === 'object'
        ? (candidate.contentReflections as Record<string, ContentReflection>)
        : {},
    encouragementState: {
      usedIds: Array.isArray(rawEnc?.usedIds) ? rawEnc.usedIds : [],
      milestone70Dates: Array.isArray(rawEnc?.milestone70Dates) ? rawEnc.milestone70Dates : [],
      fiveAnchorsDates: Array.isArray(rawEnc?.fiveAnchorsDates) ? rawEnc.fiveAnchorsDates : [],
    },
    achievements: Array.isArray(candidate.achievements)
      ? (candidate.achievements as AchievementRecord[])
      : [],
    settings: {
      ...base.settings,
      ...((candidate.settings as Partial<UserSettings> | undefined) ?? {}),
      preferredTranslation:
        !((candidate.settings as Partial<UserSettings> | undefined)?.preferredTranslation) ||
        (candidate.settings as Partial<UserSettings> | undefined)?.preferredTranslation === 'Not yet selected'
          ? 'NKJV'
          : ((candidate.settings as Partial<UserSettings>).preferredTranslation as string),
    },
    surpriseUnlocked: Boolean(candidate.surpriseUnlocked),
  };
}

function reorderList<T extends { id: string }>(list: T[], id: string, direction: -1 | 1): T[] {
  const index = list.findIndex((item) => item.id === id);
  const nextIndex = index + direction;
  if (index === -1 || nextIndex < 0 || nextIndex >= list.length) {
    return list;
  }
  const copy = [...list];
  const [moved] = copy.splice(index, 1);
  if (moved) {
    copy.splice(nextIndex, 0, moved);
  }
  return copy;
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SanctuaryState>(() => {
    const initial = createInitialState();
    const stored = readStorage<unknown>(null);
    return stored ? normalizeImportedState(stored) ?? initial : initial;
  });
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [activeEncouragement, setActiveEncouragement] =
    useState<ActiveEncouragementToast | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<{ key: string; at: number } | null>(null);

  useEffect(() => {
    const result = writeStorage(state);
    if (!result.ok) {
      queueMicrotask(() => setStorageWarning(result.error));
    }
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((toast: ActiveEncouragementToast, durationMs = 6200) => {
    setActiveEncouragement(toast);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setActiveEncouragement(null);
      toastTimerRef.current = null;
    }, durationMs);
  }, []);

  const dismissEncouragement = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setActiveEncouragement(null);
  }, []);

  const triggerEncouragement = useCallback(
    (options?: {
      title?: string;
      tone?: ActiveEncouragementToast['tone'];
      dedupeKey?: string;
    }) => {
      const now = Date.now();
      const key = options?.dedupeKey ?? 'general';
      if (lastTriggerRef.current && lastTriggerRef.current.key === key && now - lastTriggerRef.current.at < 700) {
        return;
      }
      lastTriggerRef.current = { key, at: now };

      setState((prev) => {
        const currentUsed = prev.encouragementState?.usedIds ?? [];
        const { line, nextUsedIds } = pickNextEncouragement(currentUsed);
        queueMicrotask(() => {
          showToast({
            toastId: `${line.id}-${now}`,
            title: options?.title ?? 'A quiet note for you',
            message: line.text,
            tone: options?.tone ?? 'task',
          });
        });
        return {
          ...prev,
          encouragementState: {
            usedIds: nextUsedIds,
            milestone70Dates: prev.encouragementState?.milestone70Dates ?? [],
            fiveAnchorsDates: prev.encouragementState?.fiveAnchorsDates ?? [],
          },
        };
      });
    },
    [showToast],
  );

  const triggerCustomCelebration = useCallback(
    (title: string, message: string, tone: ActiveEncouragementToast['tone']) => {
      showToast(
        {
          toastId: `cel-${Date.now()}`,
          title,
          message,
          tone,
        },
        7200,
      );
    },
    [showToast],
  );

  const recordMilestone70 = useCallback(
    (dateIso: string) => {
      setState((prev) => {
        const enc = prev.encouragementState ?? {
          usedIds: [],
          milestone70Dates: [],
          fiveAnchorsDates: [],
        };
        if (enc.milestone70Dates.includes(dateIso)) {
          return prev;
        }
        const achievement: AchievementRecord = {
          id: createId('ach'),
          dateIso,
          kind: 'milestone-70',
          title: '70% Daily Rhythm Reached',
          detail: 'Showed up steadily for the things that matter today.',
        };
        queueMicrotask(() => {
          triggerCustomCelebration(
            '70% Milestone Reached',
            MILESTONE_70_CELEBRATION,
            'milestone',
          );
        });
        return {
          ...prev,
          encouragementState: {
            ...enc,
            milestone70Dates: [...enc.milestone70Dates, dateIso],
          },
          achievements: [achievement, ...(prev.achievements ?? [])],
        };
      });
    },
    [triggerCustomCelebration],
  );

  const recordFiveAnchorsComplete = useCallback(
    (dateIso: string) => {
      setState((prev) => {
        const enc = prev.encouragementState ?? {
          usedIds: [],
          milestone70Dates: [],
          fiveAnchorsDates: [],
        };
        if (enc.fiveAnchorsDates.includes(dateIso)) {
          return prev;
        }
        const achievement: AchievementRecord = {
          id: createId('ach'),
          dateIso,
          kind: 'five-anchors',
          title: 'All Five Daily Anchors Complete',
          detail: 'Bible & Prayer, Movement, Reflection, Important Tasks, and Talk with Jal.',
        };
        queueMicrotask(() => {
          triggerCustomCelebration(
            'Five Daily Anchors Complete',
            ALL_FIVE_ANCHORS_CELEBRATION,
            'anchors',
          );
        });
        return {
          ...prev,
          encouragementState: {
            ...enc,
            fiveAnchorsDates: [...enc.fiveAnchorsDates, dateIso],
          },
          achievements: [achievement, ...(prev.achievements ?? [])],
        };
      });
    },
    [triggerCustomCelebration],
  );

  const dismissStorageWarning = useCallback(() => setStorageWarning(null), []);

  const saveLetter = useCallback((letter: Omit<LetterRecord, 'updatedAt'>) => {
    const updated: LetterRecord = { ...letter, updatedAt: getTodayIso() };
    setState((prev) => {
      const exists = prev.letters.some((item) => item.id === updated.id);
      return {
        ...prev,
        letters: exists
          ? prev.letters.map((item) => (item.id === updated.id ? updated : item))
          : [updated, ...prev.letters],
      };
    });
  }, []);

  const deleteLetter = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      letters: prev.letters.filter((item) => item.id !== id),
      favoriteLetterIds: prev.favoriteLetterIds.filter((fav) => fav !== id),
    }));
  }, []);

  const moveLetter = useCallback((id: string, direction: -1 | 1) => {
    setState((prev) => ({ ...prev, letters: reorderList(prev.letters, id, direction) }));
  }, []);

  const toggleFavoriteLetter = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      favoriteLetterIds: prev.favoriteLetterIds.includes(id)
        ? prev.favoriteLetterIds.filter((fav) => fav !== id)
        : [...prev.favoriteLetterIds, id],
    }));
  }, []);

  const saveMemory = useCallback((memory: MemoryPhotoRecord) => {
    setState((prev) => {
      const exists = prev.memories.some((item) => item.id === memory.id);
      return {
        ...prev,
        memories: exists
          ? prev.memories.map((item) => (item.id === memory.id ? memory : item))
          : [memory, ...prev.memories],
      };
    });
  }, []);

  const deleteMemory = useCallback((id: string) => {
    setState((prev) => ({ ...prev, memories: prev.memories.filter((item) => item.id !== id) }));
  }, []);

  const toggleFavoritePrayer = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      favoritePrayerIds: prev.favoritePrayerIds.includes(id)
        ? prev.favoritePrayerIds.filter((entry) => entry !== id)
        : [...prev.favoritePrayerIds, id],
    }));
  }, []);

  const toggleFavoriteOpenWhen = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      favoriteOpenWhenIds: prev.favoriteOpenWhenIds.includes(id)
        ? prev.favoriteOpenWhenIds.filter((entry) => entry !== id)
        : [...prev.favoriteOpenWhenIds, id],
    }));
  }, []);

  const recordDrawnPrayer = useCallback((id: string) => {
    setState((prev) => ({ ...prev, lastDrawnPrayerId: id }));
  }, []);

  const toggleEssential = useCallback((dateIso: string, essentialId: string) => {
    setState((prev) => {
      const list = prev.completedEssentialIdsByDate[dateIso] ?? [];
      const skipped = prev.skippedEssentialIdsByDate?.[dateIso] ?? [];
      const isDone = list.includes(essentialId);
      const next = isDone
        ? list.filter((item) => item !== essentialId)
        : [...list, essentialId];
      const nextSkipped = isDone ? skipped : skipped.filter((item) => item !== essentialId);
      return {
        ...prev,
        completedEssentialIdsByDate: { ...prev.completedEssentialIdsByDate, [dateIso]: next },
        skippedEssentialIdsByDate: {
          ...(prev.skippedEssentialIdsByDate ?? {}),
          [dateIso]: nextSkipped,
        },
      };
    });
  }, []);

  const toggleSkipEssential = useCallback((dateIso: string, essentialId: string) => {
    setState((prev) => {
      const completed = prev.completedEssentialIdsByDate[dateIso] ?? [];
      const skipped = prev.skippedEssentialIdsByDate?.[dateIso] ?? [];
      const isSkipped = skipped.includes(essentialId);
      const nextSkipped = isSkipped
        ? skipped.filter((item) => item !== essentialId)
        : [...skipped, essentialId];
      const nextCompleted = isSkipped ? completed : completed.filter((item) => item !== essentialId);
      return {
        ...prev,
        completedEssentialIdsByDate: {
          ...prev.completedEssentialIdsByDate,
          [dateIso]: nextCompleted,
        },
        skippedEssentialIdsByDate: {
          ...(prev.skippedEssentialIdsByDate ?? {}),
          [dateIso]: nextSkipped,
        },
      };
    });
  }, []);

  const toggleRestDay = useCallback((dateIso: string) => {
    setState((prev) => {
      const current = prev.restDays ?? [];
      const next = current.includes(dateIso)
        ? current.filter((d) => d !== dateIso)
        : [...current, dateIso];
      return { ...prev, restDays: next };
    });
  }, []);

  const addEssential = useCallback(
    (
      label: string,
      kind: DailyEssentialItem['kind'] = 'custom',
      category: PlannerCategory = 'responsibilities',
    ) => {
      const clean = label.trim();
      if (!clean) {
        return;
      }
      setState((prev) => ({
        ...prev,
        dailyEssentialsConfig: [
          ...prev.dailyEssentialsConfig,
          { id: createId('ess'), label: clean, kind, category, isPinnedAnchor: false, subtasks: [] },
        ],
      }));
    },
    [],
  );

  const updateEssentialLabel = useCallback((id: string, label: string) => {
    setState((prev) => ({
      ...prev,
      dailyEssentialsConfig: prev.dailyEssentialsConfig.map((item) =>
        item.id === id ? { ...item, label } : item,
      ),
    }));
  }, []);

  const updateEssential = useCallback((id: string, patch: Partial<DailyEssentialItem>) => {
    setState((prev) => ({
      ...prev,
      dailyEssentialsConfig: prev.dailyEssentialsConfig.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              isPinnedAnchor: item.isPinnedAnchor ? true : patch.isPinnedAnchor,
            }
          : item,
      ),
    }));
  }, []);

  const removeEssential = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      dailyEssentialsConfig: prev.dailyEssentialsConfig.filter(
        (item) => item.id !== id || item.isPinnedAnchor,
      ),
    }));
  }, []);

  const moveEssential = useCallback((id: string, direction: -1 | 1) => {
    setState((prev) => ({
      ...prev,
      dailyEssentialsConfig: reorderList(prev.dailyEssentialsConfig, id, direction),
    }));
  }, []);

  const setWaterGlasses = useCallback((dateIso: string, count: number) => {
    setState((prev) => ({
      ...prev,
      waterTracker: {
        ...prev.waterTracker,
        glassesByDate: {
          ...prev.waterTracker.glassesByDate,
          [dateIso]: Math.max(0, Math.min(20, Math.round(count))),
        },
      },
    }));
  }, []);

  const setWaterGoal = useCallback((goal: number) => {
    setState((prev) => ({
      ...prev,
      waterTracker: {
        ...prev.waterTracker,
        goalGlasses: Math.max(1, Math.min(16, Math.round(goal))),
      },
    }));
  }, []);

  const addTask = useCallback(
    (
      title: string,
      dateIso: string,
      priority: PlannerTask['priority'],
      notes = '',
      options?: AddTaskOptions,
    ) => {
      const clean = title.trim();
      if (!clean) {
        return;
      }
      setState((prev) => ({
        ...prev,
        tasks: [
          {
            id: createId('task'),
            title: clean,
            dateIso,
            priority,
            completed: false,
            notes: notes.trim(),
            createdAt: getTodayIso(),
            category: options?.category ?? 'responsibilities',
            scheduleTime: options?.scheduleTime ?? '',
            reminderEnabled: options?.reminderEnabled ?? false,
            recurrence: options?.recurrence ?? 'none',
            skipped: false,
            subtasks: [],
            completedDates: [],
            skippedDates: [],
          },
          ...prev.tasks,
        ],
      }));
    },
    [],
  );

  const updateTask = useCallback((id: string, patch: Partial<PlannerTask>) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => (task.id === id ? { ...task, ...patch } : task)),
    }));
  }, []);

  const duplicateTask = useCallback((id: string, targetDateIso?: string) => {
    setState((prev) => {
      const source = prev.tasks.find((t) => t.id === id);
      if (!source) {
        return prev;
      }
      const copy: PlannerTask = {
        ...source,
        id: createId('task'),
        title: `${source.title} (Copy)`,
        dateIso: targetDateIso ?? source.dateIso,
        completed: false,
        skipped: false,
        completedDates: [],
        skippedDates: [],
        subtasks: (source.subtasks ?? []).map((s) => ({
          ...s,
          id: createId('sub'),
          completed: false,
        })),
        createdAt: getTodayIso(),
      };
      return { ...prev, tasks: [copy, ...prev.tasks] };
    });
  }, []);

  const toggleTask = useCallback((id: string, dateIso?: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        const recurring = task.recurrence && task.recurrence !== 'none';
        if (recurring && dateIso) {
          const doneList = task.completedDates ?? [];
          const skipList = task.skippedDates ?? [];
          const isDone = doneList.includes(dateIso);
          return {
            ...task,
            completedDates: isDone
              ? doneList.filter((d) => d !== dateIso)
              : [...doneList, dateIso],
            skippedDates: isDone ? skipList : skipList.filter((d) => d !== dateIso),
          };
        }
        const nextDone = !task.completed;
        return { ...task, completed: nextDone, skipped: nextDone ? false : task.skipped };
      }),
    }));
  }, []);

  const toggleSkipTask = useCallback((id: string, dateIso?: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        const recurring = task.recurrence && task.recurrence !== 'none';
        if (recurring && dateIso) {
          const doneList = task.completedDates ?? [];
          const skipList = task.skippedDates ?? [];
          const isSkipped = skipList.includes(dateIso);
          return {
            ...task,
            skippedDates: isSkipped
              ? skipList.filter((d) => d !== dateIso)
              : [...skipList, dateIso],
            completedDates: isSkipped ? doneList : doneList.filter((d) => d !== dateIso),
          };
        }
        const nextSkip = !task.skipped;
        return { ...task, skipped: nextSkip, completed: nextSkip ? false : task.completed };
      }),
    }));
  }, []);

  const deleteTask = useCallback((id: string) => {
    setState((prev) => ({ ...prev, tasks: prev.tasks.filter((task) => task.id !== id) }));
  }, []);

  const moveTask = useCallback((id: string, direction: -1 | 1) => {
    setState((prev) => ({ ...prev, tasks: reorderList(prev.tasks, id, direction) }));
  }, []);

  const saveDailyNote = useCallback((dateIso: string, note: string) => {
    setState((prev) => ({ ...prev, dailyNotes: { ...prev.dailyNotes, [dateIso]: note } }));
  }, []);

  const addWeeklyGoal = useCallback(
    (title: string, target: number, unit: string, category = 'Growth', dreamNote = '') => {
      const clean = title.trim();
      if (!clean || target <= 0) {
        return;
      }
      setState((prev) => ({
        ...prev,
        weeklyGoals: [
          ...prev.weeklyGoals,
          {
            id: createId('goal'),
            title: clean,
            target: Math.max(1, Math.round(target)),
            current: 0,
            unit: unit.trim() || 'times',
            category: category.trim() || 'Growth',
            dreamNote: dreamNote.trim(),
          },
        ],
      }));
    },
    [],
  );

  const updateWeeklyGoalProgress = useCallback(
    (id: string, delta: number) => {
      setState((prev) => {
        let justCompletedTitle: string | null = null;
        const nextGoals = prev.weeklyGoals.map((goal) => {
          if (goal.id !== id) {
            return goal;
          }
          const nextCurrent = Math.max(0, Math.min(goal.target, goal.current + delta));
          if (goal.current < goal.target && nextCurrent === goal.target) {
            justCompletedTitle = goal.title;
          }
          return { ...goal, current: nextCurrent };
        });

        if (justCompletedTitle) {
          const titleCopy = justCompletedTitle;
          const ach: AchievementRecord = {
            id: createId('ach'),
            dateIso: getTodayIso(),
            kind: 'goal-complete',
            title: `Goal Completed: ${titleCopy}`,
            detail: 'Steady, patient steps brought this dream milestone across the line.',
          };
          queueMicrotask(() => {
            triggerEncouragement({
              title: `Milestone Complete · ${titleCopy}`,
              tone: 'goal',
              dedupeKey: `goal-${id}`,
            });
          });
          return {
            ...prev,
            weeklyGoals: nextGoals,
            achievements: [ach, ...(prev.achievements ?? [])],
          };
        }

        return { ...prev, weeklyGoals: nextGoals };
      });
    },
    [triggerEncouragement],
  );

  const deleteWeeklyGoal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      weeklyGoals: prev.weeklyGoals.filter((goal) => goal.id !== id),
    }));
  }, []);

  const addHabit = useCallback((name: string, category: string) => {
    const clean = name.trim();
    if (!clean) {
      return;
    }
    setState((prev) => ({
      ...prev,
      habits: [
        ...prev.habits,
        { id: createId('habit'), name: clean, category: category.trim() || 'Care', completedDates: [] },
      ],
    }));
  }, []);

  const toggleHabitDate = useCallback((habitId: string, dateIso: string) => {
    setState((prev) => ({
      ...prev,
      habits: prev.habits.map((habit) => {
        if (habit.id !== habitId) {
          return habit;
        }
        const exists = habit.completedDates.includes(dateIso);
        return {
          ...habit,
          completedDates: exists
            ? habit.completedDates.filter((d) => d !== dateIso)
            : [...habit.completedDates, dateIso],
        };
      }),
    }));
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setState((prev) => ({ ...prev, habits: prev.habits.filter((habit) => habit.id !== id) }));
  }, []);

  const toggleDevotionalDay = useCallback((day: number) => {
    setState((prev) => {
      const has = prev.completedDevotionalDays.includes(day);
      return {
        ...prev,
        completedDevotionalDays: has
          ? prev.completedDevotionalDays.filter((item) => item !== day)
          : [...prev.completedDevotionalDays, day].sort((a, b) => a - b),
      };
    });
  }, []);

  const saveDevotionalNote = useCallback((day: number, note: string) => {
    setState((prev) => ({ ...prev, devotionalNotes: { ...prev.devotionalNotes, [day]: note } }));
  }, []);

  const saveDeclarationTeaching = useCallback((chapterId: string, line: string) => {
    setState((prev) => ({
      ...prev,
      declarationTeachings: { ...prev.declarationTeachings, [chapterId]: line },
    }));
  }, []);

  const saveDeclarationReflection = useCallback((chapterId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      declarationReflections: { ...prev.declarationReflections, [chapterId]: text },
    }));
  }, []);

  const saveContentReflection = useCallback(
    (reflection: Omit<ContentReflection, 'updatedAt'>) => {
      const updated: ContentReflection = { ...reflection, updatedAt: getTodayIso() };
      const hasMeaningfulText =
        [
          updated.whatILearn,
          updated.scriptureSpoke,
          updated.whatStoodOut,
          updated.whatWillIApply,
          updated.additionalNotes,
        ]
          .join(' ')
          .trim().length >= 12;

      setState((prev) => ({
        ...prev,
        contentReflections: {
          ...(prev.contentReflections ?? {}),
          [updated.parentId]: updated,
        },
      }));

      if (hasMeaningfulText) {
        triggerEncouragement({
          title: 'Reflection Saved',
          tone: 'reflection',
          dedupeKey: `refl-${updated.parentId}`,
        });
      }
    },
    [triggerEncouragement],
  );

  const saveSermon = useCallback((sermon: Omit<SermonRecord, 'updatedAt'>) => {
    const updated: SermonRecord = { ...sermon, updatedAt: getTodayIso() };
    setState((prev) => {
      const exists = prev.sermons.some((item) => item.id === updated.id);
      return {
        ...prev,
        sermons: exists
          ? prev.sermons.map((item) => (item.id === updated.id ? updated : item))
          : [updated, ...prev.sermons],
      };
    });
  }, []);

  const deleteSermon = useCallback((id: string) => {
    setState((prev) => ({ ...prev, sermons: prev.sermons.filter((item) => item.id !== id) }));
  }, []);

  const updateTrack = useCallback((track: AudioTrackRecord) => {
    setState((prev) => ({
      ...prev,
      tracks: prev.tracks.map((item) => (item.id === track.id ? track : item)),
    }));
  }, []);

  const addTrack = useCallback((track: Omit<AudioTrackRecord, 'id'>) => {
    setState((prev) => ({ ...prev, tracks: [...prev.tracks, { ...track, id: createId('track') }] }));
  }, []);

  const deleteTrack = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tracks: prev.tracks.filter((item) => item.id !== id),
      favoriteTrackIds: prev.favoriteTrackIds.filter((fav) => fav !== id),
    }));
  }, []);

  const toggleFavoriteTrack = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      favoriteTrackIds: prev.favoriteTrackIds.includes(id)
        ? prev.favoriteTrackIds.filter((fav) => fav !== id)
        : [...prev.favoriteTrackIds, id],
    }));
  }, []);

  const saveJournalEntry = useCallback(
    (entry: Omit<JournalEntry, 'updatedAt'>) => {
      const updated: JournalEntry = { ...entry, updatedAt: getTodayIso() };
      setState((prev) => {
        const exists = prev.journals.some((item) => item.id === updated.id);
        return {
          ...prev,
          journals: exists
            ? prev.journals.map((item) => (item.id === updated.id ? updated : item))
            : [updated, ...prev.journals],
        };
      });
      if (updated.content.trim().length >= 16) {
        triggerEncouragement({
          title: 'Journal Reflection Saved',
          tone: 'reflection',
          dedupeKey: `jr-${updated.id}`,
        });
      }
    },
    [triggerEncouragement],
  );

  const toggleFavoriteJournal = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      journals: prev.journals.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item,
      ),
    }));
  }, []);

  const deleteJournalEntry = useCallback((id: string) => {
    setState((prev) => ({ ...prev, journals: prev.journals.filter((item) => item.id !== id) }));
  }, []);

  const unlockSurprise = useCallback(() => {
    setState((prev) => ({ ...prev, surpriseUnlocked: true }));
  }, []);

  const updateSettings = useCallback((patch: Partial<UserSettings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const exportBackup = useCallback(() => {
    downloadJsonBackup(state, `smarty-backup-${getTodayIso()}.json`);
  }, [state]);

  const importBackup = useCallback((rawJson: string): { ok: true } | { ok: false; error: string } => {
    try {
      const parsed: unknown = JSON.parse(rawJson);
      const normalized = normalizeImportedState(parsed);
      if (!normalized) {
        return {
          ok: false,
          error: 'That file does not match the A New Year, Smarty backup format (v1 or v2).',
        };
      }
      setState(normalized);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not read that JSON file. Please choose a valid backup export.' };
    }
  }, []);

  const resetAllData = useCallback(() => {
    setState(createInitialState());
  }, []);

  const value = useMemo<AppDataContextValue>(
    () => ({
      state,
      storageWarning,
      dismissStorageWarning,
      activeEncouragement,
      dismissEncouragement,
      triggerEncouragement,
      triggerCustomCelebration,
      recordMilestone70,
      recordFiveAnchorsComplete,
      saveLetter,
      deleteLetter,
      moveLetter,
      toggleFavoriteLetter,
      saveMemory,
      deleteMemory,
      toggleFavoritePrayer,
      toggleFavoriteOpenWhen,
      recordDrawnPrayer,
      toggleEssential,
      toggleSkipEssential,
      toggleRestDay,
      addEssential,
      updateEssentialLabel,
      updateEssential,
      removeEssential,
      moveEssential,
      setWaterGlasses,
      setWaterGoal,
      addTask,
      updateTask,
      duplicateTask,
      toggleTask,
      toggleSkipTask,
      deleteTask,
      moveTask,
      saveDailyNote,
      addWeeklyGoal,
      updateWeeklyGoalProgress,
      deleteWeeklyGoal,
      addHabit,
      toggleHabitDate,
      deleteHabit,
      toggleDevotionalDay,
      saveDevotionalNote,
      saveDeclarationTeaching,
      saveDeclarationReflection,
      saveContentReflection,
      saveSermon,
      deleteSermon,
      updateTrack,
      addTrack,
      deleteTrack,
      toggleFavoriteTrack,
      saveJournalEntry,
      toggleFavoriteJournal,
      deleteJournalEntry,
      unlockSurprise,
      updateSettings,
      exportBackup,
      importBackup,
      resetAllData,
    }),
    [
      state,
      storageWarning,
      dismissStorageWarning,
      activeEncouragement,
      dismissEncouragement,
      triggerEncouragement,
      triggerCustomCelebration,
      recordMilestone70,
      recordFiveAnchorsComplete,
      saveLetter,
      deleteLetter,
      moveLetter,
      toggleFavoriteLetter,
      saveMemory,
      deleteMemory,
      toggleFavoritePrayer,
      toggleFavoriteOpenWhen,
      recordDrawnPrayer,
      toggleEssential,
      toggleSkipEssential,
      toggleRestDay,
      addEssential,
      updateEssentialLabel,
      updateEssential,
      removeEssential,
      moveEssential,
      setWaterGlasses,
      setWaterGoal,
      addTask,
      updateTask,
      duplicateTask,
      toggleTask,
      toggleSkipTask,
      deleteTask,
      moveTask,
      saveDailyNote,
      addWeeklyGoal,
      updateWeeklyGoalProgress,
      deleteWeeklyGoal,
      addHabit,
      toggleHabitDate,
      deleteHabit,
      toggleDevotionalDay,
      saveDevotionalNote,
      saveDeclarationTeaching,
      saveDeclarationReflection,
      saveContentReflection,
      saveSermon,
      deleteSermon,
      updateTrack,
      addTrack,
      deleteTrack,
      toggleFavoriteTrack,
      saveJournalEntry,
      toggleFavoriteJournal,
      deleteJournalEntry,
      unlockSurprise,
      updateSettings,
      exportBackup,
      importBackup,
      resetAllData,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used inside AppDataProvider');
  }
  return ctx;
}
