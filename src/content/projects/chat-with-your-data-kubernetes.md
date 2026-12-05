---
title: Chat With Your Data, Kubernetes Conversion
subtitle: Migrating a Custom AI Chatbot from Bespoke Infra to Kubernetes-Native IaC
description: Migrated a production AI chatbot from hand-managed infrastructure to Kubernetes-native IaC with Helm, GitOps, centralized secrets, and observability
category: AI Solutions
heroTitle: Chat With Your Data, Kubernetes Conversion
heroSubtitle: Helm, GitOps, Secrets Management, and Observability
technologies:
  - Kubernetes
  - Helm
  - GitOps
  - Azure
  - Observability
duration: Vizius engagement, 2025-2026
status: completed
challenge: "A custom \"chat with your data\" AI chatbot was running in production on bespoke, hand-managed infrastructure. Deployment was a checklist a person followed, secrets lived in more than one place, and nobody had a real answer to \"how do we know if this is degraded right now.\""
solution: "I migrated the chatbot to Kubernetes-native infrastructure as code. Helm charts hold the deployment definition, GitOps runs the deployment process, secrets management is centralized, and an observability stack says whether the service is healthy."
results: "The chatbot now deploys the same way every time, from a Helm chart under source control, through a GitOps pipeline in place of a manual checklist. Secrets live in one managed place. The team has a real answer to \"is this healthy right now.\""
techStack: Kubernetes for orchestration, Helm for packaging and templated deployment, a GitOps pipeline for deployment automation, centralized secrets management, and an observability stack for metrics, logs, and alerting.
architecture: "GitOps-driven deployment. The desired state lives in a Helm chart under source control, and a GitOps controller reconciles the cluster to match it. A deployment is a merged pull request, and nobody runs commands against production by hand."
lessons: Bespoke infrastructure stays invisible technical debt until the person who built it is unavailable and something breaks. Helm and GitOps were chosen to make the deployment process legible to anyone on the team, so it no longer depends on the person who first wired it together.
---

# Chat With Your Data, Kubernetes Conversion

## Project Overview

A working AI chatbot on infrastructure nobody else could safely operate is a liability wearing a demo. This project converted a production "chat with your data" chatbot from bespoke, hand-managed infrastructure to Kubernetes-native infrastructure as code.

## The Challenge

- **Tribal Knowledge Infrastructure**: Deployment was a checklist one person knew. It was never a repeatable process.
- **Scattered Secrets**: Configuration and credentials lived in more than one place, with no single source of truth
- **No Real Observability**: There was no reliable way to answer "is this degraded right now" except someone noticing
- **Bus-Factor Risk**: The system's operational knowledge lived in one person's head

## Technical Solution

### Helm-Packaged Deployment
The chatbot's deployment definition moved into a Helm chart: a single, versioned, source-controlled description of what "correctly deployed" means, in place of a sequence of manual steps.

### GitOps Deployment Pipeline
Deployments now happen through a GitOps controller reconciling the cluster against the Helm chart in source control. A deployment is a merged pull request with a visible diff. Nobody runs `kubectl apply` from memory.

### Centralized Secrets and Real Observability
Secrets moved into a centralized, managed store and out of scattered configuration files and environment variables. An observability stack gives the team metrics, logs, and alerting, so a user complaint is no longer how they learn of degradation.

## Results and Impact

- Deployment is a repeatable, auditable process anyone on the team can follow
- Secrets live in one managed place
- The team can see the chatbot's health for themselves

## Key Learnings

Migrating working software off bespoke infrastructure is unglamorous work that rarely shows up as a headline feature. It is the difference between a system the team can operate and a system that depends on one person staying available. GitOps and Helm left what the chatbot does unchanged and widened the circle of people who can safely operate it.
