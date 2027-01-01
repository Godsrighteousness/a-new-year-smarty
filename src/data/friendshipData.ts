/* ==========================================================================
   "A Little Place for You" — Friendship Letters & Personal Notes
   Signed from Sujal (your Jal) to Smarty.
   Tone: warm, sincere, respectful, Christ-centred, low-pressure — never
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
    'Even though this closeness grew over a fairly quiet stretch of time, it has come to mean a great deal to me. I genuinely enjoy spending time with you — including the simple, unhurried moments that do not need big plans to feel warm and memorable. Your kind heart and friendly nature make even an everyday conversation something I look forward to.',
    'One of the things I appreciate most is the way you laugh. It is honest and light, and I truly hope you never lose that genuine joy. I also admire the way you treat the people around you — with warmth, thoughtfulness, and quiet respect that shows so naturally in who you are.',
    'You have been such a lovely and encouraging friend. Your words and the perspective you share often remind me of God’s goodness, and you have a gift for seeing good in me even when I sometimes overlook it myself. I find myself thanking God for you, much like the quiet gratitude in Philippians 1:3 (NKJV).',
    'As this new year unfolds, my sincere hope and prayer for you is simple: that you keep experiencing genuine joy rooted in Jesus, stay gentle with yourself on demanding days, and always know how deeply valued you are as a friend.',
  ],
  signOff: 'Always glad to be your friend,\nSujal (your Jal)',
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
    title: 'Lighthearted company',
    tag: 'Joy',
    body: 'I hope we keep sharing easy conversations, encouraging one another, and building cheerful memories over time. Simply spending time talking with you brings a calm brightness to the day.',
  },
  {
    id: 'fn-3',
    title: 'Your caring heart',
    tag: 'Admiration',
    body: 'The gentle way you look out for the people who matter to you says so much about who you are. I hope that same warmth and steadiness keeps finding its way back into your own days.',
  },
  {
    id: 'fn-4',
    title: 'Quiet dependability',
    tag: 'Respect',
    body: 'The steadiness with which you carry your commitments and daily duties genuinely earns my respect. Pause occasionally and let yourself feel proud of that resilience.',
  },
  {
    id: 'fn-5',
    title: 'My prayers for you',
    tag: 'Prayer',
    body: 'I pray God meets every heavy corner of your week with mercy, brightens the little things, gives you courage when choices feel uncertain, and surrounds you with steady peace in Jesus.',
  },
  {
    id: 'fn-6',
    title: 'Always cheering for you',
    tag: 'Support',
    body: 'I want you to step toward every dream you care about while staying rested and glad inside. Whenever self-doubt visits, remember you have a friend quietly rooting for you.',
  },
] as const;
