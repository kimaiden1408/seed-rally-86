#!/bin/sh
# Round 92: the website's page, work/site92 - round 91's (work/site91, ./site91.sh) patched by patches/r92.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site91/index.html ] || ./site91.sh > /dev/null
IN="work/site91/index.html patches/r92.py $(ls patches/e92*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site91/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site92; mkdir -p work/site92; cp -r work/site91/real work/site92/real; cp work/site91/index.html work/site92/index.html
python3 patches/r92.py work/site92/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site92/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site92/index.html');fs.writeFileSync('work/site92/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site92/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 92 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art92/index.html ] && echo "artifact D92A (on D91A): index.html $(sha256sum work/art92/index.html | cut -c1-64) $(wc -c < work/art92/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site92/index.html | cut -c1-64) $(wc -c < work/site92/index.html) bytes"; } > notes/stamps92.txt
cat notes/stamps92.txt
