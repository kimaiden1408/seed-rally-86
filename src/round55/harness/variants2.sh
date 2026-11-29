#!/bin/bash
cd /home/claude/sr86
run() { name=$1; var=$2; VAR="$var" OUT=work/ftev/var_$name.json timeout 900 node harness/ftreal.js > work/ftev/var_$name.txt 2>&1; echo "== $name $var"; }
run nc001 '{"nc":0.01}'
run nc1 '{"nc":1}'
run nc10 '{"nc":10}'
run kc15 '{"kc":1.5}'
run kc1 '{"kc":1.0}'
run gj100 '{"GJ":500}'
run kbK5 '{"kbK":2.5}'
