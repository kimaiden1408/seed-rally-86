#!/bin/bash
# Round 76 (second pass): fetch an Odysee video through its API (yt-dlp's extractor no longer finds formats)
# usage: odget76.sh <tag> <https://odysee.com/name:claimid>
set -u
tag=$1; url=$2
nc=${url#https://odysee.com/}; name=${nc%%:*}; cid=${nc##*:}
d=/home/claude/vid76/dl/$tag; mkdir -p "$d"; cd "$d" || exit 1
if [ ! -s a.wav ]; then
  su=$(curl -s -m 40 -X POST "https://api.na-backend.odysee.com/api/v1/proxy?m=get" -H "Content-Type: application/json" \
     --data-binary "$(python3 -c "import json,sys;print(json.dumps({'jsonrpc':'2.0','method':'get','params':{'uri':'lbry://%s#%s'%(sys.argv[1],sys.argv[2]),'save_file':False},'id':1}))" "$name" "$cid")" \
     | python3 -c "import sys,json;print(json.load(sys.stdin)['result']['streaming_url'])" 2>/dev/null)
  [ -z "$su" ] && { echo "$tag: no stream"; exit 1; }
  curl -s -m 1200 -L -o v_full.mp4 "$su" || { echo "$tag: download failed"; exit 1; }
  ffmpeg -nostdin -loglevel error -y -i v_full.mp4 -vn -ar 48000 -c:a pcm_s16le a.wav
  ffmpeg -nostdin -loglevel error -y -i v_full.mp4 -vf "scale=-2:480" -c:v libx264 -preset veryfast -crf 30 -an v.mp4 && rm -f v_full.mp4
  echo "$name" > title.txt
fi
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 a.wav)
echo "$tag: ${dur}s | $(cat title.txt)"
