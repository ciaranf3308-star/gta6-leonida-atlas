#!/bin/bash
cd ~/workspace/gta6-leonida-atlas-filters || exit 1
LOG=~/workspace/goals/gta-6-leonida-map-spoiler-free-pwa/hidden_files/v0339-gate-logs
run() {
  local name="$1"; shift
  echo "=== $name ==="
  node "$@" > "$LOG/$name.log" 2>&1
  local code=$?
  local summary
  summary=$(grep -E "^[0-9]+/[0-9]+ checks passed|^[0-9]+/[0-9]+ passed|ALL PASS|passed, .* failed|^[0-9]+ passed" "$LOG/$name.log" | tail -2 | tr '\n' ' ')
  echo "$name exit=$code $summary"
}
run v0339-filters scripts/check-v0339-filters.mjs 4360 v0339
run lane-b scripts/check-v033-lane-b.mjs
run lane-c scripts/check-v033-lane-c.mjs
run lane-d-demo scripts/check-v033-lane-d-demo.mjs
run labels scripts/check-v0332-labels.mjs
run v0333-data scripts/check-v0333-data.mjs
run icons scripts/check-v0331-icons.mjs
run ask-chat scripts/check-v0334-ask-chat.mjs
run shops-demo scripts/check-v0335-shops-demo.mjs
run pile scripts/check-v0335-pile.mjs 4352 v0339
fuser -k 4330/tcp 2>/dev/null
sleep 1
node scripts/serve-v0336-preview.mjs 4330 > "$LOG/preview-4330.log" 2>&1 &
PREVIEW_PID=$!
sleep 2
run cardart scripts/check-v0337-cardart.mjs
run import-demo scripts/check-v033-import-demo.mjs
kill $PREVIEW_PID 2>/dev/null
echo "GATE3 DONE"
