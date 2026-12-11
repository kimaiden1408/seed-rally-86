#!/bin/sh
# Round 88: the artifact's files in work/art88 - round 85's build (work/art85) with its page patched (patches/r86.py with
# round 87's and round 88's changes, stamp D85A -> D88A), its course packs as they were, the Shuto network as round 87 resolved it
# (work/r87/world/shuto_net.json, its heights mended by tools/grade88.py: work/r88/world/shuto_net.json) and the land along it (round 86's, work/r86/world/w86/*.json, with each building's roof colour from the aerial photographs by tools/roof88.py: work/r88/w86rc/*.json), each gzipped as the page
# reads them (rwGunzip); and the land's aerial photographs (GSI's seamless orthophotos, one 512 px JPEG to a square of
# 800 m: work/r88/photo/sq, tools/photo88.py) put together a picture to a bundle of three by three squares (tools/pack88.py:
# work/r88/photo/pack) as real/w88/b_A_B.jpg - an artifact holds at most 512 files. Then every script is parsed.
# usage: ./build88.sh   (the files changed since round 87 for a publish: index.html, real/shuto_net.json, real/w86/*.json, real/w88/*.jpg)
set -e
rm -rf work/art88; mkdir -p work/art88/real/w86 work/art88/real/w88
cp work/art85/*.js work/art85/index.html work/art88/
python3 tools/linecomment_check.py patches/r86.py work/art85/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r86.py swallows code"; exit 1; }
python3 patches/r86.py work/art88/index.html art D85A D88A | tail -1
cp work/art85/real/*.json work/art88/real/
gzip -9 -n -c work/r88/world/shuto_net.json > work/art88/real/shuto_net.json
for f in work/r88/w86rc/*.json; do gzip -9 -n -c "$f" > "work/art88/real/w86/$(basename "$f")"; done
cp work/r88/photo/pack/b_*.jpg work/art88/real/w88/
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art88/index.html
echo "index $(wc -c < work/art88/index.html) bytes, network $(du -h work/art88/real/shuto_net.json | cut -f1), land squares $(ls work/art88/real/w86 | wc -l), bundle photographs $(ls work/art88/real/w88 | wc -l) ($(du -sh work/art88/real/w88 | cut -f1))"
