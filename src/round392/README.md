# Round 392 · Katana Evo

[Compare 37 views](study.html) · [Open Solo](Seed-Rally-86-392-Fleet-Solo.html) · [Round 391](../round391)

![Earlier and revised instrument panel, driving position and navigator display](details.jpg)

In **View car → Lights & dials**, select **Dials** to change engine speed, trip, stage time and sender readings. Try a power cut and the lamp test, then compare the driver's seat with the navigator view. **Lights** lets you isolate the parking bulb, H4 beam, fog lamps, auxiliary bank, indicators, rear position lights, brakes and reverse lamps.

## Reference and fit

The [1998 works collection](https://www.mitsubishi-motors.com/en/brand/motorsports/wrc/1998/), [earlier cabin study](../round270) and [body measurements](../round348) identify the target. A [1998 private car](https://www.fourstarmotorsports.com/1998-mitsubishi-evo-5) has different equipment. I could not resolve the entire dial on the 1998 works car. I used the related 1999 works installation in [this collection](https://web.motormagazine.co.jp/_ct/17245454) and [this exhibition](https://web.motormagazine.co.jp/_ct/17470045), with [a competition photo](https://motorsport-motorsportmagazine.express.pugpig.com/wp-content/uploads/sites/173/2019/11/GettyImages-622345390.jpg) as a cross-check.

* The [first photograph](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2019/01/24/48fdf293383e8eea448598a1d17e1d1b08d53e9b_xlarge.jpg) supports an inset black face, broad hub, short red pointer, white markings, an alarm to the left and two more positions on the right. The [second](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2021/07/28/d96b89d6990ca347168ace6525537d2bfbc3e091_xlarge.jpg) helps locate the panel edges. I estimated [eleven numeral centres](angles.csv) and corrected for foreshortening. The fitted zero and interval are 186.9° and 22.48° per 1,000 rpm. The model uses 185° and 22.5°. Mean absolute angular error on this later car fell from 53.8° to 2.2°, with a maximum of 5.7°. The photograph is oblique and small. Changing the assumed horizontal slope from −0.16 to −0.28 moves zero by roughly 3°.
* The needle covers 0–10,000 rpm. Stand limits now follow the printed maximum for this car, Sentai and Acrobat. Engine limits stay as before. The navigator unit shows live trip, speed, coolant, oil pressure, voltage and hours, minutes and seconds. The field layout, key functions, power and alarm logic are estimates. The three keys model the hardware. The stand supplies the inputs. The [Acrobat service view](acrobat.jpg) now clears the wiper.
* The [headlamp housing](https://www.ebay.com/itm/166872910499) supports a small position bulb in the same assembly as the main beam. Its exact offset is estimated. The new spot sits high and inboard. The [rear assembly](https://rmcmiami.com/wp-content/uploads/2023/08/E3A5037.jpg), [repair record](https://www.do-blog.jp/gtshop/article/7449/), [illuminated rear](https://www.do-blog.jp/gtshop/photo/20180704-1106.JPG) and [wing lamp change](https://minkara.carview.co.jp/userid/2756248/car/2361202/5557975/note.aspx) informed the separate position, stop and reverse circuits. The fixed outer reds brighten under braking. The inner reds on the boot retain position intensity. The examples include replacement lenses and a modified wing. The original works wiring remains uncertain.

## Verification

[Builds](builds.csv) · [Needle sweep](sweep.csv) · [Thresholds](signals.csv) · [Test code](sweep.js) · [Circuits](circuits.csv) · [Mounts](mounts.csv)

The six daylight and night builds passed 7,842 pointer checks and 1,536 signal cases. Mask bits 0–4 represent oil ≤0.75 bar or coolant ≥103 °C, coolant ≥103 °C, shift ≥7,500 rpm, engine running ≥350 rpm and charge ≤12 V. Isolation reads −1 and the lamp test adds 2,048 to an all-on mask. The lights passed 480 signal, 66 damage and repair and 264 local and remote checks. Across 32 headings the moving car used 5,259–5,294 triangles and four draw calls.

The [earlier panel](prior.js) lost 270 samples behind the instrument housing and steering wheel. Fixing the dial position independently of the seat and lifting the column 14 mm cleared [2,484 samples](visibility.csv) across six eye locations and three detail levels. The revised [ray test](sight.js) samples 123 scale points and 15 warning points at each eye with the wheel straight. The lower pedal rests also cleared the shins in [264 sampled poses](crew.csv).

All 717 automated tests passed. Solo reached countdown, exercised lights, inputs and replay and reported no script errors. The comparison loaded at 320, 360, 770 and 1160 CSS pixels.
