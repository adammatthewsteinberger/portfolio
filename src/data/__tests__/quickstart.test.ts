import { describe, expect, it } from 'vitest';
import { INVITATION, INVITATION_CTA, quickstart } from '../quickstart';

describe('quickstart', () => {
  it('is the vibey install guide: one installer, then vibey commands', () => {
    expect(quickstart[0].cmd).toBe(
      'curl -fsSL https://raw.githubusercontent.com/the-vibey-project/vibey/main/scripts/install.sh | sh -s -- --full',
    );
    expect(quickstart[1].cmd).toBe('vibey doctor');
    for (const step of quickstart.slice(1)) {
      expect(step.cmd).toMatch(/^vibey /);
    }
    // Claude Code is the default engine (ADR-0107), so the worker needs no flags. Cursor and
    // Antigravity are retired (ADR-0078) and the engine refuses a config that still names them.
    expect(quickstart.map((step) => step.cmd)).toContain('vibey worker');
    expect(quickstart.map((step) => step.cmd).join(' ')).not.toMatch(/agyloop|cursorloop/);
    // Spending is uncapped by default, so the example project sets a cap.
    expect(quickstart.find((step) => step.cmd.startsWith('vibey new'))?.cmd).toMatch(/--max-cycle-dollars/);
    // Engines ship inside vibey (ADR-0037): nothing installs a *loop on its own.
    expect(quickstart.some((step) => /uv tool install \w+loop/.test(step.cmd))).toBe(false);
    for (const step of quickstart) {
      expect(step.note.length).toBeGreaterThan(10);
      expect(step.cmd).not.toMatch(/adam|hire-adam|matthewsteinberger/i);
    }
  });

  it('invites people to try it', () => {
    expect(INVITATION).toBe('It’s ready for you to try. Give it something small this week, and tell me how it went.');
    expect(INVITATION_CTA).toBe('Try vibey');
  });
});
