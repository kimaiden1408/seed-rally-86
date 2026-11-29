# A quicker look back, one race order in every event, and a sim-style HUD (round 54, November 2026)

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

- **Private test copy** updated: version `1795945715-4bbc`, checked by hash (`index.html`; `ft51.js` and `hl52.js` as
  before).
- **Source and tests**: `src/round54/` on the branch `round54` of `kimaiden1408/seed-rally-86` (made from `round53`),
  commit `2e71973`. `main`, which serves the website, is unchanged.

- **Website build 1C40**: `index.html`, 7,758,793 bytes, sha256 `f507aa34...`, on round 53's 9581. `real/` and
  `server.js` unchanged.
- **Game artifact build 2E24**: `index.html`, 5,939,122 bytes, sha256 `010f0486...`, on round 53's C35D. Its other
  files are unchanged.
- **Seeded stages unchanged**: stage hash `fa8afef7b331` on both builds.
- **Race Friends version 13**, unchanged: nothing the pages send each other changed.
- **Leaderboards** carry on.

Request (29 November 2026, 16:14):
- make the look back in the cockpit view quicker, so the driver can get back to driving straight away;
- positions are wrong and inconsistent: on a there-and-back stage they go wrong after the turn, and in races they are
  wrong;
- a HUD as intuitive and polished as Assetto Corsa Competizione's or SimHub's Lovely Dashboards, the same in every race
  mode, with every part accurate.

The HUD is an original design in that style. Nothing was copied from either product.

## What was wrong

**1. The look back was slow.**
- In the driver's seat, holding look-back turned the head on a spring, its speed capped at 1.7 turns of the view a
  second.
- Measured (`look54` on round 53): 0.72–0.76 s to get 90% of the way round, 0.70–0.78 s to come back. A one-second
  glance never got all the way round.

**2. Race places came from the wrong distance.**
- Each car was placed by how far along the road's own points it was. On a real course those points are the course's
  single lap, or its way out.
- So on a there-and-back the count went down on the way back, and on a circuit it went back to nought each lap.
- Race friends on real courses (`mp54`, `OLD=1`, two pages, cars put at set points):
  - right in 1 of 6 cases: wrong in all 3 after the turn, and in 2 of 3 on a circuit's second lap;
  - the two pages disagreed: each could show the other car ahead.
- Seeded stages and rallycross were placed right.
- Gaps were in metres ("−560 m"), not seconds.

**3. The HUD** was the game's first one. It had no shift lights, pedals, tyre or brake temperatures, gaps in seconds,
or one layout across the modes.

## What changed

**1. A held look-back turns the head round in 0.14 s and back to the road in 0.1 s,** eased at both ends. Reversing
still turns the head at a driver's own pace, as before.

**2. Every car is placed by how far along its own run it is,** its laps and its way back included.
- Gaps are in seconds, worked out the way sim timing does it: each car's time is recorded every 2 m along its run, and
  a gap is how long ago the car ahead was where the car behind is now.
- With friends, every car is sampled every frame from where this page has it.
- The classic HUD's standings now give seconds too.

**3. The sim HUD** (Controls, Feel: HUD — Sim, the default, or Classic):
- **Timing, top left**:
  - position, and lap or distance along the stage, with a progress bar;
  - the clock;
  - the running delta with its bar: to the best lap on a circuit, the fastest crew at this point in a rally, the
    leader in a race, the best run alone;
  - sectors on a circuit (purple, green, yellow), or the splits on a stage;
  - last, best and predicted lap;
  - the gaps to the cars just ahead and behind;
  - flags (rallycross yellow, double yellow, chequered; last lap);
  - a line for whatever else the event has: the rally overall position live, the joker, penalties, the course record.
- **Field, top right**: places with gaps in seconds (best laps on a circuit). In a rally it lists the crews' times at
  your point of the stage. It shows up to 10 rows around you.
- **Dashboard, bottom right**:
  - 15 shift lights. They run up to each gear's best change-up point, worked out from the car's own torque curve and
    gear ratios and kept off the limiter. Blue at that point, red on the limiter.
  - Gear, speed, revs, and a rev bar marking the shift point.
  - Pedals as the driver works them. The bar changes colour when traction control or ABS takes some back.
  - Each tyre: tread temperature, coloured against its compound's grip window (the grip model's own thresholds);
    pressure; tread left; brake disc temperature. With the flexible-ring tyres, the tread's outer, middle and inner
    thirds.
  - Assists: on, and flashing while they act.
  - Lamps, engine temperature, boost, warnings.
- **Same in every mode**: single stage, full rally, rallycross, Race friends (stages, real roads, rallycross), real
  roads alone, the super special's duel.
- **On touch screens** the panels sit where the classic ones did, so they keep clear of the touch buttons. They are
  smaller, and leave out the tyres and pedals.
- **New words** in Korean, Japanese, Chinese, Spanish, French and German.

## Tests

On the final builds, with the player's car driven by the game's own drivers. Each figure on the screen was checked
against the same figure worked out separately from the game's state at the same moment. Full output is in `results/`.

**Single stage** (`hud54`, 80 readings; the artifact 48):
- speed, gear, revs, clock, each tyre's temperature and pressure: no mismatches.

**Full rally, first stage** (`modes54 rally`, 80 readings):
- position, field size, delta to the fastest crew, gaps ahead and behind: no mismatches against the crews' times at
  each point.
- The live overall position, with a made-up first-stage result: matched.

**Rallycross, 5 cars** (`modes54 rx`, 140 readings):
- position, lap, the field's order, and every gap (within 0.05 s of a record of every car every step): no mismatches.

**Inje, 2 laps** (`modes54 circuit`, 220 readings): lap, clock, delta, last, best, predicted lap: no mismatches.

**Super special duel** (`duel54`, 50 readings): position right every time; gap within 0.05 s.

**Race friends, places** (`mp54`, two pages):
- Round 54: right in 6 of 6 cases on both pages (three there-and-back, three circuit).
- Round 53: right in 1 of 6.

**Race friends, live gaps** (Inje, 40 s, two cars at different paces):
- 157 readings; mean difference 0.003 s, worst 0.11 s (the first seconds, gaps under a second).

**Look back** (`look54`, three one-second glances):
- round 54: 0.08–0.12 s to 90% round, 0.04–0.06 s back (the test drew a frame every 0.08–0.1 s, which limits how
  finely this is measured);
- round 53: 0.72–0.76 s and 0.70–0.78 s;
- reversing is unchanged.

**Cost per frame** (`perf54`, rallycross, 400 frames):
- the sim HUD: 0.25 ms on average, 0.9 ms at the 95th percentile, 4.3 ms at most;
- the whole HUD update: 0.47 ms, against 0.24 ms for the classic HUD;
- on a slow test machine (2 cores, software rendering).

**Layout** (`phone54`):
- phones on their side and upright, a small upright phone, a tablet; desktop windows narrow, short, small and large;
- no panel over another or over a touch button, and none off screen;
- all 215 style rules parse.

**Korean words** (`duel54`); **the Classic choice** made on the Controls Feel page is saved and applied.

**Nothing else moved**:
- stage hash `fa8afef7b331`;
- round 52's Race friends test (`mp52`) runs the same, with no errors.

## Limits, plainly

- **No fuel readout**: the game has no fuel model. There are no traction-control or ABS levels either: assists are on
  or off, so the chips show on and acting.
- **One tread temperature on the standard tyres.** The three thirds are separate only with the flexible-ring tyres.
- **A friend's gap** depends on where this page has that car: its state comes 4 times a second and is carried on in
  between. It measured within 0.11 s. A car that stood still between two 2 m marks can put a gap out by part of the
  time it stood.
- **A rally's position at a point** is against each crew's own run at that point, or its statistical run until its own
  is in. It is a live comparison, not the stage classification.
- **The rallycross best-lap delta** starts after your first full lap.
- **Flags** are rallycross's flags and the last lap. Stages have none.
- **Not tested**:
  - a real phone or a real wheel;
  - real players;
  - the artifact inside Claude;
  - Race friends with more than two pages;
  - a knockout race's split chips;
  - the best-run delta with a stored best run (it uses the same figures as the classic HUD's).

## Files

- `src/round54/` on GitHub (branch `round54`; goes to `main` on publishing):
  - `patches/r54.py` (the patch), `patches/r54_hud.js` and `patches/r54_hud.css` (the HUD it puts in);
  - `build54.sh` and `notes/stamps54.txt`;
  - `harness/`: `drive54`, `hud54`, `modes54`, `duel54`, `mp54`, `look54`, `perf54`, `phone54`;
  - `results/`: test output and pictures.
- Local builds: `work/site54/` and `work/art54/`.
- Going live with rounds 51–53:
  - the website and the race server from `main`;
  - the live artifact's `index.html`, `ft51.js` and `hl52.js`.
