---
title: Multi-Tenant Observability Portal
subtitle: Three Data Planes and an Honesty Contract on Every Payload
description: "Customer-facing observability platform that pulls logs, traces, cost, and health back from an APM service, a log-analytics vendor, and the cloud control plane into one portal. It has a hot streaming plane, a warm analytical plane, and a federated plane, and every payload is tagged live, near_realtime, search, or delayed so the UI never implies data is fresher than it is"
category: Enterprise Development
heroTitle: Multi-Tenant Observability Portal
heroSubtitle: Sub-Second Streaming, Analytical Queries, Federated Vendor APIs, and Freshness Declared on Every Payload
technologies:
  - Python
  - Azure Event Hubs
  - Azure Data Explorer (KQL)
  - Azure Web PubSub
  - Application Insights
  - Azure Cost Management
  - Azure Resource Graph
  - SAML 2.0
  - Entra ID
  - KEDA
  - Application Gateway
  - MCP
  - vibey-bootstrap
duration: Vizius engagement, 2026, lead
status: completed
challenge: "Telemetry from 17+ repositories was flowing out through the shared platform library into an APM service, a log-analytics vendor, and the cloud control plane. Customers had no single place to see their own logs, traces, cost, and health, and every dashboard quietly blurred the line between \"live\" and \"an hour old.\""
solution: "This platform is the inverse of the platform library. The library ships telemetry out, and the portal pulls it back in. It has three planes. The hot plane carries event streaming to workers, real-time push to the browser, and streaming ingestion into an analytics database, all sub-second. The warm plane answers fast analytical queries and correlates traces with joins. The federated plane reaches the APM service, the vendor search API, cost management, and the resource graph. Five surfaces sit over one shared use-case core: CLI, REST API, HMAC-verified webhooks, MCP server, and SDK."
results: "Every payload carries a freshness tag (live, near_realtime, search, or delayed), so the UI never implies data is fresher than it is. The platform also gained SAML 2.0 SSO as a second trusted issuer alongside Entra ID, event-driven autoscaling, application-gateway ingress, and a run of CI work that took the quality-gate suite from red to green. The code is roughly 8.8k lines, with 2.9k more of IaC."
techStack: The portal uses the shared platform library end to end, with structured logging with correlation IDs, configuration hydration, transport registry, request middleware with automatic 5xx alerting, tiered alerts and global exception hooks, managed-identity credentials, transient-fault retry, token-bucket rate limiting sized to vendor API limits, and HMAC webhook verification with deduplication.
architecture: The honesty contract is the design. Each of the three planes has its own latency and its own truth. The API states that plainly by making the freshness class part of the payload contract. Consumers, including the MCP server and SDK, can then display, cache, or alert on data according to what it actually is.
lessons: An observability tool that overstates freshness teaches people to trust it at the moment it is wrong. Declaring the freshness class in the payload is a small design choice that changes how every consumer behaves.
---

# Multi-Tenant Observability Portal

## Project Overview

This platform is the inverse of the shared platform library. [vibey-bootstrap](/open-source) *ships* telemetry out of 17+ repositories. The portal *pulls* logs, traces, cost, and health back in, from an APM service, a log-analytics vendor, and the cloud control plane, and puts them in one customer-facing portal. I led it. The code is about 8.8k lines, with 2.9k more of IaC.

## Three Planes, One Honesty Contract

- **Hot plane:** event streaming to workers, real-time push to the browser, and streaming ingestion into an analytics database. Sub-second.
- **Warm plane:** fast analytical queries with trace correlation via joins.
- **Federated plane:** APM, vendor search API, cost management, resource graph.

**Every payload carries a freshness tag** (`live`, `near_realtime`, `search`, or `delayed`), so the UI never implies data is fresher than it is. This is the decision worth calling out. The latency class belongs to the contract, and a footnote would have hidden it.

## Five Surfaces Over One Core

CLI, REST API, HMAC-verified webhooks, MCP server, and SDK. Behavior is identical from every entry point. The same five-surface pattern appears across four platforms in this portfolio.

## Using the Platform Library

Structured logging with correlation IDs, configuration hydration, transport registry, request middleware with automatic 5xx alerting, tiered alerts and global exception hooks, managed-identity credentials, transient-fault retry, token-bucket rate limiting sized to vendor API limits, and HMAC webhook verification with deduplication. All of it comes from the shared library, and none of it was written a second time.

## Platform

SAML 2.0 SSO as a second trusted issuer alongside Entra ID, event-driven autoscaling, application-gateway ingress, and a run of CI work that took the quality-gate suite from red to green.

## Key Learnings

An observability tool that overstates freshness teaches people to trust it at the moment it is wrong. Declaring the freshness class in the payload is a small design choice that changes how every consumer, human or agent, behaves.
