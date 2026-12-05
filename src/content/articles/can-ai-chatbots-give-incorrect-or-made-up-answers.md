---
title: "Can AI Chatbots Give Incorrect Or Made-Up Answers?"
date: "July 4, 2025"
section: "Section 5: Ensuring Trust, Safety, and Reliability"
readTime: "6 min read"
---

Yes, they can. Imagine asking someone a question and getting an answer that sounds confident and is completely wrong. When an AI chatbot does this, the word for it is a hallucination: the chatbot makes up an answer. It has no wish to deceive you. It is trying to be helpful, and it keeps going even when it does not have the right answer.

The chatbots in question run on large language models (LLMs), which are trained to predict the next word in a sentence from patterns in huge amounts of data. They do not "know" anything the way a person does. Ask about a recent event or a niche topic and they may invent facts that sound believable and are false. Think of a student who did not study for the essay and bluffs with confidence.

Here is a way to see the remedy.

**Feynman:** Daniel, you sit an exam on a book you never opened. The question is a hard one. What do you write?

**Daniel:** Something that sounds right. I would use the words I remember from class and hope.

**Feynman:** That is a hallucination in one sentence. The chatbot writes whatever sounds most likely to come next. Now a second exam. This time you may walk to the library, find the right book, and write your answer from its pages. What changes?

**Daniel:** I am copying real facts, so the answer is grounded in something. I would still need to find the right book.

**Feynman:** Good catch, and we will come back to it. This second exam has a name: Retrieval-Augmented Generation, or RAG. A librarian listens to the question, pulls the right documents, and hands them to the chatbot, which writes from them. A customer asks, "What is your latest return policy?" Without RAG, the bot guesses from old training. With RAG, it fetches your current policy document. Tell me back what RAG does.

**Daniel:** It teaches the chatbot more facts, so it stops forgetting things.

**Feynman:** Close, and here is the gap. The model itself is the same as before. It has learned nothing new. It has been handed the pages to read at the moment of the question. What did you say a minute ago about finding the right book?

**Daniel:** That the bot could fetch the wrong one. So if the librarian brings a bad document, the answer can still be wrong.

**Feynman:** Yes. So here it is once more, shorter. RAG lets the bot look it up before it answers. The answer is only as good as the page it finds. Which part of your own business would you check first?

**Daniel:** The documents. If they are out of date, the bot reads out-of-date pages.

**Feynman:** Then you have the lesson.

## Why hallucinations happen

In academic terms, a hallucination is content a language model generates that its input or training data does not support. The usual causes are:

- **Static knowledge.** LLMs are trained once and cannot update themselves without retraining.
- **Incomplete or biased data.** If something was missing from the training set, the model may try to fill in the blank.
- **Statistical guessing.** LLMs are probability machines. They complete sentences by what sounds right, whatever the facts may be.
- **Overconfidence.** Fluent language can hide factual errors.

## What RAG adds

When you enter a query, a RAG system first searches a vector database (such as Pinecone or FAISS) for relevant documents. It then feeds them to the language model as context. This gives you:

- Access to current data in real time
- Output grounded in verifiable sources
- Accuracy in a specific field, such as legal, medical or financial work
- Transparency, for example through citations

## Does it work?

It helps a good deal, and it is imperfect. Studies show RAG reduces hallucination rates by 15% to 70%, depending on the setup. Self-RAG, a version that includes feedback and critique, has improved accuracy by over 20% in certain tasks. The remaining difficulties are these:

- **Bad retrieval.** Garbage in, garbage out. If the retrieval engine picks irrelevant documents, the output can still be wrong.
- **Misinterpretation.** Even with good data, the model can misunderstand it.
- **Data quality.** The knowledge base must be current and reliable.
- **Compute resources.** RAG systems are complex and use a lot of computing power.

For businesses in customer service, healthcare, legal work and research, a RAG-equipped chatbot is a large step forward in reliability and user trust.

## The short version

Chatbots can make up answers because they work by statistics and their training can be out of date. RAG lets the model look things up before it answers, which lowers the rate of hallucination considerably. It leaves some errors in place, and it is a large improvement.
