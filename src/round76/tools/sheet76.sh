#!/bin/bash
# Round 76 (second pass): a contact sheet of a video's frames with their times: sheet76.sh <v.mp4> <start> <end> <step> <out.jpg> [cols]
v=$1; s=$2; e=$3; st=$4; out=$5; cols=${6:-5}
tmp=$(mktemp -d)
i=0
for t in $(python3 -c "import numpy as n;print(' '.join('%.2f'%x for x in n.arange($s,$e+1e-6,$st)))"); do
  i=$((i+1)); f=$(printf '%s/f%03d.jpg' $tmp $i)
  ffmpeg -nostdin -loglevel error -ss $t -i "$v" -frames:v 1 -vf "scale=384:-2,drawtext=text='$t':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.6" -y $f
done
n=$i; rows=$(( (n+cols-1)/cols ))
ffmpeg -nostdin -loglevel error -i $tmp/f%03d.jpg -vf "tile=${cols}x${rows}:padding=2" -frames:v 1 -y "$out"
rm -rf $tmp; echo "$out ($n frames)"
