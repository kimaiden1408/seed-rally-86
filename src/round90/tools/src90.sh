#!/bin/sh
# Round 90: the website repository's src/round86 to src/round90 - each round's build script, its page patches and
# modules, its tools, its test harness and probes, its notes and a few of its pictures, as src/round85 holds round 85's.
# Run from /home/claude/sr86: tools/src90.sh REPO  (the repository's folder; the round folders are made afresh)
set -e
R=$1/src; W=work
mk() { rm -rf "$R/round$1"; mkdir -p "$R/round$1/patches" "$R/round$1/tools" "$R/round$1/harness/probes" "$R/round$1/notes" "$R/round$1/results"; }
cpto() { d=$1; shift; for f in "$@"; do cp "$f" "$d/"; done; }
mk 86; D=$R/round86
cpto $D build86.sh; cpto $D/patches patches/r86.py patches/w86world.js
cpto $D/tools tools/around86.py tools/dem86.js tools/dem86_fetch.py tools/ground86.py tools/gsivt86_fetch.py tools/jsx86.py tools/ovp86.py tools/plateau86_decks.py tools/plot86.py tools/rw84solve_x86.js tools/scene86.py tools/shuto86_net.py tools/solve86.js tools/solve86dbg.js tools/world86.js
cpto $D/harness harness/w86probe.js; cpto $D/harness/probes $W/r86/probe/*.js
cpto $D/notes notes/r86-analysis.md; cpto $D/results $W/r86/plots/*.png
mk 87; D=$R/round87
cpto $D build87.sh; rmdir $D/patches $D/harness/probes $D/harness
cpto $D/tools tools/audit87.js tools/gsimw87.py tools/holes87.js tools/plot87.py tools/resolve87.js
cpto $D/notes notes/r87-analysis.md; cpto $D/results $W/r87/*.png
mk 88; D=$R/round88
cpto $D build88.sh; rmdir $D/patches
cpto $D/tools tools/grade88.py tools/pack88.py tools/photo88.py tools/plateau88_match.py tools/plateau88_parts.py tools/roof88.py
cpto $D/harness/probes $W/r88/*.js; rmdir $D/harness/probes 2>/dev/null || true
cpto $D/notes notes/r88-analysis.md notes/r88b-analysis.md; cpto $D/results $W/r88/*.jpg
mk 89; D=$R/round89
cpto $D build89.sh; cpto $D/patches patches/r89.py patches/e89earth.js patches/e89w.js
cpto $D/tools tools/e89_comments.py tools/e89pack.py tools/ov89_peek.py
cpto $D/harness harness/e89dbg.js harness/e89pack.js harness/e89packtest.js harness/e89probe.js harness/e89wtest.js harness/lib89.js
cpto $D/harness/probes $W/r89/*.js
cpto $D/notes notes/r89-analysis.md; cpto $D/results "$W/r89/sheet/Seed Rally 86 round 89 Earth.jpg"
mk 90; D=$R/round90
cpto $D build90.sh site90.sh; cpto $D/patches patches/r90.py patches/e90course.js patches/e90mp.js patches/e90parts.js patches/e90w.js
cpto $D/tools tools/w88small90.py tools/src90.sh
cpto $D/harness harness/e90wtest.js harness/mp90.js harness/srv90.js; cpto $D/harness/probes $W/r90/*.js work/r90/probes/*.js
cpto $D/notes notes/r90-bne-study.md notes/r90-status.md notes/stamps90.txt
cpto $D/results "$W/r90/sheet/Seed Rally 86 round 90 Earth roads.jpg"
for r in 86 87 88 89 90; do echo "round$r $(find $R/round$r -type f | wc -l) files $(du -sh $R/round$r | cut -f1)"; done
