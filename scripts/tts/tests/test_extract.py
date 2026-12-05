import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from extract import chunks, speakable, text_hash  # noqa: E402

SAMPLE = """---
title: A Test Piece
description: One line about it.
---

# Heading

Some **bold** text, a [link](https://example.com/x), and `code`.

- first item
- second item

| Name | Role |
| --- | --- |
| Ada | Engineer |
| Bob | Designer |

```python
print("dropped")
```

**Feynman:** Say the idea plainly.

**Daniel:** Like a map of a city?

Years 2013-2015 and 40% growth, e.g. this.
"""


class ExtractTest(unittest.TestCase):
    def test_opens_with_title_and_description(self):
        out = speakable(SAMPLE)
        self.assertTrue(out.startswith("A Test Piece.\n\nOne line about it."))

    def test_strips_markup_and_code(self):
        out = speakable(SAMPLE)
        for bad in ("**", "](", "`", "print(", "https://", "|"):
            self.assertNotIn(bad, out)
        self.assertIn("a link", out)

    def test_reads_tables_by_row(self):
        out = speakable(SAMPLE)
        self.assertIn("Name: Ada; Role: Engineer.", out)
        self.assertIn("Name: Bob; Role: Designer.", out)

    def test_keeps_dialogue_speakers(self):
        out = speakable(SAMPLE)
        self.assertIn("Feynman: Say the idea plainly.", out)
        self.assertIn("Daniel: Like a map of a city?", out)

    def test_spells_out_symbols(self):
        out = speakable(SAMPLE)
        self.assertIn("2013 to 2015", out)
        self.assertIn("40 percent", out)
        self.assertIn("for example", out)

    def test_chunks_respect_limit_and_lose_nothing(self):
        text = speakable(SAMPLE * 3)
        parts = chunks(text, limit=120)
        self.assertTrue(all(len(p) <= 120 or " " not in p for p in parts))
        self.assertEqual(" ".join(parts).split(), text.split())

    def test_hash_is_stable(self):
        self.assertEqual(text_hash(speakable(SAMPLE)), text_hash(speakable(SAMPLE)))


if __name__ == "__main__":
    unittest.main()
