# A circuit's lap closed into one road, the road under the wheels made smooth, and the ring tyre's spikes (round 51, November 2026)

**Status: live** (29 November 2026, about 23:25 KST), with rounds 51 to 56 together, as the user asked ("publish", 23:23).
- **Website**: commit `7051c74` on `main`: the round 51 to 56 sources fast-forwarded onto it, then the page (round 56's
  build 77C4), its compressed copies and `real/` (round 56's courses).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `54c274a7...`, and
    the Nordschleife's, Spa's and the Turini's course files).
  - Render's brotli copy unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1795962338-8074`, checked by hash (`index.html` build 7CBC, `ft55.js`, `hl52.js` and the
  eight courses; its other scripts and voices unchanged). The private test copy has the same build (version
  `1795960738-37e9`).
- **What went live is round 56's build**, with this round's change in it: the builds below were laid on by the later rounds first. The source and tests are on `main` now too.
- **Round 51's memory leak never went live**: a flashback's copy of the car took the whole stage along (the browser's
  memory grew by about 85 MB a second while driving). Round 53 fixed it before this publish. The ring tyre's code, `ft51.js`
  here, went live as round 55's `ft55.js`.

- **Private test copy** updated: version `1795899692-1dc6`, checked by hash (`index.html` and `ft51.js`).
- **Source and tests**: `src/round51/` on the branch `round51` of `kimaiden1408/seed-rally-86` (made from `main`),
  commit `d0c5118`. `main`, which serves the website, is unchanged.

- **Website build E757**: `index.html`, 7,688,465 bytes, sha256 `b50f0ed5...`, on round 50's C39E. `real/` and
  `server.js` unchanged.
- **Game artifact build 83DD**: `index.html`, 5,869,117 bytes, sha256 `3ffc0c46...`, on round 50's 5720. The
  flexible-ring tyre's code is a new file, `ft51.js` (198,061 bytes, sha256 `29f40bb7...`), which the page loads in place
  of `ft25.js`. `real/` unchanged.
- **Seeded stages unchanged**: stage hash `fa8afef7b331` on both builds. That covers the stages as laid and a car driven
  down two of them.
- **Race Friends version 12**: pages of round 50 and round 51 can't race together, because a circuit's road is laid
  differently where its lap closes.
- **Leaderboards** carry on (`STAGE_VER` unchanged). The physics finds the road a little differently in every bend, so
  times can differ slightly from round 50's.

Request (29 November 2026, 04:31): at Inje, around the start/finish line, the surface pops a tyre and throws the car
off the track, and the same happens elsewhere. The start and finish roads seem not to be one road, and there are
collider problems. Find the cause and fix it. Also check whether the Flexible Ring tyre model is implemented without
logical or mechanical flaws: it sometimes punctures for no reason, or a wheel comes off the car.

## What was wrong

**1. A circuit's lap did not close into one road.**
- A lap is laid as a line of points whose last point is its first. The join is 20 m before the line; at Inje that is in
  the tight bend before the start straight.
- Its crossfall, its roughness, its crown's wear and the waves in its surface were all worked out as if the two ends
  were apart, each end from its own side only. At Inje:
  - the crossfall stepped from 3.7 % to 6.0 % across the join: 16 cm at 7 m from the middle of the 16.4 m track;
  - the roughness stepped from 0.036 to 0 (it was eased in from a start, as on a stage);
  - the road's drawn edges missed each other by 19 cm (the gap you saw).
- A car crossing the join was also found first on the lap's last stretch, then on its first: two descriptions of one
  place, so the surface under the wheels switched within one step.
- The physics' own surface, walked along the whole run (`scan51`), had kinks of 27 cm at Inje's join and 7 cm at the
  GP-Strecke's and Spa's, on every lap.

**2. The road's frame jumped at every point of a bend.**
- `locate` took each stretch between two points as straight, with its own direction. A place beside the road was found
  at one spot along it from one stretch and at another spot from the next.
- So each time the car passed a point in a bend, every wheel's place along the road jumped, and the road's height and
  crossfall under it jumped too. The jump is the wheel's offset times the turn at the point times the grade.
- At Inje (16.4 m wide, tight bends on 10 % grades) that was up to 9 cm; in Turini's hairpins up to 17 cm. Every course
  had 405 to more than 4,000 kinks over 3 cm (table below).

**3. The flexible-ring tyre turned a jump in the ground into a huge load in one step.**
- On a rig (`rig51`), the ground under the left wheels jumped 16 cm at once, as at the join:
  - ring: 400 kN on one wheel (133 times its load). The wheel was thrown up into its bump stop at 45 m/s. The damage
    model reads that as a landing: both left corners' suspension broken, both tyres punctured, the car out;
  - classic tyre: 134 kN, the wheel at 15 m/s, no damage.
- In the game, driving Inje's left edge over the join on round 50: 362 kN on the ring, 126 kN on the classic tyre.
- This is the chain behind the burst tyres and lost wheels:
  1. the ground jumps;
  2. the ring's contact is stiff: its tread blocks, and the rim's flange crushing the sidewall past about 5 cm of squash
     (6 MN/m per metre of belt);
  3. the belt is solved as settled within each 4 ms step, so the whole jump loads those springs at once;
  4. the bump stop is hit and read as a landing.
- (The road's edge fault of round 25 was this chain too, with other triggers.)

**4. Two faults in the ring's own step**, found by reading its code:
- **Its forces were averaged over only the sub-steps the tyre touched in, then applied for the whole step.** A wheel
  turning faster than 0.6 rad a step (about 170 km/h and over) gets 2 to 4 sub-steps. A tyre touching down part way
  through such a step pushed 2 to 4 times as hard as it did. **Fixed.**
- **A contact is solved as if the wheel keeps its speed through the step, with nothing pushing it.** So a tall face met
  at speed is pressed in by the whole step's travel. **Not changed**: see Limits.

**5. The drive tests never ran the ring.**
- Every drive test of rounds 46 to 50 (`ride48`, `ride49`, `drive48`, `drive49`, `crew50`) ran the classic tyre. Only
  the player's car runs the ring (`stepCar`'s `ft` option), and those tests didn't ask for it.
- So nothing caught the spikes you met. This round's tests drive the ring.

**Checked and right.** On real obstacles (rather than jumps of the ground), the ring behaves:
- steps and cleats 2 to 16 cm high at 10 to 45 m/s, 56 cases on each tyre;
- up to 8 cm, its loads are at or below the classic tyre's;
- in no case did a wheel reach its bump stop or take damage.

## What changed

**A circuit's lap is one road round** (`rwLoopM`).
- Its crossfall, roughness and crown are worked out round the lap. Their curvature, smoothing and rate limits, and the
  measured crossfall's medians, wrap from the last point to the first. The last point takes the first one's values. The
  roughness is no longer eased in from a start the lap doesn't have.
- The surface's waves (the long swells and the profiled unevenness) are carried over the lap's last 20 m onto its first,
  so the lap closes on itself.
- A place past the lap's last point is on its first stretch, so each place has one description. Every lookup of the
  surface wraps round the lap, including a wheel's place ahead of or behind the car.
- Walls, boxes, solids and the barriers' contact are found on both sides of the join; before, they were looked for only
  on one side. No pothole or washboard is laid across it.

**The road is found smoothly** (`rwSegAt`, in `locate` and on round 50's roads laid before).
- Each stretch's frame turns from its first point's heading to its second's along it.
- So a place beside the road is found at the same spot from either stretch that meets at a point, and it moves along
  the road smoothly as it moves.

**Each tyre's ground is held continuous** (`FT_JT`, both tyres). The world doesn't move, so a place's ground can only
change from one step to the next if the car has been found on another part of the road.
- So where the ground at the same places under a tyre is found higher or lower than a step ago, the jump is taken out
  and eased back in over 40 ms. The change taken out is the median of the changes: the ring compares its whole ground
  sample, the classic tyre three points.
- Ground the car drives onto (a kerb, a step, a pothole) is new ground, not a change at the same place, and is felt as
  before. Changes under 4 mm are left alone.

**The ring's forces are averaged over the whole step** (`ftRun`).

## Tests

All on this machine, in headless Chrome with software rendering, on the final builds unless said otherwise.

**The road's surface as the wheels find it** (`scan51`). A car's middle is walked 0.2 m a step along the whole run, at
seven offsets across the road. Each wheel's surface is found the physics' way. The table counts kinks over 3 cm:

| Course | Round 50 | Round 51 |
|---|---|---|
| Inje, 3 laps | 2,720 (biggest 27 cm, at the join) | 0 |
| GP-Strecke, 3 laps | 405 | 0 |
| Spa, 3 laps | 590 | 0 |
| Nordschleife | 430 | 0 |
| 24 Hours | 588 | 0 |
| Monaco, 3 laps | 456 | 0 |
| Turini | 4,000 or more (the count stops there; biggest 65 cm) | 117: 82 potholes, the rest at one junction |
| Bollène, there and back | 2,200 (biggest 46 cm) | 28: 16 potholes, the rest at its turn |

Potholes are sharp-edged on purpose (3 to 12 cm deep). At Inje's join on round 51, the crossfall (5.2 %), roughness and
edges are the same on both sides.

**Driving Inje's join** (`ride51`). The steady driver, at most 200 km/h, damage on, from the end of lap 1 over the join
and the line (runs 1500 to 2200). The table gives the hardest load on any wheel:

| Run | Round 50 | Round 51 |
|---|---|---|
| Ring, the crews' racing line | 150 kN (50 times the load), at the join | 34.5 kN, at the track's edge 240 m on |
| Ring, 1 m inside the left edge | 362 kN (120 times), at the join | 11.3 kN |
| Ring, 1 m inside the right edge | 104 kN, at the join | 29.3 kN, at the track's edge 200 m on |
| Classic tyre, racing line | 126 kN (42 times), at the join | 18.2 kN, at the track's edge |

- On round 51, no wheel carried more than 4 times its load at the join itself, on any run.
- The racing line, right-edge and classic rows on round 51 ran on the first test build. That is the final build without
  the ring's step averaging, which only acts above about 170 km/h.
- The left-edge runs went off at a post before the join on both builds (the test driver, not the road).

**The ring over whole laps**: Inje, 3 laps on the racing line, at up to 200 km/h.
- It finished in 584.3 s with no blow and no damage.
- The hardest load was 38.8 kN (12.9 times its load), on the right rear at the track's right edge, at 10 m/s.

**The rig** (`rig51`, a level plane):

| Case | Ring, round 50 | Ring, round 51 | Classic, round 50 | Classic, round 51 |
|---|---|---|---|---|
| Ground jumps 10 cm (10, 20 m/s) | 154, 152 kN | 9.6, 9.7 kN | 82, 84 kN | 11.3, 11.4 kN |
| Ground jumps 16 cm (10, 20 m/s) | 405, 400 kN; bump stop at 46, 46 m/s; broken, punctured, out | 11.5, 11.7 kN; no damage | 134, 137 kN | 13.3, 13.6 kN |

- **Steps and cleats** (2 to 16 cm, 10 to 45 m/s, 112 runs on the two tyres) are as before:
  - 111 identical on the first test build, the other within 0.1 kN;
  - the ring on the final build: 54 of 56 identical, the other two within 0.1 kN and 0.1 m/s.
- **Cleats at 55 to 75 m/s** (ring, 9 runs): 8 identical. In the other (5 cm at 55 m/s), the rear tyre touched down part
  way through a step: 16.1 kN and 2.0 m/s before, 9.5 kN and 1.2 m/s now. That is the averaging fix.

**The crew**: the rival crews' driver, classic tyre, pace 0.9, seeds 3, 7 and 11, damage on. Times in s:

| Course | Round 50 | Round 51 |
|---|---|---|
| Turini | 654.3, 669.5, 769.4 | 651.1, 650.1, 655.9 |
| Bollène | 312.7, 311.4, 399.5 | 311.9, 311.4, 289.6 |
| Inje | 384.5, 385.4, 385.4 | 384.5, 385.4, 384.4 |
| GP-Strecke | 472.4, 471.9, 473.4 | 472.2, 473.4, 474.0 |
| Spa | 593.0, 620.8, 584.5 | 593.5, 656.6, 626.0 |
| Monaco | out three times (4.6, 4.6, 1.3 km) | out three times (2.7, 2.1, 2.5 km) |

- Round 51's crew ran on the first test build; the classic tyre's code is the same in the final one.
- **Spa's two slower runs.** In both builds the crew runs wide at the same place each lap, about 2.84 km in. There it
  drops off the end of a side road's surface beside the track: 17 cm, half a metre past the asphalt (see Limits).
  - Seed 7 on round 50: once, in lap 3, for 620.9 s.
  - Seed 7 again on round 51 (`drive49`, `WHERE`): twice, in laps 1 and 3, for 645.5 s.
  - Runs don't repeat to the second, because stones and damage draw random numbers (656.6 s for the same seed in the
    crew run).

**Other checks:**
- **Seeded stages**: stage hash `fa8afef7b331` on both builds. Every part matches: the stages as laid, the special stages,
  and the car driven by fixed inputs down two of them.
- **Race Friends** (`mp46`):
  - Inje, 5 laps: hash `4466b3e` on both pages;
  - the Korean course, sent page to page: `da1d94b6`;
  - Monaco, 3 laps: `7eb853ab`;
  - a third page got the course after the host left;
  - a seeded stage: `67440cba`;
  - no errors.
- **The artifact offline** (`art51t`):
  - Turini, Bollène, Monaco, the Nordschleife, Spa and Inje were each laid out with no network requests and no errors;
  - the page runs build 83DD with `ft51.js`, Race Friends version 12 and the new `locate`.

## Limits, plainly

- **Off the track, the roadside still has steps.** Half a metre to a metre past the asphalt, the roadside strip and a
  circuit's run-off have steps of up to 26 cm where:
  - the strip twists between two points under a steep bank (Inje: 11 places, the biggest 26 cm);
  - a side road's surface ends beside the track (Spa: 17 cm, where the crew runs wide);
  - the ground beside the track drops away at a bridge or an embankment (GP-Strecke).

  Kinks over 3 cm there: Inje 153, Spa 192, GP-Strecke 1,092 (on round 50: 173, 192 and 1,071). Not changed this round.
  A wheel that leaves the asphalt there meets them as real steps: up to 64 kN seen at Inje's edges, no damage.
- **Two places turn tighter than half the road's width**: near Turini's finish (an S at a junction, 2.4 m radius on a
  10 m road) and Bollène's turning loop where it rejoins the road. Beside their inner edges, a place can't be found
  smoothly (kinks of 65 and 46 cm in the scan). The tyres have those eased in by the continuity hold.
- **The ring is harsher than the classic tyre on a tall face met at speed.**
  - A 13 cm step at 30 m/s: 168 kN against 89 kN, the wheel thrown up at 20 m/s against 10.
  - No bump stop was reached in any rig case.
  - Tried and dropped: solving hard contacts in six sub-steps, with the wheel moving under its own force. It helped in
    some cases (that step: 83 kN) and hurt in others (13 cm at 20 m/s: 52 kN became 132 kN).
- **The continuity hold would soften a real jump of the world too.** None exists in the game.
- **Not tested**: the ring over whole laps of the GP-Strecke, Spa or the Nordschleife; a real GPU; a phone; real players.

## Files

- `src/round51/` on GitHub (branch `round51`; to `main` when published):
  - `patches/r51.py`: the patch script;
  - `patches/t51/locate.js` and `patches/t51/share.js`;
  - `build51.sh` and `notes/stamps51.txt`;
  - `harness/`: `scan51`, `seam51`, `ride51`, `rig51`, `art51t`;
  - `results/`: what they printed.
- Local builds: `work/site51/` and `work/art51/` (with `ft51.js`).
