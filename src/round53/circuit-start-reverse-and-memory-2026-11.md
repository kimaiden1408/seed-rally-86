# Backing away from a circuit's start line, a full grid behind it, and round 51's memory leak (round 53, November 2026)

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

- **Private test copy** updated: version `1795932972-8b9b`, checked by hash (`index.html`; `ft51.js` and `hl52.js`
  as before).
- **Source and tests**: `src/round53/` on the branch `round53` of `kimaiden1408/seed-rally-86` (made from `round52`),
  commit `b11636f`. `main`, which serves the website, is unchanged.

- **Website build 9581**: `index.html`, 7,695,235 bytes, sha256 `fac04be3...`, on round 52's BAB1. `real/` and
  `server.js` unchanged.
- **Game artifact build C35D**: `index.html`, 5,875,564 bytes, sha256 `a3f4ee40...`, on round 52's B295. Its other
  files are unchanged.
- **Seeded stages unchanged**: stage hash `fa8afef7b331` on both builds. The real courses are laid out as before.
- **Race Friends version 13**, unchanged: nothing the pages send each other changed.
- **Leaderboards** carry on.

Request (29 November 2026, 13:56): reversing on a circuit at the start is weird. The car floats on invisible ground,
then suddenly drops under the road surface, which doesn't stop it. Driving the circuit normally is fine.

## What was wrong

**1. The road behind a circuit's start wasn't there for the physics.**
- A circuit's lap is laid from 20 m behind its line. The run, the points the physics finds a car on as it drives,
  starts there too.
- Behind that first point there was nothing. The road was taken to carry on straight and level from it.
- The real road there bends, and climbs or falls. Walking back along the road's middle (`back53`):
  - at Inje the physics' road was up to 1.1 m above the drawn road (the road falls away behind the start): the car
    floated;
  - at Spa it was up to 4.2 m below it (the road rises): the car sank into it.
- Once that straight line drifted off the bend, the car counted as off the road. Its ground became the land under the
  road, so it dropped through the road. Kinks of up to 121 cm in one 10 cm step (`seam53`).
- Driven backwards (`rev53`, 6 m/s): at Inje the car rode up to 1.1 m above the drawn road; at Spa it went up to 1.1 m
  under it.
- Driving forwards, a car never reaches that end, which is why normal driving was fine.

**2. The same shortage at a Race friends grid.**
- The grid is two abreast, rows 8 m apart, behind the line.
- On a circuit, the third and fourth rows had no room, so they were all put on one point. Cars 5 and 7 were on the same
  spot, and so were 6 and 8 (`grid53`, round 52).

**3. Found while testing: a memory leak from round 51.**
- Round 51 kept, on each wheel, the stage its ground was found on.
- A flashback copies the car on every recorded frame and keeps the last 10 seconds. The copy goes through everything the
  car holds, so each frame copied the whole stage.
- While driving, the browser's memory grew by about 85 MB a second at Spa, 55 at Inje and 22 on a seeded stage. At Spa
  the test browser ran out of memory (killed at 5.8 GB) in under a minute.
- Round 50 didn't do this. Rounds 51 and 52 did, but only on the test copy, not the website.

## What changed

**1. A car behind a circuit's run is found on the lap's own road there.**
- It uses the canonical points nearest the car, round the lap: within 40 m, or 160 m if the car is well off the road.
- For the race, the car stays at the run's first point. Nothing counts as driven: no progress, no cut, no lap.
- This applies while the car's run point is among the first 30 (the start's 60 m) and the car lies behind them or well
  off them.

**2. A Race friends grid on a circuit has its back rows on the road behind the line.** At Inje: rows 2, 10, 18 and
26 m behind it, each car 5.4 m from the next.

**3. The flashback's copy of the car leaves the stage out.** The stage was never the car's to copy.

## Tests

On the final builds unless it says otherwise. What the tests printed is in `results/`.

**Walking back from the line** (`back53`, 600 m, at the road's middle and 4 m either side; Inje, Spa, GP-Strecke,
Nordschleife, Monaco):
- The physics' road matched the drawn road within 1 cm, except right where the run's first point meets the road behind
  (up to 8 cm at Inje, 10 cm at the Nordschleife 4 m out).
- On the road all the way. At Monaco, 4 m out is past the 6.5 m road's edge.
- Walking forwards: identical to round 52 (no difference from the drawn road).

**The join** (`seam53`): no kink over 0.7 cm where the run's first point meets the road behind (Inje, Spa,
GP-Strecke). Round 52: 121 cm at Inje, 86 cm at the GP-Strecke.

**Driving backwards** (`rev53`, 45 s at 6 m/s from the line; Inje, Spa, GP-Strecke):
- Always on the drawn road, its ground within 2 cm of it, never under it.
- The race's progress stayed at the line; no cut.

**The grid** (`grid53`): 8 places, all 5.4 m apart, each car's ground the drawn road. The back row driven forward
(`rev53`, `FWD=1 GRIDSLOT=7`): crossed the line, progress counted from the line, no cut, ground within 6 cm of the
road.

**Memory** (`mem53`, 18 s of driving):
- Spa: 2.0 GB, script heap 190–217 MB the whole time. Round 52: up to 5.5 GB and a 1.7 GB heap.
- Seeded stage: heap 74–89 MB. Round 52: up to 539 MB.
- The artifact: the same (round 52: a 492 MB heap; round 53: 66–68 MB).

**Flashback** (`flash53`): rewound on a seeded stage and on Spa, then driven on; 4 of 5 flashbacks left; no errors.

**Nothing else moved.**
- Stage hash `fa8afef7b331` on both builds.
- Race friends (round 52's `mp52.js` on round 53): the same results as round 52, no errors.
- The artifact (round 52's `art52t.js`): modules, laps, a night drive in rain, its replay; no errors, no network
  requests.

## Limits, plainly

- **Far off the road behind the start** (more than 160 m from any road point) the road is still taken the old way. The
  car would be deep in a field by then.
- **The memory check covered 18 s drives.** I didn't run sessions of 10 minutes or more to look for slower leaks.
- **Not tested**: a real phone; real players; the artifact inside Claude; a Race friends race with more than two pages
  (the eight-car grid was placed in one test page, and one back-row car driven).

## Files

- `src/round53/` on GitHub (branch `round53`; to `main` when published):
  - `patches/r53.py`: the patch script;
  - `build53.sh` and `notes/stamps53.txt`;
  - `harness/`: `back53`, `seam53`, `rev53`, `grid53`, `flash53`, `mem53`;
  - `results/`: what they printed, and two pictures.
- Local builds: `work/site53/` and `work/art53/`.
- Going live with rounds 51 and 52: the website and race server from `main`, and the live artifact's `index.html`,
  `ft51.js` and `hl52.js`.
