#!/bin/sh
# Round 99: the website's page, work/site99 - round 98's (work/site98, ./site98.sh) patched by patches/r99.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site98/index.html ] || ./site98.sh > /dev/null
IN="work/site98/index.html patches/r99.py $(ls patches/e99*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site98/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site99; mkdir -p work/site99; cp -r work/site98/real work/site99/real; cp work/site98/index.html work/site99/index.html
python3 patches/r99.py work/site99/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site99/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site99/index.html');fs.writeFileSync('work/site99/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site99/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 99 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art99/index.html ] && echo "artifact D99A (on D98A): index.html $(sha256sum work/art99/index.html | cut -c1-64) $(wc -c < work/art99/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site99/index.html | cut -c1-64) $(wc -c < work/site99/index.html) bytes"; } > notes/stamps99.txt
cat notes/stamps99.txt
