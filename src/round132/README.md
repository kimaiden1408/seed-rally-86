# Acrobat 4T · Subaru Impreza WRC 2006

Select **WRC → Acrobat 4T, car 28**. On a night stage, use main beam for the four bonnet lamps and the fog switch for the two bumper lamps. The normal daytime bumper has an open brake duct on the left. In cockpit view, the driver shifts with the paddles and pulls the separate hydraulic lever for the handbrake.

[Exterior](exterior.jpg) · [Front and rear](elevations.jpg) · [Cockpit](cockpit.jpg) · [Controls and boot](controls.jpg) · [Night kit](night.jpg) · [Lighting states](lighting.jpg) · [Measurements](measurements.json)

![Build 131 on the left and Build 132 on the right, with the same orthographic cameras](comparison.jpg)

## Choosing the reference

[Car 28 in the fleet reference](../round106/reference.json) identifies the 2006 S12. The model uses the dimensions listed by [JUWRA](https://mail.juwra.com/subaru_impreza_wrc2006.html). The length and wheelbase in the [Racing Cars listing](https://tech-racingcars.wikidot.com/subaru-impreza-gd-wrc2006) differ. The project already uses the JUWRA figures for its simulation.

| Dimension | JUWRA | Game measurement |
|---|---:|---:|
| Overall body length | 4,425 mm | 4,425 mm |
| Width | 1,800 mm | 1,800 mm |
| Roof height | 1,390 mm | 1,390 mm |
| Wheelbase | 2,545 mm | 2,545 mm |

I could not verify a dimensioned Prodrive S12 body drawing or production CAD. The drawing below covers the road sedan. Rally panels, control locations and apertures were reconstructed by eye from multiple views. The existing 930 mm front and 950 mm rear overhang split and the estimated 1,570 mm tracks are retained. The model checks cover 30 published, estimated and fitted landmarks. They establish agreement with the chosen targets only.

## Reference views

| Material | Details checked |
|---|---|
| [2006 STI Type RA four-view drawing](https://getoutlines.com/blueprints/10403/2006-subaru-impreza-wrx-sti-typera-sedan-blueprints) | Basic roof arc, glass, wheel centres, door cuts and boot proportions |
| [WRC 2006 gallery](https://commons.wikimedia.org/wiki/Category:Subaru_Impreza_WRC2006) · [Front](https://upload.wikimedia.org/wikipedia/commons/3/31/2006FOS_-_Subaru_Impreza_S12_-_001.jpg) · [Rear](https://upload.wikimedia.org/wikipedia/commons/a/a7/2006FOS_-_Subaru_Impreza_S12_-_002.jpg) · [Front quarter](https://upload.wikimedia.org/wikipedia/commons/a/a5/2006FOS_-_Subaru_Impreza_S12_-_003.jpg) · [Profile](https://upload.wikimedia.org/wikipedia/commons/3/32/2006FOS_2006SubaruImprezaWRCSolberg.jpg) | 2006 Goodwood car, lamp edges and wraps, arches, doors, sill, roof and bumper corners |
| [WRCWings technical analysis](https://www.wrcwings.tech/2026/08/17/subaru-impreza-wrc06-the-return-of-the-roof-vane/) · [Grille layout](https://www.wrcwings.tech/wp-content/uploads/2026/08/front-view2-with-letters.png) · [Fan](https://www.wrcwings.tech/wp-content/uploads/2026/08/bonnet-vent-fan-signed.jpg) · [Bumper end](https://www.wrcwings.tech/wp-content/uploads/2026/08/front-bumper-side-view2-signed-letters.png) | Right intake, blanked grille sections, left brake duct, wheel air curtains, deflectors and blanked intercooler scoop |
| [2004 and 2006 rear wings](https://www.wrcwings.tech/wp-content/uploads/2026/08/rear-wing-comparative.png) · [Roof vane](https://www.wrcwings.tech/wp-content/uploads/2026/08/roofvane04-signed.jpg) · [Side view](https://www.wrcwings.tech/wp-content/uploads/2026/08/roofvane-rearwing04-signed.jpg) | Lower plinth, four strakes, raked endplates, upper foil and backlight vane |
| [STI gallery, right front](https://subarudanang.vn/wp-content/uploads/subaru-impreza-wrc2006-4.webp) · [Left front](https://subarudanang.vn/wp-content/uploads/subaru-impreza-wrc2006-5.webp) | Projector bowls, split grille and lower intake |
| [Invelt S12B gallery](https://www.inveltcollection.com/subaru-impreza-s12b-wrc/p-78/) · [Driver side](https://www.inveltcollection.com/UserFiles/Product/Image/1657709601DSC04448.jpg) · [Navigator side](https://www.inveltcollection.com/UserFiles/Product/Image/1657709602DSC04453.jpg) · [Console](https://www.inveltcollection.com/UserFiles/Product/Image/1657709602DSC04455.jpg) · [Handbrake](https://www.inveltcollection.com/UserFiles/Product/Image/1657709610DSC04499.jpg) | Secondary cabin evidence from the closely related 2007 car. Exact 2006 hardware, switch colours and travel may vary |
| [Cage](https://www.inveltcollection.com/UserFiles/Product/Image/1657709602DSC04451.jpg) · [Fuel access](https://www.inveltcollection.com/UserFiles/Product/Image/1657709603DSC04461.jpg) · [Spare wheel](https://www.inveltcollection.com/UserFiles/Product/Image/1657709608DSC04483.jpg) · [Night configuration](https://www.inveltcollection.com/UserFiles/Product/Image/1639132477102407677-2981422481934940-5203931999609290752-n.jpg) | Later-car reference for the rear compartment and optional night equipment |

The local images are captures of the game renderer. The source photographs remain on their original sites.

## What changed

- The new four-door shell has reshaped glass, a sloping B-pillar, widened arch shoulders, recessed door pulls, boot catches, roof vent, revised sills and ten-spoke gold wheels. The game keeps its own number, name, registration and simplified blue and yellow graphics.
- The bumper frames a recessed cooler with a 1,014 × 262 mm opening. The three upper grille sections, bonnet outlet, closed scoop and brake duct follow the S12 configuration. These intake details are visual. The engine model and its cooling performance are unchanged.
- A 1,138 mm roof vane sits above the rear glass. A 1,437 mm boot foil uses four interior dividers and two endplates. These dimensions describe the mesh. The handling and aero coefficients carry over from Build 131.
- The headlamp uses separate high beam, projector and indicator faces. A sloped division separates the red rear lens and two clear lower reflectors. The new optics fit in space left on the existing lamp atlas. The two front wipers sweep 86° and 102° with 495 and 450 mm blades.
- The cockpit retains the live LCD and six-speed paddle transmission. The hooded instrument recess, wheel, paddle blades, switches, navigator equipment, hydraulic lever, pedal faces and blue cage use game geometry. The spare sits behind the axle with the gold barrel facing up.

## Browser verification

| Build and graphics | Exterior triangles | Cabin triangles | Whole car triangles | Base draws | Shell boundary edges |
|---|---:|---:|---:|---:|---:|
| 131 High | 12,709 | 636 | 28,499 | 7 | 351 |
| 132 High | 12,825 | 2,283 | 31,218 | 7 | 156 |
| 132 High, night kit | 13,713 | 2,283 | 32,106 | 7 | 156 |
| 131 Very Low | 10,901 | 356 | 23,923 | 6 | 351 |
| 132 Very Low | 11,237 | 1,492 | 25,544 | 6 | 154 |

Whole-car totals include the crew and running gear. The base draws exclude lamp overlays. The original WRC targets of 6,200 exterior plus cabin triangles and four draws remain exceeded. Open boundaries remain in the body and glass mesh. The checked builds have no collapsed triangles, non-manifold shell edges or winding conflicts.

The browser tests exercise a standing start, upshift, downshift, braking and handbrake release. Lighting checks cover both day and night hardware. The comparison against Build 131 covers geometry and rendering totals, shell checks and lamp lists for the other 53 cars on High and the seven other WRC entries on Very Low. The standalone checks use Chromium and SwiftShader with keyboard input on WebGL 2 and emulated touch on WebGL 1. Physical phone frame rates remain unmeasured.

On the software renderer, the isolated keyboard run completed 1,938 physics ticks in 8.07 seconds and lost no simulation time. The touch run also lost no simulation time. When several browser checks ran together, the keyboard run dropped 1.12 seconds of simulation time. These short runs test compatibility and expose the cost of CPU contention. They do not establish hardware frame rates.

### Reproduce

Run `npm run verify` and `npm start`. With Playwright and Chromium installed, use a second terminal for these checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --wrc --render
node tools/models.cjs --software --wrc --damage
node tools/motion.cjs --software
GALLERY_DIR=review/day node tools/models.cjs --software --wrc --car=acrobat_4t --render --bodywork
GALLERY_DIR=review/night node tools/models.cjs --software --wrc --car=acrobat_4t --render --bodywork --night
GALLERY_DIR=review/cabin node tools/models.cjs --software --wrc --car=acrobat_4t --render --cabin
```
