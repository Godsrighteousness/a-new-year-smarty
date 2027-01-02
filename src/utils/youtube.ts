/* ==========================================================================
   YouTube URL Validation & Timestamp Embed Builder
   ========================================================================== */

const YOUTUBE_ID_PATTERN = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Parses timestamps formatted as seconds ("95"), "mm:ss" ("1:35"), or "hh:mm:ss".
 */
export function parseTimeToSeconds(input: string): number | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }
  if (/^\d+$/.test(trimmed)) {
    return Number(trimmed);
  }
  const parts = trimmed.split(':').map((part) => Number(part));
  if (parts.some((num) => Number.isNaN(num) || num < 0)) {
    return null;
  }
  if (parts.length === 2) {
    return parts[0]! * 60 + parts[1]!;
  }
  if (parts.length === 3) {
    return parts[0]! * 3600 + parts[1]! * 60 + parts[2]!;
  }
  return null;
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const candidate = parsed.pathname.slice(1).split('/')[0] ?? '';
      return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = parsed.searchParams.get('v') ?? '';
      if (YOUTUBE_ID_PATTERN.test(vParam)) {
        return vParam;
      }

      const segments = parsed.pathname.split('/').filter(Boolean);
      const markerIndex = segments.findIndex((seg) => seg === 'embed' || seg === 'shorts' || seg === 'live');
      if (markerIndex !== -1) {
        const candidate = segments[markerIndex + 1] ?? '';
        return YOUTUBE_ID_PATTERN.test(candidate) ? candidate : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function buildYouTubeEmbedUrl(
  rawUrl: string,
  startTime: string,
  endTime: string,
): string | null {
  const videoId = extractYouTubeVideoId(rawUrl);
  if (!videoId) {
    return null;
  }

  const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
  const startSec = parseTimeToSeconds(startTime);
  const endSec = parseTimeToSeconds(endTime);

  if (startSec !== null) {
    params.set('start', String(startSec));
  }
  if (endSec !== null && (startSec === null || endSec > startSec)) {
    params.set('end', String(endSec));
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function buildYouTubeClipEmbedUrl(
  videoId: string,
  startSeconds?: number,
  endSeconds?: number,
): string | null {
  const cleanId = videoId.trim();
  if (!YOUTUBE_ID_PATTERN.test(cleanId)) {
    return null;
  }

  const params = new URLSearchParams({ rel: '0', modestbranding: '1' });
  if (typeof startSeconds === 'number' && Number.isFinite(startSeconds) && startSeconds >= 0) {
    params.set('start', String(Math.floor(startSeconds)));
  }
  if (
    typeof endSeconds === 'number' &&
    Number.isFinite(endSeconds) &&
    (typeof startSeconds !== 'number' || endSeconds > startSeconds)
  ) {
    params.set('end', String(Math.floor(endSeconds)));
  }

  return `https://www.youtube-nocookie.com/embed/${cleanId}?${params.toString()}`;
}
