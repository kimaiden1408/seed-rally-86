#!/bin/sh
# Round 102: the artifact's files in work/art102 - round 101's build (./build101.sh: work/art101, run if it isn't there) with
# its page patched by patches/r102.py (stamp D101 -> D102: roads and their sides). Then every
# script is parsed. The website's page too: ./build102.sh site (site102.sh: work/site102).
# usage: ./build102.sh [site]   (the files changed since round 101 for a publish: index.html)
set -e
[ -f work/art101/index.html ] || ./build101.sh > /dev/null
rm -rf work/art102; mkdir -p work/art102
cp -al work/art101/. work/art102/; rm work/art102/index.html; cp work/art101/index.html work/art102/index.html
python3 tools/inline_comment_check.py patches/e102*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r102.py work/art102/index.html art D101 D102 | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art102/index.html
if [ "$1" = "site" ]; then ./site102.sh; fi
echo "art102 index $(wc -c < work/art102/index.html) bytes"
