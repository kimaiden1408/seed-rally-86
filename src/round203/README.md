# Galliot V8 · Build 203

[Download the comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/galliot-203/src/round203/Seed-Rally-86-203-Galliot-Views.html) · [Download Solo 203](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/galliot-203/src/round203/Seed-Rally-86-203-Galliot-Solo.html) · [Previous build](../round202/README.md)

Open either HTML file in a browser. In the 32-view comparison, **B** switches builds without moving the camera. Use the arrow keys to step through the views, drag to orbit, scroll to zoom and press **0** to reset the angle. **Open reference** links each camera to a drawing or photograph.

[![Pillars before and after, with the FIA side-view targets on the revised profile](pillars.jpg)](pillars.jpg)

Use **14 and 16** for the driver-side pillars and **29–32** for the passenger side and upper corners. Views **2 and 6** show the side and plan projections. [Open the desktop layout](viewer.png).

## Choosing the reference car

The visual target is the **1980 Mercedes-Benz 500 SLC Rallye**. The FIA lists the [500 SLC under Group 2](https://historicdb.fia.com/car/daimler-benz-500-slc-c-107-0) and the earlier [450 SLC 5.0 under Group 4](https://historicdb.fia.com/car/daimler-benz-450-slc-50-c-107). Both use the long-wheelbase C107 coupé. Galliot stays in the game's Group 4 class with number 48, its original handling and the existing powertrain.

The primary source is the [500 SLC homologation form, page 7](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7). Its plan and side elevation show the curved rear window, the front corners of the boot, the raked pillars and the narrow trim behind the quarter glass. Page 1 gives production widths of 1,760 mm over the front axle and 1,782 mm over the rear. The rally flares extend beyond those sections to the [1,860 mm catalogue width](https://auta5p.eu/lang/en/katalog/auto.php?idf=Mercedes-Benz-500-SLC-Rallye-23878). The 875 mm front overhang, 2,815 mm wheelbase and 1,060 mm rear overhang total 4,750 mm between the bumper ends.

## What changed

- **A-pillars.** The front post now joins the scuttle, screen opening and side window at shared vertices. Short rows across the post replace the long, twisted faces that produced the spikes beside the [windscreen](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg). The front roll-cage tubes now follow the inside of each post.
- **C-pillars.** The panel between the [louvres and rear glass](https://carakoom.com/data/wall/787/68dd9881.jpg) rolls into the roof and turns forward at the deck. Both ends of each of the seven ribs follow the window opening. The drip rail curves back to the sill. Compare the [500 SLC rear view](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg).
- **Silhouette.** The [side view](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) and [profile of the earlier car](https://carakoom.com/data/wall/787/6bd252f2.jpg) guide the glass taper, the roof above the frameless windows and the shoulder at each end of the cabin. The bonnet rises more gradually into the scuttle. The rear screen meets a lower boot lid. The wheelbase is still 2,815 mm.

The FIA drawings show the production shell. The flare cross-sections, guard bends, spoiler thickness and small hardware are estimates from photos of several cars. The [source list](references203.json) identifies the secondary examples and [camera notes](calibration203.json) describe the four photo angles. The viewer uses local geometry and opens the reference images or documents separately.

## Drawing comparison

[25 measured points](profile203.csv) use the same projected model vertices and the same traced targets in both builds. The table shows root-mean-square distance in pixels on the page 7 scan, rendered with a 2,550 px long edge. The drawing crop is 1,250 × 920 px. The side view uses the wheelbase and roof height for scale. The plan uses the overall length and production width. See [the projection code](check.cjs) for the crop and coordinates.

| Projection | Points | Build 202 | Build 203 |
|---|---:|---:|---:|
| Side | 15 | 2.68 px | 1.48 px |
| Plan | 10 | 6.21 px | 4.38 px |
| Combined | 25 | 4.44 px | 3.00 px |

The largest remaining difference is at the lower front corner of the side window in plan. The measurement reflects the selected points on this scan. It cannot establish millimetre accuracy for the rally additions.

## Before and after

| View | Build 202 | Build 203 | Reference |
|---|---|---|---|
| 1. Front three-quarter | [![Front three-quarter, Build 202](front-quarter202.jpg)](front-quarter202.jpg) | [![Front three-quarter, Build 203](front-quarter.jpg)](front-quarter.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 2. Driver side | [![Driver side, Build 202](driver202.jpg)](driver202.jpg) | [![Driver side, Build 203](driver.jpg)](driver.jpg) | [Source](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7) |
| 3. Front elevation | [![Front elevation, Build 202](front202.jpg)](front202.jpg) | [![Front elevation, Build 203](front.jpg)](front.jpg) | [Source](https://i.pinimg.com/originals/e1/70/aa/e170aa95c505059dedb06622474a8fce.jpg) |
| 4. Rear elevation | [![Rear elevation, Build 202](rear202.jpg)](rear202.jpg) | [![Rear elevation, Build 203](rear.jpg)](rear.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 5. Rear three-quarter | [![Rear three-quarter, Build 202](rear-quarter202.jpg)](rear-quarter202.jpg) | [![Rear three-quarter, Build 203](rear-quarter.jpg)](rear-quarter.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 6. Overhead | [![Overhead, Build 202](plan202.jpg)](plan202.jpg) | [![Overhead, Build 203](plan.jpg)](plan.jpg) | [Source](https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf#page=7) |
| 7. Passenger side | [![Passenger side, Build 202](passenger202.jpg)](passenger202.jpg) | [![Passenger side, Build 203](passenger.jpg)](passenger.jpg) | [Source](https://carakoom.com/data/wall/787/6bd252f2.jpg) |
| 8. Raised front | [![Raised front, Build 202](high-front202.jpg)](high-front202.jpg) | [![Raised front, Build 203](high-front.jpg)](high-front.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 9. Low rear | [![Low rear, Build 202](low-rear202.jpg)](low-rear202.jpg) | [![Low rear, Build 203](low-rear.jpg)](low-rear.jpg) | [Source](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/d3209089-822a-4086-a15d-ee30b9924bde/1979-Mercedes-Benz-450-SLC-5-0--Rallyewagen-1320616_.jpg) |
| 10. Lamp surrounds | [![Lamp surrounds, Build 202](headlamp202.jpg)](headlamp202.jpg) | [![Lamp surrounds, Build 203](headlamp.jpg)](headlamp.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 11. Driving lamps | [![Driving lamps, Build 202](driving-lamps202.jpg)](driving-lamps202.jpg) | [![Driving lamps, Build 203](driving-lamps.jpg)](driving-lamps.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 12. Lower nose | [![Lower nose, Build 202](apron202.jpg)](apron202.jpg) | [![Lower nose, Build 203](apron.jpg)](apron.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092d.jpg) |
| 13. Bonnet and scuttle | [![Bonnet and scuttle, Build 202](bonnet202.jpg)](bonnet202.jpg) | [![Bonnet and scuttle, Build 203](bonnet.jpg)](bonnet.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 14. Windscreen pillar | [![Windscreen pillar, Build 202](pillar202.jpg)](pillar202.jpg) | [![Windscreen pillar, Build 203](pillar.jpg)](pillar.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 15. Door and quarter | [![Door and quarter, Build 202](door202.jpg)](door202.jpg) | [![Door and quarter, Build 203](door.jpg)](door.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 16. Quarter louvres | [![Quarter louvres, Build 202](louvres202.jpg)](louvres202.jpg) | [![Quarter louvres, Build 203](louvres.jpg)](louvres.jpg) | [Source](https://carakoom.com/data/wall/787/68dd9881.jpg) |
| 17. Arch and wheel | [![Arch and wheel, Build 202](wheel202.jpg)](wheel202.jpg) | [![Arch and wheel, Build 203](wheel.jpg)](wheel.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 18. Tail lens | [![Tail lens, Build 202](tail-lamp202.jpg)](tail-lamp202.jpg) | [![Tail lens, Build 203](tail-lamp.jpg)](tail-lamp.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 19. Spoiler and catches | [![Spoiler and catches, Build 202](spoiler202.jpg)](spoiler202.jpg) | [![Spoiler and catches, Build 203](spoiler.jpg)](spoiler.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 20. Brakes applied | [![Brakes applied, Build 202](brakes202.jpg)](brakes202.jpg) | [![Brakes applied, Build 203](brakes.jpg)](brakes.jpg) | [Source](https://carakoom.com/data/wall/787/68dd9881.jpg) |
| 21. Lights on | [![Lights on, Build 202](night202.jpg)](night202.jpg) | [![Lights on, Build 203](night.jpg)](night.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 22. Bonnet raised | [![Bonnet raised, Build 202](bonnet-open202.jpg)](bonnet-open202.jpg) | [![Bonnet raised, Build 203](bonnet-open.jpg)](bonnet-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 23. Driver door open | [![Driver door open, Build 202](door-open202.jpg)](door-open202.jpg) | [![Driver door open, Build 203](door-open.jpg)](door-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092a.jpg) |
| 24. Boot raised | [![Boot raised, Build 202](boot-open202.jpg)](boot-open202.jpg) | [![Boot raised, Build 203](boot-open.jpg)](boot-open.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 25. Studio view | [![Studio view, Build 202](studio202.jpg)](studio202.jpg) | [![Studio view, Build 203](studio.jpg)](studio.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 26. Rally profile | [![Rally profile, Build 202](profile202.jpg)](profile202.jpg) | [![Rally profile, Build 203](profile.jpg)](profile.jpg) | [Source](https://carakoom.com/data/wall/787/6bd252f2.jpg) |
| 27. Rally rear | [![Rally rear, Build 202](rally-rear202.jpg)](rally-rear202.jpg) | [![Rally rear, Build 203](rally-rear.jpg)](rally-rear.jpg) | [Source](https://carakoom.com/data/wall/787/6a515d55.jpg) |
| 28. Museum view | [![Museum view, Build 202](museum202.jpg)](museum202.jpg) | [![Museum view, Build 203](museum.jpg)](museum.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 29. Right A-pillar | [![Right A-pillar, Build 202](right-a-pillar202.jpg)](right-a-pillar202.jpg) | [![Right A-pillar, Build 203](right-a-pillar.jpg)](right-a-pillar.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg) |
| 30. Right C-pillar | [![Right C-pillar, Build 202](right-c-pillar202.jpg)](right-c-pillar202.jpg) | [![Right C-pillar, Build 203](right-c-pillar.jpg)](right-c-pillar.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092b.jpg) |
| 31. Roof at windscreen | [![Roof at windscreen, Build 202](front-roof-corner202.jpg)](front-roof-corner202.jpg) | [![Roof at windscreen, Build 203](front-roof-corner.jpg)](front-roof-corner.jpg) | [Source](https://auta5p.eu/muzea/mercedes_2016/mercedes_092.jpg) |
| 32. Roof at backlight | [![Roof at backlight, Build 202](rear-roof-corner202.jpg)](rear-roof-corner202.jpg) | [![Roof at backlight, Build 203](rear-roof-corner.jpg)](rear-roof-corner.jpg) | [Source](https://carakoom.com/data/wall/787/68dd9881.jpg) |

## Verification

With Playwright and Chromium installed, run these commands at the repository root. Set `CHROMIUM_PATH` when using a system installation of Chromium.

```sh
npm run build
node src/round203/check.cjs
```

- [Road audit](audit203.csv) covers 40 lighting, tyre and graphics configurations at 32 headings each. The road renderer uses 5,100 triangles in four draw calls. The 6,884-triangle shell and glazing are closed and outward-facing.
- The fold check projects 1,060 triangles on one half of the symmetric upper body and checks both diagonals of each quad. The intersection test checks all 112 selected front cage triangles against the shell and glass on both sides. The closest sampled cage vertex was 23.0 mm from the surface. The closest point along a tube can lie between sampled vertices.
- [Browser checks](check.cjs) cover 30 landmarks, 25 drawing points, both axle widths, lamp pairings and panel hardware. [20 damage cases](impact203.csv) test both day and night configurations.
- The wider repository suite passes 170 of 185 tests. Build 202 has the same 15 failures in `tests/models.test.cjs` and `tests/specs128.test.cjs`.
- [Chase camera](stage.jpg) · [Phone layout](mobile.png) · [Exterior code](galliot203.js) · [Cameras](cameras203.json) · [Road checks](audit203.js) · [Visibility counts](bake203.txt) · [Damage checks](impact203.js)
