import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createInitialState } from '../data/initialState';
import { PREPOPULATED_LETTERS } from '../data/lettersData';
import type {
  AudioTrackRecord,
  DailyEssentialItem,
  HabitItem,
  JournalEntry,
  LetterRecord,
  MemoryPhotoRecord,
  PlannerTask,
  SanctuaryState,
  SermonRecord,
  UserSettings,
  WeeklyGoal,
} from '../types/sanctuary';
import { createId, downloadJsonBackup, getTodayIso, readStorage, writeStorage } from '../utils/storage';

interface AppDataContextValue {
  state: SanctuaryState;
  storageWarning: string | null;
  dismissStorageWarning: () => void;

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

  // Daily Planner Essentials (editable, addable, removable, reorderable)
  toggleEssential: (dateIso: string, essentialId: string) => void;
  addEssential: (label: string, kind?: DailyEssentialItem['kind']) => void;
  updateEssentialLabel: (id: string, label: string) => void;
  removeEssential: (id: string) => void;
  moveEssential: (id: string, direction: -1 | 1) => void;

  // Water Tracker
  setWaterGlasses: (dateIso: string, count: number) => void;
  setWaterGoal: (goal: number) => void;

  // Tasks, Notes, Goals & Habits
  addTask: (title: string, dateIso: string, priority: PlannerTask['priority'], notes?: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, direction: -1 | 1) => void;
  saveDailyNote: (dateIso: string, note: string) => void;
  addWeeklyGoal: (title: string, target: number, unit: string, category?: string, dreamNote?: string) => void;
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

  // Merge new monthly letters if upgrading from an older v1 snapshot with only the legacy template.
  const letters =
    rawLetters.length === 1 && rawLetters[0]?.id === 'letter-template-new-year'
      ? PREPOPULATED_LETTERS.map((l) => ({ ...l }))
      : rawLetters;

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
    dailyEssentialsConfig: Array.isArray(candidate.dailyEssentialsConfig)
      ? (candidate.dailyEssentialsConfig as DailyEssentialItem[])
      : base.dailyEssentialsConfig,
    completedEssentialIdsByDate:
      candidate.completedEssentialIdsByDate &&
      typeof candidate.completedEssentialIdsByDate === 'object'
        ? (candidate.completedEssentialIdsByDate as Record<string, string[]>)
        : {},
    waterTracker: {
      goalGlasses:
        typeof rawWater?.goalGlasses === 'number' && rawWater.goalGlasses > 0
          ? rawWater.goalGlasses
          : 4,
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
      ? (candidate.sermons as SermonRecord[])
      : base.sermons,
    tracks: Array.isArray(candidate.tracks)
      ? (candidate.tracks as AudioTrackRecord[])
      : base.tracks,
    favoriteTrackIds: Array.isArray(candidate.favoriteTrackIds)
      ? (candidate.favoriteTrackIds as string[])
      : [],
    journals: Array.isArray(candidate.journals)
      ? (candidate.journals as JournalEntry[])
      : [],
    settings: {
      ...base.settings,
      ...((candidate.settings as Partial<UserSettings> | undefined) ?? {}),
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

  useEffect(() => {
    const result = writeStorage(state);
    if (!result.ok) {
      queueMicrotask(() => setStorageWarning(result.error));
    }
  }, [state]);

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
      const next = list.includes(essentialId)
        ? list.filter((item) => item !== essentialId)
        : [...list, essentialId];
      return {
        ...prev,
        completedEssentialIdsByDate: { ...prev.completedEssentialIdsByDate, [dateIso]: next },
      };
    });
  }, []);

  const addEssential = useCallback(
    (label: string, kind: DailyEssentialItem['kind'] = 'custom') => {
      const clean = label.trim();
      if (!clean) {
        return;
      }
      setState((prev) => ({
        ...prev,
        dailyEssentialsConfig: [
          ...prev.dailyEssentialsConfig,
          { id: createId('ess'), label: clean, kind },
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

  const removeEssential = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      dailyEssentialsConfig: prev.dailyEssentialsConfig.filter((item) => item.id !== id),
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
    (title: string, dateIso: string, priority: PlannerTask['priority'], notes = '') => {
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
          },
          ...prev.tasks,
        ],
      }));
    },
    [],
  );

  const toggleTask = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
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

  const updateWeeklyGoalProgress = useCallback((id: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      weeklyGoals: prev.weeklyGoals.map((goal) =>
        goal.id === id
          ? { ...goal, current: Math.max(0, Math.min(goal.target, goal.current + delta)) }
          : goal,
      ),
    }));
  }, []);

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

  const saveJournalEntry = useCallback((entry: Omit<JournalEntry, 'updatedAt'>) => {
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
      addEssential,
      updateEssentialLabel,
      removeEssential,
      moveEssential,
      setWaterGlasses,
      setWaterGoal,
      addTask,
      toggleTask,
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
      saveSermon,
      deleteSermon,
      updateTrack,
      addTrack,
      deleteTrack,
      toggleFavoriteTrack,
      saveJournalEntry,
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
      addEssential,
      updateEssentialLabel,
      removeEssential,
      moveEssential,
      setWaterGlasses,
      setWaterGoal,
      addTask,
      toggleTask,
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
      saveSermon,
      deleteSermon,
      updateTrack,
      addTrack,
      deleteTrack,
      toggleFavoriteTrack,
      saveJournalEntry,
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
