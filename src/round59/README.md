# Round 59: the buildings as built, and what stands by the roads

Applied to the round 58 builds (website 5077, artifact C09C) by `build59.sh` from `/home/claude/sr86`, with every real
course's pack brought up to date by `harness/enrich59.js` (into `work/r59/packs`):

- Map data: OpenStreetMap (© OpenStreetMap contributors, ODbL), fetched through the Overpass API on 30 November 2026
  between 07:50 and 08:14 UTC, in the boxes each pack's own map was fetched in (`rwSvBoxes`, 370 m round the course's
  line), and 12 km round each course for the skyline. The responses are not in the repository (the harness keeps them
  in `work/r46/netcache`).
- Survey data, the Ring's three courses only: the Rhineland-Palatinate survey's open data, © GeoBasis-DE / LVermGeoRP
  2026, dl-de/by-2-0 (www.govdata.de/dl-de/by-2-0), www.lvermgeo.rlp.de [Daten bearbeitet]:
  - the 3D buildings (LoD2, CityGML): the tiles `LoD2_32_<E>_<N>_2_RP.gml` from
    `https://geobasis-rlp.de/data/geb3dlo/current/gml/` (E 352-358, N 5576-5582; 11 tiles, 356_5582 does not exist),
    expected in `work/r59/lod2`; not in the repository. What was taken from them is: `data/l2_<pack>.json`
    (`harness/lod2_59.py`): each building within 370 m of the course's line - its wall and roof faces, ground outlines,
    the cadastre's building function, roof type, storeys and height - in the pack's frame.
  - the aerial photo (DOP20, 2023) through the survey's web map service
    (`https://geo4.service24.rlp.de/wms/rp_dop20.fcgi`, layer `rp_dop20`, EPSG:25832, 0.4 m a pixel, 400 m squares),
    cached in `work/r59/dop`; not in the repository. What was taken from it is `data/rc_<pack>.json`
    (`harness/roof59.py`): each building's roof colour, and the colour balance used (`cal`).
  - `results/pics/roofs_on_photo_nuerburg.jpg` and `roofs_on_photo_breidscheid.jpg` show crops of that photo with the
    survey's outlines (yellow), the map's (red) and each roof's colour as the game draws it (set by the asphalt, so
    darker than the photo) drawn on it.

Files:

- `patches/r59_scn.js`: the module, put in by the patch:
  - `rw59Query`, `rw59WideQuery`, `rw59Extras`, `rw59Wide`: what the pack builder fetches and keeps - each building's
    use (`rw59Use`), roof direction, dome or onion, the map's building parts; car parks and their bays; the points by
    kind (`rw59PtKind`) with the road each stands on, its width and heading, the ways through a junction, the sign's
    codes, a lamp's mount; bollard rows as bollards 1.5 m apart; power lines with their supports, voltage and circuits,
    kept within 630 m (a line) or 370 m (a minor line); turbines (hub and rotor from the map, the maker's figures for
    the model, or a rule - `q`) and masts, towers, chimneys and water towers the map gives a height;
  - `rwBuildings59` (in place of `rwBuildings`): roofs over the outline's rectangles (`rw59Rects`, `rw59Obb`), one
    pitch, valleys where wings meet; mono-pitch, pyramid, dome and onion roofs; a building on its base; walls,
    windows and doors by use (the wall shader's styles, `RW59_WIN_GLSL`); grandstands as stands; filling-station
    canopies with pump islands; the map's parts; the survey's buildings (`rw59L2Draw`) where the pack has them, with
    the photo's roof colours;
  - `rwScenery59`: the street furniture, signals, lamps as mounted, bus stops, power lines with towers or poles and
    their wires, turbines (their rotors turning, `rw59LmMerge`), masts, car parks' bays; posts within reach of the
    course solid; `rw59Signs`, `rw59SignFace`: the map's signs, painted by code (Germany's, France's, Belgium's
    catalogues), on the game's breakable posts; `rw59SolidBld`: the buildings near the course solid by the survey's
    outlines where it has them; `rw59Drawn`: the map outlines the game draws itself, over which the survey's faces and
    solids are left out; `rw59L2Skip`, `rw59FarY`, `rw59At`, `rw59Approaches`, `rw59ParkLc`: helpers.
- `patches/r59.py`: the patch (exact-count replacements), the same for both pages: the pack builder's query and pack
  (`rwBuildPack`); a car park's land cover by its surface (`rwLcOf`); `rwProps` drawing with `rwBuildings59` and
  `rwScenery59`; the old lamps and power lines left out of `rwLines`; the window shader; the solids (`rwBoxes`); the
  turbines with the landmarks and each its size (`landmarks` call, `lmAnimate`); on a real course the map's signs, not
  the game's invented ones (chevrons, warning signs, a village's name boards and lamp posts); an unmarked crossing left
  unpainted (`rwMarks`); the survey's credit in the Real roads menu.
- `harness/enrich59.js`: the eight packs brought up to date (the map's extras; the survey's buildings matched to the
  map's outlines, `addL2`, and the parts of a covered outline the survey leaves out, `remainders`; the roof colours;
  each car park's land cover by its surface).
- `harness/lod2_59.py`, `harness/roof59.py`: the survey's buildings and the roofs' colours; `harness/roofchk59.py`:
  the photo with the outlines and colours drawn on it (`results/pics/roofs_on_photo_*.jpg`).
- `build59.sh`: both builds from round 58's. `notes/stamps59.txt`: the builds' stamps and hashes (website BA1F,
  artifact 9AFD; the eight courses).
- `buildings-and-roadside-2026-11.md`: the write-up (also the project doc `claude/buildings-and-roadside-2026-11.md`).

Tests (`harness/`, run from `/home/claude/sr86`; they use `lib46.js`, `shot46.js` from `src/round46`, `lib50.js` from
`src/round50`, `geo57.py`, `coursedrive57.js` from `src/round57`, `pitdrive58.js`, `utm58.py` from `src/round58`; what
they printed is in `results/`):

- `stagehash46.js` (`hash59.txt`, `hash59_art.txt`), `pitdrive58.js` (`pitdrive59.txt`), `coursedrive57.js`
  (`coursedrive59.txt`), `mp46.js` (`mp46_59.json`, `mp46_59.log`), `art52t.js` (`art59.json`, `art59.log`): on the
  final builds (BA1F, 9AFD).
- On an earlier build of this round (7B44): the lane drives where Spa's first lane brushed the course's rail once
  (`pitdrive59_earlier_build.txt`), two more runs of that lane (`pitdrive59_earlier_build_spa_runs.txt`; two others,
  run by hand, gave hardest loads 4.4 and 4.3 and no blow), and three runs of it on round 58's build
  (`pitdrive58_spa_runs.txt`).
- `load59.js`: each course built and started on both rounds' builds - time, what was drawn, triangles and draws at the
  start (`load59_old*.json` on round 58's build, `load59_new*.json` on this round's; the third pair, the two Ring
  layouts only, run one after the other).
- `stats59.js`: what each pack holds (`stats59.txt`); `enrich59.log`: what the packs' update printed.
- `pics59.js`, `gallery59.js`: before and after from the same places; a close look at each kind of thing
  (`results/pics`). The close-ups of signals, signs, bus stops, turbines, power towers and car parks were taken on an
  earlier build of this round; what they show did not change after.
