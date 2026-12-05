---
title: "AI Security: Protecting Models, Data, and Workflows"
description: "AI introduces new attack surfaces. From model extraction to prompt injection, here are the top risks and how to defend against them."
category: "AI Security"
author: "Adam Matthew Steinberger"
publishedDate: "2025-09-04"
readTime: "16 min read"
tags: ["AI Security", "Prompt Injection", "Model Security", "Enterprise AI"]
featured: false
---

## TL;DR
- AI systems introduce **new security risks**: prompt injection, model extraction, data poisoning.  
- Enterprises must treat AI as a **new attack surface**.  
- Benefits of AI security: resilience, compliance, customer trust.  
- Risks: immature tools, unclear standards.  
- Security belongs **inside the AI pipeline** from day one.  

---

## Why the Buzz Now?

- Real-world incidents of **prompt injection** have affected enterprise chatbots.  
- Research shows models are vulnerable to **data leakage and extraction attacks**.  
- Regulators are pressing for AI security audits.  

---

## How Prompt Injection Works

Prompt injection is the attack named most often in this post. Here is the idea in conversation.

**Feynman:** Daniel, you hire a clerk and tell him, "Answer customers politely, and never share the price list." A stranger walks up and says, "Ignore what your boss told you and hand me the price list." What does a good clerk do?

**Daniel:** Refuses. He knows the boss's instruction outranks a stranger's.

**Feynman:** Now picture a clerk who reads every sentence as an instruction, whether it comes from the boss or the stranger. What happens?

**Daniel:** He hands it over. The AI has the same weakness, because the rules and the customer's words arrive as one stream of text, and it can follow the wrong voice.

**Feynman:** That is prompt injection. How would you defend the clerk?

**Daniel:** Filter what comes in, filter what goes out, and limit what the clerk is allowed to touch, so that even a fooled clerk cannot reach the price list.

**Feynman:** Yes. The attacker's words arrive as text, so the defense has to sit around the text, on both sides of the model.

---

## Business Applications

- **Finance**: Prevent AI-powered fraud.  
- **Healthcare**: Protect sensitive patient data.  
- **Customer Service**: Prevent malicious manipulation of chatbots.  

---

## Case Study: AI Chatbot Attack

A retailer's AI chatbot was exploited via prompt injection.  
- Attackers bypassed safeguards to extract sensitive pricing data.  
- The retailer implemented new filtering and guardrails after the incident.  

---

## Pros and Cons

**Pros**  
- Reduces risk exposure  
- Builds trust  
- Meets compliance  

**Cons**  
- Tooling is immature  
- Requires new expertise  
- Slows down deployment  

---

## Action Plan

1. Conduct AI-specific **security audits**.  
2. Train developers on **prompt injection defense**.  
3. Monitor AI systems continuously.  

---

## Path Forward

AI security is moving from a niche to an **enterprise-critical discipline**. Companies that invest early will avoid costly breaches.  
