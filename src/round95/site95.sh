#!/bin/sh
# Round 95: the website's page, work/site95 - round 94's (work/site94, ./site94.sh) patched by patches/r95.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site94/index.html ] || ./site94.sh > /dev/null
IN="work/site94/index.html patches/r95.py $(ls patches/e95*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site94/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site95; mkdir -p work/site95; cp -r work/site94/real work/site95/real; cp work/site94/index.html work/site95/index.html
python3 patches/r95.py work/site95/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site95/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site95/index.html');fs.writeFileSync('work/site95/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site95/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 95 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art95/index.html ] && echo "artifact D95A (on D94A): index.html $(sha256sum work/art95/index.html | cut -c1-64) $(wc -c < work/art95/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site95/index.html | cut -c1-64) $(wc -c < work/site95/index.html) bytes"; } > notes/stamps95.txt
cat notes/stamps95.txt
