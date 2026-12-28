# portfolio

This is the source of [vibewithadam.matthewsteinberger.com](https://vibewithadam.matthewsteinberger.com), Adam Matthew Steinberger's website. The site
introduces vibey, his free and open-source AI principal software engineer.

It is one Next.js app that holds:

- [a first project with vibey](https://vibewithadam.matthewsteinberger.com/join-me), step by step
- a portfolio, a blog and a free 33-article course on AI chatbots for business
- "Ask about Adam", a chat widget that answers from the site's own pages

It is written for developers who want to try vibey first, then governments and the military, then universities
and academia.

[![Live site](https://img.shields.io/badge/live-vibewithadam.matthewsteinberger.com-0a7ea4)](https://vibewithadam.matthewsteinberger.com)
[![License: MIT](https://img.shields.io/badge/code-MIT-green)](LICENSE)
[![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-blue)](LICENSE-CONTENT.md)

## Quick start

You need Node 22 (see `.nvmrc`). No environment variables are required.

```sh
npm ci
npm run dev    # http://localhost:3000
```

Before you push, run the checks:

```sh
npm run lint && npm run typecheck
npm run test:coverage  # must stay at 100%
npm run test:e2e       # browser tests, with Playwright
```

<details>
<summary>All npm scripts</summary>

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run preview` / `deploy` | Build the Cloudflare Worker with OpenNext and run it locally / deploy production |
| `npm run deploy:preview` | Deploy the `develop` preview Worker (`portfolio-preview`) from a logged-in machine |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` / `lint:fix` | ESLint 9 flat config |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` / `test:watch` / `test:ui` | Vitest |
| `npm run test:coverage` | Vitest with v8 coverage (100% required) |
| `npm run test:e2e` / `test:e2e:ui` / `test:e2e:headed` | Playwright |
| `npm run build-kb` | Rebuild `src/generated/kb.json` (gitignored; also runs before dev/build/test/typecheck) |
| `npm run generate-ebook` | Rebuild the Novice to Navigator PDF/EPUB from its articles |

Husky runs `lint-staged` + `typecheck` on pre-commit and `test` + `build` on pre-push.

</details>

## What is worth copying

- **A chat widget with the dull parts done.** It has spending and rate limits, a trap for bots, and a rule against
  inventing facts. [How it works](#the-ask-about-adam-widget) is below.
- **Content is Markdown.** The 115 posts, 33 articles and 20 case studies are each one `.md` file with typed
  frontmatter.
- **Search engines and AI tools can read it.** It has an RSS feed (`/feed.xml`), a sitemap, `llms.txt`, JSON-LD and a
  preview image for every page.

## Add content

```text
src/content/
  blog/       posts           /blog/[slug]
  articles/   course          /novice-to-navigator
  projects/   case studies    /work/[slug]
```

1. Add a `.md` file. [`AGENTS.md`](./AGENTS.md#content-model--frontmatter-schemas) lists the frontmatter it needs.
2. For an article or a case study, add an entry to `src/data/articles.ts` or `src/data/projects.ts` too. Posts are
   found on their own.

Two other files hold words that visitors read:

- `src/data/kb-sources.ts` is the hand-reviewed text the chat widget may answer from.
- `src/data/audiences.ts` is everything `/join-me` says to its four audiences.

**House rules:**

- No page shows a price or sells open-ended consulting. `/freelance` offers fixed-scope projects, and `/hire-me` is for
  employers.
- Case studies hold no invented numbers.
- The books are not for sale. Their pages only collect email addresses.

## The "Ask about Adam" widget

The widget stays hidden until both `ASK_BOT_ENABLED=true` and `ANTHROPIC_API_KEY` are set. The same chat fills the page
at [chatwithadam.matthewsteinberger.com](https://chatwithadam.matthewsteinberger.com).

**How a question is answered**

1. Before each build, `scripts/build-kb.ts` cuts the site's text into pieces of about 900 characters. It writes them to
   `src/generated/kb.json`, which Git ignores.
2. The first request builds a keyword index in memory with MiniSearch. There is no vector database.
3. `POST /api/ask` finds the best pieces, puts them in the prompt and streams Claude's answer, up to 400 tokens.

`GET /api/ask` says whether the widget is on.

**What keeps it safe and cheap**

- A hidden form field catches bots.
- Each address has a rate limit, and each day has a cap on output. Both live in memory, so they are best-effort
  (`src/lib/ask/rateLimit.ts`).
- A session stops after 6 turns. The browser and the server both check.
- The prompt must name its source page and may not invent facts. It sends hiring questions to `/hire-me`
  and project questions to `/freelance`.
- When the daily cap is reached or the account runs out of credit, visitors see "The coffee has run out" and a link to
  `/join-me` (`src/lib/ask/messages.ts`).

**Settings**

- `ASK_BOT_ENABLED=true` turns the widget on.
- `ANTHROPIC_API_KEY` stays on the server and never reaches the browser.
- `GOOGLE_SITE_VERIFICATION` is an optional Search Console tag.

## Deploy

The site runs on Cloudflare Workers. A push deploys it:

- **`main`** goes to production, through `.github/workflows/deploy.yml`.
- **`develop`** goes to the preview site, through `.github/workflows/deploy-preview.yml`. Preview has a
  [site](https://preview.vibewithadam.matthewsteinberger.com) and a
  [chat page](https://preview.chatwithadam.matthewsteinberger.com). It shows a banner, stays out of search engines and
  runs no analytics.

From a logged-in machine, `npm run deploy` does the same for production. `npm run preview` runs the Worker locally.

`ASK_BOT_ENABLED` is set in `wrangler.jsonc`, and `ANTHROPIC_API_KEY` is a Worker secret. The old addresses `hire.adam.*`
and `chat.adam.*` redirect permanently to the current two.

## Built with

- **App:** Next.js 16 (App Router), React 19 and strict TypeScript 5
- **Styles:** Tailwind CSS v4, with its theme in CSS and no `tailwind.config.js`
- **Content:** `react-markdown` and `gray-matter`
- **Chat:** `@anthropic-ai/sdk` and `minisearch`
- **Tests:** Vitest, Testing Library and Playwright
- **Hosting:** Cloudflare Workers, through `@opennextjs/cloudflare`

## Related projects

All three are free, open source and MIT-licensed:

- **[vibey](https://github.com/the-vibey-project/vibey)** is the AI principal software engineer. `uv tool install vibey-engine` installs it with all its
  engines and tools ([documentation](https://the-vibey-project.github.io/vibey/main/)).
- **[engineering-influence](https://github.com/the-vibey-project/engineering-influence)** writes a book and builds the
  files Amazon KDP asks for ([case study](https://vibewithadam.matthewsteinberger.com/work/engineering-influence)).
- **[arcadia](https://github.com/the-vibey-project/arcadia)** is the engine behind
  [Learn with Adam](https://learnwithadam.matthewsteinberger.com). The first chapter of every course there is free.

The Humbleberger site has its own private repository.

## Contributing and license

Issues and pull requests are welcome. Read [`CONTRIBUTING.md`](./CONTRIBUTING.md) first, then
[`AGENTS.md`](./AGENTS.md), the full guide for people and coding agents. `CLAUDE.md`, `WARP.md`, `GEMINI.md`, `.agent`
and `.agents` all point to it. Report security problems as [`SECURITY.md`](./SECURITY.md) explains.

- **Code:** [MIT](./LICENSE)
- **Written content:** [CC BY 4.0](./LICENSE-CONTENT.md)
- **Reserved:** Adam's name and likeness, and the books' titles and cover art

---

Built by [Adam Matthew Steinberger](https://vibewithadam.matthewsteinberger.com) · [more open source](https://vibewithadam.matthewsteinberger.com/open-source)
