# Pinnace 20 · Group 4 · Build 181

[Compare 28 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-181/src/round181/Seed-Rally-86-181-Pinnace-Views.html) · [Download Solo 181](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-181/src/round181/Seed-Rally-86-181-Pinnace-Solo.html) · [Build history](../../README.md)

Open either downloaded HTML file in a WebGL browser. In the comparison viewer, **B** switches between Builds 180 and 181 at the same angle. Use **←** and **→** to change views, drag to look around, scroll to zoom and press **0** to reset. Views 19–26 have steering and suspension travel sliders.

![Pinnace 20 with bonnet and boot raised](service.png)

## Under the bonnet

| Build 180 | Build 181 |
|---|---|
| ![Previous engine bay](engine180.png) | ![Revised BDG engine bay](engine.png) |

The primary reference is FNO 33T, the left-hand-drive 1979 Escort Mk II RS1800 prepared for historic tarmac events in 2022. It is the car used for the previous exterior and cockpit passes.

The longitudinal BDG has a black twin-cam cover, four red plug boots with separate leads, a small raised engine plate, exposed cam pulleys, belt drive and alternator. The filter sits on the induction side, with four intake runners and a throttle linkage beneath the strut brace. The exhaust primaries descend on the opposite side beside the bulkhead heat shield. The upper radiator tank has a pressure cap, overflow pipe and fan behind it.

![Cam pulleys, ignition and top mounts](head.png)

## Inside the boot

| Build 180 | Build 181 |
|---|---|
| ![Previous boot](boot180.png) | ![Fuel cell and service fittings](boot.png) |

Viewed from behind, the filler cup and two pumps are on the left. The separate dry-sump oil tank with its retaining bands, level tube and braided lines is on the right. The tank curves around the spare-wheel recess. FNO 33T is photographed with tools in that space, so the wheel mount, pouch and folded jack are visible.

[Inspect the pump tray](pumps.png). The panels lift on separate hinges with their own bracing. The tanks, engine, lamps and strut brace stay on the body when the lids move. In the workshop, selecting the engine opens both lids.

## Moving suspension

| Front | Rear |
|---|---|
| ![Front strut, steering and tension links](front.png) | ![Rear axle with links and coilovers](rear.png) |

The sale specification identifies Bilstein front and Reiger rear suspension. The model uses front struts, adjustable track control arms, compression links and a rigid rear axle with four longitudinal arms. Each arm has a fixed chassis end and a moving axle end. The [Watts linkage](watts.png) uses a rigid central rocker whose angle follows average rear travel.

Martin Holmes’s period RS1800 photographs guide the rear linkage and leaf-shaped blades. The exact FNO 33T underside layout could not be verified. The rocker motion, mounting dimensions, hidden hoses, service markings and minor fittings are approximations. The car retains the Pinnace identity and the existing cockpit, body shape, handling and damage calibration. The new linkage animates with the simulation. It adds no forces.

## Verification

| Check | Outcome |
|---|---|
| [Lid clearance](lids181.csv) | 168 bonnet and boot poses across day and night configurations. No crossings detected against the tested fittings, mechanical detail or tyres. |
| [Tyre clearance](clearance181.csv) | 864 sampled poses, including front steering up to ±40° and vertical travel from −60 to +100 mm. No crossings detected with the shell or tested trim. |
| [Suspension and service operation](mechanisms181.csv) | 60 combinations of travel, steering and lighting across two quality settings. Both lids reached their stops and closed. The rocker maintained its length and all four radius arms followed the axle. |
| [Road rendering](audit181.csv) | 40 configurations × 32 headings. 3,792–5,099 triangles and four car draw calls per road sample, within the 2,400–5,100 budget. The close inspection mesh is separate. |
| [Shell and landmarks](landmarks181.csv) | Closed outward shell with zero boundary edges, non-manifold edges or winding conflicts. All 30 model landmark checks passed. |
| [Crash scenarios](impact181.csv) | 22 day and night tests including both lids, doors, lamps, bumpers, mirrors and a rear impact. |
| [Instruments](instruments181.csv) and [doors](door181.csv) | 39 instrument checks and eight door trim checks passed. |
| [Viewer](views181.csv) | 56 WebGL captures with zero WebGL errors. Steering and travel changed the rendered axle views and reset to the initial pose in each build. |
| [Solo stage](stage.png) | The Pinnace drove in cockpit view. The local web build opened in the showroom without model warnings. All 67 repository tests passed. The Brotli and gzip versions decompress to the exact game page. |

[Model functions](pinnace181.js) are embedded in the [game page](../../index.html). To reproduce the geometry checks in a disposable copy of Solo, omit the final `init()` call. Run [motion](mechanisms181.js), [instruments](instruments180.js) and [doors](door180.js) in fresh page contexts. The [road](audit181.js) and [impact](impact181.js) functions take a pair of arguments as an array after `CarLights.init()`.

## Photo references

The first eight links cover FNO 33T. The remaining comparisons show other cars and separate suspension components.

- [Iconic Auctioneers · FNO 33T specification and gallery](<https://www.iconicauctioneers.com/1979-ford-escort-1st-gen-rec16519-2-stoneleigh-0226>)
- [FNO 33T · full engine bay](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_16.jpg.webp>)
- [FNO 33T · cam belt and injection](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_11.jpg.webp>)
- [FNO 33T · rear compartment](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_21.jpg.webp>)
- [FNO 33T · boot oblique](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_19.jpg.webp>)
- [FNO 33T · dry sump oil tank](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_18.jpg.webp>)
- [FNO 33T · pump fittings](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_20.jpg.webp>)
- [FNO 33T · boot lid hinges](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/REC16519-2/REC16519-2_39.jpg.webp>)
- [Gipimotor · Group 4 engine comparison](<https://www.gipimotor.com/image/content/dsc_0846.jpg>)
- [Newline · hub and spring](<https://lirp.cdn-website.com/617282ea/dms3rep/multi/opt/IMG_1187-640w.jpeg>)
- [Gartrac · historic Atlas axle](<https://www.gartrac.com/cdn/shop/products/gartrac-gartrac-escort-mk2-fully-floating-group-4-atlas-axle-historic-20692575584408_1024x1024.jpg?v=1602970801>)
- [Gartrac · front suspension kit](<https://www.gartrac.com/cdn/shop/products/gartrac-escort-mk2-front-suspension-kit-20366845345944_800x.jpg?v=1602982476>)
- [Hallscorts · front suspension comparison](<https://hallscortsperformance.com/cdn/shop/files/mk1-mk2-escort-frontsuspension-hallscorts-performance.jpg?v=1767183986&width=990>)
- [RallySport Magazine · period axle and Watts linkage photographs](<https://rallysportmag.com/retrospective-the-ultimate-ford-escort-rally-car/>)
