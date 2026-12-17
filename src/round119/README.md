# Acrobat 2T · Subaru Impreza 555 Group A · Build 119

[Exterior](exterior.jpg) · [Cockpit](cockpit.jpg) · [Driver controls and drivetrain](controls.jpg) · [Night equipment](night.jpg) · [Lamp switches](lighting.jpg) · [Browser measurements](measurements.json)

![Front and rear details from the same two cameras. Build 118 above and 119 below.](comparison.jpg)

## Four-door GC8

The target is the 1995 Prodrive Impreza 555. The Acrobat keeps its number 11, fictional blue and yellow graphics, existing drivetrain physics and in-game lighting controls. The curved side glass, door openings and low boot spoiler follow the four-door Group A car. The wider two-door World Rally Car uses different panels.

![Side views from the same camera, Build 118 on the left and 119 on the right.](profile.jpg)

Build 118 is on the left. In Build 119 the B-pillar leans back, the rear door glass ends in a continuous curve and the six-spoke wheels have a recessed centre. The roof carries two short air scoops. The front bumper has a deeper intake, a short plate, amber indicators above the outer slots and separate fog recesses. The rear plate sits in the bumper. The red upper lens wraps around the corner above the amber and clear cells.

| Dimension | 555 reference | Build 118 | Build 119 |
|---|---:|---:|---:|
| Length | 4,340 mm | 4,340 mm | 4,340 mm |
| Width | 1,690 mm | 1,690 mm | 1,690 mm |
| Roof height | 1,405 mm | 1,402 mm | 1,405 mm |
| Wheelbase | 2,520 mm | 2,520 mm | 2,520 mm |

The inspector bounds the shell, glazing, flares, bumpers and splitter in the stock pose. It excludes mirrors, roof intakes, antenna, exhaust, spoiler and auxiliary lamps. Wheelbase is measured between the axle centres.

### How the shape was fitted

The side elevation in the 944 × 559 rally drawing places the wheel centres near columns 432 and 790. Their 358-pixel separation gives about 7.04 mm per horizontal pixel at a 2,520 mm wheelbase. The roof and ground are roughly 206 pixels apart, giving 6.82 mm per vertical pixel. The two scales compensate for the drawing's aspect ratio. With the axle midpoint as origin, the sketch places the B-pillar centre about 270 mm behind it at the belt and 330 mm at the roof. The model uses 271 and 336 mm. The rear glass ends around 1,070 mm behind the midpoint.

These are image-based estimates. The available drawings are public orthographic illustrations. They do not establish factory panel sections, exact radii or the lever positions of an individual chassis. The museum dimensions come from the 1996 Acropolis winner. The 1995 photographs take precedence for trim, with other competition cars used to check details obscured by perspective.

| Source | What it establishes |
|---|---|
| [FIA Historic Database · Impreza 555 GC8](https://historicdb.fia.com/model/subaru-impreza-555-gc8-1994) | Group A model identification |
| [Fuji Motorsports Museum · page 7](https://fuji-motorsports-museum.jp/assets/files/news_20241030.pdf#page=7) and [Impreza 555 specifications](https://impreza555.nl/specs.htm) | External dimensions and wheelbase |
| [Early GC8 rally drawing · four elevations](https://autoautomobiles.narod.ru/autoautomobiles/subaru/subaru-impreza-wrx-1993.gif) | Axles, roof arc, glass outline and overhangs |
| [Four-door 1996 road car drawing](https://findblueprints.s3.us-west-1.amazonaws.com/preview/1595717047096/Subaru%20Impreza%20WRX%204-door%20Sedan%201996) | Check on door openings and pillar position |
| Duncan Hamilton ROFGO · L555 BAT · [front](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg/v1/fill/w_1487%2Ch_836%2Cq_90%2Cenc_avif%2Cquality_auto/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg) and [rear quarter](https://static.wixstatic.com/media/04330f_96460833b424450eb794961e4b298035~mv2.jpg/v1/fill/w_1487%2Ch_836%2Cq_90%2Cenc_avif%2Cquality_auto/04330f_96460833b424450eb794961e4b298035~mv2.jpg) | Bonnet inlet and vents, mirrors, twin roof intakes, indicators, fog covers, wheels, spoiler and lamps |
| [Invelt Collection · Group A 555](https://www.inveltcollection.com/subaru-impreza-555-gr-a/p-82/) · [front three-quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147244DSC05990.jpg) and [rear](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147233DSC05929.jpg) | Side glazing, outer bumper slots, lamp returns and boot |
| [Duncan Hamilton ROFGO · dashboard](https://static.wixstatic.com/media/04330f_1cc80ac066f346768e3909b03cd51f2f~mv2.jpg/v1/fill/w_1487%2Ch_836%2Cq_90%2Cenc_avif%2Cquality_auto/04330f_1cc80ac066f346768e3909b03cd51f2f~mv2.jpg) and [Invelt Collection · tunnel and footwells](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147240DSC05963.jpg) | Instruments, wheel spokes, switchgear, navigator shelf, shifter and pedal layout |

## Driver and navigator

![Build 118 cockpit above and Build 119 below.](interior-comparison.jpg)

The three main instruments sit under a reshaped binnacle behind the drilled three-spoke wheel. The centre vents, switches and navigator display sit in separate panels. A shorter gaitered lever with a bent shaft replaces the tall stick. The handbrake follows the tunnel. The clutch and brake have solid pads, while the longer accelerator is drilled. The [cutaway](controls.jpg) shows the controls with the crew hidden.

The pedals reach full travel. Across eleven positions the minimum clearance to the simulated footwell limit is 40 mm for the clutch, 54 mm for the brake and 23 mm for the accelerator. Both front wipers were checked throughout their sweeps. The 525 mm and 475 mm blades run 2.4–5.2 mm and 2.4–4.9 mm from the mesh, respectively. These values describe the game model.

## Lighting

![Independent front and rear switch states captured in WebGL.](lighting.jpg)

The blue daytime covers are a graphics shortcut. Selecting fog lamps reveals the reflectors immediately and turns on the small position bulbs. There is no motorised flap. The night configuration leaves the fog lamps exposed and adds four driving lamps. The spoiler's centre strip responds to braking. Reverse operates the inboard clear cells independently.

The optical test renders each switch state with halos disabled. It averages a 5 × 3 pixel patch over each lens, using the blue channel for reverse and red elsewhere. The resulting 0–255 values check visibility and separation of the circuits. They are relative image samples and cannot establish physical light output.

## Rendering cost and remaining work

| Stock pose | Exterior triangles | Cabin triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 118 · High | 8,945 | 2,541 | 25,748 | 7 | 2,727,509 |
| 119 · High | 9,816 | 2,658 | 27,087 | 7 | 2,892,584 |
| 119 · Very Low | 8,236 | 1,532 | 20,961 | 6 | 2,399,045 |
| 119 · High with night kit | 10,248 | 2,658 | 27,519 | 7 | 2,947,160 |

Chromium with SwiftShader rendered each car separately. Visible triangles include the crew and running gear. Counts exclude shadows and transient lighting effects. Geometry storage includes both crew levels and excludes textures and crease buffers. Hardware frame rates remain unmeasured.

High adds 1,339 visible triangles and 165,075 bytes of geometry. The older target of 5,300 authored triangles and four draws remains exceeded. The High body and glass have 221 open boundary edges, down from 258. The shell remains open. The mesh checks found zero collapsed triangles, non-manifold edges or winding conflicts.

All 82 automated tests passed. The browser checks covered all eight Group A entries, front-left door detachment, cabin deformation and recovery, lighting, replay, washers and 142 wiper assemblies. Comparing all 54 High rigs with Build 118, only the Acrobat changed in the tracked triangle, draw, geometry, crease buffer and boundary counts.

### Reproduce

Run `npm run verify` and then `npm start`. Use a second terminal at the repository root with Playwright and Chromium available. Set `CHROMIUM_PATH` if using a separate browser binary.

```sh
mkdir -p out
GALLERY_DIR=out/body REPORT=out/body.json node tools/models.cjs --software --render --group-a --car=acrobat_2t --bodywork
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --car=acrobat_2t --cabin
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --car=acrobat_2t --drivetrain
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --car=acrobat_2t --bodywork --night
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --car=acrobat_2t --bodywork
REPORT=out/damage.json node tools/models.cjs --software --damage --car=acrobat_2t
GC8_LIGHTS=out/lighting.jpg REPORT=out/motion.json node tools/motion.cjs --software
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a
REPORT=out/fleet.json node tools/models.cjs --software --render
```
