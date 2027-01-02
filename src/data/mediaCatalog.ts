/* ==========================================================================
   Media Catalog — GitHub Pages Static Audio Asset Mapping
   Keep reader-facing labels warm and clean. Once an MP3 file is added under
   public/media/audio/<group>/, set `audioPath` to `./media/audio/...`.
   NOTE: Zero .mp3 files are currently present on disk, so all slots stay at
   `audioPath: null` to avoid broken-file playback errors.
   ========================================================================== */

import type { AudioTrackKind, SongMood } from '../types/sanctuary';

export interface MediaCatalogEntry {
  id: string;
  filename: string;
  displayTitle: string;
  category: 'Favourite Songs' | 'Apostle Ji Live Prayer & Worship';
  kind: AudioTrackKind;
  mood?: SongMood;
  artistOrSpeaker: string;
  audioPath: string | null;
  notes: string;
}

export const SONG_MOODS: readonly SongMood[] = [
  'Peaceful',
  'Worship',
  'Encouraging',
  'Night Rest',
] as const;

export const FAVOURITE_SONGS_CATALOG: readonly MediaCatalogEntry[] = [
  {
    id: 'fav-song-01',
    filename: '01.mp3',
    displayTitle: 'Favourite Song I — Quiet Dawn',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Peaceful',
    artistOrSpeaker: 'Curated Worship Selection · 1 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-02',
    filename: '02.mp3',
    displayTitle: 'Favourite Song II — Grace & Stillness',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Peaceful',
    artistOrSpeaker: 'Curated Worship Selection · 2 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-03',
    filename: '03.mp3',
    displayTitle: 'Favourite Song III — Steady Anchor',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Encouraging',
    artistOrSpeaker: 'Curated Worship Selection · 3 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-04',
    filename: '04.mp3',
    displayTitle: 'Favourite Song IV — Evening Peace',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Night Rest',
    artistOrSpeaker: 'Curated Worship Selection · 4 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-05',
    filename: '05.mp3',
    displayTitle: 'Favourite Song V — Thankful Heart',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Worship',
    artistOrSpeaker: 'Curated Worship Selection · 5 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-06',
    filename: '06.mp3',
    displayTitle: 'Favourite Song VI — Near to the Father',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Worship',
    artistOrSpeaker: 'Curated Worship Selection · 6 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-07',
    filename: '07.mp3',
    displayTitle: 'Favourite Song VII — Strength for Today',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Encouraging',
    artistOrSpeaker: 'Curated Worship Selection · 7 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'fav-song-08',
    filename: '08.mp3',
    displayTitle: 'Favourite Song VIII — Rest Under His Wings',
    category: 'Favourite Songs',
    kind: 'worship',
    mood: 'Night Rest',
    artistOrSpeaker: 'Curated Worship Selection · 8 of 8',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
] as const;

export const APOSTLE_LIVE_PRAYER_CATALOG: readonly MediaCatalogEntry[] = [
  {
    id: 'apostle-prayer-01',
    filename: '01.mp3',
    displayTitle: 'Live Prayer & Worship I — Morning Surrender',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 1 of 4',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'apostle-prayer-02',
    filename: '02.mp3',
    displayTitle: 'Live Prayer & Worship II — Peace Over Anxiety',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 2 of 4',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'apostle-prayer-03',
    filename: '03.mp3',
    displayTitle: 'Live Prayer & Worship III — Strength & Renewal',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 3 of 4',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
  {
    id: 'apostle-prayer-04',
    filename: '04.mp3',
    displayTitle: 'Live Prayer & Worship IV — Evening Rest & Gratitude',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 4 of 4',
    audioPath: null,
    notes: 'Audio coming soon — attach a local file to preview.',
  },
] as const;

export const ALL_MEDIA_CATALOG: readonly MediaCatalogEntry[] = [
  ...APOSTLE_LIVE_PRAYER_CATALOG,
  ...FAVOURITE_SONGS_CATALOG,
] as const;

export interface MediaFolderGuide {
  folder: string;
  publicBase: string;
  purpose: string;
  examples: string;
}

export const MEDIA_LIBRARY_GUIDE: readonly MediaFolderGuide[] = [
  {
    folder: 'public/media/audio/favourite-songs/',
    publicBase: './media/audio/favourite-songs/',
    purpose: 'Eight mood-tagged favourite worship & personal songs (01.mp3–08.mp3).',
    examples: './media/audio/favourite-songs/01.mp3',
  },
  {
    folder: 'public/media/audio/apostle-live-prayer/',
    publicBase: './media/audio/apostle-live-prayer/',
    purpose: 'Four Apostle Ankit Sajwan Live Prayer & Worship recordings (01.mp3–04.mp3).',
    examples: './media/audio/apostle-live-prayer/01.mp3',
  },
  {
    folder: 'public/media/sermons/',
    publicBase: './media/sermons/',
    purpose: 'Optional downloaded sermon audio clips.',
    examples: './media/sermons/study-clip.mp3',
  },
  {
    folder: 'public/media/photos/',
    publicBase: './media/photos/',
    purpose: 'Personal photographs paired with appreciation letters.',
    examples: './media/photos/memory-01.jpg',
  },
] as const;
