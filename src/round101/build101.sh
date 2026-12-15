#!/bin/sh
# Round 101: the artifact's files in work/art101 - round 100's build (./build100.sh: work/art100, run if it isn't there) with
# its page patched by patches/r101.py (stamp D100 -> D101: the ribbon on hairpins). Then every
# script is parsed. The website's page too: ./build101.sh site (site101.sh: work/site101).
# usage: ./build101.sh [site]   (the files changed since round 100 for a publish: index.html)
set -e
[ -f work/art100/index.html ] || ./build100.sh > /dev/null
rm -rf work/art101; mkdir -p work/art101
cp -al work/art100/. work/art101/; rm work/art101/index.html; cp work/art100/index.html work/art101/index.html
python3 tools/inline_comment_check.py patches/e101*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r101.py work/art101/index.html art D100 D101 | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art101/index.html
if [ "$1" = "site" ]; then ./site101.sh; fi
echo "art101 index $(wc -c < work/art101/index.html) bytes"
