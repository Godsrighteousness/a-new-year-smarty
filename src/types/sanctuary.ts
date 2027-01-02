/* ==========================================================================
   Shared Domain Types — A New Year, Smarty (Phase UI-1 Refinement)
   Backward-compatible with existing localStorage snapshots (v1/v2).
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

export type NavGroupKey = 'story' | 'faith' | 'daily' | 'sanctuary';

export interface RouteDefinition {
  id: RouteId;
  path: string;
  label: string;
  shortLabel: string;
  eyebrow: string;
  group: NavGroupKey;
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
  chapterNumber: number;
  chapterTitle: string;
  themeTags: readonly string[];
  openingPrayerLines: readonly [string, string, string];
  scriptureReference: string;
  translation: 'NKJV';
  supportingReferences?: readonly string[];
  contextExplanation: string;
  guardrailNote?: string;
  declarations: readonly [string, string, string, string, string];
  personalNote: string;
  /* Optional verified teaching line — kept absent/hidden until supplied by creator */
  verifiedTeachingQuote?: string;
  verifiedTeachingSource?: string;
}

export type PromiseScope = 'universal' | 'contextual';

export interface PromiseOfGodEntry {
  id: string;
  title: string;
  category: string;
  scriptureReference: string;
  translation: 'NKJV';
  scope: PromiseScope;
  scopeLabel: string;
  contextExplanation: string;
  howToReadWisely: string;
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

export type PlannerCategory =
  | 'spiritual'
  | 'self-care'
  | 'responsibilities'
  | 'future-building';

export type TaskRecurrence = 'none' | 'daily' | 'weekdays' | 'weekly';

export interface TaskSubtask {
  id: string;
  title: string;
  completed: boolean;
}

export interface PlannerTask {
  id: string;
  title: string;
  dateIso: string;
  priority: TaskPriority;
  completed: boolean;
  notes: string;
  createdAt: string;
  /* Phase UI-1 optional backward-compatible extensions */
  category?: PlannerCategory;
  scheduleTime?: string;
  reminderEnabled?: boolean;
  recurrence?: TaskRecurrence;
  skipped?: boolean;
  subtasks?: TaskSubtask[];
  completedDates?: string[];
  skippedDates?: string[];
}

export interface DailyEssentialItem {
  id: string;
  label: string;
  kind: 'spiritual' | 'connection' | 'health' | 'care' | 'career' | 'custom';
  hasPrayerShortcut?: boolean;
  /* Phase UI-1 optional backward-compatible extensions */
  category?: PlannerCategory;
  description?: string;
  scheduleTime?: string;
  reminderEnabled?: boolean;
  isPinnedAnchor?: boolean;
  subtasks?: TaskSubtask[];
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

export interface AchievementRecord {
  id: string;
  dateIso: string;
  kind: 'milestone-70' | 'five-anchors' | 'goal-complete' | 'journal-reflection';
  title: string;
  detail: string;
}

export interface EncouragementCycleState {
  usedIds: number[];
  milestone70Dates: string[];
  fiveAnchorsDates: string[];
}

export interface DevotionalDay {
  day: number;
  title: string;
  scriptureReference: string;
  theme: string;
  reflection: string;
}

export type VideoType = 'full-sermon' | 'short' | 'timestamped-clip' | 'weekly-recap';

export interface SermonClip {
  id: string;
  label: string;
  startTime: string;
  endTime: string;
  note: string;
}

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
  /* Future Supabase Admin Panel readiness (optional) */
  status?: 'published' | 'draft' | 'archived';
  recordedDate?: string;
  youtubeVideoId?: string;
  clips?: SermonClip[];
}

export type AudioTrackKind = 'worship' | 'prayer-recording' | 'sermon-audio';

export type SongMood = 'Peaceful' | 'Worship' | 'Encouraging' | 'Night Rest';

export interface AudioTrackRecord {
  id: string;
  title: string;
  artistOrLabel: string;
  kind: AudioTrackKind;
  mood?: SongMood;
  durationHint: string;
  sourceUrl: string | null;
  sourceName: string | null;
  notes: string;
  category?: string;
  catalogId?: string;
  isStaticAssetExpected?: boolean;
}

/* Curated verified sermon library types (read strictly from verifiedSermons.json) */
export interface VerifiedSermonSpeaker {
  name: string;
  isApostleAnkitSajwan: boolean;
  isGuestSpeaker: boolean;
  verificationStatus: string;
  attributionNote: string;
}

export interface VerifiedSermonLinks {
  youtubeUrl: string;
  videoId: string;
  embedBaseUrl: string;
  fullLiveStreamUrlNotAnalyzed?: string;
}

export interface VerifiedSermonQuotation {
  text: string;
  timestamp: string;
  startSeconds: number;
  wordCount: number;
  speaker: string;
  isDirectQuote: boolean;
}

export interface VerifiedSermonTakeaway {
  title: string;
  summary: string;
}

export interface VerifiedSermonMoment {
  title: string;
  startTime: string;
  startSeconds: number;
  summary: string;
  reflectionQuestion: string;
}

export interface VerifiedSermonClip {
  title: string;
  startTime: string;
  endTime: string;
  startSeconds: number;
  endSeconds: number;
  duration: string;
  embedUrl: string;
  keyTeaching: string;
  description: string;
  relevantScriptures: string[];
}

export interface VerifiedSermonScriptures {
  explicitlyMentioned: string[];
  suggestedCrossReferences: string[];
}

export interface VerifiedSermonClosingPrayer {
  text: string;
  isOriginalPrayer: boolean;
  attributionNote: string;
}

export interface VerifiedSermonRecord {
  id: string;
  slug: string;
  title: string;
  verifiedYouTubeTitle: string;
  editionType: string;
  channel: string;
  publishDate: string;
  serviceDateNote: string;
  duration: string;
  speaker: VerifiedSermonSpeaker;
  links: VerifiedSermonLinks;
  categories: string[];
  shortDescription: string;
  centralMessage: string;
  mostImportantLesson: string;
  verifiedShortQuotation?: VerifiedSermonQuotation;
  keyTakeaways: VerifiedSermonTakeaway[];
  heartTouchingMoments: VerifiedSermonMoment[];
  clips: VerifiedSermonClip[];
  scriptures: VerifiedSermonScriptures;
  reflectionQuestions: string[];
  practicalApplication: string;
  closingPrayer: VerifiedSermonClosingPrayer;
  theologicalReviewNotes: string[];
}

export interface VerifiedSermonLibrary {
  libraryMetadata: {
    schemaVersion: string;
    lastUpdated: string;
    totalSermons: number;
    primaryMinistry: string;
    sourceChannel: string;
    editorialNotes: string[];
  };
  sermons: VerifiedSermonRecord[];
}

export type JournalTab =
  | 'diary'
  | 'gratitude'
  | 'prayer'
  | 'answered-prayers'
  | 'sermon-reflections';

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
  /* Phase UI-1 optional backward-compatible extensions */
  isFavorite?: boolean;
  scriptureRef?: string;
}

export type ReflectionParentType =
  | 'prayer'
  | 'declaration'
  | 'sermon'
  | 'sermon-clip'
  | 'quiet-devotional';

export interface ContentReflection {
  parentId: string;
  parentType: ReflectionParentType;
  parentTitle: string;
  whatILearn: string;
  scriptureSpoke: string;
  whatStoodOut: string;
  whatWillIApply: string;
  additionalNotes: string;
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
  skippedEssentialIdsByDate?: Record<string, string[]>;
  restDays?: string[];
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
  contentReflections?: Record<string, ContentReflection>;
  encouragementState?: EncouragementCycleState;
  achievements?: AchievementRecord[];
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
