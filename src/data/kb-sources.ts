/**
 * Curated, hand-written source text for the "Ask about Adam" RAG bot's
 * knowledge base. Kept separate from the page components, which are JSX,
 * so the bot only ever answers from facts a human wrote and reviewed
 * here, and from no scraped or rendered markup.
 *
 * scripts/build-kb.ts combines this with dynamically-loaded project and
 * blog content to produce src/generated/kb.json.
 */

import { availabilityHeading } from '@/lib/availability';
import { VIBEY, academiaItems, audiences, type AudienceId, firstRunSteps, governmentClaims, nonprofitClaims, thingsToTry } from './audiences';
import { teachingText } from './dialogue';
import { quickstart } from './quickstart';
import { essaysSection } from './essays';
import { writingArticlesSection } from './writingArticles';
import { booksSummary } from './books';
import { evidenceText, method, staffEvidence, vibeyGuarantees } from './evidence';
import { fullStack, specialtyGroups } from './expertise';
import { FREELANCE_SUMMARY, engagementSteps, freelanceFaq, offers, workingAgreement } from './freelance';
import { LEARN, learnGroups } from './learn';
import { COURSE_ENGINE } from './open-source';

export interface KBSource {
  id: string;
  url: string;
  title: string;
  section: string;
  text: string;
}

/** One chunk per specialty group and one per pillar, generated from src/data/expertise.ts so the bot and /expertise never drift. */
export function expertiseChunks(): KBSource[] {
  return specialtyGroups.flatMap((group) => [
    {
      id: `specialty-${group.id}`,
      url: `/expertise#${group.id}`,
      title: `Expertise: ${group.title}`,
      section: group.title,
      text: `Specialty: ${group.title}. ${group.summary} Stack: ${group.stack.join(', ')}. Case studies: ${group.where.map((slug) => `/work/${slug}`).join(', ')}.`,
    },
    ...group.pillars.map((pillar) => ({
      id: `expertise-${pillar.id}`,
      url: `/expertise#${pillar.id}`,
      title: `Expertise: ${pillar.title}`,
      section: pillar.title,
      text: `${pillar.title}. In plain terms: ${pillar.plain} For engineers: ${pillar.engineer} Rule: ${pillar.rule}${teachingText(pillar.dialogue)}`,
    })),
  ]);
}

/** Backticks mark inline code on the page; the bot gets plain text. */
const plain = (text: string) => text.replaceAll('`', '');

/**
 * One chunk per /join-me section, generated from src/data/audiences.ts so the
 * bot and the page never drift, and the bot never answers from a hiring
 * page that no longer exists.
 */
export function joinMeChunks(): KBSource[] {
  const byId = (id: AudienceId) => audiences.find((audience) => audience.id === id)!;
  const developers = byId('developers');
  const nonprofits = byId('nonprofits');
  const academia = byId('academia');
  const governments = byId('governments');
  return [
    {
      id: 'join-me-overview',
      url: '/join-me',
      title: 'Try vibey',
      section: 'Who the site is for',
      text: `Adam invites developers to try vibey, his free and open-source AI principal software engineer (${VIBEY.repo}, MIT licensed, installed with one command or with uv tool install vibey-engine; the PyPI distribution is vibey-engine and the command it installs is vibey). The /join-me page has these sections, in this order: ${audiences
        .map((a) => `${a.title} (${a.href}): ${a.summary}`)
        .join(' ')} Its first stable release came out in December 2026. Contact: adam@matthewsteinberger.com.`,
    },
    {
      id: 'join-me-developers',
      url: developers.href,
      title: 'Try vibey',
      section: 'Developers: how to try vibey',
      text: `How to try vibey, command by command: ${quickstart
        .map((step, i) => `${i + 1}. ${step.cmd} (${step.note})`)
        .join(' ')} What a first run is like: ${firstRunSteps
        .map((step, i) => `${i + 1}. ${step.title}. ${plain(step.body)}${teachingText(step.dialogue)}`)
        .join(' ')} Good first things to try: ${thingsToTry.map((idea) => `${idea.title}: ${plain(idea.body)}`).join(' ')} Questions go to GitHub Discussions (${VIBEY.discussions}) and bugs to ${VIBEY.newIssue}. The code is MIT licensed and takes pull requests; the contributing guide is at ${VIBEY.contributing}.`,
    },
    {
      id: 'join-me-nonprofits',
      url: nonprofits.href,
      title: 'Try vibey',
      section: 'Nonprofits',
      text: `What vibey offers nonprofits: ${nonprofitClaims
        .map((c) => `${c.title}: ${plain(c.body)}`)
        .join(' ')} To talk it over, email adam@matthewsteinberger.com or ask in GitHub Discussions. The site claims no nonprofit customer, partnership, grant, or endorsement.`,
    },
    {
      id: 'join-me-academia',
      url: academia.href,
      title: 'Try vibey',
      section: 'Universities and academia',
      text: `What vibey offers universities and researchers: ${academiaItems
        .map((c) => `${c.title}: ${plain(c.body)}`)
        .join(' ')} The paper is at ${VIBEY.paperHtml} (PDF: ${VIBEY.paperPdf}); the book is at ${VIBEY.bookPdf}. The site claims no institutional affiliation or endorsement.`,
    },
    {
      id: 'join-me-governments',
      url: governments.href,
      title: 'Try vibey',
      section: 'Governments and military',
      text: `What vibey offers governments and military organizations: ${governmentClaims
        .map((c) => `${c.title}: ${plain(c.body)}`)
        .join(' ')} Contact goes through official channels: email adam@matthewsteinberger.com from an official address, report security vulnerabilities privately as vibey's SECURITY.md describes, and ask public questions in GitHub Discussions. The site claims no government or military customer, contract, clearance, accreditation, or endorsement.`,
    },
  ];
}

/**
 * One chunk per /freelance package, plus how an engagement runs and the
 * buyer questions, generated from src/data/freelance.ts so the bot quotes the
 * same scope, proof, and terms the page shows, and quotes no price.
 */
export function freelanceChunks(): KBSource[] {
  return [
    {
      id: 'freelance-overview',
      url: '/freelance',
      title: 'Freelance',
      section: 'Fixed-scope packages',
      text: `Adam takes fixed-scope freelance projects. ${FREELANCE_SUMMARY} The packages: ${offers.map((o) => o.title).join('; ')}. How an engagement runs: ${engagementSteps
        .map((s, i) => `${i + 1}. ${s.title}: ${s.body}`)
        .join(' ')} What clients can count on: ${workingAgreement.map((w) => `${w.title}. ${w.body}`).join(' ')} Prices are quoted per package on the platform listing or in the written scope; this site publishes none. To start, send a written brief through the form on /freelance#brief.`,
    },
    ...offers.map((offer) => ({
      id: `freelance-${offer.id}`,
      url: `/freelance#${offer.id}`,
      title: 'Freelance',
      section: offer.title,
      text: `Freelance package: ${offer.title}. ${offer.forWhom} Deliverables: ${offer.deliverables.join('; ')}. Done before: ${offer.proof} (see ${offer.proofHref}).`,
    })),
    {
      id: 'freelance-faq',
      url: '/freelance',
      title: 'Freelance',
      section: 'Questions',
      text: freelanceFaq()
        .map((q) => `${q.question} ${q.answer}`)
        .join(' '),
    },
  ];
}

/**
 * What the bot may say about Learn with Adam and its engine, generated from
 * src/data/learn.ts and src/data/open-source.ts so it matches the homepage
 * section and quotes no price and no lesson count.
 */
export function learnChunks(): KBSource[] {
  return [
    {
      id: 'learn',
      url: '/#learn',
      title: 'Learn with Adam',
      section: 'Courses',
      text: `Learn with Adam (${LEARN.url}) is Adam's course site, with short courses built from his books and his code. The lessons take about five minutes and can be read, flipped through as slides or listened to. The first chapter of every course is free, with no account needed. ${LEARN.graded} ${LEARN.access} The courses: ${learnGroups
        .map((g) => `${g.title}: ${g.courses.map((c) => `${c.title} (${c.kind.toLowerCase()}, ${LEARN.url}/courses/${c.slug})`).join('; ')}`)
        .join('. ')}. The site states no prices and no lesson counts; the Learn site shows its own plans and course contents.`,
    },
    {
      id: 'learn-engine',
      url: '/open-source',
      title: 'arcadia',
      section: 'Course engine',
      text: `${COURSE_ENGINE.name} is an MIT-licensed open-source engine, in its own repository at ${COURSE_ENGINE.repo}, and it is what Learn with Adam runs on. ${COURSE_ENGINE.description} Quick start: ${COURSE_ENGINE.quickstart}. Architecture decision records: ${COURSE_ENGINE.decisions}.`,
    },
  ];
}

export const kbSources: KBSource[] = [
  {
    id: 'hire-me-facts',
    url: '/hire-me',
    title: 'Hire Me',
    section: 'At a glance',
    text: `Adam Matthew Steinberger is a Staff Software Architect & AI Automation Engineer. Availability: ${availabilityHeading()}.
Target roles: Staff+ Software Engineer (AI platform, auth and identity, regulated and public-sector deployments), Forward Deployed AI Engineer, Staff Software Architect.
Location: Albany, New York or Greenville, South Carolina; remote preferred; open to US remote anywhere.
Employment types: W2 full-time preferred; contract-to-hire considered.
Work authorization: US citizen, no sponsorship required.
Specialties: identity and access (Entra ID, Okta core/IGA/Workflows, SAML 2.0, OIDC, workload identity federation); AI platforms (multi-vendor LLM gateways, agent orchestration and sandboxing, RAG, MCP); security and compliance (secretless delivery, SBOM and keyless signing, policy-as-code admission, STRIDE, SOC 2 readiness, OWASP LLM Top 10, NIST AI RMF); platform (private AKS, Terraform, Helm, GitOps); Python, TypeScript, C#/.NET.
Verify him: ask about him at chatwithadam.matthewsteinberger.com, read the packages on PyPI, or read the code on GitHub.`,
  },
  {
    id: 'hire-me-looking',
    url: '/hire-me',
    title: 'Hire Me',
    section: "What Adam is looking for",
    text: `What Adam is looking for: a role where AI platform, identity, or security architecture is the job; putting models into real operations, embedded with the people who run them, from discovery to production; regulated or public-sector work, where auditability and human sign-off are requirements from the first day; ownership of hard, ambiguous problems with room to design the solution; a team that writes things down (design docs, decision records, and reviews in the open); Albany, NY-based, Greenville, SC-based, or US remote work.
Roles that do not fit: pure front-end or design roles with no backend/architecture component; on-call-heavy support rotations with no engineering ownership attached; roles requiring daily in-person presence in an office outside the Albany and Greenville areas.`,
  },
  {
    id: 'story-bio',
    url: '/story',
    title: 'My Story',
    section: 'Who Adam is',
    text: `Adam Matthew Steinberger is a Staff Software Architect and AI Automation Engineer based in Albany, New York, and Greenville, South Carolina. He builds AI systems that run inside enterprise environments: production platforms that handle real data, real security requirements, and real organizational complexity. He has 13+ years of professional software engineering experience. After those years, the hard part of the work is the design: a system shaped so that the people who inherit it receive a product that just works. That means architecture before code, juniors trained in parallel, and handoffs that hold.
His method on every engagement: ${method.join(', then ').toLowerCase()}.
What a team gets from Adam: decisions written down where the next engineer will find them, with the reasons and the sources, for the same reason a RAG pipeline cites its sources; one hard problem carried through to a lasting fix, with long stretches of focused time given to it; architecture settled before code, and juniors trained alongside, so the system ends up in the hands of someone who can own it; remote work from Albany, New York and Greenville, South Carolina, with a written record that carries the work across any distance; free and open-source software built in public, and an open door for a connection or a coffee.
Before Vizius: four consulting engagements in six months through Adam Matthew Steinberger LLC (a self-hosted RAG chatbot, a cloud RAG chatbot, a production push-notification system, and a codebase review with a refactor roadmap), and two years moving Lima One Capital's integration layer from Mulesoft to NestJS microservices.`,
  },
  {
    id: 'story-thinking',
    url: '/story',
    title: 'My Story',
    section: 'How Adam thinks about systems',
    text: `How Adam thinks about systems. He begins by taking the disguise off the problem: a request for a chatbot is usually a question about where a company keeps what it knows, and a request for automation is usually a question about which steps in a long manual process anyone still understands. He keeps asking why until the answer fits in one sentence. Then he holds the whole system in mind at once: the data, the people who touch it, the vendor behind the model, and the failure that has not happened yet. Most outages live in the seams between those parts, so he draws the seams first, and a design document comes before code. He notices the row that does not match: the one document that contradicts the other nine hundred is usually the one that matters, so he follows that row until he knows why it differs. The documentation is a deliverable, written as the work happens.
When he automates a process, he looks for the few steps that carry the weight and gives the rest to the machine. A model earns its place by passing checks he writes for it, he runs those checks on a local model before trusting any vendor's claim, and a person approves every step that matters. He learns a domain to the bottom: insurance, toll billing, lab calibration, identity governance, and payroll each arrived unfamiliar, and each time he stayed until he could draw the whole of it from memory and explain it to a junior engineer.
His plain test is that an idea he cannot explain to a newcomer in ordinary words is an idea he has not yet understood. That is why the teaching on this site, in the Novice to Navigator series and in the guide to a first run with vibey, is written as a conversation between Professor Feynman and a student named Daniel.`,
  },
  {
    id: 'story-vizius',
    url: '/story',
    title: 'My Story',
    section: 'The Vizius Group engagement',
    text: `Adam spent a year as Senior Azure & AI Development Engineer at The Vizius Group, a cybersecurity firm in Greenville, SC (September 2025 to August 2026). Availability: ${availabilityHeading()}. At Vizius he was sole architect of an AI governance gateway (five model vendors (Azure AI, Anthropic, OpenAI/Codex, Cursor, Grok, Gemini) behind one policy-enforced OpenAI-compatible API with per-project USD cost caps, multi-unit rate limiting, an HMAC-signed hash-chained audit trail, and Entra ID / workload identity auth with no API keys; three product teams were migrated onto it and their credentials retired), co-lead of a 20-microservice AI payroll automation platform (~420k lines, four human-approved phases, 585 test modules, Terraform/Helm/GitOps on private AKS; architecture production-ready at day 45, junior developer trained in parallel now owns it), lead of a technical report generation platform (event-driven ingestion, multi-vendor instrument parsers, standards-aware deterministic analysis plus LLM review, SAML 2.0 + Entra SSO, SOC 2 readiness assessment and threat model), sole author of two identity-governance-as-code control planes for a SOX-regulated enterprise (a kopf Kubernetes operator with fully secretless multi-tenant auth and LLM-drafted PRs; an IdP governance platform managing 40 resource kinds through six addressing patterns with human-gated destructive drift and point-in-time reversion; plus a versioned sync API for 114+ directory groups), sole author of a multi-system ticket relay (N-way version vectors, echo suppression, conflict policy engine, 653 tests at 93% coverage, import-linter-enforced pure domain, property/mutation/chaos tested), and lead of a multi-tenant observability portal (three data planes with freshness tags on every payload). He authored the shared Python platform library vibey-bootstrap (formerly azure-bootstrap; three major versions on PyPI, adopted by 17+ repos), implemented secretless DevSecOps (OIDC workload identity federation across 20 CI workflows in 9 repos; SAST, SCA, IaC scanning, secret detection, SBOM, Cosign keyless signing, Kyverno/OPA admission), and did security self-reviews that closed an auth bypass, path traversal, SSRF, timing-unsafe comparison, an injection flaw, and an over-scoped CI credential. Non-code work: five formal architecture document sets (~180 pages, including a 43-page design / 10-page executive summary / one-sheet package and a STRIDE threat model), identity-governance advisory for ~5,700 workforce identities (20-page market survey, 11-page platform decision report, 14-page API/SDK/MCP coverage assessment across eight platforms, GxP-classified functional specifications, SOX-to-IAM risk mapping), the Security-First Scrum framework (framework, two training manuals, four AI-agent rulesets), an evidence-based delivery velocity playbook, a ~110,000-word technical reference library later published as vibey-skills, mentoring junior developers across three projects, and the firm's LinkedIn thought-leadership program (audit, 28-week playbook, a narrative white paper on export-control compliance and cloud enclave architecture that he produced and wrote from recorded expert interviews, and a six-post distribution series). Client identities, credentials, endpoints, and commercial terms are not disclosed.`,
  },
  {
    id: 'volunteer-project-excite',
    url: '/work/project-excite-relay',
    title: 'Project Excite (volunteer)',
    section: 'Volunteer work',
    text: `Since April 2026 Adam has volunteered (unpaid, concurrent with full-time work) as software architect for a nonprofit AI apologetics chat platform: a Next.js seeker-facing app plus a Laravel/Filament backend hub. His main contribution is Project Excite, an adapter-based relay microservice that hands a seeker from the AI to a live volunteer on Chatwoot or EchoGlobal: an abstract adapter interface with a concrete adapter per platform, an explicit session state machine with idempotent multi-trigger teardown, a Redis-backed session manager, HMAC-verified inbound webhooks, QStash-queued delivery, Pusher real-time events, and a shared in-session @agent assistant. He wrote three technical executive summaries (April 2026) and a unified relay schema reference (June 2026) before implementation, then shipped across split PR stacks (schema, relay lib, relay HTTP, backend proxy, client UI, Filament admin monitoring) with Drizzle migrations, Sanctum-token relay sessions, and encrypted credential casts; he also hardened the seeker app (XSS via DOMPurify, CORS allowlist, Sentry PII off, chat-completions rate limiting) and repaired CI/PHPUnit. About 68 commits so far. Separately, in 2026 he authored business plans and software architecture documents for two SaaS concepts of his own: a mobile-first social platform (React Native, FastAPI, Azure Container Apps, PostgreSQL) and a decentralized confidential-AI protocol, neither of which he names publicly.`,
  },
  {
    id: 'volunteer-apg-insight',
    url: '/work/apg-insight-monthly-elt',
    title: 'APG Insight (volunteer)',
    section: 'Volunteer work',
    text: `Also as a volunteer architect for the same nonprofit AI chat platform, Adam designs APG Insight, a monthly pipeline that works out what people talk about in the chat with no list of subjects written in advance. It is built in Python with dbt on PostgreSQL (and on DuckDB for offline runs). Multilingual sentence embeddings of a stratified sample are clustered into 40 micro-topics and merged into 12 categories; a local open-weight model (Qwen3-4B) judges whether each category is a real subject and writes its headline; every message joins its nearest category and up to two more, and a message no subject claims goes to a non-topical bucket. Categories keep their keys from run to run because each run's clusters are matched to the last run's by centroid, and a stability check refits on subsamples. Each run also splits large, stable categories into named subtopics up to three levels deep, and an optional tone stage scores messages from Hostile to Friendly using the local model as a teacher on a sample and a trained classifier as the student for the rest, with the student checked out of fold. dbt traces conversations from message structure so topic and tone roll up per conversation. A public portal lets a visitor ask what a month talked about: the question is matched against the month's message vectors and split into topics that come from the data, no language model sees the question, counts are rounded to five, and a count is public only when ten different people stand behind it. Each secret has exactly one reader, so a compromised portal cannot reach the pipeline or the text. Discovery and assignment for 120,901 messages take about two minutes on a 24 GB laptop, and a 27 GB SQL dump of 5.14 million rows is read in about 2.5 minutes without being restored. The repository has 120 architecture decision records and 100% branch coverage on more than 4,500 tests, and a queue-driven Helm and Kustomize install is exercised on minikube. A dbt step that ran 4 hours 20 minutes without finishing now builds in about a minute. The source repository is private and the portal is built and tested but not deployed yet.`,
  },

  {
    id: 'story-timeline',
    url: '/story',
    title: 'My Story',
    section: 'Career timeline',
    text: `Career timeline: B.A. Computer Science, Skidmore College (2012). Town & Country Computer Services, junior engineer, insurance software (2013-2015). New York State Insurance Fund: migrated VB6 to C# MVC, mentored junior devs (2015-2019). Bestpass: toll billing systems, introduced automated testing to a legacy codebase (2019-2020). Akmazio: led Agile delivery for a mobile networking platform (2020-2021). Certified ScrumMaster (2021). LeaseTrack: Python + AWS Textract for insurance document parsing (2021-2022). Transcat: .NET Web APIs and React for lab equipment calibration (2022-2023). Lima One Capital, Greenville SC: NestJS/gRPC microservices suite, replaced legacy Mulesoft (2023-2025). Adam Matthew Steinberger LLC: self-hosted RAG, cloud RAG, production push notifications (March-August 2025). The Vizius Group: Senior Azure & AI Development Engineer (September 2025-August 2026). vibey released on PyPI, with the whole *loop family in one MIT-licensed distribution (September 2026). engineering-influence released on PyPI, an MIT-licensed pipeline that writes a book on a local model and builds the files KDP asks for (November 2026). vibey reached its first stable release (December 2026). The Apologist Project: volunteer software architect (April 2026-present). Availability: ${availabilityHeading()}.`,
  },
  {
    id: 'evidence-staff',
    url: '/hire-me',
    title: 'Hire Me',
    section: 'Staff-level evidence',
    text: `Staff-level evidence for Adam Matthew Steinberger. ${evidenceText(staffEvidence)}`,
  },
  {
    id: 'vibey-conductor',
    url: '/work/vibey-conductor',
    title: 'vibey: Ledger-Mediated Orchestration',
    section: 'What vibey guarantees',
    text: `vibey is Adam's free and open-source (MIT, PyPI, vibey-engine) AI principal software engineer: a copilot for a Claude Code or Codex session that takes work from the first question to reviewed code. It questions you until the specification is testable, plans, builds each piece in its own git worktree, runs the checks, repairs what fails, and brings the result back for a person to decide. It works beside Claude Code and Codex and drives them; it does not replace them. ${evidenceText(vibeyGuarantees)} Can vibey run on local models? Yes, when you switch one on. The default engine is the Claude Code CLI, which is paid and sends code to a cloud model. The local engine is gptossloop (GPT-OSS 20B on Ollama), switched on with VIBEY_FEATURE_GPTOSSLOOP=1; it costs nothing per token, needs a machine with 24 GB of memory, and is slower and weaker than the paid engines. Once it is on, build work goes to it first. Design research still searches the web. Limits: spending is uncapped until you set a cap, and the full pipeline was validated live on an earlier set of engines and has not been repeated on today's. Adam began vibey in July 2026, and its first stable release came out in December 2026. Its hard calls are argued in more than 140 architecture decision records. The design is written up in the paper "Ledger-Mediated Orchestration: Vendor-Independent Autonomous Software Delivery over a Pool of Coding Agents" (not refereed), published at ${VIBEY.paperHtml}. To try it, start at /join-me#developers.`,
  },
  {
    id: 'engineering-influence',
    url: '/work/engineering-influence',
    title: 'engineering-influence: Books Written and Packaged for KDP',
    section: 'Book pipeline',
    text: `engineering-influence is Adam's open-source (MIT, PyPI) pipeline that turns an idea into the files Amazon KDP asks for: an interior PDF, an EPUB, covers, a listing with seven keywords, and a quality report. It reached 1.0 and its first stable release on PyPI on 30 November 2026, four weeks after the first commit. A non-fiction run writes a brief, positioning, research from live pages, an outline and the listing text, then drafts each chapter in order, edits it in three passes (structure, lines, copy), fact-checks it, and builds it. A novel adds a story bible that every chapter is checked against, a beat sheet and a continuity pass. By default the writing model is GPT-OSS 20B running locally through Ollama, so it costs nothing per word and the manuscript stays on the machine; hosted models work by profile with a spending cap, and a budget planner reserves the cost of finishing the book before it spends on revisions. A run that stops or crashes resumes at the next stage without paying for a finished one twice. It has a Python SDK, a REST API, an MCP server, signed webhooks and a Claude Code skill. The checks are built so a model cannot talk past them: a factual claim counts only when the code finds the model's quoted words in a page it fetched, and a Bible quotation is compared with six public-domain translations that ship with the product. It enforces 100% line and branch coverage and has 18 architecture decision records. It has been run end to end on the local model for a full-length non-fiction book of about 143,000 words and a 30-chapter novel of about 133,000 words, each taking about a day on one laptop; both runs needed fixes, which is why the checks exist (the Scripture check flagged dozens of misquoted verses, and a model answer limit that stopped the novel is now 16,384 tokens). Limits, stated plainly: a person reads the book before it is published, the checks catch a broken file and not a dull chapter, and nothing is uploaded to KDP for you because KDP has no publishing API. The interior, EPUB and cover files for the books on the Books page are built with this toolchain. Source: https://github.com/the-vibey-project/engineering-influence and https://pypi.org/project/engineering-influence/.`,
  },
  ...expertiseChunks(),
  {
    id: 'expertise-stack',
    url: '/expertise',
    title: 'Expertise: The stack',
    section: 'Full technical stack',
    text: `Full stack: ${fullStack().join(', ')}.`,
  },
  {
    id: 'open-source',
    url: '/open-source',
    title: 'Open Source',
    section: 'Packages',
    text: `Adam's open-source work is MIT licensed, lives in one repository (https://github.com/the-vibey-project/vibey), and ships as one PyPI distribution, vibey-engine: uv tool install vibey-engine installs the vibey command, every *loop engine, and the tools. The old per-package repositories and PyPI projects no longer exist. vibey is a free and open-source AI principal software engineer, a copilot for a Claude Code or Codex session, with its queue and ledger in PostgreSQL. You direct it from Claude Code, Claude Desktop, Codex, Cursor, VS Code, Gemini CLI, Zed, or the command line. The *loop engines run the coding agents: claudeloop (Claude Code, the default) and codexloop (OpenAI Codex) are paid and bill your own account; gptossloop (GPT-OSS 20B through Ollama) and qwenloop (Qwen 3 14B) are local and opt-in. A local engine that is switched on gets build work before a paid one. They tell an exhausted rate-limit window apart from exhausted credits. The Cursor and Antigravity runners were retired (ADR-0078), and a configuration that still names them is refused. vibey-gh is release automation for GitHub repositories (provenance, merge train, releases, documentation maintenance); vibey-skills is a Claude Code plugin marketplace of evidence-grounded practitioner references (more than a hundred plugins and several hundred skills); vibey-bootstrap (formerly azure-bootstrap) is the Azure Functions cross-cutting layer used across 17+ repos. The site lists the packages by name and does not state a count.`,
  },
  {
    id: 'books',
    url: '/books',
    title: 'Books',
    section: 'Books on Amazon',
    text: `${booksSummary()} Each format has its own Amazon link on the books page; the site states no prices, ratings or review counts. Novice to Navigator, the free 33-article series on AI chatbots for business, is a separate web series at /novice-to-navigator and stays apart from these books. Some of the books are also short courses at Learn with Adam (${LEARN.url}).`,
  },
  ...learnChunks(),
  {
    id: 'essays',
    url: '/essays',
    title: 'Essays',
    section: 'Personal essays',
    text: `Adam also writes personal essays, collected at /essays: ${essaysSection.description} ${essaysSection.botNote}`,
  },
  {
    id: 'writing-articles',
    url: '/writing/articles',
    title: 'Articles',
    section: 'Faith articles',
    text: `Adam's articles for Jewish seekers and believers are collected at /writing/articles: ${writingArticlesSection.description} ${writingArticlesSection.botNote}`,
  },
  {
    id: 'readiness-quiz',
    url: '/novice-to-navigator/readiness',
    title: 'Chatbot Readiness Quiz',
    section: 'Interactive quiz',
    text: `Adam built an interactive Chatbot Readiness Quiz, a 15-factor, four-pillar self-assessment (Organizational, Technical, Security & Compliance, Operational) that scores an organization's readiness to deploy a custom AI chatbot, based on the "Four Pillars of Chatbot Readiness" framework from his Novice to Navigator book.`,
  },
  ...joinMeChunks(),
  ...freelanceChunks(),
  {
    id: 'chat',
    url: '/chat',
    title: 'Ask about Adam',
    section: 'Chat',
    text: `"Ask about Adam" is a small RAG chat assistant that answers questions about Adam's work, his technical stack, his open-source project vibey, and how to try it. It lives full-page at https://chatwithadam.matthewsteinberger.com (also reachable at /chat) and as an inline widget on the homepage. It answers only using facts published on this site and is capped at six questions per session. For anything more, visitors can use the contact form or read the Try vibey page.`,
  },
];
