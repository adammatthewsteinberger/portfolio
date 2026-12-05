#!/usr/bin/env bash
# Upload generated audio to the portfolio-audio R2 bucket.
#
#   scripts/tts/upload.sh                 # every file in scripts/tts/out not yet uploaded
#   scripts/tts/upload.sh blog/some-slug  # specific keys
#
# Needs `npx wrangler login`. Keys come from src/data/audio-manifest.json; a file is
# skipped when the hash recorded in scripts/tts/out/uploaded.txt matches the manifest.
set -euo pipefail

cd "$(dirname "$0")/../.."
BUCKET="portfolio-audio"
OUT="scripts/tts/out"
LEDGER="$OUT/uploaded.txt"
touch "$LEDGER"

if [ "$#" -gt 0 ]; then
  keys=("$@")
else
  keys=()
  while IFS= read -r file; do
    keys+=("${file#"$OUT"/}")
  done < <(find "$OUT" -name '*.mp3' | sort)
  keys=("${keys[@]%.mp3}")
fi

uploaded=0
for key in "${keys[@]}"; do
  file="$OUT/$key.mp3"
  [ -f "$file" ] || { echo "missing $file" >&2; exit 1; }
  digest=$(node -e "const m=require('./src/data/audio-manifest.json');process.stdout.write((m['$key']||{}).sha256||'')")
  [ -n "$digest" ] || { echo "$key is not in the manifest" >&2; exit 1; }
  if grep -qx "$key $digest" "$LEDGER"; then continue; fi
  npx wrangler r2 object put "$BUCKET/$key.mp3" --file "$file" \
    --content-type audio/mpeg --cache-control "public, max-age=86400" --remote
  grep -v "^$key " "$LEDGER" > "$LEDGER.tmp" || true
  echo "$key $digest" >> "$LEDGER.tmp"
  mv "$LEDGER.tmp" "$LEDGER"
  uploaded=$((uploaded + 1))
done
echo "uploaded $uploaded file(s)"
