#!/bin/sh
# Round 50: both builds from round 49's (work/site49, work/art49; see build49.sh), stamped from what goes into them;
# the game's real courses brought up to date with each road's surveyed width and its parts' tags (work/r50/packs, see
# harness/enrich50.js); the race server carried over unchanged; the website's compressed copies made to match. Run from
# /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site49/index.html patches/r50.py patches/t50/*.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art49/index.html patches/r50.py patches/t50/*.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site49/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art49/index.html | cut -d"'" -f2)
mkdir -p work/site50/real work/art50/real
cp work/site49/index.html work/site50/index.html; python3 patches/r50.py work/site50/index.html $O1 $S1
cp work/art49/*.js work/art50/ 2>/dev/null || true; cp work/art49/index.html work/art50/index.html; python3 patches/r50.py work/art50/index.html $O2 $S2
for f in $PK; do P=work/r50/packs/$f.json; [ -f $P ] || P=work/site49/real/$f.json; cp $P work/site50/real/$f.json; cp $P work/art50/real/$f.json; done; cp work/site49/server.js work/site50/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site50/index.html');fs.writeFileSync('work/site50/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site50/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site50/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site50/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 50 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site50/index.html | cut -c1-64) $(wc -c < work/site50/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art50/index.html | cut -c1-64) $(wc -c < work/art50/index.html) bytes"; for f in $PK; do echo "real/$f.json $(sha256sum work/site50/real/$f.json | cut -c1-64) $(wc -c < work/site50/real/$f.json) bytes"; done; } | tee notes/stamps50.txt
