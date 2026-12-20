# Build 173 · Lugger 18

[Compare 25 views of Builds 172 and 173](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-173/src/round173/Seed-Rally-86-173-Lugger-Views.html) · [Download Solo 173](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-173/src/round173/Seed-Rally-86-173-Lugger-Solo.html) · [Build 172](../round172/README.md)

Open the downloaded comparison in a browser. Press **B** to switch builds at the same camera position. Use the arrow keys to move through the views.

![Lugger 18 instrument panel](bench.jpg)

## 1973 Alpine A110 1800 Group 4

The surviving works car and the factory development car have different equipment. This cockpit combines the instrument layout, switch panel and padded cage of the works car with the pleated seats, blue belts and rally counter seen in development car photographs. The AlpineLAB restoration helped with the lining and rear storage. The photographs include later equipment. The shapes, dimensions and dial calibration are estimates for the game.

### Instruments

The rev counter is rotated to bring the working range towards the top of the dial. Its white hand follows engine speed and the red marker indicates the Lugger’s 7,600 rpm limit. The green speedometer reads up to 240 km/h. Three smaller gauges between them indicate oil pressure, oil temperature and coolant temperature. A voltmeter sits further across the panel.

![Rev counter, auxiliary gauges and speedometer](gauges.jpg)

The navigator has a two-row rally counter for distance and speed and two stage clock hands for seconds and minutes. Stage distance also drives the lower window on the speedometer. The fuel inset and lifetime mileage are fixed artwork. The French-labelled switches and isolator are visual details.

![French switch labels, battery isolator and timers](controls.jpg)

![Night lighting](lit.jpg)

### Driving position and trim

A shallow three-spoke wheel has a six-bolt centre and a flush white marker. The shifter, handbrake and ribbed pedal faces move with the existing controls. The reshaped footwell leaves space for the pedals between the front wheel wells and retains the spare wheel. The driver’s eye position, handling, exterior contours and glass carry over from Build 172.

![Steering wheel](wheel.jpg)

![Clutch, brake, accelerator and footrest](feet.jpg)

Raised bolsters and piping frame the pleated buckets. The blue shoulder straps follow the occupants. A red extinguisher is strapped beside the tunnel. The cage follows the roofline and has dark padding near the crew.

![Bucket seats and bolsters](seat.jpg)

![Crew with harnesses](pilot.jpg)

![Roof rails and rear hoop](cage.jpg)

The window cranks, blue pulls and black panels move with the doors. The cage remains attached to the shell.

![Door open on the damage hinge](open.jpg)

## Verification

| Check | Result |
|---|---|
| [Cockpit](cockpit173.csv) | 31 checks at four detail levels by day and night. All 248 passed. |
| [Cabin fit](fit173.csv) | No intersecting triangles in the 29 tested pairs at rest. Sampled helmet vertices had at least 45.1 mm clearance to the cage and padding on the driver’s side and 40.8 mm on the co-driver’s side. |
| [Body and rendering](audit173.csv) | 40 configurations × 32 road views. No boundary edges, non-manifold edges or winding conflicts. 4,102–5,006 road triangles and four draw calls. |
| [Glazing](panes173.csv) | All 498 source glass triangles accounted for. Each side has 27 door triangles and 22 fixed quarter-light triangles. Rear and side break tests left the windscreen intact. |
| [Wiper sweep](glazing173.csv) | Both blades stayed on the glass through 129 poses with 49 points per blade. High and very low detail, day and night. |
| [Impact scenarios](impact173.csv) | 22 passed, covering panel movement, lamps, mirrors, bumpers and exhaust. |
| [Tyre clearance](clearance173.csv) | 648 sampled positions without intersections with the shell or tested bay and exterior parts. |
| [Hinge clearance](travel173.csv) | 168 positions across both lids and lighting kits without intersections with the tested lights, bumpers, bay, exhaust or tyres. |
| [Fleet comparison](regression173.csv) | All 53 other cars returned identical audit rows to Build 172. Fourteen retain earlier warnings. |

The checks exercise the game geometry and damage logic. They do not establish real-world crash loads. See the [model code](lugger173.js), [glass and wiper checks](glazing173.js) and [impact checks](impact173.js). See the [instrument tests](cockpit173.js) and [helmet clearance sampling](space173.js) for details.

## Reference photographs and restoration

- [Artcurial · 1973 A110 1800 Group 4](https://www.artcurial.com/en/sales/3888/lots/75-a)
- [Artcurial · 1973 factory development car](https://www.artcurial.com/en/sales/4164/lots/37-a)
- [AlpineLAB · Alpenfahrt 1973 restoration](https://www.alpinelab.de/en/post/a110-1800-gr-iv-alpenfahrt-1973-2)
- [Three-spoke wheel](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2011.jpg?force_webp=true&w=700)
- [Dash profile](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2012.jpg?force_webp=true&w=700)
- [Three engine gauges](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2013.jpg?force_webp=true&w=700)
- [Speedometer](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2014.jpg?force_webp=true&w=700)
- [Rev counter](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2015.jpg?force_webp=true&w=700)
- [Navigator’s instruments and cut-off](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2018.jpg?force_webp=true&w=700)
- [Pedal box](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2020.jpg?force_webp=true&w=700)
- [Rear shelf](https://www.artcurial.com/item-images/FR/873/10646873_Vue%2019.jpg?force_webp=true&w=700)
- [Development car cockpit and belts](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2016.jpg?force_webp=true&w=700)
- [Wheel and switchgear](https://www.planetcarsz.com/img/carros/galeria/2021/10/alpine-a110-mulet-usine-1973-18-20211019090149-1600x1067.jpg)
- [Side view](https://www.planetcarsz.com/img/carros/galeria/2021/10/alpine-a110-mulet-usine-1973-16-20211019090149-1600x1067.jpg)
