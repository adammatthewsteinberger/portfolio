"""Turn a Markdown file from src/content into text that reads well aloud.

The spoken text opens with the title and the description, then the body.
Code blocks are dropped, tables are read row by row, links are read as their
text, and symbols that a speech model stumbles on are spelled out.

Pure functions only, so the same text always hashes to the same value. The
hash (see `text_hash`) is what decides whether an item needs new audio.
"""

from __future__ import annotations

import hashlib
import re
from pathlib import Path

import yaml

FRONTMATTER = re.compile(r"\A---\s*\n(.*?)\n---\s*\n?", re.DOTALL)


def split_frontmatter(raw: str) -> tuple[dict, str]:
    match = FRONTMATTER.match(raw)
    if not match:
        return {}, raw
    meta = yaml.safe_load(match.group(1)) or {}
    return (meta if isinstance(meta, dict) else {}), raw[match.end():]


def _drop_fences(body: str) -> str:
    out, in_fence = [], False
    for line in body.split("\n"):
        if re.match(r"^\s*```", line):
            in_fence = not in_fence
            continue
        if not in_fence:
            out.append(line)
    return "\n".join(out)


def _is_table_row(line: str) -> bool:
    return line.strip().startswith("|") and line.strip().endswith("|")


def _cells(line: str) -> list[str]:
    return [c.strip() for c in line.strip().strip("|").split("|")]


def _read_tables(body: str) -> str:
    """Rewrite each pipe table as one spoken sentence per row."""
    lines, out, i = body.split("\n"), [], 0
    while i < len(lines):
        if _is_table_row(lines[i]) and i + 1 < len(lines) and re.match(r"^\s*\|?[\s:|-]+\|?\s*$", lines[i + 1]) and "-" in lines[i + 1]:
            headers = _cells(lines[i])
            i += 2
            while i < len(lines) and _is_table_row(lines[i]):
                cells = _cells(lines[i])
                parts = [f"{h}: {c}" for h, c in zip(headers, cells) if c]
                out.append("; ".join(parts) + ".")
                i += 1
            out.append("")
            continue
        out.append(lines[i])
        i += 1
    return "\n".join(out)


def _inline(text: str) -> str:
    text = re.sub(r"<!--.*?-->", "", text, flags=re.DOTALL)
    text = re.sub(r"!\[[^\]]*\]\([^)]*\)", "", text)  # images
    text = re.sub(r"\[([^\]]+)\]\([^)]*\)", r"\1", text)  # links read as text
    text = re.sub(r"<(https?://[^>]+)>", "", text)
    text = re.sub(r"https?://\S+", "", text)
    text = re.sub(r"`([^`]*)`", r"\1", text)
    text = re.sub(r"(\*\*|__)(.*?)\1", r"\2", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.*?)(?<!\s)\*(?![\w*])", r"\1", text)
    text = re.sub(r"(?<![\w_])_(?!\s)(.*?)(?<!\s)_(?![\w_])", r"\1", text)
    text = text.replace("*loop", "loop")
    return text


SPOKEN = [
    (r"\be\.g\.", "for example"),
    (r"\bi\.e\.", "that is"),
    (r"\betc\.", "and so on"),
    (r"\bvs\.", "versus"),
    (r"&", " and "),
    (r"(\d)\s*-\s*(\d)", r"\1 to \2"),
    (r"(\d)%", r"\1 percent"),
    (r"\s+/\s+", " or "),
]


def speakable(raw: str, title: str | None = None, description: str | None = None) -> str:
    meta, body = split_frontmatter(raw)
    title = title or meta.get("title")
    description = description or meta.get("description")

    body = _drop_fences(body)
    body = _read_tables(body)

    paragraphs: list[str] = []
    for block in re.split(r"\n\s*\n", body):
        lines = []
        for line in block.split("\n"):
            line = re.sub(r"^\s{0,3}#{1,6}\s+(.*)$", r"\1.", line)  # headings stand alone
            line = re.sub(r"^\s*>\s?", "", line)  # blockquotes
            line = re.sub(r"^\s*([-*+]|\d+[.)])\s+", "", line)  # list markers
            line = re.sub(r"^-{3,}$|^\*{3,}$", "", line.strip())
            line = _inline(line).strip()
            if line:
                lines.append(line if re.search(r"[.!?:;]$", line) else line + ".")
        if lines:
            paragraphs.append(" ".join(lines))

    head = [p for p in (title and f"{title}.", description) if p]
    text = "\n\n".join(head + paragraphs)
    for pattern, repl in SPOKEN:
        text = re.sub(pattern, repl, text)
    text = re.sub(r"\.\.", ".", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\s+([,.;:!?])", r"\1", text)
    return text.strip()


def chunks(text: str, limit: int = 420) -> list[str]:
    """Split spoken text at sentence ends, keeping each piece under `limit` characters."""
    pieces: list[str] = []
    for paragraph in text.split("\n\n"):
        current = ""
        for sentence in re.split(r"(?<=[.!?])\s+", paragraph):
            if current and len(current) + 1 + len(sentence) > limit:
                pieces.append(current)
                current = sentence
            else:
                current = f"{current} {sentence}".strip()
        if current:
            pieces.append(current)
    return pieces


def text_hash(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def speakable_file(path: Path) -> str:
    return speakable(path.read_text(encoding="utf-8"))
