#!/bin/sh
# Round 65's checks on the builds, in three lanes run side by side.
# Lane A: the game's own stages and drives untouched (stagehash46 on both builds, against round 64's), the artifact offline
# (art52t), the pit lane (pitdrive58), every other car's crew (fm62crew reg), every other body's builds and codes
# (fm63check others).
# Lane B: rounds 62's and 63's own checks of the single-seater on this build; the tyre catalogue's sheet on both builds
# (ty64sheet); the crew; a single-seater's laps of the GP circuit on both rounds' builds (fm62drive).
# Lane C: this round's own: how hot each air-cooled engine runs (cool65: held at speeds on a level plane at 25 and 35 °C,
# held flat out at 150 km/h, and the GP circuit driven by the game's own driver), on round 64's build and this one; the
# ground under every real bridge (deck65); what stands in the tunnels (tunobj65) and pictures along Monaco's (tun65); the
# fumes (fume65); pictures at the bridges (bridge65).
# Then, alone: two pages racing a real course (mp46).
cd /home/claude/sr86
T=work/r65/tests; R=work/r65/results; P=work/r65/pics
CARS3='[{"id":"ketch_30"},{"id":"tasman_6r"},{"id":"ballista_v10","cls":"vee","tag":"vee"}]'
CARS6='[{"id":"ketch_30"},{"id":"tasman_6r"},{"id":"ballista_v10","cls":"vee","tag":"vee"},{"id":"ballista_v10"},{"id":"halberd_x4"},{"id":"katana_evo"}]'
PLAN='[[60,180,0],[110,180,0],[150,180,0],["max",240,0]]'
laneA() {
  node harness/stagehash46.js work/site65/index.html > $T/hash65.txt 2>&1
  node harness/stagehash46.js work/art65/index.html > $T/hash65_art.txt 2>&1
  PAGE=work/art65/index.html node harness/art52t.js $T/art65 > $T/art65.log 2>&1
  PAGE=work/site65/index.html node harness/pitdrive58.js nordschleife gp > $T/pitdrive65.txt 2>&1
  node harness/fm62crew.js work/site65/index.html $R/crew65_reg.json reg > $R/crew65_reg.log 2>&1
  node harness/fm63check.js work/site65/index.html $R/others65.json others > $R/others65.log 2>&1
  echo done > $T/A_DONE
}
laneB() {
  node harness/ty64sheet.js work/site65/index.html $R/sheet65.json > $R/sheet65.log 2>&1
  node harness/ty64sheet.js work/art65/index.html $R/sheet65_art.json > $R/sheet65_art.log 2>&1
  node harness/fm62check.js work/site65/index.html $R/check62on65.json > $R/check62on65.log 2>&1
  node harness/fm63check.js work/site65/index.html $R/check63on65.json > $R/check63on65.log 2>&1
  node harness/fm63check.js work/art65/index.html $R/check63on65_art.json > $R/check63on65_art.log 2>&1
  node harness/fm62crew.js work/site65/index.html $R/crew65.json > $R/crew65.log 2>&1
  PAGE=work/site64/index.html node harness/fm62drive.js gp $R/drive64.json > $R/drive64.txt 2>&1
  PAGE=work/site65/index.html node harness/fm62drive.js gp $R/drive65.json > $R/drive65.txt 2>&1
  echo done > $T/B_DONE
}
laneC() {
  for V in 64 65; do
    PAGE=work/site$V/index.html AIR=25 PLAN="$PLAN" CARS="$CARS3" node harness/cool65.js plane $R/cool_plane${V}_25.json > $R/cool_plane${V}_25.log 2>&1
    PAGE=work/site$V/index.html AIR=35 PLAN="$PLAN" CARS="$CARS3" node harness/cool65.js plane $R/cool_plane${V}_35.json > $R/cool_plane${V}_35.log 2>&1
    PAGE=work/site$V/index.html AIR=25 PLAN='[[150,90,0],[150,420,0,1]]' CARS="$CARS3" node harness/cool65.js plane $R/cool_hold${V}_25.json > $R/cool_hold${V}_25.log 2>&1
    PAGE=work/site$V/index.html PACK=gp SECS=520 CARS="$CARS6" node harness/cool65.js course $R/cool_course${V}_gp.json > $R/cool_course${V}_gp.log 2>&1
    PAGE=work/site$V/index.html node harness/deck65.js $R/deck$V.json > $R/deck$V.log 2>&1
    PAGE=work/site$V/index.html node harness/tunobj65.js $R/tunobj$V.json monaco turini bollene_rt > $R/tunobj$V.log 2>&1
  done
  PAGE=work/site65/index.html node harness/tun65.js monaco $P/tun65 > $P/tun65.log 2>&1
  PAGE=work/site64/index.html node harness/fume65.js $P/fume64 ketch > $P/fume64.log 2>&1
  PAGE=work/site65/index.html node harness/fume65.js $P/fume65 > $P/fume65.log 2>&1
  for b in "nordschleife 3741" "n24h 6227" "turini 2649"; do set -- $b
    PAGE=work/site64/index.html node harness/bridge65.js $1 $P/bridge $2 > $P/bridge64_$1.log 2>&1
    PAGE=work/site65/index.html node harness/bridge65.js $1 $P/bridge65 $2 > $P/bridge65_$1.log 2>&1; done
  echo done > $T/C_DONE
}
rm -f $T/A_DONE $T/B_DONE $T/C_DONE $T/DONE
laneA & laneB & laneC & wait
# (two pages racing a real course over the race server, on their own: it times out when the machine is shared)
node harness/mp46.js work/site65 work/site65/server.js work/r50/packs/hangye.json inje $T/mp46_65.json > $T/mp46_65.log 2>&1
echo done > $T/DONE
# (then, on their own: a blow where each car's cooling sits; water-cooled cars on a level plane on both builds, every
# sample compared; two Workshop builds made air-cooled, on the generic fan)
node harness/nose65.js work/site65/index.html $R/nose65.json
for V in 64 65; do PAGE=work/site$V/index.html AIR=25 PLAN='[[60,120,0],[110,120,0],[150,120,0],["max",150,0]]' CARS='[{"id":"halberd_x4"},{"id":"katana_evo"},{"id":"ballista_v10"}]' node harness/cool65.js plane $R/cool_water$V.json > $R/cool_water$V.log 2>&1; done
PAGE=work/site65/index.html AIR=25 PLAN='[[110,150,0],["max",200,0],[150,240,0,1]]' CARS='[{"id":"katana_evo","b":{"cool":"air"},"tag":"katana_air"},{"id":"halberd_x4","b":{"cool":"air"},"tag":"halberd_air"}]' node harness/cool65.js plane $R/cool_wsair65.json > $R/cool_wsair65.log 2>&1
python3 notes/cmp65.py; python3 notes/sum65.py; python3 notes/sheets65.py
