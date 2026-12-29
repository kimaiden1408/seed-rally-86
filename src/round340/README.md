# Tasman 6R · Round 340

[Play Solo 340](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-340/src/round340/Seed-Rally-86-340-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-340/src/round340/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Porsche 911 SC/RS · Type 954

This update builds on the [body](../round239/README.md), [lighting](../round240/README.md), [cockpit](../round241/README.md) and [mechanical assemblies](../round242/README.md) in Round 339. The number 6 Tasman carries a two-sail emblem, teal and copper stripes and its own lettering. Reference names and photographs stay outside the playable assets.

[FIA B-207, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=2) gives a 932 mm nose, 2,272 mm wheelbase and 1,087 mm tail for a total of 4,291 mm. [Extension 06/02 ET](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=32) sets the body widths at the front and rear axles to 1,706 and 1,750 mm. The game uses these five dimensions. The [profile drawing](https://getoutlines.com/blueprints/28368/1981-porsche-911-sc-tag-blueprints) and [four elevations](https://www.vector-templates.com/templates/show/porsche_911_sc_rs_rally_car_930/22255/) show related body versions. I used the competition photographs for the flares, spoiler and glass. The 1,309 mm roof crown is 11 mm lower than the nominal height estimate. Tracks, shut lines, bumper depths and tyre clearances depend on setup.

### Photo checks

Each row uses one camera matrix and the same manually identified features on both meshes. The figures are distances in pixels from the projected points to the marked locations in 900-pixel-wide reference frames. [Camera matrices](cameras.csv) and [305 measurements](alignment.csv) include the axle centres, opening edges, roof, panes, lamps, intakes, wing, sill, handle and outlets. A rear corner lamp uses the same station rule for both versions. The cameras and some partly hidden landmarks are estimates.

| Source view | Points | 339 mean (px) | 340 mean (px) | 340 max (px) |
|---|---:|---:|---:|---:|
| [Right profile](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-10.jpg) | 34 | 6.25 | 4.75 | 25.99 |
| [Front](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-10.jpg) | 18 | 8.46 | 4.23 | 15.34 |
| [Rear](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-8.jpg) | 20 | 16.92 | 12.61 | 32.50 |
| [Right with pod](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-11.jpg) | 33 | 7.49 | 5.68 | 29.09 |
| [Left with pod](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-6.jpg) | 32 | 6.38 | 4.91 | 23.71 |
| [Low front right](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-7.jpg) | 35 | 8.78 | 5.96 | 17.07 |
| [High front right](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-9.jpg) | 32 | 9.01 | 6.58 | 20.74 |
| [Rear left](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-1.jpg) | 33 | 8.84 | 6.63 | 15.57 |
| [Rear right](https://www.stuttcars.com/wp-content/uploads/2024/09/Porsche-Broad-Arrow-954-01.jpg) | 35 | 7.45 | 5.14 | 13.97 |
| [Low front left](https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/dd36d839-d8fa-4607-8455-36cb327884cd/art-mg-porsche911scrs02.jpg) | 33 | 11.10 | 7.49 | 18.71 |
| **All views** | 305 | 8.75 | 6.23 | 32.50 |

The largest remaining error is 32.50 pixels at the wing front landmark in view 3. Looking straight at the rear, the kicked lip hides the leading shoulder of the wing. The photographed cars also differ in lighting pods and ride height. The day body omits the auxiliary pod. The night assembly carries four live lamps.

### What changed

- **Body and glazing.** The screen wraps into the cowl. The rear side window narrows towards the C-pillar. The swept rear door cut, mirror, inner pull and window crank share the door hinge. The rear spoiler rides on the lid. The narrow rubber blade closes against the painted apron. The two main lamps and amber indicators each have separate reveals.
- **Cockpit.** The [driver’s view](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-12.jpg), [door and footwell](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-5.jpg), [radio](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-7.jpg), [lap belts](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-8.jpg) and [side view](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-9.jpg) show the dark three-spoke wheel, circular gauges, heater controls, hanging radio lead, bolted cage sleeve and red harnesses. The microphone uses a continuous coil with shared rings. The shoulder labels and lap pads follow the crew. A silver latch and two-colour centre move with the buckle.
- **Luggage and engine compartments.** The [front bay](https://www.stuttcars.com/wp-content/uploads/2024/09/Porsche-Broad-Arrow-954-07.jpg) has a curved cover with 17 through holes in staggered rows. Fuse and relay banks, fluid bottles, tank dish and battery sit between the towers. Two [rear views](https://www.stuttcars.com/wp-content/uploads/2024/05/1984-Porsche-911-SC-RS-4.jpg) show the [fan strap and air cleaner](https://www.stuttcars.com/wp-content/uploads/2024/09/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie-13.jpg). The six plug boots, throttle links, filter clips, coil bands, oil cap and silencer retain separate geometry. External oil lines turn around the steering envelope. The five-speed transaxle drives the rear wheels only.
- **Running gear.** Each wheel has five open windows and a five-stud pattern on a 130 mm circle. The front and rear wheel dishes differ. Each rim uses 408 triangles at low detail and 914 at high detail, including fasteners. At high detail, the back web joins the inner bead of the tyre. The separate suspension and brake parts move with the hubs. A regression test projects each wheel along its axle to check the holes remain clear.
- **Damage.** The rear glass remains fixed while the lid opens. The rear lip and mirror can leave their moving panels. The light pod is a separate night fitting. Either of the two former antenna damage keys restores a single broken roof aerial.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 4,560 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 180 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 6 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Wheel housing envelope](wells.csv) | 240 samples on gravel and tarmac. Minimum estimated gap -98 → 9.5 mm |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 20 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 5,009–5,094 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 573 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.

The 4,560 shell and glazing triangles form a closed surface. All 6,840 edges have two incident faces. Closed panels meet at their seams. The 612 individually opened positions and 104 small-angle positions cleared the tested parts. These samples cover intact geometry on the tested paths. Combined deformations, extreme suspension travel and browser performance on other devices require separate checks.
