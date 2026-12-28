/**
 * The path from nothing to a first project, lifted from vibey's own guides
 * (docs/guides/install.md and docs/guides/say-it-in-one-sentence.md) and kept
 * generic on purpose: nothing here is tailored to this site or to any customer.
 * Rendered on the homepage and on /join-me.
 */
export interface QuickstartStep {
  cmd: string;
  note: string;
}

export const quickstart: QuickstartStep[] = [
  { cmd: 'curl -fsSL https://raw.githubusercontent.com/the-vibey-project/vibey/main/scripts/install.sh | sh -s -- --full', note: 'sets up vibey, PostgreSQL, RabbitMQ, and a local model of roughly 12 GB, and can be run again to repair an install. macOS or Linux; Windows is not a target. To place each part yourself, start from uv tool install vibey-engine.' },
  { cmd: 'vibey doctor', note: 'pre-flight: says what is ready and what still needs you, such as logging in to Claude Code, the default engine' },
  { cmd: 'vibey connect --client claude_code --yes', note: 'optional: lets the session you already use direct vibey. Codex, Cursor, VS Code, Gemini CLI, Claude Desktop, and Zed have ids of their own. Start the hub it talks to with vibey hub start.' },
  { cmd: 'vibey new my-app --repo ~/src/my-app --intake "A booking page for a small clinic" --max-cycle-dollars 5', note: 'starts a project with a spending cap, counted from the ledger. There is no cap until you set one.' },
  { cmd: 'vibey doctor --conformance --record --engine claudeloop', note: 'a recorded contract check, so vibey knows the engine behaves before it gets work' },
  { cmd: 'vibey worker', note: 'asks the design questions, then builds unattended on the Claude Code CLI. A local engine runs only when you switch it on (VIBEY_FEATURE_GPTOSSLOOP=1), and then it gets build work first.' },
  { cmd: 'vibey gates', note: 'lists what is waiting for you: design questions, review, a spending grant' },
  { cmd: 'vibey answer <gate-id> --defaults', note: 'answers a question. When the specification is ready, vibey design accept <project-id> starts the build.' },
];

/** The invitation, verbatim from the bio. One source so every surface says the same thing. */
export const INVITATION =
  'Volunteers in Albany, Greenville, or anywhere in the US (remote) are welcome and encouraged to get involved at any time.';
export const INVITATION_CTA = 'Everything a developer needs to get started';
