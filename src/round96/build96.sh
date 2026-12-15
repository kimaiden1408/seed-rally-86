#!/bin/sh
# Round 96: the artifact's files in work/art96 - round 95's build (./build95.sh: work/art95, run if it isn't there) with
# its page patched by patches/r96.py (stamp D95A -> D96A: the Earth's faults round 95 left). Then every script is
# parsed. The website's page too: ./build96.sh site (site96.sh: work/site96).
# usage: ./build96.sh [site]   (the files changed since round 95 for a publish: index.html)
set -e
[ -f work/art95/index.html ] || ./build95.sh > /dev/null
rm -rf work/art96; mkdir -p work/art96
cp -al work/art95/. work/art96/; rm work/art96/index.html; cp work/art95/index.html work/art96/index.html
python3 tools/inline_comment_check.py patches/e96*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r96.py work/art96/index.html art D95A D96A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art96/index.html
if [ "$1" = "site" ]; then ./site96.sh; fi
echo "art96 index $(wc -c < work/art96/index.html) bytes"
