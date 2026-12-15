#!/bin/sh
# Round 97: the artifact's files in work/art97 - round 96's build (./build96.sh: work/art96, run if it isn't there) with
# its page patched by patches/r97.py (stamp D96A -> D97A: the Earth made more as it is). Then every script is
# parsed. The website's page too: ./build97.sh site (site97.sh: work/site97).
# usage: ./build97.sh [site]   (the files changed since round 96 for a publish: index.html)
set -e
[ -f work/art96/index.html ] || ./build96.sh > /dev/null
rm -rf work/art97; mkdir -p work/art97
cp -al work/art96/. work/art97/; rm work/art97/index.html; cp work/art96/index.html work/art97/index.html
python3 tools/inline_comment_check.py patches/e97*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r97.py work/art97/index.html art D96A D97A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art97/index.html
if [ "$1" = "site" ]; then ./site97.sh; fi
echo "art97 index $(wc -c < work/art97/index.html) bytes"
