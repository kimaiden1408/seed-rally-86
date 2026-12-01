# Round 67: famous stages on Real roads, each starting where the real one does

Applied to the round 66 builds (website 1078, artifact 93C9) by `build67.sh` from `/home/claude/sr86`, giving website
235C and artifact 57F2. Race Friends goes to version 18: the Nürburgring's courses, Spa and Inje start elsewhere than
on round 66's pages. The race server file and the artifact's modules are round 66's.

The requests (2 Dec 2026, 02:57 and 03:46 KST): "Add various famous and enthusiastic rally/rallycross/touge/race circuit
stages as a default stages on Real roads which allow players to quickly access and dive into their favorite stages
without waiting for generating real roads." and "make sure that every real stages start lines are placed exactly same
as real life ones at." What was built, what the tests showed and what each start rests on are in
`famous-stages-2026-12.md` (also the project doc `claude/famous-stages-2026-12.md`).

## The course packs

The 29 packs are not kept here: they are the build's `real/` (the website's as JSON, the artifact's gzipped), with their
hashes in `notes/stamps67.txt`. They were made as follows.

- **New packs**:
  - Built by the game's own builder (`harness/pack67.js`, on round 66's page) from the waypoints in `notes/wp/`, one
    after another (`notes/queue.sh`).
  - Redbullring's is shipped as `spielberg.json`.
  - Irohazaka's and Transfăgărășan's lines were then moved off a junction and a hairpin by `notes/p2pstart.py`.
- **Nordschleife, GP-Strecke, 24 Hours, Spa and Inje**: round 66's packs, turned to their real start lines by
  `notes/rotloop.py`.
- **Turini, Bollène and Monaco**: round 66's, unchanged.

## Files

- `patches/r67.py` (14 replacements on each build):
  - the course list `RW_PRESETS`, with each course's kind, country and surface, and its length read from its pack;
  - `RW_CATS`, `RW_CC`, `RW_SURF`;
  - a circuit's laid line begun at the middle of its first bend's rounding;
  - the menu's row of kinds, and the list in groups with countries and surfaces;
  - the list's styling in the page's stylesheet;
  - Race Friends' course list in groups, and version 18;
  - the words, and the build stamp.
- `patches/r67_i18n.js`: the 51 new texts in six languages.
- `build67.sh`: the packs gathered, both builds stamped and parse-checked, the artifact's packs gzipped, the website's
  compressed copies.
- `notes/`:
  - `starts.md`: each start and finish, what it rests on and how precise it is;
  - the tools: see the write-up's Files section;
  - `stamps67.txt`.
- `harness/`: see the write-up's Files section.
- `results/`: each test's output.
- `pics/`: the menu, and four starts.

Aerial pictures were only looked at (to read painted lines). None is kept here, and none is in the game.
