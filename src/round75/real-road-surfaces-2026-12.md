# Real road surfaces: the road read from the survey, its temperature, its mapped surface, its loose gravel (round 75)

## Status

- **Live** since 6 December 2026 (the artifact about 16:20 KST, the website about 16:25), as the user asked ("Publish
  both", 15:51), with rounds 70 to 74, which had not been published.
- **Game artifact**: version `1796541646-b276`, build `2A7D`. Its page, all 29 course files and the four scripts the
  page loads were read back by hash and match the tested build (`results/artlive75.txt`). 25 course files changed (17
  by rounds 70 to 74, 21 by this round). The private test copy has the same build (version `1796536205-405c`).
- **Website**: build `843D`, `index.html` 8,656,075 bytes, sha256 `39f753f0...`, with its compressed copies and the 25
  changed course files: commit `087c39d` on `main`. `server.js` unchanged.
  - **Fetched back** from GitHub Pages and from the race server on Render (`notes/fetchback75.sh`,
    `results/fetchback75.txt`): the page from both, Render's brotli and gzip copies unpacked, and all 29 course files
    from each, all identical to the build's by hash.
  - **How it was made.** Rounds 70 to 74 never reached GitHub. Their source and their website builds stayed on the
    machine of the chat that made them, which this chat can't reach.
  - So the website page was made from what is here (`build75site.sh`): the artifact's own changes from round 69 to
    round 75 (the live artifact's round 69 page against `2A7D`) carried onto the website's round 69 page (`B50F`) by a
    three-way merge. The only conflict was the build stamp.
  - The two pages then differ in the same 28 places, with the same text, as round 69's two pages did, the stamp aside
    (`notes/sitecheck75.py`). So the website page is round 75's artifact page with the website's own parts, as each
    round's two builds have always been.
  - Every round from 70 to 74 patched both builds with the same replacements, and none changed the race server.
- **Source and tests**: `src/round75/` on `main`. Rounds 70 to 74's source is not in the repository: it is still only on
  that other machine.
- **Seeded stages**: with this round's physics switched off they hash as round 74's (`fa8afef7b331` with round 66's air
  off, `890ffbd78ac8` with it on), on both builds. Switched on, the hash's own drive comes out the same
  (`890ffbd78ac8`): it has no tyres to warm and leaves the road early.
- **Race Friends is at version 24**: a page still on round 69 (the last one live) must be reloaded to race. The website
  and the artifact race each other.
- **The artifact can't be opened by people outside your organization.** This publish came back with the warning that
  people invited from outside the organization get an error in place of the game, because its page "can't be
  reviewed". The reason isn't recorded. It is not the known ones: the page has one `data:` address, no media in a
  format that can't be reviewed and no page held in an attribute, and round 69's page is the same in every one of
  these. So round 69's page was very likely refused too, but that can't be checked from here. People in the
  organization are not affected, and the website is open to everyone.
- **The artifact is in English only, as before.** Its page has carried an empty main language table (a stub left in
  place of a line too long to fetch) since well before round 69. The website has the table and shows all seven
  languages. Found while checking this round's texts; not changed in this publish.

The request, 6 Dec 2026 (12:42 KST): "Implement real road surfaces detailed which every real life roads should be 1:1
accurate with photogrammetry, LIDAR, etc. Every surfaces physics should be implemented accurately with road conditions,
temperatures, every gravel simulated accurately."

The reading taken:

- **"1:1 with photogrammetry, lidar"**: read each real road's own surface from the finest public survey there is of
  it, instead of from a coarse land model smoothed over. That is done for heights and crossfall, where a survey shows
  the road. It is not a laser scan of the road: no public data has a road's bumps, patches and cracks (see Limits).
- **"Road conditions, temperatures"**: the game had wet, standing water, snow, ice, dirt and loose stones, but only the
  air's temperature. The road now has its own.
- **"Every gravel"**: the loose stones as a layer the tyres move, and a loose road's make-up taken from what the map
  says it is. Not each stone as a body: see Limits.

## What was wrong

- **A real road's heights were the land model's, smoothed until nothing of the road was left.** A course's heights
  were read on the map's line from zoom-14 tiles (3 to 5 m a pixel). At that size a reading on a narrow road takes in
  the cut and the bank beside it, so the line was laid as a road builder's grade line, smoothing over 60 to 300 m.
  - Every crest, dip and compression shorter than that was lost, and the model's own errors came through as long false
    humps: on the Col de Turini a 2.4 m hump over 120 m where the road is even (`pics/turini_7000.png`).
  - Crossfall read the same way was the hillside's: on Turini its median was 18 %.
- **The surveys go much finer than the game read them.** Mapterhorn's tiles hold national lidar and photogrammetry
  to zoom 15, 16 or 17 (1.1, 0.75 to 1 and 0.4 m a pixel) on 21 of the 29 courses.
- **Along a rounded corner the heights were looked up in the wrong place.** The laid line rounds the map's corners
  with long arcs. Every point of such an arc was taken to lie on the run after the corner, so a whole arc read one
  height and then stepped: up to 66 m out of place on Turini.
- **The road had no temperature of its own.** Tyres, ice and drying all went by the air.
- **The map's surface was read as four kinds.** Chip seal, paving stones, cobbles and a road's concrete were tarmac,
  the game's stone or its tank-polished concrete. A steel deck was tarmac; a timber one too.
- **Loose gravel stayed where the stage was dressed**, however many tyres had passed.

## What changed

### 1. The road read from the survey (`r75Survey`)

For each course, every 2 m along the map's line:

- **The section across the road** is read from the finest tile the survey has there: heights every half metre, out to
  8 m either side.
- **The road is found in it**: the flattest, most even stretch as wide as the carriageway, up to 3 m either side of
  the map's line. A straight line is fitted across each place the road could be. The place found is kept steady along
  the road (the median over 50 m).
- **What is kept**: the height at the road's middle, the fall across it, how far off the map's line it was found, and
  how even the section is (median 6 to 9 cm at zoom 16 and 17, the tiles' own height steps being 3 and 1.6 cm).
- **What is left out**, so that only road is kept:
  - bridges and tunnels, and 6 m past their mapped ends;
  - a section that falls across more than a road does (12 %; 30 % on a circuit);
  - on steep land, a section with no bench: where it falls across more than four tenths as steeply as the land beside
    it, the survey is too coarse to show the road;
  - on gentler land the height is kept, but a crossfall that goes the hillside's way at half its slope is not;
  - steps of more than 30 % between stations (a bridge the map does not have, taken out of the ground);
  - 25 m either side of where a mapped tunnel or a lower way crosses under the road;
  - the shoulders of every gap, where the ground falls away before the map's structure begins;
  - stretches of under 50 m on their own.

### 2. The road laid through it (`rwHeights`, `rwBankRaw`)

- **Heights**: where the survey was read, the line is laid through it down to waves of about 14 m (21 m at zoom 15),
  eased over 10 m instead of 40. It may be 4 % steeper than its road's class allows and its crests and hollows as
  tight as 40 m.
- **Between stretches of survey**: a gap of under 80 m is spanned from its two ends. A longer one keeps the coarse
  heights, moved to meet the survey at each end.
- **Crossfall**: taken as measured, to 12 % on a road and 25 % on a circuit.
- **Each laid point is looked up where it lies nearest the map's line**, following on from the point before (`r75Al`).
- **The generator's long swells** (23 m waves) are cut to 35 % where the survey was read. Shorter roughness is as before.
- **A player's own course**: the builder reads the survey the same way at zoom 16, as a new step ("Reading the road
  from the survey"). Measured on a 3.3 km course: the step took 8 s, and all the course's height tiles together came to 4 MB.

What each course got:

| Course | Zoom | m a pixel | Road read | Steepest, % (before → now) | Detail under 62 m, cm | Crests and dips under 150 m | Laid off the survey, rms cm |
|---|---|---|---|---|---|---|---|
| Col de Turini | 17 | 0.43 | 81 % | 11.6 → 15.1 | 6.4 → 8.0 | 17 | 13.4 |
| La Bollène | 17 | 0.43 | 62 % | 11.4 → 15.1 | 10.2 → 12.3 | 26 | not measured |
| Monaco | 17 | 0.43 | 80 % | 9.4 → 9.5 | 7.7 → 9.2 | 12 | 0.8 |
| Stelvio | 17 | 0.41 | 29 % | 14.0 → 13.6 | 4.8 → 6.5 | 10 | 1.8 |
| Spa | 17 | 0.38 | 94 % | 15.2 → 15.3 | 6.3 → 5.0 | 9 | 0.5 |
| Lohéac | 17 | 0.40 | 100 % | 2.7 → 3.7 | 6.6 → 9.5 | 0 | 0.4 |
| Lydden Hill | 16 | 0.75 | 100 % | 13.0 → 14.2 | 18.7 → 20.2 | 20 | 0.5 |
| Brands Hatch | 16 | 0.75 | 96 % | 16.9 → 17.2 | 14.5 → 14.1 | 15 | 0.4 |
| Silverstone | 16 | 0.73 | 99 % | 3.9 → 4.1 | 2.9 → 2.3 | 0 | 0.2 |
| Spielberg | 16 | 0.81 | 94 % | 13.3 → 12.2 | 9.0 → 6.0 | 12 | 0.3 |
| GP-Strecke | 16 | 0.76 | 91 % | 9.8 → 10.4 | 8.0 → 8.0 | 6 | 0.3 |
| Nordschleife | 16 | 0.76 | 97 % | 15.4 → 15.7 | 10.7 → 10.0 | 11 | 0.8 |
| 24 Hours | 16 | 0.76 | 96 % | 15.5 → 15.7 | 10.1 → 9.8 | 11 | 0.5 |
| Haruna | 16 | 0.96 | 98 % | 8.3 → 9.9 | 3.6 → 5.6 | 0 | 1.3 |
| Akagi | 16 | 0.96 | 46 % | 10.9 → 15.1 | 4.1 → 7.5 | 10 | 2.4 |
| Usui | 16 | 0.96 | 82 % | 7.8 → 9.8 | 2.6 → 7.6 | 0 | 1.7 |
| Irohazaka | 16 | 0.96 | 58 % | 9.1 → 13.9 | 2.6 → 8.8 | 20 | 30.4 |
| Hakone Turnpike | 16 | 0.98 | 92 % | 15.5 → 12.3 | 9.2 → 6.6 | 0 | 1.1 |
| Tail of the Dragon | 16 | 0.97 | 89 % | 7.0 → 8.4 | 3.4 → 6.7 | 2 | 0.9 |
| Pikes Peak | 16 | 0.93 | 51 % | 14.0 → 17.3 | 11.0 → 12.8 | 51 | 4.5 |
| Ouninpohja | 15 | 1.13 | 86 % | 17.5 → 21.1 | 17.8 → 26.4 | 345 | 2.8 |

- "Road read" is the share of the map's line where the survey shows the road. The rest is laid as before.
- "Detail" is what is left of the laid heights under their mean over 62 m.
- "Laid off the survey" compares the laid road with the survey's reading at every laid point off bridges. Turini's and
  Irohazaka's figures are raised by readings beside bridges and under viaducts that the laying rightly ignores.
- **No fine tiles**, so laid exactly as before: Zandvoort and Monza (zoom 14 only), Bathurst, Imola, Inje, Interlagos,
  Transfăgărășan and El Cóndor (the 30 m global model).

### 3. The road's temperature (`RT75`)

The surface's balance, with the sun's place an hour earlier:

- `T_road = T_air + (a S - E) / h`
  - `S`: the sun on a level road, 1000 sin(el)^1.15 W/m² under a clear sky, less under cloud by Kasten and Czeplak's
    1 − 0.75 c^3.4 [1]; none in the shade (each point's share: the hillside's and the woods', as the layers have it).
  - `a`: what the surface takes of it: asphalt 0.9, concrete 0.65, setts 0.75, gravel 0.7, snow and ice 0.25 (est.).
  - `E`: 70 W/m² lost to a clear sky, a fifth of that under full cloud (est.).
  - `h`: 22 + 4 v W/m² K: the air, the surface's own radiation and the ground under it (est.).
  - A soaked road gives 65 % of the sun's heat to drying (est.).
- A tunnel's road is at the day's mean air. A bridge loses 1.6 times as much to the night sky. Snow and ice never pass
  0.5 °C.

What it gives (`results/temp75.txt`):

| Stage | Weather | 05:00 | 12:30 | 15:00 | 23:00 |
|---|---|---|---|---|---|
| Country lanes, tarmac, August, 50° N | clear | air 14, road 12 | air 24, road 35 (20 in shade to 44 in the open) | 25, 35 | 16, 14 |
| | overcast | 15, 14 | 19, 22 | 19, 22 | 16, 15 |
| Fast forest, gravel, August, 62° N | clear | 11, 9 | 19, 27 (17 to 37) | 20, 28 | 13, 10 |
| Snow forest, February, 60° N | clear | −14, −17 | −5, −6 | −4, −5 | −12, −15 |

- Measured roads for comparison: asphalt reaches 60 °C and more in summer sun in Japan [2]; 56 °C in asphalt and 52 °C in
  concrete 25 mm down on a 31 °C day in Minnesota [3]. The model gives asphalt 53 °C at 30 °C air, sun at 60°, light
  wind.

What follows from it:

- **Tyres**: four tenths of what a tyre on the ground gives off goes to the road, at the road's temperature (est.).
  Over a lap of Spa by the test driver (`results/tyre75.txt`):

  | Conditions | Air | Road | Front tyres, before → now |
  |---|---|---|---|
  | Clear, 13:30 | 24.5 °C | 39.1 °C | 75.7 → 80.0 °C |
  | Overcast, 13:30 | 19.2 °C | 23.4 °C | 70.2 → 71.4 °C |
  | Clear, 23:00 | 16.0 °C | 13.7 °C | 63.5 → 62.9 °C |

- **Ice**: its grip goes by the road's temperature, not the air's. Black ice forms where the road is below freezing:
  in the shade and on bridges first, under a clear night sky while the air is still above zero.
- **Drying**: a wet road dries by its own warmth in the sun.
- **The menu** shows it: "Road surface about 35 °C." in the stage's conditions, in all seven languages.

### 4. A real road's surface as the map has it (`S75`)

Braking from 108 km/h on Silverstone's straight given each surface (`results/kind75.txt`):

| The map's surface | Laid as | Dry, g | Wet, g |
|---|---|---|---|
| asphalt | tarmac | 1.23 | 0.86 |
| chipseal | tarmac, coarser | 1.19 | 0.86 |
| concrete (a road's) | concrete that keeps its grip wet | 1.13 | 0.80 |
| (the game's own concrete: an army range's) | unchanged | 1.13 | 0.72 |
| paving_stones | stone, even and gritty | 1.07 | 0.75 |
| sett | the game's stone | 1.03 | 0.69 |
| cobblestone | stone, rounded and rough | 0.96 | 0.62 |
| unhewn_cobblestone | rougher still | 0.93 | 0.60 |
| wood | the game's steel, a little better | 0.74 | 0.45 |
| metal | the game's steel | 0.70 | 0.41 |

- **Concrete plates** get their joints. **Smoothness** scales the road's unevenness: excellent 0.55, good 0.8,
  intermediate 1.25, bad 1.8, very bad 2.5 (est.; each ISO 8608 class doubles it).
- **Loose roads** take their make-up from the map: compacted (little loose, a hard base), fine gravel, pebbles (round
  stones that roll), dirt, earth and ground (soil: hard when dry, mud when wet), sand, clay. A track's grade stands in
  where it has no surface.
- **Plain "gravel" and "unpaved" keep the country's own make-up**: the map uses the same word for Finland's hard, fast
  roads as for ballast.
- **On the game's courses** this changes: Lohéac's unpaved 61 % (dirt: packed earth, not a gravel road), a timber
  bridge on El Cóndor, and the unevenness of the Stelvio and Hakone (excellent) and Transfăgărășan (intermediate, good).
  The other courses' ways are plain asphalt or untagged.

### 5. The loose gravel, moved by the tyres (`GS75`)

- Each tyre, for each metre it rolls on a gravel road, moves 4 % of the loose cover under it, and up to 50 % more by how
  far it slides (est.). What it moves leaves its track (the hard base shows through) and lies beside it: nothing is lost.
- So the line cleans lap by lap, on the way back of a there-and-back, and under the rear tyres after the fronts.
- Measured on a seeded gravel stage, three passes of one car over 1.5 km (`results/sweep75.txt`): loose cover in the
  wheel tracks 23.4 % → 22.1 → 20.7 → 19.8 %; bare base 59.2 → 62.1 %. A new run puts the road back as dressed.
- The road is repainted where it was swept.

## Tests

All on this machine, in headless Chrome with software rendering, on the final build unless said.

- **Seeded stages** (`stagehash75`): as in Status.
- **All 29 courses open from the menu** (`probe69` with `pr_open`): 29 of 29, no errors. Each shows its road temperature.
- **The careful driver** (40 km/h at most, 2 m/s² across, damage on; `p_ride`): 28 courses driven to the finish (the 24
  Hours not run). One light touch on Turini, no damage anywhere. Stelvio 1,513.9 s (round 69: 1,518.2), the Dragon
  1,831.5 (1,808.4), Ouninpohja 3,080.0 (3,060.2).
- **Rival crews** (pace 0.9, seeds 1 and 2, with the survey and without; `p_crew`). Finished of two:

  | Course | With | Without |
  |---|---|---|
  | La Bollène | 1 (372.8 s) | 1 (336.2 s) |
  | Turini | 1 (814.7 s) | 2 (794.0, 800.1 s) |
  | Irohazaka | 1 | 0 |
  | Akagi | 2 (409.5, 408.4 s) | 2 (415.4, 426.3 s) |
  | Haruna | 0 | 0 |
  | Usui | 1 | 0 |

  | Hakone | 0 | 0 |
  | Stelvio | 2 (913.1, 911.6 s) | 2 (914.2, 912.2 s) |
  | Tail of the Dragon | 1 (1,102.8 s) | 0 |
  | Pikes Peak | 0 (both out at 10.1 km, suspension) | 1 (1,075.4 s) |
  | Spa, one lap | 2 (635.2, 637.2 s) | 2 (635.2, 637.3 s) |
  | Nordschleife | 2 (572.1, 573.2 s) | 2 (572.4, 573.6 s) |
  | Ouninpohja | 0 | 0 |

  - **Overall**: 13 of 26 runs finished with the survey, 12 of 26 without (`results/crew75.txt`).
  - Two runs each say little: single runs vary by where a crew happens to go off.
  - **Pikes Peak is the exception**: both crews broke their suspension at the same place, 10.1 km in, which neither
    did without the survey. That place was not looked into.
- **The artifact offline** (`art52t`): booted as `2A7D`, Race Friends 24; Monaco opened, reopened from the address,
  driven at night in rain, replay opened and closed. No errors, no request left the page.
- **The builder** (`pack75`): La Bollène there and back built from the live map on this build. It read the survey at
  zoom 16 (64 % of the line) and kept it in the course.
- **The new texts**: both read in Korean, Japanese, Chinese, Spanish, French and German from the added-texts table.
- **The website build** (`843D`), before publishing:
  - seeded stages: `fa8afef7b331` and `890ffbd78ac8`, as the artifact build;
  - all 29 courses opened from the menu, with the same lengths, survey shares and road temperatures as the artifact
    build, and no errors (`results/open75_site.txt`);
  - its languages: Korean, Japanese and German show this round's texts and round 71's (`probes/p_lang.js`);
  - Race Friends (`mp67`): a race server run here from `server.js`, two pages in two browsers. Turini and Spa (5 laps)
    were laid identically on both pages, both drivers got the start and drove, no page errors
    (`results/mp75_site.json`).

## Limits, plainly

- **This is not a laser-scanned road.** An airborne survey's ground model is a metre or half a metre a pixel and
  good to a few centimetres. It gives a road's crests, dips, compressions and crossfall from about 14 m of wavelength
  up. Bumps, patches, ruts, cracks and joints are below what it can see and stay the generator's. The scans racing
  sims use are made by driving a scanner round a circuit, and none is public for these roads.
- **Eight courses have no fine survey** and are as they were. Zandvoort has a half-metre national model (AHN) that
  Mapterhorn's tiles do not carry at that zoom; reading it directly is not done.
- **Where a survey is coarse the road is not read**: 71 % of the Stelvio, 54 % of Akagi, 49 % of Pikes Peak, 42 % of
  Irohazaka. Those stretches are the coarse model's, tied to the survey at their ends.
- **Pikes Peak is the weakest result.** It is laid steeper than it is: 17.3 % at its worst against a real road of about
  10.5 % (before: 14.0 %). Both rival crews broke their suspension 10.1 km in, where they did not before.
  Turini's 15.1 % at one place is also over the road's own (about 12 %).
- **The road's line is not moved.** The survey often finds the road a metre or more off the map's line (La Bollène and
  Irohazaka most). The heights are the road's, but the laid line stays the map's, and its long rounded corners can
  lie metres inside the real ones.
- **Whether a zoom-16 tile holds metre data or coarser data spread out** is the survey's matter, not shown in the
  tile. The bench test catches it on steep land; on gentle land it cannot.
- **The temperature is a steady balance**, not a history: no heat stored through the day beyond the hour's lag, no
  rubber laid down, no asphalt bleeding. Its constants are estimates set against two published readings.
- **Hot asphalt does not grip differently of itself.** Only the tyre's own temperature changes.
- **Mapped surfaces look as their base kind**: cobbles are drawn as setts, chip seal and a steel deck as tarmac, dirt
  as gravel.
- **The rival crews' pace does not know the mapped surfaces' grip**: their planning reads the base kind.
- **Gravel is a layer, not stones.** A metre of gravel road has some hundred thousand stones; simulating each is not
  possible on a phone, nor on any machine in real time. The stones big enough to see and hit were bodies already.
- **Only cars this page drives sweep the road.** In Race Friends the other drivers' cars do not sweep yours. Ruts do
  not deepen. A flashback does not put swept stones back.
- **Not run**: a graphics card; a phone; Race Friends (two pages and a server); the crews on the circuits other than Spa and the Nordschleife; the builder on a long course; any course opened on the artifact's own host.
- **Frame cost was not measured.** No mesh, material or texture was added.

## Sources

1. Kasten and Czeplak's cloud factor, as used for forecasts: 1 − 0.75 n^3.4.
   https://cisa.sc.edu/Pubs_Presentations_Posters/Reports/2020_Clark%20and%20Konrad_WBGT%20Assessment.pdf
2. Asphalt reaching 60 °C and more in summer in Japan: https://ntnu.no/ojs/index.php/BCRRA/article/download/3259/3142
3. MnROAD: 56.2 °C in asphalt and 51.5 °C in concrete one inch down at 88.7 °F air:
   https://sll.dot.state.mn.us/research/pdf/2001MRRDOC013.pdf
4. Mapterhorn (national lidar and photogrammetry in terrain tiles) and its sources: https://mapterhorn.com/attribution ,
   https://nlnet.nl/project/Mapterhorn/
5. Map data © OpenStreetMap contributors (ODbL); the map's surface and smoothness values:
   https://wiki.openstreetmap.org/wiki/Key:surface , https://wiki.openstreetmap.org/wiki/Key:smoothness
6. The game's own earlier rounds: `real-roads-2026-11.md` (round 46), `real-circuits-2026-11.md` (round 49: measured
   crossfall), `props-roads-assists-2026-11.md` (ISO 8608 roughness), `tyre-physics-2026-11.md`.

## Files

`src/round75/`:

- `build75.sh`: the artifact build from round 74's. `build75site.sh`: the website build (see Status).
- `patches/r75.py` (37 replacements), `patches/r75_survey.js` (the survey, `r75Al`, `r75Tie`, `r75Lam`),
  `patches/r75_st.js` (`RT75`, `S75`, `GS75`).
- `harness/`: `enrich75.js` (the survey read into a course file), `survey75.js`, `pack75.js` (the builder),
  `stagehash75.js`, `ev75.js` (a probe run in a page).
- `probes/`: `lib_drive.js` (the test driver), `p_lay`, `p_prof`, `p_dev`, `p_where`, `p_sec`, `p_why` (the survey and
  the laying), `p_temp`, `p_tyre`, `p_kind`, `p_sweep`, `p_ride`, `p_crew`, `pr_open`.
- `tools/`: `chunk.py` (a file put together from the artifact's parts), `svstat.py`, `svplot.py`, `profplot.py`,
  `laytab.py`.
- `notes/stamps75.txt`, `notes/sitecheck75.py`; `results/`; `pics/` (Turini and Ouninpohja laid before and now, against the survey).
