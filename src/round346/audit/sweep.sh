#!/bin/sh
# Run from a working copy of this directory with access to src/round168.
set -eu
export OPENBLAS_NUM_THREADS=1
version=${1:-../../../index.html}
preset=${2:-h}
group=${3:-'1|2|3|4|5|6|7|8|9|10|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54'}
case "$preset" in
 h) level=high ;;
 l) level=low ;;
 v) level=vlow ;;
 *) echo "Choose h, l or v" >&2; exit 1 ;;
esac
# A separate directory for each run keeps the export and its binary files paired.
version=$(realpath "$version")
dir=$(mktemp -d)
echo "$dir"
c++ -std=c++17 -O3 -shared -fPIC -I../../round168 dual.cpp -o "$dir/dual.so"
cp dualwell.py dualive.py check.py "$dir"
# Use one unadorned file stem per model, even on Low or Very Low.
sed "2i Gfx.level=level='$level';" probe.js >"$dir/probe.js"
node capture.cjs "$dir/probe.js" "$dir/qa/glassRun" "$version" "$group" h
cd "$dir"
python3 check.py Run
