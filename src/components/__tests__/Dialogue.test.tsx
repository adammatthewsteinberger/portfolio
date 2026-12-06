import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Dialogue from '../Dialogue';
import { dialogueText, teachingText } from '@/data/dialogue';

const sample = [
  { speaker: 'Feynman', line: 'Say it plainly.' },
  { speaker: 'Daniel', line: 'Like a map of a city?' },
] as const;

describe('Dialogue', () => {
  it('starts collapsed under its label and names each speaker', () => {
    const { container } = render(<Dialogue dialogue={[...sample]} label="Azure, explained" />);
    const details = container.querySelector('details') as HTMLDetailsElement;
    expect(details.open).toBe(false);
    expect(screen.getByText('Azure, explained').tagName).toBe('SUMMARY');
    expect(screen.getByText('Feynman:')).toBeInTheDocument();
    expect(screen.getByText('Daniel:')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem', { hidden: true })).toHaveLength(2);
  });

  it('opens and closes with a click on the label', async () => {
    const { container } = render(<Dialogue dialogue={[...sample]} label="Azure, explained" />);
    const details = container.querySelector('details') as HTMLDetailsElement;
    const user = userEvent.setup();
    await user.click(screen.getByText('Azure, explained'));
    expect(details.open).toBe(true);
    await user.click(screen.getByText('Azure, explained'));
    expect(details.open).toBe(false);
  });
});

describe('dialogueText', () => {
  it('joins the turns for the knowledge base', () => {
    expect(dialogueText([...sample])).toBe('Feynman: Say it plainly. Daniel: Like a map of a city?');
  });

  it('is empty when there is no dialogue', () => {
    expect(dialogueText(undefined)).toBe('');
  });
});

describe('teachingText', () => {
  it('introduces the dialogue for the knowledge base', () => {
    expect(teachingText([...sample])).toBe(
      ' A teaching conversation between Professor Feynman and Daniel, a student. Feynman: Say it plainly. Daniel: Like a map of a city?',
    );
  });

  it('is empty when there is none', () => {
    expect(teachingText(undefined)).toBe('');
  });
});
