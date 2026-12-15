#!/bin/sh
# Round 104: the website's page, work/site104 - round 103's (work/site103, ./site103.sh) patched by patches/r104.py (its
# words too), stamped from what goes into it, then every script parsed and its brotli and gzip copies made for the race
# server.
set -e
[ -f work/site103/index.html ] || ./site103.sh > /dev/null
IN="work/site103/index.html patches/r104.py $(ls patches/e104*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site103/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site104; mkdir -p work/site104; cp -r work/site103/real work/site104/real; cp work/site103/index.html work/site104/index.html
python3 patches/r104.py work/site104/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site104/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site104/index.html');fs.writeFileSync('work/site104/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site104/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 104 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art104/index.html ] && echo "artifact D104 (on D103): index.html $(sha256sum work/art104/index.html | cut -c1-64) $(wc -c < work/art104/index.html) bytes; i18n-more.js $(sha256sum work/art104/i18n-more.js | cut -c1-64)"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site104/index.html | cut -c1-64) $(wc -c < work/site104/index.html) bytes"; } > notes/stamps104.txt
cat notes/stamps104.txt
