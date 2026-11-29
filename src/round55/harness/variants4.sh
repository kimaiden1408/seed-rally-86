#!/bin/bash
cd /home/claude/sr86
while pgrep -f variants3.sh > /dev/null; do sleep 5; done
run() { name=$1; var=$2; VAR="$var" OUT=work/ftev/var_$name.json timeout 900 node harness/ftreal.js > work/ftev/var_$name.txt 2>&1; echo "== $name $var"; }
run fh1 '{"fricHys":1}'
run fh_gs03 '{"fricHys":1,"gsK":0.3}'
run fh_gs01 '{"fricHys":1,"gsK":0.1,"gtK":2}'
run gs01 '{"gsK":0.1,"gtK":3}'
