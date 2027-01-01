/* ==========================================================================
   Media Catalog — GitHub Pages Static Audio Asset Mapping
   IMPORTANT: Placing an entry here does NOT mean the MP3 file has been added
   yet. Drop matching MP3 files inside public/media/audio/<group>/ to enable
   direct playback across the site via the single global audio controller.
   ========================================================================== */

import type { AudioTrackKind } from '../types/sanctuary';

export interface MediaCatalogEntry {
  id: string;
  filename: string;
  displayTitle: string;
  category: 'Favourite Songs' | 'Apostle Ji Live Prayer & Worship';
  kind: AudioTrackKind;
  artistOrSpeaker: string;
  audioPath: string;
  notes: string;
}

export const FAVOURITE_SONGS_CATALOG: readonly MediaCatalogEntry[] = [
  {
    id: 'fav-song-01',
    filename: '01.mp3',
    displayTitle: 'Favourite Song I — Quiet Dawn',
    category: 'Favourite Songs',
    kind: 'worship',
    artistOrSpeaker: 'Editable Display Title · Replace in mediaCatalog.ts',
    audioPath: './media/audio/favourite-songs/01.mp3',
    notes: 'Drop 01.mp3 into public/media/audio/favourite-songs/ or attach a file locally to preview.',
  },
  {
    id: 'fav-song-02',
    filename: '02.mp3',
    displayTitle: 'Favourite Song II — Grace & Stillness',
    category: 'Favourite Songs',
    kind: 'worship',
    artistOrSpeaker: 'Editable Display Title · Replace in mediaCatalog.ts',
    audioPath: './media/audio/favourite-songs/02.mp3',
    notes: 'Drop 02.mp3 into public/media/audio/favourite-songs/ or attach a file locally to preview.',
  },
  {
    id: 'fav-song-03',
    filename: '03.mp3',
    displayTitle: 'Favourite Song III — Steady Anchor',
    category: 'Favourite Songs',
    kind: 'worship',
    artistOrSpeaker: 'Editable Display Title · Replace in mediaCatalog.ts',
    audioPath: './media/audio/favourite-songs/03.mp3',
    notes: 'Drop 03.mp3 into public/media/audio/favourite-songs/ or attach a file locally to preview.',
  },
  {
    id: 'fav-song-04',
    filename: '04.mp3',
    displayTitle: 'Favourite Song IV — Evening Peace',
    category: 'Favourite Songs',
    kind: 'worship',
    artistOrSpeaker: 'Editable Display Title · Replace in mediaCatalog.ts',
    audioPath: './media/audio/favourite-songs/04.mp3',
    notes: 'Drop 04.mp3 into public/media/audio/favourite-songs/ or attach a file locally to preview.',
  },
  {
    id: 'fav-song-05',
    filename: '05.mp3',
    displayTitle: 'Favourite Song V — Thankful Heart',
    category: 'Favourite Songs',
    kind: 'worship',
    artistOrSpeaker: 'Editable Display Title · Replace in mediaCatalog.ts',
    audioPath: './media/audio/favourite-songs/05.mp3',
    notes: 'Drop 05.mp3 into public/media/audio/favourite-songs/ or attach a file locally to preview.',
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
    audioPath: './media/audio/apostle-live-prayer/01.mp3',
    notes: 'Drop 01.mp3 into public/media/audio/apostle-live-prayer/ (file not yet added in repo).',
  },
  {
    id: 'apostle-prayer-02',
    filename: '02.mp3',
    displayTitle: 'Live Prayer & Worship II — Peace Over Anxiety',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 2 of 4',
    audioPath: './media/audio/apostle-live-prayer/02.mp3',
    notes: 'Drop 02.mp3 into public/media/audio/apostle-live-prayer/ (file not yet added in repo).',
  },
  {
    id: 'apostle-prayer-03',
    filename: '03.mp3',
    displayTitle: 'Live Prayer & Worship III — Strength & Renewal',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 3 of 4',
    audioPath: './media/audio/apostle-live-prayer/03.mp3',
    notes: 'Drop 03.mp3 into public/media/audio/apostle-live-prayer/ (file not yet added in repo).',
  },
  {
    id: 'apostle-prayer-04',
    filename: '04.mp3',
    displayTitle: 'Live Prayer & Worship IV — Evening Rest & Gratitude',
    category: 'Apostle Ji Live Prayer & Worship',
    kind: 'prayer-recording',
    artistOrSpeaker: 'Apostle Ankit Sajwan · Recording 4 of 4',
    audioPath: './media/audio/apostle-live-prayer/04.mp3',
    notes: 'Drop 04.mp3 into public/media/audio/apostle-live-prayer/ (file not yet added in repo).',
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
    purpose: 'Five favourite worship & personal songs (01.mp3–05.mp3).',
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
