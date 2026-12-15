#!/bin/sh
# Round 94: the website's page, work/site94 - round 93's (work/site93, ./site93.sh) patched by patches/r94.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site93/index.html ] || ./site93.sh > /dev/null
IN="work/site93/index.html patches/r94.py $(ls patches/e94*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site93/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site94; mkdir -p work/site94; cp -r work/site93/real work/site94/real; cp work/site93/index.html work/site94/index.html
python3 patches/r94.py work/site94/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site94/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site94/index.html');fs.writeFileSync('work/site94/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site94/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 94 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art94/index.html ] && echo "artifact D94A (on D93A): index.html $(sha256sum work/art94/index.html | cut -c1-64) $(wc -c < work/art94/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site94/index.html | cut -c1-64) $(wc -c < work/site94/index.html) bytes"; } > notes/stamps94.txt
cat notes/stamps94.txt
