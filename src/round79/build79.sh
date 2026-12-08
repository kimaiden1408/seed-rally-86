#!/bin/sh
# Round 79: both builds from round 78's (work/art78: the artifact's, B40D; work/site78: the website's, 5FE1 - neither
# live yet: round 78 rides along), each stamped from what goes into it (its round 78 page, the patches and the new
# course files). The artifact's other scripts and the shipped course files are carried over as they are; the new
# layouts' course files (work/r79/final/*.json, gzipped) are added to both - the website's unzipped, as its others are. Run from
# /home/claude/sr86.
set -e
P="patches/r79.py"; PL="patches/r79_lay.py"; [ -f "$PL" ] || PL=""
NEW=$(ls work/r79/final/*.json 2>/dev/null || true)
SA=$(cat work/art78/index.html work/art78/wv77.js $P $PL $NEW | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site78/index.html $P $PL $NEW | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art79 work/site79; mkdir -p work/art79/real work/site79/real
cp work/art78/*.js work/art79/; cp work/art78/real/*.json work/art79/real/; cp work/art78/index.html work/art79/index.html
cp work/site78/real/*.json work/site79/real/; cp work/site78/index.html work/site79/index.html
for f in $NEW; do cp "$f" work/art79/real/; python3 -c "import gzip,sys; open(sys.argv[2],'wb').write(gzip.decompress(open(sys.argv[1],'rb').read()))" "$f" work/site79/real/$(basename $f); done # (the artifact's packs gzipped, the website's plain: its host compresses them)
python3 $P work/art79/index.html art B40D $SA $PL
python3 $P work/site79/index.html site 5FE1 $SS $PL
for f in work/art79/index.html work/site79/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site79/index.html');fs.writeFileSync('work/site79/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site79/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 79 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on B40D): index.html $(sha256sum work/art79/index.html | cut -c1-64) $(wc -c < work/art79/index.html) bytes"; for f in work/art79/*.js; do echo "  $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done
  echo "website $SS (on 5FE1): index.html $(sha256sum work/site79/index.html | cut -c1-64) $(wc -c < work/site79/index.html) bytes"
  echo "  new course files (both builds):"; for f in $NEW; do echo "    $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done; } > notes/stamps79.txt
cat notes/stamps79.txt
