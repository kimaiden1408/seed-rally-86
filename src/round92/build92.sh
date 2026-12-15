#!/bin/sh
# Round 92: the artifact's files in work/art92 - round 91's build (./build91.sh: work/art91, run if it isn't there) with
# its page patched by patches/r92.py (stamp D91A -> D92A: the Earth's faults fixed). Then every script is parsed. The
# website's page too: ./build92.sh site (site92.sh: work/site92).
# usage: ./build92.sh [site]   (the files changed since round 91 for a publish: index.html)
set -e
[ -f work/art91/index.html ] || ./build91.sh > /dev/null
rm -rf work/art92; mkdir -p work/art92
cp -al work/art91/. work/art92/; rm work/art92/index.html; cp work/art91/index.html work/art92/index.html
python3 tools/inline_comment_check.py patches/e92*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r92.py work/art92/index.html art D91A D92A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art92/index.html
if [ "$1" = "site" ]; then ./site92.sh; fi
echo "art92 index $(wc -c < work/art92/index.html) bytes"
