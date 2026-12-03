# Every real course inspected: hairpins, roadsides, what stands in the road, and the water (round 69)

## Status

- **Live** (3 December 2026, about 22:52 KST), as the user asked ("publish", 22:43).
- **Website**: commit `0a241bc` on `main`: this round's source fast-forwarded onto it, then the page (build `B50F`) and
  its compressed copies. `real/` and `server.js` unchanged.
- **Fetched back** from GitHub Pages and from the race server on Render, both by hash: `index.html` (`2ed2e1f4...`) and
  all 29 course files from each (`notes/fetchback69.txt`). Render's brotli and gzip copies of the page unpack to the
  same file.
- **Game artifact**: version `1796305534-b698`. Its `index.html` (build `4429`) read back with the build's sha256
  (`191cd0c3...`); its courses, scripts and voices are round 68's. The private test copy has the same build (version
  `1796305135-372a`). Checked by hash only: no course was opened on the artifact's host itself.
- **Source and tests** are on `main` now too (source commit `d3b13bf`). Builds: website `B50F`, artifact `4429` (on
  round 68's `3FA6` and `FF04`); stamps and hashes in `notes/stamps69.txt`. The race server file, the artifact's modules
  and all 29 course packs are round 68's, unchanged.
- **Race Friends is at version 20.** A round 68 page lays the hairpins as before, so a page still open on round 68 must
  be reloaded before it can race a round 69 page.
- **Only the 29 real courses change.** The seeded stages are laid, dressed and driven bit for bit as before.

The request, 3 Dec 2026 (18:28 KST): "Inspect every default stages delicate and detailed, Fix and improve stage issues."

The reading taken: the default stages are the 29 built-in Real roads courses (round 67's list). Each was inspected point
by point and pictured along its whole length. What was wrong was fixed in the game's code that lays and dresses a real
course; the course packs themselves were not edited.

## How the courses were inspected

- **An inspector** (`harness/insp69.js`, `insp69_page.js`) opened each course as the Real roads menu opens it and checked,
  over the timed stretch:
  - the road's line: where a 2 m piece of it bends tighter than half the road is wide (its inside edge then folds back
    over itself);
  - other parts of the course within reach;
  - what a wheel meets, every 0.5 m at five places across the road: steps over 4 cm, and where the wheel finds itself
    on another part of the road;
  - what is drawn over the asphalt: the land, the roadside strips, side roads;
  - what stands in the road, by the physics' own collision shapes (`solidsOf`: a rock's row of rounds, a fence span's
    wire), and the barriers;
  - the map's water above the road, or less than 1 m under a bridge's deck.
- **Pictures**: one every 400 m along every course from behind and above (55 contact sheets), and close-ups of every
  flagged place from the driver's seat, behind, the side and above.
- Before and after, both on the same inspector: round 68's build `3FA6` and this round's.

## What was wrong

Measured on round 68's build (`3FA6`).

1. **Hairpins folded over themselves: 39 places on 9 courses.**
   - Stelvio 20 (pieces of 2.8 to 3.7 m radius on a 7 m road), Lohéac 5, Irohazaka 4, Haruna 3, Akagi 2, Turini 2, and
     one each on El Cóndor, Ouninpohja and the 24 Hours.
   - On the road this showed as jagged white and brown spikes across the asphalt at hairpins.
   - Under the wheels it showed as steps: Stelvio had 286 places with a step of 4 cm or more (up to 0.33 m), all at
     hairpins. Irohazaka had 77 plus 51 jumps onto another piece of road, Akagi 38 plus 16, Haruna 53 plus 56.
   - The cause: the map draws a hairpin with a few close, unevenly spaced points, and the game rounded each of them on
     its own. Where a short run lies between two of them, one piece came out far tighter than the hairpin as a whole.
     Stelvio's hairpins turn through 180° in about 24 m of road (about 7.6 m of radius overall), with pieces of under
     3.5 m inside them.
2. **The roadside of one arm of a hairpin lay over the other arm's road.**
   - Stelvio had 267 sample points with roadside drawn over the asphalt, up to 2.08 m above it. Smaller counts on
     Irohazaka, Akagi, Haruna and Usui.
   - The cause: a roadside strip stops just past the half-way line to another part of the road. Points within 56 m
     along the road were never counted as another part, and that ruled out a hairpin's other arm.
3. **Twelve things stood in the road, on five courses.**
   - **Lohéac 7**: three sign posts, three legs of a time control's tent and an arch's post, all on the part of the
     track beside the start lane.
   - **Monaco 2**: a give-way sign from the map, 1.9 m into the road, and the closed-road board at a side road's mouth.
   - **Bollène**: a sign post 1.1 m into the turning circle's ring.
   - **Haruna**: a closed-road board, 8 cm in.
   - **El Cóndor**: a flat rock, 17 cm in.
   - The cause: these are set beside one part of a course, and nothing checked that the spot was not on another part.
4. **Water.**
   - **Dragon**: its last bridge, about 40 m before the finish, lay 4.7 to 5.4 m under the reservoir's water: the car
     drove under the surface. The pack's level for the reservoir, taken from its banks' heights, was too high there:
     the course's own measured profile puts the deck that far below it.
   - **Irohazaka**: the run-off, 76 to 98 m past the finish, dipped up to 0.4 m below a river's surface.
5. **Mud on circuits.** Silverstone and Brands Hatch lie in the game's "hedges" country. Its farm tractors' mud was put
   on their tracks: dirt over 0.3 on 10.9 % and 8.0 % of the track's area.
6. **The dirt from cut bends lay across the whole road** on the real roads. The game drags dirt out of a bend that cars
   cut, and is meant to carry it on along the line out of the bend. Instead it spread across both lanes, which showed
   as brown smears, most of all on the Dragon.
7. **Usui's width.** A 7 m bridge piece near its start is tagged 18.4 m wide, more than twice its lanes' width (most
   likely the structure, with its footways). The road there was eased out to 13.4 m over 110 m.

Looked at and found right, or left as they are:

- Transfăgărășan's white slab at 400 m is the portal of a real tunnel. Its grey ribbon at 10 km is a track on the
  hillside.
- Hakone's grey slopes at 4 km are a river valley under a bridge.
- Irohazaka's tall cut face at 4.8 km is the hillside.
- El Cóndor's large building at 800 m is in the map.
- The inspector's first count of "bay" solids on six circuits was its own mistake: it measured fence spans as discs.
  Measured as spans, none reaches the track.

## What changed

All in `patches/r69_st.js` and `patches/r69.py`, for real courses only.

### Hairpins (`rw69Hairpin`)

- **The rule**: the laid line's curvature, 2 m piece by piece, is held to 1 / (half the road's width + 1 m). The inside
  edge is then at least 1 m from the middle of the bend.
- **Spreading**: where a piece is tighter, its excess goes to the pieces each side of it until none is. Each stretch
  keeps its total turn.
- **Laying again**: the stretch is laid again from its first point with that curvature, every piece an arc. What that
  leaves at its end is taken back smoothly along the stretch, over at least 18 m for each metre of it, so the line
  after it stays where it was.
- **Passes**: three at most, since taking the end back bends the stretch a little itself.
- **Starts and finishes stay put**: a course's start and finish (a lap's line) stay where they were, and no stretch is
  laid across them. All 29 starts lie exactly where round 68 laid them.
- **Stretches changed**, with the most the line moved:

  | Course | Stretches | Most moved |
  |---|---|---|
  | Stelvio | 88 | 0.73 m |
  | Usui | 23 | 0.45 m |
  | El Cóndor | 20 | 0.53 m |
  | Irohazaka | 16 | 3.1 m (a junction's corner in the run-up, 30 m before the start) |
  | Pikes Peak | 7 | 0.30 m |
  | Akagi, Turini | 6 each | 0.72, 0.88 m |
  | Lohéac | 6 | 8.0 m (its first hairpin) |
  | Haruna, Transfăgărășan | 5 each | 1.83 m (a corner at 9.6 km), 0.17 m |
  | Ouninpohja, the Dragon, the 24 Hours, Monaco | 3, 2, 2, 1 | under 0.5 m |

- **Elsewhere**: the other courses had nothing tighter than the rule, and are laid exactly as before.

### Roadside at hairpins

- A point of the course that faces more than about 105° away counts as another part of the road for the roadside strip,
  however near it is along the road. One arm's strip now stops at the half-way line to the other arm.

### Nothing set beside one part of a course stands on another part

- **The check** (`rw69OnRoad`): against each 2 m run of the course's own points, where they now lie, and the road's
  half-width there. Side roads do not count.
- **Signs**: a sign that would stand on the course is left out. A time control's board, which must stand, is moved out
  1.6 m at a time, up to seven times, and is left out only if that does not clear it.
- **Time-control tents**: moved further out, or to the other side; left out where neither will do.
- **Start and finish arches**: where a post would stand on another part of the course, that side reaches on over it and
  the arch spans both. Where 16 m more will not do, the arch stands up to 12 m along the course from its line. This
  happens only at Lohéac's start.
- **The joker lap's arch**: put at the nearest place along the joker where both posts are clear.
- **Marker posts**: left out where they would stand on the course.
- **The map's own signs and street furniture**: left out where they would stand on the course.
- **The closed-road board at a side road's mouth**: moved to the side road's other side, or left out.

### Rocks beside the road (`rw69RockLat`)

- A rock's whole foot, as the physics meets it, is kept clear of the widest road edge beside it, plus 15 cm. A slab
  laid along the road but turned a little could reach onto the asphalt.
- A rock beside one arm of a hairpin is no longer placed on the other arm.
- The rocks laid in the road on purpose are as before: a bend's dragged-out stones, and a second pass's bedrock.

### Water (`rw69WaterCap`, and in `rwHeights`)

- **A lake's level** is held below the course where the course runs over it or beside it:
  - 2.5 m under a bridge's deck;
  - 35 cm under the road, under it or within 5 m of it.
- **The Dragon's reservoir** is now 8.56 m lower. Its last bridge's deck stands 3.2 to 3.9 m above the water. The land
  under the lake is lowered with it.
- **A road dipping into water** (no bridge, no ford) by up to 1.5 m is kept 35 cm above it. Irohazaka's run-off is
  raised by up to 0.75 m. Deeper than that, the lake's level is taken to be the wrong one, as at the Dragon.

### Dirt

- **Circuits**: a muddy country's farm mud is no longer put on a circuit's track. Silverstone and Brands Hatch are clean.
- **Real roads**: the dirt dragged out of a cut bend is carried along the racing line, in its wheel tracks. It is full
  within 0.6 m of the line and fades to nothing 2.2 m from it, where before it covered the whole width. On the line
  itself it is as before.
- **Area of road with dirt over 0.3**: Dragon 6.6 → 4.2 %, Stelvio 3.4 → 2.4 %, Usui 2.6 → 2.1 %, Akagi 2.4 → 1.8 %.
  The dirt at the inside of a cut bend's apex is as before.

### Widths on bridges

- A bridge whose width tag is at least half as wide again as its lanes counts that width as the structure's. The road
  over it is as wide as its lanes, plus 1 m.
- Usui's widest point is now 8.67 m (was 13.37 m). No other course changed.

### Race Friends

- `MP_V` is 20.

## Tests

### Which build ran what

| Build (site / artifact) | Differs from the final one | What ran on it |
|---|---|---|
| `A069` / `FCCC` | the start and finish could move with a hairpin (Irohazaka's start and Lohéac's lap were laid differently); Lohéac's start arch was left out | the inspection, crews and careful driver for the other 27 courses; the website's opening test for 26 courses |
| `10F2` / `6FBC` | Lohéac's start arch was left out | Irohazaka's and Lohéac's inspection, crews and careful driver; their opening test, and Stelvio's; the artifact's opening test |
| `B50F` / `4429` (final) | — | seeded stages, Race Friends, the artifact's page, Lohéac's inspection and pictures |

The 27 courses lay identically on `A069` and `10F2`, by a hash of every point to the millimetre. `10F2` and `B50F` differ
only in where Lohéac's start arch stands.

### The inspector, before and after (`results/insp_cmp.txt`)

Places found, round 68 → round 69:

| Course | Folds | Steps ≥ 4 cm (+ onto another piece) | Roadside over the road | In the road | Water | Barriers inside the edge |
|---|---|---|---|---|---|---|
| Stelvio | 20 → 0 | 286 → 45 | 267 → 1 | 0 | 0 | 11 → 5 |
| Irohazaka | 4 → 0 | 77 + 51 → 1 | 8 → 0 | 0 | 32 → 0 | 0 |
| Haruna | 3 → 0 | 53 + 56 → 8 | 3 → 0 | 1 → 0 | 0 | 0 |
| Akagi | 2 → 0 | 38 + 16 → 0 | 4 → 0 | 0 | 0 | 0 |
| Turini | 2 → 0 | 48 + 15 → 38 | 0 | 0 | 0 | 0 |
| Usui | 0 | 71 → 8 | 3 → 0 | 0 | 0 | 2 → 0 |
| Transfăgărășan | 0 | 14 → 2 | 0 | 0 | 0 | 0 |
| Lohéac | 5 → 0 | 2 + 71 → 0 + 64 | 12 → 12 | 7 → 0 | 0 | 0 |
| Monaco | 0 | 0 | 0 | 2 → 0 | 0 | 0 |
| Bollène | 0 | 10 + 8 (unchanged) | 1 | 1 → 0 | 0 | 0 |
| El Cóndor | 1 → 0 | gravel's own roughness | 0 | 1 → 0 | 0 | 0 |
| The Dragon | 0 | 7 | 0 | 0 | 13 → 0 | 0 |
| Ouninpohja, the 24 Hours | 1 → 0 each | — | 0 | 0 | 0 | 0 |

- **Unchanged or clean**: the other courses: Hakone, Pikes Peak, Bathurst and the other circuits.
- **Largest step left**: 0.145 m, against 0.33 m before. No step is left at a hairpin.

### A careful test driver (`ride67`; 40 km/h at most, 2 m/s² across, damage on)

- **All 13 point-to-point courses were driven to the finish**, with no hit and no damage to tyres or suspension.
- **Times are within 0.3 % of round 67's**, on the nine courses it timed: Stelvio 1,518.2 s (1,522.3), the Dragon
  1,808.4 (1,808.7), Ouninpohja 3,060.2 (3,060.9), El Cóndor 1,708.7 (1,712.8).
- **Air**: Ouninpohja and El Cóndor had 6.0 s and 9.3 s in the air over their crests, as before.

### The rival crews (`crew67`; pace 0.9, damage on, seeds 1 to 5 on each course)

Runs finished out of five:

| Course | Round 68 | Round 69 | Where the crews went out (round 69, from the start line) |
|---|---|---|---|
| Akagi | 0 | 4 | suspension at 8.5 km |
| Transfăgărășan | 2 | 4 | a wheel at 5.1 km |
| The Dragon | 3 | 4 | off at 15.7 km |
| Bollène | 4 | 5 | (times 289 to 301 s, against 336 to 366 s) |
| Haruna | 1 | 2 | 3.1 to 7.2 km |
| Turini | 5 | 5 | |
| El Cóndor | 4 | 3 | wheels at 8.4 km and 250 m past the finish |
| Irohazaka | 4 | 2 | a torn tyre at the hairpin 4.3 km in, three runs of five |
| Stelvio | 0 | 0 | 2.4 to 2.6 km, at the first hairpins (round 68: 2.4 to 2.9 km) |
| Usui, Hakone, Pikes Peak, Ouninpohja | 0 | 0 | Ouninpohja's engines, as before |

- **Overall**: 29 of 65 runs finished, against 23.
- **Single runs vary**: a few centimetres' difference sends a crew elsewhere, so these are five runs each, not one.
- **Circuits** (one lap, seed 3): 15 of 16 finished, as in round 67. Lohéac 57.0 s (68.1 s); Monaco went out at 2.5 km,
  as it has since round 51.

### Opening every course from the menu (`preset67`)

- **All 29 opened**, with no request leaving the page and no errors.
  - Website: median 4.8 s, slowest 14.9 s (Ouninpohja). It ran in two parts: the test machine ran out of memory once
    with two browsers open.
  - Artifact: median 5.0 s, slowest 13.1 s.
- **The artifact laid every course identically** to the website: the same starts, finishes, lengths and surfaces.
- **Starts and lengths are exactly as round 68's**, for the 14 courses run on both builds: Lohéac 0.96 m from its node,
  Irohazaka 0.9 m, Stelvio 0.69 m.

### The rest

- **Seeded stages unchanged** on both final builds: `fa8afef7b331` with round 66's air switched off, `890ffbd78ac8` with
  it on.
- **Race Friends** (`mp67`, two pages in two browsers and a race server run here):
  - Transfăgărășan was laid identically on both pages (`ed77862a`; round 67's laying was `81ba54e6`).
  - Silverstone, five laps: the same (`bb7035f3`, unchanged).
  - Both drivers got the start and drove. No page errors.
- **The artifact's page** (`art52t`), offline:
  - It booted as build `4429` with Race Friends version 20.
  - Monaco opened with two laps and reopened from the page's address.
  - It was driven at night in the rain, and its replay opened and closed.
  - No errors, and no request left the page.
- **The private test copy** now carries build `4429`, as version `1796305135-372a`. Only its page was sent. Read back:
  6,692,583 bytes, sha256 `191cd0c365c2…`, the same as the build. Its other 51 files are as before, and its modules and
  course packs match this build's by hash.
- **Pictures** (`pics/`): before and after.
  - Stelvio's hairpins (`pic_hairpins.jpg`).
  - The Dragon's bridge, Irohazaka's run-off, Silverstone's track and the Dragon's dirt (`pic_water_mud.jpg`).
  - Lohéac's start (`pic_loheac.jpg`).

### Tried and left out

- **No dirt where a barrier stands on a bend's inside** (no one can cut the bend there). The crews' driver plans its
  speed through a bend partly from the dirt on it. With none there, it went in faster and off the road more: on the
  Dragon, 1 of 5 runs finished against 3.
- **Keeping the crews' line further off barriers, or off tight bends' insides** (by 35 or 50 cm). Neither helped the
  crews overall: Irohazaka 1 of 5 both times.

## Limits, plainly

- **Widths with no source for a better one are as the map's tags give them:**
  - Bathurst 5.5 to 6 m: its ways are public roads, with no width;
  - Usui 8 m: the old road is probably narrower;
  - Monaco 3 to 5.7 m on its residential and one-way pieces;
  - Hakone's last 290 m: a one-way branch, 3.6 m;
  - a 100 m one-way piece of Pikes Peak: 3.6 m.
- **Lohéac:**
  - Its start lane and the lap's end overlap, with a 13 cm difference in height. That is the 64 steps onto another piece
    of road, and 12 places where a roadside lip 0.4 m wide stands over the other part.
  - Its first hairpin is laid up to 8 m off the map's line, so that its 12.4 m track can turn without folding. It is now
    a round loop where the map has a sharp point.
  - Its start arch stands a few metres from the line.
- **The line's other big moves**: Irohazaka's junction corner in the run-up (up to 3.1 m) and Haruna's corner at 9.6 km
  (up to 1.8 m) are laid off the map's line by those amounts.
- **Stelvio:**
  - Two of the map's walls stand 0.6 and 6 cm inside the road's edge, at 6.37 and 13.42 km.
  - At one hairpin (13.3 km) the land rises up to 1 m above the last 15 cm of the inside edge.
  - One roadside sample stands 3 cm over the road.
- **Steps that were there before are still there**, up to 0.145 m, away from hairpins (Haruna at 0.5 km, Stelvio at
  10.2 km, Hakone at 9.8 km). The 0.8 m dip in Turini's and Bollène's run-up, 250 m before the start, is left too.
- **The crews:**
  - They still go out at Stelvio's first hairpins every time.
  - They finish Irohazaka less often than before. At its hairpin 4.3 km in, the inside now rises at the road's edge as
    the land does (before, the upper arm's roadside reached down over the lower arm's road), and the crews' line runs
    their inside wheels onto it.
  - Fixing the crews' driving is a job of its own.
- **Lakes**: a lake's level is corrected only where a course runs over it or beside it. Other lakes keep the pack's
  level.
- **What the inspector cannot see**: things drawn but not solid are checked only in the pictures, one every 400 m and
  at the flagged places.
- **The seeded stages** have the same kinds of fault (hairpins, roadside, signs) and were left exactly as they are.

## Sources

- Map data © OpenStreetMap contributors (ODbL), as in the course packs; heights from Mapterhorn and AWS Terrain Tiles.
- Mount Panorama's facts and track page (no width given): https://www.bathurst.nsw.gov.au/Services/Facilities/Mount-Panorama/About-the-Mount/Track-Facts
  and https://www.bathurst.nsw.gov.au/Services/Facilities/Mount-Panorama/Track
- National Route 18's Usui Bypass (no width given for the old road): https://www.ktr.mlit.go.jp/takasaki/takasaki00559.html

## Files

- `build69.sh`: both builds from round 68's.
- `patches/r69.py` (22 replacements on each build, the build stamp among them) and `patches/r69_st.js` (the round's functions).
- `harness/`:
  - `insp69.js`, `insp69_page.js`: the inspector;
  - `tour69.js`: pictures along a course;
  - `spot69.js`: close-ups;
  - `probe69.js`: a course opened with a probe run in it (the probes are in `notes/probes/`);
  - `crew69.js`: `crew67` with switches set first;
  - `crew69trace.js`: one crew's run logged through a stretch.
  - Run as they are: round 67's `ride67.js`, `crew67.js`, `preset67.js`, `mp67.js`, `lib67.js`; round 66's
    `stagehash66.js`; round 52's `art52t.js`; round 46's `lib46.js`.
- `notes/`:
  - `stamps69.txt`;
  - `sheet69.py`: contact sheets;
  - `montage69.py`: before-and-after pictures;
  - `plotbend.py`: a bend's laid edges against the map's line;
  - `cmp69.py`: the inspector's table;
  - `t69_synthetic.js`: the hairpin rule on a made-up bend;
  - `fetchback69.sh` (with `unbr.js`): the live page, its compressed copies and the courses fetched back and compared;
    `fetchback69.txt`: what it found.
- `results/`: the runs above. `results/tries/` holds the runs of the two things left out, and runs on builds between.
- `pics/`: the three before-and-after pictures, and four contact sheets of round 68's courses.
