# Tyre, suspension, brake and crash sounds from the tyre bank (round 80, December 2026)

**Status: live since 8 December** (22:26-22:33 Korea time), published together with rounds 78-82: artifact version `1796736469-5bb6` of "Seed Rally 86" (build EEA5) and website commit `b5aa3c8` on `main` (build 373E), with the race server fix `ec47092`. The page and all 42 course files were read back by hash from the artifact, GitHub Pages and the race server on Render (see round 82's write-up). This round's own builds (6D9D, 2926) are superseded by round 82's.

Request (8 Dec 2026): an FMOD Studio bank of tyre sounds, its CSP app (BetterTireSounds.lua) and its GUID list. Work out
the physical mechanism behind each tyre, suspension and miscellaneous sound, and make the game's sounds work the same way.

The clips were used only to measure. Nothing from them is in the game: every sound is still made sample by sample from what
the car is doing.

## The bank

The bank holds 8 events and 62 clips (FSB5, Vorbis, 48 kHz). The bank's sheets and curves were decoded with
`tools/fev80.py`, and the Lua shows what drives each event:

| Event | Clips | Driven by (the app) |
|---|---|---|
| asphalt | three rolls (low, med, high) crossfaded | the tyre's profile and tread (timbre); level by speed only, no pitch change |
| skid | noise, noisy, clean ("hq"), chatter | timbre from tyre pressure, wheel speed and profile; pitch from width, slip, load, slip angle, pressure, slip ratio |
| rumble (kerb) | synthetic pulse trains at 5 and 20 a second, played at v / 0.81 m; "concrete" | ribs a second; distortion |
| suspension | "GreenNoise" (synthetic); "rattle_old" | suspension speed / 10 m/s ^0.7; its acceleration / 80 m/s² ^2 |
| grass | "dirt" (low slip) to "leaves" (high slip) | slip; speed |
| sand (and gravel at half slip) | "gravel_fine" to "sand" | slip; speed |
| brakes | a real squeal ("brakes") and a gearbox whine | pedal × bias; an EQ opened by pressure |
| impact | plastic, metal, carbon × small, medium, large | the car's class; collision depth |

## What makes each sound, and what was measured

**The tyre rolling on tarmac** (3 clips):
- All three are steady random noise: no beat from the wheel's turn or the tread.
- They share a hump at 950-1200 Hz and fall 8-12 dB an octave above 1.25 kHz.
- "low" has much more 250-315 Hz (a taller, softer carcass); "high" has a second hump near 2 kHz (air in the grooves).

Physics: the tread's blocks striking the road and the carcass ringing grow as the speed squared; the air pumped from the
grooves and flowing out of the patch grows as the speed to the fourth and dominates above 1 kHz (Chalmers). Tyre noise is
measured growing 9-13 dB per doubling of speed (TRL). Four bands fitted to the three rolls together match each within
1.1-1.3 dB rms from 100 Hz to 12.5 kHz: the tread's hump (1.1 kHz), the carcass's low-mid, the grooves' resonance (2 kHz)
and the air's broad top.

**The squeal** (4 clips):
- The clean howl: 994-1014 Hz, wandering 3.4% in pitch and 2.9 dB in level, its 2nd harmonic 20 dB down.
- The chatter: 926 Hz, its level beating 42 times a second (modulation index 0.62), its 2nd harmonic 10 dB down. 42 Hz is a
  car tyre's own rotational mode, the tread ring turning against the rim.
- The two noisy squeals: a tone near 1.5 kHz half hidden in a band from 1.25 to 4 kHz, their 2nd harmonics 4-7 dB down.

Physics: the rubber sticks and slips at the back of the patch, locked onto the tread block's shear quarter-wave,
sqrt(G / ρ) / (4 × (tread + base)). That is 960 Hz for a soft tarmac rally tyre. Squeal is measured starting once the
rubber slides at 0.8-1.0 m/s (Sakai, 1994). Braking squeal rises about 180 Hz as the car slows from 100 km/h (Li,
NOISE-CON 2019), and braking squeal is higher than cornering squeal.

**Grass and sand:**
- "leaves" (grass at high slip) is flat from 125 Hz to 8 kHz, strongest at 1-1.25 kHz.
- "dirt" is a rumble under 300 Hz, with an engine line at 63.7 Hz.
- "gravel_fine" has a plateau at 1.6-6.3 kHz; "sand" is flat from 100 Hz to 6.3 kHz.

**Suspension:**
- "GreenNoise" is synthetic: a smooth hump at 500 Hz.
- "rattle_old" has 16 knocks a second, each strongest at 100-315 Hz, 20 dB down in 18 ms.

Dampers are measured making an airborne swish (oil through the valves) and a structure-borne "chuckle" at 200-500 Hz.
Their non-linear forces run from 50 Hz to 1 kHz under road input (Van Haver, 1995).

**Brakes:** "brakes" is a real squeal:
- 1724 Hz, steady to 0.52%.
- A period-doubled family: f/2 at -21 dB, 3f/2 at -23, 2f at -22 and 3f at -27.
- Its level beats 2.16 times a second, once per wheel turn at about 15 km/h (modulation index 0.37).

The second brake clip is a gearbox's whine (a 1270 Hz mesh with ±55 Hz shaft sidebands), not a brake.

**Crashes** (whole sequences, measured by group):

| Material | 20 dB down after | Centroid | Above 4 kHz |
|---|---|---|---|
| Plastic | 0.10-0.18 s small, to 1.3 s large | about 790 Hz | -12 to -20 dB |
| Metal | 0.3 s small, 0.9 s large | about 1.3 kHz | -11 to -12 dB |
| Carbon | 0.5 s small, 1.7 s large | about 1.7 kHz | -8.5 dB, with 5-13 pieces a second in the tail |

## What the game did, and does now

| Sound | Before | Now |
|---|---|---|
| Tyre on tarmac | a band sliding from 380 to 920 Hz with speed, 10-20 dB too bright above 2.5 kHz, a narrow tread tone, no louder past 45 m/s | the four fitted bands, the tread and carcass as U^2.9, the air as U^4. By each tyre's build: its width, the share of its tread that is grooves (a slick barely pumps), its sidewall against its width. Coarse tarmac shakes more and pumps less; the cavity rings at each tyre's own pitch |
| Squeal | one howl near 1.1 kHz for every tyre, starting at 85% of grip | starts as the rubber slides at 0.6-1.6 m/s and nears its grip. Pitched by the tyre's tread (tarmac rally tyres 962-1008 Hz, gravel tyres 619-759, a single-seater's slicks 1142, a road tyre 907, big off-road tyres 566-621), up to 27% higher as the car slows, 12% higher locked or spinning. Three manners: a howl; a screech sliding fast or on coarse tarmac; a chatter at walking pace beating at the tyre's own rotational mode (35-61 Hz by tyre: gravel tyres 35-41, tarmac tyres 42-61) |
| Grass, spinning or sliding | a mid-band hiss falling above 2 kHz | adds the turf torn and thrown, flat to 8 kHz |
| Dampers | off (round 76 found no recording) | the oil and valves through the strut, as the stroke speed^0.7 (digressive), 50 Hz-1 kHz, most at 200-500 Hz; a chuckle as a fast stroke turns over. Mostly in the cabin, and kept low |
| Brake squeal | beat once a turn at depth 0.42 | depth 0.65; 15% of pads squeal period-doubled, as recorded |
| Crash | one shell voice for every car | by what the shell is built of. Composite (a single-seater's carbon tub 0.9, a rally car's light panels up to 0.44) splinters brighter and longer, its pieces landing for a second or two; plastic (a road car's bumpers 0.35) cracks dully and shorter |

The game now tells the sound model each axle's tyres (width, diameter, sidewall, tread depth, groove share, rubber,
rotational mode, cavity) and the shell's composite and plastic shares (`r80Ty`, `r76Body`). The body's sound model is now
rebuilt only for another car or other tyres. Before, it was rebuilt every second, which restarted the loose parts' motion.

## Measured: the game against the recordings

All renders are offline (`harness/chs76.js` with `harness/scenes80.js`).

- **Tarmac roll, 25 m/s:**
  - The tarmac rally tyre against the "med" and "high" rolls: 1.6 dB rms from 100 Hz to 10 kHz (before 9.4), and +1.0 dB
    above 2 kHz (before +13.6).
  - A gravel tyre on tarmac against "low" and "med": 2.3 dB rms (before 9.0). It is 2.9 dB louder than the tarmac tyre.
- **Roll against speed:**
  - 9.1 dB per doubling from 10 to 60 m/s: +8.9 dB from 10 to 20 m/s, +9.4 from 30 to 60. Before: +15.3, then only +6.1.
  - The centroid now moves from 633 to 915 Hz between 10 and 60 m/s (before 567 to 2365).
  - The level at 25 m/s is within 0.6 dB of before.
- **Cabin against the racing car's onboard footage** (round 76's ID.R lap, 100-260 km/h): the 8 kHz octave is within
  1.8 dB rms (before 8.7, the tyres' too-bright top). The four octaves measured are within 2.6 dB rms (before 4.9).
- **Squeal:**
  - The howl: 1014 Hz at 25 m/s for the soft tarmac tyre (recorded 994-1014); wander 3.9-4.9%; level wander 2.4-2.8 dB.
  - The screech, against the two noisy recordings: third octaves of the same shape (tone band 0; next band -8; its octave
    -5 to -8; 5 kHz -11 to -16; 6.3 kHz -16 to -21 dB). Wander 3.9-4.7% (recorded 5.1); level wander 3.5-4.3 dB (recorded
    2.1-6.6). It is 1.2-1.8 dB over the old locked squeal.
  - The chatter: its beat at the tyre's mode (39 Hz on a rally gravel tyre; recorded 42.2), modulation index 0.69
    (recorded 0.62), 2nd harmonic -11 dB (recorded -10).
- **Grass sliding:** centroid 1812 Hz (recorded 1735; before 1020); from 2 to 12.5 kHz within 1-4 dB of the recording.
- **Brake squeal:** modulation index 0.35 (recorded 0.37; before 0.21), level wander 2.9 dB (recorded 2.6), steady to 0.48%
  (recorded 0.52%). A period-doubled pad: f/2 at -19 to -20.5 dB, 3f/2 at -25 to -27, 2f at -25 (recorded -21, -23, -22).
- **Crashes** (3 draws × 4 speeds, against the steel shell):
  - Composite: centroid ×1.21, +3.6 dB above 4 kHz, 20 dB down 1.8 times later. The bank's carbon against metal: ×1.25-1.35,
    +3.4 dB, about ×1.9.
  - A road car's plastic: ×1.01, +0.1 dB, 0.91 times as long. The effect is partial, because only its bumpers and trim are
    plastic.
- **Dampers,** inside, on a very rough road with the strokes at ±1 m/s: about 1-2.5 dB more in the 500-630 Hz thirds, little
  elsewhere.

## Left as they were, and why

- **Kerbs.** The bank's are synthetic pulse trains; round 78's ribs were fitted to three recorded kerbs.
- **Gravel.** It stays as round 41 fitted it (see round 78). There is no sand surface: sand roads drive as gravel.
- **The loose parts' rattles.** "rattle_old" is duller than the onboard footage round 76 fitted them to; footage outranks
  one clip.
- **"GreenNoise".** It is synthetic, so it was not copied. The damper sound comes from the damper's mechanism; with no real
  recording of one, its level is set low against the road's own rumble.
- **Brakes.** The app plays its squeal through every stop. The game keeps squeal to light pressure, a slow wheel and cold
  pads (round 76), as real brakes behave. The gearbox whine clip belongs to the engine model, which this round did not
  change.

## Checks

- **Stages and physics unchanged on both builds:** stage hash 890ffbd78ac8 (with round 66's air off: fa8afef7b331); every
  car's set-up 7ea1625c493d (61 cars).
- **The model's rehearsal** (920 blocks, the three new scenes included, twice through): nothing not finite, silent after it
  is put to rest.
- **Live in the page, both builds** (`harness/live80.js`): the worklet running, the tyres and shell arriving (gravel tyre
  39.0 Hz rotational mode, 212 Hz cavity, composite 0.44), no worklet error, nothing not finite, the replay plays.
- **The artifact's page test** (Monaco at night in the rain, then the replay): no errors.
- **Cost,** offline, one core, as a share of real time:

  | Scene | Before | Now |
  |---|---|---|
  | Tarmac, outside | 5.8% | 6.4% |
  | Tarmac, inside | 5.6% | 6.9% |
  | Four tyres sliding | 5.7% | 6.9% |
  | Grass, sliding | 7.8% | 8.3% |
  | Gravel, inside | 9.05% | 9.15% |
  | A very rough road | 6.2% | 8.1% |

## Builds and files

- **Artifact 6D9D** (on C527): index.html 133b27b587cbbc6245d53c7ffb2be029713914e565f045b78c12974f3cdcc9b0, 6,927,548
  bytes. Published to the private test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version 1796712594-f5c9); only index.html
  changed.
- **Website 2926** (on E320): index.html e1aed3c863b2420a25b23b67d557dab1f8ae8605b0b163ed75e5ca7b3a04ae5b, 8,754,435
  bytes. Not pushed.
- **Patch and build:** `patches/r80.py` (26 replacements), `build80.sh`.
- **Harness:** `harness/scenes80.js`, `live80.js`, `ty80.js` (each car's tyres and shell as the model is told them:
  `results/r80/final/ty80.txt`).
- **Tools:** `tools/fev80.py` (the bank's sheets and curves), `survey80.py`, `ana80.py`, `imp80.py`, `sheet80.py`, `cmp80.py`;
  the roll fit `work/r80/fit/rollfit.py`.
- **Notes:** `notes/r80-analysis.md`.
- **Renders and checks:** `results/r80/`; the figure is `results/r80/pics/tyre_sounds_r80.png`.
