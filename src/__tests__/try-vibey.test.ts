import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

// vibey has shipped a stable release, so the site invites developers to run
// it. This guard keeps the older copy from coming back: recruiting volunteers
// to build it, or describing it as unfinished. Contributing is still welcome;
// /join-me links vibey's own contributing guide once, after the trying.

const root = process.cwd();

function walk(dir: string, match: RegExp, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '__tests__' || entry.name === 'generated') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, match, out);
    else if (match.test(entry.name)) out.push(full);
  }
  return out;
}

const surfaces = [
  ...['src/app', 'src/components', 'src/data', 'src/lib'].flatMap((dir) => walk(path.join(root, dir), /\.tsx?$/)),
  path.join(root, 'src/content/projects/vibey-conductor.md'),
  path.join(root, 'public/llms.txt'),
  path.join(root, 'README.md'),
].map((file) => path.relative(root, file));

const RECRUITING =
  /help(?:ing)? (?:me )?build (?:vibey|it)\b|looking for developers|contributors (?:are )?welcome|volunteers in albany|use every hand|where (?:to help|help matters)|what (?:it|vibey) does not do yet/i;

/** Join wrapped JSX and prose lines, so a phrase split across two lines still counts. */
const oneLine = (text: string) => text.replace(/&apos;|’/g, "'").replace(/\s+/g, ' ');

describe('the site invites people to try vibey', () => {
  it('recognises the copy it bans', () => {
    for (const phrase of ['Help build vibey', "I'm looking for developers to help build it", 'CONTRIBUTORS WELCOME', 'What it does not do yet']) {
      expect(phrase).toMatch(RECRUITING);
    }
    expect('Try vibey on your own machine').not.toMatch(RECRUITING);
  });

  it.each(surfaces)('%s does not recruit volunteers or call vibey unfinished', (file) => {
    expect(oneLine(fs.readFileSync(path.join(root, file), 'utf8')).match(RECRUITING)?.[0]).toBeUndefined();
  });
});
