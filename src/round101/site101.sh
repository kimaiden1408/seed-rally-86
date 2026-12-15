#!/bin/sh
# Round 101: the website's page, work/site101 - round 100's (work/site100, ./site100.sh) patched by patches/r101.py, stamped
# from what goes into it, then every script parsed and its brotli and gzip copies made for the race server.
set -e
[ -f work/site100/index.html ] || ./site100.sh > /dev/null
IN="work/site100/index.html patches/r101.py $(ls patches/e101*.js | tr '\n' ' ')"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
OLD=$(grep -o "const SR86_BUILD = '[A-Z0-9]*';" work/site100/index.html | head -1 | cut -d"'" -f2)
rm -rf work/site101; mkdir -p work/site101; cp -r work/site100/real work/site101/real; cp work/site100/index.html work/site101/index.html
python3 patches/r101.py work/site101/index.html site $OLD $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site101/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site101/index.html');fs.writeFileSync('work/site101/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site101/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 101 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  [ -f work/art101/index.html ] && echo "artifact D101 (on D100): index.html $(sha256sum work/art101/index.html | cut -c1-64) $(wc -c < work/art101/index.html) bytes"
  echo "website $SS (on $OLD): index.html $(sha256sum work/site101/index.html | cut -c1-64) $(wc -c < work/site101/index.html) bytes"; } > notes/stamps101.txt
cat notes/stamps101.txt
