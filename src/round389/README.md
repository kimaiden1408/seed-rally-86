# Round 389 · Sentai GT4

[Compare 24 views](study.html) · [Open Solo](Seed-Rally-86-389-Fleet-Solo.html) · [Previous round](../round388)

![Same settings before and after, through the steering wheel and on the navigator side](details.jpg)

## What to try

Choose **View car → Lights & dials → Dials**. Run **Key on**, **Idle**, **Shift point**, **Low oil**, **Overheat** and **Low voltage**. **Lamp test** lights the full amber lens, the red pilot, six small bulbs and both halves of the split lens. Choose **Trip computer**, **Segment test** or **Unpowered trip** to look across the cabin. **Inputs** varies one sender at a time.

## Driver

The [1993 Rally Australia cockpit](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/ff11db4ebb19d0342e5f5bbee49f467c3575db76_xlarge.jpg) determines the layout. K-AM 78 has a vertical amber lens, a round two-part lens, a red pilot off to the left and a bank of six small lenses below. The [other works cockpit](https://asset.watch.impress.co.jp/img/car/docs/1368/000/027_o.jpg) has a different warning layout. Its [straight-on tachometer photograph](https://asset.watch.impress.co.jp/img/car/docs/1368/000/028_o.jpg) shows the same scale, four screws and ivory hand with a broad balance tail. The thin line beyond 8,000 is a rim line.

I sampled the 81 bright strokes between radii 235 and 250 pixels about (1100, 566) in the 1920 × 1200 photograph. A robust joint fit to centre, phase and step places the origin at (1100.76, 571.93) and gives 3.41366° per 100 rpm. [Individual marks](tach.csv) use unwrapped clockwise degrees from vertical. Across those marks the old and revised mean absolute errors are 3.35° and 0.08°. Eighty improved. The worst residual is 0.192°. This measures alignment on the calibration photograph. Perspective, pointer response time and individual gauge variation are outside that measurement.

There is no confirmed harness diagram for this installation. The [warning assignments](signals.csv) and thresholds are estimates. Six small shift lenses light towards the dial from 4,100 to 7,100 rpm. The amber window follows at 7,200. The oil pilot lights at or below 0.75 bar. The upper segment warns at 103 °C and the lower one below 12.4 V or 350 rpm. Test mode and battery isolation are simulated inspection controls.

## Navigator

The [keypad close-up](https://asset.watch.impress.co.jp/img/car/docs/1368/000/025_o.jpg), [manufacturer's face](https://media1.coralba.se/2019/11/coralba_giant-768x179.png), [case dimensions](https://www.rallynews.net/pattersonpacenotes/downloads/Coralba_Rally_Products.pdf) and [published functions](https://coralba.se/coralba-rally/giant/) establish the 193 × 45 × 60 mm upper unit, 17 keys, 4 / 4 / 6 digit groups and 0.05-second stopwatch. The chosen page shows distance, speed and elapsed stage time. The latter changes from minutes, seconds and hundredths to hours, minutes and seconds after an hour. The lower LCD retains the game's water, oil pressure and charging pages. The exact page selections, colors under power and illumination levels are estimates. The keys are modeled. Presetting, pilot, reverse counting and fuel programming on the physical unit are outside this implementation. Instrument brands remain fictional.

## Verification

- [Visibility](visibility.csv) checks [rays from the eye](sight.js) against the wheel and cockpit geometry. At the standard driving position, seven of the former 288 samples were hidden. All 293 revised samples are visible in each of three graphics tiers. All ten lamps are visible for all 13 eye offsets. Moving the eye up 24 mm and forward 10 mm lets the rim cover 7–12 outer tick tips.
- [Six builds](builds.csv) covered 5,046 needle readings and 768 independently combined warning cases. The [browser checks](sweep.js) record [readings every 100 rpm](sweep.csv). All six stock road builds peak at 5,294 triangles and four draws. The prior open shell edges remain in this round. The 20 lighting damage and repair cases passed.
- All 24 gallery views loaded at 320, 360, 770 and 1160 pixels. The Solo stage countdown and instrument replay ran without script errors.
- All 707 project tests passed.
