#!/bin/sh
# Round 84: both builds from round 83's (work/art84: the artifact's, on 4B0F; work/site84: the website's, on F4CB), each
# stamped from what goes into it (its round 83 page, the patch and its parts, the highways' lengths as built), with the
# fourteen highway packs added to round 83's 42 (gzipped for the artifact, plain JSON for the website).
# Run from /home/claude/sr86, after the packs are built (work/r84/built) and tools/install84.py has measured them.
set -e
P="patches/r84.py"; PARTS="patches/hw84elev.js patches/hw84deck.js patches/hw84far.js patches/hw84props.js patches/hw84menu.py notes/r84-km.json"
python3 tools/linecomment_check.py $P work/art83/index.html | tail -1 | grep -q "^0 " || { echo "a comment in $P swallows code"; exit 1; }
SA=$(cat work/art83/index.html work/art83/wv77.js $P $PARTS | sha256sum | cut -c5-8 | tr a-f A-F)
SS=$(cat work/site83/index.html $P $PARTS | sha256sum | cut -c5-8 | tr a-f A-F)
rm -rf work/art84 work/site84; mkdir -p work/art84/real work/site84/real
cp work/art83/*.js work/art84/; cp work/art83/real/*.json work/art84/real/; cp work/art83/index.html work/art84/index.html
cp work/site83/real/*.json work/site84/real/; cp work/site83/index.html work/site84/index.html
python3 tools/install84.py work/art84/real > /dev/null; python3 tools/install84.py work/site84/real --plain > /dev/null
python3 $P work/art84/index.html art 4B0F $SA
python3 $P work/site84/index.html site F4CB $SS
for f in work/art84/index.html work/site84/index.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
node -e "const z=require('zlib'),fs=require('fs'),raw=fs.readFileSync('work/site84/index.html');fs.writeFileSync('work/site84/index.html.br',z.brotliCompressSync(raw,{params:{[z.constants.BROTLI_PARAM_QUALITY]:11,[z.constants.BROTLI_PARAM_SIZE_HINT]:raw.length}}));fs.writeFileSync('work/site84/index.html.gz',z.gzipSync(raw,{level:9}));"
mkdir -p notes; { echo "round 84 builds, $(date -u +%Y-%m-%dT%H:%MZ)"; echo "artifact $SA (on 4B0F): index.html $(sha256sum work/art84/index.html | cut -c1-64) $(wc -c < work/art84/index.html) bytes"
  echo "  real/ $(du -sb work/art84/real | cut -f1) bytes in $(ls work/art84/real | wc -l) packs (round 83's 42 and the 14 highways)"
  for f in work/art84/real/shuto_*.json work/art84/real/aqualine.json work/art84/real/hanshin_loop.json work/art84/real/a*_*.json work/art84/real/szr.json; do echo "    $(basename $f) $(sha256sum $f | cut -c1-16) $(wc -c < $f)"; done | sort -u
  echo "website $SS (on F4CB): index.html $(sha256sum work/site84/index.html | cut -c1-64) $(wc -c < work/site84/index.html) bytes"
  echo "  real/ $(du -sb work/site84/real | cut -f1) bytes in $(ls work/site84/real | wc -l) packs"; } > notes/stamps84.txt
cat notes/stamps84.txt
