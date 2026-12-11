#!/bin/sh
# Round 86: the artifact's files in work/art86 - round 85's build (work/art85) with its page patched (patches/r86.py,
# stamp D85A -> D86A), its course packs as they were, the Shuto network (work/r86/world/shuto_net.json) and the land
# along it (work/r86/world/w86/*.json), each gzipped as the page reads them (rwGunzip). Then every script is parsed.
# usage: ./build86.sh   (the new files for a publish: index.html, real/shuto_net.json, real/w86/*.json)
set -e
rm -rf work/art86; mkdir -p work/art86/real/w86
cp work/art85/*.js work/art85/index.html work/art86/
python3 tools/linecomment_check.py patches/r86.py work/art85/index.html | tail -1 | grep -q "^0 " || { echo "a comment in r86.py swallows code"; exit 1; }
python3 patches/r86.py work/art86/index.html art D85A D86A | tail -1
cp work/art85/real/*.json work/art86/real/
gzip -9 -n -c work/r86/world/shuto_net.json > work/art86/real/shuto_net.json
for f in work/r86/world/w86/*.json; do gzip -9 -n -c "$f" > "work/art86/real/w86/$(basename "$f")"; done
node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m,n=0;while((m=re.exec(s))){new Function(m[1]);n++;}console.log('scripts parse',n)" work/art86/index.html
echo "land squares $(ls work/art86/real/w86 | wc -l), network $(du -h work/art86/real/shuto_net.json | cut -f1), land $(du -sh work/art86/real/w86 | cut -f1)"
