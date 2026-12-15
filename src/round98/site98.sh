#!/bin/sh
# Round 98: the website's page, work/site98 - round 97's (work/site97, ./site97.sh) patched by patches/r98.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site97/index.html ] || ./site97.sh > /dev/null
IN="work/site97/index.html patches/r98.py $(ls patches/e98*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site97/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site98; mkdir -p work/site98; cp -r work/site97/real work/site98/real; cp work/site97/index.html work/site98/index.html
python3 patches/r98.py work/site98/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site98/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site98/index.html');fs.writeFileSync('work/site98/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site98/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 98 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art98/index.html ] && echo "artifact D98A (on D97A): index.html $(sha256sum work/art98/index.html | cut -c1-64) $(wc -c < work/art98/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site98/index.html | cut -c1-64) $(wc -c < work/site98/index.html) bytes"; } > notes/stamps98.txt
cat notes/stamps98.txt
