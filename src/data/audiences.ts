/**
 * The four vibey audiences on /join-me, in priority order, and everything the
 * page says to each of them. One source: /join-me renders it, the
 * homepage, /contact, the site directory and the shared CTA link to it, and
 * the "Ask about Adam" knowledge base is generated from it (src/data/kb-sources.ts).
 *
 * 1. Developers: help build vibey and get started.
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
      'I’m looking for developers to help build vibey. Clone it, run the gates, pick an issue, and open a pull request against develop. The whole path is on one page.',
    cta: 'How to get started',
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
const issuesWithLabel = (label: string) =>
  `${REPO}/issues?q=${encodeURIComponent(`is:issue is:open label:"${label}"`)}`;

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
  nonNegotiables: `${BLOB}/CLAUDE.md`,
  security: `${BLOB}/SECURITY.md`,
  codeOfConduct: `${BLOB}/CODE_OF_CONDUCT.md`,
  citation: `${BLOB}/CITATION.cff`,
  license: `${BLOB}/LICENSE`,
  discussions: `${REPO}/discussions`,
  goodFirstIssues: issuesWithLabel('good first issue'),
  helpWanted: issuesWithLabel('help wanted'),
  bugs: issuesWithLabel('bug'),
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

export interface GetStartedStep {
  /** A Feynman and Daniel conversation that teaches why the step works. */
  dialogue?: Dialogue;
  title: string;
  /** Plain text; `backticks` render as inline code. */
  body: string;
  commands: string[];
  links: Source[];
}

/** The contributor path, from vibey's CONTRIBUTING.md (environment, gates, branch model, commits, PRs). */
export const getStartedSteps: GetStartedStep[] = [
  {
    title: 'Set up the repository',
    body: 'You need Python 3.12+, uv, PostgreSQL, and macOS or Linux. Fork the repository, clone your fork, and run one setup command: it installs the dependencies and every hook, and says whether your test database can be reached. The test suite needs no engine binaries and no paid accounts. It reads `VIBEY_TEST_DATABASE_URL` (default `postgresql://$USER@localhost:5432/vibey_test`), and that role needs `CREATEDB`.',
    commands: [
      'git clone https://github.com/<you>/vibey.git && cd vibey',
      'uv run --extra dev vibey-gh setup',
    ],
    links: [{ label: 'CONTRIBUTING.md', href: VIBEY.contributing }],
    dialogue: [
      { speaker: 'Feynman', line: 'Setup means your machine can run the checks the project runs. You fork, clone, and run vibey-gh setup, which installs the packages and then the hooks. Which of the things it installs do you think matters least?' },
      { speaker: 'Daniel', line: 'The hooks. The packages let me run the code, and hooks sound like decoration.' },
      { speaker: 'Feynman', line: 'Picture a workshop where the safety checklist hangs on the door. The door is where it gets read for you. The hooks are that checklist, hung on three doors: pre-commit, commit-msg, and pre-push. What do you think waits behind each one?' },
      { speaker: 'Daniel', line: 'A check that runs when I commit, when I write the message, and when I push. And I suppose the tests need engine accounts, so I should sign up for those first.' },
      { speaker: 'Feynman', line: 'The step says the test suite needs no engine binaries and no paid accounts. It needs PostgreSQL, and it reads VIBEY_TEST_DATABASE_URL, which defaults to postgresql://$USER@localhost:5432/vibey_test. Where would you point it if your database lives somewhere else?' },
      { speaker: 'Daniel', line: 'I would set VIBEY_TEST_DATABASE_URL to my own address, and the role in it needs CREATEDB. So setup is tools, a local database, and hooks on three doors.' },
      { speaker: 'Feynman', line: 'Yes, and no accounts appear anywhere in that list. I do not know why the role needs CREATEDB, so I would read CONTRIBUTING.md for the reason. Short version: install the hooks, point the tests at your own PostgreSQL, and the checklist travels with you. Which door will you meet first?' },
    ],
  },
  {
    title: 'Run the gates',
    body: 'The gates are a ladder, and each level holds everything the one below it holds. A commit runs ruff and a secret scan. A push adds `mypy --strict`, the import rules, and the tests your change can affect, with branch coverage on the lines you changed. CI adds bandit, pip-audit, and a 100% branch-coverage floor on every layer except the terminal interface. Start with the chaos test, which needs only PostgreSQL. To run the full set on your own machine, push with `VIBEY_PREPUSH_FULL=1`.',
    commands: ['uv run pytest tests/infrastructure/db/test_chaos.py -q'],
    links: [],
    dialogue: [
      { speaker: 'Feynman', line: 'A gate is a question the code must answer yes to before it moves on. vibey stacks its gates like a ladder: commit, push, then CI. Why would a project put the small questions first?' },
      { speaker: 'Daniel', line: 'Because they are quick. A commit happens many times an hour, so it should only ask what it can answer in a moment.' },
      { speaker: 'Feynman', line: 'Picture proofreading your own letter before it goes in the post box. You check the spelling as you write, read it through before you seal it, and the post office checks the address. What does each level of the ladder check?' },
      { speaker: 'Daniel', line: 'A commit runs ruff and looks for secrets. A push adds the types, the import rules, and the tests my change can affect. CI adds bandit, pip-audit, and the coverage floors.' },
      { speaker: 'Feynman', line: 'Good. Now a word you used: what is a floor in a coverage floor?' },
      { speaker: 'Daniel', line: 'The lowest allowed. A layer under 100% branch coverage fails the gate, and the terminal interface is the one layer without a floor.' },
      { speaker: 'Feynman', line: 'Right. The chaos test is a fine first run. It gives 8 workers 500 jobs, abandons about one claim in five, and fails if any job is lost or committed twice. Short version: small questions early, big ones in CI, and VIBEY_PREPUSH_FULL=1 when you want them all at your desk. Which level will you meet first?' },
    ],
  },
  {
    title: 'Pick an issue',
    body: 'Start with an issue labelled `good first issue` or `help wanted`, or with an open bug. Read CONTRIBUTING.md and the short list of non-negotiables in CLAUDE.md first, because the gates enforce both. Take usage questions to Discussions.',
    commands: [],
    links: [
      { label: 'Good first issues', href: VIBEY.goodFirstIssues },
      { label: 'Help wanted', href: VIBEY.helpWanted },
      { label: 'Open bugs', href: VIBEY.bugs },
      { label: 'The non-negotiables', href: VIBEY.nonNegotiables },
      { label: 'Discussions', href: VIBEY.discussions },
    ],
    dialogue: [
      { speaker: 'Feynman', line: 'Picking an issue starts with reading, because the gates enforce the rules in CONTRIBUTING.md and the short list of non-negotiables in CLAUDE.md. Where would you start looking for work?' },
      { speaker: 'Daniel', line: 'The issue list, and I would read the rules once my change is written.' },
      { speaker: 'Feynman', line: 'Think of learning the rules of a board game after you have moved a piece. The gates will check your move against those rules, so the reading comes first. Where does the step say to look for work?' },
      { speaker: 'Daniel', line: 'Issues labelled good first issue or help wanted, or an open bug. And if I have a question about how to use vibey, I open an issue about it.' },
      { speaker: 'Feynman', line: 'The step sends usage questions to Discussions. Why might a project give questions their own place?' },
      { speaker: 'Daniel', line: 'I would guess so the issue list holds work to pick up, and a question there would sit among the tasks.' },
      { speaker: 'Feynman', line: 'A fair guess, though the step gives no reason, so I hold it loosely. Which two documents do you read before you choose?' },
      { speaker: 'Daniel', line: 'CONTRIBUTING.md and the non-negotiables in CLAUDE.md, since the gates enforce both.' },
      { speaker: 'Feynman', line: 'Short version: read the two documents, pick a labelled issue or an open bug, and ask usage questions in Discussions. Which label would you try first?' },
    ],
  },
  {
    title: 'Branch from develop and commit conventionally',
    body: 'Commit messages follow Conventional Commits (`feat`, `fix`, `docs`, …). The commit-msg hook appends the `Made-With:` provenance trailer. A commit made in the GitHub web UI skips the hooks and fails the Provenance check.',
    commands: ['git checkout -b feature/short-description develop'],
    links: [],
    dialogue: [
      { speaker: 'Feynman', line: 'A commit message has two jobs here. It follows Conventional Commits, with types such as feat, fix, and docs, and it carries the Made-With: provenance trailer. Who do you think writes the trailer?' },
      { speaker: 'Daniel', line: 'I do, at the bottom of every message.' },
      { speaker: 'Feynman', line: 'The step says the commit-msg hook appends it. Picture a mail room that stamps every parcel on its way out, so no sender has to remember. What happens to a parcel that skips the mail room?' },
      { speaker: 'Daniel', line: 'It goes out without a stamp. So a commit made in the GitHub web UI skips the hooks and gets no trailer.' },
      { speaker: 'Feynman', line: 'And the step says that commit fails the Provenance check. Now the branch: git checkout -b feature/short-description develop. Why start from develop, do you think?' },
      { speaker: 'Daniel', line: 'Because my pull request goes into develop, so I start from the place it will land.' },
      { speaker: 'Feynman', line: 'That fits the next step, where the pull request opens into develop. Can you say the whole step back in one breath?' },
      { speaker: 'Daniel', line: 'Branch from develop, commit on my machine so the hook adds Made-With:, and write Conventional Commits.' },
      { speaker: 'Feynman', line: 'Short version: start from develop, commit where the hooks run, and let the hook write the trailer. What will you name your branch?' },
    ],
  },
  {
    title: 'Open a pull request into develop',
    body: 'A person reviews your pull request while CI runs the gates again on a clean machine. Once it is green and approved, a maintainer merges it, squashed, into develop. Later, develop is promoted to main, and a push to main publishes the release.',
    commands: [],
    links: [{ label: 'Code of Conduct', href: VIBEY.codeOfConduct }],
    dialogue: [
      { speaker: 'Feynman', line: 'Your part ends when the pull request is open. CI runs the gates again on a clean machine and a person reviews the change. Why run gates twice, when you ran them before you pushed?' },
      { speaker: 'Daniel', line: 'My machine might have something installed that nobody else has. A clean machine would notice.' },
      { speaker: 'Feynman', line: 'A good reason. Picture a recipe that works in your kitchen. You learn whether it is a recipe when someone cooks it in theirs. What has to be true before the change is merged?' },
      { speaker: 'Daniel', line: 'It has to be green and approved. Then a maintainer merges it, and it lands in main and is published.' },
      { speaker: 'Feynman', line: 'You skipped a stop. The change is squashed into develop first. Later develop is promoted to main, and a push to main publishes the release. Where does your change land first?' },
      { speaker: 'Daniel', line: 'In develop, as one squashed commit. Main comes later, and the release after that.' },
      { speaker: 'Feynman', line: 'Short version: open it into develop, answer the review, and let the two checks do their work. The step also links the Code of Conduct. Which of the two, green or approved, can you settle before you push?' },
    ],
  },
];

export interface HelpWanted {
  title: string;
  body: string;
  source: Source;
}

/** Where a contribution does the most good right now. */
export const helpWanted: HelpWanted[] = [
  {
    title: 'Run the whole pipeline on a real project',
    body: 'The full pipeline was validated live on an earlier set of engines, and that run has not been repeated on the engines vibey uses today. Take a project you care about from the first question to the review, and report where it breaks.',
    source: { label: 'What vibey does not do yet', href: VIBEY.limits },
  },
  {
    title: 'Compare the local engine with a paid one',
    body: 'The default engine is the Claude Code CLI. Switch on gptossloop (GPT-OSS 20B on Ollama) and the same work can run on your own machine. How the two compare on the same specification is an open question.',
    source: { label: 'Run vibey on local models', href: VIBEY.localModels },
  },
  {
    title: 'Fix a reported bug',
    body: 'Open bugs are a fast way to learn the codebase. A fix lands with its tests, under the same 100% branch-coverage floor as everything else.',
    source: { label: 'Open bugs', href: VIBEY.bugs },
  },
  {
    title: 'Add an engine',
    body: 'The *loop contract is small and documented: a run directory, an exit code for graceful wind-down, a completion marker, and a verdict fence. gptossloop and qwenloop, the local engines, are the newest examples of implementing it. The Cursor and Antigravity runners were retired (ADR-0078), so the pool is now claudeloop and codexloop (paid) and the local engines.',
    source: { label: 'The local runner’s README', href: VIBEY.localRunner },
  },
  {
    title: 'Add a skill',
    body: 'vibey-skills is a marketplace of evidence-grounded practitioner references. Every claim cites the standard, vendor document, or paper it comes from, so bring the citation with the skill.',
    source: { label: 'The repository', href: VIBEY.repo },
  },
  {
    title: 'Improve the docs',
    body: 'The documentation is the product, and it is also published as a book and a research paper on every release. If you had to read the source to find something out, the doc was wrong.',
    source: { label: 'The docs', href: VIBEY.docs },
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
