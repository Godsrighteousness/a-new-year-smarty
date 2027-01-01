import type { AudioTrackRecord, DailyEssentialItem, HabitItem, SanctuaryState } from '../types/sanctuary';
import { PREPOPULATED_LETTERS } from './lettersData';
import { APOSTLE_LIVE_PRAYER_CATALOG, FAVOURITE_SONGS_CATALOG } from './mediaCatalog';

export const PINNED_DAILY_ANCHORS: readonly DailyEssentialItem[] = [
  {
    id: 'anchor-bible-prayer',
    label: 'Bible Reading & Prayer',
    kind: 'spiritual',
    category: 'spiritual',
    description: 'Unhurried moments in Scripture and honest conversation with Jesus.',
    scheduleTime: '07:00',
    reminderEnabled: false,
    hasPrayerShortcut: true,
    isPinnedAnchor: true,
    subtasks: [],
  },
  {
    id: 'anchor-workout-walking',
    label: 'Workout & Walking',
    kind: 'health',
    category: 'self-care',
    description: 'Move your body gently — a brisk walk, workout, or stretching counts.',
    scheduleTime: '08:00',
    reminderEnabled: false,
    isPinnedAnchor: true,
    subtasks: [],
  },
  {
    id: 'anchor-reflection-planning',
    label: 'Self-Reflection & Planning',
    kind: 'career',
    category: 'future-building',
    description: 'Check in with your heart, review priorities, and plan softly.',
    scheduleTime: '09:00',
    reminderEnabled: false,
    isPinnedAnchor: true,
    subtasks: [],
  },
  {
    id: 'anchor-important-tasks',
    label: 'Completing Important Tasks',
    kind: 'career',
    category: 'responsibilities',
    description: 'Focus calmly on the meaningful responsibilities on your plate today.',
    scheduleTime: '11:00',
    reminderEnabled: false,
    isPinnedAnchor: true,
    subtasks: [],
  },
  {
    id: 'anchor-talk-jal',
    label: 'Talk with Jal',
    kind: 'connection',
    category: 'self-care',
    description: 'Your lighthearted daily check-in — share stories, vent a little, or just laugh.',
    scheduleTime: '20:30',
    reminderEnabled: false,
    isPinnedAnchor: true,
    subtasks: [],
  },
];

export const DEFAULT_DAILY_ESSENTIALS: readonly DailyEssentialItem[] = PINNED_DAILY_ANCHORS;

export const DEFAULT_HABITS: readonly HabitItem[] = [
  { id: 'habit-walk', name: '10–20 min walk or exercise', category: 'Health', completedDates: [] },
  { id: 'habit-stretch', name: 'A few minutes of stretching', category: 'Body', completedDates: [] },
  { id: 'habit-breakfast', name: 'A proper breakfast', category: 'Care', completedDates: [] },
  { id: 'habit-screens', name: 'Take a break from screens', category: 'Peace', completedDates: [] },
  { id: 'habit-sleep', name: 'Sufficient sleep', category: 'Rest', completedDates: [] },
  { id: 'habit-groom', name: 'Personal grooming & self-care', category: 'Care', completedDates: [] },
  { id: 'habit-tidy', name: 'Room or workspace organised', category: 'Space', completedDates: [] },
  { id: 'habit-breathe', name: 'Pause to breathe & be still', category: 'Faith', completedDates: [] },
  { id: 'habit-family', name: 'Time or call with family', category: 'Love', completedDates: [] },
  { id: 'habit-gratitude', name: 'Practise gratitude', category: 'Heart', completedDates: [] },
];

export function createCatalogTracks(): AudioTrackRecord[] {
  const prayerTracks: AudioTrackRecord[] = APOSTLE_LIVE_PRAYER_CATALOG.map((entry) => ({
    id: entry.id,
    catalogId: entry.id,
    title: entry.displayTitle,
    artistOrLabel: entry.artistOrSpeaker,
    category: entry.category,
    kind: entry.kind,
    durationHint: 'Awaiting upload · public/media/audio/apostle-live-prayer/',
    sourceUrl: entry.audioPath,
    sourceName: null,
    notes: entry.notes,
    isStaticAssetExpected: true,
  }));

  const songTracks: AudioTrackRecord[] = FAVOURITE_SONGS_CATALOG.map((entry) => ({
    id: entry.id,
    catalogId: entry.id,
    title: entry.displayTitle,
    artistOrLabel: entry.artistOrSpeaker,
    category: entry.category,
    kind: entry.kind,
    durationHint: 'Awaiting upload · public/media/audio/favourite-songs/',
    sourceUrl: entry.audioPath,
    sourceName: null,
    notes: entry.notes,
    isStaticAssetExpected: true,
  }));

  return [...prayerTracks, ...songTracks];
}

export function createInitialState(): SanctuaryState {
  return {
    version: 2,
    letters: PREPOPULATED_LETTERS.map((letter) => ({ ...letter })),
    memories: [],
    favoritePrayerIds: [],
    favoriteOpenWhenIds: [],
    favoriteLetterIds: [],
    lastDrawnPrayerId: null,
    dailyEssentialsConfig: PINNED_DAILY_ANCHORS.map((item) => ({ ...item, subtasks: [] })),
    completedEssentialIdsByDate: {},
    skippedEssentialIdsByDate: {},
    restDays: [],
    waterTracker: {
      goalGlasses: 6,
      glassesByDate: {},
    },
    tasks: [],
    dailyNotes: {},
    weeklyGoals: [
      {
        id: 'goal-1',
        title: 'Quiet moments in Scripture',
        target: 5,
        current: 0,
        unit: 'days',
        category: 'Faith',
        dreamNote: 'Unhurried reading rooted in grace, never guilt.',
      },
      {
        id: 'goal-2',
        title: 'Unhurried evening prayer',
        target: 4,
        current: 0,
        unit: 'evenings',
        category: 'Peace',
        dreamNote: 'Laying down the day honestly in Jesus’ hands.',
      },
    ],
    habits: DEFAULT_HABITS.map((h) => ({ ...h, completedDates: [] })),
    completedDevotionalDays: [],
    devotionalNotes: {},
    declarationTeachings: {},
    declarationReflections: {},
    sermons: [],
    tracks: createCatalogTracks(),
    favoriteTrackIds: [],
    journals: [],
    contentReflections: {},
    encouragementState: {
      usedIds: [],
      milestone70Dates: [],
      fiveAnchorsDates: [],
    },
    achievements: [],
    settings: {
      recipientName: 'Smarty',
      preferredTranslation: 'NKJV',
      showPetals: true,
      journalVeilDefault: false,
    },
    surpriseUnlocked: false,
  };
}
