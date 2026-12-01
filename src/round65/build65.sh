#!/bin/sh
# Round 65: both builds from round 64's (work/site65, work/art65; see build64.sh), stamped from what goes into them (the
# patch and its module); the courses' packs, the artifact's modules and the race server carried over unchanged; the
# website's compressed copies made to match. Run from /home/claude/sr86.
set -e
touch patches/r65_i18n.js
S1=$(cat work/site64/index.html patches/r65.py patches/r65_mod.js patches/r65_i18n.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art64/index.html patches/r65.py patches/r65_mod.js patches/r65_i18n.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site64/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art64/index.html | cut -d"'" -f2)
rm -rf work/site65 work/art65; mkdir -p work/site65 work/art65
cp -r work/site64/real work/site65/real; cp work/site64/server.js work/site65/server.js
cp work/site64/index.html work/site65/index.html; python3 patches/r65.py work/site65/index.html site $O1 $S1
cp work/art64/*.js work/art65/; cp -r work/art64/real work/art65/real; cp work/art64/index.html work/art65/index.html; python3 patches/r65.py work/art65/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site65/index.html work/art65/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site65/index.html');fs.writeFileSync('work/site65/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site65/index.html.gz',z.gzipSync(raw,{level:9}));if(!z.brotliDecompressSync(fs.readFileSync('work/site65/index.html.br')).equals(raw)||!z.gunzipSync(fs.readFileSync('work/site65/index.html.gz')).equals(raw))throw new Error('compressed copies differ');"
{ echo "round 65 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site65/index.html | cut -c1-64) $(wc -c < work/site65/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art65/index.html | cut -c1-64) $(wc -c < work/art65/index.html) bytes; ft55.js $(sha256sum work/art65/ft55.js | cut -c1-64); wv35.js $(sha256sum work/art65/wv35.js | cut -c1-64) (as round 64's)"; for f in work/site65/real/*.json; do echo "real/$(basename $f) $(sha256sum $f | cut -c1-64) $(wc -c < $f) bytes (as round 64's)"; done; } | tee notes/stamps65.txt
