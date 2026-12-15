# The performance analyser (round 104, December 2026)

Request (15 Dec 14:43 KST): "Also, after that, build the system to analyze full game performance detailed for optimization."

Round 104 builds a performance analyser into the game, and a test harness that runs it across modes and settings. Later rounds use both to check their changes.

## In the game

- **How to open it:** Settings > Performance analyser > On, or Shift+F8 at any time, or `?perf` at the end of the page's address (opens it from the start). The choice is remembered.
- **The panel (top right):** the mode, the setting and the drawing size. Below that: frames a second, the page's own work per frame (median and p90), and the graphics card's time per frame where the browser gives it. Then draw calls and triangles, the nine parts that take the most time, and a graph of the last 120 frames (bars for each frame's own work, a line for the time between frames).
- **Benchmark 30 s:** drives the car for 30 seconds. On stages and real courses the stages' own driver drives; on the Earth a road follower does, choosing the road nearest straight ahead at each road end. Then, with the car held still, it times what each kind of thing drawn costs by leaving it out. Each kind is timed against timings with everything shown just before and just after it, so a scene that is still settling shifts both alike. It also times the shadows' pass and half the pixels.
- **Copy report:** a text report followed by the full data as JSON, to paste back to us.
- **When it's off:** nothing is timed. The timing wrappers go round the game's functions when it starts and come off when it stops. With it on, no cost could be measured within the noise (±1.5 ms).

## What it measures

- **Each part of a frame:** its own time, its time including what it calls, p90, p99, max and calls per frame. Parts are grouped by kind of work:
  - game loop: input, network, run update, camera, replay
  - simulation: physics step, rival cars, events, race, rallycross
  - your car: car physics, damage, body damage, detailed wheels, wipers, car lights, car shadows, car model update
  - world: Earth streaming, Earth plants, the Shuto network, crowd, environment, menu scene
  - culling: chunks and pools
  - drawing: sky, world, car, shadows, other passes, windscreen maps
  - effects, sound, interface, and the benchmark driver
- **Work done between frames:** shown separately as "(between frames) ..." (timers, worker messages), not charged to the next frame.
- **Drawing:** draw calls and triangles per frame, the world's apart from the rest. The graphics card's time comes from WebGL2 timer queries, one per render call, with the shadows' pass timed apart. The report also counts shaders compiled while running and buffer/texture uploads.
- **What is in view, by kind:**
  - the Earth's and the Shuto network's materials by name (earth road, paint, bldW, roof, pole, props, struct...)
  - plants, far trees, the land, the stage's ground and road, your car, other cars
  - everything else by the code that built it: the two nearest functions and the page line, e.g. `inst:23271 ← buildStage:23906`. These names are recorded while the analyser is on, so loads after turning it on are named.
- **Memory:** geometries, textures, shader programs, the scene's buffers (each counted once), the instance pools' GPU buffers, the JS heap, and the Earth's tiles, nodes and queued jobs. The benchmark also samples growth per minute.
- **Other:** long tasks (over 50 ms) on the page's thread; loading steps (stage generated, ground, props, plants, crowd, stage built, real course, car model, run start); the Earth's pieces built during the benchmark and the workers' time for them.

## The harness

- `harness/perf104.js PAGE OUT scenario...` runs the benchmark per scenario and setting and writes `NAME_LEVEL.json` and `.txt`.
  - Scenarios: `seed:N`, `pack:NAME` (a real course), `earth:NAME:LAT:LON`.
  - Settings: env `LV` (default vlow,high). Env `SECS` (30), `TOP` (10 kinds timed), and `DRIVE=0` to leave the car at the start.
- `tools/perfsum104.py DIR/*.json` makes the summary table.
- `tools/perfdiff104.py DIR_A DIR_B` compares two builds' runs. This is the check for later rounds.

## First results (this test machine)

These were measured with software rendering (llvmpipe through ANGLE) on 2 CPU cores, in a 960x540 window: High and Medium draw at 960x540, Low at 768x432, the lowest setting at 672x378 and a steady 30 frames a second. That is a very slow "graphics card", the software-renderer case in the low-end target. A real graphics card is far faster, so on real devices the card's share will be much smaller. The page's own work per frame carries over more directly.

| mode | setting | fps | own work ms p50 | graphics card ms p50 | draw calls | triangles | heap MB |
|---|---|---|---|---|---|---|---|
| stage (seed 202) | lowest | 11.9 | 8.4 | 71 | 72 | 168k | 203 |
| stage (seed 202) | low (768x432) | 7.7 | 10.0 | 111 | 83 | 236k | 204 |
| stage (seed 202) | medium | 5.2 | 10.0 | 178 | 88 | 306k | 238 |
| stage (seed 202) | high | 3.9 | 10.9 | 241 | 97 | 376k | 222 |
| Ouninpohja (real course) | lowest | 14.1 | 8.6 | 59 | 73 | 132k | 448 |
| Ouninpohja (real course) | high | 4.7 | 10.5 | 197 | 96 | 320k | 524 |
| Monaco (real course) | lowest | 10.6 | 10.3 | 78 | 145 | 280k | 198 |
| Monaco (real course) | high | 4.0 | 11.8 | 238 | 200 | 494k | 217 |
| Shuto C1 (real course) | lowest | 12.8 | 8.0 | 66 | 83 | 338k | 473 |
| Shuto C1 (real course) | high | 4.3 | 10.8 | 219 | 106 | 603k | 503 |
| Earth, Paris | lowest | 8.8 | 9.5 | 92 | 185 | 450k | 200 |
| Earth, Paris | low (768x432) | 4.1 | 14.5 | 215 | 279 | 1.11M | 301 |
| Earth, Paris | medium | 2.6 | 15.5 | 357 | 400 | 1.76M | 431 |
| Earth, Paris | high | 2.6 | 16.5 | 360 | 336 | 1.49M | 409 |
| Earth, Ouninpohja forest | lowest | 10.5 | 9.5 | 77 | 128 | 276k | 172 |
| Earth, Ouninpohja forest | high | 2.6 | 14.7 | 365 | 250 | 1.35M | 301 |

Each benchmark ends wherever the drive takes the car, so views differ from run to run. Shuto C1 on High was unsteady (its timings with everything spread 47%), so its costs by kind are not used below. In Paris, Medium drew more than High because its view took in more of the city. To compare settings on one view, run the harness with `DRIVE=0`.

### What it shows

1. **Pixels cost more than triangles here.** Halving the pixels saves about a third of the graphics card's time (24–55% across the runs). The ground and road are the single largest cost on stages and real courses: 73–126 ms of 203–235 ms on high, and 8–40 ms on the lowest. On the Earth the land costs 50–89 ms on high and 18–36 ms on the lowest.
2. **Plants** cost 36–122 ms on high where there is forest (the seed stage, Ouninpohja, the Earth's forest). In the Earth's forest the far trees add another 99 ms.
3. **Your car** costs 28–46 ms on high, because it covers many pixels with its paint shader. On the lowest it costs 8–14 ms.
4. **Paris on the Earth, high:**
   - buildings with windows: 57 ms
   - road paint: 40 ms, from 276k triangles
   - roofs: 33 ms
   - poles: 29 ms, from 167k triangles
5. **The shadows' pass** takes 18–45 ms of the graphics card's time on high, timed by its own query.
6. **The page's own work** is 8–16 ms a frame:
   - Car physics is about 0.2–0.25 ms a physics step while driving. That is about 1 ms a frame at 60 fps, and 2.5–3 ms here because slow frames take 12 steps each.
   - Drawing (issuing the calls) takes 2–7 ms.
   - The Earth's dense forest needs 3.6 ms of pool culling on high (476k pooled instances in 108 pools).
   - The HUD takes 0.8–1.2 ms in Paris (0.2–0.3 ms elsewhere), and the crowd 1.1–1.2 ms at Monaco.
7. **Memory and loading:**
   - Real courses hold 450–520 MB of JS heap (Ouninpohja, Shuto), against about 200–240 MB for a generated stage and 170–430 MB on the Earth. That is a risk on phones.
   - Ouninpohja's stage takes 12.6 s to build (ground 6.3 s) and holds 479k pooled instances (59 MB of GPU buffers).
   - Shuto's props take 3.3 s to build.

### Candidates for the optimization rounds (low-end first)

- A cheaper ground and road shader on the lower settings: per-pixel work dominates there.
- Plants and far trees: fewer pixels per tree at distance, and cheaper alpha/overdraw.
- A cheaper car shader on the lowest setting.
- The Earth's road paint and poles: fewer triangles per dash and pole, and a shorter reach for poles.
- Pool culling in dense forests: cull by cell first, then by instance.
- The real courses' heap: the pack data kept after building.
- Heavy loading steps: Ouninpohja's ground, Shuto's props.
- The HUD's updates in a city on the Earth.

## Using it in later rounds

Run `harness/perf104.js` on the build before and after a change (the same scenarios and settings), then `tools/perfdiff104.py`. Reports from real devices are welcome: Benchmark 30 s, then Copy report.

## Builds

- Live since 15 Dec 2026, published with rounds 91 to 103: artifact version 1797321276-99a3 (build D104, with index.html and i18n-more.js changed: the analyser's words in each language), website build 9FA2 (commit 36cfa5d). The website's page and its compressed copies were fetched back identical from GitHub Pages and the race server.
- First on the test copy: version 1797318990-f1dd.
