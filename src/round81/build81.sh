#!/bin/sh
# Round 81: both builds from round 80's (work/art81: the artifact's, 6D9D; work/site81: the website's, 2926 - neither live
# yet: rounds 78-80 ride along), each stamped from what goes into it (its round 80 page and the patch). The artifact's
# other scripts and the course files are carried over as they are. Run from /home/claude/sr86.
set -e
P="patches/r81.py"
SA=$(cat work/art80/index.html work/art80/wv77.js patches/space81.js patches/space81main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site80/index.html patches/space81.js patches/space81main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art81 work/site81; mkdir -p work/art81/real work/site81/real
cp work/art80/*.js work/art81/; cp work/art80/real/*.json work/art81/real/; cp work/art80/index.html work/art81/index.html
cp work/site80/real/*.json work/site81/real/; cp work/site80/index.html work/site81/index.html
python3 $P work/art81/index.html art 6D9D $SA
python3 $P work/site81/index.html site 2926 $SS
for f in work/art81/index.html work/site81/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site81/index.html');fs.writeFileSync('work/site81/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site81/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 81 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on 6D9D): index.html $(sha256sum work/art81/index.html | cut -c1-64) $(wc -c < work/art81/index.html) bytes"; for f in work/art81/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on 2926): index.html $(sha256sum work/site81/index.html | cut -c1-64) $(wc -c < work/site81/index.html) bytes"; } > notes/stamps81.txt
cat notes/stamps81.txt
