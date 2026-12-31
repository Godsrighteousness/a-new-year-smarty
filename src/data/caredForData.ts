/* ==========================================================================
   "A Little Reminder That You Are Cared For"
   Gentle everyday care reminders + personal friend notes (separate from 90 notes).
   ========================================================================== */

export interface CareReminderItem {
  id: string;
  question: string;
  gentleNote: string;
  personalLine: string;
  accent: 'gold' | 'rose' | 'sage' | 'lavender';
}

export const CARE_REMINDERS: readonly CareReminderItem[] = [
  {
    id: 'cr-eat',
    question: 'Have you eaten properly today?',
    gentleNote: 'Good fuel matters far more than skipping meals to squeeze in one extra task. Please pause for something real and nourishing.',
    personalLine: 'I hope you are taking care of yourself today, Smarty. Your energy and health deserve real priority.',
    accent: 'gold',
  },
  {
    id: 'cr-break',
    question: 'Take a little break',
    gentleNote: 'Step away from your screen for five quiet minutes. Stretch your neck, look out a window, and let your eyes rest.',
    personalLine: 'You do not have to run non-stop from morning till night to prove how hardworking you are.',
    accent: 'sage',
  },
  {
    id: 'cr-water',
    question: 'Drink some water',
    gentleNote: 'Sometimes a tired head or foggy mood simply needs a fresh glass of cool water. Take a slow sip right now.',
    personalLine: 'Small things done consistently make a genuine difference — don’t forget the simple care too.',
    accent: 'lavender',
  },
  {
    id: 'cr-rest',
    question: 'Don’t forget to rest',
    gentleNote: 'Sleep and unhurried evenings repair what busy weeks drain. Resting is part of taking responsibility for yourself.',
    personalLine: 'I know you have responsibilities and things to think about, yet you deserve rest and happiness too.',
    accent: 'rose',
  },
  {
    id: 'cr-solve',
    question: 'You don’t have to solve everything today',
    gentleNote: 'Most big problems shrink noticeably when you stop trying to fix next month inside tonight’s tired hour.',
    personalLine: 'Please don’t be too hard on yourself. One slow day never erases your value or your progress.',
    accent: 'gold',
  },
  {
    id: 'cr-help',
    question: 'It is okay to ask for help',
    gentleNote: 'Independence does not require carrying every single weight silently without support. Letting God and safe people help is wisdom.',
    personalLine: 'You never have to prove your worth by handling every burden alone.',
    accent: 'sage',
  },
  {
    id: 'cr-small',
    question: 'Be proud of small things accomplished',
    gentleNote: 'Making your bed, answering one difficult email, praying honestly, or showing kindness all count as real progress.',
    personalLine: 'I notice your effort on ordinary days, and I hope you celebrate yourself a little more too.',
    accent: 'gold',
  },
  {
    id: 'cr-family',
    question: 'Call or spend time with your family',
    gentleNote: 'A warm five-minute voice note or shared meal often restores more peace than an hour of worrying.',
    personalLine: 'I love how deeply your family means to you — soak in those moments warmly.',
    accent: 'rose',
  },
  {
    id: 'cr-self',
    question: 'Care for yourself like you care for others',
    gentleNote: 'Offer yourself the exact patience, kindness and gentleness you instinctively hand to someone you love.',
    personalLine: 'You are deeply worthy of that same gentleness, Smarty.',
    accent: 'lavender',
  },
  {
    id: 'cr-god',
    question: 'Remember to spend time with God',
    gentleNote: 'Even two quiet, honest minutes reading a verse or whispering a prayer brings steady oxygen back into the soul.',
    personalLine: 'May Jesus meet you softly right where you are sitting today.',
    accent: 'sage',
  },
] as const;
