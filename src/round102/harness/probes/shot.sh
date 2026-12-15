#!/bin/sh
# usage: work/r102/shot.sh PAGE LAT LON NAME OUT.jpg [probe]
P=${6:-work/r102/edgelook.js}
LAT=$2 LON=$3 NAME=$4 timeout 900 node harness/e89probe.js $1 $P > /tmp/shot_$4.txt 2>&1
python3 -c "
import re,base64,sys
s=open('/tmp/shot_$4.txt').read()
m=re.search(r'data:image/jpeg;base64,([A-Za-z0-9+/=]+)',s)
if not m: print('no image', s[-600:]); sys.exit(1)
open('$5','wb').write(base64.b64decode(m.group(1))); print('saved $5')
"
