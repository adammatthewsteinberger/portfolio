---
title: AI Governance Gateway
subtitle: One Policy-Enforced API in Front of Every Model Vendor
description: "A centralized, policy-enforcing gateway that puts the full Azure AI surface plus Anthropic, OpenAI/Codex, Cursor, Grok, and Gemini behind one governed, OpenAI-compatible client, with per-project cost caps, multi-unit rate limiting, a tamper-evident audit trail, and zero API keys anywhere in the path"
category: AI Solutions
heroTitle: AI Governance Gateway
heroSubtitle: Five Vendors, One Governed Surface, No Credentials in the Path
technologies:
  - Python
  - FastAPI
  - Azure OpenAI / Foundry
  - Anthropic Claude
  - OpenAI / Codex
  - Gemini
  - Redis
  - Azure Service Bus
  - Entra ID
  - Workload Identity
  - Private AKS
  - KEDA
  - GitOps
  - MCP
  - Next.js 15
duration: Vizius engagement, 2026, sole architect
status: completed
challenge: "Every product team called AI services in its own way: its own credentials, its own retry logic, no shared view of spend, and no way to answer \"which project made this call, under which policy, and what did it cost?\" Adding a new vendor meant every team solving auth, rate limits, and cost tracking again. Nothing was auditable end to end, and a runaway loop in one service could exhaust a shared quota for everyone."
solution: "A single governed gateway with four request paths (synchronous inference, durable async over a message queue, multi-agent orchestration, and typed service proxies) over one governance pipeline: resolve connection, evaluate policy, rate limit, invoke adapter, compute cost, write usage record. An OpenAI-compatible surface makes migration a two-line change. Runtime vendor dispatch spans five model providers, and transport switches at runtime between a managed AI platform and direct vendor APIs. Memory, artifacts, chat sessions, a vector-store registry with pluggable RAG backends, a web-search registry, and a deep-research orchestration are first-class governed resources."
results: "Three separate product teams were migrated onto the gateway. Embeddings, document intelligence, search-index lifecycle, and LLM calls cut over, and their app-side credentials and role assignments were then deleted from infrastructure. Every request, control-plane mutation, and auth denial is HMAC-signed and hash-chained into a write-once store with a verification endpoint. The system is roughly 54,000 lines across 581 files, deployed as 9 independently scaling pods on private AKS."
techStack: "Python service layer with adapters per vendor. Redis for multi-unit rate limiting (tokens, pages, characters, seconds, calls). A message-queue-backed async path. Entra ID app-role gating with interactive sign-in for users and federated workload identity for services. A Python SDK, a CLI, and an MCP server for IDE and agent integration. A Next.js 15 admin portal as the human control plane. Private endpoints throughout, secrets via CSI driver and workload identity, GitOps delivery, automated TLS."
architecture: "Policy is data. Per-project allowlists and allow/deny/fallback rules per model and service hot-reload in about thirty seconds. Cost is attributed per call in USD and enforced as a spend cap, which turns a denial-of-wallet attack into a policy denial. Security events fail closed. Agent sandboxing runs subprocesses with secret-scrubbed environments, egress network policy, and instance-metadata blocking. Outbound webhooks pass SSRF validation, and optional content-safety input guardrails and authenticated MCP transport complete the set, all mapped to OWASP LLM / Agentic Top 10 and NIST AI RMF in a dedicated threat model. Retired services return structured migration guidance."
lessons: "The governance is the product, and the models are interchangeable. Once one client wraps every vendor, adding a provider takes one adapter class and no cross-team project. The audit trail earns trust by storing metadata and body hashes and leaving the bodies out, so it is auditable without holding anyone's PII."
---

# AI Governance Gateway

## Project Overview

The strategic goal was simple to state and hard to do: make every AI call from every team flow through one system, subject to the same policy, the same cost control, and the same audit, with no slowdown for anyone and no new API to learn.

The gateway proxies the entire Azure AI service surface plus Anthropic, OpenAI/Codex, Cursor, xAI Grok, and Google Gemini behind a single OpenAI-compatible client. Migrating an existing service is a two-line change. I was the sole architect; the system is roughly 54,000 lines across 581 files.

## The Challenge

- **Credential sprawl**: each product team held its own AI keys and role assignments, the first item any breach report lists
- **No cost attribution**: nobody could say which project spent what, or stop a runaway loop before it drained a shared quota
- **No audit**: requests, policy decisions, and denials were recorded nowhere tamper-evident
- **Vendor lock-in per team**: switching or adding a model provider meant every team solving auth, retries, and rate limits again

## Technical Solution

### One governance pipeline, four request paths
Synchronous inference, durable async via message queue, multi-agent orchestration, and typed service proxies all pass through the same pipeline: resolve connection, evaluate policy, rate limit, invoke adapter, compute cost, write usage record. There is no path around it.

### Multi-vendor by design
An OpenAI-compatible surface with runtime vendor dispatch across five model providers. Transport switches at runtime between a managed AI platform and direct vendor APIs, so a vendor incident is a configuration change.

### Governed platform stores
Memory, artifacts, chat sessions, a vector-store registry with pluggable RAG backends (four implementations), a web-search provider registry, and a deep-research orchestration (decompose, search and retrieve, verify, synthesize with citations) are all governed resources under the same policy and cost model.

### Controls that enforce
- Per-project allowlists, and allow / deny / fallback policy per model and service, hot-reloaded in ~30 seconds
- Multi-unit rate limiting in Redis: tokens, pages, characters, seconds, and calls
- Per-call USD cost attribution with **enforced spend caps** as a denial-of-wallet control
- **Tamper-evident audit**: every request, control-plane mutation, and auth denial HMAC-signed and hash-chained into a write-once store, with a verification endpoint. Security events fail closed

### Zero-credential authentication
Entra ID tokens with app-role gating on every call. Users sign in interactively, and workloads use federated workload identity. There are no API keys anywhere in the path.

### AI-safety hardening
Agent sandboxing with secret-scrubbed subprocess environments, egress network policy and instance-metadata blocking, SSRF validation on webhooks, optional content-safety input guardrails, and authenticated MCP transport, mapped to OWASP LLM / Agentic Top 10 and NIST AI RMF and documented in a dedicated threat model.

### Three front-ends over one surface
A Python SDK, a terminal CLI, and an MCP server for IDE and agent integration, plus a Next.js 15 admin portal as the human control plane. Retired services return structured migration guidance, and restricted capabilities sit behind approval flows.

## Deployment

Private AKS, 9 independently scaling pods (HPA plus event-driven autoscaling), all Azure connectivity over private endpoints, secrets via CSI driver and workload identity, GitOps continuous delivery, automated TLS.

## Results and Impact

- **Three product teams migrated**: embeddings, document intelligence, search-index lifecycle, and LLM calls cut over, with their app-side credentials and role assignments then *retired* from infrastructure
- Every AI call is now attributable to a project, a policy decision, and a cost
- Adding a vendor takes one adapter class and no cross-team project
- Documented in a three-tier package: a 43-page technical design, a 10-page executive summary, and a one-page one-sheet

## Key Learnings

Governance works when the governed path is also the easiest path. The OpenAI-compatible surface and the two-line migration mattered more to adoption than any policy feature. Once the gateway existed, the conversation with each team changed from "please rotate your keys" to "delete them."
