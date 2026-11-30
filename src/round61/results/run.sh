#!/bin/sh
# Round 61's checks on the final builds (website 2289, artifact 0FE1), in two lanes run side by side.
# Lane A: the game's own stages and drives untouched (stagehash46 on both builds: a car on the rally sets runs as it
# did), two pages racing a real course (mp46), the artifact offline (art52t), the pit lane (pitdrive58); then the
# Workshop's Tyres tab in each language (ws61) and the designs on a stage (pics61).
# Lane B: the designs' data sheets against published figures (ty61sheet), the car's height on them (ty61ride), each
# axle rolling at the road's speed (ty61roll), designs at the ends of the range (ty61edge), two laps of Inje by the
# crew driver on each design (ty61drive, the brush model; then three on the flexible ring, FT=1).
cd /home/claude/sr86
T=work/r61/tests; R=work/r61/results; P=work/r61/pics
laneA() {
  node harness/stagehash46.js work/site61/index.html > $T/hash61.txt 2>&1
  node harness/stagehash46.js work/art61/index.html > $T/hash61_art.txt 2>&1
  node harness/mp46.js work/site61 work/site61/server.js work/r50/packs/hangye.json inje $T/mp46_61.json > $T/mp46_61.log 2>&1
  PAGE=work/art61/index.html node harness/art52t.js $T/art61 > $T/art61.log 2>&1
  PAGE=work/site61/index.html node harness/pitdrive58.js nordschleife gp > $T/pitdrive61.txt 2>&1
  echo done > $T/A_DONE
}
laneB() {
  node harness/ty61sheet.js work/site61/index.html $R/sheet61.json > $R/sheet61.log 2>&1
  node harness/ty61ride.js work/site61/index.html > $R/ride61.txt 2>&1
  PAGE=work/site61/index.html node harness/ty61roll.js inje $R/roll61.json > $R/roll61.txt 2>&1
  PAGE=work/site61/index.html node harness/ty61edge.js inje $R/edge61.json > $R/edge61.txt 2>&1
  PAGE=work/site61/index.html node harness/ty61drive.js inje $R/drive61.json > $R/drive61.txt 2>&1
  PAGE=work/site61/index.html FT=1 ONLY="rally sets (the|GT3 slicks 30|1950s" node harness/ty61drive.js inje $R/drive61_ring.json > $R/drive61_ring.txt 2>&1
  echo done > $T/B_DONE
}
rm -f $T/A_DONE $T/B_DONE $T/DONE
laneA & laneB & wait
node harness/ws61.js work/site61/index.html carrack_24 $P > $P/ws61.log 2>&1
PAGE=work/site61/index.html node harness/pics61.js inje $P > $P/pics61.log 2>&1
echo done > $T/DONE
