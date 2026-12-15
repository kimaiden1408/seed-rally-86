#!/bin/sh
# Round 103: the artifact's files in work/art103 - round 102's build (./build102.sh: work/art102, run if it isn't there) with
# its page patched by patches/r103.py (stamp D102 -> D103: the Earth's plants from the country's kit). Then every
# script is parsed. The website's page too: ./build103.sh site (site103.sh: work/site103).
# usage: ./build103.sh [site]   (the files changed since round 102 for a publish: index.html)
set -e
[ -f work/art102/index.html ] || ./build102.sh > /dev/null
rm -rf work/art103; mkdir -p work/art103
cp -al work/art102/. work/art103/; rm work/art103/index.html; cp work/art102/index.html work/art103/index.html
python3 tools/inline_comment_check.py patches/e103*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r103.py work/art103/index.html art D102 D103 | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art103/index.html
if [ "$1" = "site" ]; then ./site103.sh; fi
echo "art103 index $(wc -c < work/art103/index.html) bytes"
