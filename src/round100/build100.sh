#!/bin/sh
# Round 100: the artifact's files in work/art100 - round 99's build (./build99.sh: work/art99, run if it isn't there) with
# its page patched by patches/r100.py (stamp D99A -> D100: the buildings as they are built). Then every
# script is parsed. The website's page too: ./build100.sh site (site100.sh: work/site100).
# usage: ./build100.sh [site]   (the files changed since round 99 for a publish: index.html)
set -e
[ -f work/art99/index.html ] || ./build99.sh > /dev/null
rm -rf work/art100; mkdir -p work/art100
cp -al work/art99/. work/art100/; rm work/art100/index.html; cp work/art99/index.html work/art100/index.html
python3 tools/inline_comment_check.py patches/e100*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r100.py work/art100/index.html art D99A D100 | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art100/index.html
if [ "$1" = "site" ]; then ./site100.sh; fi
echo "art100 index $(wc -c < work/art100/index.html) bytes"
