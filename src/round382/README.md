# Caisson 6x6 cab instruments · Round 382

[Check 16 views offline](study.html) · [Drive Solo](Seed-Rally-86-382-Fleet-Solo.html) · [Instrument feed](../round381/README.md) · [Original truck study](../round330/README.md)

![Caisson at 1,890 rpm and 78 km/h with six warning-panel tests](details.jpg)

## What to try

Open **View car → Lights & dials → Dials**. Choose **Key on**, **Running** or **Idle** to compare the hands. **Inputs** isolates one instrument. Use **Air brakes** to change the indicated pressure, then choose **Trip** to read the speedometer’s six whole-kilometre drums and contrasting tenths drum.

For the separate panel leave **Inputs** closed. Try **Low air**, **Low oil**, **Low voltage** or **Lamp test**. Select **Warnings** and switch between left and right. The green arrow on each side of the column follows the external indicator, and the blue high beam lamp follows the headlight circuit.

## Cab evidence

The [instrument close-up](https://img.bemil.chosun.com/nbrd/data/10044/upfile/201010/20101023000808.jpg) shows a tachometer to the left and a 120 km/h speedometer to the right. The lower row carries fuel, oil pressure, brake air, coolant and battery gauges. The middle hand turns about the centre of the dial. Four pivots sit lower. The [wider cab photo](https://img.bemil.chosun.com/nbrd/data/10044/upfile/201010/20101023000818.jpg) shows the six warning windows beside the wheel. These are K711A1 family photos of an export vehicle. The precise instrument variant fitted to the long-body water carrier remains unconfirmed.

The [family overview](https://namu.wiki/w/K-711) and [specification sheet](https://ko.wikipedia.org/wiki/K-711) give a 24 V supply. The battery simulation treats it as two similar batteries in series. Alternator voltage, the charging threshold, oil pressure threshold, unnumbered scales and right turn window placement remain estimates. The brake-fluid window has an independent switch and bulb test. There is no brake-fluid depletion model. The air warning uses the truck’s actual 4.5 bar game threshold. The dial converts bar to kgf/cm² before positioning its hand. Distance follows the current recorded driving session.

## Measurements

I marked four rim bounds and the hand pivot on each instrument in the 1,024 × 768 close-up. A single perspective transform fits the two rows. The chosen 58 mm outer radius on the large bezels sets scale. The truck mesh has 152 mm upper spacing, 75 mm lower spacing, 98 mm between rows and four pivots offset 11.5 mm down.

| Built mesh | Mean absolute coordinate error | Largest pivot distance |
| --- | ---: | ---: |
| High and Low | 1.48 px | 5.79 px |
| Very low | 1.58 px | 5.79 px |

[Measurements](measured.csv) use the projected outer vertices and actual bone centres in the game. These are fitting residuals on one photograph. Physical dimensions and hidden fittings still need independent measurements. The [projection](plane.csv) stores five initial layout parameters followed by eight coefficients in row-major order. Append 1 for the bottom-right entry. The plane input is (−64 − X, 1673 − Y) in local millimetres. Divide the first two outputs by the third.

## Validation

- [Seven hands and warning sweep](sweep.csv) covers 121 states across High, Low and Very low, each in daylight and darkness. All 5,082 angles matched the selected scales. Running a light and wiper update preserved each angle and warning state.
- [Four automated checks](../../tests/caisson382.test.cjs) verify layout, saturation, independent hands, supply voltage and warnings, including a pressure cycle using the service brake chambers, parking springs and compressor.
- [Geometry probe](measure.js) and [instrument probe](calibration.js) run in the initialized game with the selected truck in `G.spec`. Both take the car number, ID, detail level and night flag.
- The faces, warning symbols and distance drums use the same instrument texture. The distance counter reads an existing value in the shader. The drive meshes use four draw calls. High ranges from 4,168 to 5,325 triangles in the directional visibility checks. Very low ranges from 4,159 to 5,305.
- All 16 comparison captures passed the viewer checks at widths of 320, 360, 770 and 1,160 CSS pixels.
