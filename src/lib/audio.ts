import manifest from '@/data/audio-manifest.json';

/**
 * Narrated audio for the writing section. The manifest is written by
 * scripts/tts/generate.py and lists only items that exist, so a page shows a
 * player exactly when its audio does.
 */
export type AudioCollection = 'blog' | 'articles' | 'essays';

export interface AudioEntry {
  url: string;
  sha256: string;
  durationSec: number;
  bytes: number;
}

const entries = manifest as Record<string, AudioEntry>;

export function audioFor(collection: AudioCollection, slug: string): AudioEntry | null {
  return entries[`${collection}/${slug}`] ?? null;
}

/** "45 sec" under a minute, otherwise whole minutes: "12 min". */
export function formatDuration(durationSec: number): string {
  if (durationSec < 60) return `${durationSec} sec`;
  return `${Math.round(durationSec / 60)} min`;
}
