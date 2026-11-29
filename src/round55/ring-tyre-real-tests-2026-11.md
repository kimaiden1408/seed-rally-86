# Ring tyre against FTire and real tyres (round 55)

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

**Requests (29 November):**
- 19:15: evaluate whether the Flexible Ring tyre, its heat and its wear are implemented accurately against real-life specs (with cosin's three FTire documents).
- 19:33: run endurance, performance and stress tests in the same conditions and with the same tyre specs as real test data, compare, and match the model to real tyres.

## In short

- **Built like FTire, simplified in four places.** The pressure laws, dynamic stiffening, rubber stiffness from Shore hardness and the wear law follow FTire. The differences:
  - the belt is solved for its steady state, so it doesn't vibrate;
  - the contact grid is about 10 times coarser;
  - friction has no peak at small sliding speeds;
  - the heat model has no road conduction.
- **Against a measured tyre**, TNO's 205/60 R15, built to its specs with four numbers fitted:
  - vertical stiffness is within 6% from 1 to 8 kN and from 1.8 to 2.6 bar;
  - standing stiffness, slip stiffness, relaxation length, peak side grip and side force across pressures are within 8% (slip stiffness at 2.6 bar: −11%);
  - rolling resistance is within 6% up to 80 km/h.
- **Not matched, and not changed in round 55: the lateral mechanics.** These need their own round:
  - pneumatic trail is about half the measured;
  - cornering stiffness keeps rising with load (+67% at 8 kN), where the real tyre's levels off;
  - camber thrust has the wrong sign;
  - peak braking and driving grip is 4–12% low.
- **Obstacles** (the measured cleat runs in the FTire paper):
  - peak loads are within −13% to +10%;
  - the belt's rebound and ringing are missing, and the fore-aft force is far too small at speed;
  - with the road sampled the way the game samples it, a 28 mm cleat's peak comes out 15–24% under the measured.
- **Heat was wrong, and round 55 fixes it.**
  - Before: the ring counted slip work that its contact rows missed as rubber hysteresis. A front tyre took about 3 kW of it and ran 87–105 °C on stages where the classic tyre ran 49–65 °C.
  - Now the fronts run 59–63 °C on tarmac and 50–56 °C on gravel.
  - The hot pressures are inside DMACK's 2.0–2.4 bar range.
  - Front wear is within 5% of the classic tyre's.
- **Rolling resistance now follows load like the measured tyre:** a load exponent of 1.04 against 0.90 (it was 1.86). At the ISO 28580 point it is 0.0087 against 0.0093.

## 1. Against FTire: how it is built

| Part | FTire | The ring | Verdict |
|---|---|---|---|
| Belt | Ring of elements with 5 degrees of freedom each, integrated in time, valid to about 200 Hz | 96 Fourier modes solved for the steady rolling state each step (spin tension and Coriolis terms included) | Simplified: no belt vibration |
| Sidewall and pressure | Stiffness scales with pressure (about 0.2 + 0.8 × relative pressure); dynamic stiffening | The same laws | Same |
| Tread | 5–50 blocks per belt element | 10 rows × 5 columns, placed over the patch | About 10× coarser (§2 says what that moves) |
| Rubber stiffness | Young's modulus from Shore A | The same relation | Same |
| Losses | Dry-friction hysteresis elements plus modal damping (FTire itself calls its damping of limited accuracy) | Loss factors and viscous damping. From round 55 they fall with load, as dry friction's equivalent loss factor does | Equivalent in effect from round 55 |
| Friction | Table over 4 sliding speeds × 3 pressures, rising to a peak at small sliding speed; temperature shifts it | Falls with pressure (^−0.3) and with sliding speed; temperature acts through the compound's window | Simplified: no low-speed peak |
| Ground | About 1° of wheel rotation per step (0.25–0.5 ms) | 240 Hz, sub-steps of up to 0.6 rad; road sampled on 3 lines every 2.5 cm, solids exact | Coarser: short obstacles blur at speed |
| Heat | Three regions: the structure (one temperature) and the tread out of and in the patch (a temperature per tread element, so it varies round the tyre); conduction into the road; convection strongly dependent on speed; the filling gas. Fitted from the rises at 25/50/100% of top speed and two time constants | Per column a skin and a body, then carcass, gas and rim; convection 18 + 1.6·v W/K; gas at constant volume | Simplified: no road conduction, no variation round the tyre |
| Wear | Rate = c × (friction power)^e per element. Changes the shape, stiffness, mass and heat capacity | Per column ∝ friction power × abrasiveness × compound × overheating (e = 1). Changes the tread's shear stiffness and grip | Simplified: no change of radius, mass or heat capacity |
| Not in the ring | Air cavity resonance, non-uniformity, the tyre slipping on the rim | – | Missing |

## 2. Against a measured tyre

**How it was tested:**
- **The tyre.** TNO measured a 205/60 R15 car tyre and published it as MF-Swift 6.2 data (2013; nominal load 4 kN, 2.2 bar). "Measured" below is TNO's model of those measurements.
- **The build.** The ring was built from that tyre's size, belt mass (7.7 kg), vertical stiffness curve, standing stiffness and rolling resistance.
- **Four numbers fitted, at 4 kN:**
  - the tread's shear factor, to the cornering stiffness;
  - the longitudinal factor, to the slip stiffness;
  - the loss scale, to rolling resistance at 72 km/h;
  - friction, to the side-force peak.
- **Everything else is a prediction.** The figures are round 55's (round 54 differs only in rolling resistance, in the second table).

| Quantity | Conditions | Ring | Measured | Difference |
|---|---|---|---|---|
| Deflection (mm), 2.2 bar | 1 / 2 / 4 / 6 / 8 kN | 5.6 / 10.5 / 20.8 / 30.5 / 39.7 | 5.3 / 10.5 / 20.3 / 29.6 / 38.4 | 0 to +4% |
| Deflection (mm), 8 kN | 1.8 / 2.6 bar | 45.8 / 34.5 | 43.5 / 34.4 | +5% / 0 |
| Standing stiffness (kN/m), lateral / longitudinal | 4 kN | 154 / 358 | 158 / 382 | −3% / −6% |
| Cornering stiffness (kN/rad) | 2 / 4 / 6 / 8 kN | 24.5 / 51 / 77.8 / 100.7 | 32 / 52.5 / 60.3 / 60.4 | −23% / −3% / +29% / +67% |
| Peak side grip μy (slip angle at the peak) | 2 / 4 / 6 / 8 kN | 0.95 (15°) / 0.88 (12°) / 0.84 (12°) / 0.80 (12°) | 0.91 (8°) / 0.88 (10°) / 0.85 (10°) / 0.81 (12°) | Within 4%; the peak 0–7° later |
| Pneumatic trail at 1° (mm) | 2 / 4 / 6 / 8 kN | 10.8 / 15 / 17.6 / 18.5 | 14.1 / 27.3 / 39.6 / 51.2 | −23% to −64% |
| Peak aligning torque (N·m) | 2 / 4 / 6 / 8 kN | 8 / 25 / 58 / 91 | 13 / 47 / 88 / 131 | −31% to −47% |
| Camber thrust (N/°) | 4 kN | −7.8 | +62.8 | Wrong sign |
| Slip stiffness (kN per unit slip) | 2 / 4 / 6 / 8 kN | 38.5 / 86.1 / 135.9 / 195.7 | 35.9 / 85.2 / 136.4 / 182.9 | 0 to +7% |
| Peak μx, driving / braking | 4 kN | 0.92 / 0.97 | 1.04 / 1.04 | −12% / −7% (across the loads: driving 8–12% low, braking 4–7% low) |
| Contact patch, length × width (mm) | 2 / 4 / 6 / 8 kN | 90×160 / 134×160 / 157×160 / 190×160 | 87×121 / 132×141 / 169×151 / 203×156 | Length within 7%; the width never changes |
| Side force at 0.5° (N) | 1.8 / 2.2 / 2.6 bar, 4 kN | 491 / 465 / 407 | 513 / 463 / 413 | Within 4% |
| Slip stiffness (kN per unit slip) | 1.8 / 2.2 / 2.6 bar | 98 / 87 / 73 | 93 / 87 / 82 | +5% / 0 / −11% |
| Aligning torque at 1° (N·m) | 1.8 / 2.2 / 2.6 bar | 16.4 / 13.4 / 11.5 | 25.4 / 25.0 / 24.1 | −35% to −52% |
| Peak μy | 1.8 / 2.2 / 2.6 bar | 0.910 / 0.875 / 0.871 | 0.913 / 0.878 / 0.860 | Within 1.3% |
| Rolling resistance coefficient | 4 kN; 18 / 60 / 80 / 108 / 144 / 200 km/h | 0.0073 / 0.0089 / 0.0091 / 0.0091 / 0.0112 / 0.0113 | 0.0075 / 0.0086 / 0.0093 / 0.0106 / 0.0135 / 0.0225 | Within 6% up to 80 km/h; −14%, −17%, −50% above |
| Effective rolling radius (mm) | 4 kN, 60 km/h | 313.7 | 304.3 | +3.1% (the ring rolls at about its unloaded radius) |
| Relaxation length (m) | 4 kN | 0.348 | 0.338 | +3% |
| Modes (Hz): wind-up / fore-aft and vertical / lateral / yaw and camber | | 57 / 65 / 35 / 47 | 68 / 77 / 41 / 53 | −12% to −16% |

**Rolling resistance by load, the one thing round 55 changed here** (60 km/h, 2.2 bar; the ISO 28580 point is 80% of the load index's load, 80 km/h, 2.1 bar):

| | 2 kN | 4 kN | 8 kN | Load exponent of the force | ISO 28580 point (4.83 kN) |
|---|---|---|---|---|---|
| Round 54 | 0.0050 | 0.0089 | 0.0165 | 1.86 | 0.0102 |
| Round 55 | 0.0100 | 0.0089 | 0.0105 | 1.04 | 0.0087 |
| Measured | 0.0092 | 0.0086 | 0.0081 | 0.90 | 0.0093 |

**What moves the lateral mechanics.** 33 variants of round 54's ring, each with its own parameters changed, were run against the same tyre (`results/variants`). No single change fixes trail, camber thrust and the levelling of cornering stiffness together:
- **Contact grid.** 16 rows or 8 columns change cornering stiffness by 2% or less. 16 rows raise trail at 6–8 kN by 20–26%, which is still under half the measured.
- **The belt's lateral bending** (×0.1, ×10): no effect.
- **The belt's torsion** (×10, ×100): camber thrust becomes −1.5 / +16.8 N/°; nothing else changes.
- **The carcass coupling:** camber thrust runs from −38 to +16 N/° across its range. The setting that makes it positive also stiffens cornering at 8 kN by 16%.
- **The tread's compression-to-shear ratio** (3 → 0.6):
  - camber thrust +22 N/°, trail 16–28 mm, and cornering stiffness levels off (85 kN/rad at 8 kN);
  - but the rolling resistance's load exponent rises to 2.06.
- **All of these combined:** camber +33 N/°, but cornering stiffness 126 kN/rad at 8 kN.

The ring's trail stays at about a tenth of the patch length at every load. A simple brush tyre gives a sixth; the measured tyre a sixth to a quarter. So the side force builds too evenly along the patch. The likely causes are how the patch's pressure and the belt's sideways give are shared along and across it, together with the patch's fixed width. That is a round of its own.

## 3. Obstacles: the FTire paper's measured cleat runs

**How it was tested:**
- **The measurements.** Gipser's ADAMS/FTire paper measured a wheel on a fixed spindle at 2,950 N rolling over a flat triangle (200 mm long, 10 mm high) and over a cleat (28 mm long, 10 mm high) at 40, 80 and 120 km/h.
- **The ring.** The TNO-built ring was run at the same load and speeds, free to spin, over the exact shapes. It was run again over the same shapes sampled the way the game samples a road (every 2.5 cm).
- **Reading the plots.** The measured values were read off the paper's plots (±100 N). The paper's tyre is not the TNO tyre, so this compares shape and size, not exact values.

| Obstacle, speed | Peak load (N): ring / measured | Lowest load after it (N): ring / measured | Fore-aft force (N): ring / measured |
|---|---|---|---|
| Triangle, 40 km/h | 4,396 / ~4,000 | 2,922 / ~2,650 | +1,160 −910 / +1,850 −1,100 |
| Triangle, 80 km/h | 4,317 / ~4,550 | 2,827 / ~2,150 | +370 −400 / +1,300 −1,300 |
| Triangle, 120 km/h | 4,248 / ~4,900 | 2,785 / ~1,100 | +380 −560 / +650 −1,200 |
| Cleat, 40 km/h | 4,202 / ~4,100 | 2,884 / ~2,250 | +700 −580 / +1,600 −1,050 |
| Cleat, 80 km/h | 4,277 / ~4,250 | 2,859 / ~2,000 | +200 −190 / +850 −1,450 |
| Cleat, 120 km/h | 4,297 / ~4,500 | 2,877 / ~1,600 | +10 −90 / +600 −750 |
| Cleat as the game samples it, 40 / 80 / 120 km/h | 3,486 / 3,422 / 3,424 | | |

- **Peaks: good.** The peak loads are within −13% to +10%.
- **Missing: the rebound and the ringing.** After the obstacle, the real wheel load drops to 1,100–2,650 N and rings at about 85 Hz. FTire's own simulation in the same plots shows both (its dips a little shallower at 120 km/h). The ring's load never drops below about 2,800 N, because its belt doesn't vibrate.
- **Fore-aft force: too small at speed.** It is 17–56% low at 40 km/h and 42–98% low at 80–120 km/h. That force comes from the belt's fore-aft dynamics and from how the patch rides over the edge, which a steady-state belt and 4 ms steps don't resolve. At 120 km/h one step covers 14 cm, more than the patch is long.

## 4. Heat, pressure and wear

### On stages

**How it was tested:**
- **The driving.** The game's stage driver drove the player's car at 0.9 pace, without driving errors and with damage off, over three stages in a row on one set of tyres.
- **Tarmac** ("lanes", stages 41–43): 19.5 km, air at 23 °C, soft tarmac tyre, 1.95 bar cold.
- **Gravel** ("fast", stages 11–13): 19.7 km, air at 18.5 °C, soft gravel tyre, 1.75 bar cold.
- **The reference.** The classic tyre is the game's other tyre model, tuned to these ranges in earlier rounds.

| End of each stage | Classic | Ring, round 54 | Ring, round 55 |
|---|---|---|---|
| Tarmac: front temperature (°C) | 60–65 | 87–96 | 59–63 |
| Tarmac: rear temperature (°C) | 51–55 | 66–71 | 49–52 |
| Tarmac: front hot pressure (bar) | 2.32–2.37 | 2.53–2.60 | 2.30–2.34 |
| Tarmac: front wear after 19.5 km | 7.8–7.9% | 4.8–5.2% | 8.1–8.2% |
| Gravel: front temperature (°C) | 49–56 | 90–105 | 50–56 |
| Gravel: rear temperature (°C) | 44–49 | 77–87 | 46–51 |
| Gravel: front hot pressure (bar) | 2.04–2.10 | 2.31–2.41 | 2.04–2.06 |
| Gravel: front wear after 19.7 km | 25–27% | 38–43% | 24–26% |

**Where the heat goes (round 55, per tyre, average over a stage):**
- Tarmac fronts take 1.0–1.1 kW of hysteresis and 1.1–1.4 kW of sliding heat. The rears take 0.9–1.0 kW and 0.6–0.9 kW.
- Gravel fronts take 1.5–1.9 kW of hysteresis and 0.75–0.9 kW of sliding heat.
- Round 55's first try (the load scaling alone) still gave the tarmac fronts 3.0–3.1 kW of hysteresis and only 0.37 kW of sliding heat on the first stage, at 78–80 °C (`results/stages/heat55_lanes`).

**Against real ranges:**
- **The compound's window.** The game's windows come from Pirelli's figures (see the tyre eras doc). The HUD shows green from 49 to 64 °C for the soft tarmac tyre and from 38 to 52 °C for the soft gravel tyre.
  - Round 55's tarmac fronts sit inside it.
  - Its gravel fronts sit inside it or just above.
  - Round 54's were 23–53 °C over the top.
- **Hot pressures.** DMACK gives 1.8–2.0 bar cold and 2.0–2.4 bar hot for its gravel tyre. Round 55's 1.75 bar cold becomes 2.04–2.06 hot.
- **Tyre life.** Pirelli says its gravel tyre has to keep its performance over stages of up to 50 km. Rally1 crews normally get 28 tyres for a whole gravel rally.
  - At these stages' rate, the soft gravel front would be about two-thirds worn after 50 km, and fully worn after about 78 km. That is consistent with a tyre lasting about a loop, but there is no measured wear rate to check it against.
  - The tarmac front's life (about 240 km) is unchecked and may be long.

### On the rig: FTire's identification runs

**How it was tested:**
- FTire fits its heat model from runs at 25, 50 and 100% of top speed.
- The rig ran the soft tarmac tyre at the car's static load (3,379 N), 15 °C air and 1.85 bar cold. It held 2° of slip angle for 30 minutes at 50, 100 and 200 km/h, then ran 0° and 4° at 100 km/h.
- No measured runs exist for these conditions, so these show the change and the time constants.

| Run | Body temperature (°C): round 54 → 55 | Round 55 hot pressure (bar) | Round 55 time to 63% of the rise |
|---|---|---|---|
| 50 km/h, 2° | 56.0 → 40.8 | 2.03 | 240 s |
| 100 km/h, 2° | 69.7 → 50.8 | 2.10 | 150–180 s |
| 200 km/h, 2° | 85.6 → 61.2 | 2.17 | 80–120 s |
| 100 km/h, 0° | 42.1 → 36.5 | 2.02 | 180 s |
| 100 km/h, 4° (10 min) | 115.4 → 77.8 (outer edge's surface 99) | 2.26 | 110–180 s |

What this shows:
- **Wear at a steady slip angle.** At 100 km/h and 2° it is now 0.25% per km. Before it was 0.008%: the slip work the rows missed was not counted as sliding at all.
- **The skin is nearly as slow as the body.** In these runs the tread skin takes 80–240 s to reach 63% of its rise, the body 95–240 s. A real tread's surface reacts in seconds.

## 5. What round 55 changed

1. **The ring's losses fall with load.**
   - All the loss factors (the tread's and belt's hysteresis and their viscous damping) scale by (nominal load / load)^1.2, per wheel.
   - The load is smoothed over 0.1 s and taken in steps of 13%, so the cached solutions stay reusable.
   - The exponent 1.2 was fitted against the TNO tyre's rolling resistance from 2 to 8 kN, from a sweep of 1.0–1.4.
   - Why: FTire's losses come from dry friction, whose equivalent loss factor falls as the deflection grows. With fixed factors, the ring's rolling resistance force grew as load^1.86.
2. **The slip work the contact rows missed is friction, not hysteresis.**
   - What the rows miss: a tread block still sheared as it leaves the patch between two rows lets its shear go as it lifts. A real tread, its pressure falling to nothing at the patch's end, slides it off against the road.
   - That work now counts as friction. It heats the tread's surface by the surface's share (the rest goes into the road) and wears the tread, spread over the columns by their load.
   - Only what is left beyond the whole slip work is hysteresis.
3. **The effects:**
   - The stage and rig results above.
   - Cornering stiffness, slip stiffness and grip move by 2% or less; trail and aligning torque at 6–8 kN rise 4–8%.
   - Stage times on the ring change by −2.5% to +2.1%.
   - The stages and the crews are untouched: 13 seeded stages hash the same on rounds 54 and 55.
   - Repeats and flashbacks stay bit-identical.
   - The ring costs 0.69–0.88 ms per car step across the website and artifact builds (round 54: 0.83–0.87; the classic tyre 0.09–0.10).
   - The caches' caps were raised (solutions 400 → 600, kernels 700 → 1,400, about 1.7 KB each), because each load step is a separate entry.

## 6. Still off, most important first

1. **Lateral mechanics** (§2):
   - trail is half the measured, so steering is light;
   - cornering stiffness doesn't level off with load;
   - camber thrust has the wrong sign;
   - the side-force peak comes late.

   It needs a round on the patch: how pressure and the belt's sideways give are shared along and across it, and a patch that widens with load. Then a refit to the TNO tyre at four loads.
2. **Peak braking and driving grip, 4–12% low.** Friction needs FTire's rise to a peak at small sliding speeds (a table over sliding speed and pressure), then a refit.
3. **Obstacles at speed** (§3): no rebound or ringing, and too little fore-aft force. This needs:
   - the belt's lowest modes integrated in time;
   - finer sub-steps where the ground under the patch changes fast;
   - the road sampled finer than 2.5 cm under the tyre, or kerbs and steps kept as exact shapes.
4. **Rolling resistance above 100 km/h** is up to half the measured. It needs a speed term (MF uses one in v⁴) or the vibrating belt.
5. **Rolling radius.** The ring rolls at about its unloaded radius, 3% bigger than the real tyre's. The wheel turns 3% slower than it should, which the speedometer and the slip assists see.
6. **Modes are 12–16% low.** The sidewall's stiffness to the rim needs fitting to the measured modes.
7. **Heat:**
   - no conduction into the road, which matters on hot or cold tarmac and needs a road temperature;
   - the skin is as slow as the body;
   - nothing varies round the tyre.
8. **Wear** doesn't change the tyre's radius, mass or heat capacity, and its rates are unchecked against real ones.
9. **A test drive on the maquis stages failed inside the game's own code.** It stopped with "Cannot read properties of undefined (reading 'y')" in `locate` → `roadYAt` after the car left the road. This is possibly a game bug, not yet looked at. The maquis and mountain stages were not completed on the ring for round 55.

## Tests

Harness in `src/round55/harness`, results in `src/round55/results`:
- `ftreal.js` on rounds 54 and 55: the TNO tyre's vertical, patch, standing, lateral, longitudinal, camber, pressure, rolling resistance (ISO 28580 point included), relaxation and modes (`mf62.js` evaluates the MF side).
- `variants*.sh`: the 33 variants of the ring's parameters.
- `ftcleat.js`: the paper's triangle and cleat at 40, 80 and 120 km/h, exact and sampled as the game samples the road.
- `ftev.js EXP=heat` on rounds 54 and 55. For round 55, the rig's own copy of the heat split was first brought into line with the wheel step's; before that it gave round 54's numbers.
- `ftstage.js`: stage runs on the classic tyre and on rounds 54 and 55, plus one stage on round 55's artifact build.
- `ft55chk.js`: seeded repeat, flashback copy and cost, on round 54's website and round 55's website and artifact.
- Stage hashes on rounds 54 and 55 (13 seeded stages).
- The test copy, checked by hash after the update.

## Limits, plainly

- **The force data is not a rally tyre.** "Measured" is TNO's model of measurements of one 205/60 R15 car tyre, not the raw measurements. No rally tyre (gravel 205/65 R15, tarmac 235/40 R18) has published data like it.
- **The ISO 28580 figure** is TNO's model evaluated at the ISO conditions, not an ISO measurement of that tyre.
- **The obstacle comparison** reads values off the paper's plots, and its tyre is not the TNO tyre.
- **No measured temperatures exist for these conditions.** The stage comparison uses the game's own windows (from Pirelli's figures) and DMACK's pressures; the rig runs have no measured counterpart.
- **Tyre life is unverified** against real wear rates.
- **The stage runs are limited:**
  - two stage kinds, three stages each, at one air temperature each;
  - driven by the game's own driver at 0.9 pace, not by a person;
  - hot gravel (maquis) and the mountain stages were not completed on the ring for round 55.
- **The rig copies the heat code.** It repeats the wheel step's heat split in its own code; it doesn't call the same function.

## Files

- **Branch `round55`:** `src/round55/` holds the README, `build55.sh`, `patches/r55.py`, `notes/stamps55.txt`, `harness/` and `results/`.
- **Builds:** website F04B (on 1C40) and artifact AB82 (on 2E24). The hashes are in `notes/stamps55.txt`.
  - The artifact's ring module is now `ft55.js`; `ft51.js` stays beside it, unused.
- **Test copy:** version 1795953158-c284 (index.html 0543f1f7…, ft55.js 8fbe1707…).

## Sources

1. cosin, *FTire – Flexible Structure Tire Model: Modelization and Parameter Specification*, revision 2022-1 (uploaded).
2. M. Gipser, *The FTire Tire Model Family* (uploaded).
3. M. Gipser, *ADAMS/FTire – A Tire Model for Ride & Durability Simulations* (uploaded): the obstacle runs, figures 5 and 6.
4. TNO / Delft-Tyre, MF-Tyre/MF-Swift 6.2 data for a 205/60 R15 (2013), in OpenTire's sandbox: https://github.com/OpenTire/sandbox (`MFeval_to_C++/TNO_car205_60R15.tir`).
5. DMACK motorsport catalogue (gravel tyre pressures): https://dmacktires.com/pdf/en.download_motorsport_catalogue.pdf
6. Pirelli, *Gravel tyre: playing fast and loose* (stages of up to 50 km, up to 200 km/h): https://racingspot.pirelli.com/global/en-ww/race/gravel-tyre-playing-fast-and-loose
7. Motorsport.com, *Tyre allocation increased for WRC Rally1 crews in Chile* (28 tyres for a gravel rally normally): https://www.motorsport.com/wrc/news/tyre-allocation-increased-for-wrc-rally1-crews-in-chile/10853796/
8. The game's compound windows: `claude/tyre-eras-2026-11.md` (from Pirelli's rally tyre data).
