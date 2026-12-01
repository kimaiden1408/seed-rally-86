#!/bin/sh
# Round 66's checks on the builds, in three lanes run side by side.
# Lane A: the game's own stages untouched (stagehash66 on both builds with the parts' air off - the old sum - which must
# give round 65's figures bit for bit, and on, where only the two drives may change), the artifact offline (art52t), the
# pit lane (pitdrive58), every other car's crew (fm62crew reg), every other body's builds and codes (fm63check others).
# Lane B: rounds 62's and 63's own checks of the single-seater; the tyre catalogue's sheet on both builds (ty64sheet); the
# crew; a single-seater's laps of the GP circuit on both rounds' builds (fm62drive).
# Lane C: this round's own: every car's sheet (aero66 sheet, both builds), its ride heights at rest, its parts' answer to
# yaw, pitch and ride height (probe), drafting (draft), damage (dmg); flat out and coasting on a level plane, new air and
# old (dyn66 top), a crosswind (wind), two cars flat out one behind the other (tow); the cost of a step (bench66); the
# engines' temperatures on the plane on both rounds' builds (cool65 plane); seeded stages driven by the stage driver,
# still and windy (stage66).
# Then, alone: a rallycross race against the game's drivers (rx66), and two pages racing a real course (mp46).
cd /home/claude/sr86
T=work/r66/tests; R=work/r66/results
ALL='["ardent_5t","vespera_sc","petrel_m4","halberd_x4","mamba_tc","tasman_6r","bantam_6x","corbeau_maxi","veloce_hr","sentai_gt4","acrobat_2t","katana_evo","bastion_rs","kaiser_3r","ronin_tx","hiryu_18t","esker_kr","corvid_f2","quintel_20","pavane_2s","vireo_4t","katana_4t","halvik_4t","avocet_16t","dunlin_16t","xebec_24v","lugger_18","tartane_16v","ketch_30","galliot_v8","polacca_v4","caisson_6x6","limber_4x4","palanquin_25d","ballista_v10","vee","f3","f3000"]'
laneA() {
  node harness/stagehash66.js work/site66/index.html off > $T/hash66_off.txt 2>&1
  node harness/stagehash66.js work/site66/index.html > $T/hash66.txt 2>&1
  node harness/stagehash66.js work/art66/index.html off > $T/hash66_art_off.txt 2>&1
  node harness/stagehash66.js work/art66/index.html > $T/hash66_art.txt 2>&1
  PAGE=work/art66/index.html node harness/art52t.js $T/art66 > $T/art66.log 2>&1
  PAGE=work/site66/index.html node harness/pitdrive58.js nordschleife gp > $T/pitdrive66.txt 2>&1
  node harness/fm62crew.js work/site66/index.html $R/crew66_reg.json reg > $R/crew66_reg.log 2>&1
  node harness/fm63check.js work/site66/index.html $R/others66.json others > $R/others66.log 2>&1
  echo done > $T/A_DONE
}
laneB() {
  node harness/ty64sheet.js work/site66/index.html $R/sheet66.json > $R/sheet66.log 2>&1
  node harness/ty64sheet.js work/art66/index.html $R/sheet66_art.json > $R/sheet66_art.log 2>&1
  node harness/fm62check.js work/site66/index.html $R/check62on66.json > $R/check62on66.log 2>&1
  node harness/fm63check.js work/site66/index.html $R/check63on66.json > $R/check63on66.log 2>&1
  node harness/fm63check.js work/art66/index.html $R/check63on66_art.json > $R/check63on66_art.log 2>&1
  node harness/fm62crew.js work/site66/index.html $R/crew66.json > $R/crew66.log 2>&1
  PAGE=work/site65/index.html node harness/fm62drive.js gp $R/drive65.json > $R/drive65.txt 2>&1
  PAGE=work/site66/index.html node harness/fm62drive.js gp $R/drive66.json > $R/drive66.txt 2>&1
  echo done > $T/B_DONE
}
laneC() {
  PAGE=work/site66/index.html node harness/aero66.js sheet $R/sheet.json > $R/sheet.log 2>&1
  PAGE=work/art66/index.html node harness/aero66.js sheet $R/sheet_art.json > $R/sheet_art.log 2>&1
  PAGE=work/site66/index.html node harness/aero66.js rest $R/rest.json > $R/rest.log 2>&1
  PAGE=work/site66/index.html CARS='["ardent_5t","vespera_sc","katana_4t","esker_kr","ketch_30","caisson_6x6","ballista_v10","palanquin_25d","halberd_x4","veloce_hr"]' node harness/aero66.js probe $R/probe.json > $R/probe.log 2>&1
  PAGE=work/site66/index.html CARS='[["ardent_5t","ardent_5t"],["esker_kr","esker_kr"],["ballista_v10","ballista_v10"],["ardent_5t","caisson_6x6"],["ballista_v10","ardent_5t"],["ketch_30","ketch_30"],["katana_4t","katana_4t"],["palanquin_25d","palanquin_25d"]]' GAPS='[0.3,1.1,2.2,2.7,4.9,9.8,19.6,39,90]' U=45 node harness/aero66.js draft $R/draft.json > $R/draft.log 2>&1
  PAGE=work/site66/index.html CARS='["ardent_5t","katana_4t","ketch_30","halberd_x4","esker_kr","sentai_gt4"]' node harness/aero66.js dmg $R/dmg.json > $R/dmg.log 2>&1
  PAGE=work/site66/index.html CARS="$ALL" SECS=80 node harness/dyn66.js top $R/dyn_top.json > $R/dyn_top.log 2>&1
  PAGE=work/site66/index.html CARS='["ardent_5t","katana_4t","ketch_30","ballista_v10","caisson_6x6","palanquin_25d","vespera_sc","esker_kr"]' U=100 WIND=12 node harness/dyn66.js wind $R/dyn_wind.json > $R/dyn_wind.log 2>&1
  PAGE=work/site66/index.html CARS='["ardent_5t","katana_4t","ballista_v10","esker_kr"]' MODES='[true,"solo"]' U=150 GAP=12 SECS=40 node harness/dyn66.js tow $R/dyn_tow.json > $R/dyn_tow.log 2>&1
  PAGE=work/site66/index.html node harness/bench66.js > $R/bench66.log 2>&1
  PLAN='[[60,180,0],[110,180,0],[150,180,0],["max",240,0]]'; CW='[{"id":"ardent_5t"},{"id":"halberd_x4"},{"id":"katana_evo"},{"id":"ballista_v10"},{"id":"ketch_30"},{"id":"tasman_6r"}]'
  for V in 65 66; do PAGE=work/site$V/index.html AIR=25 PLAN="$PLAN" CARS="$CW" node harness/cool65.js plane $R/cool_plane${V}.json > $R/cool_plane${V}.log 2>&1; done
  PAGE=work/site66/index.html CARS='["ardent_5t","katana_4t","ketch_30","palanquin_25d","ballista_v10","vespera_sc"]' SEEDS='["777","4321"]' WX='["clear","windy"]' node harness/stage66.js $R/stage66.json > $R/stage66.log 2>&1
  echo done > $T/C_DONE
}
rm -f $T/A_DONE $T/B_DONE $T/C_DONE $T/DONE
laneA & laneB & laneC & wait
SECS=700 AE=1 PAGE=work/site66/index.html node harness/rx66.js $R/rx66_on.json > $R/rx66_on.log 2>&1
node harness/mp46.js work/site66 work/site66/server.js work/r50/packs/hangye.json inje $T/mp46_66.json > $T/mp46_66.log 2>&1
echo done > $T/DONE
