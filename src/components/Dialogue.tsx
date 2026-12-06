import type { Dialogue as DialogueData } from '@/data/dialogue';

/**
 * A short teaching conversation between Professor Feynman and Daniel.
 * Collapsed by default inside a native disclosure, so a click opens and closes
 * it with no script. Each turn is a list item so a screen reader announces
 * every speaker.
 */
export default function Dialogue({ dialogue, label }: { dialogue: DialogueData; label: string }) {
  return (
    <details className="mt-4 border-s-2 border-[var(--color-accent-blue)] ps-4">
      <summary className="cursor-pointer select-none text-sm font-semibold text-[var(--color-accent-blue)]">
        {label}
      </summary>
      <ul className="list-none pl-0 space-y-2 mt-3 mb-0">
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
    </details>
  );
}
