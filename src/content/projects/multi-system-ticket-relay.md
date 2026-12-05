---
title: Multi-System Ticket Relay
subtitle: N-Way Ticket Synchronization With No Privileged Hub
description: "A multi-tenant relay that keeps one issue in step across several ticketing systems around a symmetric schema. It has N-way version vectors, echo suppression, a conflict policy engine that falls back to manual hold, HMAC verification at the edge, and a config-driven generic connector. 653 tests at 93% coverage, plus property, mutation and chaos testing, check it."
category: Enterprise Development
heroTitle: Multi-System Ticket Relay
heroSubtitle: Version Vectors, Echo Suppression, and a Domain With Zero Third-Party Imports
technologies:
  - Python
  - Onion Architecture
  - import-linter
  - Hypothesis
  - mutmut
  - mypy --strict
  - HMAC Webhooks
  - Azure Key Vault
  - Private AKS
  - GitOps
  - Cosign
duration: Vizius engagement, 2026, sole author
status: completed
challenge: "Tickets lived in several systems at once: a client's, a vendor's and an internal one. Every earlier integration had picked one system as the hub, so edits made in the other systems were lost or looped. Echoes re-triggered syncs, conflicting edits silently overwrote each other, and every new ticketing system meant another bespoke connector module."
solution: "I built a multi-tenant relay around a symmetric schema in which no system is the hub. The hard distributed-systems problems are solved in the open: N-way version vectors, echo suppression, conflict detection with a policy engine, link-cycle detection, bounded twin-of-twin link resolution, worklog merging and redelivery hardening. A new ticketing system onboards through a declarative, config-driven generic signed-webhook connector, with no new Python module."
results: "The domain layer has zero third-party imports, and import-linter contracts enforce that in CI. It holds value objects, entities, 14 port interfaces and pure algorithms. The suite has 653 passing tests at about 93% coverage against a 90% floor. Strict type checking is clean, lint is clean and all import contracts hold. Property-based testing, mutation testing and a bidirectional ping-pong chaos test show that the systems converge. A supply-chain self-review fixed a signing identity-pinning weakness and removed a pull-request-scoped OIDC credential. The project runs to roughly 20,500 lines across 275 files, documented in a 12-part architecture set with a STRIDE threat model."
techStack: Python in a strictly layered onion architecture. HMAC signature verification at the edge, before any payload reaches a connector, with per-tenant secrets resolved through a vault-backed provider. A documented HMAC contract, normalization contract and onboarding guide for the generic connector. Keyless-signed images and GitOps delivery to private AKS.
architecture: "The conflict policy engine resolves a conflict by the authoritative system or holds it for a person. A strategy that is not yet implemented falls back to manual hold, so it never misapplies a change silently. The same habit of handing the decision to a human runs through the design. Layering is enforced by tooling. Edge verification keeps a bad signature away from business logic. A chaos test proves convergence."
lessons: A symmetric schema means no team has to accept that their system is secondary. Enforcing the purity of the domain in CI keeps it pure after the author leaves.
---

# Multi-System Ticket Relay

## Project Overview

A multi-tenant relay that keeps one issue in step across several ticketing systems. It is built around a **symmetric schema in which no system is the hub**. I was the sole author: about 20,500 lines across 275 files.

## The Challenge

- Every earlier integration had picked one system as the hub, so edits made anywhere else were lost or looped
- Echoes: a sync-caused update re-triggered a sync in the other direction
- Conflicting edits overwrote each other silently
- Every new ticketing system meant another bespoke connector and another Python module to maintain

## Technical Solution

### A pure domain layer
The domain has zero third-party imports. **import-linter contracts in CI** enforce this, and code review is no longer the safeguard. The layer holds value objects, entities, 14 port interfaces and pure algorithms.

### The distributed-systems problems, solved in the open
- **N-way version vectors** for causality
- **Echo suppression** so a relayed change never re-triggers itself
- **Conflict detection with a policy engine**: resolution by the authoritative system, manual hold, and a fallback to manual hold for any strategy not yet implemented, so a change is never misapplied silently
- **Link-cycle detection** and bounded twin-of-twin link resolution
- **Worklog merging** and redelivery hardening

### Extensibility without new code
A declarative, config-driven **generic signed-webhook connector**. A new ticketing system onboards through configuration, backed by a documented HMAC contract, a normalization contract and an onboarding guide.

### Edge-first security
HMAC signature verification happens at the edge, before any payload reaches a connector. Per-tenant secrets are resolved through a vault-backed provider. Tooling enforces the layering.

## Verification

- **653 passing tests, about 93% coverage** against a 90% floor
- Strict type checking clean, lint clean, all import contracts held
- **Property-based testing** (Hypothesis), **mutation testing** (mutmut), and a **bidirectional ping-pong chaos test** that shows convergence
- Supply-chain self-review: fixed a signing identity-pinning weakness and removed a pull-request-scoped OIDC credential

## Documentation

A 12-part architecture set (about 57 pages): system context, backend architecture, the mirroring engine (twin identity, loop suppression, deduplication, conflict resolution, field mapping), data, state and messaging, network and platform, integration surfaces and connectors, AI-gateway integration, identity, security and compliance with a **STRIDE threat model**, admin portal, reliability, observability and FinOps, and delivery, DevSecOps and governance. It includes a dedicated Segmentation Map that exists to justify the decomposition. A consolidated 31-page edition is also issued.

## Key Learnings

The symmetric schema is a decision about people as much as about technology: no team has to accept that their system is secondary. And enforcing the purity of the domain in CI keeps it pure after the author leaves.
