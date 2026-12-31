/* ==========================================================================
   Daily Planner Personal Appreciation Messages (Task-by-Task & Evening)
   ========================================================================== */

export const TASK_COMPLETION_MESSAGES: readonly string[] = [
  'One more thing you promised yourself, done. I’m proud of you.',
  'Look at you showing up for yourself today. That matters.',
  'A little progress is still progress. Keep going, Smarty.',
  'I hope you realise how much you’re growing, even on ordinary days.',
  'You deserve to appreciate yourself for the effort you’re putting in.',
  'Quiet consistency builds wonderful futures. Nice work taking that step.',
  'Thank you for caring about your day this thoughtfully.',
  'Small faithful steps count just as much as huge milestones.',
];

export const ALL_ESSENTIALS_DONE_MESSAGE =
  'Every single important step you set for today is done, Smarty. Please take a real breath, smile gently, and let yourself feel proud — you truly showed up for yourself today.';

export const HIGH_COMPLETION_MESSAGES: readonly string[] = [
  'Look at you showing up for the things that matter. I hope you take a moment to appreciate your effort today. You deserve that.',
  'You moved through today with real faithfulness and care, Smarty. Pause tonight and let yourself feel genuinely proud.',
  'Quiet consistency is building something wonderful in your future. Thank yourself for staying steady today — then go rest well.',
];

export const GENTLE_COMPLETION_MESSAGES: readonly string[] = [
  'Some days are slower, and that is okay. You are allowed to rest, restart and try again tomorrow. One unfinished day does not define you.',
  'Your worth was never measured by a percentage bar, Smarty. Be tender with yourself tonight — tomorrow arrives with fresh grace.',
  'Even one honest step today still matters. Rest peacefully knowing Jesus holds both what got done and what waited.',
];

export function getEveningPlannerMessage(
  percent: number,
  allDone: boolean,
  dateIso: string,
): {
  tone: 'all-done' | 'celebrate' | 'gentle';
  message: string;
} {
  if (allDone) {
    return { tone: 'all-done', message: ALL_ESSENTIALS_DONE_MESSAGE };
  }
  let sum = 0;
  for (let i = 0; i < dateIso.length; i += 1) {
    sum += dateIso.charCodeAt(i);
  }
  if (percent >= 70) {
    return {
      tone: 'celebrate',
      message: HIGH_COMPLETION_MESSAGES[sum % HIGH_COMPLETION_MESSAGES.length]!,
    };
  }
  return {
    tone: 'gentle',
    message: GENTLE_COMPLETION_MESSAGES[sum % GENTLE_COMPLETION_MESSAGES.length]!,
  };
}
