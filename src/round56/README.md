# Round 56: the map's barriers where they stand, as they are built

Applied to the round 55 builds (website F04B, artifact AB82) by `build56.sh` from `/home/claude/sr86`, with the game's
eight real courses brought up to date by `harness/enrich56.js` (into `work/r56/packs`):

- `patches/r56_bar.js`: the module, put in by the patch:
  - `rwBarOf`: the map's barrier by kind (guard rail with its material and `two_sided`, concrete barrier, wire ropes,
    tyres, wall, noise barrier, retaining wall, fence, hedge);
  - `rwMbDim`: each kind's build (top, face, back, post spacing, turned-down ends, beams stacked);
  - `rwMapBars`: the map's barriers along the course within reach become its own on that side (`p.mb`), smoothed, never
    on the road; `C._mbFree` what is left of the map's lines; `C._mbSt` the counts;
  - `rwMbSweep`, `rwMbPath`, `rwMbLinePath`, `rwMbDraw`, `rwMbCols`: the shapes swept along the course's sides and along
    the map's free lines.
- `patches/r56.py`: the patch (exact-count replacements), the same for both pages:
  - `rwLayout` calls `rwMapBars`; `rwRaceRails` steps aside for every kind; `rwLineRoom` keeps the crews' line off them;
  - `barriers` (kinds 6-12), `BAR_HIT`, `BAR_E`, `BAR_MU`, `BAR_RAIL`, `barrierAt`, `solidEnds`, the damage's softness;
  - the drop rule's and the motorway's rails left out where the map has a barrier on that side;
  - `signSpot`: signs behind them; `buildStage`: the course's map barriers drawn; `rwLines`, `rwBoxes`: the map's free
    lines as built and solid; `rwBuildPack`: the map's barriers by kind, tyre stacks as points.
- `notes/stamps56.txt`: the builds' stamps and hashes (website 77C4, artifact 7CBC; the eight courses).
- `real-barriers-2026-11.md`: the write-up (also the project doc `claude/real-barriers-2026-11.md`).

Tests (`harness/`, run from `/home/claude/sr86`; they use `lib46.js` and `lib50.js` from `src/round46` and `src/round50`;
what they printed is in `results/`):

- `enrich56.js`: the eight courses' barriers fetched again from the map (Overpass), kept by kind.
- `bars56.js`: each course's barriers as laid: cover by side, kinds, distance from the edge, faces on the road, the game's
  own rails left, the physics' strips, triangles and draw calls (`results/bars56.json`; `bars55.json` the same on round 55).
- `phys56.js`: where the physics meets each kind, against its drawn face and top (`results/phys56.txt`).
- `crew56.js`: the crew's run with what it struck, its random draws seeded (`results/crewseed55.txt`, `crewseed56.txt`).
- `pics56.js`: pictures of each kind's longest run, and of the map's free lines (`results/pics`).
- The seeded stages: `stagehash46.js` (round 46), the same hashes as round 55 (`results/hash56.txt`).
