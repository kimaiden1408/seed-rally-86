# Mamba TC · Round 339

[Play Solo 339](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-339/src/round339/Seed-Rally-86-339-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-339/src/round339/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Lancia Delta S4 · Group B competition version

This round continues the [shell](../round235/README.md), [optics](../round236/README.md), [interior](../round237/README.md) and [chassis](../round238/README.md) in Round 338. The number 5 Mamba TC now carries jade and amber stripes, lime accents and its own fang emblem. The reference photographs, maker names and sponsor graphics do not form part of the paintwork.

The [FIA competition extension 02/01 ES](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=38) gives 4,092 mm overall, with 852 mm ahead of the front axle, 2,440 mm between axles and 800 mm behind the rear axle. The widths at the front and rear axles are 1,810 and 1,860 mm respectively. [Pages 43–46](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=43) show the adjustable upper intake, window materials, body and mechanical assemblies. The [base form](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_276_group_b.pdf#page=2) specifies a longitudinal mid-mounted four inclined 20 degrees to the left.

### Nine camera comparisons

I used the same projection for each before and after pair. The 257 hand-selected image points span the axles, rims, arch crests, window corners, endplates, upper intake, lid seams, catches, lamps and grilles. The photographs include a car in flight and different configurations of the rear flaps and rims. The comparison gives the Euclidean distance from the projected mesh feature to the marked pixel at the resolution in [cameras.csv](cameras.csv). Camera placement and some landmark positions are joint estimates.

| Source view | Points | 338 mean (px) | 339 mean (px) | 339 max (px) |
|---|---:|---:|---:|---:|
| [Left side](https://autogen.pl/cars/LancDelS4R/12.jpg) | 33 | 9.58 | 5.71 | 15.03 |
| [Front in flight](https://autogen.pl/cars/LancDelS4R/8.jpg) | 24 | 10.98 | 8.28 | 20.09 |
| [Rear](https://silodrome.com/lancia-delta-s4-group-b/) | 13 | 5.21 | 5.21 | 7.74 |
| [Right side](https://rmsothebys.com/auctions/lf19/lots/r0037-1985-lancia-delta-s4-rally/) | 33 | 13.72 | 5.50 | 15.73 |
| [Plan](https://autogen.pl/cars/LancDelS4R/14.jpg) | 28 | 14.94 | 11.15 | 41.15 |
| [Front left](https://supercarnostalgia.com/blog/lancia-delta-s4-corsa) | 41 | 12.82 | 7.86 | 17.51 |
| [Rear left](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_7.jpg?v=1739228733) | 35 | 12.42 | 7.96 | 22.13 |
| [Rear right](https://www.mad4wheels.com/img/free-car-images/desktop/104/lancia-delta-s4-rally-1985-515362.jpg) | 32 | 13.59 | 12.02 | 31.34 |
| [Front detail](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_11.jpg?v=1739228736) | 18 | 32.22 | 8.03 | 19.41 |
| **All views** | 257 | 13.59 | 8.09 | 41.15 |

The mean distance changed from 13.59 to 8.09 pixels. The largest remaining discrepancy measures 41.15 pixels at the scoop corner in view 5. The overhead photograph gives a particularly uncertain position for the side intake where the stripe turns down over it. The side view retains more clearance above the wheels than the car on smooth tarmac.

### Assemblies

- **Body and windows** follow the [profile](https://autogen.pl/cars/LancDelS4R/12.jpg), [plan view](https://autogen.pl/cars/LancDelS4R/14.jpg), [front lamps](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_11.jpg?v=1739228736) and [rear quarter](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_7.jpg?v=1739228733). The rounded screen leads into a longer A-pillar and a sliding door window. Each intake turns out of the upper rear shoulder. A pair of lamp bowls on each front corner sits above the wraparound apron. The backlight carries four banks of three louvres. Two silver tank faces appear behind the rear mesh. The guards curl up on two straps each.
- **Moving parts** include both covers and two doors. The front carries all four main lamps and the front bumper. The rear carries the upper intake, three panes, wing, lamps and bumper. Door graphics, window inserts, mirrors, trim and latch pulls follow their respective doors. The main screen and sill remain fixed. The rear guards can detach independently. The separate wheel and engine openings have two continuous [boundary loops](boundaries.csv) of 106 and 100 edges.
- **Cockpit** uses the [wheel and dash](https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1985-Lancia-Delta-S4-Rally-_9.jpg?v=1739228767), [pedal box](https://www.mad4wheels.com/img/free-car-images/desktop/104/lancia-delta-s4-rally-1985-701407.jpg), [selector](https://www.mad4wheels.com/img/free-car-images/desktop/104/lancia-delta-s4-rally-1985-701415.jpg), [controls](https://www.mad4wheels.com/img/free-car-images/desktop/104/lancia-delta-s4-rally-1985-701410.jpg) and [footwell](https://www.flickr.com/photos/93207294@N04/39561044275). The high-detail pedals each have fifteen through holes. The aluminium heat jacket changes shape with the lever. The cockpit includes raised switch housings, a projecting navigator display, door pull eyes, seat mounts and a strapped fire bottle.
- **Powertrain** follows the [open rear frame](https://breitt-gallery.com/racing/lancia-delta-s4-1985/), [engine installation](https://www.ultimatecarpage.com/img/Lancia-Delta-S4-Group-B-50549.html), [hoses](https://petrolicious.com/blogs/articles/meet-armin-schwarz-and-the-most-original-lancia-s4-in-the-world) and [coolers](https://www.ultimatecarpage.com/img/Lancia-Delta-S4-Group-B-155231.html). A tapered five-speed transmission drives separate front and rear shafts. The high-detail bay has revised charge-cooler straps, clamps, hose unions, wastegate fasteners and suspension pickups. The offset silencer connects to one tailpipe and the lower branch bypasses the can. The two routes share an inlet in the exhaust and sound calculations. The pipe split, heights and hidden joints are inferred.
- **Wheels** have a shallow front casting and a deeper rear dish. Twenty actual openings, five stud centres and forty bead stations survive at both detail settings. The rim face, lips, hub and fasteners total 338 triangles at low detail and 900 at high detail. The tyre and moving brake hardware are separate. The five fastener positions are visible in the [side photographs](https://rmsothebys.com/auctions/lf19/lots/r0037-1985-lancia-delta-s4-rally/). The 98 mm pitch circle is an estimate.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 7,574 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 474 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 9 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Wheel housing envelope](wells.csv) | 240 samples on gravel and tarmac. Minimum estimated gap -70.2 → 24.2 mm |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 4,594 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 569 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.

The four closed poses share seam edges. The 612 individually moving poses and 104 small-angle samples cleared the geometry tested. These checks cover the intact vehicle. Damage on irregular terrain and combinations of moving parts can produce other contacts.
