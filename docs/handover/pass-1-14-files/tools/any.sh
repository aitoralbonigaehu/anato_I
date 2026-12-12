#!/bin/bash
# Software pictures of a pose model, no browser: T=… bash any.sh <week7/module> <modelFn> <POSE0> <abs jobs.json> <cols> <width>  → $T/any.jpg
source "$(dirname "${BASH_SOURCE[0]}")/env.sh"
rm -rf "${T:?}/any"; mkdir -p "$T/any"; cp "$K/zz-any.test.ts.txt" tests/zz-any.test.ts; trap 'rm -f tests/zz-any.test.ts' EXIT
MOD=$1 FN=$2 P0=$3 JOBS=$4 OUTD=$T/any npx vitest run tests/zz-any.test.ts > "$T/any.log" 2>&1; grep -E "Error|×" "$T/any.log" | head
python "$K/mont.py" "$T/any.jpg" "$5" "$6" "$T/any/*.ppm"
