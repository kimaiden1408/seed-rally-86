# Round 391 · Acrobat 2T

[Compare 37 views](study.html) · [Open Solo](Seed-Rally-86-391-Fleet-Solo.html) · [Round 390](../round390)

![Earlier and revised gauges, driving position and navigator display](details.jpg)

## Driver controls

In **View car → Lights & dials**, choose **Front**, **Position** and the left or right signal. The clear corner beside the headlamp glows white. A separate amber bulb flashes behind the curved bumper insert. The top rear band gets brighter under braking. Each amber return surrounds a separately switched reverse window. The night kit adds four auxiliary lamps.

Choose **Dials** and sweep through 5,200, 5,800, 6,400 and 7,000 rpm. Two green lights come on, followed by amber and red. In **Inputs**, vary **Shift point** or **Light spacing** in steps of 100 rpm. A small LED confirms each direction of change. Both flash at a limit. Zero spacing lights all four shift lamps at the selected rpm. These adjustments apply to the inspection stand. The stage and replay use 7,000 rpm and a 600 rpm interval. The controller does not change the engine limiter.

The navigator has a three-window trip computer with 17 keys, a separate service display and two physical control caps. **Trip computer**, **Segment test** and **Unpowered trip** show the clock in operation and both power extremes. Trip distance and speed have four digits each. The six-digit stage timer advances in 0.05 s increments and changes format at one hour.

## What the sources support

* The [1995 rally car, chassis 94022](https://www.dhrofgo.com/product-page/1995-subaru-impreza-555-ex-colin-mcrae) supplies [the front](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg), [rear](https://static.wixstatic.com/media/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg), [driver's side](https://static.wixstatic.com/media/04330f_1cc80ac066f346768e3909b03cd51f2f~mv2.jpg) and [navigator's side](https://static.wixstatic.com/media/04330f_6ff5632eb2cf45c4a47f117bea28a75e~mv2.jpg). The visible lens shapes guide the lamp circuits. Bulb intensities and the exact internal distribution of light are estimates.
* I compared [the 80 mm instrument](https://en.oreca-store.com/stack-st400-professional-tachometer-80-mm-0-8000-rpm.html) and its [straight-on face](https://www.oreca-store.com/media/catalog/product/s/t/stack-st400-professional-tachometer-80-mm-0-8000-0.jpg) against the photographed installation. A perspective fit to each scale used nine approximate major ticks, a regular spacing prior and the brightness of the intervening marks. The [tick measurements](angles.csv) use degrees clockwise from twelve and pixel coordinates in each source. Rotating the catalogue dial by −130° puts the scale on the car's mounting. The game uses 5° plus 34° per 1,000 rpm. Mean absolute error fell from 12.44° to 0.17° on 63 in-car marks and from 16.00° to 0.39° on 78 catalogue marks. Those are fits on the same images, with uncertainty in the camera and mounting angles.
* The [sequential controller manual, page 2](https://www.northamptonmotorsport.com/wp-content/uploads/2022/02/omex-shift-light-sequential_user-manual-omsls-v2.pdf#page=2) identifies two setting buttons, two indicators and four separate shift lamps. The manual gives 6,000 rpm as the factory setting. The simulation retains the 7,000 rpm worked example. The event-specific settings, shift lamp colours and confirmation duration are unverified. The outer red caps on the vent unit no longer light with rpm.
* The [trip computer face](https://media1.coralba.se/2019/11/coralba_giant-768x179.png), [published case dimensions](https://www.rallynews.net/pattersonpacenotes/downloads/Coralba_Rally_Products.pdf) and [timer functions](https://coralba.se/coralba-rally/giant/) support the 193 × 45 × 60 mm unit. The photo shows the service display unpowered. The oil and voltage fields are inferred. Physical keycaps represent the hardware, with timing and sender controls available on the stand. The full keypad firmware, programming sequences and actual rally wiring remain unverified.
* The coolant dial's 100 and 120 marks and upper red arc are visible. The wheel hides much of the lower scale, so the pivot, hidden graduations and 0.75 bar and 103 °C warning functions remain estimates. The game retains original emblems and team lettering.

## Verification

[Six builds](builds.csv) · [Needle sweep](sweep.csv) · [Thresholds](signals.csv) · [Test code](sweep.js) · [Lamp circuits](circuits.csv) · [Mounts](mounts.csv)

All 14,892 angle checks and 2,400 threshold and warning cases passed. In the signal table a step of −1 denotes a diagnostic scenario. Mask bits 0–3 select the shift lamps, 4 and 7 the setting indicators and 5 and 6 the pressure and temperature warnings. An isolated panel is −1. The inspection test sets the eight lamp bits and the 2,048 display-test flag. Across six builds the lamps passed 480 phase samples, 66 damage and repair cases and 264 local and remote comparisons. The moving vehicle uses four draw calls and 5,112–5,294 triangles over 32 headings. The inspection model retains the detailed fittings.

The initial fit lost part of the red lamp behind the column from two lower viewpoints. Moving the shift bank 23 mm outboard cleared all [5,832 sightlines](visibility.csv) from six eye positions across three detail levels. The [ray test](sight.js) includes fixed cabin geometry and the wheel at rest. The wiper stalk can still cross the shift strip in the separate off-axis controller view. Moving the forward cage attachment outboard by 92 mm preserved the tube radius and cleared a left shin collision. The [264 sampled poses](crew.csv) show no contacts between the tested limbs and fixed cabin components.

All 714 automated tests passed. Solo reached the countdown and exercised the lights, dashboard inputs and replay without script errors. The 37-view comparison loaded at 320, 360, 770 and 1160 CSS pixels.
