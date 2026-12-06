#!/bin/sh
# Round 75: the artifact build from round 74's (work/art74: the private test copy's, checked by hash), stamped from what
# goes into it (the patch and its modules); its modules carried over; its courses are work/r75/packs' where the survey
# was read (harness/enrich75.js) and round 74's otherwise. The website build needs round 74's website build (BBD8), which
# is not on this machine: the same patch applies to it. Run from /home/claude/sr86.
set -e
S2=$(cat work/art74/index.html patches/r75.py patches/r75_survey.js patches/r75_st.js | sha256sum | cut -c5-8 | tr a-f A-F)
O2=$(grep -o "BUILD = '[0-9A-F]*'" work/art74/index.html | head -1 | cut -d"'" -f2)
rm -rf work/art75; mkdir -p work/art75/real
cp work/art74/*.js work/art75/; cp work/art74/index.html work/art75/index.html; python3 patches/r75.py work/art75/index.html art $O2 $S2
for f in work/art74/real/*.json; do b=$(basename $f); if [ -f work/r75/packs/$b ]; then cp work/r75/packs/$b work/art75/real/$b; else cp $f work/art75/real/$b; fi; done
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" work/art75/index.html
mkdir -p notes; { echo "round 75 build, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art75/index.html | cut -c1-64) $(wc -c < work/art75/index.html) bytes"; for f in work/art75/real/*.json; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done; } > notes/stamps75.txt
head -2 notes/stamps75.txt
