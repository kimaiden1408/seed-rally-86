# Corvid F2 · Renault Mégane Maxi

Build 138 · F2 Kit Cars · No. 18 · April 1997

[Compare builds 137 and 138](comparison.jpg) · [Daylight](body.jpg) · [Night equipment](night.jpg) · [Cockpit](cockpit.jpg) · [Mesh measurements](measurements.json)

![Corvid in eight views, including the front and rear lamps](body.jpg)

## Version and dimensions

This reconstruction follows the vented bonnet and rear wing on FIA form A-5548, extension 08/02 VK, effective 1 April 1997. The form supplies dimensioned component drawings and photographs. The contours between the measured points come from photographs. The game retains its Corvid identity and number 18, with simplified period colours and no sponsor lettering.

| Item | Model | Basis |
| --- | ---: | --- |
| Body length | 3,932 mm | Base homologation |
| Wheelbase | 2,469 mm | Base homologation |
| Front and rear overhangs | 840 / 623 mm | Base homologation |
| Body width at front and rear axles | 1,824 / 1,835 mm | Kit widths at the arches |
| Clear central intake | 615 × 160 mm | Front bumper drawing |
| Bonnet opening | 6.5 dm² | Plan area of the dark insert, calculated from the tapered sections |
| Wing span | 1,100 mm | Rear aerodynamic device drawing |
| Endplate envelope | 170 × 170 mm | Side view, distinct from the thinner aerofoil |
| Body height | 1,360 mm | Estimate |
| Front and rear track | 1,598 / 1,598 mm | Existing game setup, unverified |

## Body and lighting

The two-door shell has a curved roof, long doors, tapering rear side windows, raised rear shoulders and a separate boot. The single filler sits behind the right door. The model uses thin front spokes and broader six-spoke rear wheels, based on the different wheels in the kit photographs. The 18 front spokes are a visual estimate.

The bonnet has an offset mesh vent and a central nose between two small slatted grilles. The front bumper has a black lower lip, a recessed cooler, blanked intake ends, round louvred covers and corner brake ducts. Clear fluted lenses wrap over the front corners. Each rear housing carries a red round lens with a reversing strip and a smaller amber lens. The amber areas are passive. The two upright inserts beside the registration recess are separate from the active stop lamp.

The night setup swaps the covers for two lower lamps and adds four auxiliary lamps in a removable pod. Auxiliary placement is an approximation for the game's lighting modes. The bonnet insert represents an opening visually. It does not simulate cooling airflow.

![Night configuration under studio lighting](night.jpg)

## Cockpit

A curved hood covers the live instruments and the centre stack. The new fascia includes paired oval vent covers, toggles, three heater dials, a co-driver switch panel, an oval trip display and a tray. The alloy selector knob leans back from its mounting plate. The steering wheel, sequential shifter, hydraulic handbrake, pedals and twin wipers use the existing animation rigs. Cockpit switch faces and the passenger instruments are visual details. The seat and cage geometry use the game's existing parts. The driving physics and gearbox ratios are unchanged.

![Driver's view, instrument view and cutaway](cockpit.jpg)

## Reference record

| Source | Use |
| --- | --- |
| [FIA A-5548, p. 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=2) · [Kit widths, p. 22](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=22) | Axle spacing, overhangs and different front and rear arch widths. |
| [Kit photos, p. 68](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=68) · [Bumper, bonnet and wing drawings, p. 75](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=75) · [Options, p. 77](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=77) | Primary reference for this version. The earlier kit on [p. 29](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=29) has a different opening and shorter wing. |
| [Jean Ragnotti and the Maxi](https://delessencedansmesveines.com/2015/01/jeannot-et-la-renault-megane-maxi-kit-car-ca-va-remuer-videos/) · [Other exterior views](https://commons.wikimedia.org/wiki/Category:Renault_Maxi_M%C3%A9gane) | Period colours, bonnet lines, roof arc and stance. Paint and mirrors varied by event. |
| [Artcurial lot 67](https://www.artcurial.com/en/sales/6445/lots/67-a) · [Base dashboard, p. 18](https://historicdb.fia.com/sites/default/files/car_attachment/1601046601/homologation_form_number_5548_group_a.pdf#page=18) | The replica walkaround shows the face, rear lamps, boot, doors, wing, controls and co-driver instruments. Switch positions, lever reach and cabin colours remain estimates. |
| [Later competition example](https://www.mikadoracing.com/Annonce-2060449-RENAULT-MEGANE-MAXI-KIT-CAR.html) | Additional reference for body details across variants. |

## Browser checks

| Car configuration | Exterior triangles | Cabin triangles | Car draws | Triangles including crew and running gear |
| --- | ---: | ---: | ---: | ---: |
| 137 High | 8,038 | 1,892 | 7 | 24,274 |
| 138 High | 9,545 | 1,862 | 7 | 26,403 |
| 138 High, night equipment | 10,281 | 1,862 | 7 | 27,139 |
| 137 Very Low | 6,371 | 1,344 | 6 | 19,393 |
| 138 Very Low | 7,665 | 1,566 | 6 | 21,453 |

The project still flags the 5,600-triangle exterior plus cabin target and the four-draw target. Build 138 uses 11,407 exterior and cabin triangles on High and 9,231 on Very Low. The extra detail costs 1,507 exterior triangles on High without adding draw calls. Both levels have zero collapsed faces, non-manifold edges or winding conflicts in the model checks. The shell retains the intentional floor opening under the engine and gearbox. Its boundary counts remain 21 on High and 24 on Very Low.

All 164 automated tests passed. The High run covered all 54 cars. The other 53 reports matched Build 137. All eight F2 cars passed the Very Low and damage checks. The motion run checked 130 wiper assemblies. Corvid's two blades sweep through 86° and 101° with simulated clearance of 2.4–3.3 mm. The standalone file ran in Chromium with desktop WebGL 2 and touch-emulated WebGL 1. These are software-renderer checks. Physical phone frame rates remain unmeasured.

With Chromium available, run the following commands from the repository root. Start the local server in a separate terminal before the browser checks.

```sh
npm run verify
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=corvid_f2 --render --bodywork --night
node tools/motion.cjs --software
```
