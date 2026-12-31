/* ==========================================================================
   "A Little Place for You" — Friendship Letters & Personal Notes
   Tone: sincere, respectful, warm friendship — never romantic or farewell.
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
    'Sometimes a person becomes an important part of your life without you planning it. I am genuinely grateful that our paths crossed and that we have grown closer. Even though this close bond developed recently, it has quietly become deeply meaningful to me, and I never want to take it for granted.',
    'I genuinely enjoy the time we spend together — whether it is a longer honest conversation or simply small everyday moments that make the day lighter. You have a warmth and sincerity that makes ordinary company feel comfortable and happy.',
    'More than anything, I want good things for your life. I pray for your happiness, your peace, your growth, and the future you are steadily working toward. I admire how faithfully you manage your responsibilities and how deeply you love and care for your family. I hope you always experience God’s goodness, always have plenty of reasons to smile, and never doubt that you have a friend who genuinely believes in you.',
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
