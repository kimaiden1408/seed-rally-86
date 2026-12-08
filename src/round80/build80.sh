#!/bin/sh
# Round 80: both builds from round 79's (work/art79: the artifact's, C527; work/site79: the website's, E320 - neither live
# yet: rounds 78 and 79 ride along), each stamped from what goes into it (its round 79 page and the patch). The artifact's
# other scripts and the course files are carried over as they are. Run from /home/claude/sr86.
set -e
P="patches/r80.py"
SA=$(cat work/art79/index.html work/art79/wv77.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site79/index.html $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art80 work/site80; mkdir -p work/art80/real work/site80/real
cp work/art79/*.js work/art80/; cp work/art79/real/*.json work/art80/real/; cp work/art79/index.html work/art80/index.html
cp work/site79/real/*.json work/site80/real/; cp work/site79/index.html work/site80/index.html
python3 $P work/art80/index.html art C527 $SA
python3 $P work/site80/index.html site E320 $SS
for f in work/art80/index.html work/site80/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site80/index.html');fs.writeFileSync('work/site80/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site80/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 80 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on C527): index.html $(sha256sum work/art80/index.html | cut -c1-64) $(wc -c < work/art80/index.html) bytes"; for f in work/art80/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on E320): index.html $(sha256sum work/site80/index.html | cut -c1-64) $(wc -c < work/site80/index.html) bytes"; } > notes/stamps80.txt
cat notes/stamps80.txt
