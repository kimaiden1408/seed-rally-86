# Round 58: the Nordschleife's T13, measured

Applied to the round 57 builds (website AE1E, artifact 5F17) by `build58.sh` from `/home/claude/sr86`, with the
Nordschleife and the 24 Hours layout brought up to date by `harness/enrich58.py` (into `work/r58/packs`) from the survey
`data/t13_survey.json` (made by `harness/t13survey58.py`):

- Survey data: the Rhineland-Palatinate survey's open data - the aerial photo DOP20 (2023, 20 cm), the surface model
  DOM1 and the terrain model DGM1 (2025, 1 m) - © GeoBasis-DE / LVermGeoRP 2026, dl-de/by-2-0
  (www.govdata.de/dl-de/by-2-0), www.lvermgeo.rlp.de [Daten bearbeitet]; with OpenStreetMap (© OpenStreetMap
  contributors, ODbL). The survey's tiles are not in the repository, only what was measured from them
  (`data/t13_survey.json`): the scripts expect them in `work/r58/rlp` as downloaded from the survey's open data - the
  photo tile `dop_354_5578.jp2`, the model tiles `dom1_353_5578.tif`, `dom1_354_5578.tif`, `dgm1_353_5578.tif`,
  `dgm1_354_5578.tif` - and the map's ways round T13 in `work/r58/osm/t13_all.json` (Overpass API, the map as of 29
  November 2026, 23:01 UTC). The survey's 3D buildings (LoD2) were used only to check how the laser model lines up (the
  buildings' edges in it fall within about 0.1 m of their footprints).
- `harness/crops58.py`: the crops the other scripts read, cut from the tiles (it checks them against the ones there).
- `harness/t13lines58.py`: the white lines found on the photo every metre along the map's line (s 320-699 of a strip
  along the OSM ways from the Hohenrain chicane to the Sabine-Schmitz-Kurve).
- `harness/t13survey58.py`: the survey written out - the track's measured centre, width, verges and heights every 2 m
  (`fix`); the pit stop area's outline, far side, painted lines and surface heights (`apr`); the building (`stand`);
  what stands there (`obj`); the pit wall and the entry lane's rail as the laser model has them (`bar`).
- `harness/enrich58.py`: the survey put into the two packs, in each pack's frame; the packs' own lines for the pit wall
  and the rail replaced by the measured ones.
- `harness/ustrip58.py`, `dopgeo58.py`, `utm58.py`: the strip along the line, the photo's and the grid's frames.
- `patches/r58_t13.js`: the module, put in by the patch:
  - `rwFixLine` (after `rwRaceSmooth`): the course's line moved onto the measured centre, eased over 16 m either way,
    then what that leaves across made good over 6 m (twice), against the measured line found afresh; the course's
    middle moved toward its wider verge where the verges differ (the pit wall 0.34 m past the line's edge, the usual
    1.2 m on the far side), its white lines drawn that far off it (`CL.flo`);
  - `rwFixNet`: the map's other lines on the measured stretch (the 24 Hours layout's unused straight) moved and as wide;
  - `rwAprOf`, `rwAprIn`, `rwAprRay`, `rwAprObj`, `rwAprBoxes`, `rwAprWallBox`: the pit stop area - its far side (the
    building's front, the grass, the forecourt's walls, the exit's walls), what stands in it, solid;
  - `rwAprDraw`, `rwStandDraw`, `rwFootbridge`: drawn - the stop area's painted lines, the fuel pad and pump island,
    the chargers, the toilet cabin, the footbridge, the timed laps' line, Tribune 13 as built; no tree on the building.
- `patches/r58.py`: the patch (exact-count replacements), the same for both pages: the measured widths and verges
  (`rwLayout`, `rwEaseW` - a measured width not tapered), white lines (`rwPaint`, `rwNetLines`); the land under a pit
  lane laid to its surface and cross-fall, never over it (`buildGround`); a pit lane bounded by a stop area's far side
  (`rwPits`: why 7), its wall followed point by point, a bridge's parapet left out beside it, the map's walls along it
  drawn and solid (`rwLines`, `rwBoxes`); the survey's credit in the Real roads menu.
- `notes/stamps58.txt`: the builds' stamps and hashes (website 5077, artifact C09C; the eight courses).
- `t13-pit-lane-2026-11.md`: the write-up (also the project doc `claude/t13-pit-lane-2026-11.md`).

Tests (`harness/`, run from `/home/claude/sr86`; they use `lib46.js` from `src/round46`, `geo57.py` and
`coursedrive57.js` from `src/round57`; what they printed is in `results/`):

- `pitdrive58.js`: round 57's lane drive, each lane's surface scanned across its own two sides
  (`results/pitdrive58.txt`); `pitsum58.js`: each circuit's pits as laid (`pitsum58.txt`).
- `rayprobe58.js`: what is drawn straight down at given places (the places, in `harness/probe` and used from
  `work/r58/probe`: `xs_pts.json` across the stop area, `lines_pts.json` across the white lines, `wall_pts.json` across
  the pit wall and rail, made by `wallcheck58.py pts`); read by `xscheck58.py` (anything over the lane), `linecheck58.py` (the white lines against the
  photo and the survey) and `wallcheck58.py` (the barriers against the laser model): `results/checks58.txt`.
- `dump58.js` (the course as laid round a place) and `heightcheck58.py` (its heights against the survey's);
  `centre58.js`: how far the course's middle lies from where it is meant to be (`centre58.txt`).
- `hitbox58.js`, `laneside58.js`, `pick58.js`: what is solid, a lane's sides, what is drawn at a picture's pixels.
- `coursedrive57.js` over the straight on both rounds' builds (`coursedrive58.txt`); the round 46 and 52 tests:
  `stagehash46.js` (`hash58.txt`, `hash58_art.txt`), `mp46.js` (`mp46_58.json`, `mp46_58.log`), `art52t.js`
  (`art58.json`).
- `results/pics`: before (round 57, and this round's first build) and after.
