/**
 * The four vibey audiences on /join-me, in priority order, and everything the
 * page says to each of them. One source: /join-me renders it, the
 * homepage, /contact, the site directory and the shared CTA link to it, and
 * the "Ask about Adam" knowledge base is generated from it (src/data/kb-sources.ts).
 *
 * 1. Developers: try vibey on a project of their own.
 * 2. Nonprofits.
 * 3. Universities and academia.
 * 4. Governments and military.
 *
 * Freelance clients and hiring teams have their own pages (src/data/tracks.ts
 * lists all six in order).
 *
 * Content integrity (AGENTS.md): every claim here is traceable to the vibey
 * repository and links to its source. Nothing claims a customer, contract,
 * clearance, accreditation, endorsement, or institutional affiliation. The test in
 * src/data/__tests__/audiences.test.ts keeps it that way.
 */

import type { Dialogue } from './dialogue';

export type AudienceId = 'developers' | 'nonprofits' | 'academia' | 'governments';

export interface Audience {
  id: AudienceId;
  title: string;
  /** Anchor on /join-me. */
  href: string;
  summary: string;
  cta: string;
}

export const audiences: Audience[] = [
  {
    id: 'developers',
    title: 'Developers',
    href: '/join-me#developers',
    summary:
      'vibey is out, free, and MIT licensed. Install it with one command, give it something small to build, answer its questions, and decide on the result. The whole path is on one page.',
    cta: 'Try vibey',
  },
  {
    id: 'nonprofits',
    title: 'Nonprofits',
    href: '/join-me#nonprofits',
    summary:
      'MIT licensed with nothing to subscribe to, a spending cap you set, a local model you can switch on to run on your own hardware, and a ledger that can answer what a run did. All of it is checkable.',
    cta: 'What vibey offers nonprofits',
  },
  {
    id: 'academia',
    title: 'Universities and academia',
    href: '/join-me#academia',
    summary:
      'A research paper that states the model formally, the whole documentation as a book, a citation file, and open-licensed code to reproduce, teach with, and extend.',
    cta: 'The paper and the book',
  },
  {
    id: 'governments',
    title: 'Governments and military',
    href: '/join-me#governments',
    summary:
      'An append-only ledger you can audit, provenance on every commit, review bound to the exact code it examined, and a local model you can switch on to keep every model call on your own hardware. All of it is MIT licensed and checkable.',
    cta: 'What vibey offers',
  },
];

const REPO = 'https://github.com/the-vibey-project/vibey';
const BLOB = `${REPO}/blob/develop`;
const DOCS = 'https://the-vibey-project.github.io/vibey/main';

/** Every external vibey link the page uses, in one place. */
export const VIBEY = {
  repo: REPO,
  pypi: 'https://pypi.org/project/vibey-engine/',
  docs: `${DOCS}/`,
  paperHtml: `${DOCS}/paper/`,
  paperPdf: `${DOCS}/paper.pdf`,
  paperTitle:
    'Ledger-Mediated Orchestration: Vendor-Independent Autonomous Software Delivery over a Pool of Coding Agents',
  releaseCalculus: `${DOCS}/paper/#exact-head-evaluation-and-the-release-calculus`,
  bookPdf: `${DOCS}/book.pdf`,
  bookEpub: `${DOCS}/book.epub`,
  bookPrint: `${DOCS}/book-print.html`,
  contributing: `${BLOB}/CONTRIBUTING.md`,
  security: `${BLOB}/SECURITY.md`,
  citation: `${BLOB}/CITATION.cff`,
  license: `${BLOB}/LICENSE`,
  discussions: `${REPO}/discussions`,
  newIssue: `${REPO}/issues/new/choose`,
  quickstart: `${REPO}#quickstart`,
  oneSentence: `${BLOB}/docs/guides/say-it-in-one-sentence.md`,
  driveAProject: `${BLOB}/docs/guides/drive-a-project.md`,
  crashRecovery: `${REPO}#what-happens-if-an-agent-crashes-mid-task`,
  auditRecord: `${BLOB}/docs/guides/outcomes/keep-a-tamper-evident-record.md`,
  defaultEngineAdr: `${BLOB}/docs/architecture/decisions/0107-claude-code-cli-is-the-default-engine.md`,
  localModels: `${BLOB}/docs/guides/local-models-ollama.md`,
  ownHardware: `${BLOB}/docs/guides/outcomes/run-agents-on-your-own-hardware.md`,
  spendCap: `${BLOB}/docs/guides/outcomes/cap-agent-spending.md`,
  localRunner: `${BLOB}/docs/qwenloop/README.md`,
  limits: `${REPO}#limits`,
  everythingAsCodeAdr: `${BLOB}/docs/architecture/decisions/0018-everything-as-code.md`,
  governmentPage: `${BLOB}/docs/governance/government.md`,
  governmentDemo: `${BLOB}/docs/guides/demos/government.md`,
  nonprofitDemo: `${BLOB}/docs/guides/demos/non-profit.md`,
  doctrines: `${BLOB}/docs/governance/doctrines.md`,
  sd01: `${BLOB}/docs/governance/sd-01-counterparties-trust-verification.md`,
} as const;

export interface Source {
  label: string;
  href: string;
}

export interface FirstRunStep {
  title: string;
  /** Plain text; `backticks` render as inline code. */
  body: string;
  /** A Feynman and Daniel conversation that teaches why the step works. */
  dialogue: Dialogue;
}

/** What a first run is like, in order: the questions, the build, the decision. The commands are in quickstart.ts. */
export const firstRunSteps: FirstRunStep[] = [
  {
    title: 'It questions you first',
    body: 'Say what you want in one sentence. vibey asks until the change has acceptance criteria, and `vibey answer <gate-id> --defaults` takes its suggested answers when you have no strong opinion. Building starts when you run `vibey design accept <project-id>`.',
    dialogue: [
      { speaker: 'Feynman', line: 'vibey starts by asking, and it keeps asking until the specification is testable. What do you think testable means here?' },
      { speaker: 'Daniel', line: 'That I have described the feature clearly. "A booking page for a small clinic" sounds clear to me.' },
      { speaker: 'Feynman', line: 'Picture telling a builder you want a nice kitchen. You both nod, and each of you sees a different kitchen. What would you have to add before either of you could check the finished one?' },
      { speaker: 'Daniel', line: 'Measurements, and where the sink goes. For the booking page, what happens when two people pick the same slot.' },
      { speaker: 'Feynman', line: 'Those are acceptance criteria, and each one ends in a yes or a no. What will you do when you have no opinion on a question?' },
      { speaker: 'Daniel', line: 'Take the default and move on. Then I suppose it starts building the moment the last question is answered.' },
      { speaker: 'Feynman', line: 'It waits for you. The build begins when you run vibey design accept in your own terminal. Short version: it asks, you answer or take the default, and your yes starts the work. Which question would you want it to ask about your own project?' },
    ],
  },
  {
    title: 'It builds while you do something else',
    body: 'Each piece is built in its own git worktree, checked, and repaired when a check fails. The result lands on an integration branch and your main branch is left alone. If an agent dies or a usage window closes, the next worker carries on from the ledger.',
    dialogue: [
      { speaker: 'Feynman', line: 'Once you accept, vibey builds without you. Each piece of work gets its own git worktree. Why give every piece a separate copy?' },
      { speaker: 'Daniel', line: 'So two pieces never trip over each other, and a half-finished one cannot break my main branch.' },
      { speaker: 'Feynman', line: 'Good. Picture a workshop with several benches and one logbook by the door. A worker goes home sick in the middle of a job. How does the next one know where to start?' },
      { speaker: 'Daniel', line: 'They ask the first worker what was done.' },
      { speaker: 'Feynman', line: 'The first worker has gone home. What is still in the room?' },
      { speaker: 'Daniel', line: 'The logbook. So every step is written down as it happens, and the next worker reads the last line and carries on.' },
      { speaker: 'Feynman', line: 'That logbook is the ledger, a table in PostgreSQL that takes new rows and refuses changes to old ones. Short version: separate benches, one logbook, and any worker can pick up from the last line. Where would you look to see how far the work has got?' },
    ],
  },
  {
    title: 'You decide on the result',
    body: 'vibey reviews the change against the specification and brings it back to you. `vibey gates` lists what is waiting, and your verdict closes it. Nothing is deployed unless you opt in, so staying on your own machine is a complete finish.',
    dialogue: [
      { speaker: 'Feynman', line: 'The last word is yours. vibey reviews the change against the specification, and then it stops at a gate. What is a gate for, when the checks have already passed?' },
      { speaker: 'Daniel', line: 'The checks can only ask what someone thought to write down. I might notice something nobody wrote down.' },
      { speaker: 'Feynman', line: 'Picture a tailor who measures every seam and still asks you to try the jacket on. What does the fitting catch that the tape missed?' },
      { speaker: 'Daniel', line: 'Whether I can lift my arms. And once I say yes, the change goes live.' },
      { speaker: 'Feynman', line: 'Your yes closes the review. Going live is a second question, and you can answer that one with stay local. What does that leave you with?' },
      { speaker: 'Daniel', line: 'A finished change on an integration branch, on my own machine, and a record of how it got there.' },
      { speaker: 'Feynman', line: 'Short version: the checks ask what was written down, you judge the rest, and nothing is deployed until you opt in. What would you hand it first?' },
    ],
  },
];

export interface TryIdea {
  title: string;
  /** Plain text; `backticks` render as inline code. */
  body: string;
  source: Source;
}

/** Good first things to do with vibey, each linked to the guide that covers it. */
export const thingsToTry: TryIdea[] = [
  {
    title: 'Something small you need',
    body: 'A command-line tool, a one-page site, the script you keep putting off. A small project shows you the whole path, from the first question to the review, before you trust it with more.',
    source: { label: 'The quickstart', href: VIBEY.quickstart },
  },
  {
    title: 'One change to a repository you already have',
    body: 'Point `vibey new --repo` at it and ask for one change. The result lands on an integration branch, so your main branch stays as you left it.',
    source: { label: 'Drive a project', href: VIBEY.driveAProject },
  },
  {
    title: 'One sentence, from the session you already use',
    body: 'Run `vibey connect`, start the hub, and tell Claude Code, Codex, Cursor, or VS Code what to build. The design questions come back to the same chat.',
    source: { label: 'Say it in one sentence', href: VIBEY.oneSentence },
  },
  {
    title: 'A local model on your own hardware',
    body: 'Switch on gptossloop (GPT-OSS 20B on Ollama) and builds run on your own machine at no cost per token. It needs 24 GB of memory, and it is slower and weaker than the paid engines, so give it a small job.',
    source: { label: 'Run vibey on local models', href: VIBEY.localModels },
  },
  {
    title: 'Pull the plug on it',
    body: 'Stop a worker in the middle of a build and start another. When the first one’s lease lapses, the job is picked up again from the last recorded row.',
    source: { label: 'What happens when an agent crashes', href: VIBEY.crashRecovery },
  },
  {
    title: 'Read back what it did',
    body: 'Run `vibey ledger show` when it finishes. The questions, answers, decisions, and costs are all there, in a table that refuses edits.',
    source: { label: 'Keep a tamper-evident record', href: VIBEY.auditRecord },
  },
];

export interface Claim {
  title: string;
  body: string;
  source: Source;
}

/**
 * What vibey offers nonprofits: the same checkable properties as the other
 * audiences, put in terms of small budgets, volunteer turnover, and answering
 * to a board or a funder. Stated only as far as the repository supports it.
 */
export const nonprofitClaims: Claim[] = [
  {
    title: 'Nothing to subscribe to',
    body: 'vibey is MIT licensed. There is no seat count and no hosted service to subscribe to. Install it with `uv tool install vibey-engine`, fork it, and keep running it whatever happens to the project.',
    source: { label: 'The license', href: VIBEY.license },
  },
  {
    title: 'A bill you can cap',
    body: 'The software is free. The default engine is the Claude Code CLI, which bills your own account, and spending is uncapped until you set a cap. Set one per project with `--max-cycle-dollars`: when the ledger shows the cap is reached, the next piece of work waits for a person to grant more. A session already running can finish past it, so leave some headroom.',
    source: { label: 'How to cap what agents spend', href: VIBEY.spendCap },
  },
  {
    title: 'Runs on hardware you choose',
    body: 'vibey runs on your macOS or Linux hosts against your own PostgreSQL, with no cloud control plane. Switch on the local engine, gptossloop, and the models can run there too, at no cost per token. The local model needs a machine with 24 GB of memory, and it is slower and weaker than the paid engines.',
    source: { label: 'Run agents on your own hardware', href: VIBEY.ownHardware },
  },
  {
    title: 'A record you can show a board or a funder',
    body: 'Every decision, finding, and handoff is written to an append-only PostgreSQL ledger before it takes effect. Nothing is updated or deleted; a correction is a new event that supersedes the old one. Any run can be reconstructed after the fact, which is the answer to “what did the software do?”',
    source: { label: 'The research paper', href: VIBEY.paperHtml },
  },
  {
    title: 'Your people decide what ships',
    body: 'Four of the six phases wait for a person: design, review, deployment design, and deployment review. Each one needs an explicit, recorded human verdict before it can close, so the automation never decides on your organization’s behalf.',
    source: { label: 'The research paper', href: VIBEY.paperHtml },
  },
  {
    title: 'Documentation the next volunteer can read',
    body: 'The documentation is the product, and every page of it is published in reading order as one book, as a PDF, an EPUB, and print-ready HTML, on every release. Volunteers change; the book is the same one for each of them.',
    source: { label: 'The book (PDF)', href: VIBEY.bookPdf },
  },
  {
    title: 'Try it on a real project',
    body: 'If your organization has a small project worth trying vibey on, propose it in Discussions or by email. Reports from real use, including where it falls short, are what the project needs most.',
    source: { label: 'Discussions', href: VIBEY.discussions },
  },
];

/**
 * What vibey offers governments and military organizations, stated only as far
 * as the repository supports it, with the known gap named plainly.
 */
export const governmentClaims: Claim[] = [
  {
    title: 'A local engine you can switch on',
    body: 'By default vibey builds with the Claude Code CLI, which sends code to a cloud model. When that is not acceptable, switch on the local engine, gptossloop (GPT-OSS 20B served by Ollama), and name it as the only one: `VIBEY_FEATURE_GPTOSSLOOP=1 vibey worker --provider gptossloop --engines gptossloop`. Design, decomposition, and build then use the local model. Design research still searches the web, so this keeps model calls local and is a different thing from having no network.',
    source: { label: 'Decision record: the default engine', href: VIBEY.defaultEngineAdr },
  },
  {
    title: 'Built to run on your own hardware',
    body: 'vibey runs on your macOS or Linux hosts against your own PostgreSQL, with no cloud control plane. The local runner never downloads model weights on its own: installing a model is always a step someone asks for. The model needs a machine with 24 GB of memory.',
    source: { label: 'The local runner’s README', href: VIBEY.localRunner },
  },
  {
    title: 'An append-only ledger you can audit',
    body: 'Every decision, finding, and handoff is written to an append-only PostgreSQL ledger before it takes effect. Nothing is updated or deleted; a correction is a new event that supersedes the old one. Delivery state is a function of the ledger alone, so any run can be reconstructed after the fact.',
    source: { label: 'The research paper', href: VIBEY.paperHtml },
  },
  {
    title: 'Human authority is part of the structure',
    body: 'Four of the six phases wait for a person: design, review, deployment design, and deployment review. Each one needs an explicit, recorded human verdict before it can close. A worker never blocks while it waits. The question is parked as a job and a gate record until someone answers.',
    source: { label: 'The research paper', href: VIBEY.paperHtml },
  },
  {
    title: 'Provenance and exact-head review',
    body: 'Every source file carries a provenance header and every commit carries a provenance trailer. A pre-push hook and a required CI check enforce both. Every check, review, and merge is tied to the exact commit it examined, so an old approval can never pass newer code.',
    source: { label: 'vibey-gh for governments', href: VIBEY.governmentPage },
  },
  {
    title: 'Everything as code, behind the same gates',
    body: 'The project’s rule is everything as code: branch protection, pipelines, policy, and infrastructure are declared in the repository and reconciled from it. Nobody sets them by hand on a settings page. Changes to vibey pass the gates CI enforces: static security analysis (bandit), a dependency vulnerability audit (pip-audit), strict typing, enforced layering, and a 100% branch-coverage floor on every architectural layer except the terminal interface.',
    source: { label: 'Decision record: everything as code', href: VIBEY.everythingAsCodeAdr },
  },
  {
    title: 'Written rules for machine agents',
    body: 'vibey’s agent instructions carry standing subdoctrine SD-01 word for word. Under it, every counterparty, whether a person, a company, or a state, starts unverified until a tangible check establishes its identity, authority, and intent. An actor assessed as bad is never re-rated on anyone’s say-so.',
    source: { label: 'SD-01', href: VIBEY.sd01 },
  },
];

/** What vibey offers universities and researchers. */
export const academiaItems: Claim[] = [
  {
    title: 'The research paper',
    body: `${VIBEY.paperTitle} states the ledger invariant, the queue semantics, the no-loss handoff gate, and the gate-soundness argument formally. It also sets out the exact-head release calculus, which ties every automated verdict to one commit.`,
    source: { label: 'Read it online', href: VIBEY.paperHtml },
  },
  {
    title: 'The book',
    body: 'Every page of the documentation, in reading order, as one book. It comes as a PDF, an EPUB, and print-ready HTML, rebuilt on every release.',
    source: { label: 'Download the PDF', href: VIBEY.bookPdf },
  },
  {
    title: 'Reproducible from the repository',
    body: 'The paper is typeset from Markdown in the repository and republished with every release. The properties it relies on are pure, deterministic code under a 100% branch-coverage floor, backed by property tests and a chaos test against a real PostgreSQL. The paper also says what it does not yet report: live runs beyond two paid engines. Independent replication is welcome.',
    source: { label: 'The repository', href: VIBEY.repo },
  },
  {
    title: 'Cite it',
    body: 'The repository has a CITATION.cff file, so GitHub’s “Cite this repository” button and citation managers can read it directly. No DOI or preprint identifier has been assigned yet.',
    source: { label: 'CITATION.cff', href: VIBEY.citation },
  },
  {
    title: 'Open licenses for teaching and research',
    body: 'vibey is MIT licensed. Use it in a course, fork it for an experiment, and publish what you find. The writing on this site is licensed CC BY 4.0.',
    source: { label: 'The license', href: VIBEY.license },
  },
  {
    title: 'Collaboration and research partnerships',
    body: 'Some open questions worth a study: how the local engine compares with paid engines on the same specifications, how the no-loss handoff gate behaves at scale, and live evaluation across the paid and the local engines. Propose a study, a course project, or a research partnership in Discussions or by email.',
    source: { label: 'Discussions', href: VIBEY.discussions },
  },
];
