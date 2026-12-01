#!/bin/sh
# Round 63: both builds from round 62's (work/site63, work/art63; see build62.sh), stamped from what goes into them (the
# patch, the module it writes, the Workshop's side of it and its texts in the game's languages); the courses' packs, the artifact's modules and the race
# server carried over unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
python3 patches/t63/mk63_fm.py > /dev/null
touch patches/r63_i18n.js
S1=$(cat work/site62/index.html patches/r63.py patches/r63_fm.js patches/t63/r63_wsA.js patches/t63/r63_wsB.js patches/r63_i18n.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art62/index.html patches/r63.py patches/r63_fm.js patches/t63/r63_wsA.js patches/t63/r63_wsB.js patches/r63_i18n.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site62/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art62/index.html | cut -d"'" -f2)
rm -rf work/site63 work/art63; mkdir -p work/site63 work/art63
cp -r work/site62/real work/site63/real; cp work/site62/server.js work/site63/server.js
cp work/site62/index.html work/site63/index.html; python3 patches/r63.py work/site63/index.html site $O1 $S1
cp work/art62/*.js work/art63/; cp -r work/art62/real work/art63/real; cp work/art62/index.html work/art63/index.html; python3 patches/r63.py work/art63/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site63/index.html work/art63/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site63/index.html');fs.writeFileSync('work/site63/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site63/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site63/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site63/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 63 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site63/index.html | cut -c1-64) $(wc -c < work/site63/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art63/index.html | cut -c1-64) $(wc -c < work/art63/index.html) bytes; hl52.js $(sha256sum work/art63/hl52.js | cut -c1-64); ft55.js $(sha256sum work/art63/ft55.js | cut -c1-64)"; for f in work/site63/real/*.json; do echo "real/$(basename $f) $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes (as round 62's)"; done; } | tee notes/stamps63.txt
