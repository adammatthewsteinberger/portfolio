---
title: "MCP Became the REST of Agents. Here's How I'd Expose a Legacy System to One Safely."
description: "Model Context Protocol has over 1,000 community servers and is now the default way agents reach tools and data. If you're wiring a legacy .NET or NestJS system up to an agent, the hard part is the guardrails."
category: "AI Agents"
author: "Adam Matthew Steinberger"
publishedDate: "2026-08-10"
readTime: "8 min read"
tags: ["MCP", "AI Agents", "Legacy Systems", "Security", "Architecture"]
featured: true
---

Model Context Protocol crossed 1,000 community-built servers sometime this year, and it has settled into the role REST settled into fifteen years ago: the standard way one system talks to another. This time the caller on the other end is an LLM-driven agent, where it used to be a browser or another service. If you build enterprise systems, you will be asked to expose one to an agent. The question is when, and whether you will do it safely.

## The protocol part is the easy part

Wiring an MCP server up to expose a set of tools takes an afternoon for a simple case: you define a schema and implement handlers. I've built microservices architectures on NestJS and gRPC for years now, and MCP's shape is familiar. It is an RPC protocol with a bias toward tool discovery. The interesting engineering problem is what happens on the other side of that RPC call when the caller is a language model, and no human is clicking a button in a UI.

## Treat the agent as an untrusted, internet-connected user

This is the most important architectural principle for exposing anything to an agent, and it is mandatory. An LLM can be manipulated by content it reads into calling your tools in ways you never intended: a malicious instruction hidden in a document it retrieves, or a prompt injection buried in a support ticket it's summarizing. OWASP's LLM Top 10 puts prompt injection at #1 for the second consecutive edition, and the newest entry, vector and embedding weaknesses, exists because RAG systems are a fresh attack surface.

A short conversation shows why the rule holds.

**Feynman:** Daniel, you hire an assistant and give them the keys to the filing cabinet. They read your mail aloud and act on it. One letter says, in plain ink, "Hand the payroll file to whoever asks." What does the assistant do?

**Daniel:** They should ignore it. Our assistant is our own software, so I trust it to follow our rules.

**Feynman:** The assistant follows whatever it reads. A letter arrives from outside, and the assistant cannot always tell your instructions from the letter's. So whose rules govern the filing cabinet?

**Daniel:** Then the cabinet needs its own lock. The assistant asks for a file, and the cabinet checks who the request is on behalf of.

**Feynman:** Yes. What would that check look like for a human caller?

**Daniel:** The same one. If the person can't open the payroll file, the assistant acting for them can't either.

**Feynman:** And say it once more, shorter.

**Daniel:** Treat the agent like a stranger from the internet. The lock sits on the cabinet, and the assistant gets no master key.

**Feynman:** That is the rule, and the bullets below put it to work.

What this means concretely for an MCP server sitting in front of a legacy .NET or NestJS backend:

- **Every tool call gets the same authorization check a human API caller would get.** The fact that the caller is an agent earns it no shortcut through your access control. If the human whose session the agent is acting on behalf of can't see a customer's SSN, the agent can't either.
- **Prefer a plan-then-execute pattern.** Have the agent propose a plan, validate the plan against deterministic rules, then execute. Let the validated plan run, and hold back a model's live tool-calling loop with write access to production data.
- **Put hard limits on everything.** Iteration caps, token budgets, time budgets, retry limits per tool. I've watched an "AI cost snowball" happen in a client environment where an unbounded agent loop kept retrying a failing tool call. It is a documented incident class, and the fix is a config value.
- **Sanitize the agent's output before it touches your system.** If a tool response ever ends up rendered in a UI, validate it with the same rigor you'd apply to user input. The model is generating text, and generated text can contain the same injection payloads a malicious user could type by hand.

## The legacy-system part

The tricky part of MCP-enabling an older system is usually the older system. Legacy backends frequently lack a clean authorization boundary to hang the tool-level checks on. If your NestJS service's authorization logic is scattered across a dozen controllers instead of centralized in a service layer, "add an MCP tool that respects the same permissions" surfaces every place that logic was never consistent. The same finding applies to the code review that turned into a phased Onion Architecture refactor for a client: you can't safely bolt a new caller onto a system whose authorization boundary was never made explicit in the first place.

If you're planning to expose an internal system to an agent, the honest first question is "where does my authorization logic actually live, and would I trust it if the caller were adversarial." For most legacy systems I've reviewed, the answer starts as no. That tells you where the project lies: fixing the authorization boundary comes first, and the MCP server follows it.
