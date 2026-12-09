#!/bin/sh
# Round 83: both builds from round 82's (work/art83: the artifact's, on EEA5; work/site83: the website's, on 373E - both
# live), each stamped from what goes into it (its round 82 page and the patch). The packs are round 82's, unchanged.
# Run from /home/claude/sr86.
set -e
P="patches/r83.py"
python3 tools/linecomment_check.py $P work/art82/index.html | tail -1 | grep -q "^0 " || { echo "a comment in $P swallows code"; exit 1; }
SA=$(cat work/art82/index.html work/art82/wv77.js patches/veg83main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site82/index.html patches/veg83main.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art83 work/site83; mkdir -p work/art83/real work/site83/real
cp work/art82/*.js work/art83/; cp work/art82/real/*.json work/art83/real/; cp work/art82/index.html work/art83/index.html
cp work/site82/real/*.json work/site83/real/; cp work/site82/index.html work/site83/index.html
python3 $P work/art83/index.html art EEA5 $SA
python3 $P work/site83/index.html site 373E $SS
for f in work/art83/index.html work/site83/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site83/index.html');fs.writeFileSync('work/site83/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site83/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 83 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on EEA5): index.html $(sha256sum work/art83/index.html | cut -c1-64) $(wc -c < work/art83/index.html) bytes"
  echo "  real/ $(du -sb work/art83/real | cut -f1) bytes in $(ls work/art83/real | wc -l) packs (round 82's)"
  echo "website $SS (on 373E): index.html $(sha256sum work/site83/index.html | cut -c1-64) $(wc -c < work/site83/index.html) bytes"; } > notes/stamps83.txt
cat notes/stamps83.txt
