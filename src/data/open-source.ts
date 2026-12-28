import { LEARN_URL } from './learn';

/**
 * Every package in Adam's open-source family, all MIT licensed.
 *
 * Since ADR-0037 the family lives in one repository,
 * the-vibey-project/vibey, and ships as one PyPI distribution, `vibey-engine`,
 * which installs the `vibey` command, the `*loop` engines, and the tools. The
 * old per-package repositories and PyPI projects no longer exist, so each
 * package links to its home in that repository, and only vibey itself links to
 * PyPI (VIBEY_DISTRIBUTION below).
 *
 * ADR-0078 retired the Cursor and Antigravity runners. ADR-0107 made the Claude
 * Code CLI (claudeloop) the default engine, with the local engines opt-in.
 * ADR-0108 retired the krypton apps: people now reach vibey from the editor or
 * assistant they already use. src/data/__tests__/open-source.test.ts fails if
 * a retired engine or app is named as current anywhere in copy.
 *
 * House rule: the site never states a *count* of these packages. It lists them.
 * Counts drifted three times in one month ("seven", "eight", "seven"); names
 * don't. src/data/__tests__/open-source.test.ts fails on any spelled-out or
 * numeric package count in app, component, data, or llms.txt copy, and on any
 * link to a retired per-package repository or PyPI project.
 */
export interface PackageLink {
  label: string;
  href: string;
}

export interface OpenSourcePackage {
  name: string;
  /** `loop` = an autonomous session runner engine; `vibey` = vibey itself and its tooling. */
  family: 'loop' | 'vibey';
  tagline: string;
  description: string;
  links: PackageLink[];
}

const REPO = 'https://github.com/the-vibey-project/vibey';
const TREE = `${REPO}/tree/develop`;

/** The one distribution, the one repository, and the docs every package ships in. */
export const VIBEY_DISTRIBUTION = {
  install: 'uv tool install vibey-engine',
  pypi: 'https://pypi.org/project/vibey-engine/',
  repo: REPO,
  docs: 'https://the-vibey-project.github.io/vibey/main/',
} as const;

/**
 * A second MIT project outside the vibey family: its own repository and its own
 * PyPI project (1.0.1 on 2026-11-30). It writes a book and builds the files
 * Amazon KDP asks for, and runs on vibey-engine. Kept apart from the family
 * list above so the one-repository, one-distribution description stays true.
 */
export const BOOK_PIPELINE = {
  name: 'engineering-influence',
  tagline: 'An idea in, a book you can read out, with a report on what passed',
  description:
    'Writes a complete non-fiction book or novel in ordered stages on a free local model, then builds the interior PDF, EPUB, covers, listing and quality report that Amazon KDP asks for. It resumes after a crash, caps its spending, checks Scripture quotations and factual claims, and leaves the reading to a person.',
  repo: 'https://github.com/the-vibey-project/engineering-influence',
  pypi: 'https://pypi.org/project/engineering-influence/',
  caseStudy: '/work/engineering-influence',
} as const;

/**
 * The engine behind Learn with Adam (src/data/learn.ts): an MIT project in the
 * same organization, with its own repository. It turns Markdown, DOCX, EPUB or
 * LaTeX into lessons with graded practice, a daily review, quizzes, grades and
 * verifiable certificates, and runs on Cloudflare's free plan. Listed beside
 * BOOK_PIPELINE, apart from the family list above, for the same reason.
 */
export const COURSE_ENGINE = {
  name: 'arcadia',
  tagline: 'Your own course site, free to run',
  description:
    'The open-source engine behind Learn with Adam. It turns Markdown, DOCX, EPUB or LaTeX into lessons with graded practice, a daily review, quizzes, grades and verifiable certificates, and it runs on Cloudflare’s free plan. One configuration file makes the site yours.',
  repo: 'https://github.com/the-vibey-project/arcadia',
  quickstart: 'https://github.com/the-vibey-project/arcadia#quick-start',
  decisions: 'https://github.com/the-vibey-project/arcadia/tree/develop/docs/adr',
  site: LEARN_URL,
} as const;

const source = (dir: string): PackageLink[] => [{ label: 'Source', href: `${TREE}/${dir}` }];

export const openSourcePackages: OpenSourcePackage[] = [
  {
    name: 'claudeloop',
    family: 'loop',
    tagline: 'The default engine: runs Claude Code sessions',
    description:
      'Runs a Claude Code session without a person at the keyboard. It distinguishes an exhausted rate-limit window from exhausted credits and resumes safely across usage windows. This is the engine vibey uses unless you choose another, and it bills your own Claude account.',
    links: source('src/vibey/domain/claudeloop'),
  },
  {
    name: 'codexloop',
    family: 'loop',
    tagline: 'The same runner for OpenAI Codex',
    description:
      'The same architecture and the same distinction between a rate limit and spent credits, driving the OpenAI Codex agent. With claudeloop it is one of the two paid engines.',
    links: source('src/vibey/domain/codexloop'),
  },
  {
    name: 'gptossloop',
    family: 'loop',
    tagline: 'The same runner on your own machine, on GPT-OSS 20B',
    description:
      'Runs GPT-OSS 20B on your own machine through Ollama, at no cost per token. It is opt-in: switch it on with VIBEY_FEATURE_GPTOSSLOOP=1, and build work goes to it before any paid engine. It needs 24 GB of memory. The package never downloads model weights on its own.',
    links: source('src/vibey/domain/qwenloop'),
  },
  {
    name: 'qwenloop',
    family: 'loop',
    tagline: 'The same local runner, on Qwen',
    description:
      'The opt-in Qwen twin of gptossloop: Qwen 3 14B through Ollama, llama.cpp, or vLLM, switched on with VIBEY_FEATURE_QWENLOOP=1. Model installation is always explicit: the package never downloads weights on its own.',
    links: source('src/vibey/domain/qwenloop'),
  },
  {
    name: 'vibey',
    family: 'vibey',
    tagline: 'A free and open-source AI principal software engineer',
    description:
      'A copilot for your Claude Code or Codex session. It questions you until the specification is testable, plans the work, builds each piece in its own git worktree, runs the checks, repairs what fails, and brings the result back for your decision. Direct it from Claude Code, Claude Desktop, Codex, Cursor, VS Code, Gemini CLI, Zed, or the command line. The queue and the ledger are PostgreSQL.',
    links: [
      { label: 'PyPI', href: VIBEY_DISTRIBUTION.pypi },
      { label: 'Repository', href: VIBEY_DISTRIBUTION.repo },
      { label: 'Docs', href: VIBEY_DISTRIBUTION.docs },
    ],
  },
  {
    name: 'vibey-gh',
    family: 'vibey',
    tagline: 'Release automation for a GitHub repository, stdlib only',
    description:
      'Provenance fingerprints, derived version bumps, exact-head AI review and repair, a merge train, dual-channel releases, documentation maintenance, and post-release branch realignment. No dependencies, because it runs in every CI job of every repository that adopts it.',
    links: source('docs/gh'),
  },
  {
    name: 'vibey-bootstrap',
    family: 'vibey',
    tagline: 'The Azure Functions cross-cutting layer, solved once',
    description:
      'Configuration loading wants logging to report progress; App Insights logging wants configuration to initialize. vibey-bootstrap breaks that cycle with a four-phase startup sequence, then layers on structured logging, Service Bus plumbing, rate limiting, and a scaffold CLI. Used across 17+ Azure Functions repos.',
    links: source('docs/bootstrap'),
  },
  {
    name: 'vibey-skills',
    family: 'vibey',
    tagline: 'A Claude Code plugin marketplace of evidence-grounded practitioner references',
    description:
      'More than a hundred plugins and several hundred Agent Skills, from security, cloud infrastructure, DevSecOps, AI/ML, and software architecture to law, medicine, valuation, and writing craft. Every claim cites the standard, vendor doc, or paper it comes from.',
    links: source('plugins'),
  },
];

/** "claudeloop, codexloop, …, and vibey-skills": for prose that names the packages. */
export function packageNameList(packages: OpenSourcePackage[] = openSourcePackages): string {
  const names = packages.map((p) => p.name);
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`;
}
