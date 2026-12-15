#!/bin/sh
# Round 91: the artifact's files in work/art91 - round 90's build (./build90.sh: work/art90, run if it isn't there) with
# its page patched by patches/r91.py (stamp D90A -> D91A: the Earth everywhere - the land's heights where finer tiles are
# missing, the road network rebuilt as a network, the buildings' walls kept off the roads, fewer draw calls, the
# countries' own aerial photographs, the camera's place for every shader, the land's grain, the buildings' colours).
# Then every script is parsed. The website's page too: ./build91.sh site (site91.sh: work/site91).
# usage: ./build91.sh [site]   (the files changed since round 90 for a publish: index.html)
set -e
[ -f work/art90/index.html ] || ./build90.sh > /dev/null
rm -rf work/art91; mkdir -p work/art91
cp -al work/art90/. work/art91/; rm work/art91/index.html; cp work/art90/index.html work/art91/index.html
python3 tools/inline_comment_check.py patches/e91src.js patches/e91net.js patches/e91roof.js patches/e91page.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 tools/linecomment_check.py patches/r91.py work/art90/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r91.py swallows code"; exit 1; }
python3 patches/r91.py work/art91/index.html art D90A D91A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art91/index.html
if [ "$1" = "site" ]; then ./site91.sh; fi
echo "art91 index $(wc -c < work/art91/index.html) bytes"
