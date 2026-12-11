#!/bin/sh
# Round 87: the artifact's files in work/art87 - round 85's build (work/art85) with its page patched (patches/r86.py with
# round 87's changes, stamp D85A -> D87A), its course packs as they were, the Shuto network as round 87 resolved it
# (work/r87/world/shuto_net.json) and the land along it (round 86's, work/r86/world/w86/*.json), each gzipped as the page
# reads them (rwGunzip). Then every script is parsed.
# usage: ./build87.sh   (the files changed since round 86 for a publish: index.html, real/shuto_net.json)
set -e
rm -rf work/art87; mkdir -p work/art87/real/w86
cp work/art85/*.js work/art85/index.html work/art87/
python3 tools/linecomment_check.py patches/r86.py work/art85/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r86.py swallows code"; exit 1; }
python3 patches/r86.py work/art87/index.html art D85A D87A | tail -1
cp work/art85/real/*.json work/art87/real/
gzip -9 -n -c work/r87/world/shuto_net.json > work/art87/real/shuto_net.json
for f in work/r86/world/w86/*.json; do gzip -9 -n -c "$f" > "work/art87/real/w86/$(basename "$f")"; done
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art87/index.html
echo "index $(wc -c < work/art87/index.html) bytes, network $(du -h work/art87/real/shuto_net.json | cut -f1), land squares $(ls work/art87/real/w86 | wc -l)"
