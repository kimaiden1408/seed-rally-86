#!/bin/sh
# Round 99: the artifact's files in work/art99 - round 98's build (./build98.sh: work/art98, run if it isn't there) with
# its page patched by patches/r99.py (stamp D98A -> D99A: the roads' sides as they are). Then every
# script is parsed. The website's page too: ./build99.sh site (site99.sh: work/site99).
# usage: ./build99.sh [site]   (the files changed since round 98 for a publish: index.html)
set -e
[ -f work/art98/index.html ] || ./build98.sh > /dev/null
rm -rf work/art99; mkdir -p work/art99
cp -al work/art98/. work/art99/; rm work/art99/index.html; cp work/art98/index.html work/art99/index.html
python3 tools/inline_comment_check.py patches/e99*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r99.py work/art99/index.html art D98A D99A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art99/index.html
if [ "$1" = "site" ]; then ./site99.sh; fi
echo "art99 index $(wc -c < work/art99/index.html) bytes"
