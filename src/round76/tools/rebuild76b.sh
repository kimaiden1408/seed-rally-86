#!/bin/sh
# rebuild the round 76 second-pass test copies (work/t76b) from round 75's builds and the patch
set -e
cp work/art75/index.html work/t76b/art.html; cp work/site75/index.html work/t76b/site.html
python3 patches/r76.py work/t76b/art.html art 2A7D TEST >/dev/null; python3 patches/r76.py work/t76b/site.html site 843D TEST >/dev/null
cp work/t76b/art.html work/t76b/index.html
for f in work/t76b/art.html work/t76b/site.html; do node -e "const s=require('fs').readFileSync(process.argv[1],'utf8'),re=/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(s)))new Function(m[1]);" $f; done
echo rebuilt
