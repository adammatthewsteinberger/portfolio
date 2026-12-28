import { describe, expect, it } from 'vitest';
import { VIBEY, academiaItems, audiences, firstRunSteps, governmentClaims, nonprofitClaims, thingsToTry } from '../audiences';

describe('audiences', () => {
  it('are developers, then nonprofits, then universities and academia, then governments and military', () => {
    expect(audiences.map((a) => a.id)).toEqual(['developers', 'nonprofits', 'academia', 'governments']);
    expect(audiences.map((a) => a.title)).toEqual(['Developers', 'Nonprofits', 'Universities and academia', 'Governments and military']);
    for (const audience of audiences) {
      expect(audience.href).toBe(`/join-me#${audience.id}`);
      expect(audience.summary.length).toBeGreaterThan(40);
      expect(audience.cta.length).toBeGreaterThan(0);
    }
    expect(audiences[0].summary).toMatch(/install it with one command/i);
  });
});

describe('the developer path', () => {
  it('walks through a first run: the questions, the build, the decision', () => {
    expect(firstRunSteps.map((s) => s.title)).toEqual([
      'It questions you first',
      'It builds while you do something else',
      'You decide on the result',
    ]);
    const body = firstRunSteps.map((s) => s.body).join(' ');
    // Building starts only when a person accepts the specification, and deploying is opt-in.
    expect(body).toMatch(/Building starts when you run `vibey design accept <project-id>`/);
    expect(body).toMatch(/your main branch is left alone/);
    expect(body).toMatch(/Nothing is deployed unless you opt in/);
  });

  it('offers things to try, each linked to the guide that covers it', () => {
    expect(thingsToTry.length).toBeGreaterThan(3);
    for (const idea of thingsToTry) {
      expect(idea.body.length).toBeGreaterThan(60);
      expect(idea.source.href.startsWith(VIBEY.repo) || idea.source.href.startsWith(VIBEY.docs)).toBe(true);
    }
    // The local engine is opt-in and weaker, and the card says so.
    expect(thingsToTry.find((idea) => /local model/i.test(idea.title))?.body).toMatch(/slower and weaker/);
  });
});

describe('claims', () => {
  const all = [...nonprofitClaims, ...governmentClaims, ...academiaItems];

  it('every claim cites a source in the vibey repository or on its docs site', () => {
    for (const claim of all) {
      expect(claim.body.length).toBeGreaterThan(60);
      expect(claim.source.href.startsWith(VIBEY.repo) || claim.source.href.startsWith(VIBEY.docs)).toBe(true);
    }
  });

  it('never claims a customer, contract, clearance, accreditation, endorsement, or affiliation', () => {
    const text = all.map((c) => `${c.title} ${c.body}`).join(' ');
    expect(text).not.toMatch(/\b(customers?|contracts?|clearances?|accredit\w*|endorse\w*|affiliat\w*|partnered with|trusted by|used by|deployed (at|by|in))\b/i);
  });

  it('tells nonprofits about license, cost ceiling, hardware, audit, approval, and docs, all from the repository', () => {
    expect(nonprofitClaims.map((c) => c.title)).toEqual([
      'Nothing to subscribe to',
      'A bill you can cap',
      'Runs on hardware you choose',
      'A record you can show a board or a funder',
      'Your people decide what ships',
      'Documentation the next volunteer can read',
      'Try it on a real project',
    ]);
    const text = nonprofitClaims.map((c) => c.body).join(' ');
    expect(text).toMatch(/MIT licensed/);
    // Spending is uncapped until someone sets a cap, and the page says so.
    expect(text).toMatch(/uncapped until you set a cap/);
    expect(text).toMatch(/--max-cycle-dollars/);
    // No dollar figure, discount, or savings claim: the repository shows none.
    expect(text).not.toMatch(/[$€£]\s?\d|\bsav(e|es|ing|ings)\b|\bfree of charge\b|\bdiscount/i);
  });

  it('states what the local path covers without overclaiming', () => {
    const sovereign = governmentClaims[0];
    const nonprofitSpend = nonprofitClaims[1];
    expect(nonprofitSpend.body).not.toMatch(/(runs|operates|works) (fully|entirely|completely) (locally|offline)|air-gapped/i);
    // The local engine is opt-in (ADR-0107); switched on, it covers design, decomposition, and build.
    expect(sovereign.body).toMatch(/decomposition/);
    expect(sovereign.body).toMatch(/gptossloop/);
    expect(sovereign.body).not.toMatch(/issue #115|still open/i);
    // The default is a paid cloud engine and design research uses the web: the page must say both.
    expect(sovereign.body).toMatch(/By default vibey builds with the Claude Code CLI/);
    expect(sovereign.body).toMatch(/still searches the web/);
    expect(sovereign.body).not.toMatch(/(runs|operates|works) (fully|entirely|completely) (locally|offline)|air-gapped/i);
  });

  it('never claims an SBOM, which vibey does not publish', () => {
    expect(all.map((c) => c.body).join(' ')).not.toMatch(/SBOM|software bill of materials/i);
  });

  it('uses the paper and book as published', () => {
    expect(VIBEY.paperHtml).toBe('https://the-vibey-project.github.io/vibey/main/paper/');
    expect(VIBEY.paperPdf).toBe('https://the-vibey-project.github.io/vibey/main/paper.pdf');
    expect(VIBEY.bookPdf).toBe('https://the-vibey-project.github.io/vibey/main/book.pdf');
  });

  it('teaches each first-run step with a Feynman and Daniel dialogue of 6 to 10 turns', () => {
    for (const step of firstRunSteps) {
      const turns = step.dialogue;
      expect(turns.length).toBeGreaterThanOrEqual(6);
      expect(turns.length).toBeLessThanOrEqual(10);
      expect(turns[0].speaker).toBe('Feynman');
      expect(turns[turns.length - 1].speaker).toBe('Feynman');
      turns.forEach((turn, i) => expect(turn.speaker).toBe(i % 2 === 0 ? 'Feynman' : 'Daniel'));
    }
  });
});
