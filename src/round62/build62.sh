#!/bin/sh
# Round 62: both builds from round 61's (work/site61, work/art61; see build61.sh), stamped from what goes into them (the
# patch, its module and its texts in the game's languages); the courses' packs, the artifact's modules and the race
# server carried over unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
touch patches/r62_i18n.js
S1=$(cat work/site61/index.html patches/r62.py patches/r62_fm.js patches/r62_i18n.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art61/index.html patches/r62.py patches/r62_fm.js patches/r62_i18n.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site61/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art61/index.html | cut -d"'" -f2)
rm -rf work/site62 work/art62; mkdir -p work/site62 work/art62
cp -r work/site61/real work/site62/real; cp work/site61/server.js work/site62/server.js
cp work/site61/index.html work/site62/index.html; python3 patches/r62.py work/site62/index.html site $O1 $S1
cp work/art61/*.js work/art62/; cp -r work/art61/real work/art62/real; cp work/art61/index.html work/art62/index.html; python3 patches/r62.py work/art62/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site62/index.html work/art62/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site62/index.html');fs.writeFileSync('work/site62/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site62/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site62/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site62/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 62 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site62/index.html | cut -c1-64) $(wc -c < work/site62/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art62/index.html | cut -c1-64) $(wc -c < work/art62/index.html) bytes; hl52.js $(sha256sum work/art62/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art62/ft55.js | cut -c1-64)"; for f in work/site62/real/*.json; do echo "real/$(basename $f) $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes (as round 61's)"; done; } | tee notes/stamps62.txt
