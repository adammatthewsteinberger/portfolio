---
title: "Microsoft Foundry at Build 2026: What Actually Changes for Azure Architects"
description: "Microsoft Foundry shipped hosted agent infrastructure, a stable Agent Framework, and procedural memory at Build 2026. Here is what is new, what is repackaged, and how it changes an Azure Service Bus architecture."
category: "AI Infrastructure"
author: "Adam Matthew Steinberger"
publishedDate: "2026-08-12"
readTime: "10 min read"
tags: ["Microsoft Foundry", "Azure", "AI Agents", "Service Bus", "Enterprise AI"]
featured: true
---

Azure AI Foundry became Microsoft Foundry at Ignite 2025. At Build 2026, it grew a hosted agent runtime, a stable Agent Framework, procedural memory, and a governance spec: the pieces you need to run agents in production. I've spent the last several years building Azure microservices for enterprise clients, including a RAG-driven payroll automation on Service Bus, so I read this announcement list the way I read any platform update. I ask what changes the architecture I'd design today.

## The parts that matter

**Foundry Agent Service going GA within 30 days** is the headline. It is a framework-agnostic sandbox runtime for hosted agents, so you no longer stitch together your own container orchestration to keep a long-running agent alive between invocations. If you've built an agent that needs to survive a multi-hour workflow, you know how much of that work is undifferentiated plumbing. Having Microsoft own that plumbing takes a real item off your build list.

**Procedural memory**, also in public preview, is the other one worth planning around. Microsoft's own numbers put the success-rate gain at 7 to 14% for agents that retain and reuse learned procedures across runs, where others re-derive the same multi-step process from scratch every time. That is a large gain for anything that runs the same category of task repeatedly, which describes most enterprise automation.

**Toolboxes and an MCP-aligned skills catalog** matter because Model Context Protocol has become the de facto way agents reach tools and data. Over a thousand community MCP servers exist at this point. A managed toolbox with tool search built in shows Microsoft acknowledging that agents need a standardized, discoverable way to find capabilities, and a hand-wired integration per tool cannot offer that.

## What this changes for a Service Bus-based architecture

The payroll automation I designed used Azure Service Bus for event-driven coordination between a RAG pipeline scanning Outlook and SharePoint, an LLM-driven processing layer, and human-in-the-loop validation checkpoints. If I were architecting that system today, here is what changes:

- **The RAG pipeline's orchestration layer could move onto Foundry Agent Service** in place of a custom Functions-based coordinator, if the workflow fits the hosted-agent model. It is worth evaluating with no automatic yes, since Service Bus still wins when you need the transactional guarantees and dead-letter handling that a general-purpose agent runtime does not provide out of the box.
- **Procedural memory fits the HITL validation step.** An agent gets better at flagging the same categories of anomaly over time, and every payroll run stops being a cold start.
- **Publishing to Teams and M365 Copilot** matters if the audience for a tool is internal business users and a custom frontend is on the table. It is a real option now, where you would otherwise have had to build and maintain a custom UI.

## What hasn't changed

Multi-model support (OpenAI, Anthropic, Mistral, DeepSeek, and Microsoft's own MAI models on one control plane) is a real capability, and the model-routing discipline I'd design on any platform still applies: route cheap, fast models to routine tasks and reserve the expensive ones for what needs them. Hosted agent infrastructure also leaves the fundamental RAG lesson in place: the knowledge base and retrieval quality determine whether the system is trustworthy, whichever orchestration layer runs underneath.

If you're running Azure-native AI workloads and haven't looked at Foundry Agent Service yet, it deserves a real evaluation. The reason is a plain one: "someone else owns the hosted-agent runtime plumbing" is a legitimate simplification for the right workload.
