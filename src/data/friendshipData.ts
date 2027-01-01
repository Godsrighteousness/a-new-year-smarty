/* ==========================================================================
   "A Little Place for You" — Friendship Letters & Personal Notes
   Tone: warm, sincere, respectful, Christ-centred friendship — never
   excessively romantic, emotionally pressuring, or fabricated.
   ========================================================================== */

export interface FriendshipNote {
  id: string;
  title: string;
  tag: string;
  body: string;
}

export const FRIENDSHIP_MAIN_LETTER = {
  eyebrow: 'A Little Place for You',
  title: 'Grateful for This Friendship',
  salutation: 'Dear Smarty,',
  paragraphs: [
    'Even though this closeness grew over a fairly quiet stretch of time, it has come to mean a great deal to me. I genuinely enjoy spending time with you — including the simple, ordinary moments that do not need big plans to feel warm and memorable. Your kind heart and friendly nature make even an everyday conversation something I look forward to.',
    'One of the things I appreciate most is the way you laugh. It is honest and light, and I truly hope you never lose that genuine joy. I also admire the way you treat the people around you — with warmth, thoughtfulness, and quiet respect that shows so naturally in who you are.',
    'You have been such a lovely and encouraging friend. Your words and the perspective you share often remind me of God’s goodness, and you have a gift for seeing good in me even when I sometimes overlook it myself. That kind of steady encouragement is rare, and I never want to take it for granted.',
    'As this new year unfolds, my sincere hope and prayer for you is simple: that you keep experiencing genuine joy rooted in Jesus, stay gentle with yourself on demanding days, and always know how deeply valued you are as a friend.',
  ],
  signOff: 'With sincere appreciation,',
} as const;

export const FRIENDSHIP_SMALL_NOTES: readonly FriendshipNote[] = [
  {
    id: 'fn-1',
    title: 'Glad we met',
    tag: 'Gratitude',
    body: 'I don’t know what every season ahead will look like, yet I know I am genuinely glad our paths crossed. Knowing you is something I appreciate sincerely and never want to treat casually.',
  },
  {
    id: 'fn-2',
    title: 'Ordinary moments',
    tag: 'Joy',
    body: 'I hope we continue to share conversations, laugh at silly things, encourage each other and create good memories. Spending time with you genuinely makes me happy, and your presence is appreciated.',
  },
  {
    id: 'fn-3',
    title: 'Your family & heart',
    tag: 'Admiration',
    body: 'The way you love and care for your family says so much about your heart. I hope life pours that exact same warmth, care and peace right back into your own days.',
  },
  {
    id: 'fn-4',
    title: 'Managing things well',
    tag: 'Respect',
    body: 'Watching how responsibly you handle your own expenses, plans and duties genuinely inspires me. Please pause occasionally and acknowledge how much strength that actually takes.',
  },
  {
    id: 'fn-5',
    title: 'My prayers for you',
    tag: 'Prayer',
    body: 'I pray that life becomes kinder to you in the places where it has been difficult. I pray you find happiness in small things, courage in uncertain moments, and steady peace in knowing God is with you.',
  },
  {
    id: 'fn-6',
    title: 'Always cheering for you',
    tag: 'Support',
    body: 'I want you to succeed in the dreams you care about — and also to stay rested and genuinely happy along the way. Whenever self-doubt visits, remember you have someone firmly believing in you.',
  },
] as const;
