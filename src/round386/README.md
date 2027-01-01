# Round 386 · Limber 4×4

[Compare 25 views](study.html) · [Open Solo](Seed-Rally-86-386-Fleet-Solo.html) · [Previous round](../round385)

![View through the wheel and close-ups of the instruments, LCD and selector](details.jpg)

Choose **View car → Lights & dials → Dials**. Try **Lamp test**, **Cold start**, **Overheat**, **Door ajar** and **Both locked**. Choose **Selector** to see the lever follow P, R, N and D. **Switch bank** shows the hazard triangle and the axle locks. Use **Inputs** to adjust fuel, coolant, oil pressure, voltage and the odometer. The **Cabin** view uses the seated eye position.

## Driver controls

- Three swept gauges have individual moving red hands, matched scales and tapered recesses. The centre dial carries the range, odometer and selector. The speedometer stops at 140 km/h. The tachometer reads to 6,000 rpm. Low fuel sends the pointer down to E. The two-colour coolant window is blue when cold, dark at normal temperature and red when hot.
- Seventeen windows include independent turn arrows, position and high-beam symbols, oil, alternator, parking brake, reserve, engine, door, coolant, ABS, preheat, belt, centre and rear locks and water in fuel. Either cab door operates the warning, including on detachment. The rear equipment hatch and bonnet have separate latches. The handbrake warning is independent of foot braking.
- The steering wheel is 14 mm higher and has two lower arms. The indicator and wiper stalks clear the hands. A slotted console guides the lever beside the handbrake. All eight forward ratios hold D. Park is available on the stand. The two lock indicators follow the stage settings. The hazard key flashes with both arrows. Additional switch legends are visual details.
- The LCD reads the current stage distance in kilometres, including on rewind. The range blends the simulated fuel use with an initial estimate. Below 50 km it shows dashes. The stand uses a fixed estimated consumption for range and accepts a six-digit test distance.

## Evidence and limits

The user's three photos establish the high-roof body. For the cab, [a wide view](https://namu.wiki/w/K-151), [a closer view](https://www.top-rider.com/article/view/trd201809140004), [a road test](https://m.blog.naver.com/kksr4040/221804937144) and [console photographs](https://www.motorgraph.com/news/articleView.html?idxno=10317) show related members of the vehicle family. A [powered passenger-car assembly](https://autoparts.beforward.jp/detail/Electrical-Parts/Speedometers/BG381128/) supplies details of the warning symbols and LCD behind the wheel. Its engine and speed scales differ. No reference images or real-world emblems are in the running game.

[Landmark comparison](landmarks.csv) aligns the three centres using one rotation, translation and scale per crop. The other marks are hand readings in the indicated image planes. The uncalibrated oblique views retain perspective error. The first cab crop uses a 224 × 145 region at (106, 100) doubled. The second uses 297 × 150 at (396, 202) scaled to 515 pixels wide. The last uses 593 × 309 at (24, 104).

| Image | Other marks | 385 mean px | 386 mean px |
| --- | ---: | ---: | ---: |
| Wide cab | 7 | 9.72 | 7.53 |
| Closer cab | 5 | 7.49 | 4.66 |
| Separate assembly | 6 | 4.99 | 2.78 |

These are fitted estimates. The exact high-roof vehicle's part number, electronics, fuel sender curve, backlight spectra, warning positions, thresholds, sequence and range algorithm could not be confirmed. The game uses the [80 litre family estimate](../round381/tanks.csv). ABS, restraint and fuel-filter warnings are inspection or fault indications. The tests do not simulate the corresponding safety hardware. The outer amber lenses are directional signals. No additional fog pair was identified in the supplied photographs.

## Validation

- The [sightline test](sight.js) measures the outer scale arcs at 96% of each radius, 253 display samples and 17 warning centres. The [normal driving position](sightlines.csv) clears 453 out of 453 samples on each detail level. At that position the previous build lost 97 samples on High and Low, and 92 on Very low. The two deepest of twelve additional eye offsets still obstruct the new panel. A turned wheel or a hand can also hide a mark.
- [Eight mouldings per level](solids.csv) are closed, consistently wound and have positive signed volume. Each [lever sweep](controls.csv) checks the fixed trim as well as contact between both levers. All 243 positions and 264 crew poses passed. [Control probe](controls.js)
- [Six instrument runs](readings.csv) cover 2,178 requested hand angles by day and night. The [bench](bench.js) also checks the charge, oil, fuel, thermal, direction, selector and door circuits. The [regression tests](../../tests/limber386.test.cjs) cover the lamps, stops, gear letters and lock settings. The exterior at distance ranges from 6,657 to 8,175 triangles on High and Low and from 5,665 to 7,158 on Very low, at four calls. These figures exclude the close-up interior.
