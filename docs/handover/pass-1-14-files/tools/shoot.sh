#!/bin/bash
# T=… PORT=3007 bash shoot.sh <week id> <stage,ids> <at,list 0..1> <cols> <tile width> [--vw 768 --vh 1024]  → $T/a.jpg
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
w=$1; st=$2; at=$3; c=$4; wd=$5; shift 5; rm -rf "${T:?}/sh"
timeout 560 node scripts/quality/stage-sheet.mjs "$w" "$T/sh" --gl gpu --base "http://localhost:${PORT:-3007}" --stages "$st" --at "$at" "$@" 2>&1 | tail -3
python - "$T" "$K" "$c" "$wd" <<'PY'
import json,subprocess,sys
T,K,c,w=sys.argv[1:5]; r=json.load(open(T+'/sh/report.json'))
subprocess.run([sys.executable,K+'/mont.py',T+'/a.jpg',c,w]+[f"{T}/sh/{x['stage']}_{u}.png" for x in r['rows'] for u in r['at']],check=True)
PY
