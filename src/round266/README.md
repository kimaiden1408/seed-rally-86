# Acrobat 2T · 1995 Subaru Impreza 555 Group A · Build 266

[Compare 30 views](Acrobat-2T-266.html) · [Play offline](Seed-Rally-86-266-Acrobat-Solo.html) · [Cockpit comparison](comparison.jpg) · [Detail comparison](details.jpg)

Build 266 keeps the body, glass, competition number and driving setup from [Build 265](../round265/README.md). The interior follows the left-hand-drive Prodrive car **L 555 BAT, chassis 94022**.

Download the comparison HTML and open it in a browser. Select **Driver’s eye** for the view through the rim, **Instruments** to inspect the scales or **Door bracing** to see how the tubes meet. Use **Slider** to compare the two builds from the same camera. Each view links to the source photo used for that area. Some views hide the crew or outer body to expose the fittings.

![Cockpit and dashboard before and after](comparison.jpg)

## Driver

The grey dash rises above a recessed carbon instrument board and falls towards the centre controls. The wheel has a yellow alignment band, a deep dish, two holes per spoke and six cap screws around a recessed brass fastener. The column and switch stalks stay fixed as the rim turns.

The large rev counter reads clockwise from 0 to 8,000 rpm with the face rotated in the housing. A separate water temperature gauge sits on its left. The small lamps on the vent and below the dials respond to engine speed. The oil and water warnings use pressure and temperature. The pictured night run shows 7,280 rpm, just past the car’s 7,200 rpm redline.

## Centre and co-driver

There are two banks of twelve circuit breakers below the yellow pull and twin rotary controls. The lower panel narrows around the toggles, battery isolator and tether. The gear lever has a black knob, silver collar and stepped gaiter. The handbrake has a metal linkage, grip and release. Both retain their existing animation controls.

The navigator has a separate keypad, three red readouts, a green service display, relays, wiring and a perforated aluminium footrest. The red windows show kilometres, speed in km/h and elapsed seconds. The green windows show oil pressure and voltage, using estimates when the simulation has no reading. The model keeps the Acrobat team lettering. The switches and keypad are visual details.

## Shell and safety equipment

Both seats have pronounced shoulder wings, narrow head pads and bolstered cushions. The red shoulder belts have yellow woven patches and steel adjusters. The blue cage has crossed door bars, padded forward legs and roof rails, a main hoop and rear tower stays. The rear harness runs, extinguisher, door trim, heel plate and tunnel insulation are visible in the cutaway views.

![Controls, crew, footrests and roll cage](details.jpg)

## Photographic evidence

- [DH ROFGO · chassis 94022](https://www.dhrofgo.com/product-page/1995-subaru-impreza-555-ex-colin-mcrae) supplies the main [driver](https://static.wixstatic.com/media/04330f_1cc80ac066f346768e3909b03cd51f2f~mv2.jpg), [co-driver](https://static.wixstatic.com/media/04330f_6ff5632eb2cf45c4a47f117bea28a75e~mv2.jpg), [navigation](https://static.wixstatic.com/media/04330f_6f7f83fbdb84405db6630a4d2acfd5db~mv2.jpg) and [seat](https://static.wixstatic.com/media/04330f_1199e11e00434af28405858eab01da1e~mv2.jpg) views.
- [Motor-Fan · L 555 REP](https://motor-fan.jp/article/190585/) shows the [single large dial, switches, footrests and door bars](https://motor-fan.jp/wp-content/uploads/sites/4/2023/12/DSC_2602.jpg) on the Sainz car.
- [B. J. Mullan · steering wheel and column](https://commons.wikimedia.org/wiki/File:Flickr_-_bjmullan_-_Colin_McRae%27s_1995_World_Championship_winning_Subaru_Impreza_(8).jpg) and [driver’s doorway](https://commons.wikimedia.org/wiki/File:Flickr_-_bjmullan_-_Colin_McRae%27s_1995_World_Championship_winning_Subaru_Impreza_(9).jpg) give a second angle on the driving position.
- [Invelt Collection](https://www.inveltcollection.com/subaru-impreza-555-gr-a/p-82/) provides close-ups of the horn, stalks, transmission tunnel and lower switches. Its extra large dial and centre vents differ from 94022.
- [FIA A-5480, Group A option 03/03 VO, pages 33–35](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=33) documents 38.1 mm tubing, welded feet, pillar attachments and rear tower supports. The door X follows the later car’s photographs.

These cars vary by event and restoration. Placement, obscured switch legends, hidden rear bracing, instrument calibration and night illumination are visual estimates. The comparisons use fixed game cameras. The original photographs have different lenses and viewpoints.

## Checks

- All 362 tests passed with `npm run verify`. New checks cover the instrument stops and pivots, independent telemetry, indicator channels, trim clearance and cage connections.
- The body remained closed with no open edges, non-manifold edges or winding conflicts. Both detail settings retained the 4,340 × 1,690 × 1,405 mm exterior.
- Each of 32 road headings used 5,290 triangles and four draw calls at high and very low detail, in daylight and at night.
- The offline game reached the countdown in cockpit view with Acrobat selected and external requests blocked. The comparison viewer passed checks for 30 pairs, slider position, keyboard controls and mobile width.
