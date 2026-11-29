#!/bin/bash
cd /home/claude/sr86
run() { name=$1; var=$2; VAR="$var" OUT=work/ftev/var_$name.json timeout 900 node harness/ftreal.js > work/ftev/var_$name.txt 2>&1; echo "== $name $var"; }
run hk1 '{"hk":1,"gsK":0.2,"gtK":3}'
run hk08 '{"hk":0.8,"gsK":0.2,"gtK":3}'
run hk12 '{"hk":1.2,"gsK":0.2,"gtK":3}'
