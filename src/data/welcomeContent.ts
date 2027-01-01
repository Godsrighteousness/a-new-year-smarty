/* ==========================================================================
   Editable Welcome Page Content (kept separate from React presentation)
   Default Bible translation reference label: NKJV (no fabricated verse text).
   ========================================================================== */

export interface ScriptureSample {
  /** Bible book, chapter, and verse reference (never fabricate exact text). */
  reference: string;
  /** Translation label and editorial note. */
  translationStatus: string;
  /** Clearly labelled placeholder status for editing later. */
  isEditableSample: boolean;
  /** Exact Scripture text — intentionally empty until authorised NKJV text is supplied. */
  verbatimText: string | null;
  /** Label clarifying the type of accompanying text. */
  reflectionLabel: string;
  /** Original reflection anchored to the context of the passage (not a quote). */
  originalReflection: string;
  /** Subtle closing grace note. */
  closingNote: string;
}

export interface NavDestination {
  id: string;
  label: string;
  available: boolean;
  comingSoonNote?: string;
}

export const WELCOME_CONTENT = {
  eyebrow: 'A quiet gift for 2027',
  title: 'A New Year, Smarty',
  subtitle:
    'A calm corner shaped with gratitude, prayer, and steady grace — welcoming a new year rooted in Christ.',
  starPrompt: 'Tap the star for a quiet word',
  starAriaLabelOpen: 'Close the Scripture reflection card',
  starAriaLabelClosed: 'Reveal the Colossians 2:6–7 Scripture reflection card',
  exploreCta: 'Explore your little world',
  exploreCollapseCta: 'Return to the night sky',
  targetTimestampIso: '2027-01-01T00:00:00+05:30',
  countdown: {
    eyebrow: 'Until the first dawn of 2027',
    zoneLabel: 'Asia/Kolkata (IST)',
    completedEyebrow: 'The new year is here',
    completedTitle: 'Welcome to 2027, Smarty',
    completedMessage:
      'May every ordinary morning this year be met with the peace, kindness, and steady faithfulness of Jesus.',
  },
  sunflowerSurprise: {
    buttonLabel: 'A small sunflower tucked in the margin',
    message:
      'Just a quiet little reminder: even on cloudy days, it is okay to turn gently toward the light.',
  },
  explorePanel: {
    eyebrow: 'Inside this sanctuary',
    heading: 'Every room is open whenever you need it',
    intro:
      'Explore appreciation letters, the Prayer Jar, seven structured declaration sections and Promises of God, your Daily Planner, Personal Journals, Worship Room, and Quiet Room at your own pace.',
    note:
      'Sermon uploads and cross-device cloud sync will be added through a dedicated Creator Admin Panel in a future phase.',
    upcomingHighlights: [
      {
        title: 'Letters, Memories & Open When',
        description: 'Curated friendship letters, twelve monthly notes for 2027, photo memories, and fifteen Open When letters.',
      },
      {
        title: 'Prayer Jar, Declarations & Promises',
        description: 'Sixty original prayers, seven NKJV-referenced declaration sections, and the separate Promises of God reading library.',
      },
      {
        title: 'Planner, Journals, Worship & Quiet Room',
        description: 'Five pinned daily anchors, five journal notebooks with PDF export, unified audio dock, and twelve quiet devotionals.',
      },
    ],
  },
} as const;

export const EDITABLE_SCRIPTURE_SAMPLE: ScriptureSample = {
  reference: 'Colossians 2:6–7',
  translationStatus: 'NKJV · Reference & original reflection (authorised verse text pending)',
  isEditableSample: true,
  verbatimText: null,
  reflectionLabel: 'Original reflection',
  originalReflection:
    'Entering a new year is not a race to earn what God has already offered in Jesus. Paul invites believers who have received Christ to keep walking in that same grace — letting roots sink deeply into Him, growing steady in faith, and letting quiet thankfulness overflow from a heart already loved.',
  closingNote:
    'Read Colossians 2:6–7 in your NKJV Bible whenever you wish to reflect on the full passage.',
};

export const PRIMARY_NAV_DESTINATIONS: readonly NavDestination[] = [
  { id: 'welcome', label: 'Welcome', available: true },
  { id: 'letters', label: 'Letters', available: true },
  { id: 'open-when', label: 'Open When', available: true },
  { id: 'prayer-jar', label: 'Prayer Jar', available: true },
  { id: 'sermons', label: 'Sermons', available: true },
  { id: 'quiet-room', label: 'Quiet Room', available: true },
] as const;
