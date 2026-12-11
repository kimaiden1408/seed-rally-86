#!/bin/sh
# Round 90: the artifact's files in work/art90 - round 89's build (./build89.sh: work/art89, with the Earth's modules as
# they now are) with its page patched by patches/r90.py (stamp D89A -> D90A: the Earth's course, Race Friends on the
# Earth). Then every script is parsed. The website's page too: ./build90.sh site (site90.sh: work/site90, the website's
# round 85 page, work/site85, patched by r86.py, r89.py and r90.py and stamped from what goes into it; its courses as the
# website keeps them; its compressed copies).
# usage: ./build90.sh [site]   (the files changed since round 85 for a publish: index.html, real/shuto_net.json,
# real/w86/*.json, real/w88/*.jpg, real/e89/*.json)
set -e
./build89.sh > /dev/null
rm -rf work/art90; mkdir -p work/art90
cp -al work/art89/. work/art90/; rm work/art90/index.html; cp work/art89/index.html work/art90/index.html
python3 tools/inline_comment_check.py patches/e89earth.js patches/e89w.js patches/e90course.js patches/e90mp.js patches/e90w.js patches/e90parts.js > /dev/null || { echo "a // comment swallows code in a module"; exit 1; }
python3 tools/linecomment_check.py patches/r90.py work/art89/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r90.py swallows code"; exit 1; }
python3 patches/r90.py work/art90/index.html art D89A D90A | tail -1
# (the artifact's 256 MiB: the Earth's packs gzipped - the page reads either - and the Shuto photographs at 1280 px)
for f in work/art90/real/e89/*.json; do gzip -9 -n -c "$f" > "$f.tmp" && mv "$f.tmp" "$f"; done
python3 tools/w88small90.py work/art88/real/w88 work/r90/w88 | tail -1; for f in work/r90/w88/*.jpg; do rm -f "work/art90/real/w88/$(basename "$f")"; cp "$f" work/art90/real/w88/; done
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art90/index.html
if [ "$1" = "site" ]; then ./site90.sh; fi
echo "art90 index $(wc -c < work/art90/index.html) bytes"
