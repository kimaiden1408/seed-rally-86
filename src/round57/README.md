# Round 57: every real pit and pit road, as it is

Applied to the round 56 builds (website 77C4, artifact 7CBC) by `build57.sh` from `/home/claude/sr86`, with the real
circuits' courses brought up to date by `harness/enrich57.js` (into `work/r57/packs`: the pit lanes' and the pit
buildings' flags, the map's walls drawn as areas turned into lines):

- `patches/r57_pit.js`: the module, put in by the patch:
  - `rwIsPit`, `rwPitBldOf`, `rwBarLine`: a pit lane, a pit building or race control tower, an area's wall as a line;
  - `rwPitChains`, `rwPits` (from `layStage`): the map's pit lane lines joined, rounded and laid whole as roads of their
    own - each side bounded by what stands there (the course's barrier or wall, the map's own walls, the track's edge,
    the garages' doors, another lane; held 4 m along so a wall's end is not run into), its middle eased, each side its
    own half; level with the track beside it (`rwPitCourseY`, square to the course's own stretch) and eased into the land,
    smoothed, no steeper than 20 %, no sharper over a crest than a 115 m radius, level with a lane it meets; the 12 m
    between the pit wall and the garages (`rwPitSb`: the garages set back the middle need, up to 8 m and a third of the
    building's depth); laid twice, the second time without the walls opened for the first (`rwPitGaps`);
  - `rwPitGaps`: the course's barriers and the map's own walls opened where a lane's middle crosses their line, a map
    wall cut where it reaches half a metre into a lane or squeezes it against the track's own wall;
  - `rwPitRails`: the game's own guard rails (on a drop) left out where they would stand in or at a pit lane;
  - `rwInPit`, `rwPitColIn`, `rwPitDepth`, `rwPitOutline`, `rwPitH`, `rwPitUp`, `rwPitYv`, `rwRingSd`: helpers;
  - `rwPitDraw`, `rwPitBld` (from `rwProps`): the lanes in the track's material with their lines, the pit wall's debris
    fence, the pit buildings as built (garages, the floors above, a race control tower), Monaco's garages by rule.
- `patches/r57.py`: the patch (exact-count replacements), the same for both pages: a road raised by its layer alone
  stands on the ground (`rwOver`; a side road's bridge keeps its abutments off the course); a pit lane is no side road
  (`rwSpurs`, `rwSurfaces`, `rwBuildings`, `rwBoxes`); the lanes drivable as the rallycross lanes are (`laneHas`, `jkAt`
  - overlapping lanes' levels blended - `laneAt` with a grid and one-sided widths, `jkBox`, `buildGround`, `edgeAt`,
  `surfaceY` and `groundY` - a pit lane before a side road's stub - no crown); `locate` places a car in a pit lane by the
  course's point it was laid beside; `barriers` and `bridgeSpan`: a course bridge's parapet left out beside a lane
  (`p.parOff`); the game's rails beside a lane (`rwPitRails`); `rwBuildPack` keeps the flags; Race Friends version 14.
- `notes/stamps57.txt`: the builds' stamps and hashes (website AE1E, artifact 5F17; the eight courses).
- `real-pits-2026-11.md`: the write-up (also the project doc `claude/real-pits-2026-11.md`).

Tests (`harness/`, run from `/home/claude/sr86`; they use `lib46.js` from `src/round46`; what they printed is in
`results/`):

- `pitdrive57.js`: a car (the game's car and physics, damage on) driven at 60 km/h through each pit lane of each circuit,
  from the track or the lane it leaves to the one it joins: what it struck, its hardest wheel load, the surfaces under
  it, and the surface along the lane and along its wheel tracks scanned the physics' way (`results/pitdrive57.txt`);
  with `BASE=1` the same stretches on the track itself (`pitdrive57_track.txt`).
- `pitsum57.js`: each circuit's pits as laid (`results/pitsum57.txt`); the barriers opened (`gaps57.txt`).
- `physmap57.js` / `physplot57.py`: what the physics has round a place, as a plan; `coursedrive57.js`: a stretch of a
  course driven on any build.
- `pics57.js` (views in `harness/views`), `pitpics57.js`: pictures (`results/pics`; `nring_before56_after57.jpg`).
- The round 46 and 56 tests: `stagehash46.js` (`hash57.txt`), `crew56.js` (`crewseed57.txt`; round 56 on the Grand Prix
  circuit and Inje: `crewseed56_gp_inje.txt`), `mp46.js` (`mp46_57.json`, `mp46_57.log`), `art52t.js` (`art57.json`).
