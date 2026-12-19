#!/usr/bin/env bash
# Glazewright Cone Chart — project-level setup.
#
# Installs the npm dependencies, checks the bundled seed data, and produces the
# static production build. It never installs system packages, never prompts and
# never starts a server: it exits so the app can be launched separately.
set -euo pipefail

cd "$(dirname "$0")"

export CI=true
export npm_config_yes=true

if [ -f package-lock.json ]; then
# node version advisory (auto-added by cenius)
if command -v node >/dev/null 2>&1; then
  _REQ_NODE="$(node -p "(require('./package.json').engines||{}).node||''" 2>/dev/null || true)"
  [ -n "$_REQ_NODE" ] && echo "-> This app requires Node $_REQ_NODE (you have $(node -v)). If install fails with EBADENGINE, upgrade Node: https://nodejs.org"
fi
  echo "[install] npm ci --no-audit --no-fund"
  npm ci --no-audit --no-fund
else
  echo "[install] npm install --no-audit --no-fund"
  npm install --no-audit --no-fund
fi

echo "[install] npm run seed  (validates the bundled seed data)"
npm run seed

echo "[install] npm run build (static production build into dist/)"
npm run build

echo
echo "Setup complete. Nothing is running yet. Start the app with:"
echo "  npm run dev -- --host 0.0.0.0 --port 5173     # dev server, http://localhost:5173"
echo "  npm run preview -- --host 0.0.0.0 --port 4173  # built output, http://localhost:4173"
