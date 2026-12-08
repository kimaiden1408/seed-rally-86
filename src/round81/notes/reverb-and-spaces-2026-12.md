# Reverb and the space round the car (round 81, December 2026)

**Status: live since 8 December** (22:26-22:33 Korea time), published together with rounds 78-82: artifact version `1796736469-5bb6` of "Seed Rally 86" (build EEA5) and website commit `b5aa3c8` on `main` (build 373E), with the race server fix `ec47092`. The page and all 42 course files were read back by hash from the artifact, GitHub Pages and the race server on Render (see round 82's write-up). This round's own builds (FB38, 45FE) are superseded by round 82's.

Request (8 Dec 2026): a real reverb system in which every sound spreads out and meets the physical surroundings, with
impulsive sounds ("shockwaves") and the sound inside the car behaving as they do in real life.

## What was there before

- One synthetic impulse response per stage (built from the woods, rock and snow), fed by the chassis model and the engine
  through a convolver. Its level was a guess by view and it ignored where the car actually was.
- Six echo taps fed by the engine only (a bank, trees, the land ahead and behind). They used a fixed delay jump, not a
  moving path, and a lowpass far darker than the air's real loss.
- The impacts, tyres and knocks had no echoes at all. Inside the car, the reverb was only turned down.

Both are gone. The space model replaces them.

## The space model

The space model is a new voice on the audio thread (`SpaceDSPDef`). It is fed three things:
1. what the car sends out into the air: the engine's five stems in the outside balance, whatever the view, and the
   chassis model's outside sound, which carries the tyres, knocks, bangs, crashes and scrapes;
2. what is heard inside the cabin;
3. the stage's surroundings (crowd, rain) and thunder.

From where the listener is, it gives back:

| Part | What it does |
|---|---|
| Reflections (20) | Each one comes from the car's image in a real surface. Its delay is the extra path, its level is the surface's reflection over the path length, and its top is cut by the air (ISO 9613-1) and by the surface. A small reflector gives back only its top (Rindel's finite-size limit). The delay moves with the path between frames at a steady rate, so an echo rises in pitch as its surface comes closer. |
| Flutter (3) | Between faces that stand opposite each other (tunnel walls, a tunnel's roof and road, a street's two rows of houses, a cutting's sides), the echo passes back and forth. Each pass comes a round trip later and is weaker by both faces, by what they scatter away and by the air. |
| Early cloud (16) | The many small scatterers close round the car (trunks, branches, broken rock, rough walls), as drifting arrivals over the first 50 ms. In every measured outdoor place this part carries more energy than the late field. |
| Late field | A 16-line feedback delay network (8 lines on a weaker device). The low, middle and top each decay at their own rate: each line's own lowpass is designed per line, as in Jot's method. Its level and onset are set by the place. |
| Slow tail | A second, slower decay, fed with the late field's input: the energy a forested valley or a long tube sends back long after the first. |
| Shell and cabin | Inside a closed car, everything from outside comes through the shell (its top cut, more getting in through broken windows). The cabin adds its own short reverberation, set by its size and lining: a road car's trim soaks it up fast, a stripped shell with a cage rings longer. |

Each frame, the game works out what stands round the car (`spaceFrame`):
- the barrier or wall on each side where the reflection lands;
- the houses, walls, piers and stacks by the road;
- the land's banks, cuttings and rock faces, and the valley's sides further off, kept once per road point;
- the hillside where the road turns away ahead or behind (up to 300 m);
- the four trunks that scatter most;
- a real tunnel's walls and roof, and the face its mouth is cut in;
- a bridge deck over the road.

The place's reverberation comes from what kind of place it is: open land, a forest by how dense it is, a street, a gorge,
under a bridge, or a tunnel by how far in. The parts are added by energy. Every reference is physical:
- outside, the camera's own running distance from the car;
- far replay cameras, their own distance;
- inside, the reverberant field as if heard 6.5 m outside (it reaches the cabin through all the glass), and a reflection as if 1.6 m.

## What it was matched to

**Measured impulse responses.** Nothing from them is in the game; they were only measured, with `tools/ir81.py`,
`parts81.py`, `env81.py` and `early81.py`:
- **Forest:** Koli National Park, Finland (OpenAIR, York), 4 sites at 9-11 m, in summer and under snow; 7 deciduous forest sites (MIT survey).
- **Tunnels:** the Innocent Railway Tunnel, stone (OpenAIR), middle and mouths; a rock road tunnel and concrete tunnels (EchoThief).
- **Underpasses:** freeway underpasses (EchoThief).
- **Gorges and cliffs:** Trollers Gill limestone gorge (OpenAIR); slot canyons and cliffs (EchoThief).
- **Streets and fields:** about 30 streets and 4 fields (MIT survey).
- **Car cabins:** two cabins (MIT survey); a car's cabin heard from outside, from 8 directions (IR64-CAR, Zenodo).

**A road-tunnel noise study.** Li et al. 2024 (Coatings 14, 1213) found cabin noise 3.4-6.6 dBA higher in highway tunnels
than on the open road, with the tyre's own noise within 1 dBA.

The game's places, rendered offline from the settings the game posts there (`harness/scene81.js`, `space81.js`,
`tools/cal81.py`), all at a 10 m reference, 1 kHz octave unless marked:

| Place | Early cloud | Late field | T30 1k / 2k / 4k / 8k (s) |
|---|---|---|---|
| Forest, summer (game "Fast forest") | -9.4 dB | -16.1 dB | 1.19 / 0.93 / 0.58 / 0.34 |
| Koli summer, 4 sites (mean) | -11.1 (-9.0 to -14.5) | -17.9 (-13.8 to -20.3) | 1.20 / 0.75 / 0.57 / 0.40 |
| Forest, snow (game "Snowy forest") | -11.9 | -19.0 | 1.05 / 0.80 / 0.50 / 0.28 |
| Koli snow, 4 sites (mean) | -10.9 (-6.8 to -13.9) | -18.9 (-16.3 to -20.9) | 1.05 / 0.72 / 0.45 / 0.32 |
| Tunnel, middle (Monaco, concrete box) | +2.7 | +5.8 | 2.08 / 1.59 / 1.31 / 1.10 |
| Stone railway tunnel, middle | +2.5 | +1.4 | 1.88 / 1.46 / 1.03 / 0.71 |
| Rock road tunnel / concrete tunnels | - | +21.3 / - | 3.16 / 1.43-1.88 (1k) |

The tunnel's tail is longer at the top than the stone tunnel's at 8 kHz, because the flutter between smooth concrete walls
keeps its top. Over its last 40 dB the tunnel's tail decays at 0.79 s at 4 kHz and 0.54 s at 8 kHz; the stone tunnel's
decays at 1.06 s and 0.74 s.

Level gain in steady state (an engine-like pink sound, with the game's own references):

| Where | Inside (cockpit) | Outside (chase, camera standing 3.4 m off) |
|---|---|---|
| Tunnel, middle | +5.4 dBA (measured: +3.4 to +6.6) | +3.9 dB / +2.0 dBA |
| Tunnel, 10 m and 3 m in from the mouth | +1.1 / +1.0 dBA | +2.7 dB / +0.8 dBA |
| Open road | +0.5 dBA (the cabin's own) | +0.3 dB |
| Forest | +0.5 dBA | +0.6 dB |

**Other places, where no reference matches closely:**
- **Under a single road bridge:** T30 0.6-0.8 s at 1 kHz. The freeway underpasses measured 1.2-2.1 s, but they are far longer than one deck.
- **Monaco's streets:** T30 0.9 s, with a flutter series about 30 ms apart. The low-rise streets measured 0.2-0.6 s at 1.5 m; Monaco's tall canyon has no direct reference.
- **Mountain stages with rock faces:** 0.55-0.65 s. Trollers Gill measured 0.47-1.05 s.
- **A road car's cabin:** 0.05 s at 1 kHz, the same as the measured cabins. A stripped rally shell is set at 0.12-0.13 s from its absorption; no measured stripped cabin was found.

**Echoes ("shockwaves").** Distinct arrivals of a bang in the renders:
- in the tunnel, the walls at 17 ms and the roof at 30 ms;
- under a deck, the deck at 15 ms;
- outside a tunnel, the portal face at 80 ms;
- in the forest, the hillside ahead at 113 ms.

The references show the same kinds of arrival: a freeway underpass at 28, 57 and 114 ms, a cliff at 152 ms, the stone
tunnel's side wall at 18 ms.

**Doppler.** A wall approached at 30 m/s returns a 1 kHz tone at 1175.0 Hz. Theory, 1 + 60/343, gives 1174.9 Hz.

**Footage.** Watched as contact sheets of frames:
- onboard runs through Italian motorway tunnels (Abarth 500, with pops), London tunnels (A45) and Dubai tunnels (Gallardo);
- the Monaco tunnel and streets from outside (Noble M600), and a long tunnel (Ferrari 458);
- a 2005 F1 onboard at Monaco;
- Rally Finland 2021 spectator clips, and the Audi S1 at the 1000 Lakes.

Their sound could not give clean numbers. It had music beds, heavy compression or a phone's level control, and the cars
never stopped sounding long enough to hear a tail. So none of the numbers above come from footage: they come from the
measured impulse responses and the tunnel study.

## Limits

- The car is one source at its centre for reflections. The engine's own direct path still carries its exhaust and engine
  bay separately.
- Reflections are first order, plus the flutter. The rest is the statistical late field, as in most game and room models.
- Reflections are panned left and right only, not through the head filters the engine's direct sound uses on headphones.
- The cabin's 6.5 m and 1.6 m equivalents were fitted to one study's tunnel figures.
- Bridges over the road come from real courses only. Generated stages have none.

## Checks

- **Stages and physics unchanged on both builds:** the seeded stages' hash matches round 80 bit for bit, with air on and
  with air off. Every car's set-up hash matches too (54 cars).
- **The space model's rehearsal** (240 blocks, full and light): nothing not finite, and silent after it is put to rest.
- **Live in the page, both builds** (`harness/live81.js`):
  - the space worklet runs beside the engine's and the chassis model's, with no processor error and nothing not finite;
  - all four views are heard, including the cabin's frames;
  - the replay plays, and the old reverb and echoes are not made;
  - the script-processor fallback works too.
- **The artifact's page test** (Monaco at night in the rain, then the replay): no errors.
- **Cost:**
  - the space model's worst case (tunnel, every part, inside): about 4-6.5% of one core on the test machine, about 3.5% light;
  - the chassis model itself takes 6-9%;
  - the game's own work per frame: 0.01-0.07 ms, and 0.1-0.4 ms on the frames that look ahead and behind.

## Builds and files

- **Artifact FB38** (on 6D9D): index.html 36d02fbc33a5e0f488cc9a4b4809749a8486fa9b5107616fc2929a4e77767267, 6,980,448
  bytes. Published to the private test copy 9d26e3e1-d801-4445-9fb2-b5e06018aebb (version 1796720217-e1f6); only
  index.html changed.
- **Website 45FE** (on 2926): index.html 79b9c0510407864840c463a93827699c06cd81508ce2a007ea5c01f56eb98bf0, 8,807,335 bytes.
  Not pushed.
- **Patch and build:** `patches/r81.py` (19 replacements), `patches/space81.js` (the space model), `patches/space81main.js`
  (the game's side), `build81.sh`.
- **Harness:** `harness/space81.js` (offline renders), `scene81.js` (the settings in chosen places), `live81.js`,
  `carhash81.js`.
- **Tools:** `tools/ir81.py`, `parts81.py`, `env81.py`, `early81.py`, `cal81.py`; footage tools `scene81.py`, `pops81.py`,
  `offs81.py`.
- **References:** `/home/claude/ir81` (MIT, EchoThief, OpenAIR, IR64-CAR). Footage: `/home/claude/vid81`.
- **Renders:** `results/r81/`.
