#!/bin/sh
# Round 59: both builds from round 58's (work/site58, work/art58; see build58.sh), stamped from what goes into them (the
# patch and its module); every course's pack from work/r59/packs where enrich59.js has added the map's buildings' tags
# and parts, car parks, street furniture, power lines and skyline (and on the Ring's courses the survey's 3D buildings),
# the others carried over; the artifact's modules and the race server carried over unchanged; the website's compressed
# copies made to match. Run from /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site58/index.html patches/r59.py patches/r59_scn.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art58/index.html patches/r59.py patches/r59_scn.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site58/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art58/index.html | cut -d"'" -f2)
rm -rf work/site59 work/art59; mkdir -p work/site59/real work/art59/real
cp work/site58/index.html work/site59/index.html; python3 patches/r59.py work/site59/index.html site $O1 $S1
cp work/art58/*.js work/art59/; cp work/art58/index.html work/art59/index.html; python3 patches/r59.py work/art59/index.html art $O2 $S2
for f in $PK; do src=work/site58/real/$f.json; [ -f work/r59/packs/$f.json ] && src=work/r59/packs/$f.json; cp $src work/site59/real/$f.json; cp $src work/art59/real/$f.json; done; cp work/site58/server.js work/site59/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site59/index.html');fs.writeFileSync('work/site59/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site59/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site59/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site59/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 59 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site59/index.html | cut -c1-64) $(wc -c < work/site59/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art59/index.html | cut -c1-64) $(wc -c < work/art59/index.html) bytes; hl52.js $(sha256sum work/art59/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art59/ft55.js | cut -c1-64)"; for f in $PK; do echo "real/$f.json $(sha256sum work/site59/real/$f.json | cut -c1-64) $(wc -c < work/site59/real/$f.json) bytes"; done; } | tee notes/stamps59.txt
