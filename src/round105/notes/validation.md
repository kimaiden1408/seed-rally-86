# Build 105B · driving and browser validation

This build is based on [f782485](https://github.com/kimaiden1408/seed-rally-86/commit/f782485f2b240b253f2cf897aa4818b9086cd6cd).
The root page contains the simulation, worker and renderer. The earlier round folders are development history.
The tests extract the shipped scripts so a change to the actual game reaches the tests.

## Driving under load

The previous solo frame loop could advance the car by at most 50 ms in a slow frame. A 200 ms frame
made the car travel for only a quarter of the elapsed time. Build 105B accumulates active time in
fractional 240 Hz ticks. The pedal filters advance on each tick. Stage objects, engine behaviour and
damage use reproducible random sequences separate from drawing.

The loop can spend 96 ticks per rendered frame and carry up to 240 whole ticks into scheduling.
After a long stall, it catches up over several frames. It counts any discarded ticks and exposes
them in the analyser. This keeps the work bounded. Sustained frame times above 400 ms can still
cause slow motion. A later frame cannot recover steering input that the browser has never delivered.

### Paired browser run

One sequential run per build, Chromium with SwiftShader, 800 × 450 viewport, Very low, dry midday
seed 202, Katana Evo, Classic tyres, default chase view. The older build used a local copy of
its CDN renderer at the same revision. After 16 frames of settling, Arrow Up was held for about
eight seconds with no steering. The updated car covers more ground during that period and sees
different scenery. Use the stationary samples to compare rendering work.

| Observation | Baseline | 105B |
| --- | ---: | ---: |
| Measured wall time | 8.125 s | 8.065 s |
| Stage clock advance | 2.050 s | 8.079 s |
| Animation callbacks | 41 | 42 |
| Median frame interval | 188.1 ms | 177.5 ms |
| 95th percentile frame interval | 338.2 ms | 388.5 ms |
| Stationary triangles per frame, six samples | 163,964–163,996 | 137,290–137,959 |
| Stationary draw calls | 72 | 73 |
| Drawing buffer after settling | 560 × 315 | 400 × 225 |

The candidate ran 1,939 ticks in 8.083 s of active frame time, dropped none and ended with
0.896 tick pending. The wall timer and game loop sample different points in a frame. The main
gain was in simulation speed. Frame rate remained about 5 FPS on this software renderer, and the
slowest frames still need attention. On another run with simultaneous course generation, tests
and a full rally on the same machine, 1.70 s was discarded over 8.24 s.

Very low can lower its pixel scale to 0.5. The terrain shader uses a cheaper texture sample on
low tiers. Road markings share buffers in 480 m sections and hidden geometry beyond the fog
is skipped. Road contact geometry and wheel integration retain their full resolution.
The renderer ships locally. Live Earth, voice choices, shared times and online races still
need their respective assets or services.

## Vehicle and stage checks

| Check | Result |
| --- | --- |
| Identical tick inputs at 10, 30, 60, 120 and 144 Hz with 80–500 ms interruptions | Same sampled body, engine and wheel state after 960 ticks |
| Classic launches | 54 stock cars × tarmac, gravel and snow, all advancing with finite loads |
| Flexible ring | Katana Evo launched on each of those surfaces with all four rings active |
| Generated routes and pace notes | 123 configurations built twice with matching hashes |
| Default seeds 1–100 and 202 | Stages with any centreline grade over 50% fell from 52 to 0. Highest new grade was 36.4% |
| Bundled courses | 56 decoded, all 426,855 sampled points had finite coordinates, heading and positive width |
| Earth start fixture | Correct deck at an overpass, missing wheel support and failed or empty nearby tiles rejected |
| Short national rally on seed 86 | Four stages, 15 rival paths per stage, no estimated times. The player used a synthetic 300 s for scoring |
| Race relay | Eight loopback clients each received 210 updates from the other seven during a cold course request |

**Braking.** On level dry tarmac with assists off, the Katana Evo reached 49.93 km/h before
full braking. The maximum reverse speed after an abrupt stop fell from 2.83 to 0.92 km/h.
The Classic tyre now bounds stored longitudinal deformation using friction and stiffness near
zero wheel and road speed. Special bogie settings remain in force. Both rear tyres still briefly
lost contact for 53 ticks under an instant brake step. A 0.35 s pedal ramp kept them on the ground.
No suspension tuning was inferred from this artificial input.

**Jump.** The generated crest blends into the adjoining straights over 14 m on each side.
On seed 84, the Katana Evo entered the test 12 m before the marked jump at 90 km/h, in third
gear with 15% throttle. Time with all wheels unloaded fell from 1.392 s to 0.279 s. Peak load
on any one wheel fell from 48.8 to 32.1 kN. Maximum absolute pitch fell from 47.6° to 16.3°.
The Katana and Lugger 18 both cleared the test section at 60, 90 and 120 km/h without overturning.
These are repeatable simulation measurements. Real suspension travel, tyre forces and pitch rates
still need comparison with instrumented vehicle runs.

**Network and workers.** Course requests share in-flight work. The server handles two cold
loads at a time, queues up to 16 more and keeps up to 32 MiB of raw and compressed course
buffers in an eviction cache. A single local ping during a cold A24 load went from roughly
450 ms to 4 ms with 4 ms polling. This measures local responsiveness only. Each worker now
reports individual crew results. A failed worker leaves the other workers' results intact.
The standings identify estimated crews.

## Reproduce

Run from the repository root with Node.js 18 or newer. The first check rebuilds the compressed
copies and verifies both against the source. The second checks the larger procedural stage set.

```sh
npm ci
npm run verify
node tools/stages.cjs
npm start
```

In another terminal, install Playwright locally for optional browser tests. The probes use
a new profile and block requests outside the local server. Use a disposable data directory
for the server if you want to keep the test drivers separate from your local board.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node tools/browser.cjs
node tools/browser.cjs --touch --webgl1
node tools/browser.cjs --roads
node tools/browser.cjs --rally
```

Set `PORT` in both terminals if the local server uses a different port. `CHROMIUM_PATH`
selects an installed Chromium executable. Add `--software` only for a local software-renderer
test. Browser and GPU versions, available cores and other workloads affect the timings.
The rally probe simulates full-length rival runs and can take several minutes.

## Before release

Use the in-game analyser on physical Android phones and iPhones, including Safari, and on a
laptop with integrated graphics. Repeat the same scene on cold and warm starts. Record the
effective tyre mode, drawing resolution, median and 95th percentile frame intervals, ticks,
dropped time and input response. Include a wet night stage, a long mapped course, a live Earth
start at a bridge and a race between separate devices. The local touch and WebGL 1 checks
emulate input and graphics capabilities. They cannot establish battery use, heat, WebKit
behaviour, real map availability or internet latency.
