---
title: "Astra Solved 10 Open Math Problems for $2,000. ChatGPT Hit 1 Billion Users. Neither Changes the Advice I Give Clients."
description: "OpenAI's Astra proved out formal theorem-solving for the cost of a nice laptop. ChatGPT crossed a billion users. GPT-5.6 got 80% cheaper. Intelligence is getting commoditized fast, and that leaves the knowledge base as the one part of your AI system that is yours."
category: "AI Trends"
author: "Adam Matthew Steinberger"
publishedDate: "2026-08-05"
readTime: "8 min read"
tags: ["AI Trends", "RAG", "Business Strategy", "OpenAI"]
featured: false
---

Three things happened in the same week at the end of July. OpenAI's internal Astra model solved ten previously open problems in mathematics and theoretical computer science, publishing formal Lean proofs on GitHub, for roughly $2,000 in compute. ChatGPT crossed one billion active users, the fastest a consumer software platform has ever reached that number. And OpenAI cut GPT-5.6's price by 80%, to $0.20 per million input tokens.

None of that changes the advice I give a client who is deciding whether their AI chatbot is worth what they spend on it.

## Capability is getting cheap

Stanford HAI has tracked this trend for a while: the cost of GPT-3.5-equivalent quality dropped more than 280-fold between late 2022 and late 2024, and it has kept falling. Astra solving formal math proofs for the cost of a nice laptop and GPT-5.6 getting 80% cheaper in the same month are one story told twice. Raw model intelligence is becoming a utility, priced like one.

This is good news if you build on frontier models. It also explains why my advice has stayed put. When intelligence is cheap and open to everyone, it stops setting your system apart from a competitor's. What remains is the part that was always hard.

## The finding that hasn't gotten old

A 2020 paper from Facebook AI Research found that Retrieval-Augmented Generation, which connects a model to a curated, business-specific knowledge base instead of relying on what it memorized during training, cut hallucination rates by up to 70% in knowledge-intensive tasks. That finding is six years old, and each price cut makes it more relevant, because it points at the one thing model improvements leave untouched: whether the system knows your business.

I have seen this first hand. A financial services client's chatbot factual error rate dropped from roughly 34% to under 6% in one week. We kept the underlying model and rebuilt the retrieval pipeline so it answered from the client's own documents, where before it answered from the model's training-time memory. The model was the same before and after. Only the knowledge architecture changed.

## What this means practically

Suppose you are evaluating an AI vendor in a market where a billion people use ChatGPT and the per-token cost keeps dropping. The question that predicts whether their system will work for you is how the knowledge base is structured, and what it holds that a generic competitor cannot reach. Every component in a RAG stack (the model, the vector database, the orchestration framework) is available to anyone with a budget. Your own documentation, your operational history and your customers' actual language are available to you alone.

Astra, the billion users and the 80% price cut are all real and all worth attention. Each is evidence for one conclusion: the technology is a commodity, and the moat lies in the knowledge base.
