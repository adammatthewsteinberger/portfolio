import { describe, expect, it, vi } from 'vitest';

vi.mock('@/data/audio-manifest.json', () => ({
  default: {
    'blog/hello': { url: 'https://audio.example/blog/hello.mp3', sha256: 'abc', durationSec: 725, bytes: 1000 },
  },
}));

import { audioFor, formatDuration } from '../audio';

describe('audioFor', () => {
  it('returns the entry for a collection and slug', () => {
    expect(audioFor('blog', 'hello')?.url).toBe('https://audio.example/blog/hello.mp3');
  });

  it('returns null when no audio exists', () => {
    expect(audioFor('essays', 'hello')).toBeNull();
  });
});

describe('formatDuration', () => {
  it('reads seconds under a minute', () => {
    expect(formatDuration(45)).toBe('45 sec');
  });

  it('rounds to whole minutes', () => {
    expect(formatDuration(725)).toBe('12 min');
  });
});
