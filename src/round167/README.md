# Build 167 · Xebec 24V

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-167/src/round167/Seed-Rally-86-167-Xebec-Solo.html) · [Compare 23 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-167/src/round167/Seed-Rally-86-167-Xebec-Views.html) · [Build 166](../round166/README.md)

Download an HTML file and open it in a browser. A fresh Solo profile selects the Xebec. In the gallery press **B** to switch builds, use the arrow keys to change angles and click a picture to enlarge it.

![Xebec 24V rally cockpit from the navigator’s side](hero.jpg)

## Lancia Stratos HF Group 4

The photos show differences between teams and years. Cristopher Ghioldi’s photographs of the ex-Jolly Club Stratos guided the dashboard, switch layout and wheel. The San Remo car in its 1981 configuration guided the seating, harnesses and door trim. The period instruments, reading lamp and twin counter were fitted to the available space in the game. Their local dimensions are estimates from photographs.

The rolled fascia spans both footwells. Two slotted alloy spokes join a six-bolt boss to the steering rim. The original Xebec colours, tricolour centre and flush yellow rim mark remain. The new gear knob, handbrake and drilled pedals move on the crew’s control joints. The recessed door trim, pocket, angled pull and release move with each door.

The low sill bars meet the hoop behind the seats. A crossbar carries the rear harness straps. The bucket bolsters share their contour with the crew animation’s arm clearance calculation. The footwell extends forward between the wheelhouses, with room for the pedals and both footrests. A spare sits ahead of the toe board and two tank models flank the engine bay. The mechanical setup and driving physics are unchanged.

## Instruments and controls

| Instrument | Scale or display | Input |
|---|---|---|
| Rev counter | 0–100 × 100 rpm | Engine speed, with the red sector starting at the car’s limiter |
| Speedometer | 0–250 km/h | Planar road speed |
| Oil pressure | 0–8 | Engine speed and the simulation’s oil damage estimate |
| Oil temperature | 50–150 °C | Smoothed engine temperature, load and speed estimate |
| Coolant | 40–130 °C | Engine coolant or damage temperature |
| Ammeter | −40 to +40 A | Fixed at centre |
| Fuel | Empty to full | Fixed just above half |
| Navigator’s counter | Kilometres and km/h | Stage odometer and road speed |

The game supplies no fuel quantity or charging current. The fuel gauge and ammeter are visual references. The Italian switch labels and hardware are modelled. The light telltales respond to the existing light controls. Individual pull switches and the heater slider have no separate input bindings.

## Comparison

| Camera | Build 166 | Build 167 |
|---|---|---|
| Dashboard | ![Earlier fascia](before-bench.jpg) | ![Full panel](bench.jpg) |
| Driver | ![Earlier steering wheel](before-wheel.jpg) | ![Two-spoke steering wheel](wheel.jpg) |
| Instruments | ![Earlier scales](before-gauges.jpg) | ![Revised scales](gauges.jpg) |
| Switch panel | ![Earlier controls](before-controls.jpg) | ![Revised controls](controls.jpg) |
| Seat | ![Earlier seat](before-seat.jpg) | ![Revised bolsters and piping](seat.jpg) |
| Roof | ![Earlier cage](before-cage.jpg) | ![Main hoop and roof trim](cage.jpg) |

Most studio views hide the crew to show the fittings. The harness and occupied exterior views retain the crew. The gallery uses the same camera coordinates for both builds.

## Verification

- [Cockpit checks](cockpit167.csv) passed all 200 assertions across four graphics presets in daylight and darkness. The [test script](cockpit167.js) checks gauge motion, speed scale, oil loss, distance, control joints, pedal positions and door ownership.
- At the unchanged driver eye, the first overhead cage or padding intersection on a straight-ahead ray rose from 20.5° to 24° above horizontal, sampled at 0.5° intervals. Minimum distances from the 361 sampled vertices of each helmet to the cage and padding were 26.5 mm for the driver and 26.9 mm for the navigator in the rest pose. The [clearance script](space167.js) measures the static geometry. Head motion and impact deformation can change the gaps.
- The [mesh audit](audit167.csv) passed all 40 Xebec configurations. There were no open boundaries, non-manifold edges or winding conflicts in the 4,284-triangle body and glass shell. Across 32 headings, road rendering used 4,284–5,057 triangles against a 2,400–5,100 budget and four draw calls. The close model retains up to 34,244 triangles with crew.
- [Wheelhouse checks](clearance167.csv) covered four tyre types, both axles and two quality levels. Minimum straight-ahead gaps were 43.75 mm at rest, 35.65 mm at 50 mm compression and 14.80 mm at 100 mm compression.
- The [22 panel and impact cases](impact167.csv) and [156 fleet regression cases](regression167.csv) passed. The [impact script](impact167.js) exercises hinge return, lamp movement, isolated impacts and detachment.
- Both Solo and the packaged web version ran a stage in cockpit view. All 67 repository tests passed. The gzip and Brotli copies reproduce the packaged HTML byte for byte.

## Reference photographs and records

- [Ex-Jolly Club car · instrument layout and wheel, Cristopher Ghioldi](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/Cristopher-Ghioldi-Marco-Magnani-Jolly-Club-Stratos-12.jpg?v=1739339611)
- [San Remo car · preserved 1981 interior](https://www.ecurie.co.uk/blog/2023/2/12/xs1g7ejkwzqg4fagovfdnjofu8w85g)
- [San Remo car · buckets, cage and controls](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1676567299925-Z0I0D0UJU45G6SDTWPKF/Lancia_Sitze.jpg)
- [San Remo car · driver’s side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1676567293059-NUCKRIA2JRV7Q1W94GMV/Lancia_Dashboard_FS.jpg?format=1000w)
- [1976 Group IV · wheel and fascia](https://www.ecurie.co.uk/blog/2017/12/4/1976-lancia-stratos-hf-group-iv)
- [DK Engineering · harnesses, pedals and sill tubes](https://www.dkeng.co.uk/ferrari-sales/2303/blue_chip_competition_cars/lancia_stratos_gr_iv.html)
- [Veglia Borletti · Group 4 instruments](https://autovivapassion.com/products/lancia-stratos-gruppo-4-fuel-level-gauge-veglia-borletti-refurbished)
- [FIA · homologation form 640](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_640_group_4.pdf)
