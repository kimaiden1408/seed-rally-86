# Driving through slow frames · 110C

This candidate adds a timer to [the Group B drivetrain build](https://github.com/kimaiden1408/seed-rally-86/commit/350cee4bb23e0171ee49b4d6c208519a890fead4). It preserves the 240 Hz solver, track generation, car setup and per-race tyre choice. It makes no changes to the pace of the simulation on the basis of graphics quality.

## How it works

Animation callbacks can stop arriving while the event loop can still run. During a visible run or countdown, one outstanding timer checks how long it has been since the simulation advanced. If at least 70 ms has elapsed, it reads the controls, updates the race connection and advances the existing fixed-step clock. When whole steps carry over it checks again sooner. Drawing picks up from the same timestamp. Pausing, hiding the page or leaving the stage stops the timer on its next check. The performance analyser counts timer updates.

The fallback cannot run while the main thread is blocked. It cannot recover a steering event the browser has yet to deliver. The existing catch-up limit still discards time during sustained overload.

## Measurements

These are single runs of Chromium 133 using SwiftShader, Very low graphics, seed 202, dry midday. The touch test emulates an 844 × 390 viewport with WebGL 1. The desktop test uses 800 × 450 and WebGL 2. Both runs use Classic tyres.

| Test | Frames | Timer updates | Active time | Simulated | Dropped |
| --- | ---: | ---: | ---: | ---: | ---: |
| Katana Evo, animation callbacks withheld for about 2 s | 0 | 25 | 1.9844 s | 1.9875 s | 0 s |
| Katana Evo, after drawing resumed | 145 | 30 | 8.0199 s | 8.0208 s | 0 s |
| Ardent 5T, touch controls | 125 | 30 | 8.0434 s | 8.0417 s | 0 s |

Fractional ticks carry into and out of each sample. The largest discrepancy was 3.1 ms, within one 4.17 ms step. Rendering still took too long for smooth play. The desktop and touch runs had 95th percentile frame intervals of 167.2 and 196.6 ms respectively. Physical phones, Safari, battery use and sustained thermal performance remain untested.

Two Chromium contexts joined through the race menu with WebRTC disabled and different solo tyre preferences. Both used Classic, shared the same stage and round, occupied separate grid slots and saw the other car moving above 10 m/s. Under simultaneous software rendering, the clients reported **3.91 s and 5.09 s dropped**, including startup. The local relay delivered movement, but race timing under that load remains unresolved. This was a loopback test on one machine.

## Run and reproduce

Use Node.js 18 or newer. Run these commands in the repository root.

```sh
npm ci
npm test
npm start
```

[Open stage 202](http://localhost:8080/#202/midday/clear). The server assembles the candidate in memory once at startup. The earlier root HTML and compressed files stay intact. For a static host, run `npm run verify` before deployment. It applies [the timer](drive-wake.js) through [the page builder](page.cjs) and writes the root HTML, Brotli and gzip files. Run it in a build checkout if you want to keep your source checkout clean. The builder checks that each replacement is unique and supports repeat builds.

In another terminal, run the optional browser checks against the local server.

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node tools/browser.cjs --stall
node tools/browser.cjs --touch --webgl1
node tools/race.cjs
```

Use the same PORT in both terminals. CHROMIUM_PATH selects an installed Chromium browser. Add `--software` to each browser command to request SwiftShader on a local test machine. The probes block external requests. Check the [earlier stage and physics measurements](../round105/notes/validation.md) separately. Those measurements predate the Group B drivetrain revision.
