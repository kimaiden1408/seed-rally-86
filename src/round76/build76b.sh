#!/bin/sh
# Round 76 (second pass): both builds from round 75's (work/art75: the artifact's, 2A7D, live and checked by hash; work/site75: the
# website's, 843D, main's), each stamped from what goes into it (its round 75 page and the patch with its modules).
# Only the page changes: the artifact's scripts and both builds' course files are carried over as they are.
# Run from /home/claude/sr86.
set -e
P="patches/r76.py patches/r76_dsp.js patches/r76_main.js"
SA=$(cat work/art75/index.html $P | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site75/index.html $P | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art76b work/site76b; mkdir -p work/art76b/real work/site76b/real
cp work/art75/*.js work/art76b/; cp work/art75/real/*.json work/art76b/real/; cp work/art75/index.html work/art76b/index.html
python3 patches/r76.py work/art76b/index.html art 2A7D $SA
cp work/site75/real/*.json work/site76b/real/; cp work/site75/index.html work/site76b/index.html
python3 patches/r76.py work/site76b/index.html site 843D $SS
for f in work/art76b/index.html work/site76b/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site76b/index.html');fs.writeFileSync('work/site76b/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site76b/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 76 second-pass builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on 2A7D): index.html $(sha256sum work/art76b/index.html | cut -c1-64) $(wc -c < work/art76b/index.html) bytes"; for f in work/art76b/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on 843D): index.html $(sha256sum work/site76b/index.html | cut -c1-64) $(wc -c < work/site76b/index.html) bytes"; echo "  course files: unchanged from round 75 (both builds)"; } > notes/stamps76b.txt
cat notes/stamps76b.txt
