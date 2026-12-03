#!/bin/sh
# Round 69: both builds from round 68's (work/site68, work/art68; see build68.sh), stamped from what goes into them (the
# patch and its module); the courses, the race server and the artifact's modules carried over unchanged; the website's
# compressed copies made to match. Run from /home/claude/sr86.
set -e
S1=$(cat work/site68/index.html patches/r69.py patches/r69_st.js | sha256sum | cut -c1-4 | tr a-f A-F)
S2=$(cat work/art68/index.html patches/r69.py patches/r69_st.js | sha256sum | cut -c5-8 | tr a-f A-F)
O1=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/site68/index.html | cut -d"'" -f2)
O2=$(grep -o "const SR86_BUILD = '[0-9A-F]*'" work/art68/index.html | cut -d"'" -f2)
rm -rf work/site69 work/art69; mkdir -p work/site69 work/art69
cp -r work/site68/real work/site69/real; cp work/site68/server.js work/site69/server.js
cp work/site68/index.html work/site69/index.html; python3 patches/r69.py work/site69/index.html site $O1 $S1
cp -r work/art68/real work/art69/real; cp work/art68/*.js work/art69/; cp work/art68/index.html work/art69/index.html; python3 patches/r69.py work/art69/index.html art $O2 $S2
# (every script of both builds parses: a comment left mid-line by a replacement would cut the rest of its line off)
for f in work/site69/index.html work/art69/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site69/index.html');fs.writeFileSync('work/site69/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site69/index.html.gz',z.gzipSync(raw,{level:9}));"
{ echo "round 69 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "site $S1 (on $O1): $(sha256sum work/site69/index.html | cut -c1-64) $(wc -c < work/site69/index.html) bytes"; echo "artifact $S2 (on $O2): index.html $(sha256sum work/art69/index.html | cut -c1-64) $(wc -c < work/art69/index.html) bytes; modules and courses as round 68's"; } > notes/stamps69.txt
cat notes/stamps69.txt
