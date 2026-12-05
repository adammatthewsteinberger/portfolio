---
title: Azure Tenant Migration
subtitle: Moving a Production App Between Azure Tenants Without Downtime
description: Migrated a production Python web application, its MongoDB data, and its CI/CD pipeline between Azure tenants using Bicep IaC and OIDC federated credentials
category: Enterprise Development
heroTitle: Azure Tenant Migration
heroSubtitle: Bicep IaC, MongoDB, and Zero-Downtime CI/CD Cutover
technologies:
  - Azure
  - Bicep
  - MongoDB
  - GitHub Actions
  - OIDC Federated Credentials
  - RBAC
duration: Vizius engagement, 2025-2026
status: completed
challenge: "A client's production Python web application needed to move from one Azure tenant to another: a full re-platform of infrastructure, data, and CI/CD. No window for extended downtime was acceptable, and the client wanted no stored secrets in a new GitHub org's pipeline configuration."
solution: I ported the application's Bicep infrastructure-as-code to target the new tenant, migrated the MongoDB data, stood up a new GitHub organization, and rebuilt the CI/CD pipelines on OIDC federated credentials with least-privilege RBAC. The original setup used long-lived service principal secrets.
results: The tenant migration is complete, with the application, its data, and its deployment pipeline all live in the new tenant. Short-lived federated credentials handle all authentication. The new GitHub org's pipelines carry no long-lived Azure credentials at all.
techStack: Bicep for infrastructure-as-code, MongoDB for the application's data layer, GitHub Actions for CI/CD, Azure AD workload identity federation (OIDC) for pipeline authentication, and Azure RBAC scoped to the specific resources each pipeline touches.
architecture: "Zero-credential CI/CD architecture. GitHub Actions authenticates to Azure via short-lived OIDC tokens exchanged for Azure AD access tokens, scoped by role assignment to exactly the resource groups a given pipeline needs. There are no client secrets, no certificates, and no rotation schedule to maintain."
lessons: "A tenant migration shows how much of your \"infrastructure as code\" was configured by hand in the portal. I rebuilt the pipeline on OIDC federation and left the old secrets-based setup behind. It took more work up front and carries considerably less risk afterward: nothing long-lived exists to steal, so nothing can leak."
---

# Azure Tenant Migration

## Project Overview

Moving a production application between Azure tenants looks simple in a slide deck and is harder in practice. Infrastructure, data, DNS, secrets, and CI/CD all have to move together, in the right order, with the application staying up the whole time.

## The Challenge

- **No Acceptable Downtime Window**: The application had to stay available through the cutover
- **Data in Flight**: MongoDB data needed to migrate without loss or corruption
- **Secrets Sprawl**: The existing pipeline relied on long-lived service principal secrets stored in GitHub, the kind of credential that shows up in a breach report
- **New Organizational Boundary**: The target tenant meant a new GitHub organization and new permission boundaries, and old access could not be assumed to carry over

## Technical Solution

### Infrastructure as Code, Ported
The application's Bicep templates were adapted to the new tenant's subscription and resource naming conventions. The infrastructure was never reconstructed by hand. The goal was a migration a future engineer could audit against source control, and a one-time manual effort nobody could reproduce would have failed that goal.

### Zero-Credential Pipeline Authentication
The CI/CD pipelines were rebuilt on **OIDC federated credentials**, and the old service-principal-secret pattern stayed behind. GitHub Actions exchanges a short-lived OIDC token for an Azure AD access token at pipeline runtime, scoped by RBAC to exactly the resources that pipeline needs. No long-lived secret sits in GitHub's settings for an attacker, or a departing employee, to walk away with.

### Data Migration
MongoDB data moved with a migration strategy built around consistency checks before final cutover. A verification step stood between the data and the switch.

## Results and Impact

- Application, data, and CI/CD pipeline all live in the new tenant
- Zero long-lived Azure credentials stored anywhere in the new GitHub organization
- A documented, Bicep-defined infrastructure baseline in the new tenant

## Key Learnings

A migration like this forces the issue. You find every place the "real" infrastructure diverged from what is in source control, and every credential that has been quietly living somewhere it should not. I rebuilt the CI/CD trust model on OIDC federation, which retired the old secrets. That was the right trade: more setup work, meaningfully less standing risk.
