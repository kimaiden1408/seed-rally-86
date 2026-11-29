#!/bin/sh
# Round 52: both builds from round 51's (work/site51, work/art51; see build51.sh), stamped from what goes into them; the
# artifact's highlights module hl52.js made from its hl24.js by the same highlights patch (and the page loading it in its
# place); the ring module ft51.js, the game's real courses, the race server and the other modules carried over
# unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site51/index.html patches/r52.py | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art51/index.html work/art51/hl24.js patches/r52.py | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site51/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art51/index.html | cut -d"'" -f2)
rm -rf work/site52 work/art52; mkdir -p work/site52/real work/art52/real
cp work/site51/index.html work/site52/index.html; python3 patches/r52.py work/site52/index.html $O1 $S1
cp work/art51/*.js work/art52/; rm -f work/art52/hl52.js; cp work/art51/index.html work/art52/index.html; python3 patches/r52.py work/art52/index.html $O2 $S2
python3 patches/r52.py --hl work/art51/hl24.js work/art52/hl52.js
python3 - <<'EOF'
p = 'work/art52/index.html'; s = open(p, encoding='utf-8').read(); a = '<script src="hl24.js"'
if s.count(a) != 1: raise SystemExit('artifact: expected one hl24.js script tag')
open(p, 'w', encoding='utf-8').write(s.replace(a, '<script src="hl52.js"'))
EOF
for f in $PK; do cp work/site51/real/$f.json work/site52/real/$f.json; cp work/art51/real/$f.json work/art52/real/$f.json; done; cp work/site51/server.js work/site52/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site52/index.html');fs.writeFileSync('work/site52/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site52/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site52/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site52/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 52 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site52/index.html | cut -c1-64) $(wc -c < work/site52/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art52/index.html | cut -c1-64) $(wc -c < work/art52/index.html) bytes; hl52.js $(sha256sum work/art52/hl52.js | cut -c1-64) $(wc -c < work/art52/hl52.js) bytes; ft51.js $(sha256sum work/art52/ft51.js | cut -c1-64) $(wc -c < work/art52/ft51.js) bytes"; for f in $PK; do echo "real/$f.json $(sha256sum work/site52/real/$f.json | cut -c1-64) $(wc -c < work/site52/real/$f.json) bytes"; done; } | tee notes/stamps52.txt
