/**
 * Folds each run of Feynman and Daniel turns in a Markdown article into one
 * collapsed disclosure. The writing marks a turn as a paragraph that opens
 * with **Feynman:** or **Daniel:**, so the rest of the article stays as it is
 * and only the conversation can be opened and closed.
 */

interface HastText {
  type: 'text';
  value: string;
}

interface HastParent {
  type: 'root' | 'element';
  tagName?: string;
  properties?: Record<string, unknown>;
  children: HastNode[];
}

type HastNode = HastText | HastParent;

const SPEAKER = /^(Feynman|Daniel):/;

const SUMMARY_CLASS =
  'cursor-pointer select-none font-semibold text-[var(--color-accent-blue)] marker:text-[var(--color-accent-blue)]';
const DETAILS_CLASS =
  'dialogue my-6 rounded-lg border border-[var(--color-dark-border)] border-s-2 border-s-[var(--color-accent-blue)] px-4 py-3';

const isBlank = (node: HastNode) => node.type === 'text' && !node.value.trim();

function textOf(node: HastNode): string {
  return node.type === 'text' ? node.value : node.children.map(textOf).join('');
}

/** A turn is a paragraph whose first real child is a bold speaker label. */
function isTurn(node: HastNode): boolean {
  if (node.type !== 'element' || node.tagName !== 'p') return false;
  const first = node.children.find((child) => !isBlank(child));
  return first?.type === 'element' && first.tagName === 'strong' && SPEAKER.test(textOf(first).trim());
}

function disclosure(turns: HastNode[]): HastNode {
  return {
    type: 'element',
    tagName: 'details',
    properties: { className: DETAILS_CLASS },
    children: [
      {
        type: 'element',
        tagName: 'summary',
        properties: { className: SUMMARY_CLASS },
        children: [{ type: 'text', value: 'Feynman and Daniel talk it through' }],
      },
      ...turns,
    ],
  };
}

export default function rehypeDialogue() {
  return (tree: HastParent) => {
    const source = tree.children;
    const next: HastNode[] = [];
    let run: HastNode[] = [];
    let gap: HastNode[] = [];

    const flush = () => {
      if (run.length) next.push(disclosure(run));
      next.push(...gap);
      run = [];
      gap = [];
    };

    for (const node of source) {
      if (isTurn(node)) {
        run.push(node);
        gap = [];
      } else if (run.length && isBlank(node)) {
        gap.push(node);
      } else {
        flush();
        next.push(node);
      }
    }
    flush();
    tree.children = next;
  };
}
