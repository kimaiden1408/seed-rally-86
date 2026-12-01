#!/bin/sh
# Round 63's checks on the builds, in two lanes run side by side.
# Lane A: the game's own stages and drives untouched (stagehash46 on both builds), two pages racing a real course (mp46),
# the artifact offline (art52t), the pit lane (pitdrive58), every other car's crew as on round 61's build (fm62crew reg),
# every other body's builds and codes as on round 62's build (fm63check others on both).
# Lane B: round 62's own checks of the car as first built (fm62check, fm62crew, fm62phys, fm62drive) on this build; the
# classes and free builds (fm63check, both builds); each class on a level plane (fm63phys); classes played in the game
# (fm63game).
cd /home/claude/sr86
T=work/r63/tests; R=work/r63/results; P=work/r63/pics
laneA() {
  node harness/stagehash46.js work/site63/index.html > $T/hash63.txt 2>&1
  node harness/stagehash46.js work/art63/index.html > $T/hash63_art.txt 2>&1
  node harness/mp46.js work/site63 work/site63/server.js work/r50/packs/hangye.json inje $T/mp46_63.json > $T/mp46_63.log 2>&1
  PAGE=work/art63/index.html node harness/art52t.js $T/art63 > $T/art63.log 2>&1
  PAGE=work/site63/index.html node harness/pitdrive58.js nordschleife gp > $T/pitdrive63.txt 2>&1
  node harness/fm62crew.js work/site63/index.html $R/crew63_reg.json reg > $R/crew63_reg.log 2>&1
  node harness/fm63check.js work/site62/index.html $R/others62.json others > $R/others62.log 2>&1
  node harness/fm63check.js work/site63/index.html $R/others63.json others > $R/others63.log 2>&1
  echo done > $T/A_DONE
}
laneB() {
  node harness/fm62check.js work/site63/index.html $R/check62on63.json > $R/check62on63.log 2>&1
  node harness/fm63check.js work/site63/index.html $R/check63.json > $R/check63.log 2>&1
  node harness/fm63check.js work/art63/index.html $R/check63_art.json > $R/check63_art.log 2>&1
  node harness/fm62crew.js work/site63/index.html $R/crew63.json > $R/crew63.log 2>&1
  PAGE=work/site63/index.html node harness/fm62phys.js > $R/phys62on63.txt 2>&1
  for c in gp f3000 f3 ff vee; do BUILD="{\"cls\":\"$c\"}" node harness/fm63phys.js > $R/phys63_$c.txt 2>&1; done
  BUILD='{"cls":"ff","b":{"drive":"AWD","fmFloor":"tunnel","fmRW":"gp","fmRWh":1200,"fmRWs":180,"fmWb":330,"fmRhF":120,"fmRhR":120}}' node harness/fm63phys.js > $R/phys63_free1.txt 2>&1
  BUILD='{"cls":"gp","b":{"asp":"turbo","tkind":"twin","boost":2,"cyl":6,"litres":1.5,"drive":"AWD","fmFloor":"tunnel","fmFWs":200,"fmRWs":200}}' node harness/fm63phys.js > $R/phys63_free2.txt 2>&1
  PAGE=work/site63/index.html node harness/fm62drive.js gp $R/drive62on63.json > $R/drive62on63.txt 2>&1
  node harness/fm63game.js spa $P gp,f3,ff,vee > $P/game63.log 2>&1
  echo done > $T/B_DONE
}
rm -f $T/A_DONE $T/B_DONE $T/DONE
laneA & laneB & wait
echo done > $T/DONE
