import type { Dialogue as DialogueData } from '@/data/dialogue';

/**
 * A short teaching conversation between Professor Feynman and Daniel.
 * Rendered as a labelled list so a screen reader announces each speaker.
 */
export default function Dialogue({ dialogue, label }: { dialogue: DialogueData; label: string }) {
  return (
    <section aria-label={label} className="mt-4 border-l-2 border-[var(--color-accent-blue)] pl-4">
      <ul className="list-none pl-0 space-y-2 mb-0">
        {dialogue.map(({ speaker, line }, i) => (
          <li key={i} className="text-sm text-[var(--color-text-muted)]">
            <span
              className={`font-semibold mr-1 ${
                speaker === 'Feynman' ? 'text-[var(--color-accent-blue)]' : 'text-[var(--color-text-primary)]'
              }`}
            >
              {speaker}:
            </span>
            {line}
          </li>
        ))}
      </ul>
    </section>
  );
}
