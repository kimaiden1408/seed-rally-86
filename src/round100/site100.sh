#!/bin/sh
# Round 100: the website's page, work/site100 - round 99's (work/site99, ./site99.sh) patched by patches/r100.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site99/index.html ] || ./site99.sh > /dev/null
IN="work/site99/index.html patches/r100.py $(ls patches/e100*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site99/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site100; mkdir -p work/site100; cp -r work/site99/real work/site100/real; cp work/site99/index.html work/site100/index.html
python3 patches/r100.py work/site100/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site100/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site100/index.html');fs.writeFileSync('work/site100/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site100/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 100 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art100/index.html ] && echo "artifact D100 (on D99A): index.html $(sha256sum work/art100/index.html | cut -c1-64) $(wc -c < work/art100/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site100/index.html | cut -c1-64) $(wc -c < work/site100/index.html) bytes"; } > notes/stamps100.txt
cat notes/stamps100.txt
