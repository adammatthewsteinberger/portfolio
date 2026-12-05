---
title: Identity Governance as Code
subtitle: Two Control Planes That Reconcile Tenant State from Git
description: "Two independent control planes: a Kubernetes operator for enterprise directory governance and a bidirectional sync platform for an identity provider's governance surface. Each declares tenant state in Git, continuously reconciles drift, fixes what is safe automatically, and puts a human in front of anything destructive"
category: Enterprise Development
heroTitle: Identity Governance as Code
heroSubtitle: Declared in Git, Continuously Reconciled, With a Human Approving Destructive Drift
technologies:
  - Python
  - kopf (Kubernetes operator)
  - Okta (core, IGA, Workflows)
  - Microsoft Entra ID
  - Microsoft Graph
  - Workload Identity Federation
  - Private AKS
  - GitOps
  - MCP
  - TypeScript SDK
  - Next.js
  - Kyverno
  - Cosign
duration: Vizius engagement, 2026, sole author of both platforms
status: completed
challenge: "A SOX-regulated enterprise kept its identity governance in consoles and low-code workflow cards. Nobody could diff it, review it, or roll it back. Drift accumulated silently, and the automation that did exist held long-lived per-tenant secrets. The thesis was simple: tenant governance state should be declared in Git, continuously reconciled, and changed destructively only with a human's approval. Two different governance surfaces needed two different control planes to prove it."
solution: "Platform one is a Kubernetes operator (kopf) that reconciles enterprise directory and governance state against declared custom resources, applies trivial fixes automatically, and uses an LLM to draft a pull request for anything that needs judgment. Platform two is a bidirectional sync and drift-reconciliation engine for an identity provider's governance surface. It handles 40 managed resource kinds kind-agnostically through six addressing patterns, with drift classification, human-in-the-loop gating on destructive change, and point-in-time reversion. Both ship five surfaces (operator or controller, REST API, CLI, MCP server, SDK) over one core."
results: "The operator authenticates with no stored secrets across tenants. A multi-tenant application with federated credentials exchanges a pod service-account token for a per-customer directory token, with zero stored per-tenant secrets. On the IdP platform, safe drift auto-remediates, while destructive drift opens a ticket, raises a pull request, and waits for an approval annotation. Pre and post snapshots give point-in-time reversion, and logs ship to both an APM platform and a SIEM. A companion versioned, idempotent sync API replaced an unmaintainable low-code workflow for 114+ directory groups. Twenty-four infrastructure policy findings cleared, and a self-review closed a dev-portal auth bypass, a path-traversal check, SSRF on tenant identifiers, and a non-constant-time secret comparison."
techStack: "Python operator on kopf with generated CRD manifests. One core domain library powering CLI, controller pods, REST control plane, and MCP server. A TypeScript SDK and Next.js admin portal. An IaC change-request ticketing surface. Encrypted storage for API and agent-pool tokens. A DevSecOps pipeline with container and IaC scanning, SAST, keyless image signing, and a policy admission controller. GitOps delivery with multi-tenancy lockdown and a shadow mode."
architecture: "Addressing patterns let the resource count grow while the orchestration layer stayed the same size: flat structured, opaque-hash for binary workflow bundles, adopt-only, singleton, one-level nested, and two-level nested. Forty resource kinds spanning governance, core directory, and admin configuration run through those six patterns, with no bespoke handler for each kind. A read-only monitoring surface covers runtime and audit artifacts and draws an explicit boundary between governed and observed: the observed things are never reconciled as desired state. AI authoring is grounded in scraped vendor API documentation and proposes only, with schema-constrained structured output, prompt-injection guardrails, an enforced action allowlist, and RAG over a governance corpus."
lessons: "Governance as code is a people problem wearing a technical costume. The win is that every change now has a diff, a reviewer, and a rollback. Keeping the AI propose-only was the reason the security team let it near the tenant at all."
---

# Identity Governance as Code

## Project Overview

Two independent control planes applying one thesis to two different governance surfaces: **tenant governance state should be declared in Git, continuously reconciled, and destructive drift should wait for a human.** Both were built for a SOX-regulated enterprise engagement covering roughly 5,700 workforce identities. I was the sole author of both.

## Platform 1: Directory Governance Operator

*~8.4k lines of code plus 2.7k of IaC.*

A Kubernetes operator that continuously reconciles enterprise directory and governance state against declared custom resources, applies trivial fixes automatically, and uses an LLM to draft a pull request for anything that requires judgment.

- **Fully secretless multi-tenant auth.** A multi-tenant application with federated credentials exchanges a pod service-account token for a per-customer directory token. Zero stored per-tenant secrets.
- **AI remediation engine.** Schema-constrained structured output, prompt-injection guardrails, an enforced action allowlist, and RAG retrieval over a governance corpus. It proposes and a person decides.
- **Five delivery surfaces.** Operator, REST API, CLI, MCP server, TypeScript SDK, plus a Next.js admin portal and an IaC change-request ticketing system.
- **DevSecOps pipeline.** Container and IaC scanning, SAST, keyless image signing, policy admission controller. GitOps delivery with multi-tenancy lockdown and a shadow mode.
- **Security review of my own work.** I closed a dev-portal authentication bypass, added auth to detail routes, fixed a path-traversal check, added SSRF validation on tenant identifiers, converted secret comparison to constant-time, and made the MCP surface fail closed when its credential is unset.
- **24 infrastructure policy findings cleared** (cluster local-admin disabled, ephemeral OS disks, upgrade channels, policy add-on, CSI auto-rotation, TLS enforcement, registry content trust and retention, deny-by-default key vault network ACLs) with documented justifications for the ~10 intentionally skipped.

## Platform 2: Identity Provider Governance Platform

*~29k lines across 414 files.*

Bidirectional sync and continuous drift reconciliation for an identity provider's governance surface, with human-in-the-loop gating on destructive change and point-in-time reversion.

- **40 managed resource kinds** across governance, core directory, and admin configuration, handled kind-agnostically through **six addressing patterns**: flat structured, opaque-hash for binary workflow bundles, adopt-only, singleton, one-level nested, two-level nested. This design decision let the resource count scale while the orchestration layer stayed the same size.
- **Drift classification.** Safe drift auto-remediates. Destructive drift opens a ticket, raises a pull request, and blocks on a human approval annotation.
- **Point-in-time reversion** via pre/post snapshots.
- **Dual log shipping** to an APM platform and a SIEM.
- **A read-only monitoring surface** for runtime and audit artifacts that sit outside desired state and are never reconciled. It marks the boundary between "governed" and "observed."
- **AI authoring grounded in scraped vendor API documentation**, propose-only by design.
- One core domain library powering CLI, controller pods, REST control plane, and MCP server. Strict type checking taken from 116 errors to zero. Encrypted storage for API and agent-pool tokens. Generated and committed operator CRD manifests.

## Supporting Identity Work

- A **directory-to-IdP group synchronization service** for 114+ groups, implemented as a versioned API the no-code workflow platform calls, replacing unmaintainable low-code cards. Idempotent re-runs are tracked in a state table, with both dynamic-filter and static-list modes.
- A **deterministic documentation pipeline** turning iPaaS workflow exports and table dumps into per-source markdown, rendered diagrams (PNG + PDF), an indexed catalog, and a narrative executive summary. It makes no LLM calls, so output is reproducible and client data stays on the machine.
- **Operational recovery tooling**: audited group-membership reversion with generated change plans, dry-run support, and CSV audit trails.
- **Advisory deliverables**: a 20-page identity-governance market survey, an 11-page platform decision report with executive recommendation, a 14-page API/SDK/MCP coverage assessment across eight HR, iPaaS, SIEM, identity, and governance platforms, GxP-classified functional specifications for employee and contractor lifecycles, a SOX-to-IAM risk-reduction mapping, and a governance technology inventory.

## Key Learnings

Governance as code is a people problem wearing a technical costume. The reconciler is the easy part. The win is that every change now has a diff, a reviewer, and a rollback. Keeping the AI propose-only was the reason it was allowed near a regulated tenant at all.
