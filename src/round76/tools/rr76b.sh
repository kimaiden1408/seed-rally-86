#!/bin/sh
# Round 76 second pass: render scenes with a build: rr76b.sh <build.html> <tag> scene...
F=$1; tag=$2; shift 2
for sc in "$@"; do node harness/chs76.js $F results/r76b/scenes/$sc.json results/r76b/renders/${sc}_$tag.wav > /dev/null && ffmpeg -v error -y -i results/r76b/renders/${sc}_$tag.wav -ac 1 -c:a pcm_f32le results/r76b/renders/${sc}_${tag}m.wav; done
