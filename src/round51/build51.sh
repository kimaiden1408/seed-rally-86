#!/bin/sh
# Round 51: both builds from round 50's (work/site50, work/art50; see build50.sh), stamped from what goes into them; the
# artifact's ring module ft51.js made from its ft25.js by the same ring patch (and the page loading it in its place);
# the game's real courses, the race server and the other modules carried over unchanged; the website's compressed copies
# made to match. Run from /home/claude/sr86.
set -e
PK="turini monaco bollene_rt"; [ -f notes/presets49.txt ] && PK="$PK $(cut -d' ' -f1 notes/presets49.txt | tr '\n' ' ')"
S1=$(cat work/site50/index.html patches/r51.py patches/t51/*.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art50/index.html work/art50/ft25.js patches/r51.py patches/t51/*.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site50/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art50/index.html | cut -d"'" -f2)
rm -rf work/site51 work/art51; mkdir -p work/site51/real work/art51/real
cp work/site50/index.html work/site51/index.html; python3 patches/r51.py work/site51/index.html $O1 $S1
cp work/art50/*.js work/art51/; rm -f work/art51/ft51.js; cp work/art50/index.html work/art51/index.html; python3 patches/r51.py work/art51/index.html $O2 $S2
python3 patches/r51.py --ring work/art50/ft25.js work/art51/ft51.js
python3 - <<'EOF'
p = 'work/art51/index.html'; s = open(p, encoding='utf-8').read(); a = '<script src="ft25.js"'
if s.count(a) != 1: raise SystemExit('artifact: expected one ft25.js script tag')
open(p, 'w', encoding='utf-8').write(s.replace(a, '<script src="ft51.js"'))
EOF
for f in $PK; do cp work/site50/real/$f.json work/site51/real/$f.json; cp work/art50/real/$f.json work/art51/real/$f.json; done; cp work/site50/server.js work/site51/server.js
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site51/index.html');fs.writeFileSync('work/site51/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site51/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site51/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site51/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 51 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site51/index.html | cut -c1-64) $(wc -c < work/site51/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art51/index.html | cut -c1-64) $(wc -c < work/art51/index.html) bytes; ft51.js $(sha256sum work/art51/ft51.js | cut -c1-64) $(wc -c < work/art51/ft51.js) bytes"; for f in $PK; do echo "real/$f.json $(sha256sum work/site51/real/$f.json | cut -c1-64) $(wc -c < work/site51/real/$f.json) bytes"; done; } | tee notes/stamps51.txt
