#!/bin/sh
# Round 53: both builds from round 52's (work/site52, work/art52; see build52.sh), stamped from what goes into them; the
# artifact's modules (ft51.js, hl52.js and the rest), the game's real courses and the race server carried over
# unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site52/index.html patches/r53.py | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art52/index.html patches/r53.py | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site52/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art52/index.html | cut -d"'" -f2)
rm -rf work/site53 work/art53; mkdir -p work/site53/real work/art53/real
cp work/site52/index.html work/site53/index.html; python3 patches/r53.py work/site53/index.html $O1 $S1
cp work/art52/*.js work/art53/; cp work/art52/index.html work/art53/index.html; python3 patches/r53.py work/art53/index.html $O2 $S2
for f in $PK; do cp work/site52/real/$f.json work/site53/real/$f.json; cp work/art52/real/$f.json work/art53/real/$f.json; done; cp work/site52/server.js work/site53/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site53/index.html');fs.writeFileSync('work/site53/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site53/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site53/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site53/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 53 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site53/index.html | cut -c1-64) $(wc -c < work/site53/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art53/index.html | cut -c1-64) $(wc -c < work/art53/index.html) bytes; hl52.js $(sha256sum work/art53/hl52.js | cut -c1-64); ft51.js $(sha256sum work/art53/ft51.js | cut -c1-64)"; for f in $PK; do echo "real/$f.json $(sha256sum work/site53/real/$f.json | cut -c1-64) $(wc -c < work/site53/real/$f.json) bytes"; done; } | tee notes/stamps53.txt
