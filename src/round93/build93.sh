#!/bin/sh
# Round 93: the artifact's files in work/art93 - round 92's build (./build92.sh: work/art92, run if it isn't there) with
# its page patched by patches/r93.py (stamp D92A -> D93A: the Earth's faults round 92 left). Then every script is
# parsed. The website's page too: ./build93.sh site (site93.sh: work/site93).
# usage: ./build93.sh [site]   (the files changed since round 92 for a publish: index.html)
set -e
[ -f work/art92/index.html ] || ./build92.sh > /dev/null
rm -rf work/art93; mkdir -p work/art93
cp -al work/art92/. work/art93/; rm work/art93/index.html; cp work/art92/index.html work/art93/index.html
python3 tools/inline_comment_check.py patches/e93*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r93.py work/art93/index.html art D92A D93A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art93/index.html
if [ "$1" = "site" ]; then ./site93.sh; fi
echo "art93 index $(wc -c < work/art93/index.html) bytes"
