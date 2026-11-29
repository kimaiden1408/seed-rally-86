#!/bin/bash
cd /home/claude/sr86
run() { name=$1; var=$2; VAR="$var" OUT=work/ftev/var_$name.json timeout 900 node harness/ftreal.js > work/ftev/var_$name.txt 2>&1; echo "== $name $var"; }
run p_ei10 '{"EI":30}'
run p_ei30 '{"EI":90}'
run p_nc001 '{"nc":0.01}'
run p_kc15 '{"kc":1.5}'
run p_gj100 '{"GJ":500}'
run p_combo '{"nc":0.01,"GJ":500,"EI":30}'
