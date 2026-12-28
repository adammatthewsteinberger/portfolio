# Voice

The rules every page, data file, Markdown file and knowledge-base chunk follows. `src/__tests__/voice.test.ts` enforces the mechanical ones. The rest is craft.

## Mechanical rules (tested)

1. **No em dash and no en dash.** Not in copy, not in comments, not in Markdown. Use a comma, a colon, parentheses or a full stop. Ranges: write "2013 to 2015" in prose and "2013-2015" (a hyphen) in compact labels.
2. **No contrast framing.** State the thing itself. Do not define it by what it is not.
   - Banned shapes: "isn't X, it's Y", "not X, but Y", "not just X but Y", "not only X but Y", "X, not Y", "rather than".
   - Say the positive claim once, directly: "The proof is in the tests" in place of "The proof isn't in the slides, it's in the tests".
   - "instead of" is allowed only for a literal substitution ("use the local engine instead of the paid one").

## Register

The register of C. S. Lewis's talks and essays: a clear first-person voice, plain words from the older English stock, one concrete picture for each idea, sentences of varied length, quiet confidence, seriousness without solemnity.

- Prefer the concrete noun to the abstraction. A ledger, a door, a map, a row in a spreadsheet.
- One analogy per idea, chosen from ordinary life, and used once.
- Short sentences land the point; longer ones carry the reasoning.
- No hype words, no intensifiers (`evidence.test.ts` bans them), no exclamation marks.
- Intelligence is shown and never claimed. Never write "genius", "brilliant", "smart" or "exceptional". Show the depth of the reasoning, the thing noticed that others walked past, the plainness of the result, the speed of learning a new domain. The reader should conclude it unprompted.
- Working style is a benefit to the reader (decisions in writing, hard problems carried through, handoffs that hold). Never a list of preferences, never "I need". See the site-voice memory.

## Integrity (unchanged)

- Every fact in a rewrite is already in the source text or the repository. No new metrics, dates, customers, titles, affiliations or claims.
- Links, frontmatter keys, slugs, code blocks and tables survive a rewrite intact.
- No pricing, no consulting pitch, no named target employer (see AGENTS.md).

## Teaching dialogues: Professor Feynman and Daniel

Where a page teaches a concept (Novice to Navigator, how-to posts, the expertise pillars, the first run with vibey), the teaching is a short dialogue between **Professor Feynman** and **Daniel**, a student. The method is the Feynman method.

Format, in Markdown:

```
**Feynman:** One paragraph.

**Daniel:** One paragraph.
```

In TS data files a dialogue is an array of `{ speaker: 'Feynman' | 'Daniel'; line: string }`.

### The four moves

1. **Name the idea in plain words.** Feynman states it as he would to a friend, with no jargon left unexplained.
2. **Give a picture.** One everyday analogy that carries the mechanism.
3. **Daniel explains it back.** In his own words, and in doing so finds the gap: the place where the explanation went soft.
4. **Simplify again.** Feynman repairs the gap and says the idea once more, shorter and plainer than before. The reader leaves with the short version.

### Characters

- **Professor Feynman.** Patient, playful, curious about the student's thinking. Teaches from the example and works back to the rule. Admits what he does not know. Asks a question at the end of most turns. Never lectures for more than a short paragraph. All lines are original; he is never handed sentences that copy or paraphrase anything the real man said or wrote.
- **Daniel.** A practical newcomer who builds things and wants to know why they work. Asks the question the reader is holding. Gets things slightly wrong in an instructive way, then right. Never a fool, never a foil.

### Rules of the room

- A dialogue runs 6 to 12 turns and teaches exactly one idea.
- It never replaces the page's facts. The prose before or after states what to do; the dialogue shows why it works.
- Testimony, opinion, case-study results and legal or security statements stay in plain prose.
- The dialogues respect rule 2 above: no "isn't X, it's Y" in anyone's mouth.

## Checklist before a rewrite ships

- [ ] No `—` or `–` anywhere.
- [ ] No contrast framing.
- [ ] No claim of intelligence, only evidence of it.
- [ ] No new fact.
- [ ] Links, frontmatter, tables and code unchanged.
- [ ] Read aloud once. If it stumbles on the tongue it stumbles in the ear, and the page has audio.
