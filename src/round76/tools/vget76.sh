#!/bin/bash
# Round 76 (second pass): fetch one video's sound (and optionally a small copy of the picture) into its own folder.
# usage: vget76.sh <tag> <url> [video]
# writes dl/<tag>/a.wav (48 kHz, stereo as published) and, with "video", dl/<tag>/v.mp4 (at most 480 lines)
set -u
tag=$1; url=$2; want=${3:-}
d=/home/claude/vid76/dl/$tag
mkdir -p "$d"
cd "$d" || exit 1
if [ ! -s a.wav ]; then
  timeout 900 yt-dlp -q --no-warnings --no-playlist -f 'bestaudio/best' -o 'src.%(ext)s' --write-info-json "$url" >/dev/null 2>err.txt
  s=$(ls src.* 2>/dev/null | grep -v info.json | head -1)
  if [ -z "$s" ]; then echo "$tag: no download ($(tail -1 err.txt))"; exit 1; fi
  ffmpeg -nostdin -loglevel error -y -i "$s" -vn -ar 48000 -c:a pcm_s16le a.wav && rm -f "$s"
fi
if [ "$want" = video ] && [ ! -s v.mp4 ]; then
  timeout 900 yt-dlp -q --no-warnings --no-playlist -f 'bv*[height<=480]+ba/b[height<=480]/b' --merge-output-format mp4 -o 'v.%(ext)s' "$url" >/dev/null 2>>err.txt
fi
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 a.wav)
ch=$(ffprobe -v error -show_entries stream=channels -of csv=p=0 a.wav)
title=$(python3 -I -c "import json,sys;d=json.load(open('src.info.json'));print(d.get('title','')[:80])" 2>/dev/null)
echo "$tag: ${dur}s ch=$ch | $title $( [ -s v.mp4 ] && echo '[video]')"
