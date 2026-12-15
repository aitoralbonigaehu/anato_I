#!/bin/bash
# T=… PORT=3007 bash flight.sh <week id> <stage ids in play order, comma separated>  → $T/fl/<from>.png, one strip per crossing
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
rm -rf "${T:?}/fl"; IDS=$2 timeout 560 node scripts/quality/flight-sheet.mjs "$1" "$T/fl" --gl gpu --base "http://localhost:${PORT:-3007}"; ls "$T/fl"
