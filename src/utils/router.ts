import type { NavGroupKey, RouteDefinition, RouteId } from '../types/sanctuary';

export interface NavGroupMeta {
  key: NavGroupKey;
  label: string;
}

export const NAV_GROUPS: readonly NavGroupMeta[] = [
  { key: 'story', label: 'Home & Our Story' },
  { key: 'faith', label: 'Faith & Prayer' },
  { key: 'daily', label: 'Daily Life' },
  { key: 'sanctuary', label: 'Media & Sanctuary' },
] as const;

export const SANCTUARY_ROUTES: readonly RouteDefinition[] = [
  // Home & Our Story
  {
    id: 'welcome',
    path: '#/',
    label: 'Welcome',
    shortLabel: 'Welcome',
    eyebrow: 'A quiet beginning',
    group: 'story',
    atmosphere: 'midnight',
    description: 'Night sky, signature sunflower, golden star, countdown, and opening Scripture.',
  },
  {
    id: 'friendship',
    path: '#/friendship',
    label: 'Our Bond',
    shortLabel: 'Our Bond',
    eyebrow: 'Gratitude & friendship',
    group: 'story',
    atmosphere: 'rose',
    description: 'A heartfelt main letter and small notes celebrating our friendship.',
  },
  {
    id: 'letters',
    path: '#/letters',
    label: 'Appreciation Letters',
    shortLabel: 'Letters',
    eyebrow: 'Kept on warm paper',
    group: 'story',
    atmosphere: 'rose',
    description: 'Curated appreciation letters, two dedicated friendship notes, and twelve monthly letters for 2027.',
  },
  {
    id: 'memories',
    path: '#/memories',
    label: 'Memory Gallery',
    shortLabel: 'Memories',
    eyebrow: 'Photos & moments',
    group: 'story',
    atmosphere: 'ivory',
    description: 'Attach and keep real photographs and captions in your own private album.',
  },
  {
    id: 'cared-for',
    path: '#/cared-for',
    label: 'You Are Cared For',
    shortLabel: 'Cared For',
    eyebrow: 'Gentle check-ins',
    group: 'story',
    atmosphere: 'forest',
    description: 'Quiet reminders to eat, drink water, rest, and be kind to yourself.',
  },

  // Faith & Prayer
  {
    id: 'heavy-heart',
    path: '#/heavy-heart',
    label: 'Refuge',
    shortLabel: 'Refuge',
    eyebrow: 'Whenever your heart feels heavy',
    group: 'faith',
    atmosphere: 'forest',
    description: 'Sixteen atmospheric Scripture refuges with personal notes for hard days.',
  },
  {
    id: 'open-when',
    path: '#/open-when',
    label: 'Open When',
    shortLabel: 'Open When',
    eyebrow: 'Fifteen heartfelt letters',
    group: 'faith',
    atmosphere: 'ivory',
    description: 'Warm, personal biblical letters opened for specific moments.',
  },
  {
    id: 'prayer-jar',
    path: '#/prayer-jar',
    label: 'Prayer Jar',
    shortLabel: 'Prayer Jar',
    eyebrow: 'Sixty quiet prayers',
    group: 'faith',
    atmosphere: 'gold',
    description: 'Draw a prayer by season or browse all sixty categorized original entries.',
  },
  {
    id: 'declarations',
    path: '#/declarations',
    label: 'Declaration Book',
    shortLabel: 'Declarations',
    eyebrow: 'Agreement with God’s Word',
    group: 'faith',
    atmosphere: 'gold',
    description: 'Seven NKJV-referenced declaration sections plus the Promises of God Scripture reading library.',
  },
  {
    id: 'rooted',
    path: '#/rooted',
    label: 'Rooted in Christ',
    shortLabel: 'Rooted',
    eyebrow: 'Anchored in grace',
    group: 'faith',
    atmosphere: 'forest',
    description: 'Nine Gospel foundations on grace, righteousness, identity, and finished work.',
  },
  {
    id: 'thirty-days',
    path: '#/thirty-days',
    label: 'Thirty Days With God',
    shortLabel: '30 Days',
    eyebrow: 'Daily devotional journey',
    group: 'faith',
    atmosphere: 'ivory',
    description: 'An unhurried thirty-day Bible reading and personal reflection companion.',
  },
  {
    id: 'truth',
    path: '#/truth',
    label: 'Truth Sets Us Free',
    shortLabel: 'Truth',
    eyebrow: 'Clarity over lies',
    group: 'faith',
    atmosphere: 'navy',
    description: 'Replacing shame, fear, and comparison with contextual Gospel truth.',
  },

  // Daily Life
  {
    id: 'planner',
    path: '#/planner',
    label: 'Daily Planner',
    shortLabel: 'Planner',
    eyebrow: 'A gentle daily companion',
    group: 'daily',
    atmosphere: 'navy',
    description: 'Five pinned anchors, daily categories, water tracker, and gentle progress.',
  },
  {
    id: 'goals',
    path: '#/goals',
    label: 'Dreams & Goal Maker',
    shortLabel: 'Goals',
    eyebrow: 'Looking ahead with hope',
    group: 'daily',
    atmosphere: 'gold',
    description: 'Shape meaningful dreams, milestones, and weekly goals without pressure.',
  },
  {
    id: 'journals',
    path: '#/journals',
    label: 'Personal Journals',
    shortLabel: 'Journals',
    eyebrow: 'Private pages',
    group: 'daily',
    atmosphere: 'ivory',
    description: 'Daily, gratitude, prayer, answered prayers, and sermon reflections with PDF export.',
  },

  // Media & Sanctuary
  {
    id: 'sermons',
    path: '#/sermons',
    label: 'Sermon Library',
    shortLabel: 'Sermons',
    eyebrow: 'Apostle Ankit Sajwan',
    group: 'sanctuary',
    atmosphere: 'navy',
    description: 'Curated YouTube sermons, Shorts, timestamped clips, NKJV references, and study notes.',
  },
  {
    id: 'worship',
    path: '#/worship',
    label: 'Worship Room',
    shortLabel: 'Worship',
    eyebrow: 'Still melodies & prayer',
    group: 'sanctuary',
    atmosphere: 'rose',
    description: 'Centralized worship songs and four Apostle Ji live prayer & worship recordings.',
  },
  {
    id: 'vault',
    path: '#/vault',
    label: 'Favourite Vault',
    shortLabel: 'Vault',
    eyebrow: 'Kept close to heart',
    group: 'sanctuary',
    atmosphere: 'rose',
    description: 'All your saved favorite letters, prayers, Open When cards, and songs.',
  },
  {
    id: 'quiet-room',
    path: '#/quiet-room',
    label: 'Quiet Room',
    shortLabel: 'Quiet Room',
    eyebrow: 'Be still & rest',
    group: 'sanctuary',
    atmosphere: 'lavender',
    description: 'Twelve full devotionals, quiet timer, breathing guide, and closing blessing.',
  },
] as const;

const ROUTE_IDS = new Set<string>(SANCTUARY_ROUTES.map((route) => route.id));

export function parseHashRoute(hash: string): RouteId {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0]?.trim().toLowerCase() ?? '';
  if (!cleaned || cleaned === 'welcome') {
    return 'welcome';
  }
  return ROUTE_IDS.has(cleaned) ? (cleaned as RouteId) : 'welcome';
}

export function navigateToRoute(routeId: RouteId): void {
  const target = routeId === 'welcome' ? '#/' : `#/${routeId}`;
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
}
