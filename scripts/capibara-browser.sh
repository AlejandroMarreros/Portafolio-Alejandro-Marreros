#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
root="$PWD"
qa="${XDG_CACHE_HOME:-$HOME/.cache}/capibara-browser"
mkdir -p "$qa" "$root/qa-report"
if [[ ! -d "$qa/node_modules/playwright" ]]; then npm install --prefix "$qa" --no-audit --no-fund playwright; fi
"$qa/node_modules/.bin/playwright" install chromium
pnpm build
pnpm exec vite preview --host 127.0.0.1 --port 4174 --strictPort > "$root/qa-report/preview.log" 2>&1 &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
for i in {1..40}; do if curl -fsS http://127.0.0.1:4174/ >/dev/null; then break; fi; sleep .25; done
kill -0 "$pid"
NODE_PATH="$qa/node_modules" node tests/capibara-browser.cjs "$root/qa-report"
