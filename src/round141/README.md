# Quintel 2.0 · Citroën Xsara Kit Car

Build 141 · F2 Kit Cars · No. 19 · 1999 Rally Catalunya

[Compare builds 140 and 141](comparison.jpg) · [Exterior](body.jpg) · [Night equipment](night.jpg) · [Cockpit](cockpit.jpg) · [Measurements](measurements.json)

![Quintel 2.0 exterior before and after, from five fixed cameras](comparison.jpg)

## Exterior

The reference is the front-wheel-drive Xsara Kit Car driven by Philippe Bugalski and Jean-Paul Chiaroni at Catalunya in 1999. The game keeps the Quintel name, race number 19 and simplified graphics. The 1999 kit extension points back to the 1998 bodywork. The separate Quintel 4T model is unchanged.

- The lower bonnet curves into the longer windscreen. The paired cooling outlets follow the crown. Slimmer lamps sweep into the front wings above a lower grille, chrome bar and bumper lip. The radiator sits behind the rolled opening and ahead of the shell.
- The roof narrows at the screen and hatch. A rising quarter window follows the rear shoulder. The black surround stops at the glass and the door moulding breaks at the number panel. The mirror housings have a curved leading edge.
- The rear lamps wrap around the corners with a sloping smoked band. The shallow hatch recess has a separate handle lip. A dedicated rear bumper rises into the arches and wraps around the left exhaust. Only the bumper carries the cutout when damaged.
- The short wing has a constant aerofoil section, a raised trailing edge, tapered supports and painted endplate panels. The front and rear screen seals follow the curved glass. The two front wipers refit to the new windscreen.
- Engine, transmission, tyre and suspension settings are unchanged. The cockpit mesh fits the new glass and roof automatically.

## Dimensions and evidence

| Feature | Model dimensions in mm | Reference |
| --- | ---: | --- |
| Body length | 4,175 | [FIA A-5583, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=2) |
| Front overhang, wheelbase, rear overhang | 860 + 2,555 + 760 | Same sheet |
| Width at front and rear axles | 1,848 and 1,855 | [03/01 VK, p. 27](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=27) and [12/02 VK, p. 70](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=70) |
| Wing span, chord and endplate height | 1,095 × 167 × 167 | [Wing drawing, p. 35](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=35) |
| Radiator inlet | 780 × 120 | [Front openings, p. 39](https://historicdb.fia.com/sites/default/files/car_attachment/1601044801/homologation_form_number_5583_group_a.pdf#page=39) |
| Bonnet openings | Each 200 × 245 with 366.5 inner offset | Same sheet |

The [three-door production drawing](https://getoutlines.com/blueprints/16139/1997-citroen-xsara-3-door-hatchback-blueprints) provides the glazing and door proportions. The [Catalunya photographs](https://www.lasexta.com/motor/competicion/rally-catalunya-1999-philippe-bugalski-historica-victoria-citroen-xsara-kit-car_201910235db0b70b0cf2c289dbc2df97.html) and [WRCWings archive](https://www.wrcwings.tech/2021/12/28/aero-evolution-of-the-citroen-xsara-from-the-kit-car-to-the-t4-wrc/) show the competition profile, pillar colours, grille, wing and covered brake ducts. [Ourense 1999 views](https://rallyslotdecals.weebly.com/ref-rsd-205-citroeumln-xsara-kit-car---jesuacutes-puras---rally-ourense99.html) and [other rally entries](https://commons.wikimedia.org/wiki/Category:Citro%C3%ABn_Xsara_Kit_Car) show the lamp shapes and hatch hardware.

The panel curvature, glazing, lamp contours and optional night equipment are reconstructions. The game retains an estimated 1,391 mm roof height and 1,620 / 1,600 mm tracks. The 30 landmark checks include both published dimensions and modelling targets. Mirrors and aerials extend outside the body measurements.

## Browser checks

| Build and configuration | Exterior triangles | Cabin triangles | Car draw calls | Total triangles with crew and running gear |
| --- | ---: | ---: | ---: | ---: |
| 140 High | 10,608 | 1,860 | 7 | 27,142 |
| 141 High | 10,490 | 1,852 | 7 | 26,960 |
| 141 High with night lamps | 11,338 | 1,852 | 7 | 27,808 |
| 140 Very Low | 8,339 | 1,500 | 6 | 21,799 |
| 141 Very Low | 8,138 | 1,492 | 6 | 21,570 |

The wing uses two end sections. The straight portions of the bumper, seals and graphics use fewer subdivisions. The daylight exterior saves 118 triangles on High and 201 on Very Low. The car still exceeds the advisory targets of 5,600 combined exterior and cabin triangles and four draws. The shell has an intentional opening under the front drivetrain with 21 boundary edges on High and 23 on Very Low. No collapsed triangles, non-manifold edges or winding conflicts were found.

All 170 automated tests passed. All 54 High models rendered and the other 53 reports matched Build 140. All eight F2 cars passed the Very Low and damage checks. The other seven Very Low reports were unchanged. All 30 Quintel targets passed on High, Very Low and with the night pod fitted. The motion test covered 130 wiper assemblies across the 54 cars. The Quintel blades swept 80° and 102° with 2.4–4.8 mm simulated clearance.

The standalone game started on the Quintel in Chromium. The first desktop test lost 0.18 seconds of simulation during a concurrent software rendering run. The isolated WebGL 2 rerun and the touch-emulated WebGL 1 test both logged zero lost seconds. These checks used SwiftShader. Physical phone frame rates remain unmeasured.

Run `npm run verify` in the repository. Start a local server before running the browser checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=quintel_20 --render --bodywork --night
node tools/motion.cjs --software
```
