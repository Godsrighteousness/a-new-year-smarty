/* ==========================================================================
   Editable Welcome Page Content (kept separate from React presentation)
   ========================================================================== */

export interface ScriptureSample {
  /** Bible book, chapter, and verse reference (never fabricate exact text). */
  reference: string;
  /** Optional future field once the recipient's preferred translation is chosen. */
  translationStatus: string;
  /** Clearly labelled placeholder status for editing later. */
  isEditableSample: boolean;
  /** Exact Scripture text — intentionally empty until translation is selected. */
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
    heading: 'Built slowly, one thoughtful room at a time',
    intro:
      'This welcome sky is the first doorway. As each chapter is carefully prepared, the golden star along the navigation bar will guide you from room to room — with no rush and no noise.',
    note:
      'Other sections listed above are reserved for future phases and will open as soon as they are ready.',
    upcomingHighlights: [
      {
        title: 'Letters & Open When',
        description: 'Words of appreciation and biblical encouragement saved for specific seasons and quiet evenings.',
      },
      {
        title: 'Prayer Jar & Declarations',
        description: 'Structured prayers and Gospel-centred truths grounded in identity and grace through Christ.',
      },
      {
        title: 'Sermons, Worship & Quiet Room',
        description: 'Curated study notes, scripture context, and unhurried space for reflection and rest.',
      },
    ],
  },
} as const;

export const EDITABLE_SCRIPTURE_SAMPLE: ScriptureSample = {
  reference: 'Colossians 2:6–7',
  translationStatus: 'Editable sample · Preferred Bible translation not yet set',
  isEditableSample: true,
  verbatimText: null,
  reflectionLabel: 'Original reflection',
  originalReflection:
    'Entering a new year is not a race to earn what God has already offered in Jesus. Paul invites believers who have received Christ to keep walking in that same grace — letting roots sink deeply into Him, growing steady in faith, and letting quiet thankfulness overflow from a heart already loved.',
  closingNote:
    'Read Colossians 2:6–7 in your preferred translation whenever you wish to add the verse text here.',
};

export const PRIMARY_NAV_DESTINATIONS: readonly NavDestination[] = [
  { id: 'welcome', label: 'Welcome', available: true },
  {
    id: 'letters',
    label: 'Letters',
    available: false,
    comingSoonNote: 'Appreciation letters and memories will arrive in a future phase.',
  },
  {
    id: 'open-when',
    label: 'Open When',
    available: false,
    comingSoonNote: 'The Open When emotional and biblical library is saved for an upcoming phase.',
  },
  {
    id: 'prayer-jar',
    label: 'Prayer Jar',
    available: false,
    comingSoonNote: 'The 60-prayer jar is coming soon.',
  },
  {
    id: 'sermons',
    label: 'Sermons',
    available: false,
    comingSoonNote: 'The sermon library and study notes will be added in a later phase.',
  },
  {
    id: 'quiet-room',
    label: 'Quiet Room',
    available: false,
    comingSoonNote: 'The Quiet Room and final surprise are reserved for the closing phase.',
  },
] as const;
