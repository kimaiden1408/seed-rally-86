# Quintel 2.0 · Xsara Kit Car side profile

Build 142 · F2 Kit Cars · Car 19 · 1999 Catalunya configuration

[Five camera comparisons](comparison.jpg) · [Exterior](body.jpg) · [Night equipment](night.jpg) · [Cockpit](cockpit.jpg) · [Measurements](measurements.json)

![Side views of both builds aligned on their axles. The turquoise line follows the Kit Car photograph.](profile.png)

## Body changes

Build 141 had a high, domed roof and a low leading edge on the bonnet. A landmark check passed because it tested the model against its own target height. The new check also compares the generated body and glass against an external side photograph.

- The estimated tarmac roof height drops from 1,391 to 1,305 mm. The peak moves forward, the roof stays flatter over the doors and the rear screen curves down into a shorter hatch.
- The cowl and windscreen header move forward. The bonnet has a fuller nose. The headlamp corners, mirrors, wipers and window seals follow those surfaces.
- The door frame and rear side glass follow the lower crown. The rear arch sits closer to the tyre. The wing sits farther aft on its supports. The bumpers and exhaust follow the revised body.
- The name, competition graphics and race number remain fictional. The changes leave the vehicle physics and the separate Quintel 4T intact.

## Reference and scale

The [FIA A-5583 form](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=2) gives the 4,175 mm length, 860 mm front overhang, 2,555 mm wheelbase and 760 mm rear overhang. The [Kit Car extension](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=27) gives the body widths of 1,848 mm at the front axle and 1,855 mm at the rear. These dimensions stay fixed. [Previous reference notes](../round141/README.md) cover the wing and cooling openings.

I used the upper view of the [Kit Car and T4 comparison](https://www.wrcwings.tech/wp-content/uploads/2021/12/KC-vs-T4-letters.jpg) photographed by Eric Claude Pierre and published by [WRCWings](https://www.wrcwings.tech/2021/12/28/aero-evolution-of-the-citroen-xsara-from-the-kit-car-to-the-t4-wrc/). The white development car provides a clear side view. The [Catalunya gallery](https://www.lasexta.com/motor/competicion/rally-catalunya-1999-philippe-bugalski-historica-victoria-citroen-xsara-kit-car_201910235db0b70b0cf2c289dbc2df97.html) and [DirtFish photographs](https://dirtfish.com/rally/wrc/remembering-philippe-bugalski-citroens-original-wrc-hero/) provide competition views.

With the 1,418-pixel image facing left, the front and rear hubs are approximately (349, 403) and (1187, 403). The wheelbase sets a scale of 2,555 / 838 mm per pixel. The browser check projects the uppermost shell and glass triangle edges at 19 positions from 607 mm ahead of the front axle to 2,900 mm behind it. Heights are relative to the hubs. The trace excludes aerials, roof scoop, wing and trim.

| Absolute vertical gap to the same 19 photo samples | Build 141 | Build 142 |
| --- | ---: | ---: |
| Mean at model scale | 39.37 mm | 5.47 mm |
| Largest at model scale | 91 mm | 19 mm |

The comparison measures how closely the model follows the photograph used to shape it. Perspective, development car setup, tyre radius and manual point selection limit the accuracy. Roof height and panel curvature remain estimates. The browser check flags a mean over 15 mm or a single gap over 32 mm to prevent regressions. These thresholds are specific to this reference.

## Browser verification

| Configuration | Exterior triangles | Cabin triangles | Car draw calls | Triangles including crew and running gear |
| --- | ---: | ---: | ---: | ---: |
| 141 High | 10,490 | 1,852 | 7 | 26,960 |
| 142 High | 10,657 | 1,860 | 7 | 27,031 |
| 142 High with night lamps | 11,505 | 1,860 | 7 | 27,879 |
| 141 Very Low | 8,138 | 1,492 | 6 | 21,570 |
| 142 Very Low | 8,357 | 1,500 | 6 | 21,657 |

The daylight exterior adds 167 triangles on High and 219 on Very Low. Draw calls are unchanged. Both configurations still exceed the older advisory targets of 5,600 combined exterior and cabin triangles and four draws. The underfloor opening retains 21 boundary edges on High and 23 on Very Low. The shell checks found no non-manifold edges or winding conflicts. No collapsed triangles were reported.

All 172 tests passed. The High run covered all 54 models. The Very Low and damage runs covered all eight F2 cars. The other 53 High reports and seven Very Low reports match Build 141. All 30 Quintel landmarks and the profile check passed on High, Very Low and with night lamps. The motion check covered 130 wiper assemblies. The Quintel blades swept 82° and 102° with simulated gaps of 2.4–9.6 mm and 2.4–8.3 mm.

The standalone file started on the Quintel and logged zero lost simulation seconds on desktop WebGL 2 and touch-emulated WebGL 1. Both used Chromium with SwiftShader. Physical phone frame rates remain unmeasured.

Run `npm run verify` in the repository. With a local server running, repeat the browser checks with these commands.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=quintel_20 --render --bodywork --night
node tools/motion.cjs --software
```
