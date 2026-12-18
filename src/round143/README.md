# Sorrel VE · SEAT Ibiza Kit Car Evo 2

Build 143 · F2 Kit Cars · Car 20 · 1998 tarmac configuration

[Five views before and after](comparison.jpg) · [Side profile](profile.png) · [Bodywork](body.jpg) · [Cockpit](cockpit.jpg) · [Night equipment](night.jpg) · [Lighting test](lights.jpg) · [Measurements](measurements.json)

![Sorrel VE in the game, viewed from the front, side, back, above and both three-quarter angles](body.jpg)

## Reference car

The model follows the yellow Evo 2 in the [SEAT Históricos collection](https://www.seatcocheshistoricos.es/SEATHistoricos/en/1990/kitcarevo2.php). The [front](https://www.seatcocheshistoricos.es/SEATHistoricos/assets/ot115_ibiza_kit_car_eii_ibiza_kit_car_eii_front_265983_6fd0b1ac.jpg), [side](https://www.seatcocheshistoricos.es/SEATHistoricos/assets/ot115_ibiza_kit_car_eii_3_265982_6fd0b1ac.jpg), [rear](https://www.seatcocheshistoricos.es/SEATHistoricos/assets/ot115_ibiza_kit_car_eii_ibiza_kit_car_eii_reart_265985_6fd0b1ac.jpg), [wing detail](https://www.seatcocheshistoricos.es/SEATHistoricos/assets/dsc_5714_231028_6fd0b1ac.jpg) and [head-on view](https://www.seatcocheshistoricos.es/SEATHistoricos/assets/dsc_1520_230998_6fd0b1ac.jpg) give the main outlines. The game retains the Sorrel name, number 20 and simplified graphics.

| Feature | Model | Reference |
| --- | --- | --- |
| Body length × width × height | 3,869 × 1,763 × 1,369 mm | [SEAT E2 technical sheet](https://www.seatcocheshistoricos.es/SEATHistoricos/1990/kitcarevo2.php) |
| Wheelbase | 2,440 mm | SEAT and [FIA A-5517, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=2) |
| Tarmac wheels | 18-inch, eight pairs of spokes, four studs | SEAT technical sheet and studio side view |
| Front and rear arches | Rounded flares and rising shoulders | [12/02 VK, page 86](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=86) and [page 94](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=94) |
| Bumper | Two high slots, one central intake and two brake ducts | [Evo 2 opening diagram, page 93](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=93) |
| Wing | 1,000 mm span with 170 × 170 mm endplate envelope | [09/01 VK, page 77](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=77) and SEAT rear view |

The [1997 kit extension](https://historicdb.fia.com/sites/default/files/car_attachment/1601047801/homologation_form_number_5517_group_a.pdf#page=95) allows equipment from the earlier kit. I used its wing drawing as the starting point and shaped the blade, mounts and tips from the E2 photos. The E2 drawing leaves the rear device box blank. SEAT's published overall width is used across both axle flares. The front and rear overhang split of 838 and 591 mm, track widths, hatch angle, aperture edges and duct depths are estimates. The gameplay physics, drivetrain ratios and tyre settings are unchanged.

## Exterior and cabin

The bonnet rises earlier over the front wheels. A curved screen leads into a flatter roof, longer rear quarter windows and a short, steep hatch. The driver side of the bonnet has a tapered extractor with five longitudinal vanes. The nose has recessed cooling cores, separate intake returns, a shallow slatted grille, dark headlamp masks, round dual-beam reflectors and clear corner lenses. The red trim spans the tailgate above a recessed plate. Smoked upper lamps wrap around the corners. The curved rear valance has a left exhaust relief.

The [chassis 6 cockpit](https://images.collectingcars.com/072834/ibiza-kitcar-collectingcars-7027.jpg?q=75&w=3840) and [passenger-side view](https://mercadoracing.com/imagenes-anuncios/70/723664/seat-ibiza-kit-car_3.jpg) informed the cluster hood, live LCD, three-spoke wheel, twin vents, heater dials, switches, co-driver box and breaker bank. A tall sequential lever with a copper-coloured sleeve and a separate upright hydraulic handbrake follow the existing animation pivots. The pedal and control locations are photo estimates. Individual competition cars had different equipment. The night assembly uses [chassis 6 with four auxiliary lamps and two bumper lamps](https://images.collectingcars.com/072834/AT-89.jpg?q=95&w=1920).

## Profile check

![The turquoise trace follows 21 points on the SEAT side photograph](profile.png)

The side image was scaled to 1,800 pixels wide and cropped from (260, 323). The hub centres are approximately (298, 421) and (1196, 426) in the crop. The horizontal scale uses the 2,440 mm wheelbase. The vertical scale uses the 1,369 mm roof height minus the model's 310 mm hub height over 370 pixels. Each sample uses the local hub line to account for the slight tilt of the photograph.

The check intersects shell and glass triangles at 21 stations from 511 mm ahead of the front axle to 2,801 mm behind it. It excludes aerials, the roof scoop and wing. The average absolute vertical gap fell from 20.10 to 3.71 mm at model scale. The largest fell from 51 to 11 mm. The reference used for fitting is also used for this comparison. Camera perspective and point selection limit accuracy. The test guards against future shape changes with a mean limit of 12 mm and a peak limit of 26 mm.

## Verification

| Build and mode | Exterior triangles | Cabin triangles | Car draw calls | Total with crew and running gear |
| --- | ---: | ---: | ---: | ---: |
| 142 High | 7,734 | 1,686 | 7 | 24,580 |
| 143 High | 9,498 | 1,679 | 7 | 26,437 |
| 143 High with night kit | 10,418 | 1,679 | 7 | 27,357 |
| 142 Very Low | 6,155 | 1,020 | 6 | 19,253 |
| 143 Very Low | 7,762 | 1,185 | 6 | 21,071 |

Daylight geometry stays within the 9,578 exterior triangle regression limit. Both presets exceed the older advisory targets of 5,600 combined exterior and cabin triangles and four draws. The front underfloor opening has 21 shell boundary edges on High and 23 on Very Low. The mesh checks found no collapsed triangles, non-manifold edges or winding conflicts.

All 175 tests passed. All 54 High models rendered and the other 53 reports matched Build 142. All eight F2 cars passed the Very Low and damage checks. The other seven Very Low reports were unchanged. All 30 Sorrel landmarks passed in the daylight, cockpit, Very Low and night inspections. Testing covered both shift directions, three pedals and the handbrake. The motion run checked 130 wiper assemblies across 54 cars. The Sorrel blades swept 85° and 98° with simulated clearance of 2.4–8.3 mm.

The lamp test samples both beam regions, all six additional lamps, the corner lenses and the rear clusters through the game's light controls. Brake intensity exceeded tail intensity on both sides. The reversing sections lit independently.

The standalone file started on the Sorrel in Chromium with SwiftShader. The desktop WebGL 2 run lost 0.27 seconds of simulation during concurrent tests. An isolated desktop rerun and the touch-emulated WebGL 1 run logged zero lost time. No physical phone benchmark was performed.

Run `npm run verify` and start the local server before the browser checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=sorrel_ve --render --bodywork --night
IBIZA_LIGHTS=/tmp/ibiza-lights.jpg node tools/motion.cjs --software
```
