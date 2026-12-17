# Katana Evo · 1998 Mitsubishi Lancer Evolution V Group A · Build 121

[Exterior](exterior.jpg) · [Cockpit](cockpit.jpg) · [Drivetrain and controls](controls.jpg) · [Night kit](night.jpg) · [Lamp switches](lighting.jpg) · [Wheels](wheels.jpg) · [Measurements](measurements.json)

![Same front and rear cameras, Build 120 above and Build 121 below.](comparison.jpg)

The Katana keeps number 12 and its red, white and navy paint. Look for the wider rear arches, shorter rear door glass with a separate fixed quarter pane, reshaped mirrors and shallow roof scoop. At the front, two bonnet extractors sit beside an offset intake. Amber indicators wrap around the corners above a new bumper with black outer ducts and an exposed intercooler. The boot carries a single blade between swept uprights and a central brake lamp on the lower plinth. The exhaust now exits through the left side of the valance.

## CP9A dimensions

![Side profiles, Build 120 on the left and 121 on the right.](profile.jpg)

| Measurement in mm | Reference | High | Very Low |
|---|---:|---:|---:|
| Body length | 4,350 | 4,350 | 4,350 |
| Width at front axle | 1,755 | 1,755 | 1,755 |
| Width at rear axle | 1,770 | 1,770 | 1,770 |
| Wheelbase | 2,510 | 2,510 | 2,510 |
| Front overhang | 890 | 890 | 890 |
| Rear overhang | 950 | 950 | 950 |
| Roof height, production reference | 1,415 | 1,415 | 1,415 |

The first six dimensions come from [FIA form A-5585, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601044202/homologation_form_number_5585_group_a.pdf#page=2) for the [1998 CP9A](https://historicdb.fia.com/car/mitsubishi-lancer-evolution-cp9a-1998). The inspector intersects the flare triangles with each axle plane and measures overhang to the bumper skins. The envelope includes the shell, glass, flares, bumpers and splitter. Mirrors, antenna, roof equipment, exhaust, wing and auxiliary lamps are excluded. The RS roof datum replaces the old mesh's 1,413 mm roof. Rally ride height depends on event setup.

### How the drawing was used

In the [Black Art Graphics four-view production drawing](https://www.blackartgraphics.com/cdn/shop/products/Mitsubishi_Evo_V_-_1.jpg?v=1566854525) displayed at 1,219 × 935 pixels, the wheel centres lie near columns 472 and 757. That gives 8.81 mm per horizontal pixel. The B-pillar at the belt line falls about 304 mm behind the axle midpoint, and the quarter divider about 960–970 mm behind it. The model places the door shut 304 mm aft and the divider roughly 949–976 mm aft along its slope. One pixel represents almost 9 mm, so these are proportional checks. The drawing gives 886 and 954 mm overhangs. The Group A car follows the FIA values above.

| Photo reference | Details checked |
|---|---|
| [Mitsubishi Motors, 1998 WRC](https://www.mitsubishi-motors.com/en/brand/motorsports/wrc/1998/) · [R66 MRE](https://www.mitsubishi-motors.com/en/brand/motorsports/wrc/1998/images/1998_02.png) · [Rally Finland](https://cdn-3.motorsport.com/images/mgl/YX4zkmNY/s8/wrc-rally-finland-1998-tommi-makinen-risto-mannisenmaki-ralliart-mitsubishi-lancer-evo5.jpg) | Grille, bonnet outlets, round red blanks, intercooler, outboard ducts and amber corners |
| [Catalunya, R2 MRE](https://1.bp.blogspot.com/-cbjrCJ31kOU/UWAbO9fRbWI/AAAAAAAAAdY/nTMdaHJZGQ4/s1600/r2.jpg) · [R22 MRE](https://2.bp.blogspot.com/-8nqq4XJbLSs/UWAa9-UCZvI/AAAAAAAAAdU/MUadYwRktu0/s1600/r22.jpg) | Tarmac wheel proportions, stance, sill line, door pulls, roof scoop, headlights and front plate |
| [Iconic Auctioneers, production Evo V rear quarter](https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC14159-1/REC14159-1_33.jpg.webp?dummy=1776247514) | Lamp colours, sloping boot cut, wing supports, high brake light, bumper slot and exhaust side |
| [Competition Evo V cockpit](https://race-cars.com/content/UserImages/127324/709556.jpg?v=0) | Perforated wheel spokes, separate instruments, open selector frame and pushrod |

The four-view illustration and photographs supply visual references. Factory surface data and measurements of a specific works cockpit were unavailable. The rear view is a road car and the cabin photo shows another competition build. Panel curvature, intake depths, wing angle, spokes seen in motion and control locations are estimates. The renders below come from the game's WebGL model.

## Cockpit and controls

![Crew hidden, Build 120 above and 121 below.](interior-comparison.jpg)

The driver has a drilled three-spoke wheel, six moving instruments and a warning strip clear of the dash lip. The centre gauges sit above the switch bank. The [cutaway](controls.jpg) shows the black sequential grip, exposed selector frame and linkage, angled handbrake and three separate pedals. The game retains its left-hand driving position, six-speed sequential transmission, four-wheel drive and existing handling setup. Water ingress follows the revised exhaust tip, 508 mm left of centre and 210 mm above the ground datum.

All three pedals reach full stroke. Across eleven sampled positions, minimum simulated clearance was 50 mm for the clutch, 58 mm for the brake and 32 mm for the accelerator. The two front wipers measure 525 and 455 mm and sweep 82° and 103°. Their modelled glass clearances were 2.4–7.3 and 2.4–6.0 mm respectively.

## Lamps and wheels

![Switch tests with glare disabled.](lighting.jpg)

The red covers disappear when the fog lamps are selected. The [night kit](night.jpg) leaves the lamps exposed and adds four auxiliary lights. The lower red lenses and central stop light brighten under braking. Reverse lights only the inner clear cells. In 5 × 3 pixel samples, the inner blue-channel means rose from 113 and 114 to 204 on each side. The outer clear cells stayed at 118 and 116. These checks test switch states and lens placement, without measuring real lamp intensity.

![Standard and optional detailed tarmac wheels at the same hub.](wheels.jpg)

Both sets use broad white spokes and five fasteners. The separate detailed-wheel test used the game's 225/40 R18 tarmac setup at 3 kN per wheel. Each detailed assembly has 4,256 rim and 7,232 tyre triangles. The costs below use standard wheels.

## Browser verification

| Configuration | Exterior triangles | Cabin triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| Build 120 High | 9,239 | 2,461 | 26,316 | 7 | 2,776,426 |
| Build 121 High | 9,101 | 2,517 | 26,223 | 7 | 2,778,668 |
| Build 121 Very Low | 7,900 | 1,526 | 20,513 | 6 | 2,360,101 |
| Build 121 High with night kit | 9,541 | 2,517 | 26,663 | 7 | 2,834,348 |

The complete car includes crew and running gear and excludes shadows and transient effects. High saves 93 visible triangles at the same draw count and uses 2,242 additional geometry bytes. The shell and glass have 135 open boundary edges, down from 227, with zero winding conflicts or non-manifold edges. No collapsed triangles were detected. The shell remains open. The 11,618 exterior and cabin triangles and seven draws still exceed the project's original limits of 5,300 triangles and four draws.

All 86 automated tests passed. Chromium with software WebGL rendered all 54 cars, including eight Group A cars. Only the Katana changed in the tracked High cost comparison. The motion checks covered 142 assemblies at both High and Very Low. The Katana also passed the front-left door detachment and deformation recovery checks. Geometry counts do not predict phone frame rates. No physical-device benchmark was run.

### Reproduce

Run `npm run verify` and then `npm start`. Use a second terminal at the repository root with Playwright and Chromium available. Set `CHROMIUM_PATH` to use a separate browser binary.

```sh
mkdir -p out
GALLERY_DIR=out/body REPORT=out/body.json node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --car=katana_evo --cabin
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --car=katana_evo --drivetrain
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork --night
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork
REPORT=out/damage.json node tools/models.cjs --software --damage --car=katana_evo
CP9A_LIGHTS=out/lighting.jpg CP9A_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow CP9A_LIGHTS=out/low-lights.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a
REPORT=out/fleet.json node tools/models.cjs --software --render
```
