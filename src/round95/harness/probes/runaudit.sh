#!/bin/bash
# usage: runaudit.sh PAGE OUTDIR [places file]  - round 95: the audit (work/r95/audit.js) at each place with every fault dumped
PAGE=$1; OUT=$2; PL=${3:-work/r91/places.txt}; mkdir -p $OUT
while read id lat lon; do [ -z "$id" ] && continue
  PRE=work/r92/dump.js LAT=$lat LON=$lon NAME=$id timeout 600 node harness/e89probe.js $PAGE work/r95/audit.js > $OUT/$id.txt 2>&1
  echo "$id $(date -u +%H:%M:%S) $(grep -c '"roads"' $OUT/$id.txt)"; done < $PL
