import { PREPOPULATED_LETTERS } from '../data/lettersData';
import type { LetterRecord } from '../types/sanctuary';

export const NEW_CURATED_LETTER_IDS: readonly string[] = [
  'letter-joy-ordinary-moments',
  'letter-thank-you-encouraging',
];

/**
 * Exact unmodified Content Phase 1 body texts for the 19 curated letters.
 * Used strictly to detect untouched letters so user edits (even 1 character)
 * are NEVER overwritten during non-destructive upgrades.
 */
const PRIOR_CURATED_LETTER_BODIES: Readonly<Record<string, string>> = {
  'letter-start-2027': `As a brand-new year quietly opens in front of you, I wanted to give you something calm that does not ask anything of you — just a warm corner reminding you how deeply appreciated you are.\n\nWatching the determination and independence with which you handle your responsibilities makes me genuinely proud to know you. I hope 2027 teaches you something just as important as hard work: that rest belongs to you, laughter belongs to you, and grace meets you on ordinary days and imperfect days alike.\n\nMay Jesus steady your heart, surprise you with unexpected happiness, and keep reminding you that you never have to walk through this year alone.`,
  'letter-grateful-paths': `Looking back over life, you realize how rare it is to meet someone whose friendship feels both steady and easy to trust. That is the simplest reason I am thankful our paths crossed.\n\nThere is no need for dramatic occasions or grand gestures for this gratitude to be real. It lives in the quiet honesty you bring, the patience you offer without making a show of it, and the genuine care reflected in how you show up. Knowing someone of your character is a gift I respect deeply and never want to overlook.\n\nThank you for being yourself so sincerely. I am truly grateful to call you a friend.`,
  'letter-joy-ordinary-moments': `Most of life is not made of milestones or announcements — it is made of ordinary afternoons, quick check-ins, unfinished plans, and simple hours that pass quietly. Yet somehow, the warmth you carry turns those everyday stretches into moments worth remembering.\n\nIt is not just about keeping things lighthearted; it is the genuine brightness behind it. You listen with care, bring kindness into the middle of busy days, and leave room for real laughter even when responsibilities are sitting nearby. That balance is harder to hold onto than most people admit, and yet you carry it with such natural grace.\n\nI hope this year protects that joyful spirit inside you. When days turn heavy or schedules get tight, may you never feel pressured to carry everything in silence — and may Jesus keep filling even your plainest mornings with gentle delight and peace.`,
  'letter-thank-you-encouraging': `It is easy to talk about encouragement in general, yet far rarer to actually meet someone who practices it consistently without expecting anything in return. I wanted to pause and thank you properly for doing that for me.\n\nThere are moments when my own perspective narrows and I focus too quickly on what feels imperfect or incomplete. Your thoughtful words have a quiet way of lifting the fog — not with empty flattery, but with honest kindness that helps me step back and see grace at work again. Listening to you often points my heart right back toward God’s faithfulness.\n\nPlease know that the good you speak into other people’s lives does not disappear into thin air. It stays, it steadies, and it matters deeply. Thank you for being someone whose friendship makes it easier to walk forward with gratitude and hope.`,
  'letter-believe-in-you': `I believe in you — not in an unrealistic way expecting zero stumbles, but in a grounded way because of how faithfully you keep trying.\n\nYou think carefully, adapt bravely and carry real weight with quiet composure. On days when self-doubt speaks louder than truth, borrow my confidence in you until yours settles again. Good chapters are still ahead of you.`,
  'letter-things-admire': `I admire your independence, your discipline, your warmth and the way you keep showing up even when progress takes patience.\n\nI love how deeply your family means to you and how carefully you manage your own expenses and responsibilities. Watching that steady balance of strength and tenderness genuinely inspires me. Please never forget to save generous kindness for yourself too.`,
  'letter-prayers-future': `I pray life becomes noticeably kinder to you in the places where it has felt heavy. I pray you succeed in the dreams you care about while staying rested, healthy and genuinely glad inside.\n\nI also hope we continue sharing conversations, encouraging each other, laughing at silly things and making good memories for a long time to come. May God guard your peace, your family and every step ahead.`,
  'letter-month-01': `Welcome to January. Do not pressure yourself to transform everything before the month ends. Begin softly — pray honestly, care for your body, hold your plans lightly, and trust Jesus for one faithful step at a time.`,
  'letter-month-02': `If winter feels quiet or routines start feeling repetitive, notice the small warm things around you: unhurried music, sincere check-ins with family, and God’s steady mercies every morning. Keep your heart gentle this month.`,
  'letter-month-03': `Take a moment to appreciate the quiet habits taking shape. Real growth rarely announces itself while roots deepen beneath the surface. Stay patient with your pace and celebrate the small faithful steps along the way.`,
  'letter-month-04': `Whenever deadlines or expectations start sounding frantic, step back and anchor yourself in Christ — already loved, already welcomed by grace, long before everything on the list gets ticked off. Take one unhurried breath.`,
  'letter-month-05': `Let May hold more than duties and errands. Give yourself real room to laugh freely, enjoy something you love, and appreciate ordinary beauty without feeling guilty for pausing.`,
  'letter-month-06': `Halfway through 2027. Look back tenderly rather than grading yourself harshly. Thank God for every stretching moment you walked through, and carry into the second half only what brings wisdom and peace.`,
  'letter-month-07': `Even under overcast skies, steady roots keep things standing. Hydrate well, protect your sleep, guard quiet evenings, and remember that caring for your energy serves your future just as faithfully as hard work does.`,
  'letter-month-08': `Whatever feels unfamiliar or intimidating this month, remember courage is simply walking beside Jesus even when nerves show up. Trust the steady strength God gives for the very next step.`,
  'letter-month-09': `If plans reshaped themselves along the way this year, stay open-hearted. A detour never cancels God’s goodness. Ask calmly for wisdom and let fresh light settle where expectations shifted.`,
  'letter-month-10': `Pause this month to write down small mercies, answered prayers, and thoughtful people who brightened your year so far. Gratitude steadies the mind when seasons feel busy.`,
  'letter-month-11': `As year-end busyness begins knocking, guard your peace from unnecessary rush. You are deeply loved in Christ and deeply valued as a friend — give yourself permission to slow your breathing and rest.`,
  'letter-month-12': `You walked all the way through another full year. Thank you for every quiet effort, every honest prayer, every care poured into your family and future, and every kindness you shared. May peace surround you as another new year arrives.`,
};

/**
 * Backward-compatible letter migration for existing smarty-sanctuary-v1 snapshots.
 * Inserts only missing curated Content Phase 1 letters without overwriting user
 * edits, deleting existing letters, duplicating IDs, or modifying other state.
 */
export function mergeMissingCuratedLetters(existing: readonly LetterRecord[]): LetterRecord[] {
  const result = existing.map((letter) => ({ ...letter }));
  const existingIds = new Set(result.map((letter) => letter.id));

  for (const id of NEW_CURATED_LETTER_IDS) {
    if (existingIds.has(id)) {
      continue;
    }
    const source = PREPOPULATED_LETTERS.find((letter) => letter.id === id);
    if (!source) {
      continue;
    }
    const anchorIdx = result.findIndex((letter) => letter.id === 'letter-grateful-paths');
    const copy: LetterRecord = { ...source };
    if (anchorIdx !== -1) {
      const insertAt = Math.min(anchorIdx + 1 + (id === 'letter-thank-you-encouraging' ? 1 : 0), result.length);
      result.splice(insertAt, 0, copy);
    } else {
      result.push(copy);
    }
    existingIds.add(id);
  }

  return result;
}

/**
 * Non-destructive upgrade for untouched Phase 1 curated letters:
 * Only refreshes a stored curated letter if its ID is curated, no photo was
 * attached (`photoDataUrl === null`), AND its existing `body` matches the exact
 * unmodified prior default text. Even a single-character user edit leaves it intact.
 */
export function upgradeUntouchedCuratedLetters(existing: readonly LetterRecord[]): LetterRecord[] {
  const curatedById = new Map(PREPOPULATED_LETTERS.map((letter) => [letter.id, letter]));

  return existing.map((letter) => {
    const priorBody = PRIOR_CURATED_LETTER_BODIES[letter.id];
    const nextCurated = curatedById.get(letter.id);
    if (
      priorBody === undefined ||
      !nextCurated ||
      letter.photoDataUrl !== null ||
      letter.body !== priorBody
    ) {
      return letter;
    }
    return {
      ...nextCurated,
      photoCaption: letter.photoCaption,
    };
  });
}
