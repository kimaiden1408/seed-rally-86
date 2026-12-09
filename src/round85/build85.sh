#!/bin/sh
# Round 85: both builds from round 84's (work/art85: the artifact's, on B73C, stamped D85A as the test copy has it;
# work/site85: the website's, on 5DA9, stamped from what goes into it), the fourteen highway packs given their service and
# parking areas (tools/sapa85_add.py, from the areas tools/sapa85.py fetched into work/r85/sapa): the artifact's as the
# test copy has them (work/r85/packs, gzipped), the website's made the same way from round 84's plain JSON.
# Run from /home/claude/sr86.
set -e
P="patches/r85.py"; PARTS="patches/hw85junc.js patches/hw85sapa.js"
python3 tools/linecomment_check.py $P work/art84/index.html | tail -1 | grep -q "^0 " || { echo "a comment in $P swallows code"; exit 1; }
SS=$(cat work/site84/index.html $P $PARTS | sha256sum | cut -c5-8 | tr a-f A-F)
HW="shuto_c1_out shuto_c1_in shuto_bay shuto_wangan aqualine hanshin_loop a8_irschenberg a8_albaufstieg a8_albabstieg a9_unlimited a24_unlimited a75_millau a13_brenner szr"
rm -rf work/art85 work/site85; mkdir -p work/art85/real work/site85/real
cp work/art84/*.js work/art85/; cp work/art84/real/*.json work/art85/real/; cp work/art84/index.html work/art85/index.html
cp work/site84/real/*.json work/site85/real/; cp work/site84/index.html work/site85/index.html
for n in $HW; do cp work/r85/packs/$n.json work/art85/real/$n.json; python3 tools/sapa85_add.py $n work/site84/real/$n.json work/site85/real/$n.json > /dev/null; done
python3 $P work/art85/index.html art B73C D85A
python3 $P work/site85/index.html site 5DA9 $SS
for f in work/art85/index.html work/site85/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site85/index.html');fs.writeFileSync('work/site85/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site85/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 85 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact D85A (on B73C): index.html $(sha256sum work/art85/index.html | cut -c1-64) $(wc -c < work/art85/index.html) bytes"
  echo "  real/ $(du -sb work/art85/real | cut -f1) bytes in $(ls work/art85/real | wc -l) packs (the 14 highways' with their areas)"
  for n in $HW; do echo "    $n.json $(sha256sum work/art85/real/$n.json | cut -c1-16) $(wc -c < work/art85/real/$n.json)"; done
  echo "website $SS (on 5DA9): index.html $(sha256sum work/site85/index.html | cut -c1-64) $(wc -c < work/site85/index.html) bytes"
  echo "  real/ $(du -sb work/site85/real | cut -f1) bytes in $(ls work/site85/real | wc -l) packs"; } > notes/stamps85.txt
cat notes/stamps85.txt
