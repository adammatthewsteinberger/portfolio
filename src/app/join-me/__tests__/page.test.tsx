import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import JoinMePage, { metadata } from '../page';
import { VIBEY, academiaItems, firstRunSteps, governmentClaims, nonprofitClaims, thingsToTry } from '@/data/audiences';
import { quickstart } from '@/data/quickstart';

describe('/join-me', () => {
  it('leads with trying vibey and jumps to the four sections in priority order', () => {
    render(<JoinMePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Try vibey');
    expect(screen.getByText(/came\s+out in December 2026, and one command installs it/i)).toBeInTheDocument();
    expect(screen.getByText(/ready for you to try/i)).toBeInTheDocument();
    const jump = screen.getByRole('navigation', { name: 'Sections on this page' });
    expect(within(jump).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '#developers',
      '#nonprofits',
      '#academia',
      '#governments',
    ]);
    expect(screen.getAllByRole('link', { name: /adam@matthewsteinberger\.com/i })[0]).toHaveAttribute(
      'href',
      'mailto:adam@matthewsteinberger.com',
    );
  });

  it('renders the four sections in order, each labelled by its heading', () => {
    render(<JoinMePage />);
    const sections = ['developers', 'nonprofits', 'academia', 'governments'].map((id) => document.getElementById(id)!);
    for (const section of sections) {
      expect(section).not.toBeNull();
      expect(section.getAttribute('aria-labelledby')).toBe(`${section.id}-heading`);
    }
    expect(sections[0].compareDocumentPosition(sections[1]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(sections[1].compareDocumentPosition(sections[2]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(sections[2].compareDocumentPosition(sections[3]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2s).toEqual(['Run it on your own machine', 'Nonprofits', 'Universities and academia', 'Governments and military']);
  });

  it('gives developers a concrete path: the commands, the first run, and things to try', () => {
    render(<JoinMePage />);
    const developers = document.getElementById('developers')!;
    for (const step of quickstart) expect(within(developers).getByText(step.cmd, { selector: 'pre code' })).toBeInTheDocument();
    for (const step of firstRunSteps) expect(within(developers).getByText(step.title)).toBeInTheDocument();
    for (const idea of thingsToTry) {
      expect(within(developers).getByText(idea.title)).toBeInTheDocument();
      expect(within(developers).getByRole('link', { name: `${idea.source.label} →` })).toHaveAttribute('href', idea.source.href);
    }
    // Inline code in the step copy renders as <code>.
    expect(within(developers).getByText('vibey gates', { selector: 'p code' })).toBeInTheDocument();
  });

  it('says what a run can cost before anyone starts one, and where feedback goes', () => {
    render(<JoinMePage />);
    const developers = document.getElementById('developers')!;
    expect(developers.textContent).toMatch(/spending is uncapped until you set --max-cycle-dollars/);
    expect(within(developers).getByRole('link', { name: 'the current list of limits' })).toHaveAttribute('href', VIBEY.limits);
    expect(within(developers).getByRole('link', { name: 'report a bug' })).toHaveAttribute('href', VIBEY.newIssue);
    expect(within(developers).getByRole('link', { name: 'the contributing guide' })).toHaveAttribute('href', VIBEY.contributing);
  });

  it('states what vibey offers governments, with sources, official channels, and no claimed customers', () => {
    render(<JoinMePage />);
    const gov = document.getElementById('governments')!;
    for (const claim of governmentClaims) {
      expect(within(gov).getByText(claim.title)).toBeInTheDocument();
      expect(within(gov).getAllByRole('link', { name: `${claim.source.label} →` })[0]).toHaveAttribute('href', claim.source.href);
    }
    expect(gov.textContent).toMatch(/claims no government or military customer, contract, clearance, accreditation,\s+or endorsement/);
    expect(gov.textContent).toMatch(/official channels/i);
  });

  it('states what vibey offers nonprofits, with sources, a way to reach me, and no claimed customers or grants', () => {
    render(<JoinMePage />);
    const nonprofits = document.getElementById('nonprofits')!;
    for (const claim of nonprofitClaims) {
      expect(within(nonprofits).getByText(claim.title)).toBeInTheDocument();
      expect(within(nonprofits).getAllByRole('link', { name: `${claim.source.label} →` })[0]).toHaveAttribute('href', claim.source.href);
    }
    expect(within(nonprofits).getAllByRole('link', { name: /adam@matthewsteinberger\.com/i })[0]).toHaveAttribute('href', 'mailto:adam@matthewsteinberger.com');
    expect(nonprofits.textContent).toMatch(/claims no nonprofit customer, partnership, grant, or endorsement/);
    // Inline code in a claim renders as <code>.
    expect(within(nonprofits).getByText('uv tool install vibey-engine').tagName).toBe('CODE');
  });

  it('gives academia the paper, the book, the citation file, and no claimed affiliation', () => {
    render(<JoinMePage />);
    const academia = document.getElementById('academia')!;
    expect(within(academia).getByRole('link', { name: 'The paper (PDF)' })).toHaveAttribute('href', 'https://the-vibey-project.github.io/vibey/main/paper.pdf');
    expect(within(academia).getByRole('link', { name: 'The paper (HTML)' })).toHaveAttribute('href', 'https://the-vibey-project.github.io/vibey/main/paper/');
    expect(within(academia).getByRole('link', { name: 'The book (PDF)' })).toHaveAttribute('href', 'https://the-vibey-project.github.io/vibey/main/book.pdf');
    for (const item of academiaItems) expect(within(academia).getByText(item.title)).toBeInTheDocument();
    expect(academia.textContent).toMatch(/claims no institutional affiliation or endorsement/);
  });

  it('opens every external link safely in a new tab', () => {
    render(<JoinMePage />);
    for (const a of Array.from(document.querySelectorAll('a[target="_blank"]'))) {
      expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    }
  });

  // Hiring is the sixth track: /join-me carries no résumé or availability copy of its
  // own and points to /hire-me once, in the footer, after all four audiences.
  it('never states a package count, keeps hiring copy on /hire-me, and is self-canonical', () => {
    render(<JoinMePage />);
    expect(document.body.textContent).not.toMatch(/\b(seven|eight|nine)\s+packages/i);
    expect(document.body.textContent).not.toMatch(/résumé|available (from|now|for)/i);
    const hire = document.querySelectorAll('a[href="/hire-me"]');
    expect(hire).toHaveLength(1);
    const governments = document.getElementById('governments') as HTMLElement;
    expect(governments.compareDocumentPosition(hire[0]) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(governments.contains(hire[0])).toBe(false);
    expect(metadata.alternates?.canonical).toBe('/join-me');
    expect(metadata.title).toBe('Try vibey: A Free AI Principal Software Engineer');
  });
});
