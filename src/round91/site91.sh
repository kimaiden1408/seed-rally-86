#!/bin/sh
# Round 91: the website's page, work/site91 - round 90's (work/site90, ./site90.sh) patched by patches/r91.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server. Its other
# files as round 90's.
set -e
[ -f work/site90/index.html ] || ./site90.sh > /dev/null
IN="work/site90/index.html patches/r91.py patches/e91src.js patches/e91net.js patches/e91roof.js patches/e91page.js"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site90/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site91; mkdir -p work/site91; cp -r work/site90/real work/site91/real; cp work/site90/index.html work/site91/index.html
python3 patches/r91.py work/site91/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site91/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site91/index.html');fs.writeFileSync('work/site91/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site91/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 91 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art91/index.html ] && echo "artifact D91A (on D90A): index.html $(sha256sum work/art91/index.html | cut -c1-64) $(wc -c < work/art91/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site91/index.html | cut -c1-64) $(wc -c < work/site91/index.html) bytes"
  echo "  index.html.br $(wc -c < work/site91/index.html.br) bytes, index.html.gz $(wc -c < work/site91/index.html.gz) bytes"; } > notes/stamps91.txt
cat notes/stamps91.txt
