---
title: Enterprise Microservices Suite
subtitle: Moving Lima One Capital's Integration Layer from Mulesoft to NestJS
description: "Two years replacing a mortgage lender's legacy Mulesoft integration layer with NestJS microservices (gRPC and REST) on PostgreSQL, and leading full-stack work on the broker platform, including the credit-report and pricing-engine integrations"
category: Enterprise Development
heroTitle: Enterprise Microservices Suite
heroSubtitle: From Mulesoft to NestJS, Without Stopping the Lending Business
technologies:
  - NestJS
  - TypeScript
  - PostgreSQL
  - gRPC
  - REST APIs
  - .NET
  - ReactJS
  - Microservices
  - Enterprise Integration
duration: 2 years (2023-2025)
status: completed
challenge: Lima One Capital's integrations with credit bureaus, pricing, and partner systems ran through a legacy Mulesoft layer. It was expensive to change, and the engineers who depended on it could not read it. Every new broker-platform feature that touched an external system meant working around it. The team wanted an integration layer it could own, test, and extend itself.
solution: I architected and delivered a suite of NestJS microservices with PostgreSQL. They expose gRPC for service-to-service calls and REST for external clients. I moved the legacy Mulesoft APIs onto them one at a time, so lending operations never paused. In the same period I led full-stack development on the mortgage broker platform (.NET and ReactJS), including the credit-report integration and the pricing-engine APIs at the centre of loan origination.
results: The team retired the Mulesoft layer and now owns its replacement end to end, with typed contracts, tests, and deployments under its control. The broker platform gained the credit-reporting and pricing integrations it needed. The same engagement produced the ETL pipelines connecting HubSpot, SharePoint, Snowflake, and Salesforce, and Snow Portal, the Snowflake job scheduler built as an Alteryx alternative.
techStack: NestJS and TypeScript for the services, PostgreSQL per service, gRPC with Protocol Buffers between services, REST for external integrations, .NET Web APIs and ReactJS for the broker platform, credit-bureau and pricing-engine API integrations.
architecture: Microservices with explicit service boundaries around lending workflows, a database for each service, gRPC inside and a REST edge outside. The migration off Mulesoft was incremental, in the strangler style. Each legacy API was replaced behind a stable contract before the old route was switched off.
lessons: An integration layer that nobody on the team can read is a liability, however well it works. Migrating one contract at a time, behind stable interfaces, is slower to start and far safer to finish than a cut-over. It also leaves the team with something they can maintain.
---

# Enterprise Microservices Suite

## Project Overview

Two years at Lima One Capital, a Greenville, SC mortgage lender. I moved the integration layer from a legacy Mulesoft platform to NestJS microservices that the engineering team could own, and I led full-stack work on the broker platform that depended on it.

## The Challenge

- **An opaque integration layer.** Credit-bureau, pricing, and partner integrations ran through Mulesoft. Changing them was slow and expensive, and the engineers who depended on them could not read or test them.
- **Broker-platform features waiting on it.** Loan-origination work on the .NET and React broker platform kept waiting on integration changes that the platform team could not make itself.
- **No pause available.** Lending operations run continuously, so the migration had to happen underneath a live business.

## Technical Solution

### NestJS microservices on PostgreSQL

A suite of TypeScript services with clear boundaries around lending workflows, a PostgreSQL database for each service, gRPC (Protocol Buffers) for service-to-service calls, and a REST edge for external clients and partners.

### Incremental migration off Mulesoft

Each legacy Mulesoft API was re-implemented behind a stable contract, verified against the existing behaviour, and only then switched over. This is the strangler style of migration, and it meant no lending workflow ever depended on a half-finished layer.

### Broker platform

I led full-stack development on the mortgage broker platform using .NET Web APIs and ReactJS, including the credit-report integration and the pricing-engine APIs at the centre of loan origination.

### Data and automation alongside it

The same engagement produced [ETL pipelines across HubSpot, SharePoint, Snowflake, and Salesforce](/work/enterprise-etl-integrations) and [Snow Portal](/work/snow-portal-job-scheduler), a Snowflake job scheduler built as an Alteryx alternative.

## Results

- The team retired the Mulesoft layer and now owns its replacement: typed contracts, tests, and deployments under its control.
- The broker platform gained the credit-reporting and pricing integrations it needed.
- The migration completed without interrupting lending operations.

## Key Learnings

- **Ownership comes before elegance.** An integration layer that nobody on the team can read is a liability, however well it runs.
- **Strangle the old layer and skip the cut-over.** One contract at a time behind stable interfaces is slower to start and much safer to finish.
- **Service boundaries follow the business.** Splitting along lending workflows, and along no technical layer, kept the services independently changeable.
