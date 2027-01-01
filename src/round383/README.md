# Round 383 · Palanquin 25D

[Compare 21 views](study.html) · [Open Solo](Seed-Rally-86-383-Fleet-Solo.html) · [Previous round](../round382)

![Earlier and revised gauges, lighting and gear positions](details.jpg)

Open **View car → Lights & dials → Dials**. Try the handbrake, door, tailgate, ignition and reserve presets. The light switch must be on at least the position setting for the front fog lamps to work. Select **Inputs** for fuel, coolant, oil pressure, voltage or distance. The odometer follows the distance in the current stage. The wider inspection view partly obscures the lower cluster behind the wheel.

## Geometry and operation

The [Type A diesel cluster](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=102#manual), [daylight close-up](https://m.blog.naver.com/inwander/221553037161) and [instrument housing](https://autoparts.beforward.jp/detail/Electrical-Parts/Speedometers/BG289389/) show a large central speedometer, a smaller tachometer and two separate pivots inside one small right dial. The side dials are now farther apart, smaller and level with the speedometer glass. The selector and distance display follow the [illuminated automatic version](https://m.blog.naver.com/rapidyou/222412814963). The metric-only face, green night lighting and automatic gearbox form one configuration. The other photos include different trim and display options.

[Projected locations](registration.csv) use the centre and horizontal radius of the speedometer as a scale reference. Coordinates are in millimetres on the car and pixels from the top left of each crop. The manual crop starts at (79,146) in the 950 × 682 scan. The photo crop starts at (13,153) in the 800 × 600 image. The comparison applies a small roll correction of −0.019 rad to the second projection. No perspective correction is fitted. Across the two outer face centres and the fuel pivot the average offset fell from 27.34 to 1.61 px in the manual crop and 47.49 to 11.18 px in the daylight photo. The coolant pivot is new. These are selected landmarks, with some uncertainty from glare and perspective.

- The 6,000 rpm and 220 km/h scales share angle functions with the hands. The left-hand fuel and right-hand coolant needles move in opposite directions. The central temperature range and sender endpoints approximate the markings. The photographs give no thermistor calibration.
- The [distance computer](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=106#manual) replaces the range with three dashes below 50 km and blinks the symbol. The [75 litre tank](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=335#manual) starts three-quarters full. Consumption is estimated from the stage with an initial 10.5 L/100 km assumption. The test stand holds that assumption constant so fuel and distance can be adjusted separately.
- The [warning guide](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=107#manual) and [selector](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=110#manual) informed the lamp test, startup, charge, oil, parking brake, doors, fuel and diesel symbols. The automatic holds D through forward ratio changes. P is a test position. The [fog relay](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=120#manual) follows the position switch.
- Normal running uses the stage senders, handbrake, damage and real lamp switches. A detached or loose side door triggers the door symbol. The rear hatch uses a separate input. Warning thresholds and blink rates are estimates. The cold ignition check is held in the stand. ABS, stability, belts, immobiliser, water in fuel and airbag warnings have test inputs only. No new fault physics or lifetime mileage storage is implied.

## Checks

- [Sweep](sweep.csv) · [Live instrument test](bench.js) · [Mesh query](measure.js) · [Buffer query](bins.js). With the selected car set as `G.spec`, these probes use the initialized game. Each of the six day and night builds passed 121 states, 2,904 measured angles in all. The hood, tailgate, four side doors and all five adjustable readings were also checked independently.
- The Palanquin keeps one texture and four exterior draw calls. The tested road meshes drew 5,400–6,686 triangles on High and 5,372–6,669 on Very low. The detailed interior gained 1,140 triangles on High and 490 on Very low.
- The Caisson instrument texture coordinates fit the existing signed fixed-point format again. The attribute fell from 318,336 to 159,168 bytes on High and Low and from 211,776 to 105,888 bytes on Very low. The seven gauges passed all 5,082 angle checks again. Of 15 matched frames, six are identical and the maximum difference is 8 levels per 8-bit channel.
- The gallery passed at 320, 360, 770 and 1,160 CSS pixels. The offline build opened the inspection panel twice, returned to a stage and ran the instrument replay and indicator checks. All 680 repository tests passed.
