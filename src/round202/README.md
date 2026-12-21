# Galliot V8 · Build 202

[Download the comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/galliot-202/src/round202/Seed-Rally-86-202-Galliot-Views.html) · [Download Solo 202](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/galliot-202/src/round202/Seed-Rally-86-202-Galliot-Solo.html) · [Previous build](../round201/README.md)

Open either HTML file in a browser. In the 28-view comparison, **B** switches builds without moving the camera. Use the arrow keys to step through the views, drag to orbit, scroll to zoom and press **0** to reset the angle. **Open reference** links each camera to a drawing or photograph.

[![Revised Galliot V8 at the front three-quarter camera](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/galliot-202/src/round202/Seed-Rally-86-202-Galliot-Views.html)

## Choosing the reference car

The visual target is the **1980 Mercedes-Benz 500 SLC Rallye**. The FIA lists the [500 SLC under Group 2](https://historicdb.fia.com/car/daimler-benz-500-slc-c-107-0) and the earlier [450 SLC 5.0 under Group 4](https://historicdb.fia.com/car/daimler-benz-450-slc-50-c-107). Both use the long-wheelbase C107 coupé. Galliot stays in the game's Group 4 class with number 48, its original handling and the existing cockpit and powertrain.

The primary source is the [500 SLC homologation form, page 7](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7). Its plan and side elevation show the curved rear window, the front corners of the boot, the raked pillars and the narrow trim behind the quarter glass. Page 1 gives production widths of 1,760 mm over the front axle and 1,782 mm over the rear. The rally flares extend beyond those sections to the [1,860 mm catalogue width](https://auta5p.eu/lang/en/katalog/auto.php?idf=Mercedes-Benz-500-SLC-Rallye-23878). The 875 mm front overhang, 2,815 mm wheelbase and 1,060 mm rear overhang total 4,750 mm between the bumper ends.

## Body and equipment

- **Silhouette.** The bonnet slopes into a lower shoulder crease. The [profile](https://carakoom.com/data/wall/787/6bd252f2.jpg) and [museum side photograph](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) guide the wheel openings, door edge and sill fluting. The front and rear arch extensions follow different body widths. Dark inner panels close the view past the tyres.
- **Pillars and glass.** The rain gutters follow the roof corners. The thin door closing strip meets the sliding quarter glass. Seven louvres sit in a narrower chrome surround. The rear window and boot edge sweep forward at both sides, following the plan.
- **Front.** The [C107 front drawing](https://i.pinimg.com/originals/e1/70/aa/e170aa95c505059dedb06622474a8fce.jpg) and [studio photograph](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) place the wider bowed grille between two paired reflectors. Each pair has a fluted amber return, chrome rims and a wire screen. The guard rail turns down around the wings. All four spotlights are fitted in daylight as on the [museum car](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg).
- **Rear.** The [500 SLC rear view](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) and [earlier rally car](https://carakoom.com/data/wall/787/68dd9881.jpg) show the bumper returns, boot straps, spoiler and wraparound lenses. Raised ribs run across the reversing, red and amber sections. The spoiler follows the revised boot height and curves down at each end.
- **Wheels and trim.** The deep rims have twenty crossed spoke pairs, a bolt ring and recessed hubs. The front and rear bumpers have separate chrome, painted and rubber sections.

The FIA drawings show the production shell. The flare cross-sections, guard bends, spoiler thickness and small hardware are estimates from photos of several cars. The [source list](references202.json) identifies the secondary examples and [camera notes](calibration202.json) describe the four photo angles. The viewer uses local geometry and opens the reference images or documents separately.

## Drawing comparison

[25 measured points](profile202.csv) use the same projected model vertices and the same traced targets in both builds. The table shows root-mean-square distance in pixels on the page 7 scan, rendered with a 2,550 px long edge. The drawing crop is 1,250 × 920 px. The side view uses the wheelbase and roof height for scale. The plan uses the overall length and production width. See [the projection code](check.cjs) for the crop and coordinates.

| Projection | Points | Build 201 | Build 202 |
|---|---:|---:|---:|
| Side | 15 | 9.27 px | 2.68 px |
| Plan | 10 | 20.32 px | 6.21 px |
| Combined | 25 | 14.72 px | 4.44 px |

The largest remaining difference is at the lower front corner of the side window in plan. The measurement reflects the selected points on this scan. It cannot establish millimetre accuracy for the rally additions.

## Before and after

| View | Build 201 | Build 202 | Reference |
|---|---|---|---|
| 1. Front three-quarter | [![Front three-quarter, Build 201](front-quarter201.jpg)](front-quarter201.jpg) | [![Front three-quarter, Build 202](front-quarter.jpg)](front-quarter.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 2. Driver side | [![Driver side, Build 201](driver201.jpg)](driver201.jpg) | [![Driver side, Build 202](driver.jpg)](driver.jpg) | [Source](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7) |
| 3. Front elevation | [![Front elevation, Build 201](front201.jpg)](front201.jpg) | [![Front elevation, Build 202](front.jpg)](front.jpg) | [Source](https://i.pinimg.com/originals/e1/70/aa/e170aa95c505059dedb06622474a8fce.jpg) |
| 4. Rear elevation | [![Rear elevation, Build 201](rear201.jpg)](rear201.jpg) | [![Rear elevation, Build 202](rear.jpg)](rear.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 5. Rear three-quarter | [![Rear three-quarter, Build 201](rear-quarter201.jpg)](rear-quarter201.jpg) | [![Rear three-quarter, Build 202](rear-quarter.jpg)](rear-quarter.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 6. Overhead | [![Overhead, Build 201](plan201.jpg)](plan201.jpg) | [![Overhead, Build 202](plan.jpg)](plan.jpg) | [Source](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7) |
| 7. Passenger side | [![Passenger side, Build 201](passenger201.jpg)](passenger201.jpg) | [![Passenger side, Build 202](passenger.jpg)](passenger.jpg) | [Source](https://carakoom.com/data/wall/787/6bd252f2.jpg) |
| 8. Raised front | [![Raised front, Build 201](high-front201.jpg)](high-front201.jpg) | [![Raised front, Build 202](high-front.jpg)](high-front.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 9. Low rear | [![Low rear, Build 201](low-rear201.jpg)](low-rear201.jpg) | [![Low rear, Build 202](low-rear.jpg)](low-rear.jpg) | [Source](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/d3209089-822a-4086-a15d-ee30b9924bde/1979-Mercedes-Benz-450-SLC-5-0--Rallyewagen-1320616_.jpg) |
| 10. Lamp surrounds | [![Lamp surrounds, Build 201](headlamp201.jpg)](headlamp201.jpg) | [![Lamp surrounds, Build 202](headlamp.jpg)](headlamp.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 11. Driving lamps | [![Driving lamps, Build 201](driving-lamps201.jpg)](driving-lamps201.jpg) | [![Driving lamps, Build 202](driving-lamps.jpg)](driving-lamps.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 12. Lower nose | [![Lower nose, Build 201](apron201.jpg)](apron201.jpg) | [![Lower nose, Build 202](apron.jpg)](apron.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092d.jpg) |
| 13. Bonnet and scuttle | [![Bonnet and scuttle, Build 201](bonnet201.jpg)](bonnet201.jpg) | [![Bonnet and scuttle, Build 202](bonnet.jpg)](bonnet.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 14. Windscreen pillar | [![Windscreen pillar, Build 201](pillar201.jpg)](pillar201.jpg) | [![Windscreen pillar, Build 202](pillar.jpg)](pillar.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 15. Door and quarter | [![Door and quarter, Build 201](door201.jpg)](door201.jpg) | [![Door and quarter, Build 202](door.jpg)](door.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 16. Quarter louvres | [![Quarter louvres, Build 201](louvres201.jpg)](louvres201.jpg) | [![Quarter louvres, Build 202](louvres.jpg)](louvres.jpg) | [Source](https://carakoom.com/data/wall/787/68dd9881.jpg) |
| 17. Arch and wheel | [![Arch and wheel, Build 201](wheel201.jpg)](wheel201.jpg) | [![Arch and wheel, Build 202](wheel.jpg)](wheel.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 18. Tail lens | [![Tail lens, Build 201](tail-lamp201.jpg)](tail-lamp201.jpg) | [![Tail lens, Build 202](tail-lamp.jpg)](tail-lamp.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 19. Spoiler and catches | [![Spoiler and catches, Build 201](spoiler201.jpg)](spoiler201.jpg) | [![Spoiler and catches, Build 202](spoiler.jpg)](spoiler.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 20. Brakes applied | [![Brakes applied, Build 201](brakes201.jpg)](brakes201.jpg) | [![Brakes applied, Build 202](brakes.jpg)](brakes.jpg) | [Source](https://carakoom.com/data/wall/787/68dd9881.jpg) |
| 21. Lights on | [![Lights on, Build 201](night201.jpg)](night201.jpg) | [![Lights on, Build 202](night.jpg)](night.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 22. Bonnet raised | [![Bonnet raised, Build 201](bonnet-open201.jpg)](bonnet-open201.jpg) | [![Bonnet raised, Build 202](bonnet-open.jpg)](bonnet-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 23. Driver door open | [![Driver door open, Build 201](door-open201.jpg)](door-open201.jpg) | [![Driver door open, Build 202](door-open.jpg)](door-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 24. Boot raised | [![Boot raised, Build 201](boot-open201.jpg)](boot-open201.jpg) | [![Boot raised, Build 202](boot-open.jpg)](boot-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 25. Studio view | [![Studio view, Build 201](studio201.jpg)](studio201.jpg) | [![Studio view, Build 202](studio.jpg)](studio.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 26. Rally profile | [![Rally profile, Build 201](profile201.jpg)](profile201.jpg) | [![Rally profile, Build 202](profile.jpg)](profile.jpg) | [Source](https://carakoom.com/data/wall/787/6bd252f2.jpg) |
| 27. Rally rear | [![Rally rear, Build 201](rally-rear201.jpg)](rally-rear201.jpg) | [![Rally rear, Build 202](rally-rear.jpg)](rally-rear.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 28. Museum view | [![Museum view, Build 201](museum201.jpg)](museum201.jpg) | [![Museum view, Build 202](museum.jpg)](museum.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |

## Verification

With Playwright and Chromium installed, run these commands at the repository root. Set `CHROMIUM_PATH` when using a system installation of Chromium.

```sh
npm run build
node src/round202/check.cjs
```

- [Road audit](audit202.csv) covers 40 lighting, tyre and graphics configurations at 32 headings each. The road renderer uses 4,828–5,100 triangles in four draw calls. The 5,896-triangle shell and glazing are closed and outward-facing.
- [Browser checks](check.cjs) cover 30 landmarks, 25 drawing points, both axle widths, lamp pairings and panel hardware. [20 damage cases](impact202.csv) test both day and night configurations.
- The wider repository suite passes 170 of 185 tests. Build 201 has the same 15 failures in `tests/models.test.cjs` and `tests/specs128.test.cjs`.
- [Chase camera](stage.jpg) · [Phone layout](mobile.png) · [Exterior code](galliot202.js) · [Cameras](cameras202.json) · [Road checks](audit202.js) · [Visibility counts](bake202.txt) · [Damage checks](impact202.js)
