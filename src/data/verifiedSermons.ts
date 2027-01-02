import rawLibrary from './verifiedSermons.json';
import type { VerifiedSermonLibrary, VerifiedSermonRecord } from '../types/sanctuary';

/**
 * Curated, read-only sermon catalog loaded strictly from verifiedSermons.json.
 * Kept separate from localStorage (`state.sermons`) so user data stays clean.
 */
export const VERIFIED_SERMONS_LIBRARY = rawLibrary as unknown as VerifiedSermonLibrary;

export const VERIFIED_SERMONS: readonly VerifiedSermonRecord[] = VERIFIED_SERMONS_LIBRARY.sermons;
