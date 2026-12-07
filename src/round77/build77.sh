#!/bin/sh
# Round 77: both builds from round 76's second pass (work/art76b: the artifact's, CEEB; work/site76b: the website's, 1285,
# neither live yet), each stamped from what goes into it (its round 76 page and the patch). The artifact's wheel drawing
# module is carried into wv77.js; its other scripts and both builds' course files are carried over as they are.
# Run from /home/claude/sr86.
set -e
P="patches/r77.py"
SA=$(cat work/art76b/index.html work/art76b/wv35.js $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site76b/index.html $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art77 work/site77; mkdir -p work/art77/real work/site77/real
cp work/art76b/*.js work/art77/; cp work/art76b/real/*.json work/art77/real/; cp work/art76b/index.html work/art77/index.html
python3 patches/r77.py work/art77/index.html art CEEB $SA work/art76b/wv35.js work/art77/wv77.js
cp work/site76b/real/*.json work/site77/real/; cp work/site76b/index.html work/site77/index.html
python3 patches/r77.py work/site77/index.html site 1285 $SS
for f in work/art77/index.html work/site77/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "new Function(require('fs').readFileSync('work/art77/wv77.js','utf8'))"
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site77/index.html');fs.writeFileSync('work/site77/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site77/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 77 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on CEEB): index.html $(sha256sum work/art77/index.html | cut -c1-64) $(wc -c < work/art77/index.html) bytes"; for f in work/art77/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on 1285): index.html $(sha256sum work/site77/index.html | cut -c1-64) $(wc -c < work/site77/index.html) bytes"; echo "  course files: unchanged from round 76 (both builds)"; } > notes/stamps77.txt
cat notes/stamps77.txt
