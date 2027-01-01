# Round 384 · Palanquin 25D

[Compare 23 views](study.html) · [Open Solo](Seed-Rally-86-384-Fleet-Solo.html) · [Previous round](../round383)

![Driver sightline with the earlier and revised wheel, manual gate and clock](details.jpg)

Choose **View car → Lights & dials → Cabin** to inspect the cluster through the steering wheel. In **Dials**, select **Selector** or **Console**. Move through P, R, N, D and manual 1–5. Switch on the hazards to light the red triangle next to the climate controls.

In **Dials → Inputs → Clock**, press **H** or **M** to advance one hour or minute, or **R** to round to the nearest hour. Hold **R** or select **24 h** to change format. The slider always gives the time in 24-hour notation. These settings belong to the inspection stand. The stage uses the local start time and elapsed seconds, including during replay.

## Cab changes

- The wheel is 20 mm higher. The column shroud falls away below the warning lamps, the brow slopes away from the scales and the stalks sit farther forward. The inspection camera now uses the driver’s eye. Steering still moves the spokes across the gauges.
- A selector with a silver release lever follows the main slot to Drive, then crosses into the manual gate. The handle nudges forward on an upshift and back on a downshift. The LCD shows the ratio in manual mode and D through automatic changes. The game records the choice in a spare bit of the existing switch field. Park is a display test. The parking brake now swings up and its warning lamp stays independent of the foot brake.
- The clock and gear letters share the existing dial atlas. The clock dims with the instruments. The green radio display, microphone lead, sockets and heater knobs are visual details. The indicated frequency is fixed. Colour, lever travel, handbrake angle and the 800 ms hold threshold are estimates.

## Reference views

The [ambulance cab](https://m.blog.naver.com/jjw5650/220631906559), [five-speed centre console](https://m.blog.naver.com/autotm-yongin/220935547741), [release handle](https://www.ebay.com/itm/277281517852), [2009 radio](https://m.gparts.co.kr/goods/viewGoodsInfo.mo?goodsCd=201907R0403200040017) and [heater panel](https://m.blog.naver.com/csi1018/220279066614) show related trims. The handbook covers the [clock](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=147#manual), [selector](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=199#manual), [manual shifts](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=202#manual) and [parking brake](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=207#manual). No reference photos or manufacturer marks are embedded in the car.

## Checks

- [Sightlines](sightlines.csv) use [rays](sight.js) to 253 LCD samples, 61 points on each of four needle arcs and 19 lamp centres. With the wheel straight, High and Low dropped from 104 blocked points to zero. Very low dropped from 101 to zero. The checks also include twelve offsets per build. The older camera position still hides the display if used with the new geometry.
- [Crew motion](limbs.js) sampled 88 poses at each detail level. The old thigh touched the indicator stalk at rest and the arm clipped the centre housing on a brake pull. All 264 revised poses clear the fixed interior. The [two lever sweeps](controls.js) cover [387 positions](controls.csv) with no contacts between the levers. The shaft crosses the slot and its base. The parking brake turns inside its mount.
- Four needles met all 2,904 requested angles across six detail and lighting combinations. The exterior distance mesh uses 6,688 triangles at its busiest on High and 6,672 on Very low, each with four calls. These counts exclude the close-up interior.
- The clock controls passed seven desktop and mobile layouts down to 320 pixels wide. All 23 captures opened at 320, 360, 770 and 1,160 pixels. The Solo build returned from inspection, ran a stage and checked the clock, manual shifts, turn signals and replay without script errors.
