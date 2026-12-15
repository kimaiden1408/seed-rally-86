#!/bin/sh
# Round 102: the website's page, work/site102 - round 101's (work/site101, ./site101.sh) patched by patches/r102.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site101/index.html ] || ./site101.sh > /dev/null
IN="work/site101/index.html patches/r102.py $(ls patches/e102*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site101/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site102; mkdir -p work/site102; cp -r work/site101/real work/site102/real; cp work/site101/index.html work/site102/index.html
python3 patches/r102.py work/site102/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site102/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site102/index.html');fs.writeFileSync('work/site102/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site102/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 102 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art102/index.html ] && echo "artifact D102 (on D101): index.html $(sha256sum work/art102/index.html | cut -c1-64) $(wc -c < work/art102/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site102/index.html | cut -c1-64) $(wc -c < work/site102/index.html) bytes"; } > notes/stamps102.txt
cat notes/stamps102.txt
