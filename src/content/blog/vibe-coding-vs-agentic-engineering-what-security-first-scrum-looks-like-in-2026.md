---
title: "Vibe Coding Was Word of the Year. Agentic Engineering Is the Job. Here's the Difference."
description: "Collins Dictionary named 'vibe coding' its 2026 Word of the Year. A METR study found AI made experienced developers 19% slower on familiar code while they believed they were 20% faster. See what separates fast-and-reckless from fast-and-correct."
category: "AI Development"
author: "Adam Matthew Steinberger"
publishedDate: "2026-08-03"
readTime: "9 min read"
tags: ["Vibe Coding", "Agentic Engineering", "Scrum", "AI Development", "Security-First Scrum"]
featured: false
---

Collins Dictionary named "vibe coding" its 2026 Word of the Year, a year after Andrej Karpathy coined it to describe building software by describing what you want and accepting whatever an AI generates, iterating through conversation instead of a text editor. Somewhere around 92% of US developers report using it in some form now, and roughly 60% of new code written this year is AI-generated in some sense.

One study belongs right next to that statistic. METR ran a randomized controlled trial in July 2025 and found that AI tooling made experienced developers 19% *slower* on tasks in codebases they already knew well, while those same developers believed, going in, that they would be about 20% faster. That gap is large. It is a miscalibration about what the tools do to a team's output, and it sits exactly between vibe coding and what I have started calling agentic engineering: the disciplined version of the same underlying tools.

## What separates them

Vibe coding, as Karpathy first described it, suits prototyping. You are exploring a space, the code is disposable, and a wrong turn costs little. It becomes dangerous the moment it is the process for production work, because the failure is hard to see. Veracode found in 2025 that 45% of AI-generated code samples introduced a detectable OWASP Top 10 vulnerability, with cross-site scripting failing 86% of the time. Apiiro tracked a 10x spike in new security findings per month tied to AI-assisted commits, with privilege-escalation paths up 322%. None of that shows up as a broken build. It shows up as a production incident three months later.

Agentic engineering uses the same tools, aimed the same direction, with the guardrails that make "fast" and "correct" the same word:

- **Spec-driven development.** Write what the system needs to do before you generate code that does it, so there is a source of truth to check the output against.
- **The same testing discipline you would apply to human-written code, and arguably more.** Intensify testing when using AI-assisted development. If your team's change-failure rate climbs after adopting AI tooling, the fix lies in your testing and review pipeline.
- **Security gates that hold under deadline pressure.** AI-generated code goes through the same SAST, secrets and dependency-scanning pipeline as anything a human wrote. The pipeline is a security control, and skipping it to hit a date is the failure the Veracode and Apiiro numbers describe.

One of these guardrails is worth a closer look, and a short talk between a teacher and a student shows why.

**Feynman:** Daniel, you hire a new engineer and her first pull request compiles on the first try. Do you skip the review?

**Daniel:** No. Compiling only means the code runs. It says nothing about whether it is safe.

**Feynman:** Good. Now think of a ship's hull. A small crack does not show from the deck, and the ship floats until the day it does not. The inspector's check is the only thing that sees the crack. Now an AI hands you code in ten seconds. Does the speed change what the inspector needs to do?

**Daniel:** It makes the code more trustworthy, since the AI is fast and the tools are advanced.

**Feynman:** Test that against the hull. Does a quick builder make a hull without cracks?

**Daniel:** No. Speed says nothing about cracks. So the code from an AI needs the same inspection as the code from the new engineer, and the numbers you just quoted show why. A broken build is rare, but the hidden flaws are common.

**Feynman:** Then say it shorter.

**Daniel:** Every contributor's code passes the same gates, and the AI is one more contributor.

**Feynman:** Yes. The pipeline sees the crack, and a deadline gives no reason to look away from it.

## This is Security-First Scrum, applied to the tools writing the code

I run engagements on a framework I call Security-First Scrum, and its ordering is deliberate: secure, working, tested, clean code, in that order, held under schedule pressure. Extending that to AI-assisted development needs no new framework. It asks you to treat the AI as another contributor whose output goes through the same gates a junior engineer's would. You would skip code review for no contributor just because the code compiled quickly, and the AI is held to that same rule.

The tools I use for my own work include a family of autonomous session runners I have built and open-sourced (`claudeloop` and `codexloop` among them). They are onion-architected so that the fast, autonomous part and the tested, reviewable part stay separated. The agent can move fast inside its own layer. The dependency rule still points inward, toward a core that is not the AI's to touch unsupervised.

"Vibe coding" earned its Word of the Year, because it names something real about how software gets written now. The teams still shipping reliably in two years will be the ones who read the METR study, believed the 19%, and built the discipline that turns the same speed into something they can trust.
