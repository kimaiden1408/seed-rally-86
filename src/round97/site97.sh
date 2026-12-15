#!/bin/sh
# Round 97: the website's page, work/site97 - round 96's (work/site96, ./site96.sh) patched by patches/r97.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site96/index.html ] || ./site96.sh > /dev/null
IN="work/site96/index.html patches/r97.py $(ls patches/e97*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site96/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site97; mkdir -p work/site97; cp -r work/site96/real work/site97/real; cp work/site96/index.html work/site97/index.html
python3 patches/r97.py work/site97/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site97/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site97/index.html');fs.writeFileSync('work/site97/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site97/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 97 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art97/index.html ] && echo "artifact D97A (on D96A): index.html $(sha256sum work/art97/index.html | cut -c1-64) $(wc -c < work/art97/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site97/index.html | cut -c1-64) $(wc -c < work/site97/index.html) bytes"; } > notes/stamps97.txt
cat notes/stamps97.txt
