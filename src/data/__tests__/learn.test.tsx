import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import FooterNav from '@/components/layout/FooterNav';
import { COURSE_ENGINE } from '../open-source';
import { learnChunks, kbSources } from '../kb-sources';
import { LEARN, LEARN_BLURB, LEARN_URL, courseTitleList, courseUrl, learnCourses, learnGroups } from '../learn';

const read = (file: string) => fs.readFileSync(path.join(process.cwd(), file), 'utf8');

describe('Learn with Adam data', () => {
  it('points at the live site, over https, with no trailing slash', () => {
    expect(LEARN_URL).toBe('https://learnwithadam.matthewsteinberger.com');
    expect(LEARN.url).toBe(LEARN_URL);
  });

  it('groups the courses the way the Learn home page does, each group non-empty', () => {
    expect(learnGroups.map((g) => g.id)).toEqual(['faith-and-culture', 'faith-and-technology', 'code-and-ai']);
    for (const group of learnGroups) expect(group.courses.length).toBeGreaterThan(0);
    expect(learnCourses).toHaveLength(learnGroups.flatMap((g) => g.courses).length);
  });

  it('links every course to its own page on the Learn site, with unique slugs', () => {
    const slugs = learnCourses.map((c) => c.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const course of learnCourses) {
      expect(courseUrl(course)).toBe(`${LEARN_URL}/courses/${course.slug}`);
      expect(course.title.length).toBeGreaterThan(0);
      expect(course.source.length).toBeGreaterThan(0);
    }
  });

  it('formats the course titles as an Oxford-comma list', () => {
    expect(courseTitleList()).toMatch(/^Encountering Messiah, .*, and Self-Publishing with AI: Idea to KDP$/);
    expect(courseTitleList(learnGroups[0].courses)).toBe(
      'Encountering Messiah, Engineering Influence, and The Autistic Gospel',
    );
  });

  // The AGENTS.md rule: no price, and no lesson, chapter or essay count, in any
  // copy about Learn. Prices live on the Learn site; counts grow with the courses.
  it('states no price and no lesson, chapter or essay count', () => {
    const copy = [
      ...Object.values(LEARN),
      LEARN_BLURB,
      ...learnGroups.flatMap((g) => [g.title, g.blurb, ...g.courses.flatMap((c) => [c.title, c.source])]),
      COURSE_ENGINE.description,
      ...learnChunks().map((c) => c.text),
    ].join('\n');
    expect(copy).not.toMatch(/\$\s?\d/);
    expect(copy).not.toMatch(/\b\d+\s+(?:short\s+)?(?:lessons?|chapters?|essays?|courses?)\b/i);
    expect(copy).not.toMatch(/\b(?:one hundred|hundred)\s+(?:short\s+)?(?:lessons?|chapters?|essays?)\b/i);
  });
});

describe('the arcadia entry', () => {
  it('lives in the vibey organization, beside the other open-source projects', () => {
    expect(COURSE_ENGINE.repo).toBe('https://github.com/the-vibey-project/arcadia');
    expect(COURSE_ENGINE.quickstart.startsWith(COURSE_ENGINE.repo)).toBe(true);
    expect(COURSE_ENGINE.decisions.startsWith(COURSE_ENGINE.repo)).toBe(true);
    expect(COURSE_ENGINE.site).toBe(LEARN_URL);
  });
});

describe('knowledge base', () => {
  const chunks = learnChunks();

  it('has a Learn chunk and an engine chunk, both in the bot knowledge base', () => {
    expect(chunks.map((c) => c.id)).toEqual(['learn', 'learn-engine']);
    for (const chunk of chunks) expect(kbSources).toContainEqual(chunk);
  });

  it('names the site and every course with its link', () => {
    const text = chunks[0].text;
    expect(text).toContain(LEARN_URL);
    for (const course of learnCourses) {
      expect(text).toContain(course.title);
      expect(text).toContain(courseUrl(course));
    }
    expect(chunks[1].text).toContain(COURSE_ENGINE.repo);
  });
});

describe('public/llms.txt', () => {
  const llms = read('public/llms.txt');

  it('advertises the site, every course by title, and the engine', () => {
    expect(llms).toContain(`](${LEARN_URL})`);
    for (const course of learnCourses) expect(llms).toContain(course.title);
    expect(llms).toContain(COURSE_ENGINE.repo);
  });

  it('links engineering-influence at its home in the vibey organization', () => {
    expect(llms).toContain('https://github.com/the-vibey-project/engineering-influence');
    expect(llms).not.toContain('adammatthewsteinberger/engineering-influence');
  });
});

describe('the footer', () => {
  it('links to Learn with Adam, in a new tab', () => {
    render(<FooterNav />);
    const link = screen.getByRole('link', { name: 'Learn with Adam' });
    expect(link).toHaveAttribute('href', LEARN_URL);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
  });
});
