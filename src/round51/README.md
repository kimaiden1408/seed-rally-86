# Round 51: one road round a circuit's lap, the road found smoothly under the wheels, tyres that do not feel the world jump

Applied to the round 50 builds (website C39E, artifact 5720) by `build51.sh` from `/home/claude/sr86`:

- `patches/r51.py`: the patch (exact-count replacements). `patch` for each page's core; `--ring SRC DST` for the
  flexible-ring tyre's module (the website carries it in its core; the artifact's `ft51.js` is made from its `ft25.js`).
- `patches/t51/locate.js`: `locate` with each stretch's frame turned smoothly along it (`rwSegAt`), a circuit's lap one
  road round (`rwLoopM`), `colLP`, `RW_LOOPD`.
- `patches/t51/share.js`: `rwShareLoc` (round 50's road laid before) finding its road the same way.
- `notes/stamps51.txt`: the builds' stamps and hashes.

Tests (`harness/`, run from `/home/claude/sr86`; what they printed is in `results/`):

- `scan51.js`: the road's surface as the physics finds it under four wheels, walked along a course's whole run at
  several offsets; every kink over 3 cm, by what changed with it.
- `seam51.js`: what a circuit's canonical points carry either side of where its lap closes, and the boxes there.
- `ride51.js`: the steady driver with the player's tyre (`FT=1`: the flexible ring) or the classic one; every blow,
  each wheel's hardest load, the bump stops' hardest closing speed, the damage news.
- `rig51.js`: a tyre over a step, a cleat, a drop or the ground jumping under it, on a level plane, both tyres.
- `art51t.js`: the artifact's courses opened with no network.

The round 46-50 tests used here as they were: `crew50.js`, `drive49.js`, `stagehash46.js`, `mp46.js` (in their rounds'
folders).
