/* ==========================================================================
   Shared Domain Types — A New Year, Smarty (Final Refinement)
   ========================================================================== */

export type RouteId =
  | 'welcome'
  | 'friendship'
  | 'letters'
  | 'memories'
  | 'cared-for'
  | 'heavy-heart'
  | 'open-when'
  | 'prayer-jar'
  | 'declarations'
  | 'rooted'
  | 'thirty-days'
  | 'truth'
  | 'sermons'
  | 'worship'
  | 'planner'
  | 'goals'
  | 'journals'
  | 'vault'
  | 'quiet-room';

export type AtmosphereMood = 'midnight' | 'rose' | 'ivory' | 'gold' | 'navy' | 'lavender' | 'forest';

export interface RouteDefinition {
  id: RouteId;
  path: string;
  label: string;
  shortLabel: string;
  eyebrow: string;
  group: 'heart' | 'faith' | 'growth' | 'sanctuary';
  atmosphere: AtmosphereMood;
  description: string;
}

export interface LetterRecord {
  id: string;
  title: string;
  occasion: string;
  dateLabel: string;
  salutation: string;
  body: string;
  signOff: string;
  photoDataUrl: string | null;
  photoCaption: string;
  isEditableTemplate: boolean;
  updatedAt: string;
}

export interface MemoryPhotoRecord {
  id: string;
  title: string;
  dateLabel: string;
  caption: string;
  imageDataUrl: string | null;
  imageUrl: string | null;
  category: string;
}

export interface HeavyHeartTopic {
  id: string;
  title: string;
  shortLabel: string;
  category: string;
  scriptureReference: string;
  scriptureTranslationNote: string;
  scriptureContext: string;
  reflection: string;
  prayer: string;
  gentleNextStep: string;
  personalNote: string;
}

export interface OpenWhenEntry {
  id: string;
  prompt: string;
  moodTag: string;
  personalOpening: string;
  scriptureReference: string;
  translationNote: string;
  scriptureContext: string;
  originalReflection: string;
  shortPrayer: string;
  beliefReminder: string;
}

export interface DeclarationChapter {
  id: string;
  chapterTitle: string;
  apostleTeachingPlaceholder: string;
  apostleTeachingNote: string;
  scriptureReference: string;
  scriptureTranslationNote: string;
  contextExplanation: string;
  whyWeDeclare: string;
  personalDeclaration: string;
  openingPrayer: string;
  reflectionQuestion: string;
  personalNote: string;
}

export interface QuietDevotional {
  id: string;
  topic: string;
  scriptureReference: string;
  scriptureContext: string;
  reflection: string;
  prayer: string;
  application: string;
  journalPrompt: string;
}

export type PrayerCategory =
  | 'Peace'
  | 'Strength'
  | 'Gratitude'
  | 'Guidance'
  | 'Faith'
  | 'Rest';

export interface PrayerEntry {
  id: string;
  number: number;
  category: PrayerCategory;
  title: string;
  text: string;
  scriptureRef: string | null;
}

export type TaskPriority = 'low' | 'medium' | 'high';

export interface PlannerTask {
  id: string;
  title: string;
  dateIso: string;
  priority: TaskPriority;
  completed: boolean;
  notes: string;
  createdAt: string;
}

export interface DailyEssentialItem {
  id: string;
  label: string;
  kind: 'spiritual' | 'connection' | 'health' | 'care' | 'career' | 'custom';
  hasPrayerShortcut?: boolean;
}

export interface WaterTrackerState {
  goalGlasses: number;
  glassesByDate: Record<string, number>;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  category: string;
  dreamNote: string;
}

export interface HabitItem {
  id: string;
  name: string;
  category: string;
  completedDates: string[];
}

export interface DevotionalDay {
  day: number;
  title: string;
  scriptureReference: string;
  theme: string;
  reflection: string;
}

export type VideoType = 'full-sermon' | 'short' | 'timestamped-clip' | 'weekly-recap';

export interface SermonRecord {
  id: string;
  title: string;
  speaker: string;
  url: string;
  videoType: VideoType;
  startTime: string;
  endTime: string;
  bibleReferences: string[];
  verifiedQuotes: string[];
  hiddenTeachingStatement: string;
  personalNotes: string;
  dateLabel: string;
  updatedAt: string;
}

export type AudioTrackKind = 'worship' | 'prayer-recording' | 'sermon-audio';

export interface AudioTrackRecord {
  id: string;
  title: string;
  artistOrLabel: string;
  kind: AudioTrackKind;
  durationHint: string;
  sourceUrl: string | null;
  sourceName: string | null;
  notes: string;
}

export type JournalTab = 'diary' | 'gratitude' | 'prayer';

export interface JournalEntry {
  id: string;
  kind: JournalTab;
  title: string;
  content: string;
  dateIso: string;
  tags: string[];
  mood: string;
  isPrivateVeil: boolean;
  updatedAt: string;
}

export interface UserSettings {
  recipientName: string;
  preferredTranslation: string;
  showPetals: boolean;
  journalVeilDefault: boolean;
}

export interface SanctuaryState {
  version: 2;
  letters: LetterRecord[];
  memories: MemoryPhotoRecord[];
  favoritePrayerIds: string[];
  favoriteOpenWhenIds: string[];
  favoriteLetterIds: string[];
  lastDrawnPrayerId: string | null;
  dailyEssentialsConfig: DailyEssentialItem[];
  completedEssentialIdsByDate: Record<string, string[]>;
  waterTracker: WaterTrackerState;
  tasks: PlannerTask[];
  dailyNotes: Record<string, string>;
  weeklyGoals: WeeklyGoal[];
  habits: HabitItem[];
  completedDevotionalDays: number[];
  devotionalNotes: Record<number, string>;
  declarationTeachings: Record<string, string>;
  declarationReflections: Record<string, string>;
  sermons: SermonRecord[];
  tracks: AudioTrackRecord[];
  favoriteTrackIds: string[];
  journals: JournalEntry[];
  settings: UserSettings;
  surpriseUnlocked: boolean;
}

export interface SearchResultItem {
  id: string;
  routeId: RouteId;
  moduleLabel: string;
  title: string;
  snippet: string;
}
