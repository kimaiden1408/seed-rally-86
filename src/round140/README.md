# Corvid F2 · Renault Mégane Maxi

Build 140 · Exterior revision · F2 Kit Cars · No. 18

[Compare builds 139 and 140](comparison.jpg) · [Exterior](body.jpg) · [Night lamps](night.jpg) · [Driver sight line](cockpit.jpg) · [Measurements](measurements.json)

![Corvid exterior comparison, with Build 139 on the left and Build 140 on the right](comparison.jpg)

## Bodywork

The reference is the two-door 1997 Mégane Maxi, with the vented bonnet from FIA extension 08/02 VK. The existing engine, gearbox, suspension, wheelbase and control settings carry over. The cabin still fits to the roof and glazing, so its generated mesh changes slightly with the shell.

- The roof now curves over a longer cabin. The front door glass has a rounded trailing corner, with an independent seal for the rear quarter glass. A blue B-pillar separates the two. The drawn quarter glass spans 540 mm longitudinally, up from 474 mm.
- The front bumper has a rolled cooler opening, painted fog covers, smaller recessed brake ducts and a raised plate. A narrow dark gap separates it from the new headlamp ledges. The clear lenses wrap around the wings. The slats and central diamond follow the bonnet.
- The shoulders rise towards the boot. The rear lamps have smaller circular red chambers with separate amber lenses. Both discs stay inside their housings across the curved grid. The plate, vertical inserts, stop light, pin catches and lower boot seam sit above a shallower bumper. The tailpipe now exits beneath the cover on the left.
- The high-mounted rear blade has revised supports and endplates. The lower wing edge clears the boot. A blue windscreen strip, yellow mirrors and curved side graphics follow period photographs. The car retains the Corvid name, number 18 and simplified graphics.

## Dimensions and sources

| Geometry | Model | Evidence |
| --- | ---: | --- |
| Length and wheelbase | 3,932 and 2,469 mm | [FIA A-5548, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=2) |
| Front and rear overhangs | 840 and 623 mm | Same sheet |
| Arch widths at front and rear axles | 1,824 and 1,835 mm | [First kit extension, p. 22](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=22) |
| Front and rear three-quarter shape | April 1997 | [08/02 VK photographs, p. 68](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=68) |
| Central inlet between blanked ends | 615 × 160 mm | [Dimensioned parts, p. 75](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=75) |
| Bonnet insert plan area | 65,000 mm² | Same sheet, modelled in tapered sections |
| Wing span and endplate envelope | 1,100 mm and 170 × 170 mm | Same sheet and [kit options, p. 77](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=77) |

[Tour de Corse photographs](https://rallyazores.blogspot.com/2011/05/tour-de-corse-1997-e-1998.html), [Confidential Renault](https://www.confidential-renault.fr/Categories/Rallye/Megane-Kit-Car) and [Diariomotor](https://www.diariomotor.com/competicion/noticia/renault-maxi-megane-kit-car/) informed the colour breaks, windscreen strip, plate and mirror placement. The [Artcurial replica walkaround](https://www.artcurial.com/en/sales/6445/lots/67-a) provides complementary side, front, rear, handle and boot views. It is a secondary reference. Race trim varied between events.

The panel curves, window outlines, lamp positions, 1,360 mm roof height, 1,598 mm tracks and optional night lamp layout are estimates. The FIA sheets establish the dimensions listed above. The 30 mesh checks also include design targets and do not certify the intervening surfaces.

## Browser checks

| Level | Exterior triangles | Cabin triangles | Car draws | Whole car triangles |
| --- | ---: | ---: | ---: | ---: |
| 139 High | 9,545 | 1,862 | 7 | 26,403 |
| 140 High | 10,675 | 1,870 | 7 | 27,381 |
| 140 High with night lamps | 11,415 | 1,870 | 7 | 28,121 |
| 139 Very Low | 7,665 | 1,566 | 6 | 21,453 |
| 140 Very Low | 8,186 | 1,574 | 6 | 21,822 |

The daylight mesh fits the Corvid regression limit of 10,866 exterior triangles. Both detail levels still exceed the project advisory targets of 5,600 combined exterior and cabin triangles and four car draws. The shell has no winding conflicts, collapsed triangles or non-manifold edges. The open floor below the powertrain leaves 21 boundary edges on High and 23 on Very Low.

All 168 automated tests passed. All 54 High models rendered. The other 53 reports were unchanged from Build 139. All eight F2 cars passed damage and Very Low checks. The other seven Very Low reports matched the previous build. Both Corvid wipers were checked on the revised glass with 2.4–3.9 mm simulated clearance. The motion run covered 130 assemblies across 54 cars.

The standalone build passed Chromium driving and pause checks with desktop WebGL 2 and touch-emulated WebGL 1. One desktop run alongside the other software renderers lost 0.12 seconds of simulation in eight seconds. The isolated rerun and touch check lost none. These are SwiftShader results. Physical phone performance remains unmeasured.

Run `npm run verify` in the repository. With the local server running, use the following checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=corvid_f2 --render --bodywork --night
node tools/motion.cjs --software
```
