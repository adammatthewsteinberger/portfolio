"""Generate Kokoro audio for the writing section and keep the manifest current.

Run from the repository root:

    uv run --project scripts/tts python scripts/tts/generate.py            # everything that changed
    uv run --project scripts/tts python scripts/tts/generate.py --only blog/mcp-security
    uv run --project scripts/tts python scripts/tts/generate.py --collection essays --limit 5
    uv run --project scripts/tts python scripts/tts/generate.py --dry-run

An item is regenerated only when the sha256 of its spoken text differs from the
manifest entry, so a rerun with no copy changes does nothing. The manifest
(src/data/audio-manifest.json) is written after every item, which makes a long
run safe to interrupt and resume.
"""

from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from extract import chunks, speakable_file, text_hash

ROOT = Path(__file__).resolve().parents[2]
MANIFEST = ROOT / "src/data/audio-manifest.json"
OUT = Path(__file__).resolve().parent / "out"
BASE_URL = "https://listenwithadam.matthewsteinberger.com"

COLLECTIONS = {
    "blog": ROOT / "src/content/blog",
    "articles": ROOT / "src/content/articles",
    "essays": ROOT / "src/content/essays",
}

MODEL = "mlx-community/Kokoro-82M-bf16"
VOICE = "am_michael"
LANG = "a"
SAMPLE_RATE = 24_000
PAUSE_SECONDS = 0.35


def load_manifest() -> dict:
    return json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}


def save_manifest(manifest: dict) -> None:
    tmp = MANIFEST.with_suffix(".tmp")
    tmp.write_text(json.dumps(manifest, indent=2, sort_keys=True) + "\n")
    tmp.replace(MANIFEST)


def items(collections: list[str], only: list[str]) -> list[tuple[str, str, Path]]:
    found = []
    for name in collections:
        for path in sorted(COLLECTIONS[name].glob("*.md")):
            key = f"{name}/{path.stem}"
            if not only or key in only:
                found.append((name, path.stem, path))
    return found


def synthesize(model, text: str):
    import numpy as np

    pause = np.zeros(int(SAMPLE_RATE * PAUSE_SECONDS), dtype="float32")
    parts = []
    for piece in chunks(text):
        for result in model.generate(text=piece, voice=VOICE, speed=1.0, lang_code=LANG):
            parts.append(np.array(result.audio, dtype="float32").reshape(-1))
        parts.append(pause)
    return np.concatenate(parts)


def encode_mp3(samples, destination: Path) -> None:
    import soundfile as sf

    destination.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "speech.wav"
        sf.write(wav, samples, SAMPLE_RATE)
        # lame is the first choice: it has no codec dependencies to go stale.
        if shutil.which("lame"):
            command = ["lame", "--quiet", "-b", "64", "-m", "m", str(wav), str(destination)]
        else:
            command = ["ffmpeg", "-y", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-b:a", "64k", str(destination)]
        subprocess.run(command, check=True)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--collection", action="append", choices=sorted(COLLECTIONS), help="limit to a collection (repeatable)")
    parser.add_argument("--only", action="append", default=[], help="collection/slug (repeatable)")
    parser.add_argument("--limit", type=int, help="stop after this many items are generated")
    parser.add_argument("--force", action="store_true", help="regenerate even when the text is unchanged")
    parser.add_argument("--dry-run", action="store_true", help="list what would be generated")
    args = parser.parse_args()

    manifest = load_manifest()
    todo = []
    for name, slug, path in items(args.collection or sorted(COLLECTIONS), args.only):
        key = f"{name}/{slug}"
        text = speakable_file(path)
        digest = text_hash(text)
        if not args.force and manifest.get(key, {}).get("sha256") == digest:
            continue
        todo.append((key, text, digest))
    if args.limit:
        todo = todo[: args.limit]

    print(f"{len(todo)} item(s) to generate")
    if args.dry_run or not todo:
        for key, text, _ in todo:
            print(f"  {key} ({len(text.split())} words)")
        return 0

    from mlx_audio.tts.utils import load_model

    model = load_model(MODEL)
    for number, (key, text, digest) in enumerate(todo, 1):
        started = time.time()
        samples = synthesize(model, text)
        mp3 = OUT / f"{key}.mp3"
        encode_mp3(samples, mp3)
        manifest[key] = {
            "url": f"{BASE_URL}/{key}.mp3",
            "sha256": digest,
            "durationSec": round(len(samples) / SAMPLE_RATE),
            "bytes": mp3.stat().st_size,
        }
        save_manifest(manifest)
        print(f"[{number}/{len(todo)}] {key}: {manifest[key]['durationSec']}s of audio in {time.time() - started:.0f}s")
    return 0


if __name__ == "__main__":
    sys.exit(main())
