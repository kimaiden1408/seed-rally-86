#!/bin/bash
# round 77 final checks on the final builds; two lanes, then the step cost alone
cd /home/claude/sr86
R=results/r77/final; rm -rf $R; mkdir -p $R
laneA() {
  for b in art77 site77; do for m in "" off; do echo "$b $m: $(node harness/stagehash75.js work/$b/index.html $m 2>&1 | grep -m1 '^all ')" >> $R/stagehash.txt; done; done
  for b in art76b art77; do echo "$b $(node harness/hash43.js work/$b/index.html 2>&1 | grep -m1 '^all ')" >> $R/hash43.txt; done
  node harness/wheel77c.js work/art77/index.html 60 cedar,mountain,fast,hedges,coast,redearth 1 > $R/fuzz_s1_77.txt 2>&1
  node harness/wheel77c.js work/art77/index.html 60 cedar,mountain,alpine,coast,sweep,fast,twisty,forest,hedges,redearth,savanna,arctic 2 > $R/fuzz_s2_77.txt 2>&1
  node harness/out77.js work/art77/index.html 80 mountain,forest,cedar,alpine,twisty 1 > $R/out77.txt 2>&1
  node harness/air77.js work/art77/index.html 80 mountain,forest,cedar,alpine,twisty 1 > $R/air77.txt 2>&1
  node harness/air77.js work/art76b/index.html 80 mountain,forest,cedar,alpine,twisty 1 > $R/air76b.txt 2>&1
  echo laneA done >> $R/lanes.txt
}
laneB() {
  for b in art76b art77; do node /tmp/spin77.js work/$b/index.html > $R/spin_$b.txt 2>&1; done
  for b in art76b art77; do for lag in 0 6 24; do node harness/mp77.js work/$b/index.html ballista_v10 $lag > $R/mp77_${b}_lag$lag.txt 2>&1; done; done
  node harness/vis77.js work/art77/index.html $R/vis art77 > $R/vis_art77.txt 2>&1
  node harness/vis77.js work/site77/index.html $R/vis site77 > $R/vis_site77.txt 2>&1
  node harness/live76.js work/art77/index.html > $R/live_art77.txt 2>&1
  node harness/live76.js work/site77/index.html > $R/live_site77.txt 2>&1
  PAGE=work/art77/index.html node harness/art52t.js $R/art52 > $R/art52t.txt 2>&1 || { sleep 5; PAGE=work/art77/index.html node harness/art52t.js $R/art52 > $R/art52t_retry.txt 2>&1; }
  for st in 11:forest 13:fast 16:twisty 18:cedar 20:redearth; do echo "$st $(node harness/div77.js work/art76b/index.html work/art77/index.html $st 2>&1 | grep -m1 'first different' | cut -c1-200)" >> $R/div77_classic.txt; done
  for st in 11:forest 13:fast; do echo "$st ft $(node harness/div77.js work/art76b/index.html work/art77/index.html $st ft 2>&1 | grep -m1 'first different' | cut -c1-200)" >> $R/div77_ft.txt; done
  echo laneB done >> $R/lanes.txt
}
laneA & laneB & wait
for b in art76b art77; do PAGE=work/$b/index.html node harness/bench66.js > $R/bench_$b.txt 2>&1; done
pkill -f "chrome-linux64/chrome" 2>/dev/null
echo all done >> $R/lanes.txt
