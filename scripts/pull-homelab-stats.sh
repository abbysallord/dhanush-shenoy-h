#!/usr/bin/env bash
# Refresh the Homelab section snapshot from the server's sanitized stats file.
# Usage: HOMELAB_HOST=<ssh host> scripts/pull-homelab-stats.sh
set -euo pipefail
: "${HOMELAB_HOST:?set HOMELAB_HOST to the ssh host of the server}"
OUT="$(dirname "$0")/../src/data/homelabStats.json"
TMP=$(mktemp)
scp -q -o BatchMode=yes "$HOMELAB_HOST:homelab/public/stats.json" "$TMP"
python3 -c 'import json,sys; d=json.load(open(sys.argv[1])); assert d["generated_at"] and d["services"]' "$TMP"
if grep -Eq '([0-9]{1,3}\.){3}[0-9]{1,3}|ts\.net|localhost|127\.0\.0\.1' "$TMP"; then echo "refusing: stats file contains host/IP data" >&2; exit 1; fi
mv "$TMP" "$OUT"
echo "updated $OUT"
