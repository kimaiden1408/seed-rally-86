#!/bin/sh
# rebuild the round 76 test copies (work/t76) from round 75's builds and the patch
set -e
cp work/art75/index.html work/t76/art.html; cp work/site75/index.html work/t76/site.html
python3 patches/r76.py work/t76/art.html art 2A7D TEST >/dev/null; python3 patches/r76.py work/t76/site.html site 843D TEST >/dev/null
cp work/t76/art.html work/t76/index.html
