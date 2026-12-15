#!/bin/sh
# Round 98: the artifact's files in work/art98 - round 97's build (./build97.sh: work/art97, run if it isn't there) with
# its page patched by patches/r98.py (stamp D97A -> D98A: the Earth drawn lighter on modest devices). Then every
# script is parsed. The website's page too: ./build98.sh site (site98.sh: work/site98).
# usage: ./build98.sh [site]   (the files changed since round 97 for a publish: index.html)
set -e
[ -f work/art97/index.html ] || ./build97.sh > /dev/null
rm -rf work/art98; mkdir -p work/art98
cp -al work/art97/. work/art98/; rm work/art98/index.html; cp work/art97/index.html work/art98/index.html
python3 tools/inline_comment_check.py patches/e98*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r98.py work/art98/index.html art D97A D98A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art98/index.html
if [ "$1" = "site" ]; then ./site98.sh; fi
echo "art98 index $(wc -c < work/art98/index.html) bytes"
