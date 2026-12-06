import { render } from '@testing-library/react';
import ReactMarkdown from 'react-markdown';
import { describe, expect, it } from 'vitest';
import rehypeDialogue from '../rehypeDialogue';

const view = (markdown: string) =>
  render(<ReactMarkdown rehypePlugins={[rehypeDialogue]}>{markdown}</ReactMarkdown>).container;

describe('rehypeDialogue', () => {
  it('folds a run of turns into one collapsed disclosure and leaves the prose alone', () => {
    const container = view(
      [
        'Before.',
        '',
        '**Feynman:** Say it plainly.',
        '',
        '**Daniel:** Like a map?',
        '',
        '**Feynman:** Yes.',
        '',
        'After.',
      ].join('\n'),
    );
    const details = container.querySelectorAll('details');
    expect(details).toHaveLength(1);
    expect(details[0].open).toBe(false);
    expect(details[0].querySelector('summary')?.textContent).toBe('Feynman and Daniel talk it through');
    expect(details[0].querySelectorAll('p')).toHaveLength(3);
    expect(container.querySelectorAll('p')).toHaveLength(5);
    expect(container.firstElementChild?.tagName).toBe('P');
    expect(container.lastElementChild?.textContent).toBe('After.');
  });

  it('makes a separate disclosure for each conversation', () => {
    const container = view(['**Feynman:** One.', '', 'Between.', '', '**Daniel:** Two.'].join('\n'));
    expect(container.querySelectorAll('details')).toHaveLength(2);
  });

  it('ignores paragraphs that only mention a speaker', () => {
    const container = view(
      [
        'Feynman: not bold.',
        '',
        '**Someone:** else.',
        '',
        '**Feynman** without a colon.',
        '',
        '> **Feynman:** quoted',
      ].join('\n'),
    );
    expect(container.querySelectorAll('details')).toHaveLength(0);
  });

  it('reads a speaker label through nested emphasis', () => {
    const container = view('**_Feynman:_** Nested.');
    expect(container.querySelectorAll('details')).toHaveLength(1);
  });
});
