#!/bin/sh
# Run from src/round362/audit. The caller keeps the raw captures in dir.
set -eu
export OPENBLAS_NUM_THREADS=1
source=$(realpath "${1:-../../../index.html}")
levels=${2:-h,l,v}
models=${3:-'1[789]|2[0-5]'}
dir=$(mktemp -d)
echo "Writing captures to $dir" >&2
c++ -std=c++17 -O3 -shared -fPIC ../../round168/touch168.cpp -o "$dir/touch168.so"
node ../../round346/audit/capture.cjs capture.js "$dir" "$source" "$models" "$levels" >&2
TOUCH="$dir/touch168.so" python3 screen.py "$dir"
