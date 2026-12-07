#!/bin/bash
cd /home/claude/sr86
for spec in "ballista_v10 h3" "ballista_v10 h4" "tasman_6r ht1"; do set -- $spec; HIST=1 timeout 600 node harness/mp77race.js work/site77 /home/claude/seed-rally-86/server.js $1 > /tmp/mprace_z_$2.txt 2>&1; echo "$2 done" >> /tmp/mprace_z_all.txt; done
for b in site76b site77; do PAGE=work/$b/index.html timeout 900 node harness/bench66.js > results/r77/final/bench_$b.txt 2>&1; done
echo "bench done" >> /tmp/mprace_z_all.txt
