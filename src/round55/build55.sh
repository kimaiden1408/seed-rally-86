#!/bin/sh
# Round 55: both builds from round 54's (work/site54, work/art54; see build54.sh), stamped from what goes into them (the
# patch); the artifact's ring module made anew as ft55.js from ft51.js, its other modules (hl52.js and the rest), the game's
# real courses and the race server carried over unchanged; the website's compressed copies made to match. Run from
# /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site54/index.html patches/r55.py | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art54/index.html work/art54/ft51.js patches/r55.py | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site54/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art54/index.html | cut -d"'" -f2)
rm -rf work/site55 work/art55; mkdir -p work/site55/real work/art55/real
cp work/site54/index.html work/site55/index.html; python3 patches/r55.py work/site55/index.html site $O1 $S1
cp work/art54/*.js work/art55/; cp work/art54/index.html work/art55/index.html; python3 patches/r55.py work/art55/index.html art $O2 $S2
mv work/art55/ft51.js work/art55/ft55.js; python3 patches/r55.py work/art55/ft55.js ft
for f in $PK; do cp work/site54/real/$f.json work/site55/real/$f.json; cp work/art54/real/$f.json work/art55/real/$f.json; done; cp work/site54/server.js work/site55/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site55/index.html');fs.writeFileSync('work/site55/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site55/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site55/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site55/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 55 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site55/index.html | cut -c1-64) $(wc -c < work/site55/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art55/index.html | cut -c1-64) $(wc -c < work/art55/index.html) bytes; hl52.js $(sha256sum work/art55/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art55/ft55.js | cut -c1-64)"; for f in $PK; do echo "real/$f.json $(sha256sum work/site55/real/$f.json | cut -c1-64) $(wc -c < work/site55/real/$f.json) bytes"; done; } | tee notes/stamps55.txt
