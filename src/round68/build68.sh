#!/bin/sh
# Round 68: both builds from round 67's (work/site67, work/art67; see build67.sh), stamped from what goes into them (the
# patch, the shapes' module, the Workshop's part and the words); the courses, the race server and the artifact's modules
# carried over unchanged; the website's compressed copies made to match. Run from /home/claude/sr86.
set -e
python3 patches/r68_tr.py > /dev/null
S1=$(cat work/site67/index.html patches/r68.py patches/r68_fm.js patches/r68_ws.js patches/r68_i18n.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art67/index.html patches/r68.py patches/r68_fm.js patches/r68_ws.js patches/r68_i18n.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site67/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art67/index.html | cut -d"'" -f2)
rm -rf work/site68 work/art68; mkdir -p work/site68 work/art68
cp -r work/site67/real work/site68/real; cp work/site67/server.js work/site68/server.js
cp work/site67/index.html work/site68/index.html; python3 patches/r68.py work/site68/index.html site $O1 $S1
cp -r work/art67/real work/art68/real; cp work/art67/*.js work/art68/; cp work/art67/index.html work/art68/index.html; python3 patches/r68.py work/art68/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site68/index.html work/art68/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site68/index.html');fs.writeFileSync('work/site68/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site68/index.html.gz',z.gzipSync(raw,{level:9}));"
{ echo "round 68 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site68/index.html | cut -c1-64) $(wc -c < work/site68/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art68/index.html | cut -c1-64) $(wc -c < work/art68/index.html) bytes; modules and courses as round 67's"; } > notes/stamps68.txt
cat notes/stamps68.txt
