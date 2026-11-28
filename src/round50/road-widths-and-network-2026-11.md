# Real roads: every road once, as wide as it is (round 50, November 2026)

**Status: live** (29 November 2026, about 02:20 KST), with rounds 48 and 49, as the user asked ("publish", 02:17).
- **Website**: commit `8b1804a` on `main`: the round 48 to 50 sources fast-forwarded onto it, then the page, its
  compressed copies and `real/`.
  - Fetched back from GitHub Pages and from the race server on Render, both by hash.
  - Render's brotli copy unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1795886381-e0da`, checked by hash (`index.html` and the eight courses; its scripts and
  voices unchanged). The private test copy has the same build (version `1795885849-04c1`).

- **Website build C39E**: `work/site50/index.html`, 7,678,076 bytes, sha256 `6c14a936...`, on round 49's C48A.
- **Artifact build 5720**: `work/art50/index.html`, 5,861,035 bytes, sha256 `d5c8cb54...`, on round 49's 5A9A.
- **Race Friends version 11** (pages laying real roads this way race only each other).
- **The game's courses**, brought up to date (`real/*.json`):

  | File | Size | sha256 |
  |---|---|---|
  | `turini.json` | 2,138,470 bytes | `c6272168...` |
  | `bollene_rt.json` | 1,228,479 bytes | `6486966c...` |
  | `monaco.json` | 1,518,011 bytes | `44414d96...` |
  | `nordschleife.json` | 4,232,011 bytes | `fa62dcc8...` |
  | `gp.json` | 1,361,204 bytes | `f28adb18...` |
  | `n24h.json` | 4,733,911 bytes | `48ba981f...` |
  | `spa.json` | 1,515,317 bytes | `d6ea70f3...` |
  | `inje.json` | 1,088,822 bytes | `d6ae4746...` |

- **Source and tests**: `src/round50/` in `kimaiden1408/seed-rally-86`, on `main`.

Requests (29 November 2026, KST):
- 00:00: real road widths, lanes, oncoming lanes, every road's size and the networks, exactly like their real roads.
- 00:01 and 00:02: two Reddit posts about other map-built driving games. Reddit can't be read from here. The projects'
  own pages say nothing about how they build road widths.
- 00:46: real roads shouldn't be generated along the path, laying overlapping road parts twice, three times or more.
  The road network should be built around the path, and the path is just where the player wants to go on it.

## What the map has

The share of road length carrying each kind of tag, on the game's public-road courses and in sample areas
(`results/tags50.txt`):

| Place | width | lanes | lanes each way | turn lanes | parking | cycleway | bus | sidewalk | road outlines |
|---|---|---|---|---|---|---|---|---|---|
| Turini course | 0 % | 35 % | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Bollène course | 0 | 73 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Monaco course | 0 | 74 | 0 | 0 | 0 | 48 | 0 | 32 | 0 |
| A8 course | 2 | 100 | 0 | 5 | 0 | 0 | 0 | 0 | 0 |
| Korean course | 0 | 85 | 0 | 0 | 0 | 85 | 0 | 0 | 0 |
| Seoul Gangnam | 0 | 27 | 0 | 0 | 0 | 1 | 9 | 5 | 0 |
| Paris Opéra | 4 | 35 | 6 | 0 | 19 | 82 | 23 | 98 | 2 |
| Freiburg | 7 | 65 | 6 | 16 | 71 | 80 | 1 | 100 | 1 |
| Cambridge | 24 | 13 | 2 | 0 | 17 | 34 | 2 | 81 | 0 |
| Ardèche (rural) | 48 | 33 | 0 | 0 | 0 | 33 | 0 | 0 | 0 |
| Tokyo Shibuya | 1 | 42 | 1 | 2 | 1 | 6 | 0 | 10 | 0 |

So the map gives a width on almost none of the game's roads, and outlines of road surfaces almost nowhere.

## What changed

**1. Widths from national surveys** (`rw_survey.js`). Each road the course runs on, and each of the other roads near
it, is read every 4 m along its own line. Sources:

| Country | Survey | What it gives | Used |
|---|---|---|---|
| France | IGN BD TOPO, road sections | carriageway width shoulder to shoulder (kerb to kerb in towns), to 0.5 m; lane count | yes |
| Belgium (Wallonia) | PICC, 1:1000 | road edges by photogrammetry (0.3 m) | yes |
| Netherlands | BGT (PDOK) | each carriageway's surface as an area, parking strips beside it | yes |
| anywhere | the map's road outlines (`area:highway`) | the road's surface as an area | yes |
| Japan | GSI Fundamental Geospatial Data | road edges | **no**: see below |

- **Reading a road.** A line across the road at each point is run out to where it meets the road's edges, or leaves
  its surface. France's survey is read differently: each point takes the width of the survey section it lies on
  (within 7 m, lying within 30° of the road).
- **Which readings are kept.** A reading must agree with its neighbours (within 0.7 m or 18 % of the median over
  24 m either way). It must be no narrower than 0.4 of what the road's class and lanes would give, and no wider than
  2.6 times that plus 3 m. Gaps up to 28 m are bridged. Runs shorter than 16 m are dropped.
- **France's worked-out widths are left out.** IGN says its width was "measured or estimated on the ground or on
  aerial photographs in part of the cases, and worked out from the number of lanes in the rest". A width of exactly
  the lane count × 3.5 m is taken to be worked out and is not used. Its lane count is used wherever the map has none.
- **What each width covers.** France's width is the carriageway: the road's class adds its paved shoulders beside it.
  A separate carriageway's width (a motorway's) takes in its hard shoulder. The edge and area surveys are kerb to
  kerb: shoulders and parking are inside them.
- **Which width wins.** The map's own width tag where there is one. Then the survey or outline. Then the lanes and the
  country's lane widths, as before.
- **Where it applies.** The course's roads, its side roads at junctions, and the network's roads. A network road's
  ribbon now widens and narrows along it, its lane lines spread evenly across it.
- **How a course gets it.** The pack builder fetches the survey for the course's country as a new step, "Measuring
  the roads' widths", translated into the game's languages.
- **What a pack keeps.** Each road's readings, as runs to the decimetre. The parts' tags too: turn lanes, bus and
  cycle lanes, parking, shoulders, sidewalks and placement, for later use. The surveyor goes in the course's credits.

**What the surveys look like against the map's own widths** (`results/svcheck50.txt`). Roads with both, every car
road within 1.2 km of each place:

| Survey | Places | Roads with both | Median difference | Within 1 m |
|---|---|---|---|---|
| France (IGN) | Ardèche, Paris, Lyon, Grenoble | 5, 28, 90, 112 | 1.0, 1.5, 1.1, 1.4 m | 100, 50, 49, 50 % |
| Netherlands (BGT) | Amsterdam, Utrecht, Zeeland | 39, 30, 87 | 0.7, 0.5, 0.6 m | 69, 63, 63 % |
| Wallonia (PICC) | Liège, Namur | 45, 19 | 1.4, 1.4 m | 49, 42 % |

Neither side is the truth: the map's widths are mappers' own. The Dutch survey agrees best. France's widths are
coarse in towns: in Grenoble 961 sections have two lanes in 4 m. The Walloon edges seem to take in the parking (a
one-way street of one lane reads 7 m).

**Japan is not used.** Its edges in Tokyo take in the pavements (a two-lane road reads 10.7 m, four lanes 21.9 m). In
Sapporo they do not (7.5 m and 13.3 m). The survey doesn't say which.

**The game's courses** (`results/enrich50.txt`):

| Course | Course roads read | Widths |
|---|---|---|
| Col de Turini | 13.1 of 13.4 km | 5.5 m on 80 % or more (was 6.0 m from two 3 m lanes) |
| La Bollène | 4.0 of 4.1 km | 4 to 5.5 m (was 6 m) |
| A8 | 8.7 of 10.7 km | 10.5 to 14 m, as before (3 lanes and shoulders) |
| Spa | its 28 nearby roads | the circuit itself keeps its round 49 width |
| Monaco, Nürburgring, Inje, the Korean course | none | no survey reachable |

**2. Every real road laid once; the course a path over them** (`rw_share.js`). The course used to be laid along the
route's own line, so a road the route used twice or three times was laid twice or three times, one copy over another.
Now:
- **A road driven again.** A later pass over a road already laid (either way, any number of times) is not laid
  again. It drives the first pass's road: its surface, heights, crossfall, bumps and what stands by it, as a
  there-and-back's way back and a circuit's later laps already did. A car on it is placed on the first pass's road.
- **Where the course crosses or rejoins itself.** It drives onto the earlier road's surface. Its own road is laid only
  up to that road's edge, its heights eased over 24 m to meet it.
- **One level at a time.** Roads one over the other (a bridge and the road under it) stay separate.
- **What is no longer drawn twice.** The road itself and its lines. Its roadside: shoulder, ditch, banks, tussocks
  and loose stones. Its guard rails, marker posts, village lamps, telegraph poles and potholes. Its bridges, tunnels
  (the hill kept over a tunnel driven again) and roundabouts. Its side roads: one each, met at the road laid first.
- **No bales across the course's own road.** A side road the course itself runs along later is no longer closed with
  bales at the junction. The course used to close such roads, then drive into its own bales.
- **The network drawn once.** The course's own map ways are no longer drawn as a second ribbon beside it where the
  laid line rounds a corner: only where they run on past the course, clear of it by 3.5 m.

## Tests

**Courses that drive their roads again** (`results/share50.txt`). Monaco's streets as a point-to-point course of two
laps and a bit (7.5 km: the first stretch driven three times, the rest twice), built from the map by the game's own
builder:
- 2,209 of its 3,988 points are later passes (2,206 along the same road, 3 where it meets road laid earlier).
- A car placed on later-pass points (middle and 1.5 m either side, 2,208 places) is found on the first pass's road
  every time. The surface it gets is within 5.6 cm of that road's own.
- It keeps 55 side roads, against 56 on Monaco's own circuit.

**Pictures, round 49 against round 50** (`results/pics50/mc_r49_r50.jpg`). The same places on that course. Round 49 has
two road surfaces mottled through each other, doubled lines and two zebra crossings in one place
(`tunnel_r49_r50.jpg`). Round 50 has one road.

**The game's courses are unchanged** where no survey reaches them and the route doesn't run over itself:
- None has a later pass.
- **Side roads** are the same as round 49's, except Turini: 11 → 10, where the same side road at the Col was listed
  twice.
- **Steady drives** (`results/drives50.txt`): the A8, Spa, Inje and the Korean course give the same figures as round
  49. Monaco: 0.67 g against 0.72.

**The narrower French roads**:
- **Steady driver.** Turini: hardest blow 1.81 g against 1.40. One rail strike at 6.3 m/s on a bridge under an
  overpass at 10.6 km. Bollène: 1.39 g against 0.73, one wall touch. The driver steers for the road's line 12 m
  ahead, so it has less room on a 5.5 m road than on 6 m.
- **The crew, three seeds.** Turini: all three finish (654, 670, 769 s), where in round 49 two of three left the road
  (at 12.0 and 11.5 km). Bollène: all three finish, slower (313, 311, 400 s against 290, 296, 320). Monaco: no seed
  finishes on either round (different places each time).

**Other checks** (the drives above and the Real roads tab ran on build C7CA; C39E changes only a tunnel driven twice,
which none of those courses has):
- **Seeded stages**: the stage hash is the same on both builds (`lay1:9845aad8d66c`, `drive1:aa1a392c02b7`,
  `sss:f21bff955ae3` and the rest).
- **Race Friends** (`results/mp50.log`):
  - Inje, five laps: same hash on both pages (`4466b3e`).
  - The Korean course, sent page to page: `da1d94b6`, as in round 49.
  - Monaco, three laps: `7eb853ab`.
  - A third page got the course after the host left. No errors.
- **The artifact offline** (`art50t`): Turini, Bollène, Monaco, the Nordschleife, Spa and Inje laid out with no
  network requests and no errors.
- **The Real roads tab** (`ui50`): a there-and-back built on the map at La Bollène. The new step showed. The Korean
  words showed. No errors.

## Limits, plainly

- **Widths.**
  - **France.** IGN's widths are "indicative" by its own account, to the half metre, and partly estimated. Against
    the map's own widths, half are within 1 m.
  - **Where nothing reaches.** No survey is reachable from a page for Korea, Monaco, Germany, Japan, the US or most
    other countries. Their roads keep lanes × the country's lane widths.
  - **Korea next.** Its road-name address map holds every named road's width. V-World serves it with a free key
    registered to the game's web address. V-World isn't reachable from here, and the key would be yours to register.
  - **Coverage.** The edge and area surveys are fetched within 120 m of the course, so roads further out keep their
    class widths.
  - **Bends.** No extra width is added through tight bends: a survey section's width holds through its hairpins.
- **Parts of the road.** Turn lanes and their arrows, parking, bus and cycle lanes are kept in the packs but not yet
  laid or painted. On the game's own courses the map has none of them.
- **Roads driven again.**
  - **No turning round mid-road.** A route that reverses in the middle of a road still can't be driven; the planner
    still leaves out a dead end of under 600 m that the route goes up and back.
  - **Junction edges.** Where the course meets an earlier stretch at an angle, the earlier road's ditch and verge run
    on across the mouth. The step there is up to the earlier road's crossfall times its half width.
- **The network.**
  - The other roads are still ribbons over the land. A car can't drive into them past the side roads' bales.
  - Junctions are still where the course's line rounds the corner (6.5 m kerb radius) beside the side road's own ends.
  - The network isn't yet one surface of roads and junctions.
- **Race Friends.** A course made from very many points (the Monaco test course, 131 points) didn't reach the other
  page, on round 49's build as well. Not looked into yet.
- **The Reddit posts.** Not read: the site is blocked here.

## Files

- `src/round50/patches/r50.py`: the patch, applied to the round 49 builds (44 replacements).
- `src/round50/patches/t50/`:
  - `rw_survey.js`: the surveys, reading a road, a pack's readings, widths from them.
  - `rw_share.js`: later passes, crossings, side roads kept.
  - `rw_net.js`: the network's ribbons and lines at their widths.
- `src/round50/build50.sh`; `notes/stamps50.txt`.
- `src/round50/harness/`:
  - `lib50.js`: the test harness with the survey servers.
  - `enrich50.js`: the game's courses brought up to date.
  - `svcheck50.js`: surveys against the map.
  - `overlap50.js`, `overlap50b.js`: test courses that drive their roads again.
  - `share50.js`: later passes checked.
  - `crew50.js`: the crew, three seeds.
  - `views50.js`: pictures.
  - `ui50.js`: the Real roads tab.
  - `art50t.js`: the artifact offline.
- `src/round50/results/`: what they printed, and the pictures (`pics50/`, `ui50/`).
