#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/capibara-assets.py
 docker build -t capibara-codex:v10 .
 echo 'Prueba local: docker run --rm -p 127.0.0.1:8080:80 capibara-codex:v10'
