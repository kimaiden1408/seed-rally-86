#!/bin/bash
# Round 67: build the queued packs one after another (work/r67/queue.txt: "name kind wpfile laps"), each with the game's
# own builder (harness/pack67.js on the round 66 page), logs in work/r67/pack_<name>.log; done ones in work/r67/done.txt
cd /home/claude/sr86
Q=work/r67/queue.txt; D=work/r67/done.txt; touch $Q $D
while true; do
  line=$(grep -v -x -F -f $D $Q | grep -v '^#' | head -1)
  if [ -z "$line" ]; then [ -f work/r67/queue.stop ] && break; sleep 15; continue; fi
  set -- $line
  echo "$(date -u +%H:%M:%S) start $1" >> work/r67/queue.log
  PAGE=work/site66/index.html PACKOUT=../work/r67/packs timeout 2700 node harness/pack67.js $1 $2 "$(cat notes/r67/$3)" $4 > work/r67/pack_$1.log 2>&1
  echo "$(date -u +%H:%M:%S) end $1 rc=$?" >> work/r67/queue.log
  echo "$line" >> $D
done
