#!/bin/sh
# Round 60: both builds from round 59's (work/site59, work/art59; see build59.sh), stamped from what goes into them (the
# patch and its module); the courses' packs, the artifact's modules and the race server carried over unchanged; the
# website's compressed copies made to match. Run from /home/claude/sr86.
set -e
S1=$(cat work/site59/index.html patches/r60.py patches/r60_mp.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art59/index.html patches/r60.py patches/r60_mp.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site59/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art59/index.html | cut -d"'" -f2)
rm -rf work/site60 work/art60; mkdir -p work/site60 work/art60
cp -r work/site59/real work/site60/real; cp work/site59/server.js work/site60/server.js
cp work/site59/index.html work/site60/index.html; python3 patches/r60.py work/site60/index.html site $O1 $S1
cp work/art59/*.js work/art60/; cp -r work/art59/real work/art60/real; cp work/art59/index.html work/art60/index.html; python3 patches/r60.py work/art60/index.html art $O2 $S2
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site60/index.html');fs.writeFileSync('work/site60/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site60/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site60/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site60/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 60 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site60/index.html | cut -c1-64) $(wc -c < work/site60/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art60/index.html | cut -c1-64) $(wc -c < work/art60/index.html) bytes; hl52.js $(sha256sum work/art60/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art60/ft55.js | cut -c1-64)"; for f in work/site60/real/*.json; do echo "real/$(basename $f) $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes (as round 59's)"; done; } | tee notes/stamps60.txt
