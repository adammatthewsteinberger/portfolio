import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

const { audioFor } = vi.hoisted(() => ({ audioFor: vi.fn() }));
vi.mock('@/lib/audio', async () => ({
  ...(await vi.importActual<typeof import('@/lib/audio')>('@/lib/audio')),
  audioFor,
}));

import ListenToThis from '../ListenToThis';

describe('ListenToThis', () => {
  it('renders a native audio player with the length', () => {
    audioFor.mockReturnValue({ url: 'https://audio.example/a.mp3', sha256: 'x', durationSec: 600, bytes: 1 });
    const { container } = render(<ListenToThis collection="blog" slug="a" />);

    expect(screen.getByText('Listen (10 min)')).toBeInTheDocument();
    const player = container.querySelector('audio');
    expect(player).toHaveAttribute('src', 'https://audio.example/a.mp3');
    expect(player).toHaveAttribute('preload', 'none');
    expect(player).toHaveAttribute('controls');
  });

  it('renders nothing when the page has no audio', () => {
    audioFor.mockReturnValue(null);
    const { container } = render(<ListenToThis collection="essays" slug="none" />);
    expect(container).toBeEmptyDOMElement();
  });
});
