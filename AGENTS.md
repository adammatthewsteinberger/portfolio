# AGENTS.md

Guidance for AI coding agents (Claude Code, Cursor, Codex CLI, Gemini CLI, Copilot, Windsurf, and others) working in this repository. This is the canonical, vendor-neutral source of truth — `CLAUDE.md`, `WARP.md`, `GEMINI.md`, `.agent`, and `.agents` are all symlinks to this file, so every tool reads the same content. `.cursor/rules/project.mdc` is a thin Cursor-native pointer at this file (Cursor rule files use a special frontmatter format Cursor requires, so it can't be a plain symlink).

## What this is

Free and open-source: code under MIT (`LICENSE`), written content under CC BY 4.0 (`LICENSE-CONTENT.md`). Public repository: https://github.com/adammatthewsteinberger/portfolio.

`vibewithadam.matthewsteinberger.com` — Adam Matthew Steinberger's site, positioned as **Staff Software Architect & AI Automation Engineer**. It is not a generic business template: it is the front door to Adam's free and open-source work, plus a portfolio, blog, educational content hub, and lightweight RAG-powered Q&A widget, all served from one Next.js app. It has **six tracks, in this order** (`src/data/tracks.ts`): **(1) open-source developers who want to try vibey** — the primary audience; **(2) teams with a fixed-scope freelance project** — `/freelance`; **(3) universities and academia**; **(4) governments and military**; **(5) nonprofits**; **(6) industry hiring teams** for Staff+ and forward-deployed roles — `/hire-me`. Audiences 1, 3, 4, and 5 live on `/join-me` as `#developers`, `#academia`, `#governments`, and `#nonprofits`, all driven by `src/data/audiences.ts`. The retired consulting pitch stays retired (the-vibey-project/vibey#238): no call booking, no open-ended consulting catalogue, no executive edition — freelance work came back as fixed-scope packages that start with a written brief. See "Audiences".

## Tech stack (verify before trusting anything older)

- **Framework**: Next.js 16.3 (`^16.3.3`), App Router, React 19.2, TypeScript 5 (strict mode)
- **Styling**: **Tailwind CSS v4** via `@theme` tokens in `src/app/globals.css` — there is no `tailwind.config.js`; the theme is entirely CSS-native. Colors are defined as CSS custom properties (`oklch()` primitives → semantic tokens → component usage) and referenced in JSX as `text-[var(--color-text-primary)]` etc. **Do not use Bootstrap** — despite what stale docs elsewhere may say, Bootstrap was removed.
- **Content**: Markdown + `gray-matter` frontmatter, rendered with `react-markdown` + `remark-gfm` + `rehype-highlight`
- **Forms**: `@formspree/react` for the contact form
- **RAG bot**: `@anthropic-ai/sdk` (Claude) + `minisearch` (BM25 lexical retrieval, no vector DB/embeddings vendor)
- **Validation**: `zod` for the `/api/ask` request/response contract
- **Testing**: Vitest 5 + React Testing Library + `@testing-library/user-event`, coverage via `@vitest/coverage-v8` — **100% statements/branches/functions/lines required**, enforced in `vitest.config.ts`. Playwright for e2e (`e2e/*.spec.ts`).
- **Tooling**: ESLint 9 flat config (`eslint.config.mjs`, `eslint-config-next`), Husky pre-commit/pre-push hooks, `lint-staged`
- **Deployment**: Cloudflare Workers via `@opennextjs/cloudflare` (`wrangler.jsonc`, `open-next.config.ts`), deployed by `.github/workflows/deploy.yml` on push to `main`; no `tailwind.config.js`, no `postcss.config.js` beyond `@tailwindcss/postcss`

If you find code, comments, or docs claiming Bootstrap, Next 15.x, or a `tailwind.config.js`, they are stale — trust this file and the actual `package.json`/`src/` tree over them.

## Directory structure

```
src/
├── app/                          # Next.js App Router — one folder per route
│   ├── layout.tsx                # Root layout: metadata, JSON-LD (Person + WebSite), GA4, self-hosted fonts (fonts.ts)
│   ├── page.tsx                  # Homepage
│   ├── story/                    # "About" page (renamed from /about; old URL 301s in next.config.ts)
│   ├── join-me/                  # The primary page: developers (how to try vibey), then governments and military, then universities and academia — see "Audiences"
│   ├── freelance/                # Second track: fixed-scope packages, how an engagement runs, the working agreement, the written brief, FAQ (src/data/freelance.ts); Service + FAQPage JSON-LD
│   ├── hire-me/                  # Third track: target roles, availability (src/lib/availability.ts), Staff-level evidence (src/data/evidence.ts), résumé, contact form
│   ├── chat/                     # Full-page "Ask about Adam" chat; served at chatwithadam.matthewsteinberger.com via host rules in next.config.ts
│   ├── expertise/                # 10 technical pillars, CEO/engineer dual-audience copy
│   ├── work/, work/[slug]/       # Case studies (renamed from /projects; old URL 301s)
│   ├── open-source/              # Package showcase: one repo (the-vibey-project/vibey), one PyPI distribution (vibey-engine, which installs the `vibey` command); links from src/data/open-source.ts
│   ├── writing/                  # Hub linking to Blog, Novice to Navigator, Books
│   ├── writing/articles/, he/writing/articles/  # Humbleberger Ministries articles, each with a Hebrew (RTL) twin of the same slug; one shared ArticleList/ArticleDetail pair in src/components renders both languages (src/data/writingArticles.ts)
│   ├── blog/, blog/[slug]/       # 110+ posts, dynamic OG images, JSON-LD Article schema
│   ├── novice-to-navigator/      # 33-article free educational series + readiness quiz
│   │   └── readiness/            # Interactive chatbot-readiness quiz (client component)
│   ├── books/                    # All of Adam's books, grouped (Living Waters trilogy, then the rest), each format linked to Amazon; source: src/data/books.ts
│   ├── contact/, privacy/, site-directory/
│   ├── api/ask/route.ts          # RAG bot streaming endpoint (see below)
│   ├── feed.xml/route.ts         # RSS 2.0
│   ├── sitemap.ts                # Dynamic sitemap, real per-post lastModified dates
│   ├── opengraph-image.tsx       # Root OG image (edge runtime)
│   ├── blog/[slug]/opengraph-image.tsx, work/[slug]/opengraph-image.tsx  # Per-page OG images; fonts loaded as bundled assets (no fs) so they run on Workers
├── components/                   # Shared React components; layout/ has Header + Footer; Icon.tsx + icons/sprite.ts (inline SVG, generated by scripts/build-icon-sprite.py — no icon font)
├── content/
│   ├── blog/*.md                 # 115 posts
│   ├── projects/*.md             # 20 case studies
│   ├── articles/*.md             # 33 Novice to Navigator articles
│   └── writing-articles/         # Ministry articles: *.md in English, he/*.md the Hebrew twins (same file names)
├── data/                         # Metadata arrays (articles.ts, projects.ts, open-source.ts, expertise.ts, audiences.ts, quickstart.ts) + kb-sources.ts (KB chunks for expertise are generated from expertise.ts)
├── lib/                          # Content utils (blogUtils, projectUtils, markdownUtils), analytics.ts, hostRouting.ts, siteEnv.ts, ask/ (RAG bot retrieval + rate limiting)
├── hooks/                        # useConsent, useBotDetection, useScrollDepth
├── test/setup.ts                 # Vitest global setup (jsdom polyfills, mocks)
└── generated/kb.json             # RAG bot knowledge base — GITIGNORED, rebuilt by scripts/build-kb.ts before dev/build/test/typecheck
scripts/
├── build-kb.ts                   # Chunks src/data/kb-sources.ts + live project/blog content into src/generated/kb.json
└── generate-ebook.ts             # Builds the Novice to Navigator PDF/EPUB from articles
e2e/                               # Playwright specs
```

## Content model — frontmatter schemas

Adding content means adding a `.md` file with the right frontmatter, **not** editing a database. Match these schemas exactly (see `src/lib/*Utils.ts` for the TypeScript interfaces that parse them):

- **Blog** (`src/content/blog/*.md`): `title, description, category, author, publishedDate ("YYYY-MM-DD"), readTime, tags[], featured?`
- **Projects/case studies** (`src/content/projects/*.md`): `title, subtitle, description, category, heroTitle, heroSubtitle, technologies[], duration, status (completed|ongoing|archived), challenge, solution, results, techStack, architecture, lessons`
- **Articles** (Novice to Navigator, metadata in `src/data/articles.ts`, body in `src/content/articles/*.md`): `slug, title, description, section, sectionDescription, order`

After adding a `.md` file, also add its slug/metadata to the corresponding `src/data/*.ts` array where one exists (projects and articles are metadata-array-driven; blog is directory-driven via `getAllBlogSlugs()`).

## Learn with Adam (the course site)

`learnwithadam.matthewsteinberger.com` is a separate site (its own repository, running on the MIT-licensed engine `the-vibey-project/arcadia`), advertised from this one. **One source**: `src/data/learn.ts` holds the URL, the summary, the course list and its groups. The homepage `#learn` section, the Writing hub card, the Books and Essays notes, the footer link, the site directory, the KB chunks (`learnChunks()`), and `public/llms.txt` all read it or repeat it, and `src/data/__tests__/learn.test.ts` checks that they agree. The engine's own entry lives in `src/data/open-source.ts` as `COURSE_ENGINE`, beside `BOOK_PIPELINE`. Rules: **state no price** (the Learn site lists its plans), **state no lesson, chapter or essay count** (they grow with the courses), and link every course to its own `/courses/<slug>` page on the Learn site. A new course goes into `learnGroups` and into `public/llms.txt` by title.

## Content integrity rule

Do not invent or round up metrics in case studies, blog posts, or anywhere else on the site. Every stat on `/work/*` should be traceable to the résumé, LinkedIn, or a source doc — if you can't verify a number, use honest qualitative language instead ("significant growth" rather than "10x growth"). This has already caused one cleanup pass (removing fabricated percentages from several case studies) — don't reintroduce the pattern.

## Voice

Every word a visitor, a crawler, or the chat bot can reach follows `docs/voice.md`. The rules a machine can check are enforced by `src/__tests__/voice.test.ts`:

- **No em dash and no en dash**, in copy or in comments. Ranges take a hyphen ("2013-2015") or "to".
- **No contrast framing**: no "isn't X, it's Y", "not just X but Y", "X, not Y", "rather than". Say what the thing is.

The rest is craft, and `docs/voice.md` holds it: the C. S. Lewis register (plain words, one concrete picture per idea, quiet confidence); intelligence shown through depth and specifics and never claimed; and teaching written as a dialogue between **Professor Feynman** and a student named **Daniel**, using the Feynman method (name the idea plainly, give a picture, have the student explain it back and find the gap, simplify again). Dialogue lines are always original. Do not put version numbers of vibey or vibey-engine in copy; they go stale on every release.

## Audiences (open source first, freelance second, hiring sixth)

The site serves tracks in priority order — open-source developers, freelance clients, universities and academia, governments and military, nonprofits, then industry hiring teams (`src/data/tracks.ts` drives the homepage "Who This Is For" cards; the header keeps three entries, Try vibey, Freelance, and Hire Me, because `/join-me` covers the open-source audiences). The consulting pitch retired by the-vibey-project/vibey#238 stays retired; freelance work is a different, narrower thing. Concretely:

- **One primary page.** `/join-me` has four sections: `#developers` (try vibey: the quickstart, what a first run is like, good first things to try, and where to send feedback; the contributor path lives in vibey's own CONTRIBUTING.md, linked once), `#academia` (the research paper, the book, `CITATION.cff`, reproducibility, open licenses, research collaboration — and no claimed affiliation), `#governments` (what vibey offers, each claim linked to its source in the vibey repo, contact through official channels, and an explicit statement that the page claims no government or military customer, contract, clearance, accreditation, or endorsement), and `#nonprofits` (license, cost ceiling, own hardware, audit ledger, human approval, documentation book, each claim linked to its source in the vibey repo, and an explicit statement that the page claims no nonprofit customer, partnership, grant, or endorsement).
- **Try it, first.** vibey has shipped a stable release, so the site invites developers to run it. It never recruits volunteers or describes vibey as unfinished; `src/__tests__/try-vibey.test.ts` enforces it. The page keeps its `/join-me` address because other sites link to it.
- **One source.** `src/data/audiences.ts` holds the audiences, the first-run steps, the things to try, and the claims. `/join-me`, the homepage "Who This Is For" cards, `/contact`, `MultipleCTAs`, the site directory, and the chat bot's knowledge base (`joinMeChunks()` in `src/data/kb-sources.ts`) all read it, so they cannot drift. Every claim must be traceable to the vibey repository; what the local path covers is stated as far as the repository shows it (the Claude Code CLI is the default engine since ADR-0107; the local engines are opt-in, design research still searches the web, and nothing claims an end-to-end offline or air-gapped pipeline), and nothing claims an SBOM, which vibey does not publish. The retired Cursor and Antigravity runners (vibey 4.0.0, ADR-0078) must not be named as current engines, nor the krypton apps (ADR-0108) as current apps — `src/data/__tests__/open-source.test.ts` enforces it.
- **Freelance, second.** `/freelance` offers fixed-scope packages, each copied from the résumé with a proof line linked to its case study (`src/data/freelance.ts` — one source for the page, the KB via `freelanceChunks()`, and `public/llms.txt`). The rules, all enforced by `src/data/__tests__/freelance.test.ts`: **no price on the site** (prices are quoted per package on the platform listing or in the written scope); **no call booking** (an engagement starts with a written brief, calls optional); **no platform claim the site cannot show** — a platform (Upwork, Fiverr Pro) renders only once its `profileUrl` is set, and no rating, badge, or review count is ever stated; **a client met on a platform stays on that platform**; AI assistance is disclosed up front and a person signs off every deliverable. The working agreement (written brief, set reply windows, acceptance checklists, a risk register, a cap on concurrent engagements) is stated as what the client can count on — keep it in that register.
- **Industry hiring, sixth.** `/hire-me` is served again — target roles, availability, Staff-level evidence, how Adam works, the résumé, and the contact form. It is linked from the header (last, after Try vibey and Freelance), the homepage "Who's Behind It" section and closing CTA, `/join-me`'s footer, the sitemap (priority below `/join-me` and `/freelance`), and the site directory. Staff-level evidence and vibey's guarantees come from `src/data/evidence.ts` (one source for the homepage, `/hire-me`, and the KB); availability copy comes from `src/lib/availability.ts`, never a literal. The site never names a target employer: it describes the work those roles do (forward-deployed engineering, AI platform and identity, regulated and public-sector deployments), and the chat bot's prompt forbids speculating about employers.
- **Retired, with redirects.** The executive edition (`/for-executives/*`) existed to sell — hire full-time, or engage the LLC — so each page redirects to the engineering page it mirrored (`/`, `/work`, `/work/:slug`, `/contact`). The consulting catalogue (`/services`, `/services/:slug`, and its legacy root aliases like `/ai-greenville.html`) redirects to `/`. The consulting calls to action at the end of blog posts and Novice to Navigator articles are gone. All redirects are in `next.config.ts` and tested in `src/__tests__/next.config.test.ts` and `e2e/redirects.spec.ts`.
- **Enforced, not promised.** `src/__tests__/no-client-seeking.test.ts` scans every copy surface (`src/app`, `src/components`, `src/data`, `src/lib`, `src/hooks`, `public/llms.txt`, and all Markdown under `src/content`) for consulting and booking copy and for links to the retired executive and consulting pages, and asserts `/freelance` and `/hire-me` exist. If you have a legitimate new use of a guarded phrase, add a narrowly scoped exception there with a comment saying why.

## The RAG bot (`/api/ask`)

"Ask about Adam" — a small Claude-powered Q&A widget on the homepage (`src/components/AskAdam.tsx`), backed by `src/app/api/ask/route.ts`.

- **Knowledge base**: `scripts/build-kb.ts` combines curated static text (`src/data/kb-sources.ts`) with live project (`getAllProjects`/`getProjectBySlug`) and recent blog (`getAllBlogPosts`) content into `src/generated/kb.json` — chunked to ~900 chars per chunk. This file is **gitignored** and regenerated by `predev`/`prebuild`/`pretest`/`pretest:coverage`/`pretypecheck` npm hooks (`scripts/build-kb.ts`), so it's never stale in CI or on a fresh clone, and never committed.
- **Retrieval**: `src/lib/ask/kbIndex.ts` builds an in-memory MiniSearch (BM25) index from `kb.json` on first use — no vector DB, no embeddings API.
- **Model**: `claude-sonnet-5`, streamed via `@anthropic-ai/sdk`'s `client.messages.stream()`, thinking disabled for latency, `max_tokens: 400`. System prompt is rebuilt per-request from the top-5 retrieved chunks — see `buildSystemPrompt()` in the route.
- **Guardrails**: feature-flagged off unless both `ASK_BOT_ENABLED=true` and `ANTHROPIC_API_KEY` are set (checked via `GET /api/ask`, which the widget polls on mount and renders nothing if disabled); 6-turn session cap enforced client- and server-side; honeypot field; in-memory per-IP rate limiting and a daily output-token spend cap in `src/lib/ask/rateLimit.ts` (documented there as best-effort only — it resets on cold start and doesn't share state across Worker isolates, which is an accepted tradeoff for this widget's stakes); system prompt forbids inventing facts (dates, titles, customers, contracts, affiliations), deflects hiring and consulting questions to `/join-me`, and requires citing the source page. When `checkDailySpendCap()` fails or Anthropic returns a credit/billing error (`isCreditsExhausted()` in `src/lib/ask/messages.ts`), the API surfaces the `OUT_OF_COFFEE` message with a `/join-me` CTA instead of a generic failure string.
- If you add new pages that should be answerable by the bot, add curated source text to `src/data/kb-sources.ts` — don't try to scrape JSX from page components, the bot should only ever answer from hand-reviewed text.

### Chat subdomain (`chatwithadam.matthewsteinberger.com`)

The RAG chat is also hosted as a full-page experience at `https://chatwithadam.matthewsteinberger.com/` (rendered by `src/app/chat/page.tsx`). Host-based routing rules live in `next.config.ts` via `rewrites()` and `redirects()` using `has: [{ type: 'host', value: '<host>' }]` conditions:
- **Rewrite**: Requests to `chatwithadam.matthewsteinberger.com/` are rewritten to `/chat` (URL stays clean at the root, HTTP 200).
- **Redirects**:
  - `chatwithadam.matthewsteinberger.com/chat` permanently redirects (308) to `https://chatwithadam.matthewsteinberger.com/`.
  - Non-chat pages on `chatwithadam.matthewsteinberger.com` (e.g. `/story`, `/work/*`) permanently redirect (308) to `https://vibewithadam.matthewsteinberger.com/:path` (query strings preserved; `/api/*`, `/_next/*`, and static assets excluded via regex lookahead).
  - `vibewithadam.matthewsteinberger.com/chat` permanently redirects (308) to `https://chatwithadam.matthewsteinberger.com/`.
  - `localhost` and preview hosts are untouched so `/chat` serves directly.

This allows both the primary site and the chat subdomain to be served from the same Next.js application on a single Cloudflare Worker (both hosts are custom domains in `wrangler.jsonc`) without middleware or separate deployments.

## Development commands

```sh
npm run dev              # Dev server (Turbopack). predev rebuilds the KB first.
npm run build             # Production build. prebuild rebuilds the KB first.
npm start                 # Start production server
npm run lint / lint:fix   # ESLint
npm run typecheck         # tsc --noEmit (pretypecheck rebuilds the KB first — kb.json is a resolveJsonModule import, so it must exist for TS to resolve it)
npm run test               # Vitest (pretest rebuilds the KB first)
npm run test:coverage      # Vitest with coverage — must stay at 100% across all four metrics
npm run test:e2e           # Playwright
npm run build-kb           # Manually rebuild src/generated/kb.json
npm run generate-ebook     # Rebuild the Novice to Navigator PDF/EPUB
npm run worktree:deps      # Bootstrap node_modules inside a git worktree by cloning the main checkout's (used by vibey BUILD worktrees)
```

Husky runs `lint-staged` + `npm run typecheck` on pre-commit, and `npm run test` + `npm run build` on pre-push — both paths already rebuild the KB via the hooks above, so you don't need to run `build-kb` manually before committing.

## Conventions

- **Path alias**: `@/*` → `./src/*` (see `tsconfig.json`)
- **Styling**: Tailwind utility classes + CSS custom properties for theme tokens (`var(--color-text-primary)` etc.), defined in `src/app/globals.css`. Never hardcode hex colors in JSX — use a theme token, and if the color you need doesn't have one, add it to `globals.css` first.
- **Server-first**: default to Server Components; add `'use client'` only at the leaf that actually needs interactivity/state (see `AskAdam.tsx`, `AudienceToggle.tsx`, `ReadinessQuiz.tsx` for examples of the pattern)
- **No pricing and no consulting pitch anywhere on the site** — both were deliberate removals; don't reintroduce dollar figures or consulting and booking calls to action (see "Audiences"). Freelance copy belongs on `/freelance` and job-seeking copy on `/hire-me`; both stay behind the open-source work.
- **Page titles leave the name to the template.** The root layout's `title.template` appends "| Adam Matthew Steinberger", so a page's own `title` must not repeat it (only `openGraph.title` carries the name, since no template applies there). `src/__tests__/metadata.test.ts` checks every listed page.
- **Books are on sale on Amazon; the site shows no prices.** `/books` links each format (Kindle, Paperback, Hardcover) to `https://www.amazon.com/dp/<ASIN>` from `src/data/books.ts`, the one source for the page, its JSON-LD, the KB (`booksSummary()`), and `public/llms.txt`. Titles, subtitles, and ASINs come from the KDP bookshelf; never state a price, rating, review count, or description that is not on it, and never link the author-only `kdp.amazon.com` dashboard. Add a format to the data when it goes live. The free Novice to Navigator web series is separate (`/novice-to-navigator`) and is not on `/books`. The newsletter CTA (Mailchimp, `https://eepurl.com/jiYXCQ`) stays in the footer and elsewhere.
- **Redirects** for renamed/merged routes live in `next.config.ts` under the `redirects()` function — add one there whenever a route is renamed or a duplicate page is merged, don't just delete the old page
- **Every page sets its own `alternates.canonical`** (static pages in `metadata`, dynamic routes in `generateMetadata`), and the root layout must never declare one — Next.js does not deep-merge `alternates`, so a root canonical is inherited verbatim by every page that omits it (that bug shipped once: every URL canonicalized to the homepage). `src/__tests__/canonicals.test.ts` guards both halves.
- **Never state a count of the open-source packages** — list them by name from `src/data/open-source.ts`. Counts drifted three times in a month; `src/data/__tests__/open-source.test.ts` fails on any spelled-out or numeric package count in `src/app`, `src/components`, `src/data`, or `public/llms.txt`.
- **Audience copy** (the four audiences, the first-run guide, the nonprofit, government, and academia claims) comes from `src/data/audiences.ts`, never a literal on a page.
- **Ministry articles are faith writing, not a track.** `/writing/articles` (and `/he/writing/articles`) hold the articles moved from the Humbleberger Ministries site, loaded by the same collection loader as the essays from `src/content/writing-articles` (English) and `src/content/writing-articles/he` (Hebrew twins, same file names, shared dates and tags). Frontmatter is only what the loader reads; the ministry site's testimonial, trust-badge, donation and conversion fields were deliberately dropped, and `src/__tests__/writing-articles-integrity.test.ts` fails if they return. Hebrew pages are canonical on their own `/he` URL, declare the English twin as an alternate, and carry the site-wide social card (the generated cards bundle Latin fonts only). Copy comes from `src/data/writingArticles.ts`; the site still states no price, donation appeal, or consulting call to action.
- **Expertise has one source**: `src/data/expertise.ts` drives the homepage specialties, `/expertise`, and the RAG KB chunks. Each pillar carries `engineer` + `rule` (rendered on the engineering pages) and `plain` (fed to the knowledge base only — never rendered on the pages; `src/__tests__/positioning.test.ts` checks).
- **Tests are colocated** in `__tests__/` directories next to the code they cover, and coverage must stay at 100% — see `vitest.config.ts` for the exact include/exclude globs (roughly: `src/lib`, `src/data`, `src/components`, `src/hooks`; `src/app/**` route handlers and pages are intentionally excluded from the coverage requirement, matching how `/api/ask/route.ts` and the OG image routes are handled)

## Audio (Kokoro, hosted on R2)

Every blog post, Novice to Navigator article and essay has a narrated version. The pipeline lives in `scripts/tts/` (a uv project pinned to Python 3.12) and nothing in it runs at build time.

- `extract.py` turns Markdown into speakable text: title and description first, code dropped, tables read row by row, links read as their text, dialogue speaker names kept.
- `generate.py` synthesizes with Kokoro-82M (MLX, voice `am_michael`), joins the clips, and encodes MP3 at 64 kbps mono into `scripts/tts/out/` (gitignored). It records `{url, sha256, durationSec, bytes}` per item in `src/data/audio-manifest.json`, keyed `collection/slug`. An item is regenerated only when the hash of its spoken text changes.
- `upload.sh` puts the files in the `portfolio-audio` R2 bucket (needs `npx wrangler login`), served from `https://listenwithadam.matthewsteinberger.com`.
- `src/lib/audio.ts` and `src/components/ListenToThis.tsx` read the manifest. A page shows its player only when the manifest has an entry, so an item with no audio shows nothing.

```sh
npm run audio:generate                       # everything whose text changed
npm run audio:generate -- --only blog/some-slug --dry-run
npm run audio:upload                         # upload what is new
```

**Regenerate after any copy edit** to a blog post, article or essay, then upload, then commit the manifest. Commit the manifest only after the upload, because the player links straight to R2. Generation runs at about real time on an M-series Mac, so a full run is a background job.

## Deployment (Cloudflare Workers)

The site runs on Cloudflare Workers through the OpenNext adapter — free plan: 100k requests/day, unlimited static bandwidth, no "site paused" mode. Netlify was dropped on 2026-08-28 after its free tier suspended the site.

- `wrangler.jsonc` — Worker name, `nodejs_compat`, the static-assets binding, `ASK_BOT_ENABLED` var, and the custom domains: **canonical** `vibewithadam.matthewsteinberger.com` (site) and `chatwithadam.matthewsteinberger.com` (chat); **deprecated** `hire.adam.*` and `chat.adam.*` (the homes until 2026-08-28) plus apex and `www`, all kept attached only so the Worker can 301 them to the canonical hosts with path and query preserved (`LEGACY_HOSTS` in `src/lib/hostRouting.ts`). Never remove a deprecated host from `routes` — inbound links and search results still use them.
- `worker-entry.ts` — the Worker's `main`: applies **host routing** (`src/lib/hostRouting.ts`, unit-tested) and then hands off to the OpenNext handler. The chat-subdomain rewrite/redirects and the deprecated-host 301s live there for production; the equivalent rules in `next.config.ts` remain for `next start`, previews, and tests — OpenNext's router does not honour host-conditioned rewrites or regex sources, which is why the Worker does it.
- `open-next.config.ts` — adapter config with the read-only **static-assets incremental cache**: OpenNext serves prerendered dynamic-segment pages (`/work/[slug]`, `/blog/[slug]`, …) and `force-static` routes from the incremental cache, so without it they 404 in production.
- **The cache key mapping (`src/lib/routeCacheKey.ts`, wired in `open-next.config.ts`).** Next 16.3 asks the cache for `/route-cache/<KIND>/<hash>/$/<path>`, while OpenNext writes the files by plain path, so every lookup missed and nothing prerendered was ever served from the cache. It failed silently with 200s: `x-nextjs-cache: MISS` on every route, `/feed.xml` with zero items, an empty blog index, and 404s on Markdown-backed slug pages. `routeCacheKey.test.ts` builds keys with Next's own `getRouteCacheKey`, so a future format change fails on the dependency bump. **After any Next or OpenNext upgrade, check a deployed slug page, not just the status codes**: `curl -sI /blog/<a real slug>` must be 200 and `/feed.xml` must contain `<item>`s. A `MISS` header on a prerendered route means the mapping has stopped working. Both deploy workflows now do this check themselves as their last step (`scripts/smoke-test.sh <base-url>`): the feeds must have items and a blog post, an essay, a Novice to Navigator article, and a case study (found through the live feeds and sitemap, so nothing is hard-coded) must return 200 with a heading. It retries for about two minutes after a deploy, runs last so a failure cannot skip the bot-secret sync, and can be run by hand against any host.
- OG-image fonts are embedded as Latin subsets in `src/app/_og/fonts.generated.ts` (regenerate with `scripts/build-og-fonts.py`); Workers cannot `fetch` bundled files or read the filesystem.
- **Preview site** — `develop` is live at `preview.vibewithadam.matthewsteinberger.com` / `preview.chatwithadam.matthewsteinberger.com`: a second Worker (`portfolio-preview`, the `preview` environment in `wrangler.jsonc`) deployed by `.github/workflows/deploy-preview.yml` on every push to `develop`, built with `SITE_ENV=preview` (`src/lib/siteEnv.ts`: `noindex`, a preview banner, no analytics; canonicals still point at production). `npm run deploy:preview` does it from a logged-in machine. Host routing treats the preview pair exactly like production (`HOST_PAIRS` in `src/lib/hostRouting.ts`).
- `npm run preview` — builds, populates the prerender cache, and serves the Worker locally with workerd (the truest local check). `wrangler dev` stamps every request with the **first** custom domain in `wrangler.jsonc`, so to exercise another host locally use `npx wrangler dev --host chatwithadam.matthewsteinberger.com` (or the apex) rather than a spoofed `Host` header. Raw `wrangler dev` after a build also needs `npx opennextjs-cloudflare populateCache local` first, or every prerendered slug route 404s. `npm run deploy` — builds and deploys with your own `wrangler login`. Production deploys run from `.github/workflows/deploy.yml` on every push to `main`.
- **The Workers runtime has no filesystem**, so every route that reads Markdown must be prerendered: `generateStaticParams` on `blog/[slug]`, `work/[slug]`, `novice-to-navigator/[slug]`, and `force-static` on `feed.xml`. Only `/api/ask` and the OG-image routes run on the Worker at request time, and they read nothing from disk (OG fonts are bundled assets). Adding a new dynamic route that calls `blogUtils`/`projectUtils`/`serviceUtils`/`markdownUtils` at request time will break in production — prerender it.
- `src/generated/kb.json` must exist before `next build`; `npm run deploy`/`preview` and the workflow run `npm run build-kb` first because the adapter invokes `next build` directly (not the npm `prebuild` hook).

### Secrets and variables

- `ANTHROPIC_API_KEY` — a GitHub Actions secret; the deploy workflow pushes it to the Worker with `wrangler secret put` on every run (it is never baked into the bundle). Pairs with `ASK_BOT_ENABLED=true` in `wrangler.jsonc`; the widget stays hidden unless both are set.
- `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit + Zone DNS: Edit) and `CLOUDFLARE_ACCOUNT_ID` — GitHub repository secrets for the workflow.
- `GOOGLE_SITE_VERIFICATION` — optional GitHub secret, baked in at build.

### One-time dashboard steps (manual)

1. **Cloudflare → Add a site**: `matthewsteinberger.com` (free plan). Cloudflare imports the existing DNS records; check MX/TXT came across.
2. **Porkbun**: change the domain's nameservers to the two Cloudflare assigns. Registrar stays Porkbun.
3. First deploy (`npm run deploy` after `npx wrangler login`, or push to `main` with the GitHub secrets set). The custom domains in `wrangler.jsonc` are created on deploy; remove any old CNAME records for `hire.adam` / `chat.adam` that still point at Netlify.
4. Add `ANTHROPIC_API_KEY` to the repository's Actions secrets; the next deploy syncs it to the Worker.
5. Netlify: delete the site (or at least remove its custom domains) so nothing answers there.

## SEO / GEO surface

`sitemap.ts`, `robots.txt` (with a `Sitemap:` line), `public/llms.txt` (AI-crawler discoverability), `feed.xml` (RSS), JSON-LD on the root layout (`Person` + `WebSite`) and per-page (`ProfilePage` on `/story`, `Article` on blog posts, `CreativeWork` on case studies, `Book` per title on `/books`), and dynamic per-page OG images via `next/og`'s `ImageResponse`.
