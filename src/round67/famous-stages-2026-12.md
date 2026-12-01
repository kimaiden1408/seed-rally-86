# Famous stages on Real roads, each starting where the real one does (round 67)

## Status

- **Live** (2 December 2026, about 07:40 KST), with round 66 together, as the user asked ("publish", 07:29).
- **Website**: commit `910a7f9` on `main`:
  - the round 66 and 67 sources fast-forwarded onto it, then the page (build `235C`) and its compressed copies;
  - `real/` with the 29 courses: 21 new, 5 changed (the Nordschleife, GP-Strecke, 24 Hours, Spa and Inje), Monaco,
    Turini and La Bollène unchanged;
  - the repository's README now describes them and credits the Rhineland-Palatinate survey.
- **Fetched back** from GitHub Pages and from the race server on Render, both by hash: `index.html` (`6f0805ca...`) and
  all 29 course files from each (`notes/fetchback67.txt`). Render's brotli and gzip copies of the page unpack to
  the same file. `server.js` unchanged.
- **Game artifact**: version `1796164785-67c9`. `index.html` (build `57F2`, `8603da0a...`) and the 29 gzipped course
  packs read back with the build's sha256; its other scripts and voices unchanged. The private test copy has the same
  build (version `1796163377-7b13`). Checked by hash only: no course was opened on the artifact's host itself.
- **Source and tests** are on `main` now too (source commit `4fdd884`). Builds: website `235C`, artifact `57F2` (on
  round 66's `1078` and `93C9`); stamps in `notes/stamps67.txt`.
- **Race Friends is at version 18**: a page still open on round 65 can't join these races until it is reloaded.
- **Real roads now has 29 courses of the game's own (21 new).** Each opens in 2 to 11 seconds from its pack, with no map
  fetched and nothing built.
- **Every course that has a real start line now starts on it.** Six of the eight older courses moved:

  | Course | How far its start moved |
  |---|---|
  | Nordschleife | 533 m along the lap, to T13's line |
  | GP-Strecke | 508 m |
  | 24 Hours | 418 m |
  | Spa | 371 m, to before La Source |
  | Inje | 551 m |
  | Monaco | 2.6 m |
- **The list is grouped by kind of course**: Rally, Rallycross, Touge, Hill climb, Circuits, and the player's own. It is
  in all seven languages.

## What was wrong

- **Few courses of the game's own.** Real roads had 8. Any other road had to be made on the map: the route found, the
  map and land heights fetched, then built, which takes minutes per course.
- **Circuits did not start on their start lines.** A circuit started at the first point picked on the map when it was
  made (rounds 46 to 58), wherever that was:
  - The Nordschleife started 533 m past T13's start/finish line, where the official laps are timed.
  - The GP-Strecke and the 24 Hours started 508 m and 418 m before the start/finish line.
  - Spa started on the run down from La Source, 371 m past its start line.
  - Inje started at a corner exit, 551 m past the line on its pit straight.
- **A circuit started past the bend at its first point.** The game rounds each corner of the map's line, and a circuit's
  laid line began where the rounding ended. Monaco therefore started 2.6 m past its mapped line.
- **Found while testing this round's courses** (each fixed before the round was done):
  - **Irohazaka started in a junction's 150-degree turn.** A car set down on the line faced the run-up's way, and both
    test drivers left the road at once.
  - **Irohazaka's finish was on a junction** where a sign post stood in the laid road, 4 m before the line.
  - **Transfăgărășan started inside a hairpin.**
  - **The course list had no styling until the map had been opened once.** Its rules came with the map. Without them
    each row was a plain centred button, with the name and details run together. This dates from round 46; with 29 rows
    it became hard to read.

## What changed

### The new courses

The "Start, finish" column says what each line is placed on, and how precisely.

**Rally**

| Course | Laid | Start, finish |
|---|---|---|
| Ouninpohja (Rally Finland), gravel | 32.97 km | The 2024 stage (SS13/SS16, 32.98 km). Start 12.70 km before the turn onto Okskulmantie; finish 32.98 km on. Placed from the published distances: about ±50 to 100 m. |
| El Cóndor – Copina (Rally Argentina), gravel | 16.34 km | Start where the stage's old road leaves RP34 at El Cóndor; finish 16.32 km on, the stage's published length. The junction is the stage's start; the line's exact place by it is not known. |

**Rallycross**

| Course | Lap | Start |
|---|---|---|
| Lydden Hill | 1.10 km | The map's start-finish node on Canterbury Straight. |
| Lohéac | 1.13 km | The map's "Ligne de Départ" node. |

**Touge** (no race starts here: the ends are named places on the road, chosen here)

| Course | Laid | From, to |
|---|---|---|
| Mount Haruna (Route 33) | 9.84 km | The Numanohara bus stop by Lake Haruna, down to Ikaho. |
| Mount Akagi (Route 4) | 8.59 km | Shinsakadaira, down to the Momohata bus stop. |
| Usui Pass (old Route 18) | 12.14 km | Sakamoto-juku, up to the pass. |
| Irohazaka (first road, downhill) | 5.71 km | 30 m below the top junction, to 30 m above the Umagaeshi junction. |
| Hakone Turnpike | 13.51 km | The Odawara toll gate, up to Taikanzan. |
| Tail of the Dragon (US 129) | 18.16 km | Deals Gap, to the Tabcat Creek bridge. |
| Stelvio Pass from Trafoi | 14.09 km | The uphill Trafoi village sign, to the top of the pass. |
| Transfăgărășan to Bâlea Lac | 13.01 km | The straight past the hairpin at Bâlea Cascadă, to the north portal of the Capra–Bâlea tunnel. |

**Hill climb**

| Course | Laid | Start, finish |
|---|---|---|
| Pikes Peak | 19.64 km | The start line at Mile 7, 2,862 m up, placed from the land's height there and a light line across the road in Esri's aerial picture: about ±30 m. Finish at the summit. |

**Circuits** (each on the map's start node, or the painted line where the map has none)

| Circuit | Lap |
|---|---|
| Silverstone (Grand Prix circuit) | 5.89 km |
| Brands Hatch (Grand Prix circuit) | 3.90 km |
| Mount Panorama, Bathurst | 6.20 km |
| Imola | 4.91 km |
| Monza | 5.76 km |
| Zandvoort | 4.26 km |
| Spielberg (Grand Prix circuit) | 4.30 km |
| Interlagos | 4.31 km |

- **Monza's line is not on the map.** It was read from Esri's aerial picture: a solid line across the track just past
  the footbridge, with the grid's slots behind it.
- **Spielberg is named for the town**, not for the circuit's sponsor.
- **Each course's kind, country and surface are listed with it.** The surface is the one the game lays, which comes
  from the map's tags.

### Start lines

- **A circuit's start is moved round its lap without rebuilding it** (`rotloop.py`). Everything that runs along the
  line moves with it:
  - the line's points and the way of each stretch;
  - where side roads meet it;
  - its heights every 2 m and cross-fall every 4 m;
  - its waypoints, and the course code made from them.

  The line gets a new first point exactly where the real line crosses it. Everything else in a pack is in the course's
  own metres and stays as it is: the T13 survey, the buildings, the barriers.
- **Where each older course now starts:**
  - **Nordschleife**: T13's start/finish line. The Nürburgring defines this line as the one for record laps. Its place
    comes from round 58's survey of T13 (an aerial photo at 20 cm). The laid start is 1.4 cm from the painted line.
  - **GP-Strecke and 24 Hours**: the map's start-finish node on the GP straight.
  - **Monaco**: unchanged in the pack; its laid start is now on its mapped line (see the next point).
  - **Spa**: the map has no line here; its only start-finish node is on the karting track. Bing's aerial picture shows
    four lines across the pit straight. The Formula One grid's slots are painted every 16 m on each side, staggered by
    8 m, and they end 2 m behind the third line, 345.7 m on from the Bus Stop end. That line is the start.
  - **Inje**: the map has no line either. Bing's picture of the pit straight (blurry here, and with no closer zoom) shows
    one white line across the whole track, beside the pit building. That line is the start.
- **A circuit's laid line now begins at its first point.** Where the map's line bends there, it begins at the middle of
  the bend's rounding, the laid line's nearest place to that point. Before, it began where the rounding ended. This moved
  Monaco 2.6 m back onto its line. Laps are as long as before.
- **A point-to-point course's start or finish can be moved along its own line** (`p2pstart.py`). Irohazaka's start was
  moved 30 m on, out of the junction's turn, and its finish 30 m back, off the junction. Transfăgărășan's start was moved
  50 m on, out of the hairpin.
- **A circuit's best time goes on a new board.** A board is keyed by the course's code, which comes from its waypoints.
  Times set from the old starts stay on the old boards.

### The menu, Race Friends, words

- **The Real roads list**:
  - A row of kinds above the list: All, Rally, Rallycross, Touge, Hill climb, Circuits, Yours. The choice is kept.
  - Under "All", each kind's courses come under their own heading, with the player's own first.
  - Each of the game's courses shows its country and surface.
  - The list's own styling is now in the page's stylesheet.
- **Race Friends**:
  - The host's list of courses is in the same groups.
  - The race version is now 18. A page of round 66 lays the Nürburgring's courses from different starts, so it cannot
    race a page of round 67.
- **Words**: 51 new texts in Korean, Japanese, Chinese, Spanish, French and German:
  - the courses' names, including the five older ones that had none;
  - the kinds of course, the countries, and the surface "tarmac and gravel".
- **The artifact's course packs are gzipped.** The page reads either form. This makes the 29 packs 35 MB instead of
  60 MB.

## Tests

All on this machine, in headless Chrome with software rendering. The tests ran on the round's builds as they stood:

| Build | What differs from the next one | What ran on it |
|---|---|---|
| `806D` | Irohazaka's and Transfăgărășan's packs, and their lengths in the list | the crews and the careful driver, the latter with the two moved packs |
| `7052` / `5EF7` | only the list's styling | the opening tests, Race Friends, and the crews on the moved and remaining courses |
| `235C` / `57F2` (final) | — | the seeded stages, the menu pictures, and the test copy's hashes |

- **Every course opened as the menu opens it** (`preset67`), with no server but the page's own reachable:
  - All 29 opened: median 3.8 s, slowest 10.8 s (Ouninpohja and the 24 Hours).
  - No request left the page, and there were no errors.
  - The artifact build, from its gzipped packs, laid every course identically: the same starts, finishes, lengths and
    surfaces.
- **Each laid start against its target:**
  - Circuits: within 0.01 to 0.15 m of the mapped node. The exceptions are Lohéac (0.96 m), Monza (0.71 m, against the
    point read from the picture) and the Nordschleife (0.44 m across the road, 1.4 cm along it from the painted line).
  - Point-to-point starts and finishes: within 0.05 to 1.26 m of their points. The laid points are 2 m apart.
  - Pikes Peak: 6.7 m from the estimate read from the picture, which is itself only good to about ±30 m.
- **The map's start nodes against the painted lines in Bing's aerial picture** (`sfimg.py`; the nearest full-width line
  across the track, + ahead along the lap):

  | Circuit | Line |
  |---|---|
  | Zandvoort | +0.08 m |
  | Spielberg | +0.07 m |
  | Interlagos | −0.35 m |
  | Imola | −0.38 m |
  | Monza | −0.39 m |
  | Lydden | +0.53 m |
  | Monaco | +0.71 m |
  | Silverstone | +1.08 m |
  | GP-Strecke | −1.21 m |
  | Bathurst | +1.28 m |
  | Brands Hatch | +2.24 m |

  Lohéac shows no line. The starts were left on the map's nodes: the picture's own registration is only good to a metre
  or two.
- **A careful test driver over every new point-to-point course** (`ride67`):
  - It drives the road's middle, looking 4 m ahead, at no more than 40 km/h and 2 m/s² across. Damage was on.
  - All 11 courses were driven to the finish with no hit and no damage to tyres or suspension.
  - Ouninpohja and El Cóndor had 6 s and 9 s in the air over their crests.
  - Round 49's steady driver looks 8 m ahead. It cut Stelvio's and Irohazaka's hairpins into their inside walls, which is
    why the careful driver was made.
- **The rival crews' driver** (pace 0.9, one run each, damage on, circuits for one lap):
  - **15 of the 16 circuits finished (all but Monaco)**: Lydden 44.5 s, Lohéac 68.1, Brands Hatch 121.5, Inje 133.3,
    Interlagos 135.8, Zandvoort 141.1, Imola 144.9, Monza 147.7, Spielberg 158.1, GP 163.1, Silverstone 176.2, Spa
    200.3, Bathurst 223.8 (a spin and roll at 3.35 km, then on), Nordschleife 572.4, 24 Hours 707.6.
  - Monaco went out at 2.0 km, as it has since round 51.
  - **Three point-to-point courses finished**: El Cóndor (1,041 s), Irohazaka (377 s) and Transfăgărășan (597 s).
  - **The other eight went out**:

    | Course | Where |
    |---|---|
    | Ouninpohja | engine, 6.9 km (after rolls) |
    | Pikes Peak | 3.8 km |
    | Haruna | 5.4 km |
    | Akagi | 7.3 km |
    | Usui | 6.5 km |
    | Hakone | 4.9 km |
    | Dragon | suspension, 15.7 km |
    | Stelvio | 2.7 km |
- **Race Friends** (`mp67`, two pages in two browsers and a race server run here):
  - The host's list had five groups: Rally 4, Rallycross 2, Touge 8, Hill climb 1, Circuits 14.
  - Transfăgărășan was laid identically on both pages (`81ba54e6`); both drivers got the start and drove.
  - Silverstone, 5 laps: the same (`bb7035f3`).
  - No page errors.
- **The seeded stages are unchanged** on both builds:
  - `fa8afef7b331` with round 66's air switched off;
  - `890ffbd78ac8` with it on, as round 66.
- **Round 66's courses as laid** (`oldlay67`):
  - Turini and Bollène hash exactly as before.
  - The others start where described above. Their laps' lengths and point counts are unchanged.
- **Pictures** (`pics/`):
  - the menu: all kinds in English, touge, circuits in Korean, rally in Japanese;
  - the car on the start at Spa, the Nordschleife (T13), Stelvio and Pikes Peak.

## Limits, plainly

- **Touge roads have no start lines.** Their ends are named places chosen here: a village sign, a bus stop, a toll gate,
  a pass's top, a tunnel portal. Irohazaka's and Transfăgărășan's were moved 30 to 50 m off a junction and a hairpin so
  that a car starts on the road.
- **Rally starts come from published distances.** Ouninpohja is about ±50 to 100 m. El Cóndor starts at the RP34
  junction; the exact place of its line by the junction is not known.
- **Pikes Peak's start is ±30 m.** The map's road measures 19.64 km laid against the official 19.99 km: its line cuts
  the hairpins a little.
- **Spa's and Inje's starts come from aerial pictures alone.**
  - Spa's is the line in front of the Formula One grid.
  - Inje's is the only full-width line seen on its pit straight. Superrace's 2025 map lists a separate start line and
    finish/control line, so it is not certain which of the two this is.
  - Both are good to about a metre where the picture is right.
- **Laps are timed at the start line.** Where a circuit's finish line is elsewhere, it is not modelled. The map's
  finish nodes lie, along the lap from the start:

  | Circuit | Finish line |
  |---|---|
  | Silverstone | 151 m before |
  | Bathurst | 151 m before |
  | Imola | 217 m before |
  | Zandvoort | 55 m before |
  | Interlagos | 60 m before |
  | Spielberg | 120 m before |
  | Lohéac | 50 m after |

  Spa and Inje have finish lines too; they were not identified.
- **Laps are the map's lines.** Against published figures:
  - Nordschleife 20.77 km against 20.832 km;
  - Spa 7.00 km against 7.004 km;
  - Inje 3.95 km against 3.908 km.
- **The rival crews' driver cannot yet run most mountain roads.** It goes off on eight of the eleven new
  point-to-point courses, as it does at Monaco. The roads themselves were driven to the end without a hit by the careful
  test driver. Rival times on those stages will mostly be retirements until the crews' driver is taught hairpins and
  long descents.
- **Lydden is laid all tarmac.** The map gives no surface for its loose sections.
- **Dropped from the planned list:**

  | Dropped | Why |
  |---|---|
  | Fafe, Vargåsen, Isegami, Hell's Gate, Whaanga Coast | their routes or starts could not be placed reliably from the map and published distances. Whaanga missed by up to 2 km. |
  | Höljes, Montalegre, Hell (rallycross) | no mapped line, and aerial pictures too poor to read one |
  | Mettet, Trois-Rivières | the mapped lines are on their road circuits, not the rallycross layouts |
  | Suzuka, Fuji, Tsukuba, Laguna Seca | no mapped line, and no aerial picture sharp enough here |
- **Pack sizes.** The website's packs total 60 MB (19 MB before). Each is fetched only when its course is opened. The
  host compresses them on the way: Ouninpohja's 6.3 MB becomes about 3.7 MB.
- **Aerial pictures** (Esri, Bing) were only looked at, to read lines. Nothing of them is in the game or the repository.
- **One run per test.** The crews' times are one seed each; the careful driver is one run per course.

## Sources

- Rally Finland 2024, Ouninpohja 1 and 2, 32.98 km: https://rally-base.com/2024/secto-rally-finland-2024/?ssId=8380 and
  https://pistik.net/ralli/tulemused/2024/etapp/9/sessioon/vaheseis/4282
- Ouninpohja's route, the turn onto Okskulmantie at 12.7 km:
  https://rallyjournal.com/legendary-ouninpohja-returns-to-rally-finland-do-you-remember-these-dramatic-moments
- El Cóndor – Copina, 16.32 km (Rally Argentina 2016, 2017):
  https://www.ewrc-results.com/results/27493-ypf-rally-argentina-2016/?s=108932 and
  https://ewrc-results.com/results/36016-ypf-rally-argentina-2017/?s=134210
- Pikes Peak course (start at Mile 7, 12.42 miles, 156 turns): https://www.wikipedia.org/wiki/PPIHC and
  https://crimsonconnect.du.edu/dutar/the-climb/
- The Nordschleife's official start/finish line in T13, 20.832 km: https://mobile.nuerburgring.de/info/nuerburgring/records?locale=en
- Spa's start/finish line moved to before La Source:
  https://www.motorsportmagazine.com/articles/single-seaters/f1/spa-circuit-how-safety-and-speed-shaped-an-f1-classic
- Spa, 7.004 km: https://www.24hseries.com/circuits/circuit-de-spa-francorchamps
- Inje Speedium, start line and finish/control line (Superrace 2025 map):
  https://app-cdn.sportity.com/297f0280-96a3-4b63-822b-a90d26eba5e7/368895c6-fd38-49a7-b206-22d23afc1b6b_2025%206R%20인제스피디움%20서킷맵%20v1.0.pdf
- Inje Speedium, 3.908 km: https://www.wikipedia.org/wiki/Inje_Speedium
- Map data © OpenStreetMap contributors (ODbL); heights from Mapterhorn and AWS Terrain Tiles; aerial pictures (Esri
  World Imagery, Bing) viewed only.

## Files

- `build67.sh`: both builds from round 66's, with the 29 packs.
- `patches/r67.py`, `patches/r67_i18n.js`: the page's changes, and the new words.
- `notes/`:
  - `starts.md`: each start and finish and what it rests on;
  - `stamps67.txt`: the builds' and packs' hashes;
  - `fetchback67.txt`, `live_art_files.txt`: the live copies' hashes, as fetched back and as the artifact lists them;
  - `wp/`: the waypoints each pack was built from;
  - the tools:

    | Tool | What it does |
    |---|---|
    | `rotloop.py` | turns a circuit's start |
    | `p2pstart.py` | moves a stage's start or finish |
    | `packinfo.py`, `packinfo_lib.py` | read a pack (the game's frame and course code, in Python) |
    | `stripes.py`, `stripes_lib.py`, `sfimg.py` | find painted lines in aerial pictures |
    | `ovp.py`, `roads.py`, `circuits.py`, `wpcut.py`, `img.py` and the rest | research |
    | `queue.sh` | the build queue |
- `harness/`:
  - `plan67.js`, `pack67.js`, `lib67.js`: building packs;
  - `preset67.js`, `oldlay67.js`: opening and laying courses;
  - `ride67.js`: the careful driver;
  - `crew67.js`: the rival crews;
  - `mp67.js`: Race Friends;
  - `pics67.js`: the pictures.
- `results/`, `pics/`: the runs above.
