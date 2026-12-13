#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
pnpm exec eslint src
pnpm build
node --test tests/capibara.test.mjs
printf '\nVerificación local completada. Faltan pruebas de navegador y Supabase.\n'
