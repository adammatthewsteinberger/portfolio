---
title: "How Do Chatbots Understand Human Language?"
date: "July 4, 2025"
section: "Section 2: Exploring Conversational AI and Chatbots"
readTime: "7 min read"
---

You type into a chatbot: "Hey, what's the weather like tomorrow in Paris?" It answers at once: "Tomorrow in Paris, expect sunny skies and a high of 75°F." No hold music, no transfer. I want to explain how it knew what you meant, and to be honest about what "knew" covers.

Two parts of the machinery do the work. One breaks your sentence into pieces a computer can handle. The other predicts the words of a reply. A short conversation shows how they fit together.

**Feynman:** Think of a toddler learning to talk about the world. You point and say, "That is a city." You say, "When someone says 'book a flight', they want to travel." Natural Language Processing, or NLP, is that same teaching done at enormous scale: it turns messy human talk into structured pieces a machine can work with. Take the sentence "I'd like to book a flight to Tokyo next Tuesday." What would you pull out of it first?

**Daniel:** The important facts. A flight, Tokyo as the place, next Tuesday as the day. I suppose the chatbot reads the whole sentence at once and understands it the way I do.

**Feynman:** Close, but watch the "at once." It works in steps, and each step does one small job. It splits the sentence into words. It tags what each word does, so "book" is a verb and "Tokyo" is a proper noun. It finds the names, places and dates: Tokyo is the destination, next Tuesday is the date. It decides your goal, which here is booking a flight. It works out how the words relate, so that "Tokyo" is where the flight goes. Sometimes it also reads your tone. Those steps run in milliseconds. Now tell me what the chatbot does next, once it has all that.

**Daniel:** It looks the answer up and reads it back. Though when it asked me "When would you like to travel?", nobody typed that line in advance, did they?

**Feynman:** Good catch, and it exposes a gap in my picture. Nobody wrote that reply. A language model produced it. A language model is a system trained on billions of sentences to predict which words come next, a very powerful autocomplete. So there are two jobs: break your words down, then generate a reply that fits. Which job do you think makes the chatbot sound like a person?

**Daniel:** The second. But then how does it remember that "What about tomorrow?" is still about the weather?

**Feynman:** It carries the conversation along with it. A language model includes the whole back-and-forth in its prompt each time. Some chatbots also keep stored values such as your name or location, and track where you are in a multi-step task like booking a flight. Say the whole thing back to me in one breath.

**Daniel:** The chatbot splits my sentence into labelled pieces, then a language model predicts a fitting reply, and it rereads the whole conversation each time so it keeps the thread.

**Feynman:** That is right. Once more, shorter: it breaks down what you said, predicts a reply, and rereads the conversation. Does that sound like understanding to you?

**Daniel:** It sounds like a very good imitation.

**Feynman:** Then you and I agree, and I will say so plainly: the chatbot analyses grammar, recognises patterns and predicts likely responses. It has no consciousness and no intention. I do not know where the line between imitation and understanding sits, and neither does anyone who has written a book on it.

## The tasks in the pipeline

These steps are chained together in what is called an NLP pipeline, built with libraries like SpaCy, NLTK or Hugging Face Transformers.

| NLP Task | What It Does | Example |
|----------|--------------|---------|
| Tokenization | Breaks sentences into words | "Book a flight to Paris" → ["Book", "a", ...] |
| POS Tagging | Labels each word's grammatical role | "book" = verb, "flight" = noun |
| Named Entity Rec. | Finds names, places, dates | "Paris" = location, "Tuesday" = date |
| Intent Recognition | Understands user's goal | "Book a flight" → Intent = `book_flight` |
| Dependency Parsing | Maps relationships between words | "book" → action, "flight" → object |
| Sentiment Analysis | Detects emotional tone | "I'm upset" → Tone = negative |

## How language models have changed

Modern chatbots rely on Large Language Models (LLMs) such as GPT, BERT and Claude, trained on large amounts of human text to learn patterns, grammar, context and tone. They came in stages:

| Generation | Type | Limitation |
|------------|------|------------|
| N-Gram Models | Predict next word by counting frequency | Short memory, limited context |
| RNNs & LSTMs | Use neural memory for longer sequences | Struggle with long conversations |
| Transformers (LLMs) | Use self-attention for global context | High performance, powers today's top chatbots |

Transformers can produce a reply such as "Our return policy allows returns within 30 days with a receipt," and make it sound natural, because they draw on patterns found in human-written language.

## Keeping context

Techniques for keeping context include:

- **Conversation history**: the model reads the whole back-and-forth in its prompt.
- **Memory variables**: stored values like your name, preferences or location.
- **Dialogue state tracking**: for multi-step flows, such as booking a flight across three or four questions.
- **Memory modules (like LangChain)**: used to store and summarize longer interactions.

Advanced bots combine long-term memory with retrieval from a knowledge base. That is where RAG systems (Retrieval-Augmented Generation) come in.

## When the answer has to be right

Ask a chatbot, "What's your company's refund policy?" A regular LLM might guess. A RAG-powered chatbot understands the question with NLP, searches your company's actual policy document, and writes an answer grounded in that content. The answers are accurate, verifiable and tailored to your business.

## What this is good for

Critics such as Noam Chomsky argue that without cognitive structures, AI cannot truly comprehend. Whatever the verdict, modern chatbots handle customer support, lead qualification, internal knowledge access, and creative tasks like writing and summarizing. Their value lies in the results they produce.

## The short version

- NLP breaks your language into pieces a computer can analyze.
- Intent recognition and entity extraction find what you want and the details.
- Language models generate fluent responses from learned patterns.
- Context tracking keeps a conversation coherent across turns.
- RAG systems let chatbots pull accurate information from your real content.
- Modern bots simulate understanding, and they do it well.
