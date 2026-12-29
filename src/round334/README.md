# Ballista V10 · Round 334

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-334-Fleet-Solo.html) · [Workshop cameras](open.jpg) · [Previous round](../round333)

The intended car is the **1996 Jordan 196** driven by Colin McRae at Silverstone. This corrects entry 54 in the historical [Round 106 list](../round106/reference.json). [The on-track photograph](https://www.gettyimages.com/detail/news-photo/formula-1-testing-silverstone-great-britain-colin-mcrae-the-news-photo/2229334189) and [the test with Martin Brundle](https://www.motorsportretro.com/2012/04/video-colin-mcrae-tests-jordan-formula-1-car/) establish the occasion. The game keeps the name Ballista V10, number 54, its own driver, lettering, symbols and tyre marks.

![Game renders from six camera positions with photo and model points](checks.jpg)

## Comparing the bodies

The [side drawing](https://getoutlines.com/blueprints/12385/1996-jordan-196-f1-formula-blueprints) informed the profile check. The six cameras use the [restored rolling chassis](https://gpcars4sale.com/car/f1-jordan-196-original-rolling-chassis-1996-rubens-barrichello-2/). Both game builds use the same camera at each position. The photo links below lead to the publisher. The rolling chassis, race car and test car can differ in wing setting, rubber, controls and trim.

| View | Shared points | Round 333 | Round 334 | All current points |
|---|---:|---:|---:|---:|
| [Left](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-43-1200x800.jpg) | 22 | 21.41 | 3.87 | 37 |
| [Front](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-8-1200x800.jpg) | 34 | 14.54 | 3.73 | 40 |
| [Rear](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-29-1200x800.jpg) | 8 | 20.15 | 3.46 | 12 |
| [High front](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-7-1200x800.jpg) | 36 | 14.76 | 3.12 | 54 |
| [High left](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-41-1200x800.jpg) | 25 | 20.13 | 4.76 | 41 |
| [High rear](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-27-1200x800.jpg) | 20 | 14.16 | 4.71 | 36 |
| **Total / pooled mean** | **145** | **16.86** | **3.90** | **220** |

Distances are in pixels on 701 × 467 images. The first two measurements in each row use only landmarks defined in both models. All 220 current point observations give a mean of 4.14 px, median of 3.53 px and maximum of 18.37 px. The largest residual is at the rear floor upsweep in the high left view. The comparison includes the wheel centres and the ends of the wings. Many stations and camera parameters were fitted with these same photographs. Hand selection, occlusion, lens distortion, ride height and the loaded tyre shape limit precision.

To repeat the calculation, take a row in [alignment.csv](alignment.csv). Positive X points to the driver's left, aft is distance behind the front axle and height is above the road. Convert the three millimetre values to metres, append 1 and multiply by the corresponding three rows of the projection matrix in [cameras.csv](cameras.csv). Divide the first two components by the third to obtain image coordinates. The reported error is the Euclidean distance to the reference point. The original photo pixels and publisher marks are excluded from the game and comparison files.

## Fitted parts

- A tapered nose bridges two supports above the centre section of the wing. Twin flaps rise towards the fences. The side vanes turn into recessed cooling passages with a second narrow opening near the shoulder.
- The cockpit opening, mirrors and hoop sit farther forward. A curved head surround and low transparent screen frame the flat-bottom wheel. The column carries the shift paddles. The digital instruments sit between the switches below six shift lights. A six-point harness lies on the reclined seat when empty.
- The engine cover sweeps down to a narrow tail. The rear wing uses separate upper and lower surfaces. The plank, outer shelves, diffuser, impact box, jack fittings and rain lamp are visible from below and behind.
- The front and rear pushrods meet their own rocker mounts. The uprights carry the calipers and cooling ducts. Brake discs, centre locks and five pairs of spokes turn with the wheels. The rear halfshafts connect the hubs to the gearbox.
- Removing the engine skin exposes the separate intake box, two banks of five trumpets, injectors, cam covers, dry sump, paired headers and diagonal radiator packs. See the [complete chassis with engine](https://rmsothebys.com/auctions/pa19/lots/r0072-1996-jordan-196-formula-1/) and [cockpit photographs](https://classiccars.com/listings/view/1176858/1996-jordan-196-formula-1-for-sale-in-phoenix-arizona-85016). The closed wheel follows car 12. The steering rim on the restored rolling chassis differs.

The simulation uses a 2,950 mm wheelbase, 1,700 and 1,618 mm tracks, 595 kg, a 72° 2,998 cc V10 and seven forward paddle shifts. The [power listing](https://fr.wikipedia.org/wiki/Jordan_196) gives 720 metric horsepower at 15,500 rpm, approximately 529.6 kW or 710 mechanical hp. See also [the dimensions](https://de.wikipedia.org/wiki/Jordan_196) and [transmission](https://it.wikipedia.org/wiki/Jordan_196). Off-peak torque, individual ratios, hidden fasteners, internal pipe routes and damper geometry are estimates. Incompatible custom builds keep the configurable body and running gear.

![Service views of the fitted car](open.jpg)

## Motion and impact checks

- [Moving assembly](axles.csv) covers 130 poses. Stage tests use 11 steering positions up to ±0.30 radians with eight ride heights from −30 to +40 mm. The service stand extends this to ±28° and −50 to +90 mm. No unintended arm crossings or cuts into adjacent fixed geometry were found outside the attachment zones. The mounting regions in the tub, gearbox, rockers and outboard joints are excluded.
- [Wheel clearance](wheeltravel.csv) checks all four corners and four spin offsets per pose, 2,080 samples in total. There were no detected crossings against nearby fixed or moving surfaces outside the hub connection. This samples mesh intersections, without certifying the full continuous range or tyre deformation.
- [Impact checks](impact.csv) cover all 22 breakaway assemblies, individual wheel loss with rigid and flexible tyres, and recovery of older saves in four quality and lighting combinations. The nose break releases the front wing. Losing one sidepod takes its winglet, while the opposite side remains attached. The cowl protects the plenum until the cover comes off. The lamp, mirrors, exhaust outlets and collision shapes follow their own damage state. The test drives the nose break directly, applies local impact events to the other assemblies and invokes the corner failure path for the wheels.
- The stock car uses the existing deformation solver and 19 contact boxes. Structural mounts, internal engine pieces and fasteners share their parent assembly. The Workshop covers 11 service views in both display modes.

## Browser rendering

For small, intact road views the renderer selects original triangles in 32 camera sectors. It retains moving linkages and all visible weighted corners at the driver's shoulders. The flexible tyre pass replaces the rigid rims and slicks. Damage, close inspection and high viewpoints retain the detailed geometry.

In [distance.csv](distance.csv), 1,024 calibration frames matched the full renders. Another 384 frames at 164 × 99 with different camera angles, offsets, steering and wheel rotation changed 34 of 142,675 car pixels, with 0 missing silhouette pixels. High daytime and very low night runs include both wheel systems. The peak was 13,990 triangles in the distance pass. The complete passes used 23,397 to 31,933. Both versions used four draws with stock wheels and twelve with flexible tyres. These comparisons measure this car on Chromium with software WebGL. They do not predict frame rates on every device.

The repository build and 550 tests passed. The offline build entered the stage countdown. All 30 comparison views loaded at 360 and 1,120 pixels wide. The [six regression tests](../../tests/special334.test.cjs) cover stock selection, contact removal, suspension repair, distance masks, service geometry and weighted corner retention. The browser probes in this folder run in the game context.
