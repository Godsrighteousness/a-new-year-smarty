/* ==========================================================================
   Media Library Directory Map
   Drop local files inside public/media/<folder>/ and reference them as ./media/...
   ========================================================================== */

export interface MediaFolderGuide {
  folder: string;
  publicBase: string;
  purpose: string;
  examples: string;
}

export const MEDIA_LIBRARY_GUIDE: readonly MediaFolderGuide[] = [
  {
    folder: 'public/media/music/',
    publicBase: './media/music/',
    purpose: 'Worship MP3 / M4A / WAV songs for the Worship Room playlist.',
    examples: './media/music/stillness.mp3',
  },
  {
    folder: 'public/media/prayers/',
    publicBase: './media/prayers/',
    purpose: 'The three Apostle Ankit Sajwan prayer audio recordings.',
    examples: './media/prayers/prayer-recording-1.mp3',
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
  {
    folder: 'public/media/videos/',
    publicBase: './media/videos/',
    purpose: 'Future local video keepsakes or reflections.',
    examples: './media/videos/new-year-note.mp4',
  },
] as const;
