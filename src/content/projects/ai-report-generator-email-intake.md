---
title: Technical Report Generation Platform
subtitle: From Raw Instrument Data to Standards-Aware Customer Deliverables
description: "An automated pipeline that turns raw electrical-testing instrument data into branded, standards-aware customer deliverables. It has mail-webhook ingestion with per-document fan-out, a multi-vendor parser seam, a deterministic deficiency analyzer fed by a scraped standards store plus LLM review, blocking data-quality validation, SAML 2.0 and Entra SSO, and deploys that prove they rolled out"
category: AI Solutions
heroTitle: Technical Report Generation Platform
heroSubtitle: Event-Driven Ingestion, Multi-Vendor Parsers, Deterministic Analysis + LLM Review
technologies:
  - Python
  - Kubernetes
  - Azure
  - Microsoft Graph API
  - SharePoint
  - LLM Review
  - SAML 2.0
  - Entra ID
  - PDF Generation
  - GitOps
duration: Vizius engagement, 2025-2026, lead
status: completed
featured: true
challenge: "A shared Outlook mailbox was the intake point for client documents that needed review. Every attachment needed a person to open it, read it, decide whether it flagged something worth escalating, generate a report, and file a copy. That manual work grew with volume and was easy to fall behind on."
solution: "I built a Kubernetes-queued pipeline that watches the shared mailbox through Microsoft Graph and pulls attachments as they arrive. An AI step reviews each document and flags client signals worth human attention. The pipeline generates a PDF report, sends it to the original sender, and archives a copy to SharePoint automatically."
results: "Attachment review and report delivery now happen without a person opening every email first. The AI review step surfaces what needs attention, and the PDF and archive steps run automatically."
techStack: "A Kubernetes-based queue consuming from the shared mailbox through the Microsoft Graph API, an AI review step over each attachment, PDF generation for the outbound report, and Microsoft Graph and SharePoint integration for archival."
architecture: "Queue-based intake. New mail triggers a Kubernetes job that pulls the attachment, runs it through AI-assisted review, generates a PDF report, emails it to the sender, and writes an archival copy to SharePoint. No one steps in unless the AI review flags something for a person to look at."
lessons: "The hard part of a workflow like this is the queue. It has to watch a shared mailbox reliably, retry when Graph API calls fail, and keep every attachment safe between steps. The AI review step is the visible part. The queueing and retry logic underneath it makes the system trustworthy enough to run unattended."
---

# AI Report Generator & Email Intake

## Project Overview

A shared inbox is a deceptively hard automation target: mail arrives asynchronously, attachments vary in format, and a silently dropped one costs a great deal. This project turned a manual "open every email, read the attachment, decide, report, file" workflow into a Kubernetes-queued pipeline.

## The Challenge

- **Manual Work**: Every attachment needed a person to open it before anything happened
- **Uneven Turnaround**: Report generation and filing depended on whoever was watching the mailbox that day
- **No Queue**: A burst of incoming documents had no queueing mechanism, and became a growing pile in an inbox
- **Archival Discipline**: Filing a copy to SharePoint was a manual step that was easy to skip under time pressure

## Technical Solution

### Kubernetes-Queued Intake
New mail in the shared mailbox triggers a Kubernetes job through Microsoft Graph API polling and webhooks, so no one has to check the inbox. The queue absorbs bursts and retries failed steps so no work is lost.

### AI-Assisted Document Review
An AI step reviews each attachment and flags the client signals that matter for this workflow. People still decide what to do about a flagged document. The step answers the question "did anyone actually read this".

### Automated PDF Delivery and Archival
Once review completes, a PDF report is generated and emailed to the original sender, and an archival copy is written to SharePoint. The two steps that used to be manual filing tasks now run as part of the same pipeline.

## Results and Impact

- Attachments are reviewed and reported on without a person opening every email first
- Archival to SharePoint happens automatically, so no one can forget it
- The pipeline absorbs bursts of incoming mail and keeps working through them

## The Platform It Became (2026)

The intake pipeline above grew into a full technical report generation platform (~54k lines, 525 files) that turns raw electrical-testing instrument data into branded, standards-aware customer deliverables. I was the lead engineer.

- **Event-driven ingestion**: a mail webhook triggers near-real-time processing, with a low-frequency cron poll as a safety net for subscription-renewal gaps. Attachments (including nested archives) fan out one queue message per document, so ingestion and generation scale independently
- **Multi-vendor parser architecture**: a format-dispatch seam, so new instrument vendors are added as parsers without touching the pipeline
- **Standards-aware analysis**: a deterministic deficiency analyzer aware of multiple published testing standards, backed by a standards store populated by a scraper and fed into the AI analysis prompt
- **Blocking data-quality validation** ahead of report generation, so bad input fails loudly and no plausible-looking wrong deliverable goes out
- **Enterprise SSO**: SAML 2.0 alongside Entra ID with dual-issuer token validation, shipped behind a dark-launch flag. The auth path is hardened so it never fails open to admin
- **Auth migration**: retired a shared-API-key backend-for-frontend and replaced it with per-user bearer tokens forwarded end to end
- **Deployment reliability engineering**: a documented recovery plan, a live network audit, and CI fixes that eliminated silent false-success deploys (rollbacks from ambiguous image tags, empty-response polling, misinterpreted exit codes, post-deploy routing drift). Deploys now verify the build SHA in-cluster
- **Governance documentation**: SOC 2 readiness assessment, a threat model for the attachment ingestion pipeline, ADRs, a mutation-testing strategy, a network engineering deep-dive, and a permissions and governance model
- **An evidence-based delivery operating model** grounded in published research (DORA, Standish CHAOS, QSM, McKinsey, and a randomized controlled trial): fixed-time, flexible-scope two-week cycles, 1-3 day batches, trunk-based development, ship-every-green-build, WIP limits, decision-latency SLAs, WSJF prioritization, mandatory capacity slack

Client identity and deficiency-analysis criteria are withheld.

## Key Learnings

The AI review step gets the attention, and the reliability of this system comes from the plainer parts: a queue that does not drop messages, retry logic for Graph API calls that occasionally fail, and idempotent processing so a retried job does not send the same report twice. Automating a shared mailbox is a distributed-systems problem wearing an AI costume.
