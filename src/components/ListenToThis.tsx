import { audioFor, formatDuration, type AudioCollection } from '@/lib/audio';

interface ListenToThisProps {
  collection: AudioCollection;
  slug: string;
}

/** A narrated version of the page. Renders nothing until the audio exists. */
export default function ListenToThis({ collection, slug }: ListenToThisProps) {
  const audio = audioFor(collection, slug);
  if (!audio) return null;

  return (
    <div className="max-w-2xl mx-auto mb-6 rounded-xl border border-[var(--color-dark-border)] bg-[var(--color-dark-card)] p-4 text-left">
      <p className="mb-2 text-sm font-medium text-[var(--color-text-muted)]">
        Listen ({formatDuration(audio.durationSec)})
      </p>
      <audio controls preload="none" src={audio.url} className="w-full" aria-label="Narrated version of this page" />
    </div>
  );
}
