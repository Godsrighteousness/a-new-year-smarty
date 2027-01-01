import { PREPOPULATED_LETTERS } from '../data/lettersData';
import type { LetterRecord } from '../types/sanctuary';

export const NEW_CURATED_LETTER_IDS: readonly string[] = [
  'letter-joy-ordinary-moments',
  'letter-thank-you-encouraging',
];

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
