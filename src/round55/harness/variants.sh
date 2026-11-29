#!/bin/bash
# the ring's response to its own parameters, against the measured tyre (ftreal.js variants)
cd /home/claude/sr86
run() { name=$1; var=$2; VAR="$var" OUT=work/ftev/var_$name.json timeout 900 node harness/ftreal.js > work/ftev/var_$name.txt 2>&1; echo "== $name $var"; }
run base '{}'
run rows16 '{"nx":16}'
run cols8 '{"ny":8}'
run kc06 '{"kc":0.6}'
run eiy10 '{"EIy":120000}'
run eiy100 '{"EIy":1200000}'
run gj10 '{"GJ":50}'
run nc0 '{"nc":0}'
run ky05 '{"kyK":0.5}'
run hys '{"hysSplit":0.2,"tK":3}'
