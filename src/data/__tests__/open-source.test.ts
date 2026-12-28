import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { VIBEY_DISTRIBUTION, openSourcePackages, packageNameList } from '../open-source';

describe('openSourcePackages', () => {
  it('is a well-formed list with unique names, each linking into the one vibey repository', () => {
    expect(openSourcePackages.length).toBeGreaterThan(0);
    const names = openSourcePackages.map((p) => p.name);
    expect(new Set(names).size).toBe(names.length);
    for (const pkg of openSourcePackages) {
      expect(['loop', 'vibey']).toContain(pkg.family);
      expect(pkg.tagline.length).toBeGreaterThan(0);
      expect(pkg.description.length).toBeGreaterThan(0);
      expect(pkg.links.length).toBeGreaterThan(0);
      for (const link of pkg.links) {
        expect(
          link.href.startsWith(`${VIBEY_DISTRIBUTION.repo}/tree/develop/`) ||
            link.href.startsWith(VIBEY_DISTRIBUTION.docs) ||
            [VIBEY_DISTRIBUTION.pypi, VIBEY_DISTRIBUTION.repo].includes(link.href as never),
          `${pkg.name}: ${link.href}`,
        ).toBe(true);
      }
    }
  });

  it('points engines at src/vibey/domain, tools at their docs or plugins, and only vibey at PyPI', () => {
    const source = (name: string) => openSourcePackages.find((p) => p.name === name)!.links[0].href;
    const tree = `${VIBEY_DISTRIBUTION.repo}/tree/develop`;
    expect(source('claudeloop')).toBe(`${tree}/src/vibey/domain/claudeloop`);
    expect(source('codexloop')).toBe(`${tree}/src/vibey/domain/codexloop`);
    // gptossloop and qwenloop are two engines of one local runner (ADR-0064).
    expect(source('gptossloop')).toBe(`${tree}/src/vibey/domain/qwenloop`);
    expect(source('qwenloop')).toBe(`${tree}/src/vibey/domain/qwenloop`);
    expect(source('vibey-gh')).toBe(`${tree}/docs/gh`);
    expect(source('vibey-bootstrap')).toBe(`${tree}/docs/bootstrap`);
    expect(source('vibey-skills')).toBe(`${tree}/plugins`);
    const pypi = openSourcePackages.filter((p) => p.links.some((l) => l.href.startsWith('https://pypi.org/')));
    expect(pypi.map((p) => p.name)).toEqual(['vibey']);
    expect(VIBEY_DISTRIBUTION).toEqual({
      install: 'uv tool install vibey-engine',
      pypi: 'https://pypi.org/project/vibey-engine/',
      repo: 'https://github.com/the-vibey-project/vibey',
      docs: 'https://the-vibey-project.github.io/vibey/main/',
    });
  });

  it('lists the *loop engines before the vibey tooling', () => {
    const families = openSourcePackages.map((p) => p.family);
    const firstVibey = families.indexOf('vibey');
    expect(families.slice(0, firstVibey).every((f) => f === 'loop')).toBe(true);
    expect(families.slice(firstVibey).every((f) => f === 'vibey')).toBe(true);
  });

  it('formats the names as an Oxford-comma list', () => {
    expect(packageNameList()).toMatch(/^claudeloop, .*, and vibey-skills$/);
    expect(packageNameList(openSourcePackages.slice(0, 2))).toBe('claudeloop, and codexloop');
  });
});

// House rule (see src/data/open-source.ts): the site names its packages and
// never counts them. Counts drifted three times in a month; this keeps the
// next one out. Scans the copy surfaces a visitor or crawler actually reads.
const COUNT_PATTERN =
  /\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d+)\s+(?:[\w*-]+\s+){0,3}packages?\b/i;

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '__tests__' || entry.name === 'generated') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|txt)$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

describe('no package counts in site copy', () => {
  const root = process.cwd();
  const files = [
    ...walk(path.join(root, 'src/app')),
    ...walk(path.join(root, 'src/components')),
    ...walk(path.join(root, 'src/data')),
    path.join(root, 'public/llms.txt'),
  ];

  it('scans a meaningful set of files', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it.each(files.map((f) => [path.relative(root, f), f]))('%s states no package count', (_rel, file) => {
    const text = fs.readFileSync(file, 'utf8');
    const hit = text.match(COUNT_PATTERN);
    expect(hit?.[0] ?? null).toBeNull();
  });
});

// Since ADR-0037 the family is one repository and one PyPI distribution;
// the old per-package repositories and PyPI projects 404. None may come back.
// The distribution is `vibey-engine`: pypi.org/project/vibey/ 404s too, even
// though the command it installs is still `vibey` (hence the lookahead).
// ADR-0078 deleted the Cursor and Antigravity runners, and the engine
// refuses a config that still names them. Copy that offers them as current
// engines, or a quickstart that passes them to `--engines`, is wrong.
describe('no retired engines named as current', () => {
  const root = process.cwd();
  const RETIRED_ENGINE = /\b(cursorloop|agyloop)\b|Cursor Agent|Google Antigravity|Antigravity\/Gemini/i;
  const surfaces = [
    ...walk(path.join(root, 'src/app')),
    ...walk(path.join(root, 'src/components')),
    ...walk(path.join(root, 'src/data')),
    path.join(root, 'public/llms.txt'),
    path.join(root, 'README.md'),
    path.join(root, 'src/content/projects/vibey-conductor.md'),
  ];

  it.each(surfaces.map((f) => [path.relative(root, f), f]))('%s names no retired engine', (_rel, file) => {
    const text = fs.readFileSync(file, 'utf8');
    // The AI governance gateway is a different project that really does front Cursor.
    const hit = text
      .split('\n')
      .filter((line) => !/gateway|Grok|Gemini|ai-governance/i.test(line))
      .join('\n')
      .match(RETIRED_ENGINE);
    expect(hit?.[0] ?? null).toBeNull();
  });
});

// ADR-0108 retired the krypton apps, and the source tree moved under src/vibey.
// Copy may name krypton only as dated history: the story page's timeline row.
describe('no retired app or source path named as current', () => {
  const root = process.cwd();
  const RETIRED = /krypton|src\/vibey_(?:runners|tools)\b/i;
  const DATED_HISTORY = /^\s*\{ year: 'Oct 2026',/;
  const surfaces = [
    ...walk(path.join(root, 'src/app')),
    ...walk(path.join(root, 'src/components')),
    ...walk(path.join(root, 'src/data')),
    path.join(root, 'public/llms.txt'),
    path.join(root, 'README.md'),
    path.join(root, 'src/content/projects/vibey-conductor.md'),
  ];

  it.each(surfaces.map((f) => [path.relative(root, f), f]))('%s names no retired app or path', (_rel, file) => {
    const current = fs
      .readFileSync(file, 'utf8')
      .split('\n')
      .filter((line) => !DATED_HISTORY.test(line) && !/ADR-0108 retired/.test(line));
    expect(current.join('\n').match(RETIRED)?.[0] ?? null).toBeNull();
  });
});

describe('no links to retired package homes', () => {
  const root = process.cwd();
  const RETIRED =
    /github\.com\/adammatthewsteinberger\/(claudeloop|codexloop|cursorloop|agyloop|qwenloop|vibey|vibey-gh|vibey-bootstrap|vibey-skills|vibe-engineering-skills|azure-bootstrap)\b|pypi\.org\/(project|user)\/(claudeloop|codexloop|cursorloop|agyloop|qwenloop|vibey-gh|vibey-bootstrap|vibey-skills|azure-bootstrap|adammatthewsteinberger)\b|pypi\.org\/project\/vibey(?![-\w])/;
  const surfaces = [
    ...walk(path.join(root, 'src/app')),
    ...walk(path.join(root, 'src/components')),
    ...walk(path.join(root, 'src/data')),
    path.join(root, 'public/llms.txt'),
    path.join(root, 'README.md'),
  ];

  it.each(surfaces.map((f) => [path.relative(root, f), f]))('%s links to no retired package home', (_rel, file) => {
    const hit = fs.readFileSync(file, 'utf8').match(RETIRED);
    expect(hit?.[0] ?? null).toBeNull();
  });
});
