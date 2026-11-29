#!/bin/sh
# Round 57: both builds from round 56's (work/site56, work/art56; see build56.sh), stamped from what goes into them (the
# patch and its module); the game's real courses from work/r57/packs where enrich57.js has brought them up to date (the
# pit lanes' and the pit buildings' flags), else carried over; the artifact's modules (ft55.js, hl52.js and the rest) and
# the race server carried over unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site56/index.html patches/r57.py patches/r57_pit.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art56/index.html patches/r57.py patches/r57_pit.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site56/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art56/index.html | cut -d"'" -f2)
rm -rf work/site57 work/art57; mkdir -p work/site57/real work/art57/real
cp work/site56/index.html work/site57/index.html; python3 patches/r57.py work/site57/index.html site $O1 $S1
cp work/art56/*.js work/art57/; cp work/art56/index.html work/art57/index.html; python3 patches/r57.py work/art57/index.html art $O2 $S2
for f in $PK; do src=work/site56/real/$f.json; [ -f work/r57/packs/$f.json ] && src=work/r57/packs/$f.json; cp $src work/site57/real/$f.json; cp $src work/art57/real/$f.json; done; cp work/site56/server.js work/site57/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site57/index.html');fs.writeFileSync('work/site57/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site57/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site57/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site57/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 57 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site57/index.html | cut -c1-64) $(wc -c < work/site57/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art57/index.html | cut -c1-64) $(wc -c < work/art57/index.html) bytes; hl52.js $(sha256sum work/art57/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art57/ft55.js | cut -c1-64)"; for f in $PK; do echo "real/$f.json $(sha256sum work/site57/real/$f.json | cut -c1-64) $(wc -c < work/site57/real/$f.json) bytes"; done; } | tee notes/stamps57.txt
