# Bastion RS · 1993 Ford Escort RS Cosworth Group A · Build 274

[Compare 36 cockpit views](Bastion-RS-274.html) · [Drive offline](Seed-Rally-86-274-Bastion-Solo.html) · [Dashboard sheet](comparison.jpg) · [Detail sheet](details.jpg)

This round fits the cockpit of the restored **K200 FMC** to the [Build 273](../round273/README.md) shell. It keeps Bastion’s existing number 13 paintwork, seven-speed dogleg transmission, camera eye point and driving physics.

## Inspect the model

Download the comparison HTML and open it in a browser. Select **Driver’s eye** and drag the **Slider** across the wheel and display. Use the arrow keys to step through the views. The reference link below each pair opens the corresponding source. Both builds use the same camera and lighting. Cutaway views hide the body or crew to show the equipment.

![Before and after views of the driver’s door, navigator’s door, dashboard, instruments and switches](comparison.jpg)

| View | What to check |
|---|---|
| Driver’s eye and LCD | A narrow green display sits behind the wheel under a curved hood. The left field shows rpm, the middle coolant temperature in °C and the right oil pressure in bar. |
| Wheel and switches | The open boss, six fasteners and suede grips turn with the wheel. The stalks stay fixed. Find the heated screen, rear fog and brake cooling switches below the driver’s vent. |
| Fuses and centre stack | A red button and toggle switches sit above three heater knobs. Two rows of blade fuses, four yellow relays and a red battery cut-off key fill the lower panel. |
| Gear linkage and pedals | The gear lever has a silver knob, black collar and exposed alloy linkage. The handbrake is low beside the tunnel. Textured pedal pads sit beside a blue footrest. |
| Seats and crew | Black Pro 2000-style buckets have deep thigh bolsters and flared shoulders. The blue webbing follows the crew, with separate rear runs around the angled harness bars. |
| Main hoop and hatch | Follow the padded rails to the perforated hoop reinforcement, crossed rear braces and the tie between the rear turrets. The blue tank enclosure sits between the inner wheel housings. |

![Night display, controls, footwells, door, harnesses, roof and rear stays](details.jpg)

## Evidence and estimates

The [Invelt Collection](https://www.inveltcollection.com/ford-escort-rs-cosworth-gr-a/p-58/) identifies its car as the restored Malcolm Wilson Motorsport Escort from the 1993 Swedish Rally. The [driver’s view](https://www.inveltcollection.com/UserFiles/Product/Image/1648648920DSC03096.jpg?v=1794994165), [vent switches](https://www.inveltcollection.com/UserFiles/Product/Image/1648648922DSC03099.jpg?v=1794994166), [centre controls](https://www.inveltcollection.com/UserFiles/Product/Image/1648648921DSC03097.jpg?v=1794994166), [co-driver’s view](https://www.inveltcollection.com/UserFiles/Product/Image/1648648925DSC03107.jpg?v=1794994169), [fuses](https://www.inveltcollection.com/UserFiles/Product/Image/1648648917DSC03089.jpg?v=1794994164), [toggle panel](https://www.inveltcollection.com/UserFiles/Product/Image/1648648918DSC03091.jpg?v=1794994164) and [passenger fascia](https://www.inveltcollection.com/UserFiles/Product/Image/1648648925DSC03108.jpg?v=1794994170) provide the main dash references. The [seat view](https://www.inveltcollection.com/UserFiles/Product/Image/1648648917DSC03087.jpg?v=1794994163) and [open hatch](https://www.inveltcollection.com/UserFiles/Product/Image/1648648926DSC03112.jpg?v=1794994171) show the cage, restraint routing and rear equipment.

The [FIA A-5466 form](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf) shows the [production dashboard](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=18), [pedal assembly](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=58), [handbrake parts](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=59), [selector assembly](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=61) and [body reinforcement](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5466_group_a.pdf#page=75). The [1994 Group A Clubman](https://thecultivatedcollector.com/stock/1994-ford-escort-rs-cosworth/16) has different instrumentation and switchgear. Its [cockpit](https://thecultivatedcollector.com/files/stock/16/images/adcc8213-a814-4122-84e4-b3e24a3a2d5d.jpg?width=2000&height=1333) and [door view](https://thecultivatedcollector.com/files/stock/16/images/e376ff75-e45b-41dc-a340-64dbd87a0ea9.jpg?width=2000&height=1333) help distinguish the two installations.

The restored car’s LCD is unpowered in the photographs. Field layout, lamp thresholds, indistinct switch labels, fuse numbering, wheel size, tube diameters and equipment positions are estimates. The LCD uses game telemetry and the existing oil pressure estimate when no sender value is supplied. The shift lamp comes on at 7,000 rpm. **Warning test** shows 1,230 rpm, 106 °C, 0.6 bar and 11.4 V to exercise the other three lamps. The switchgear and fuse board are visual details.

For a static clearance check, each cage tube was sampled at 101 points using the game’s seated helmet envelopes and the maximum 16 mm foam thickness. The smallest estimated gaps were 26 mm for the driver and 13 mm for the co-driver. The handbrake grip cleared the selector in 33 sampled positions in each of the seven forward gears and reverse. These checks apply to the game model.

The road mesh uses 5,290 triangles and four draw calls at each of 32 headings on High and Very Low, by day and at night. Run `npm run verify` at the repository root to rebuild the compressed pages and run the tests.
