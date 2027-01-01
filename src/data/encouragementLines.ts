/* ==========================================================================
   60 Original, Sincere Encouragement Messages — A New Year, Smarty
   Themes: faith, independence, character, family, career, discipline,
           rest, courage, growth, kindness, responsibility, God's grace.
   No-repeat cycle state is persisted in localStorage via AppDataContext.
   ========================================================================== */

export interface EncouragementLine {
  id: number;
  theme:
    | 'faith'
    | 'grace'
    | 'courage'
    | 'rest'
    | 'kindness'
    | 'discipline'
    | 'career'
    | 'family'
    | 'independence'
    | 'character'
    | 'growth';
  text: string;
}

export const ENCOURAGEMENT_LINES: readonly EncouragementLine[] = [
  { id: 1, theme: 'faith', text: 'Choosing to pause for God in a busy day quietly changes the weight of everything else.' },
  { id: 2, theme: 'character', text: 'The way you honour your small commitments says far more about your character than loud moments ever could.' },
  { id: 3, theme: 'kindness', text: 'You carry so much kindness into other people’s lives — I hope you save a gentle portion of it for yourself today.' },
  { id: 4, theme: 'discipline', text: 'Steady faithfulness beats frantic perfection every single time. Well done for showing up.' },
  { id: 5, theme: 'grace', text: 'Nothing about God’s love for you has to be earned by finishing a checklist. Still, it is lovely to see you walk with care.' },
  { id: 6, theme: 'independence', text: 'You are learning to stand on your own feet with wisdom and grace, without losing your soft heart.' },
  { id: 7, theme: 'career', text: 'Every focused hour you invest in your future builds quiet confidence no one can take away from you.' },
  { id: 8, theme: 'rest', text: 'Remember to breathe, drink a glass of water, and unclench your shoulders. Rest belongs in a healthy life.' },
  { id: 9, theme: 'family', text: 'The care you hold for your family is a rare and steady gift. God sees every unseen sacrifice you make.' },
  { id: 10, theme: 'courage', text: 'Doing the right thing even when your energy feels low takes real, quiet courage.' },
  { id: 11, theme: 'growth', text: 'You do not look like last year’s worries anymore. Little by little, you are genuinely growing.' },
  { id: 12, theme: 'grace', text: 'Grace meets you right in the middle of ordinary Tuesdays, not only after everything feels sorted.' },
  { id: 13, theme: 'discipline', text: 'One honest step checked off is far better than ten plans sitting only in your head.' },
  { id: 14, theme: 'kindness', text: 'You manage so many responsibilities thoughtfully. Please let yourself feel proud of how well you carry them.' },
  { id: 15, theme: 'faith', text: 'Even a quiet two-minute prayer turns your eyes back toward the One who actually holds tomorrow.' },
  { id: 16, theme: 'independence', text: 'Trusting God while taking wise action yourself is such a steady, mature way to live.' },
  { id: 17, theme: 'rest', text: 'You are allowed to slow down without apologising for being human. Jesus never hurried people who needed rest.' },
  { id: 18, theme: 'character', text: 'Integrity in private moments is like deep roots — nobody claps for it, yet it keeps the whole tree standing.' },
  { id: 19, theme: 'career', text: 'Your work ethic and sincerity stand out quietly. Keep building skill by skill, day by day.' },
  { id: 20, theme: 'family', text: 'Loving the people at home patiently is meaningful work, even on days when it feels ordinary.' },
  { id: 21, theme: 'courage', text: 'You have handled heavy days before and walked through them with dignity. You are stronger than panic suggests.' },
  { id: 22, theme: 'growth', text: 'Small habits look unimpressive today, yet six months from now they often become your calmest strength.' },
  { id: 23, theme: 'grace', text: 'If today feels imperfect, let grace keep the final word. Tomorrow arrives completely clean.' },
  { id: 24, theme: 'kindness', text: 'Checking in on yourself matters just as much as checking in on everyone you love.' },
  { id: 25, theme: 'discipline', text: 'You kept a promise to yourself today. That quiet self-respect is worth celebrating.' },
  { id: 26, theme: 'faith', text: 'Scripture read with an open heart stays with you long after you close the page.' },
  { id: 27, theme: 'independence', text: 'You are not behind just because your path is paced differently from someone else’s timeline.' },
  { id: 28, theme: 'rest', text: 'Good sleep, nourishment, and unhurried laughter are not distractions from your goals — they sustain them.' },
  { id: 29, theme: 'character', text: 'Being gentle and being strong are not opposites; you keep proving they live together gracefully.' },
  { id: 30, theme: 'career', text: 'Clarity often shows up after action, not before it. Thank you for taking a thoughtful step forward.' },
  { id: 31, theme: 'family', text: 'Your warmth makes hard rooms feel a little safer for the people around you.' },
  { id: 32, theme: 'courage', text: 'Saying yes to what matters sometimes means calmly leaving non-urgent noise for later.' },
  { id: 33, theme: 'growth', text: 'Pause for a second and notice: you are showing up with more self-awareness than you used to.' },
  { id: 34, theme: 'grace', text: 'Christ’s righteousness is already settled for you — so you can work from peace rather than fear.' },
  { id: 35, theme: 'kindness', text: 'You have a gift for noticing small details that help others feel remembered. Never doubt how much that means.' },
  { id: 36, theme: 'discipline', text: 'Consistency does not demand perfection; it simply asks you to return kindly when you drift.' },
  { id: 37, theme: 'faith', text: 'A thankful heart notices quiet mercies that rushing almost always walks straight past.' },
  { id: 38, theme: 'independence', text: 'It takes wisdom to ask for help when needed and resilience to take responsibility when it is yours.' },
  { id: 39, theme: 'rest', text: 'Set the invisible weight down for a few minutes. The world will stay intact while you catch your breath.' },
  { id: 40, theme: 'character', text: 'Honesty with yourself about what you feel is often the very first step toward peace.' },
  { id: 41, theme: 'career', text: 'Learning patiently today prepares you for rooms you have not even stepped into yet.' },
  { id: 42, theme: 'family', text: 'Respecting your parents and caring for your household while growing your own wings is real balance.' },
  { id: 43, theme: 'courage', text: 'You do not need the entire year figured out tonight — just enough light for the next faithful step.' },
  { id: 44, theme: 'growth', text: 'Reflection turns ordinary days into wisdom. Thank you for paying attention to your own heart.' },
  { id: 45, theme: 'grace', text: 'You do not have to carry guilt for the things you genuinely did not have the strength to finish.' },
  { id: 46, theme: 'kindness', text: 'Speaking kindly to yourself on a tiring evening honours the life God entrusted to you.' },
  { id: 47, theme: 'discipline', text: 'Look at that — another task moved out of your head and into done. Enjoy the lighter mind.' },
  { id: 48, theme: 'faith', text: 'Rooting your identity in Jesus keeps you steady whether today feels celebrated or completely quiet.' },
  { id: 49, theme: 'independence', text: 'You are building a life grounded in peace, wisdom, and self-respect — not pressure to impress.' },
  { id: 50, theme: 'rest', text: 'Stepping outside for fresh air or taking a gentle walk clears space for your thoughts to settle.' },
  { id: 51, theme: 'character', text: 'You refuse to let bitterness dictate how you treat people, and that quiet grace truly shines.' },
  { id: 52, theme: 'career', text: 'Progress rarely looks dramatic in the moment; it looks a lot like what you just finished.' },
  { id: 53, theme: 'family', text: 'Even short, sincere moments of laughter with the people you love become memories you keep.' },
  { id: 54, theme: 'courage', text: 'Facing responsibilities calmly instead of hiding from them builds quiet confidence every week.' },
  { id: 55, theme: 'growth', text: 'You are allowed to outgrow old fears without carrying shame about how long they lasted.' },
  { id: 56, theme: 'grace', text: 'God is patient with your pace. Walk forward without rushing past the peace He offers right now.' },
  { id: 57, theme: 'kindness', text: 'Remember, Smarty: taking care of your body and mind is not selfish — it helps you keep loving well.' },
  { id: 58, theme: 'discipline', text: 'Returning to your anchors today is a quiet victory all on its own.' },
  { id: 59, theme: 'faith', text: 'Your quiet prayers are heard by a Father who cares about the smallest details of your day.' },
  { id: 60, theme: 'growth', text: 'Here is to another calm, faithful step forward — I am genuinely rooting for you.' },
] as const;

export const ALL_FIVE_ANCHORS_CELEBRATION =
  'All five daily anchors complete, Smarty — Spirit, body, mind, responsibilities, and laughter all cared for today.';

export const MILESTONE_70_CELEBRATION =
  'You reached 70% of today’s rhythm. Pause, breathe deeply, and appreciate how steadily you showed up.';

export function pickNextEncouragement(usedIds: readonly number[]): {
  line: EncouragementLine;
  nextUsedIds: number[];
  didResetCycle: boolean;
} {
  const usedSet = new Set(usedIds);
  let available = ENCOURAGEMENT_LINES.filter((entry) => !usedSet.has(entry.id));
  let didResetCycle = false;

  if (available.length === 0) {
    available = [...ENCOURAGEMENT_LINES];
    didResetCycle = true;
  }

  const chosen = available[Math.floor(Math.random() * available.length)] ?? ENCOURAGEMENT_LINES[0]!;
  const nextUsedIds = didResetCycle ? [chosen.id] : [...usedIds, chosen.id];

  return { line: chosen, nextUsedIds, didResetCycle };
}
