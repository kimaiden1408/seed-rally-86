# Pavane 2S · Hyundai Coupé Kit Car Evo 2

Build 144 · F2 Kit Cars · Car 21

[Five views before and after](comparison.jpg) · [Profile](profile.png) · [Cockpit](cockpit.jpg) · [Night kit](night.jpg) · [Lighting test](lights.jpg) · [Measurements](measurements.json)

![Pavane 2S from the front, side, rear, above and both three-quarter angles, with close-ups of both ends](body.jpg)

## Reference and dimensions

The target is the RD Coupé in [FIA A-5571, extension 09/02 VK](https://historicdb.fia.com/node/60975), effective 1 August 1998. This version has a narrow opening between the headlamps and a second opening further up the bonnet. The model retains the game's Pavane name, number 21, tarmac wheels, estimated tracks of 1,545 and 1,525 mm and existing driving physics.

| Feature | Model in mm | Basis |
| --- | --- | --- |
| Length and wheelbase | 4,340 and 2,475 | [Base form, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=2) |
| Front and rear overhang | 973 and 892 | Same sheet |
| Width across both axle lines | 1,770 | [Kit dimensions and three-quarter photos, p. 76](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) |
| Roof height | 1,313 | [RD Evo 2 specification](https://tech-racingcars.wikidot.com/hyundai-coupe-rd-evo-2) |
| Main cooling opening | 638 wide, 90 high in the centre | [Bumper and aero photos, p. 84](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=84) |
| Outboard ducts and lower extension | 225 per side and 50 deep vertically | [Dimensioned front view, p. 88](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=88) |
| Paired upper bumper slots | 150 × 50 each | Same drawing |
| Bonnet openings | 500 × 60 and 640 × 50, leading edges 375 apart | Same drawing, nominal plan dimensions before corner tapers |
| Rear foil | 1,477 span, 228 local chord | Estimated from the existing span and kit photographs, with a swept leading edge and separate endplates |

The [wheel arch drawings](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=87) informed the enlarged lips. The [head-on rally photo](https://tech-racingcars.wdfiles.com/local--files/hyundai-coupe-rd-evo-2/hyundai_1.jpg) and the [1998 RD rear quarter](https://upload.wikimedia.org/wikipedia/commons/8/84/1998_Hyundai_Coupe_%28RD%29_FX_coupe_%282015-08-07%29_02.jpg) informed the wrap of the lenses. The angular clear reverse and indicator insert sits above a red lower lens with a red outboard tip. The fascia has recessed cooling cores. The bonnet vents use dark, surface-mounted openings with raised lips. The wing, front and rear bumper groups follow the game's existing damage system.

[World Rally Collection's Evo 2 images](https://j-a-d.ocnk.net/data/j-a-d/product/item/1129057081509_5.jpg) show the four-lamp pod, side view, red tail and cabin. The red, white and blue graphics use the game's fictional marque. The two small bumper lamps are an optional night fit. Their exact mounts, the wing section, arch curvature, panel depths and trim are reconstructions. No complete factory surface model or cockpit dimension sheet was available.

## Cabin and controls

![Driver display, centre stack, co-driver panel, wheel and cutaway showing both levers](cockpit.jpg)

The [Evo 2 onboard view](https://www.youtube.com/watch?v=mGGGCEYu_Mk) shows the left-hand driving position, three-spoke wheel, digital instrumentation, central trip unit and co-driver equipment. The [base dashboard](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=18) provides the underlying shape. The road car pictured there is right-hand drive. An [earlier competition cabin](https://mercadoracing.com/hyundai-coupe-kit-car-250-cv-evo-1-ad-365424) provides a secondary reference for the perforated spokes and footwell.

The LCD and shift lamps use the live instrument system. The trip unit, co-driver intercom and switch faces are visual details. Separate bones drive the sequential selector and hydraulic handbrake. The three pedal offsets, lever lengths and grip positions are estimated to fit the animated crew.

## Profile check

![Build 143 and 144 side views aligned on the wheel centres with a 24-point reference line](profile.png)

The [1999 Tiburon FX sheet](https://www.ebay.com/itm/200849542588) supplies a side view of the underlying RD roof and glass. The [scan](https://i.ebayimg.com/images/g/ZOUAAOxyyghQ7hbx/s-l1600.jpg) is 1,600 × 1,101 pixels. In the crop starting at (50, 542), the front hub is at (1,059, 361) and the rear hub at (274, 357). The horizontal scale is 2,475 mm over 785 pixels. The vertical scale is 1,003 mm from the 310 mm hub to the roof over 324 pixels. Each sample uses the interpolated hub line.

The check intersects the actual shell and glass triangles at 24 stations, excluding the wing, aerial and scoop. Mean absolute vertical difference fell from 27.96 to 3.63 mm at model scale. The largest difference fell from 67 to 9 mm. The same points informed the fit. This measures agreement with a scaled road-car image. Perspective, pixel selection and the kit's suspension setting limit the accuracy of any real-world inference.

## Verification

| Version and detail | Exterior triangles | Cabin triangles | WebGL calls | Total triangles including crew and running gear |
| --- | ---: | ---: | ---: | ---: |
| 143 High | 8,963 | 1,880 | 7 | 26,037 |
| 144 High | 11,977 | 1,845 | 7 | 28,944 |
| 144 High with night kit | 12,793 | 1,845 | 7 | 29,760 |
| 143 Very Low | 7,436 | 1,140 | 6 | 20,446 |
| 144 Very Low | 10,119 | 1,255 | 6 | 23,190 |

Build 144 stays under the 12,243-triangle daylight exterior limit for this car. The optional night equipment adds 816 triangles. The older advisory target of 5,600 body and cabin triangles and four draw calls is still exceeded. The open floor under the engine leaves 21 shell boundary edges on High and 19 on Very Low. There were no collapsed triangles, non-manifold shell edges or winding conflicts.

All 178 tests passed. All 54 cars rendered on High. All eight F2 cars passed Very Low rendering and door damage checks. The 53 other High reports and seven other Very Low reports matched Build 143. All 30 Pavane landmarks passed the geometry checks. Some of those landmarks are design estimates. The test suite also checks the mirror symmetry and area of the lamp partitions, aperture dimensions, and the separate reverse and indicator regions.

The motion run checked 130 wiper assemblies on 54 cars. The Pavane blades sweep 87° and 99°. A pixel test exercised dipped and main beams, both bumper lights, all four auxiliary lights and the independent brake and reversing regions. The clear indicators stayed passive.

The standalone file started with the Pavane selected in Chromium on SwiftShader at Very Low. During concurrent runs, desktop WebGL 2 and emulated touch WebGL 1 lost 0.029 and 0.125 seconds of simulation respectively. Both isolated eight-second runs reported zero lost simulation time. The isolated desktop run rendered 150 frames and the touch run 157. These are software renderer checks. Physical phones, Safari and sustained hardware frame rates remain untested.

Run `npm run verify` and start the game server before the browser checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=pavane_2s --render --bodywork --night
PAVANE_LIGHTS=/tmp/pavane-lights.jpg node tools/motion.cjs --software
```
