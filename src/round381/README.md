# Live gauges and instrument tests · Round 381

[Compare instruments offline](study.html) · [Play Solo](Seed-Rally-86-381-Fleet-Solo.html) · [Full-size controls](details.jpg) · [Previous round](../round380/README.md)

![Sentai GT4 oil pressure, Esker KR coolant temperature, Ballista shift lamps and a Palanquin fuel check](details.jpg)

## Try an instrument

Download **study.html** and open it locally. Select a vehicle and a reading. **Both** shows two fixed inputs on the same instrument. **A** and **B** enlarge either capture. The driving readings below the images come from a separate six-second simulation. The small overview identifies the driver’s instrument panel from Round 379.

For continuous control, open **View car → Lights & dials → Dials → Inputs** in Solo. Choose a measurement and move the slider. **Reset** reconnects that sender. The available measurements depend on the instruments fitted. Some warning lamps only have on and off states.

- In the **Sentai GT4**, select oil pressure. The navigator’s lower screen reads pressure between coolant temperature and battery voltage. The driver has a separate warning lamp.
- In the **Felucca 14T**, select **Key on** to check the oil level. Start the engine to see the hand park.
- In the **Katana 4T**, select **Overheat**. The coolant reading goes to 119 °C and the warning area lights up.
- In the **Ballista V10**, select **Shift point**. Keep the engine speed fixed and change the temperature. The numeric display and shift lights have independent inputs.

## Driving and playback

The instruments sample engine speed, velocity, gear, coolant and intake temperatures, induction pressure, damage and the existing air-brake state. Fuel use, charging, oil pressure and the temperatures of the lubricant, gearbox and final drive have separate estimates. Display updates and lamp switches cannot advance those estimates. A zero reading is valid, including an empty tank, zero pressure or zero volts.

The local recording carries the sender values, elapsed time, distance and split information. Rewinding returns the instruments to that point in the run. The 15 extra values cost 60 bytes per recorded frame, up to 2.16 MB of samples for 20 minutes at 30 Hz. The network packet is unchanged. The instrument feed does not change the handling, stop the engine when the indicated tank reaches zero or disable the electrical system when its indicated voltage falls.

## Evidence and assumptions

[Tank capacities](tanks.csv) links the source used for each documented choice. Thirteen entries use period homologation records and eighteen use a published variant. Limber uses a family upper limit. The remaining 22 are nominal capacities. For instance, the [Sentai reference](https://media.toyota.co.uk/toyota-celica-gt-four-st185/) lists 60 L, while the [Kaiser competition specification](https://tech-racingcars.wikidot.com/bmw-e30-m3) lists a split tank. Teams could fit different tanks by event.

The reference photos establish dial layouts and some printed ranges. They do not establish every calibration curve or ECU map. The starting fill of 75%, consumption, pressure and heat relationships, current limits, warning thresholds and response times are engineering assumptions unless a specific instrument record says otherwise. A visible response in these tests establishes that an input reaches the model. It does not establish factory calibration.

## Checks

| Record | What was checked |
| --- | --- |
| [271 pairs](controls.csv) · [542 captures](study.html) | All 54 vehicles. Each control produces a visible change in its instrument view. Both individual views and the pair passed at 320, 360, 770 and 1,160 CSS pixels. |
| [Needles](needles.csv) · [screen values](screens.csv) · [browser probe](bench.js) | 108 builds across High day and Very low night. All 340 hands with attached vertices moved. The probe sampled eight operating points per build, including reverse, a hot engine and zero inputs. Angles use radians in the local bone frame. |
| [Simulated runs](driving.csv) · [comparison script](drive.cjs) | 54 pairs of runs, 1,440 steps per vehicle at 240 Hz. All 77,760 paired states agreed across twelve driving fields. Every car consumed indicated fuel. |
| [Instrument tests](../../tests/instruments381.test.cjs) | Fuel integration and overrun, electrical load, lock-up, zero inputs, a split and backward playback across the 512-frame boundary. |

Run `node drive.cjs path/to/380.html path/to/381.html` with the root pages from the corresponding Git revisions to repeat the drive comparison. The script writes `stage381.json` in the working directory. The browser probe is a function for a paused, initialized game with the selected specification in `G.spec`. It takes the vehicle number, ID, detail level and night flag. These checks use software-rendered Chromium and do not establish a minimum frame rate on other devices.
