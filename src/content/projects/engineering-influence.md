---
title: engineering-influence — Books Written and Packaged for KDP
subtitle: An Open-Source Pipeline From an Idea to the Files Amazon KDP Asks For, Written by a Free Model on Your Own Machine
description: An open-source (MIT, PyPI) pipeline that writes a complete non-fiction book or novel in ordered stages and builds the interior PDF, EPUB, covers, listing and a quality report that KDP needs — resumable after a crash, with a spending cap, a Scripture check and a fact check, and a person who reads the book before it is published
category: AI Solutions
heroTitle: engineering-influence
heroSubtitle: One Command, a Book You Can Read, and a Report on What Passed
technologies:
  - Python 3.12
  - Ollama
  - GPT-OSS 20B (local)
  - LuaLaTeX
  - tex4ebook
  - epubcheck
  - SearXNG
  - RabbitMQ
  - PostgreSQL
  - SQLModel
  - FastAPI
  - MCP
  - Helm
  - GitHub Actions
  - PyPI
duration: November 2026 – present, creator and maintainer (MIT)
status: ongoing
challenge: Ask a chatbot for a book in one go and it forgets its own first chapter, invents quotations, and hands back text that is nowhere near a publishable file. Getting from a manuscript to Amazon KDP is a second job on its own, and KDP rejects a book for mechanical reasons — a margin, an unembedded font, a spine, a keyword count — each rejection costing a day. Long runs make it worse. A book takes hours to write, so a crash, a closed laptop or a provider at capacity can throw away a night's work and its bill.
solution: The book goes through stations, in order, and each one has a single job and writes down what it made. A non-fiction run writes a brief, positioning, research from live pages, an outline, the listing text, then drafts each chapter in order from the chapters before it, edits the draft in three passes (structure, lines, copy), fact-checks it, assembles it, audits it and builds it. A novel adds a story bible that every chapter is checked against, a beat sheet and a continuity pass. By default the writing model is GPT-OSS 20B running locally through Ollama, so it costs nothing per word and the manuscript stays on the machine. A budget planner reserves the cost of finishing the book before it spends on revisions, and a run that is stopped, crashed or paused resumes at the next station without paying for a finished one twice. The last station builds the real files and refuses a book that does not pass.
results: The pipeline reached 1.0 and the first stable release on PyPI on 30 November 2026, four weeks after the first commit, after six release candidates the same week. It enforces 100% line and branch coverage and is written up in 18 architecture decision records. It has been run end to end on the local model for a full-length non-fiction book of about 143,000 words and a 30-chapter novel of about 133,000 words, each taking about a day on one laptop. Both runs needed fixes, which is why the checks exist. The non-fiction run turned up dozens of misquoted or invented Bible verses that the Scripture check flagged, and the novel run stopped on a model answer limit that is now raised to 16,384 tokens. The interior PDF, EPUB and cover files for the books on the Books page are built with this toolchain.
techStack: Python 3.12 core and the ei command line, with a Python SDK, a REST API (FastAPI), an MCP server, signed webhooks and a Claude Code skill over one controller layer. A local model through Ollama by default, with hosted models by profile and a price catalog; SearXNG for the research stage's web search. LuaLaTeX for the interior, tex4ebook and epubcheck for the EPUB, and KDP's trim, margin and gutter rules as code. PostgreSQL, RabbitMQ and a worker through a Helm chart when you want the stack, with vibey-engine underneath; none of it is needed for a single book on a laptop.
architecture: A modular monolith in layers that only point inward, enforced by import-linter and architecture tests, not by convention. Transports call controllers, controllers call services, services depend on plain models and on interfaces, and every effect on the outside world sits behind an interface with an adapter. Every pipeline side effect is bounded, idempotent, observable and recoverable, and a missing key or setting stops the process instead of opening it. The checks that matter most are written so a model cannot talk its way past them. A factual claim counts as supported only when the model names a quotation and the code finds those words in a page it fetched. A Bible quotation is compared with six public-domain translations that ship with the product.
lessons: A pipeline that writes a book is mostly a pipeline that checks one. The machinery that kept a long run alive — resume, a budget, one job per station — mattered less than the checks that said no, and every real run found something a clean test run had not. Passing tests proved the stages and the budget; only a real model on a real book showed the model-answer limit and the invented verses. The tool is honest about its own edge. It produces a book that passes the mechanical checks and then stops, because a check can catch a broken file but not a dull chapter, nothing uploads to KDP for you (KDP has no publishing API), and a person reads the book before it is published.
---

# engineering-influence — Books Written and Packaged for KDP

## The problem, in one sentence

An AI can write pages quickly, but a book is hours of work that has to survive a crash, stay consistent from the first chapter to the last, and arrive in the exact files a store accepts.

## What it does instead

A book goes through stations in order. Each station has one job and writes down what it made, so finished work is never redone.

A non-fiction run:

1. **Brief and positioning.** Who the book is for, what it claims and what it will not.
2. **Research.** Web search and public pages, each fetched page recorded with its address and a checksum.
3. **Outline and listing text.** The chapters, then the title, subtitle, description and keywords.
4. **Draft.** Every chapter in order, each written from the brief, the outline, the research and a short summary of the chapters before it.
5. **Three editing passes.** Structure, then lines, then copy, each reading what the pass before wrote.
6. **Fact check.** Claims are checked against pages the code fetched itself.
7. **Assemble, audit and build.** The real PDF, EPUB and covers, or a stop with the reason.

A novel swaps the research for a **story bible**, a small set of facts about who, where and when that every chapter is checked against, and adds a beat sheet and a continuity pass.

## What you get

| In the output folder | What it is |
|---|---|
| Interior PDF | Typeset with LaTeX to KDP's trim, margins and a gutter that grows with the page count |
| EPUB | Checked for structure and links |
| Covers | The ebook cover, and the paperback wrap at the exact page count |
| Listing | Title, subtitle, description and exactly seven keywords |
| Quality report | Pass or fail, every error and warning, and what was spent against the estimate |

## The checks, and what each one catches

| Check | What it catches |
|---|---|
| Resume | A crash or a closed laptop; the run carries on at the next station |
| Budget planner | Overspend; the cost of finishing the book is reserved before revisions spend |
| Fact check | A claim with no quotation in a page the code fetched; it is softened or removed and reported |
| Scripture check | A Bible quotation that is not word for word in one of six bundled public-domain translations |
| Story bible | A name, age, place or date that drifts between chapters |
| KDP checks | Trim, gutter, embedded fonts, EPUB structure, seven keywords |

## Honest limits

- A person reads the book. A check catches a broken file, not a dull chapter, and the quality report ends with the human review still pending.
- Nothing is uploaded for you. KDP has no publishing API, so you upload the files and paste the listing.
- A fact check accepts a claim when it finds a quotation in a page. It does not judge whether the page is right.
- The first run is a large download: about 13 GB for the model and several GB for the TeX toolchain.

## Run it

Python 3.12 or newer, on macOS with Homebrew or Linux with apt-get. The repository's [README](https://github.com/adammatthewsteinberger/engineering-influence) has the whole path:

```sh
curl -fsSL https://raw.githubusercontent.com/adammatthewsteinberger/engineering-influence/main/install.sh | sh
ei doctor --ready
ei book create --kind nonfiction "how to keep herbs alive indoors" --budget-usd 5 \
  --out ./my-book --profile ~/.config/engineering-influence/author.toml
```

The books I publish are on the [Books](/books) page, and the conductor underneath is the [vibey](/work/vibey-conductor) project.
