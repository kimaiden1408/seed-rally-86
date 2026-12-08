#!/bin/sh
# Round 78: both builds from round 77's (work/art77: the artifact's, 0297; work/site77: the website's, 27D0 - both live),
# each stamped from what goes into it (its round 77 page and the patch). The artifact's other scripts and both builds'
# course files are carried over as they are. Run from /home/claude/sr86.
set -e
P="patches/r78.py"
SA=$(cat work/art77/index.html work/art77/wv77.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site77/index.html $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art78 work/site78; mkdir -p work/art78/real work/site78/real
cp work/art77/*.js work/art78/; cp work/art77/real/*.json work/art78/real/; cp work/art77/index.html work/art78/index.html
python3 patches/r78.py work/art78/index.html art 0297 $SA
cp work/site77/real/*.json work/site78/real/; cp work/site77/index.html work/site78/index.html
python3 patches/r78.py work/site78/index.html site 27D0 $SS
for f in work/art78/index.html work/site78/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site78/index.html');fs.writeFileSync('work/site78/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site78/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 78 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on 0297): index.html $(sha256sum work/art78/index.html | cut -c1-64) $(wc -c < work/art78/index.html) bytes"; for f in work/art78/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on 27D0): index.html $(sha256sum work/site78/index.html | cut -c1-64) $(wc -c < work/site78/index.html) bytes"; echo "  course files: unchanged from round 77 (both builds)"; } > notes/stamps78.txt
cat notes/stamps78.txt
