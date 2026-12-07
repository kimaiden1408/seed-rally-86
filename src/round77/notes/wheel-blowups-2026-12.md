# Wheels in gutters, cars thrown into the sky, and the tyre drawn as a blob (round 77)

## Status

- **Live since 8 December** (01:36-01:40 Korea time), with round 76's body sounds, on which it was built.
  - **Artifact**: version `1796661362-3335` of "Seed Rally 86", build `0297`. Its page (`5f151f49…`) and the new
    wheel-drawing module `wv77.js` (`5f8459fa…`) were read back by hash; every other file is unchanged (the page loads
    `wv77.js` in place of `wv35.js`, which stays).
  - **Website**: commit `55debfa` on `main`, build `27D0`. The page (`a840fdcc…`) was fetched back from GitHub Pages and
    from the race server on Render by hash, Render's brotli and gzip copies unpack to it, and all 29 course files and
    `config.js` are unchanged (`results/fetchback77.txt`). `server.js` is unchanged.
- **Race Friends stays at version 24**: nothing sent between pages changed, so a page still on round 75 can still join a
  race (each page moves its own car by its own round's rules).
- The private test copy (`1796660036-f4e7`) holds the same page.
- On publishing, the artifact server noted that people outside the organisation who were invited could not open the
  previous version (round 75's), because its page could not be reviewed; the new page had not failed review. One
  possible cause it names is several hundred `data:` URIs in one file.
- The builds made on the way (seven pairs, `D336`/`05C7` to `6B42`/`013B`) are superseded.

## What was asked (7 December)

1. A wheel drawn wrongly after the car is hit from the side (the screenshots: a replay, the car tipped into a roadside
   ditch, one tyre drawn as a huge black blob).
2. A wheel coming off at the side of the road (a gutter) throws the car into the sky, out of the stage, at enormous speed.
   Suspected: the wheel clips into the gutter or a collider and the maths explodes.
3. Then: wheel contact between players in Race Friends, above all in the open-wheel Ballista, throws cars into the sky
   the same way.

## What was wrong

Found with a random search that drops cars at the road's edge of many stage types (see Checks), then each case traced
step by step.

1. **A tyre pressed deep had no end to its spring.** The tyre's load is its sidewall, then the rim pinching it on the
   ground, stiffening on without limit. In a drain, or slid into a cut's face, the ground under a wheel is metres above
   it; the spring pushed back with up to 3.3 MN and threw the car up at up to 250 m/s.
2. **Every steep face was a ramp.** The ground's slope under a tyre was held to 56 degrees, so a drain's or a cut's wall
   lifted the wheel up and over as a ramp would, instead of stopping it.
3. **A sudden rise lifted a wheel through its strut's stop.** A step of more than 0.4 m under a wheel (a drain's edge) was
   taken up by the wheel's travel, past the stop: the bump rubber squeezed by up to a metre threw the car.
4. **A torn-off wheel was still there, unseen.** Its corner met the ground, walls and props as a full-size wheel, so a
   car with a wheel off rode on, and caught the gutter with, a wheel that wasn't there.
5. **A tumbling car spun itself up.** The turning torque from its own spin was added a step at a time, which feeds a fast
   tumble: a single-seater at 19 rad/s in the air reached 52 rad/s within a second and struck the ground with it.
6. **The tyre was drawn squashed without limit.** The drawing squashes the tyre by its hub's height over the ground; with
   the hub at or below the ground (a wheel in a ditch, or a replay, which records no ground) the squash went past the
   tyre's whole section and it was drawn as a huge black disc.
7. **Race Friends:**
   - Another car was met moving as it is *drawn*: its picture glides to where its page last said it is, and that glide
     (a spring for the eye, fast when a late word arrives) was taken as its real motion, pushing cars up at its speed.
   - Two cars pressed side by side, wheel beside wheel: each found the other's box top under its own side and pushed
     itself up off it. Each page held its rival down on its own ground, so both cars climbed each other into the sky.
   - A blow another page sends was taken whole, at once. A page could send far more than the two cars' closing speed can
     give, and taken in one step by a car still on the ground it spun a single-seater at 55-60 rad/s about its narrow
     roll axis before the ground had any say.
   - Each page moves only its own car, against the other as it last heard of it. With that word a few hundredths of a
     second late, two cars pressed side by side fed each other: each pushed and dragged its own car up the other's
     leaning side (a car rolled away from another presents its side as a ramp), and in a longer tangle they shook, spun
     each other up to 40 rad/s and flung one off at 100 m/s.
   - A rival's way was carried forward with any acceleration it had been sent (up to 80 m/s2 just after a blow).

## What changed

All in the physics, the car-to-car contact and the wheel drawing; nothing in the stages, the cars' set-ups or the race's
messages. The physics changes act only where a wheel meets a steep face or a sudden rise, is pressed past its rim, a car
tumbles fast, or two cars meet in a race: driving on the road steps as round 76 did (see Checks).

- **The tyre's spring ends where the rim and strut are metal on the ground** (8 cm past the rim's knee, the strut on its
  stop). Deeper than that is a blow, taken as the body's own blows are (its motion into the ground stopped, the overlap
  taken out at the body's pace), never a spring's push. The ring tyre's push is held to 1.5 times the classic's there.
  A stage crew's full runs on ten stages press a tyre 10-17 cm at most (the deepest in crashes; round 76 let them reach
  20 cm at 141 kN).
- **A face steeper than 56 degrees is met at its own slope**, up to 83 degrees: a bank's or a drain's wall pushes a wheel
  back as a wall does.
- **A sudden rise lifts a wheel only as far as its strut's stop**; the rest is pressed into the tyre (and past the rim, the
  blow above).
- **A torn-off wheel's hub** stands on the ground and strikes walls and props as the hub it is.
- **A fast tumble keeps its angular momentum and energy**: above 6 rad/s (a stage crew's hardest bumps and landings turn
  the body at 3-4 rad/s) the step's turn is taken by the midpoint rule, the spin found again from the angular momentum;
  the wheels are no longer flung along their struts by the body's own spin (their fling spun it up).
- **The tyre as drawn** is never squashed past 95 % of its section's height, not squashed at all while it carries no load,
  and in a replay squashed by the load it recorded along the car's own up.
- **Race Friends**, on each page:
  - another car is met moving as it really moves (its page's word carried forward, and the blows it took here), not as
    its picture glides;
  - a box's top pushes a car up only if that car's centre of gravity is above it (it has come down on it);
  - a push through a side between two cars is level, and its rub along the ground only;
  - the meeting's push leaves this car's energy (moving and turning), seen from the other car, no more than it was (in a
    meeting of two bodies neither gains energy against the other's motion), and the other's spin is counted to 6 rad/s
    at most;
  - a blow another page sends changes this car's speed by no more than its own share of the two's closing (the other
    car's weight over both: half, for two cars alike) bounced back, lifts it by no more than half of that, lands on the
    car's own hull, and is taken as a push over 50 ms with the ground and the wheels answering it as it goes;
  - a rival's way is carried forward with no more than a car's own acceleration (25 m/s2 forward, 45 braking or turning).

## Checks

Every check on the final builds (artifact `0297`, website `27D0`), against round 76's second pass (`CEEB`, `1285`).

**A random search at the road's edge** (`harness/wheel77c.js`): cars dropped at random across the road out to beyond the
drain, at random heading, speed, slide and spin, wheels lost, flat or off the rim, the classic or the ring tyre, a wheel
torn off as it reaches the drain in a share of the runs; each stepped 2 s as the game steps it.

| | Seed 1 (6 stage types, 360 runs): round 76 | round 77 | Seed 2 (12 types, 720 runs): round 76 | round 77 |
|---|---|---|---|---|
| Energy jumping more than 10 J/kg in one step | 6 runs | 0 | 4 | 0 |
| ... more than 3 J/kg | 22 | 1 | 18 | 4 |
| Largest jump in one step | 139 J/kg | 3.0 | 216 | 6.3 |
| Heaviest load on a wheel | 2.4 MN | 120 kN | 3.3 MN | 120 kN |
| Rose faster than 10 m/s | 4 (15.4 m/s) | 3 (11.4) | 2 (11.5) | 1 (11.1) |
| Not finite | 0 | 0 | 0 | 0 |

**Thrown** (400 runs each on five stage types): dropped 20-160 m over the ground far off the road, thrown at up to
45 m/s across and -30 to +40 m/s up (`out77.js`), or thrown up near the road (`air77.js`).

| | Dropped off the road: round 76 | round 77 | Thrown up by the road: round 76 | round 77 |
|---|---|---|---|---|
| Energy jumping more than 10 J/kg in one step | 13 runs | 0 | 7 | 2 |
| Largest jump in one step | 157 J/kg | 9.7 | 139 | 11.0 |
| Heaviest load on a wheel | 6.2 MN | 120 kN | 2.3 MN | 120 kN |

The two jumps over 10 J/kg left are cars tumbling at 26-27 rad/s as they strike the ground, a twentieth of the energy
they carry.

**A car tumbling in the air** (`spin77`, 2 s, no ground; energy in kJ, start to end):

| Single-seater, starting spin | 3.7 rad/s | 10.8 rad/s | 19 rad/s |
|---|---|---|---|
| Round 76 | 5.80 to 5.88 | 45.6 to 57.2 | 142 to 489 (spin to 52 rad/s) |
| Round 77 | 5.80 to 5.88 (as before: under 6 rad/s) | 45.6 to 45.6 | 142 to 142 |

Above 6 rad/s the energy and the angular momentum are kept to within 0.1 %, a rally car's as the single-seater's.

**Race Friends, two real pages** (`harness/mp77race.js`: two browsers joined through the race server on this machine,
the Ballista, four meetings a run: side by side wheel to wheel with no gap and 10 cm into each other, a front wheel
behind the other's rear wheel, and side by side closing fast):

| The Ballista | Round 76 (7 runs, 28 meetings) | Round 77 (8 runs, 32 meetings) |
|---|---|---|
| Cars that rose faster than 6 m/s | 5 (fastest 21.4 m/s, to 14.1 m up) | 0 (fastest 3.7 m/s) |
| Cars flung past 40 m/s (the meetings run at about 35) | 18 (fastest 67.2 m/s) | 0 (fastest 39.2 m/s) |
| Cars whose motion broke down (not finite), spinning at 109-155 rad/s first | 3 | 0 |

Four of round 77's runs are on the final website build, four on the build just before it (which differs only in a
single car's own crash: the tumble rule's 6 rad/s and the strut sum's order). A closed car (the Tasman 6R) was not
thrown in either round's runs (fastest rise 4.6 m/s in round 76, 5.5 in round 77, where a nose struck a rear corner;
none past 39.2 m/s).

**Two cars in one page, the other's word late** (`harness/mp77.js`: 42 meetings of two Ballistas on a level plane, side by
side at three gaps, three closing speeds and three offsets, wheel behind wheel, nose to tail, nose into side, wheel onto
wheel from above; each car moved only by its own step against the other as last heard of, 0, 25 or 100 ms old):

| | 0 ms: round 76 | round 77 | 25 ms: round 76 | round 77 | 100 ms: round 76 | round 77 |
|---|---|---|---|---|---|---|
| Rose faster than 3 m/s | 0 | 0 | 3 | 0 | 0 | 0 |
| Fastest rise | 1.5 m/s | 1.6 | 6.9 | 1.9 | 2.7 | 2.8 |
| Most speed gained side by side | 1.3 m/s | 0.6 | 7.3 | 1.2 | 2.1 | 0.9 |

During the work the 25 ms case also caught two cars in round 77's first attempt climbing each other's leaning sides (to
35 m/s up) and, once that was level, a long tangle that spun both up to 40 rad/s and flung one at 100 m/s: the level
push and the energy guard are what stopped them.

**The drawing** (`harness/vis77.js`, the failure forced: a wheel's hub below the ground, live and in a replay): round 76
draws the tyre as a black disc several times its size (the screenshots); round 77 draws it squashed no more than 95 % of
its section and not at all with no load. Picture: `results/r77/vis/tyre_blob_before_after.jpg`.

**Unchanged where nothing went wrong:**

- The seeded stages and the hash's own drive: as round 76 on both builds (`890ffbd78ac8`, and `fa8afef7b331` with round
  66's air off); every car's set-up as before (`7ea1625c493d`).
- A stage crew's full drives (`div77.js`, the same seeds in both rounds, the car's place compared bit for bit every
  step): the forest stage the same for all 361 s (and two with the ring tyre, 351 and 247 s); the others the same until
  a crash where round 77's rules act: a spin past 6 rad/s (fast, 174.5 s; twisty, 83 s; red earth, 18.6 s, the car falling
  back off two wheels) or a wheel slammed 15 cm into a sudden rise at 100 kN (cedar, 49.5 s).
- Live on both builds: the page runs, the sound worklet runs, nothing not finite, the replay plays; round 52's page test
  on the artifact build passes (its modules, Real roads, Monaco opened and reopened, a night drive in the rain, the
  replay), no page errors.
- Cost of a step (`bench66.js`, one car alone and with eleven others near it, three runs each): 50-60 microseconds a car
  in both rounds; the runs' own scatter (35-66) is larger than any difference.

## Limits

- **The race test runs both pages on one machine** over a local race server: real network lateness is not in it (the
  in-page test adds 25 and 100 ms of it).
- **A tyre's tread climbing another's** (the wheel-over-wheel launch of real open-wheel racing, from the two treads
  turning against each other) is not modelled: cars meet by their bodies' and wheels' boxes, not their tyres' spin, and
  two cars' sides now push each other only along the ground.
- **A car swatted by another's spinning tail** gains no energy from that spin (the guard above): it is deflected, not
  flung. Real cars spinning into others are rare and slow (a few rad/s); the guard is what keeps a late word from
  pumping energy into both.
- **With the word late, a car struck from behind still takes more than its share**: at 15 m/s closing and 25-100 ms late,
  the struck car gains up to 15 m/s (9 with no lateness). As round 76; not a launch.
- **A blow past the rim's crush** is now a hard stop, as the body's own blows are: a car slid fast into a drain's wall
  stops on it (and may be damaged) rather than bounce off a spring.
- The tyre as drawn in a replay is squashed along the car's own up, by its recorded load; the ground's lie under it is
  not recorded, so on a steep bank it can look a little off the ground's line.
- Matched by measurement and pictures; nobody has driven it.

## Files

- `patches/r77.py` (the build's replacements), `build77.sh`, `notes/stamps77.txt`.
- Harnesses: `harness/wheel77c.js` (random search at the road's edge), `air77.js` (thrown up near the road), `out77.js`
  (dropped far off the road), `wheel77.js`, `wheel77b.js`, `pen77.js` (a stage crew's deepest presses), `div77.js` (where
  two builds' drives part), `mp77.js` (two cars in one page), `mp77race.js` (a real two-page race over the race server),
  `vis77.js` (the drawing, with the failure forced); `tools/sum77.py`, `tools/mpsum77.py`, `tools/mpagg77.py` (summaries).
- Results: `results/r77/` (`final/` holds every check above, `final/race/` the race runs' logs;
  `vis/tyre_blob_before_after.jpg`); round 76's own runs of the search and the drops are `results/r77/fuzz_s*_76b.txt`,
  `out76b.txt`.

## Published

- **Artifact**: `work/art77/index.html` and the new `wv77.js` over `1796541646-b276` (now `1796661362-3335`), read back by
  hash.
- **Website**: `work/site77/index.html`, `index.html.br` and `index.html.gz` with `src/round76/` and `src/round77/`, commit
  `55debfa` on `main`; fetched back from GitHub Pages and Render by hash (`notes/fetchback77.sh`).
