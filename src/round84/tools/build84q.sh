#!/bin/sh
# Round 84: build the highway packs, two at a time (each worker takes the next course from the queue file).
cd /home/claude/sr86
Q=work/r84/queue.txt
worker() {
  while true; do
    L=$(flock work/r84/queue.lock sh -c 'head -1 work/r84/queue.txt; sed -i 1d work/r84/queue.txt')
    [ -z "$L" ] && break
    set -- $L; n=$1; k=$2
    t0=$(date +%s)
    PAGE=work/dev84/index.html PTO=3600000 CARGS="$CARGS" timeout 4000 node harness/pack84.js $n $k @ 1 > work/r84/built/$n.log 2>&1
    echo "$n $k $(( $(date +%s) - t0 ))s $(grep -c '^kept' work/r84/built/$n.log)" >> work/r84/build.log
  done
}
worker & worker & wait
echo ALL DONE >> work/r84/build.log
