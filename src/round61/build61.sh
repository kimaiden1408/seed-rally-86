#!/bin/sh
# Round 61: both builds from round 60's (work/site60, work/art60; see build60.sh), stamped from what goes into them (the
# patch, its module and its texts in the game's languages); the courses' packs, the artifact's modules and the race
# server carried over unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
touch patches/r61_i18n.js
S1=$(cat work/site60/index.html patches/r61.py patches/r61_ty.js patches/r61_i18n.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art60/index.html patches/r61.py patches/r61_ty.js patches/r61_i18n.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site60/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art60/index.html | cut -d"'" -f2)
rm -rf work/site61 work/art61; mkdir -p work/site61 work/art61
cp -r work/site60/real work/site61/real; cp work/site60/server.js work/site61/server.js
cp work/site60/index.html work/site61/index.html; python3 patches/r61.py work/site61/index.html site $O1 $S1
cp work/art60/*.js work/art61/; cp -r work/art60/real work/art61/real; cp work/art60/index.html work/art61/index.html; python3 patches/r61.py work/art61/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site61/index.html work/art61/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
for f in work/art61/ft55.js work/art61/wv35.js; do node -e "new Function(require('fs').readFileSync(process.argv[1],'utf8'))" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site61/index.html');fs.writeFileSync('work/site61/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site61/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site61/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site61/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 61 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site61/index.html | cut -c1-64) $(wc -c < work/site61/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art61/index.html | cut -c1-64) $(wc -c < work/art61/index.html) bytes; hl52.js $(sha256sum work/art61/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art61/ft55.js | cut -c1-64)"; for f in work/site61/real/*.json; do echo "real/$(basename $f) $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes (as round 60's)"; done; } | tee notes/stamps61.txt
