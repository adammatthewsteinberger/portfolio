import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// The house voice (docs/voice.md) has two rules a machine can check:
//
//   1. No em dash and no en dash anywhere in copy, comments included.
//   2. No contrast framing: the page says what a thing is, and never defines
//      it by what it is not ("isn't X, it's Y", "not just X but Y",
//      "X, not Y", "rather than").
//
// Register, analogy, and the Feynman and Daniel dialogues are craft, not
// checks, and live in docs/voice.md.
//
// The guard reads every copy surface a visitor, a crawler, or the chat bot's
// knowledge base can reach, the same set as no-client-seeking.test.ts. The
// Markdown collections are switched on one at a time as each is rewritten.

const root = process.cwd();

function walk(dir: string, match: RegExp, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '__tests__' || entry.name === 'generated') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, match, out);
    else if (match.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

const rel = (file: string) => path.relative(root, file);

const codeSurfaces = [
  ...['src/app', 'src/components', 'src/data', 'src/lib', 'src/hooks'].flatMap((dir) =>
    walk(path.join(root, dir), /\.tsx?$/),
  ),
  path.join(root, 'public/llms.txt'),
  path.join(root, 'README.md'),
].map(rel);

/** Markdown collections, each switched on once its rewrite has landed. */
const collections: Record<string, { files: string[]; enabled: boolean }> = {
  blog: { files: walk(path.join(root, 'src/content/blog'), /\.md$/).map(rel), enabled: true },
  articles: { files: walk(path.join(root, 'src/content/articles'), /\.md$/).map(rel), enabled: true },
  projects: { files: walk(path.join(root, 'src/content/projects'), /\.md$/).map(rel), enabled: true },
  essays: { files: walk(path.join(root, 'src/content/essays'), /\.md$/).map(rel), enabled: true },
  // The ministry articles (Humbleberger) and their Hebrew twins. The English files are rewritten to the
  // register; the Hebrew twins only need to avoid the dash, since the contrast patterns are English.
  writingArticles: { files: walk(path.join(root, 'src/content/writing-articles'), /\.md$/).map(rel).filter((f) => !f.includes('/he/')), enabled: true },
  writingArticlesHe: { files: walk(path.join(root, 'src/content/writing-articles/he'), /\.md$/).map(rel), enabled: true },
};

const DASH = /[—–]/;

/** Contrast framing, in the shapes it takes. Apostrophes are normalised first. */
const CONTRAST: Array<[string, RegExp]> = [
  ["isn't X, it's Y", /\b(?:is|are|was|were|does|do|did|has|have|can|will|would|should)(?:n't| not)\b[^.!?\n]{0,120}[,;]\s+(?:it|that|this|they|he|she|we|there)(?:'s| is| are)\b/i],
  ["it's not X, it's Y", /\b(?:it|this|that|they|he|she|we)'s not\b[^.!?\n]{0,120}[,;]\s+(?:it|that|this|they)'/i],
  ['not just / only / merely X', /\bnot (?:just|only|merely|simply)\b/i],
  ['not X but Y', /\bnot\b[^.!?\n]{1,80},?\s+but\b/i],
  ['rather than', /\brather than\b/i],
  ['X, not Y', /,\s+not\s+[a-z]/i],
];

/** HTML entities and curly or escaped apostrophes, folded to a plain one. */
const normalise = (text: string) =>
  text.replace(/&apos;|&rsquo;|&#39;|\\'|[’‘]/g, "'");

/** Drop fenced code, which may quote anything. */
function withoutFences(text: string): string {
  let inFence = false;
  return text
    .split('\n')
    .filter((line) => {
      if (/^\s*```/.test(line)) {
        inFence = !inFence;
        return false;
      }
      return !inFence;
    })
    .join('\n');
}

function violations(text: string): string[] {
  const found: string[] = [];
  if (DASH.test(text)) found.push('an em or en dash');
  const plain = normalise(text);
  for (const [label, pattern] of CONTRAST) {
    const hit = plain.match(pattern);
    if (hit) found.push(`${label}: "${hit[0].slice(0, 80)}"`);
  }
  return found;
}

describe('the voice guard recognises what it bans', () => {
  it.each([
    ['an em dash', 'It works — quietly.'],
    ['an en dash', 'Years 2013–2015.'],
    ["isn't X, it's Y", "The win isn't the reconciler, it's the audit trail."],
    ["isn't X, it's Y (JSX apostrophe)", 'The win isn&apos;t speed, it&apos;s trust.'],
    ["it's not X, it's Y", "It's not a demo; it's a platform."],
    ['not just X but Y', 'Not just demos but production systems.'],
    ['not only', 'It is not only fast.'],
    ['not X but Y', 'This is not a toy but a tool.'],
    ['rather than', 'Pay once rather than monthly.'],
    ['X, not Y', 'The goal is a system a junior can own, not a hero.'],
  ])('flags %s', (_label, sample) => {
    expect(violations(sample).length).toBeGreaterThan(0);
  });

  it.each([
    'Ranges use a hyphen: 2013-2015.',
    'The ledger is append-only, and every approval is recorded.',
    'Use the local engine instead of the paid one.',
    'Nothing here is a promise about the future.',
    "He didn't know the answer, so he asked.",
    'Do not commit secrets.',
  ])('passes %s', (sample) => {
    expect(violations(sample)).toEqual([]);
  });
});

describe('house voice on the code surfaces', () => {
  it('scans a meaningful set of surfaces', () => {
    expect(codeSurfaces.length).toBeGreaterThan(40);
    expect(codeSurfaces).toContain('src/app/story/page.tsx');
    expect(codeSurfaces).toContain('src/data/kb-sources.ts');
    expect(codeSurfaces).toContain('public/llms.txt');
    expect(codeSurfaces).toContain('README.md');
  });

  it.each(codeSurfaces.map((f) => [f]))('%s keeps the house voice', (file) => {
    const text = fs.readFileSync(path.join(root, file), 'utf8');
    expect(violations(text), file).toEqual([]);
  });
});

describe('house voice on the Markdown collections', () => {
  it('finds every collection', () => {
    expect(collections.blog.files.length).toBeGreaterThan(100);
    expect(collections.articles.files.length).toBe(33);
    expect(collections.projects.files.length).toBeGreaterThan(15);
    expect(collections.essays.files.length).toBeGreaterThan(90);
    expect(collections.writingArticles.files.length).toBe(64);
    expect(collections.writingArticlesHe.files.length).toBe(64);
  });

  for (const [name, { files, enabled }] of Object.entries(collections)) {
    const rows = files.map((f) => [f]);
    const run = enabled ? it.each(rows) : it.skip.each(rows);
    run(`${name}: %s keeps the house voice`, (file) => {
      const text = withoutFences(fs.readFileSync(path.join(root, file), 'utf8'));
      expect(violations(text), file).toEqual([]);
    });
  }
});
