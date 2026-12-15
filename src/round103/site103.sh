#!/bin/sh
# Round 103: the website's page, work/site103 - round 102's (work/site102, ./site102.sh) patched by patches/r103.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site102/index.html ] || ./site102.sh > /dev/null
IN="work/site102/index.html patches/r103.py $(ls patches/e103*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site102/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site103; mkdir -p work/site103; cp -r work/site102/real work/site103/real; cp work/site102/index.html work/site103/index.html
python3 patches/r103.py work/site103/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site103/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site103/index.html');fs.writeFileSync('work/site103/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site103/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 103 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art103/index.html ] && echo "artifact D103 (on D102): index.html $(sha256sum work/art103/index.html | cut -c1-64) $(wc -c < work/art103/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site103/index.html | cut -c1-64) $(wc -c < work/site103/index.html) bytes"; } > notes/stamps103.txt
cat notes/stamps103.txt
