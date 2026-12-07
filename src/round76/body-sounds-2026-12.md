# The car's own body sounds (round 76)

## Status

- **Not live.** The second pass is on the private test copy only: version `1796637880-9b16` ("Seed Rally 86: round 43
  test copy"), artifact build `CEEB`. Its page was read back by hash (`0c63fb60…`); every other file of the copy is
  unchanged.
- **The live game is still round 75** (artifact `1796541646-b276`, build `2A7D`; website `843D`, commit `087c39d`).
- **Website build `1285`** is made and tested but not pushed. Only `index.html` (and its `.br` and `.gz` copies) changes;
  course files and `server.js` are unchanged. Race Friends stays at version 24.
- **Sound only.** The seeded stages and the hash's own drive come out exactly as round 75's on both builds
  (`fa8afef7b331` with round 66's air off, `890ffbd78ac8` with it on).
- The first pass's builds (`0327`, `C05F`) are superseded.

## What was asked

1. Every sound the car's body makes as it works, by its real mechanism, matched to real recordings: clunks and thuds,
   squeaks and creaks, spring pops and twangs, damper hiss, chassis creak, rattles and buzz, gravel and rubber peppering
   the arches and underbody, the floor scraping, brake squeal and scraping, tyre screech and scrub, wind rush and whistle.
2. Then (6 December): **don't estimate sounds** - analyse real mechanisms and video or sound clips of real racing and
   rally footage (simulator footage acceptable) and match the sounds to them. Use tools that can watch videos.

## The second pass in short

- **Now matched to footage:** the knocks of free play in the suspension (to a worn front suspension recorded inside a
  car being driven), a strut's top bearing turned at a standstill (to a car recorded doing exactly that), the loose parts'
  knocks (to the knocks in four stages' onboard footage and a recording made inside a rally car), and the cabin's air
  noise against speed (to a racing car's onboard footage from 80 to 270 km/h, its speed read off the screen).
- **Kept as the first pass matched them to recordings:** the bush squeak, the shell's creaks, brake squeal, tyre squeal
  and the floor scraping tarmac. The stones strike as round 41 matched them to the Wales Rally GB onboards: the first
  pass's split of them by what each car has (composite liners, an aluminium plate, bare steel) had no recording behind
  it and is taken out.
- **Taken out, because no recording or footage of them could be found:** the dampers' hiss, crackle and knock and the
  remote reservoirs' whoosh (including the earlier rounds' damper hiss), a rose joint's ticks, a spring's end shifting on
  its seat, the heat shield's buzz at the engine's pitch, a stone caught in a brake, the pads' rasp, a mud flap's thup,
  rubber picked up into the arches, and the separate sounds of a wing, its posts, dive planes, a roof scoop and the
  mirrors. The gap whistle is back as it was before round 76 (its new speed lock-on had no recording behind it).
- **Compared, not changed:** the earlier rounds' landing against a World Rally Car's landings on board (see Limits).

## The footage

Found by searching Dailymotion (its API), niconico (its search API), the Internet Archive and SoundCloud, and downloaded
with yt-dlp; watched as contact sheets of frames (and, where the speed was on screen, read by OCR every half second);
heard as spectrograms. Nothing of it is in the game.

| What it shows | Where | Used for |
|---|---|---|
| A worn front suspension knocking, recorded inside the car on a night test drive and over bumps (Mazda Atenza, coilovers, a stabiliser link changed) | niconico sm39705897 (23.6–32.9 s, 583.5–601.5 s) | The knock of free play: its spectrum and how fast its top dies |
| A Citroën C4 Cactus's steering turned at a standstill, groaning at the strut tops | Dailymotion x7sybk2 | A strut's top bearing slipping: pitch, wander, harmonics, length |
| Toyota Corolla WRC, Rally Finland (Sainz), full stage on board | niconico sm2204329 | Landings on crests, each confirmed by the camera's jolt (10 of them) |
| Tarmac stages on board: Mitsubishi Lancer, San Remo 2000; Citroën DS3, Alsace 2013; Peugeot 306 Maxi; Opel Manta 400, Manx 1983 | niconico sm986377, sm21977767, sm7264874; Dailymotion x9tnvt | The knocks heard in rally cars (rate, spectrum, how fast they die) |
| A rally car's interior, recorded with a handheld recorder (efksound) | Freesound 193679 (round 76's download) | The same, at low speed |
| Volkswagen ID.R, Nürburgring record lap (electric: no engine over the air's noise), speed shown on screen | Dailymotion x7aeext (72–452 s) | The cabin's air noise against speed |

Watched and not used: Rhys Millen's 2015 Pikes Peak run (the camera's microphone in the wind), Formula E onboards (the
motors' whine over everything), rallycross at Lohéac and Lessay (a TV mix), Toyota's electric Pikes Peak car (music), WRC
onboards with heavy broadcast processing or cut with outside shots (Finland 2024, Finland 2011, Monte Carlo 2024),
Japanese gymkhana and dirt-trial onboards (no squeal that could be told from the engine), a 306 Maxi in-car (steady
engine tones), French and Japanese diagnostic clips of creaks, brake squeal and exhaust squeal (too short, music or
speech), two shock absorber films (no dyno running). Not reachable from the workspace: YouTube (it asks for a signed-in
browser), Odysee (its video servers refused: 429), Reddit, Vimeo, TikTok and bilibili.

The first pass's Freesound recordings still stand behind the sounds kept from it (tyre squeal 71736–71739, 76804,
178889, 774265, 593824; brake squeal 95376, 82321, 17060, 22809, 438019, 456764, 481675, 513360, 425861; the link rod
squeak 751719; the creaking shell 86234; the scrape 516529, 385939).

## Measured: real against the game

Each measured the same way on the footage and on the game's sound rendered offline (`harness/chs76.js`, scenes in
`harness/scenes76b.js`).

**Knocks of free play** (one knock's spectrum, the first 30 ms less the 200 ms before; dB against its strongest third
octave):

| | 160 Hz | 250 | 400 | 630 | 1 kHz | 2 | 4 | 8 | 12.5 | Top dies 20 dB in |
|---|---|---|---|---|---|---|---|---|---|---|
| Real (Atenza, 35 knocks) | −3 | −2 | −3 | −12 | −12 | −18 | −26 | −35 | −41 | 7 ms (4–13) |
| First pass | −8 | 0 | −11 | −8 | −13 | −21 | −39 | −48 | −51 | 11 ms |
| Second pass | −2 | −2 | −5 | −13 | −14 | −19 | −24 | −31 | −37 | 7 ms |

The first pass's five modes left holes (−28 dB at 800 Hz, −33 at 1.6 kHz, −35 at 3.2 kHz); the second pass's 18 modes
were fitted to the recording (0.4 dB rms in the fit) and land within 1–6 dB of it in the game.

**A strut's top turned at a standstill:**

| | Pitch | Wander | 2nd harmonic | 3rd | Level wander | Length |
|---|---|---|---|---|---|---|
| Real (C4 Cactus, 3 groans) | 469, 484, 688 Hz | 5–11% | −10 to −15 dB | −17 to −21 dB | 4.1–5.3 dB | 0.27–0.35 s |
| Second pass (one car's tower) | 587–596 Hz (470–690 by car and corner) | 4.7–5.8% | −12 to −14 dB | −18 to −21 dB | 3.2–3.9 dB | 0.27–0.35 s |

The first pass had a pop instead: a click, a knock and the spring's ring (strongest at 785 Hz, from a bench spring),
which no recording of a car showed.

**Loose parts' knocks** (the knocks' mean spectrum, first 50 ms, dB against the strongest band; real: the median of the
five recordings in the footage table):

| | 160 Hz | 250 | 500 | 800 | 1 kHz | 2 | 4 | 8 | 12.5 |
|---|---|---|---|---|---|---|---|---|---|
| Real | −6 | −7 | −4 | −1 | −3 | −7 | −13 | −23 | −30 |
| First pass | −13 | 0 | −17 | −9 | −24 | −19 | −14 | −20 | −35 |
| Second pass | 0 | −1 | −3 | −1 | −3 | −7 | −10 | −19 | −25 |

Fitted in the game itself (the knocks reach the cabin through the shell and the air, which colour them): from 400 Hz to
8 kHz within 4 dB of the footage (7.5 dB more at 10 kHz); below 400 Hz 3.5–8 dB more than it. The knocks die 20 dB in 6–7 ms (real 7–16 ms). Over the
tyres' noise on rough tarmac at 20 m/s (no engine in the render) they stand out as much as the first pass's (median 18.0
dB, first pass 17.5) and the strong ones come 1.5 times a second (first pass 0.95); in the onboard footage, over the
engine as well, 0.2–0.6 a second in modern cars, 1.3 in the 1983 Manta, 2.4 in a 2024 Rally1 car.

**The air in the cabin against speed** (tone-free noise by octave, dB against the 1–2 kHz octave; the engine-less ID.R's
own motor tones taken out):

| Speed | Real (ID.R): 125 Hz / 250 / 4 kHz / 8 kHz | First pass | Second pass |
|---|---|---|---|
| 100 km/h | 5.5 / 3.9 / −10.1 / −21.9 | 6.9 / 2.6 / −6.5 / −11.4 | 6.7 / 3.5 / −6.7 / −11.4 |
| 140 km/h | 6.8 / 4.2 / −7.5 / −18.7 | 0.2 / −1.2 / −6.5 / −11.3 | 5.4 / 2.6 / −6.8 / −11.5 |
| 180 km/h | 10.5 / 8.1 / −5.9 / −15.2 | −1.9 / −2.9 / −6.1 / −10.8 | 9.4 / 5.6 / −7.1 / −11.7 |
| 220 km/h | 11.8 / 10.1 / −8.5 / −16.0 | −2.5 / −3.9 / −5.4 / −10.1 | 13.8 / 9.3 / −7.3 / −12.0 |
| 260 km/h | 12.9 / 10.8 / −9.5 / −18.0 | −2.5 / −3.9 / −4.9 / −9.6 | 15.4 / 11.2 / −8.3 / −13.0 |

In a real closed racing car the air's noise grows most at the low end as the speed rises (the 125 Hz octave 7.4 dB more
against the middle at 260 km/h than at 100); the first pass did the opposite (9.4 dB less). The second pass grows it
8.7 dB, and over 125 Hz–4 kHz is within 2.0 dB rms of the footage (first pass 7.4). The top (8 kHz) stays 4–10 dB brighter
than the footage: that is the tyres' own noise on tarmac (round 41's), not the air.

**Landings** (not changed): the Corolla's ten landings ring in the 150–600 Hz band 10 dB down in 35 ms (20–80) and 20 dB
in 140 ms (50–460), and against their 630 Hz band they are 9 dB down at 250 Hz, 4 at 1 and 2 kHz, 7 at 3.2 kHz, 14 at
4 kHz. The game's landing (the earlier rounds', on gravel) falls 10 dB in 42 ms and 20 dB in 70 ms in that band, and
against its 630 Hz band is 2 dB up at 250 Hz, 1 down at 1 kHz, 5 at 2 kHz, 7 at 3.2 kHz, 10 at 4 kHz: close from 630 Hz
up, stronger at 250 Hz, and its ring dies sooner.

**Squeals** (unchanged, checked): tyre squeal 1098 Hz, 2nd harmonic −14 dB, 3rd −30, wander 4.0%, standing 21 dB over
its surroundings (first pass 1098, −14, −30, 3.9%, 21); brake squeal (cold, light pressure) as the first pass.

### Kept from the first pass (as measured then, against Freesound recordings)

**Tyre squeal** (four tyres sliding, outside; one tyre in brackets):

| | Real | Round 75 | Round 76 |
|---|---|---|---|
| Note | 970–1300 Hz (one at 500) | 982 (862) Hz | 1098 (1055) Hz |
| 2nd harmonic | −12 dB (−5 to −17) | −28 (−27) | −14 (−13) |
| 3rd harmonic | −28 to −30 dB | −35 (−34) | −30 (−30) |
| A tone at 1.5 times the note | none | −21 dB | none |
| Standing over the spectrum around it | 18–26 dB | 24 (23) | 21 (23) |
| Pitch wander | 2–8% | 3.4 (3.9)% | 3.9 (2.9)% |
| Level wander | 2.7–3.9 dB | 1.4 (1.3) dB | 2.9 (3.3) dB |

**Brake squeal** (a light-pressure stop from 50 km/h, cold discs, in the car): real recordings lock onto one tone between
1.45 and 14.9 kHz, steady to 0.5–0.9% of its pitch (2.2% for the lowest), rising over 0.12–1 s, wavering 3.5–5.6 dB, the
2nd harmonic 20–45 dB down (one at 7). The game's: one corner's disc mode (this car's four discs 2.3–12.6 kHz), steady to
about 1%, rising in about 1 s, wavering 3–4 dB, its 2nd harmonic 25 dB down. With hot discs (420 °C): none.

**Squeak** (a road car bouncing at 2 Hz): the link rod squeaks once a bounce (0.48 s apart), 140–180 ms each, 31 dB over
the gaps; the game once a bounce (0.5 s apart), 200–220 ms each, 25 dB over the gaps, ringing the recording's partials.

**Creaks** (the shell twisting): the recording's clicks come a median 80 ms apart, about 20 ms each, broad from 160 Hz to
1.6 kHz; the game's 80 ms apart, 20 ms each, broad from 100 Hz to 1.6 kHz.

**The floor scraping tarmac**: the recorded car's scrape has its hump at 800 Hz–1 kHz, centroid 840 Hz, 15 dB down at
3.2 kHz and 29 dB at 8 kHz; the game's floor: hump at 800 Hz–1 kHz, centroid 733 Hz, 11 dB down at 3.2 kHz, 21 dB at
8 kHz (the street recording was made from some way off; the air takes its top).

## How each is made now

All in the chassis sound model (`Body76` inside `ChassisDSPDef`), driven every frame by each corner's suspension speed,
load, steering, lateral force, brake pressure and disc temperature, the shell's twist and shaking.

- **Knocks of free play:** a joint's play crossed when the load through it turns over - each corner when its lateral
  force reverses (front first, the rear 30 ms later), the front pair when the steering reverses after turning fast, an
  axle's drop links when the anti-roll bar's twist turns over (it was every reversal of the two sides' speeds, which on
  a rough road meant every bump). Each knock rings 18 modes from 160 Hz to 11 kHz fitted to the recorded knock.
- **A strut's top bearing** (strut cars whose bearings bind, more often in older classes): the steering winds it up;
  the road's shaking lets it creep; when the wind-up beats its grip it slips in jerks locked onto the strut tower's own
  pitch (470–690 Hz by car and corner) for 0.27–0.35 s, the jerks' rate wandering some 7% and their strength widely, as
  recorded.
- **The bush squeak** and **the shell's creaks:** as the first pass (stick-slip, matched to the link rod and the shell
  recordings).
- **Loose parts** (skid plate, exhaust, heat shield, door cards or trim, clips, spare wheel, kit, a damaged panel): each a
  mass on its own mount with play each way, shaken by the shell's heave, the road's harshness and every knock; each knock
  rings the knock fitted to the footage (its pitch within 10% either way by the car's own draw - no pitch guessed from a
  part's size). Each part keeps the first pass's energy, then all of them 7.3 dB down, so they stand out of the road's
  noise as the first pass's did (the measured knock carries more in the 0.7–2.5 kHz band where clatter is heard).
- **The cabin's wind:** its middle band no longer climbs with the speed (held at 650 Hz), and a low band (two 200 Hz
  low-pass stages) grows with the speed to the power 1.15 beyond it, at the share fitted to the ID.R (`CABK76`).
- **Brake squeal, tyre squeal, the floor's scrape:** as the first pass. **The stones:** as round 41.

## Checks

- Seeded stages and the hash's own drive: as round 75's on both builds (above).
- The model's rehearsal (800 blocks, twice through), offline: nothing not finite, silent after it is put to rest.
- Live in the page on both builds (the audio worklet running): the body settings in every frame, the body's description
  sent with the car and each second, no worklet error, nothing not finite, the replay plays back.
- Round 52's page test on the artifact build: passes (its modules, Real roads, Monaco opened and reopened, a night drive
  in the rain, the replay), no page errors.
- Cost of the chassis model, offline (one core): rough gravel 6.7% (round 75) → 9.0% (first pass) → 6.8% of real time;
  four tyres squealing 5.1 → 9.5 → 6.7%; a slalom 4.0 → 6.0 → 5.6%.
- Rough gravel at full shake: the loose parts' loudest moments no higher than the first pass's (peak 0.82, 0.88 before).

## Limits

- **Taken out, not matched:** the sounds listed above as taken out have no recording here. They come back if a
  recording or video of them can be had (a shock dyno's run, a rally car's rose joints or a heat shield buzzing, a mud
  flap struck, a stone in a brake): attach one and it will be matched the same way.
- **Loudness against the rest** could not be measured for the knocks, the groan or the loose parts: onboard footage and
  phone clips level themselves and carry the engine, and the game's renders here have no engine. They keep the first
  pass's loudness (the loose parts set to stand out of the road's noise as the first pass's did). Spectra, decay times,
  pitch, wander and rates are what was matched.
- **The footage is road cars for two of the four**: the knocks (a Mazda) and the strut top (a Citroën). No rally car's
  suspension knocks or strut tops could be told apart in rally footage.
- **The air's shape is one car's**: a closed electric prototype on a race track, its camera inside the cockpit. Its
  sound level cannot be taken from the broadcast (it holds its level), only its shape. A road car on a motorway is far
  heavier at the low end still, but those recordings carry the engine there.
- **The landing** was compared with a 1990s broadcast whose lows (below about 150 Hz) and top (above 4.5 kHz) are cut
  and whose response is not known; adding a shell slam to fill the 1–3 kHz band changed nothing measurable (the earlier
  rounds' landing is far louder), so it was left out and the landing left as it was.
- The Freesound recordings are 128 kbps previews (nothing above about 16 kHz); the footage is compressed web video.
- Replays record neither the discs' temperatures nor the tyres' lateral forces: in a replay the discs count as warm (no
  cold squeal) and lateral reversals give no knocks (the steering's and the anti-roll bar's still do).
- Matched by measurement only; nobody has listened to it.

## Files

- `patches/r76.py` (the build's replacements: now also the cabin's wind and the damper hiss off; the stones' split, the
  mud flap and the whistle's lock-on taken out), `patches/r76_dsp.js` (Body76), `patches/r76_main.js`, `build76b.sh`, `notes/stamps76b.txt`;
  the first pass's kept as `patches/r76_v1.py`, `patches/r76_dsp_v1.js`.
- `harness/scenes76b.js` (this pass's scenes), `harness/chs76.js`, `chs76warm.js`, `live76.js`.
- `tools/vsearch76.py` (search: Dailymotion, Internet Archive, Odysee, niconico), `vget76.sh` (download), `sheet76.sh`
  (contact sheets), `spec76.py`, `mspec76.py` (spectrograms), `ocrspeed76.py` (speed off the screen), `evdet76.py`,
  `evmeas76.py`, `thmeas76.py` (impacts), `tfind76.py` (steady tones), `aero76.py` (air against speed), `f0trk76.py`.
- `fit/modefit76.py` (the knock's modes), `fit/ratloop76.py` (the loose parts' knock in the game), `fit/cabfit76.py`
  (the cabin's wind), `fit/landfit76.py` (the landing slam tried).
- Measurements: `results/r76b/` (`final.txt` holds every table above; `m1_knocks.txt`, `m2_m3_tones.txt`,
  `m4_landings.txt`; checks `hash76b.txt`, `warm76b.txt`, `live76b_*.txt`, `art52t_b.txt`, `cost76b.txt`); footage in
  `/home/claude/vid76/dl/<tag>/` (not kept in the repository).

## To publish

- **Artifact**: publish `work/art76b/index.html` over the live artifact's `1796541646-b276` (only the page changes), then
  read it back by hash.
- **Website**: commit `work/site76b/index.html`, `index.html.br` and `index.html.gz` with `src/round76/` to `main`; fetch
  the page back from GitHub Pages and Render by hash.
