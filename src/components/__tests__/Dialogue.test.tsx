import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Dialogue from '../Dialogue';
import { dialogueText, teachingText } from '@/data/dialogue';

const sample = [
  { speaker: 'Feynman', line: 'Say it plainly.' },
  { speaker: 'Daniel', line: 'Like a map of a city?' },
] as const;

describe('Dialogue', () => {
  it('labels the region and names each speaker', () => {
    render(<Dialogue dialogue={[...sample]} label="Azure, explained" />);
    expect(screen.getByRole('region', { name: 'Azure, explained' })).toBeInTheDocument();
    expect(screen.getByText('Feynman:')).toBeInTheDocument();
    expect(screen.getByText('Daniel:')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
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
