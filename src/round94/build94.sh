#!/bin/sh
# Round 94: the artifact's files in work/art94 - round 93's build (./build93.sh: work/art93, run if it isn't there) with
# its page patched by patches/r94.py (stamp D93A -> D94A: the Earth's faults round 93 left). Then every script is
# parsed. The website's page too: ./build94.sh site (site94.sh: work/site94).
# usage: ./build94.sh [site]   (the files changed since round 93 for a publish: index.html)
set -e
[ -f work/art93/index.html ] || ./build93.sh > /dev/null
rm -rf work/art94; mkdir -p work/art94
cp -al work/art93/. work/art94/; rm work/art94/index.html; cp work/art93/index.html work/art94/index.html
python3 tools/inline_comment_check.py patches/e94*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r94.py work/art94/index.html art D93A D94A | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art94/index.html
if [ "$1" = "site" ]; then ./site94.sh; fi
echo "art94 index $(wc -c < work/art94/index.html) bytes"
