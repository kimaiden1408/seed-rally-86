#!/bin/sh
# Round 82: both builds from round 81's (work/art82: the artifact's, on FB38; work/site82: the website's, on 45FE - neither
# live yet: rounds 78-81 ride along), each stamped from what goes into it (its round 81 page and the patch); then each
# course's trees and signs put into its pack (tools/merge82.py). Run from /home/claude/sr86.
set -e
P="patches/r82.py"
SA=$(cat work/art81/index.html work/art81/wv77.js patches/osm82main.js patches/veg82main.js patches/sign82main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site81/index.html patches/osm82main.js patches/veg82main.js patches/sign82main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art82 work/site82; mkdir -p work/art82/real work/site82/real
cp work/art81/*.js work/art82/; cp work/art81/real/*.json work/art82/real/; cp work/art81/index.html work/art82/index.html
cp work/site81/real/*.json work/site82/real/; cp work/site81/index.html work/site82/index.html
python3 $P work/art82/index.html art FB38 $SA
python3 $P work/site82/index.html site 45FE $SS
python3 tools/merge82.py work/art82/real work/site82/real
for f in work/art82/index.html work/site82/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site82/index.html');fs.writeFileSync('work/site82/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site82/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 82 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on FB38): index.html $(sha256sum work/art82/index.html | cut -c1-64) $(wc -c < work/art82/index.html) bytes"; for f in work/art82/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "  real/ $(du -sb work/art82/real | cut -f1) bytes in $(ls work/art82/real | wc -l) packs"
  echo "website $SS (on 45FE): index.html $(sha256sum work/site82/index.html | cut -c1-64) $(wc -c < work/site82/index.html) bytes"; } > notes/stamps82.txt
cat notes/stamps82.txt
