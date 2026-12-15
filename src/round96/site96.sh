#!/bin/sh
# Round 96: the website's page, work/site96 - round 95's (work/site95, ./site95.sh) patched by patches/r96.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site95/index.html ] || ./site95.sh > /dev/null
IN="work/site95/index.html patches/r96.py $(ls patches/e96*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site95/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site96; mkdir -p work/site96; cp -r work/site95/real work/site96/real; cp work/site95/index.html work/site96/index.html
python3 patches/r96.py work/site96/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site96/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site96/index.html');fs.writeFileSync('work/site96/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site96/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 96 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art96/index.html ] && echo "artifact D96A (on D95A): index.html $(sha256sum work/art96/index.html | cut -c1-64) $(wc -c < work/art96/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site96/index.html | cut -c1-64) $(wc -c < work/site96/index.html) bytes"; } > notes/stamps96.txt
cat notes/stamps96.txt
