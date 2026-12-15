#!/bin/sh
# Round 104: the artifact's files in work/art104 - round 103's build (./build103.sh: work/art103, run if it isn't there) with
# its page patched by patches/r104.py (stamp D103 -> D104: the performance analyser) and the analyser's words added to
# i18n-more.js. Then every script is parsed. The website's page too: ./build104.sh site (site104.sh: work/site104).
# usage: ./build104.sh [site]   (the files changed since round 103 for a publish: index.html, i18n-more.js)
set -e
[ -f work/art103/index.html ] || ./build103.sh > /dev/null
rm -rf work/art104; mkdir -p work/art104
cp -al work/art103/. work/art104/
rm work/art104/index.html; cp work/art103/index.html work/art104/index.html
rm work/art104/i18n-more.js; cp work/art103/i18n-more.js work/art104/i18n-more.js
python3 tools/inline_comment_check.py patches/e104*.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 patches/r104.py work/art104/index.html art D103 D104 | tail -1
python3 patches/r104.py work/art104/i18n-more.js words - - | tail -1
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art104/index.html
node -e "new Function(require('fs').readFileSync(process.argv[1],'utf8'));console.log('i18n-more parses')" work/art104/i18n-more.js
if [ "$1" = "site" ]; then ./site104.sh; fi
echo "art104 index $(wc -c < work/art104/index.html) bytes"
