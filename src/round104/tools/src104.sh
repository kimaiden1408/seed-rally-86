#!/bin/sh
# Round 104: the website repository's src/round91 to src/round104 - each round's build scripts, its page and worker
# patches and modules, its tools, its test harness and probes, its notes and a few of its pictures, as src/round90 holds
# round 90's (tools/src90.sh). The write-ups (the project's docs for these rounds) go in with the round they end on.
# Run from /home/claude/sr86: tools/src104.sh REPO DOCS  (the repository's folder; DOCS: a folder with the write-ups as
# NAME.md; the round folders are made afresh)
set -e
R=$1/src; W=work; DOCS=$2
mk() { rm -rf "$R/round$1"; mkdir -p "$R/round$1/patches" "$R/round$1/tools" "$R/round$1/harness/probes" "$R/round$1/notes" "$R/round$1/results"; }
cpto() { d=$1; shift; for f in "$@"; do [ -f "$f" ] && cp "$f" "$d/"; done; return 0; }
probes() { for f in $(find $W/r$1 -maxdepth 1 -type f \( -name '*.js' -o -name '*.sh' -o -name '*.py' -o -name '*.txt' \) | sort); do cp "$f" "$R/round$1/harness/probes/"; done; }
tidy() { for d in patches tools harness/probes harness notes results; do rmdir "$R/round$1/$d" 2>/dev/null || true; done; }
for r in 91 92 93 94 95 96 97 98 99 100 101 102 103 104; do
  mk $r; D=$R/round$r
  cpto $D build$r.sh site$r.sh
  for f in patches/r$r.py patches/e$r*.js; do cpto $D/patches $f; done
  probes $r
  cpto $D/notes notes/r$r-status.md notes/stamps$r.txt
done
# (each round's own tools and harness)
cpto $R/round91/tools tools/net91bench.js tools/net91plot.py tools/inline_comment_check.py
cpto $R/round91/harness harness/e91hang.js harness/e91model.js harness/lib89.js
cpto $R/round102/harness harness/e102base.js
cpto $R/round104/tools tools/perfsum104.py tools/perfdiff104.py tools/src104.sh
cpto $R/round104/harness harness/perf104.js
# (the write-ups)
cpto $R/round91/notes $DOCS/earth-everywhere-2026-12.md
cpto $R/round96/notes $DOCS/earth-fixes-2026-12.md
cpto $R/round102/notes $DOCS/earth-more-real-2026-12.md
cpto $R/round104/notes $DOCS/shared-world-2026-12.md $DOCS/performance-analyser-2026-12.md
# (pictures)
cpto $R/round91/results $W/r91/round91_before_after.jpg
for r in 92 93 94 95 96 97; do cpto $R/round$r/results $W/r$r/round${r}_before_after.jpg; done
cpto $R/round97/results $W/r97/la_gores.jpg $W/r97/shg_cmp.jpg
cpto $R/round98/results $W/r98/v_paris_vlow_cmp.jpg $W/r98/v_mun_cmp.jpg
cpto $R/round99/results $W/r99/kerbs_seoul.jpg $W/r99/bends_gletsch.jpg $W/r99/kerbs_london.jpg $W/r99/tokyo_street.jpg
cpto $R/round100/results $W/r100/round100_buildings.jpg $W/r100/stbasil.jpg $W/r100/bluemosque.jpg $W/r100/paris_haussmann.jpg $W/r100/nyc_village.jpg
cpto $R/round103/results $W/r103/inv/sheet1.jpg
cpto $R/round104/results $W/r104/hud_panel.png $W/r104/panel_bench.png $W/r104/suite_summary.md
mkdir -p $R/round104/results/suite; cp $W/r104/suite/*.txt $W/r104/suite2/*.txt $R/round104/results/suite/
for r in 91 92 93 94 95 96 97 98 99 100 101 102 103 104; do tidy $r; echo "round$r $(find $R/round$r -type f | wc -l) files $(du -sh $R/round$r | cut -f1)"; done
