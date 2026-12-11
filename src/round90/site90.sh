#!/bin/sh
# Round 90: the website's page, work/site90 - round 85's as the website has it (work/site85, build 21BB) patched by
# patches/r86.py (rounds 86 to 88: the Shuto network, the land along it and its photographs), r89.py (the Earth) and
# r90.py (the Earth's roads, junctions and roadside; races and cruises with friends on the Earth), stamped from what goes
# into it as round 85's was, then every script parsed and its brotli and gzip copies made for the race server.
# Run from /home/claude/sr86 (./build90.sh site runs it after the artifact's build). The website's files besides the
# page: real/shuto_net.json and real/w86/*.json as the artifact has them (gzipped; the page reads either), real/w88/*.jpg
# as round 88 made them (1536 px - the artifact's are 1280 px for its 256 MiB), no Earth packs (the website streams).
set -e
IN="work/site85/index.html patches/r86.py patches/w86world.js patches/r89.py patches/e89earth.js patches/e89w.js patches/r90.py patches/e90course.js patches/e90mp.js patches/e90w.js patches/e90parts.js"
SS=$(cat $IN | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/site90; mkdir -p work/site90; cp -r work/site85/real work/site90/real; cp work/site85/index.html work/site90/index.html
python3 patches/r86.py work/site90/index.html site 21BB S88A | tail -1
python3 patches/r89.py work/site90/index.html site S88A S89A | tail -1
python3 patches/r90.py work/site90/index.html site S89A $SS | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('site scripts parse',n)" work/site90/index.html
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site90/index.html');fs.writeFileSync('work/site90/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site90/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 90 builds, $(date -u +%Y-%m-%dT%H:%MZ)"
  echo "artifact D90A (on D89A): index.html $(sha256sum work/art90/index.html | cut -c1-64) $(wc -c < work/art90/index.html) bytes"
  echo "  real/e89 (gzipped): $(for f in work/art90/real/e89/*.json; do echo -n "$(basename $f) $(wc -c < $f); "; done)"
  echo "  real/w88: $(ls work/art90/real/w88 | wc -l) photographs at 1280 px, $(du -sb work/art90/real/w88 | cut -f1) bytes"
  echo "website $SS (on 21BB, through S88A and S89A): index.html $(sha256sum work/site90/index.html | cut -c1-64) $(wc -c < work/site90/index.html) bytes"
  echo "  index.html.br $(wc -c < work/site90/index.html.br) bytes, index.html.gz $(wc -c < work/site90/index.html.gz) bytes"
  echo "  real/ $(ls work/site90/real | wc -l) courses as round 85's; with real/shuto_net.json $(sha256sum work/art90/real/shuto_net.json | cut -c1-16),"
  echo "  real/w86 $(ls work/art90/real/w86 | wc -l) files $(du -sb work/art90/real/w86 | cut -f1) bytes, real/w88 $(ls work/art88/real/w88 | wc -l) photographs at 1536 px $(du -sb work/art88/real/w88 | cut -f1) bytes"; } > notes/stamps90.txt
cat notes/stamps90.txt
