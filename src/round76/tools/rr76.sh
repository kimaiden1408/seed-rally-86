#!/bin/sh
# render scenes with the new model (or old with OLD=1): rr76.sh scene...
for sc in "$@"; do b=new; F=work/t76/art.html; [ -n "$OLD" ] && { b=old; F=work/art75/index.html; }
node harness/chs76.js $F results/r76/scenes/$sc.json results/r76/renders/${sc}_$b.wav > /dev/null && ffmpeg -v error -y -i results/r76/renders/${sc}_$b.wav -ac 1 -c:a pcm_f32le results/r76/renders/${sc}_${b}m.wav; done
