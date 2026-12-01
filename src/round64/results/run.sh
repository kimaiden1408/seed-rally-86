#!/bin/sh
# Round 64's checks on the builds, in three lanes run side by side.
# Lane A: the game's own stages and drives untouched (stagehash46 on both builds, against round 63's), the artifact offline (art52t), the pit lane (pitdrive58), every other car's crew (fm62crew reg),
# every other body's builds and codes as on round 63's build (fm63check others).
# Lane B: round 62's and 63's own checks of the single-seater on this build; the catalogue's sheet on both builds
# (ty64sheet); the Workshop's picker in every language (ws64); the wall (fm64wall).
# Lane C: where the tyres settle (ty64heat), brush model and ring; a class on a level plane (fm63phys); laps (fm62drive).
# Then, alone: two pages racing a real course (mp46).
cd /home/claude/sr86
T=work/r64/tests; R=work/r64/results; P=work/r64/pics
heat() { tag=$1; shift; b=$1; shift; env BUILD="$b" "$@" node harness/ty64heat.js > $R/heat_$tag.txt 2>&1; }
laneA() {
  node harness/stagehash46.js work/site64/index.html > $T/hash64.txt 2>&1
  node harness/stagehash46.js work/art64/index.html > $T/hash64_art.txt 2>&1
  PAGE=work/art64/index.html node harness/art52t.js $T/art64 > $T/art64.log 2>&1
  PAGE=work/site64/index.html node harness/pitdrive58.js nordschleife gp > $T/pitdrive64.txt 2>&1
  node harness/fm62crew.js work/site64/index.html $R/crew64_reg.json reg > $R/crew64_reg.log 2>&1
  node harness/fm63check.js work/site64/index.html $R/others64.json others > $R/others64.log 2>&1
  echo done > $T/A_DONE
}
laneB() {
  node harness/ty64sheet.js work/site64/index.html $R/sheet64.json > $R/sheet64.log 2>&1
  node harness/ty64sheet.js work/art64/index.html $R/sheet64_art.json > $R/sheet64_art.log 2>&1
  node harness/fm64wall.js work/site63/index.html > $R/wall63.txt 2>&1
  node harness/fm64wall.js work/site64/index.html > $R/wall64.txt 2>&1
  node harness/ws64.js work/site64/index.html $P ko,ja,zh,es,fr,de > $P/ws64.log 2>&1
  node harness/fm62check.js work/site64/index.html $R/check62on64.json > $R/check62on64.log 2>&1
  node harness/fm63check.js work/site64/index.html $R/check63on64.json > $R/check63on64.log 2>&1
  node harness/fm63check.js work/art64/index.html $R/check63on64_art.json > $R/check63on64_art.log 2>&1
  node harness/fm62crew.js work/site64/index.html $R/crew64.json > $R/crew64.log 2>&1
  echo done > $T/B_DONE
}
laneC() {
  heat a '{}'
  heat b '{"tyd":["Formula One, 2017-21","C3"]}'
  heat c '{"tyd":["Formula One, 2017-21","C5"]}'
  heat d '{"tyd":["Formula One, 2017-21","C1"]}'
  heat e '{"cls":"f3000","tyd":["Formula 2","Medium"]}'
  heat f '{"body":"halberd_x4","tyd":["GT3","Slick"]}'
  heat g '{"body":"halberd_x4","tyd":["Stock car, Cup","Intermediate oval"]}'
  heat h '{"cls":"ff","tyd":["Formula Ford 1600","Control tyre"]}'
  heat i '{"body":"halberd_x4","tyd":["Le Mans Hypercar ·","Medium"]}'
  heat b_ring '{"tyd":["Formula One, 2017-21","C3"]}' MODEL=ring
  heat f_ring '{"body":"halberd_x4","tyd":["GT3","Slick"]}' MODEL=ring
  heat b_cold '{"tyd":["Formula One, 2017-21","C3"]}' AIR=8 SHARE=0.6
  heat c_hard '{"tyd":["Formula One, 2017-21","C5"]}' SHARE=1 AIR=38 N=24
  PAGE=work/site64/index.html node harness/fm62phys.js > $R/phys62on64.txt 2>&1
  PAGE=work/site64/index.html BUILD='{"cls":"gp"}' node harness/fm63phys.js > $R/phys63on64_gp.txt 2>&1
  PAGE=work/site63/index.html node harness/fm62drive.js gp $R/drive63.json > $R/drive63.txt 2>&1
  PAGE=work/site64/index.html node harness/fm62drive.js gp $R/drive64.json > $R/drive64.txt 2>&1
  PAGE=work/site64/index.html TYD='["Formula One, 2022-25","C3"]' node harness/fm62drive.js gp $R/drive64_c3.json > $R/drive64_c3.txt 2>&1
  PAGE=work/site64/index.html CAR=halberd_x4 TYD='["GT3","Slick"]' node harness/fm62drive.js gp $R/drive64_gt3.json > $R/drive64_gt3.txt 2>&1
  echo done > $T/C_DONE
}
rm -f $T/A_DONE $T/B_DONE $T/C_DONE $T/DONE
laneA & laneB & laneC & wait
# (two pages racing a real course over the race server, on their own: it times out when the machine is shared)
node harness/mp46.js work/site64 work/site64/server.js work/r50/packs/hangye.json inje $T/mp46_64.json > $T/mp46_64.log 2>&1
echo done > $T/DONE
