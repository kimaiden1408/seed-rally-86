#!/bin/sh
# Round 95: the artifact's files in work/art95 - round 94's build (./build94.sh: work/art94, run if it isn't there) with
# its page patched by patches/r95.py (stamp D94A -> D95A: the Earth's faults round 94 left). Then every script is
# parsed. The website's page too: ./build95.sh site (site95.sh: work/site95).
# usage: ./build95.sh [site]   (the files changed since round 94 for a publish: index.html)
set -e
[ -f work/art94/index.html ] || ./build94.sh > /dev/null
rm -rf work/art95; mkdir -p work/art95
cp -al work/art94/. work/art95/; rm work/art95/index.html; cp work/art94/index.html work/art95/index.html
python3 tools/inline_comment_check.py patches/e95*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r95.py work/art95/index.html art D94A D95A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art95/index.html
if [ "$1" = "site" ]; then ./site95.sh; fi
echo "art95 index $(wc -c < work/art95/index.html) bytes"
