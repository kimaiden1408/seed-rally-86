#!/bin/sh
# Round 93: the website's page, work/site93 - round 92's (work/site92, ./site92.sh) patched by patches/r93.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site92/index.html ] || ./site92.sh > /dev/null
IN="work/site92/index.html patches/r93.py $(ls patches/e93*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site92/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site93; mkdir -p work/site93; cp -r work/site92/real work/site93/real; cp work/site92/index.html work/site93/index.html
python3 patches/r93.py work/site93/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site93/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site93/index.html');fs.writeFileSync('work/site93/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site93/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 93 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art93/index.html ] && echo "artifact D93A (on D92A): index.html $(sha256sum work/art93/index.html | cut -c1-64) $(wc -c < work/art93/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site93/index.html | cut -c1-64) $(wc -c < work/site93/index.html) bytes"; } > notes/stamps93.txt
cat notes/stamps93.txt
