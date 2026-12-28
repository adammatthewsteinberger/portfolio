---
title: "vibey: Your AI Principal Software Engineer"
subtitle: A Copilot for Your Claude Code or Codex Session, From the First Question to Reviewed Code
description: A free and open-source AI principal software engineer. It questions you until the specification is testable, plans the work, builds each piece in its own git worktree, checks and repairs it, and brings the result back for your decision. Every step is a row in an append-only PostgreSQL ledger
category: AI Solutions
heroTitle: vibey
heroSubtitle: AI Coding Agents Write Code Fast. Shipping It Well Still Takes an Engineer.
technologies:
  - Python 3.12
  - PostgreSQL
  - RabbitMQ
  - SKIP LOCKED leases
  - Claude Code
  - OpenAI Codex
  - GPT-OSS 20B (local, opt-in, Ollama)
  - Qwen (local, opt-in)
  - Helm
  - KEDA
  - kopf
  - GitHub Actions
  - PyPI
duration: July 2026 to present, creator and maintainer (MIT)
status: ongoing
challenge: "A coding agent is a worker that can vanish mid-task. A rate-limit window closes, credits run out, a process crashes, a vendor has a bad afternoon. Chain several agents together and the failures multiply. Most orchestration keeps its state in the agent's conversation, so when the agent dies, the plan, the findings, and the half-finished handoff die with it. The work is repeated or silently skipped. A pipeline tied to one vendor also stops when that vendor stops."
solution: "vibey puts an engineer's discipline around the agent. It asks questions until the specification is testable, plans the work, builds each piece in its own git worktree, runs the checks, repairs what fails, and brings the result back for a person to decide. Its state lives outside the agent: every decision, finding, and handoff is a row in an append-only PostgreSQL table that refuses UPDATE and DELETE. Workers claim jobs under SKIP LOCKED leases, so when a worker dies its lease lapses and another picks the job up from the last recorded row. By default it builds with the Claude Code CLI. Codex is the other paid engine, and a local model can be switched on. Before one vendor's work is handed to another, it must pass a no-loss check with no model in it. If the check fails, the job retries, escalates, or parks for a human."
results: "vibey reached its first stable release in December 2026, after starting in July. A chaos test gives 8 workers 500 jobs and abandons about one claim in five mid-job; it passes only when no job is lost and none is committed twice. The hard calls are recorded in more than 140 architecture decision records. This site was an early dogfooding target: the chat subdomain shipped as one of vibey's first project cycles, 23 of 23 jobs green across two engines in about fifty minutes, with a review gate before merge."
techStack: "Python 3.12 engine, CLI, and a hub that editors and assistants connect to over MCP or ACP. PostgreSQL as the single source of truth (append-only ledger, row-level locking, SKIP LOCKED job leases), with RabbitMQ for messaging. One adapter per coding agent behind a shared contract. vibey-gh for release automation. vibey-skills as a plugin marketplace of practitioner references. A Helm chart with KEDA autoscaling and a kopf operator for cluster installs."
architecture: "The ledger is the only place state lives, so every other component can be thrown away. A worker is a loop that claims a lease, runs one step through an engine, and writes the result as a new row. It holds nothing a crash could lose. Vendor independence follows from the same design. An engine is an adapter with a run directory, an exit code for graceful wind-down, a completion marker, and a verdict fence, so adding a vendor takes one adapter. The no-loss check is a deterministic comparison with no model in it, because the thing checking a handoff should never fail in the same way as the things being handed off."
lessons: "The gates are the product. On this site's first cycle the agents did the mechanical work well and still skipped a core routing criterion, used a relative canonical, and wrote in the wrong person on one page. Review caught all three. Autonomous delivery in 2026 is only as good as the spec it starts from and the checks it has to pass. The project holds itself to the same rule. It was built with AI coding agents under its own CI gates, with a 100% branch-coverage floor on every architectural layer except the terminal interface."
---

# vibey: Your AI Principal Software Engineer

## The problem, in two sentences

AI coding agents write code fast. Shipping it well still takes an engineer: someone to pin down the requirement, isolate the change, check the result, and carry on when an agent dies halfway.

## What vibey does

vibey is a copilot for your Claude Code or Codex session. It works beside the tool you already use and drives it. You say what you want in one sentence, answer its questions, and decide on the result.

It keeps its memory in PostgreSQL. The agent is a worker and the ledger is the record. When a worker dies, the next one reads the ledger and carries on from the last row.

The phases a change moves through, in order:

1. **Spec interview.** You answer questions until the change has acceptance criteria and non-functional requirements.
2. **Design.** vibey drafts a design and splits it into pieces of work. It stops until you accept the design, and you do that in your own terminal.
3. **Build.** Workers build unattended, each piece in its own git worktree. vibey runs the checks and repairs what fails. The result lands on an integration branch and your main branch is left alone.
4. **Review.** The change is reviewed against the spec, and the verdict is yours.
5. **Deploy**, if you opt in.

## The guarantees, and how each one is kept

| Guarantee | Mechanism |
|---|---|
| No work lost when an agent dies | Append-only ledger; UPDATE and DELETE are refused |
| No job committed twice | Workers claim jobs under SKIP LOCKED leases, and a stale claim cannot commit |
| No silent loss at a vendor handoff | A model-free no-loss check; failure means retry, escalate, or park |
| Spending stops at the cap you set | A per-cycle budget brake counted from the ledger; there is no cap until you set one |
| A human decides the things that matter | Recorded approval gates for design, review, deployment, and budget |

The chaos test is how the first two are checked: 500 jobs, 8 workers, and about one claim in five abandoned mid-job. It fails if any job is lost or committed twice.

## Run it

macOS or Linux, and one Claude Code login. The full quickstart is on [Join Me](/join-me):

```sh
curl -fsSL https://raw.githubusercontent.com/the-vibey-project/vibey/main/scripts/install.sh | sh -s -- --full
vibey doctor
vibey new my-app --repo ~/src/my-app --intake "A booking page for a small clinic" --max-cycle-dollars 5
vibey doctor --conformance --record --engine claudeloop
vibey worker
```

The installer sets up vibey, PostgreSQL, RabbitMQ, and a local model of roughly 12 GB that stays off until you switch it on. The PyPI distribution is `vibey-engine`; the command it installs is `vibey`.

## Use it from the tool you already have

`vibey connect` tells your assistant where vibey is. It covers Claude Code, Claude Desktop, Codex, Cursor, VS Code, Gemini CLI, and Zed. Start the hub with `vibey hub start`, then say it in one sentence: "use vibey to build me a mobile app for ordering pizza online". The questions come back to the same chat. Accepting the design and answering anything about money stay in your own terminal.

## Which model does the work

The default engine is `claudeloop`, which runs the Claude Code CLI on your own account. `codexloop` runs OpenAI Codex. Two engines are local and opt-in: `gptossloop` (GPT-OSS 20B on Ollama) and `qwenloop` (Qwen 3 14B).

To keep model calls on your own machine, switch the local engine on and name it as the only one:

```sh
VIBEY_FEATURE_GPTOSSLOOP=1 vibey worker --provider gptossloop --engines gptossloop
```

It needs 24 GB of memory, and it is slower and weaker than the paid engines. Design research still searches the web.

## What it does not do yet

- Spending is uncapped until you set `--max-cycle-dollars` or `--max-cycle-turns`.
- From a chat, vibey starts projects only in new folders. For a repository you already have, use `vibey new --repo` in a terminal.
- The full pipeline was validated live on an earlier set of engines. That run has not been repeated on today's engines.

## Where to help

The most useful contributions right now:

- **The whole pipeline on a real project.** Take something you care about from the first question to the review, and report where it breaks.
- **The local engine against a paid one.** How the two compare on the same specification is an open question.
- **A new engine.** The adapter contract is small: a run directory, an exit code for graceful wind-down, a completion marker, and a verdict fence.
- **A chaos scenario the test does not cover yet.** If you can make it lose a job or commit one twice, that is the most valuable issue you can open.
- **A doc that lied to you.** If you had to read the source to find out, the doc was wrong.

The repository carries a CONTRIBUTING guide, a code of conduct, and a security policy. Pull requests go against `develop`. The full contributor path is on [Join Me](/join-me#developers).

## The write-up

The design is described in a paper, [*Ledger-Mediated Orchestration: Vendor-Independent Autonomous Software Delivery over a Pool of Coding Agents*](https://the-vibey-project.github.io/vibey/main/paper/) (not refereed; [PDF](https://the-vibey-project.github.io/vibey/main/paper.pdf)). The architecture, the runbooks, and the decision records are in [the vibey repository](https://github.com/the-vibey-project/vibey).
