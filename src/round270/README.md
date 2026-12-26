# Katana Evo · Mitsubishi Lancer Evolution V Group A · Build 270

[Compare 30 cockpit views](Katana-Evo-270.html) · [Drive offline](Seed-Rally-86-270-Katana-Solo.html) · [Dashboard sheet](comparison.jpg) · [Detail sheet](details.jpg)

Build 270 continues [Build 269](../round269/README.md). The driver now looks through a three-spoke rim at one large tachometer. The navigator gets a separate instrument hood and six live readings. The exterior, livery and stage physics carry over from 269.

## Compare the cockpit

Download the comparison HTML and open it in a browser. Choose **Driver’s eye** and move the **Slider** over the steering wheel. **At night** shows the shift warning. Select **Crew profile** to see the wheel and cage inside the complete car. Both builds use the same cameras and lighting. Detail views hide the exterior or crew where they would obscure the equipment.

![Builds 269 and 270 seen from both doors and the driver’s seat, with the instruments and switches](comparison.jpg)

| Area | Details to check |
|---|---|
| Dashboard | The driver’s hood sweeps down over the switch plate. The separate navigator hood meets the outer vent. The dash retains end vents and recessed demisters. |
| Instruments | The needle follows engine speed on a 0–9,000 rpm scale. The red sector and shift lamp start at 7,500 rpm. Other lamps respond to oil pressure, coolant temperature, charging voltage and engine speed. |
| Navigator | Distance in kilometres, speed in km/h, elapsed seconds, coolant temperature, oil pressure and voltage occupy six windows. The simulation estimates oil pressure and voltage when direct readings are unavailable. |
| Switches | Two rows of toggles, the starter and a red master key sit above six relays and four rows of blade fuses. The switches, labels and fuses are visual details. |
| Controls | The dished wheel carries three tapered spokes, six bolts and a horn pad. The stalks and column stay fixed. The tall sequential lever, blue hydraulic handbrake and three hanging pedals use the existing moving controls. |
| Seats and floor | Black high-backed buckets have shoulder wings, harness openings, red belts and side mounts. A footboard, heel trays, tunnel lines and a strapped fire bottle sit on the white floor. |
| Cage | The main hoop and lateral tubes use a 38.1 mm outside diameter. The rear stays and diagonal use 28.6 mm. Padded roof rails run forward to the A-pillars. |

![Builds 269 and 270 at night and close views of the selector, footwells, belts and cage](details.jpg)

## What the photographs establish

The [FIA Group A file A-5585](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf) documents the 1998 Evolution V. See the [base dashboard](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=18), [pedal assembly](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=54), [hydraulic handbrake](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=55), [column](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=56) and [seat mounts](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=57). The [Ralliart cage drawing and mounting photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=66) on pages 66–69 cover option 04/03 VO. Tube diameters follow this option. Bends, padding lengths and mount locations were estimated from the drawings and photos.

[Four Star Motorsports’ 1998 Evo V](https://www.fourstarmotorsports.com/1998-mitsubishi-evo-5) shows a private rally conversion from the [driver’s door](https://images.squarespace-cdn.com/content/v1/54111551e4b0e5bb93d60b9e/1496076651310-TA07LDK9I63GHJLH18VF/EVO5103.jpg?format=1000w), [navigator’s door](https://images.squarespace-cdn.com/content/v1/54111551e4b0e5bb93d60b9e/1496076655347-V8MG71NE86WPFM8DRMOL/EVO5104.jpg?format=1000w) and [rear door](https://images.squarespace-cdn.com/content/v1/54111551e4b0e5bb93d60b9e/1496076651545-LDROAGOAHI0BO5S97VXC/EVO5102.jpg?format=1000w). Its fascia, seats and cage differ from the factory equipment. These views informed the space around the seats, belts and footrests.

The late-1998 works dashboard could not be verified in full. The clearest factory cockpit photographs were of the related 1999 Evolution VI, also a CP9A. [Jo Lillini’s Monte Carlo photograph](https://motorsport-motorsportmagazine.express.pugpig.com/wp-content/uploads/sites/173/2019/11/GettyImages-622345390.jpg) in [Motor Sport](https://www.motorsportmagazine.com/archive/article/january-2020/47/lunch-with-tommi-makinen/) shows the switches, fuse panel and selector in use. [Auto Messe Web](https://www.automesseweb.jp/2021/07/16/714541) and [Web Motor Magazine](https://web.motormagazine.co.jp/_ct/17470045) show the wheel, dial, seats, handbrake and navigator position. Those details are a reconstruction. The instrument calibration, display graphics, switch legends and equipment placement are estimates. Katana keeps its sequential gearbox, number 12 and existing crew colours.

## Verification

The road model uses 5,290 triangles and four draw calls for each of 32 headings at both detail levels, by day and at night. The shell and glass pass the mesh checks. Run `npm run verify` at the repository root to rebuild the compressed pages and run the test suite.
