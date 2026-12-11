#!/bin/sh
# Round 89: the artifact's files in work/art89 - round 88's build (work/art88: its page, course packs, the Shuto network
# and its land and photographs, linked, not copied) with its page patched for the Earth (patches/r89.py: stamp D88A ->
# D89A; the Earth's worker e89w.js and its page module e89earth.js put in) and the Earth's places packed for the artifact,
# which cannot reach the map's servers (tools/e89pack.py from harness/e89pack.js's recordings: work/r89/packout ->
# real/e89/<id>.json, <id>_1.json ...). Then every script is parsed.
# usage: ./build89.sh   (the files changed since round 88 for a publish: index.html, real/e89/*.json)
set -e
rm -rf work/art89; mkdir -p work/art89
cp -al work/art88/. work/art89/; rm work/art89/index.html; cp work/art88/index.html work/art89/index.html
python3 tools/linecomment_check.py patches/r89.py work/art88/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r89.py swallows code"; exit 1; }
python3 patches/r89.py work/art89/index.html art D88A D89A | tail -1
mkdir -p work/art89/real/e89; cp work/r89/packout/*.json work/art89/real/e89/
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art89/index.html
echo "index $(wc -c < work/art89/index.html) bytes, Earth packs $(ls work/art89/real/e89 | wc -l) files ($(du -shL work/art89/real/e89 | cut -f1)), files in all $(find -L work/art89 -type f | wc -l)"
