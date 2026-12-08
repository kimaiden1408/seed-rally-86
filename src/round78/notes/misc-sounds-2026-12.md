# Miscellaneous sounds from the FMOD recordings (round 78, December 2026)

**Status: live since 8 December** (22:26-22:33 Korea time), published together with rounds 78-82: artifact version `1796736469-5bb6` of "Seed Rally 86" (build EEA5) and website commit `b5aa3c8` on `main` (build 373E), with the race server fix `ec47092`. The page and all 42 course files were read back by hash from the artifact, GitHub Pages and the race server on Render (see round 82's write-up). This round's own builds (B40D, 5FE1) are superseded by round 82's.

Request (8 Dec 2026): two FMOD banks of clean miscellaneous recordings. Work out what makes each sound physically,
analyse the waveforms in detail, and make the game's sounds work the same way.

The recordings were used only to measure. Nothing from them is in the game: every sound is still made sample by sample
from what the car and the crew are doing.

## The recordings

There are two FMOD Studio banks (FSB5, 16-bit PCM): 27 clips in the first and 31 in the second. The banks' event
lists, parameters (speed 0-500, impact_speed 0-1000, impact_angle 0-180, dirtiness, decay, distance) and the sound
designer's curves were decoded to find which clip belongs to which event. Each clip was measured in third-octave bands
(from its level, how bursty it is, its onsets and its envelope's beat) and, family by family, more closely: harmonics,
blow timing, average blow shape, decay times and ringing lines (`tools/ana78.py`, `zoom78.py`, `cmp78.py`).

## What makes each sound, and what was measured

**Kerb** (3 clips; a fourth, "digital", is a synthetic comb at 56.7 Hz). A tyre rolling over ribs is struck once per rib,
so the rumble is a harmonic series on v / pitch. Each blow has two parts:
- the tyre pushed up over the rib: smooth, and longer the slower the car;
- the tread striking the rib's edge: a click that hardens with speed.

The blows ring the tyre's vertical mode (about 80 Hz), its air cavity (212 Hz) and the body (about 430 Hz).

| Recorded kerb | Strongest | Envelope | Harmonics above the noise between them |
|---|---|---|---|
| 36.6 blows a second | 73 Hz (2nd harmonic) | 11 dB down by the 3rd, 33 dB down at 440 Hz | 10-20 dB up to 500 Hz |
| 71.9 blows a second | 431 Hz (6th) | harmonics 1-6 within 7 dB, 25 dB down at 900 Hz | 15-23 dB to the 6th, 8-11 dB to the 11th |
| 101.3 blows a second | 203 Hz (2nd) | 20-30 dB down all the way out to 2.5 kHz | 10-35 dB |

The faster the car, the brighter the kerb, because the blow gets shorter. The model, fitted to all three at once,
matches harmonics 2 to 20 within 5.0 dB rms (`tools/kerbfit78b.py`).

**Wheel guns** (6 clips of screwing and unscrewing, 5 pit-stop guns). These are air impact wrenches: a motor spins a
hammer that strikes an anvil whenever the nut resists.
- Blows come 21.5-36 a second (24, 36, 32, 29 and 32 in the clearest stretches), and their spacing varies by 10-20%.
- The hammering's spectrum has a hump at 250 Hz and a shelf within about 4 dB out to 2.5 kHz. It is 12 dB down at
  3.15 kHz, 18 dB at 5 kHz and 23 dB at 8-12.5 kHz.
- The pit guns' exhaust hiss runs flat to 12.5 kHz.
- Spin-up, free running and spin-down can all be seen.

A rally crew on a stage carries an electric impact wrench, a spare battery and a manual brace as backup (Škoda
Motorsport's description of its car's kit).

**Wheel off and on** (4 clips). A wheel pulled off its hub or slid on and seated gives several clunks (sliding,
catching, seating). Their strongest lines are at 157-290 Hz, with more at 560-900 Hz and at 1-3.4 kHz, 10-20 dB down.
Each clunk falls 20 dB in 15-70 ms.

**Crashes:**
- **Car into car** (2 clips): 0.35 s long, strongest at 160-250 Hz, within 10 dB from 125 Hz to 1 kHz, centroid
  256-329 Hz, 20 dB down in 19 ms.
- **Car into a concrete wall** (4 clips): strongest at 125-200 Hz (630 Hz in one), reaching 2.5-3.15 kHz, centroid
  205-620 Hz, 20 dB down in 42-70 ms.
- **Heavy thumps** (3 clips): 63-315 Hz, centroid 147-308 Hz.

**Stones** (3 clips): strongest at 125-500 Hz, centroid 446-669 Hz, each hit 20 dB down in 19-39 ms, 4-7 hits a second.
The panel struck rings longer than the game's did.

**Surfaces:**
- **Grass** is mostly rumble and lumps: one clip strongest at 25 Hz (centroid 151 Hz), another at 80 Hz (63-200 Hz),
  with bumps about 10 a second and 19 onsets a second. The blades' swish (50 Hz-10 kHz) is 26 dB quieter.
- **Gravel**, close up: flat from 100 Hz to 8 kHz, strongest at 2.5 kHz, a steady hiss. A gravel trap ploughed: strongest
  at 1 kHz.
- **Sand**: flat to 8 kHz. **Dirt**: a steady hiss with a centroid of 880 Hz. **Old tarmac**: a rumble with a centroid
  of 367 Hz.

**A flat tyre's flutter** (the "tyre rolling" event): 9.8 slaps a second, one per turn at about 67 km/h, all of it
between 25 and 250 Hz (centroid 108 Hz).

**An aircraft passing far overhead** (19.5 s):
- It rises from about 1 s to 7 s, and all its energy is below 1 kHz.
- Against 250 Hz: 125 Hz is level, 500 Hz is 8 dB down, 1 kHz 25 dB down and 2 kHz 50 dB down (the air absorbs the top).
- The spectrum has ripples about 110 Hz apart. This is the ground's reflection reaching the microphone about 3.1 m behind
  the direct sound, which is what an ear 1.5 m up hears from directly overhead.
- It swells over 0.2-0.4 s as the air's turbulence moves it.

## What the game did, and does now

| Sound | Before | Now |
|---|---|---|
| A circuit kerb's ribs (0.5 m apart, depth 0.3 of the kerb's height: 9 mm on 3 cm kerbs, 12 mm on 4 cm apex kerbs) | heard as plain tarmac | a blow per rib under each tyre (`rwKerbRib` gives the depth; the sound model turns it into blows and clicks rung through 80, 212 and 430 Hz), heard inside and out |
| A wheel changed on a stage | silent (one metal "rip" at the end of each job) | the jack pumped up, the nuts undone, the wheel pulled off and set down, the spare lifted on and seated, the nuts done up, the car let down. Modern-era crews use the electric wrench (`Gun78`); older crews use the brace |
| A circuit's concrete walls (oval, pit wall, rallycross start lane, tunnel portals), concrete safety and noise barriers, concrete blocks | "a stone wall": stones and mortar coming off it for 0.3-0.9 s | concrete: a hard crack, a heavy thump, the shell crumpling, a short grind along the face, nothing falling off |
| A tyre wall hit | silent: its hits were posted as `tyres`, a name the sound never listened for | heard as tyres |
| A light touch between two cars | a long crush (20 dB down in 41 ms at 4 m/s, 107 ms at 8) | a short hollow knock (31 ms at 4 m/s, 46 ms at 8); a hard blow keeps its crumpling |
| Stones on the panels | each panel rang briefly | the floor's and arch's rings last 1.5-2.2 times as long, with the same energy |
| Grass | a mid-band hiss | the field's rumble (twice the gravel road's weight) and its lumps, one every 1.6 m or so, most small |
| A flat tyre's slap | its 650 Hz slap as loud as its thud | the slap halved |
| Ambience | (none) | by day, out of the rain, an aircraft passes far overhead every 4-12 minutes, the first 1.5-5 minutes into a stage (`Plane78`) |

## Measured: the game against the recordings

All renders are offline (`harness/chs76.js` with `harness/scenes78.js`), the car's other sounds only (no engine).

- **Kerb:**
  - Harmonics 2-20 against the recorded kerb at the same blow rate: at 36 m/s, within 4.1 dB rms outside and 6.3
    inside; at 51 m/s, 5.6 and 8.3; at 18 m/s, 8.4 inside and 10.9 outside, where the tarmac's own noise fills the gaps.
  - Against plain tarmac at the same speed: 9.5-12.5 dB louder inside and 6.7-8.5 dB outside; 8-14 dB louder in the
    30-300 Hz band.
- **Kerb on a real circuit** (`harness/kerb78.js`, Monza, 80 s driven onto every kerb): 90% of the wheel-steps on kerb
  paint met ribs, 9 mm or 12 mm deep, at an average of 72 km/h, which gives 32-48 blows a second.
- **Wrench:**
  - The hammering's thirds from 100 Hz to 12.5 kHz are within 2.4-2.5 dB rms of the recorded average.
  - 43-45 blows a second.
  - Running free, it is 9 dB under its hammering.
  - Hammering at the wheel 4 m away: -30 dB rms.
- **Wheel clunks:** strongest at 140-260 Hz, mid lines 12-30 dB down, 20 dB gone in 12-27 ms.
- **Car into car** (4 / 8 / 14 m/s):

  | | Strongest | Centroid | 20 dB down in |
  |---|---|---|---|
  | Before | 250 / 500 / 500 Hz | 382 / 415 / 473 Hz | 41 / 107 / 194 ms |
  | Now | 315 / 400 / 630 Hz | 338 / 404 / 434 Hz | 31 / 46 / 137 ms |
  | Recorded | 160-250 Hz | 256-329 Hz | 19 ms |

- **Concrete** (4 / 8 / 14 m/s): strongest at 160 / 250 / 800 Hz, centroid 169 / 275 / 310 Hz, 20 dB down in
  28 / 24 / 154 ms. The recorded crashes: centroid 205-620 Hz, 42-70 ms.
- **Stones**, outside / inside: centroid 729 → 682 Hz and 562 → 511 Hz; 40 dB down in 61-74 ms (it was 45-49).
- **Grass inside:**
  - Before: strongest at 630 Hz, centroid 733 Hz, burstiness 2.9 dB.
  - Now: strongest at 63 Hz, centroid 238 Hz, burstiness 6.8 dB.
  - Recorded: strongest at 25-80 Hz, centroid 101-151 Hz, burstiness 6.2-7.8 dB.
- **Flat tyre:** 9.8 slaps a second, as before and as recorded; centroid 359 → 281 Hz (recorded 108 Hz).
- **Aircraft, 3 km straight overhead:**
  - Against 250 Hz: 125 Hz +4, 500 Hz -13, 1 kHz -19, 2 kHz -43 dB. Recorded: 0, -8, -25, -50.
  - Ripples 116 Hz apart (recorded 110).
  - 15-18 dB over a still country's sounds; a 30 s pass rises from -66 to -47 dB and falls away.

## Left as they were, and why

- **Gravel.** The close recording is flatter and has more below 300 Hz than the game's outside gravel. The game's was
  fitted in round 41 to a roadside recording and in-car footage, which outrank one designer clip.
- **Sand.** The game has no sand surface; sand roads drive as gravel.
- **Dirt, old tarmac (centroid 371 Hz against the recorded 367), the floor's scrape (733 against 689), cockpit rattles
  (round 76's fitted knocks).** Already close.
- **Cones.** There are none in the game.
- **The two circuit ambience beds** (77 s and 48 s of distant crowd and traffic). No scene in the game matches them.
- **Inside a crash.** It stays dull and thump-heavy; no recording here was made inside a car.
- **The stones' mix of arch and floor hits.** It was fitted in round 41.
- **The brace, the jack and the car being let down.** No recording covers them. They are built from what each is: a
  crack as the nut breaks free, the socket clicking, the jack's strokes, the release hiss and the car settling.

## Checks

- **Stages and physics unchanged on both builds:** stage hash 890ffbd78ac8 (damage off fa8afef7b331); the hash's own
  drive 7ea1625c493d. Physics and damage still record concrete walls as `wall`; only the sound's kind changed
  (`snd78`).
- **Three stage drives** (forest, fast, twisty; 360-396 s each) are identical to round 77's, step by step.
- **The model's rehearsal** (800 blocks, twice through): nothing not finite, silent after it is put to rest.
- **Live in the page, both builds** (`harness/live78.js`): the worklet running, a wheel's job heard (its 6 events), no
  worklet error, nothing not finite, the replay plays.
- **The artifact's page test** (Monaco at night in the rain, then the replay): no errors.
- **Cost**, offline, in seconds of work per second of sound: gravel inside 0.079 → 0.085; on a kerb 0.064 (0.059 when it
  was tarmac); the wrench 0.040; the aircraft 0.012.

## Builds and files

- **Artifact B40D** (on 0297): index.html dd089e465bd858ccefa8fcd951cf62c195b7e7f437a1453a7502a7ea5f77a7fc, 6,897,793
  bytes. Published to the private test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version 1796692058-4406); only
  index.html changed.
- **Website 5FE1** (on 27D0): index.html f928830d3958074b7d518b352978829db6f00cc252562031cb7df90cd3b11e81, 8,724,680
  bytes. Not pushed.
- **Patch and build:** `patches/r78.py` (38 replacements), `build78.sh`.
- **Harness:** `harness/scenes78.js`, `kerb78.js`, `live78.js`.
- **Tools:** `tools/fev78.py` (bank decoder), `ana78.py`, `sheet78.py`, `zoom78.py`, `cmp78.py`, `kerbfit78.py`,
  `kerbfit78b.py`, `gunfit78c.py`, `kerbcmp78.py`.
- **Notes:** `notes/r78-analysis.md`. **Renders and checks:** `results/r78/`.
