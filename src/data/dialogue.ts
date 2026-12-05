/**
 * A teaching dialogue between Professor Feynman and Daniel, a student
 * (docs/voice.md, "Teaching dialogues"). The data files carry the lines, the
 * Dialogue component renders them, and the knowledge base reads them through
 * dialogueText(), so a page and the chat bot say the same thing.
 */
export type Speaker = 'Feynman' | 'Daniel';

export interface DialogueLine {
  speaker: Speaker;
  line: string;
}

export type Dialogue = DialogueLine[];

/** The dialogue as plain text, one "Speaker: line" sentence group per turn. */
export function dialogueText(dialogue: Dialogue | undefined): string {
  return dialogue ? dialogue.map(({ speaker, line }) => `${speaker}: ${line}`).join(' ') : '';
}

/** The dialogue introduced for the knowledge base, with a leading space, or nothing when there is none. */
export function teachingText(dialogue: Dialogue | undefined): string {
  return dialogue ? ` A teaching conversation between Professor Feynman and Daniel, a student. ${dialogueText(dialogue)}` : '';
}
