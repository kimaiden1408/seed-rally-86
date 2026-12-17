# Sentai GT4 · ST185 Group A · Build 118

[Exterior views](exterior.jpg) · [Cockpit](cockpit.jpg) · [Controls and drivetrain](controls.jpg) · [Night equipment](night.jpg) · [Measurements](measurements.json)

![Identical studio cameras show the front and rear of the Sentai before and after the refit.](comparison.jpg)

## Which car this represents

The starting point is the 1992 Celica GT-Four ST185 RC in Group A trim. The model keeps the Sentai name, number 10, paint scheme, working fog lamps and existing drivetrain physics. The photographs span several rallies and seasons. This is a reconstruction of the shared body and cockpit features. It omits the Safari snorkel and protection bars. Event-specific trim, internal brackets, panel sections and control locations remain estimates.

| Body dimension | Toyota competition data | Build 117 | Build 118 |
|---|---:|---:|---:|
| Length | 4,410 mm | 4,410 mm | 4,410 mm |
| Width | 1,745 mm | 1,745 mm | 1,745 mm |
| Roof height | 1,300 mm | 1,297 mm | 1,300 mm |
| Wheelbase | 2,525 mm | 2,525 mm | 2,525 mm |

The inspector measures the shell, glass, flares, bumpers and front lip in the stock pose. Mirrors, the aerial, roof vent, spoiler and auxiliary lamps sit outside that measurement. The distance between the two axle centres provides a separate scale check.

### How the drawings and photos were used

The two axle centres are about 225 pixels apart in the 640-pixel [competition drawing](https://le-de.cdn-website.com/53cbef759d90407daa7819774287e55c/dms3rep/multi/opt/kam3390_sketch_1-640w.jpg). The 2,525 mm wheelbase gives about 11.2 mm per pixel in its side view. That sets proportions for the greenhouse and overhangs. The higher-resolution RC profile helps locate the edge of the rear quarter glass. The glazing now ends 802 mm behind the axle midpoint, with the outer trim reaching 864 mm. These are model coordinates. The four-view illustration and perspective photos cannot establish factory tolerances.

| Reference | Application |
|---|---|
| [Toyota Gazoo Racing historical rally cars](https://toyotagazooracing.com/jp/eventexhibition/tokyoautosalon2017/lineup/historical-wrc-car/) | Competition length, width, height and wheelbase |
| [Rally Graphics · 1992 1000 Lakes Celica](https://www.rallygraphics.fi/1992-toyota-celica-st185-turbo-4wd-gr-a) | Front, rear, plan and side elevations, referenced to axle centres |
| [Toyota T180 technical manual · page 14, CD0424 and CD0425](https://www.jdmfsm.info/Auto/Japan/Toyota/Celica/T180%20Celica%20%281989-1993%29/1989-1992%20Celica%20ST182%20ST183%20ST185%20Service%20Manual%20JDM%20JP%20%2862314%29/ncf/61358/001.pdf#page=14) | Dimensioned side and front drawings. The narrower production body supplies a wheelbase cross-check only. |
| [Motor Magazine · ST185 RC profile](https://web.motormagazine.co.jp/_ct/17746273/album/16828602/image/17162500) | Short rounded quarter window, B-pillar slope, door, waist moulding and tail |
| [Motor Magazine · 1993 rally car](https://web.motormagazine.co.jp/_ct/17072761) | Raised headlamps, split grille, bonnet extractor and roof vent |
| [Fuji Motorsports Museum · exhibition photographs](https://fuji-motorsports-museum.jp/media/) | Bonnet and dished competition wheels |
| [Iconic Auctioneers · 1994 rally Celica](https://www.iconicauctioneers.com/1994-toyota-celica-rec11888-1-nec-1122) | Plate location, reverse lamps within the red lenses, amber returns and bridge spoiler |
| [Car Watch · competition cabin](https://car.watch.impress.co.jp/docs/news/impression/1368000.html) | Navigator console, shift tower and handbrake |
| [Nosweb · driver view](https://nosweb.jp/nostalgichero/articles/detail/4399) | Offset tachometer, warning lights, wheel and pedal faces |
| [Toyota UK · Nicky Grist and the GT-Four](https://mag.toyota.co.uk/nicky-grist-celica-gt-four/) | Rally lamp pod and nose details |

## In the car

![Working pop-up headlamps and wipers in a WebGL studio capture](Sentai-GT4.gif)

With the stock lights fitted, press **Lamps** while driving. Position lights stay in the fixed strip. Dipped and main beam raise both headlamp buckets. Their covers now follow the triangulated bonnet. The inspection tool rotates both covers to their parked positions and casts rays into the finished bonnet. Across 62 distinct vertices the vertical separation is 1–6 mm, including the thin edge faces. This clearance keeps the rendered surfaces apart. The physical Toyota panel gap is unknown.

The three-spoke wheel frames the offset tachometer and two smaller gauges. The switch panel and working trip display sit in front of the navigator. Under **Looks → Interior**, inspect the bent H-pattern lever with its supports, angled handbrake, drilled clutch, ribbed brake and longer accelerator. At eleven positions across their travel the pedal tips retain at least 48, 58 and 30 mm of clearance respectively against the model's footwell limit.

## Browser checks

| Studio render | Exterior | Cabin | Visible with crew and running gear | Calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 117 · High day | 8,871 | 2,357 | 25,539 | 7 | 2,669,723 |
| 118 · High day | 9,528 | 2,729 | 26,564 | 7 | 2,845,044 |
| 118 · Very Low day | 7,981 | 1,462 | 20,241 | 6 | 2,311,105 |
| 118 · High with night kit | 9,876 | 2,729 | 26,912 | 7 | 2,889,708 |

Chromium with SwiftShader rendered each stock rig separately, with shadows and temporary lamp effects excluded. The night sheet shows the four auxiliary lamps under studio lighting. Geometry bytes include both crew levels and exclude textures and crease scratch space. Device frame rates remain unmeasured.

High adds 657 exterior and 372 cabin triangles. The crew mesh loses four triangles, for a net increase of 1,025 visible triangles. The old budget of 5,300 authored triangles and four calls is still exceeded. Shell and glass boundaries drop from 201 to 190 on High. The mesh remains open, with zero non-manifold edges, winding conflicts or collapsed triangles in this check.

All 80 automated tests passed. The 54-car High comparison found changes in the Sentai alone across the tracked counts, buffer sizes and boundary edges. The motion test exercised lighting, replay, washer and parking behaviour, then checked 142 wiper assemblies across the fleet.

### Reproduce

Run `npm run verify` and then `npm start`. With Playwright and Chromium available, run these commands from the repository root in a second terminal. Set `CHROMIUM_PATH` if using a separate Chromium binary.

```sh
GALLERY_DIR=out/body REPORT=out/body.json node tools/models.cjs --software --render --group-a --car=sentai_gt4 --bodywork
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --car=sentai_gt4 --cabin
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --car=sentai_gt4 --drivetrain
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --car=sentai_gt4 --bodywork --night
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --car=sentai_gt4 --bodywork
node tools/models.cjs --software --damage --car=sentai_gt4
FRAMES=out/frames REPORT=out/motion.json node tools/motion.cjs --software
REPORT=out/fleet.json node tools/models.cjs --software --render
node tools/compare-models.cjs high out/fleet.json 117
```
