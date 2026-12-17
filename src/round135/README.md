# WRC · Build 135

Select **WRC** in the garage. Cars 25 to 32 now have individual bodywork and cockpits. The views below use the same camera, light rig and scale for all eight models. Click a car name in the table for its build notes or a reference car for its before and after views.

![All eight WRC cars rendered in Build 135](wrc.jpg)

| No. | Garage | Reference car | High exterior | Very Low exterior |
| ---: | --- | --- | ---: | ---: |
| 25 | [Vireo 4T](../round129/README.md) | [Peugeot 206 WRC](../round129/comparison.jpg) | 11,270 | 9,632 |
| 26 | [Quintel 4T](../round130/README.md) | [Citroën Xsara WRC](../round130/comparison.jpg) | 11,679 | 9,789 |
| 27 | [Brenik 4T](../round131/README.md) | [Ford Focus WRC 00](../round131/comparison.jpg) | 11,989 | 10,195 |
| 28 | [Acrobat 4T](../round132/README.md) | [Subaru Impreza WRC 06](../round132/comparison.jpg) | 12,825 | 11,237 |
| 29 | [Katana 4T](../round133/README.md) | [Mitsubishi Lancer WRC 04](../round133/comparison.jpg) | 13,482 | 11,278 |
| 30 | [Halvik 4T](../round134/README.md) | [Škoda Fabia WRC 05](../round134/comparison.jpg) | 12,679 | 10,654 |
| 31 | [Caspen 4T](#31--caspen-4t) | [Citroën C4 WRC](caspen/comparison.jpg) | 12,745 | 10,264 |
| 32 | [Pellam 4T](#32--pellam-4t) | [Hyundai Accent WRC3](pellam/comparison.jpg) | 13,236 | 10,904 |

Counts are daytime exterior triangles. The final two cars share the body renderer, recessed cooler construction, door hardware, number plates and stroke lettering. Neither adds an external model, texture or render pass. The new parts use the existing light, crew and damage systems.

## 31 · Caspen 4T

[Exterior](caspen/exterior.jpg) · [Front and rear](caspen/elevations.jpg) · [Cockpit](caspen/cockpit.jpg) · [Controls](caspen/controls.jpg) · [Night kit](caspen/night.jpg) · [Lighting](caspen/lighting.jpg) · [Measurements](caspen/measurements.json)

![Caspen before and after](caspen/comparison.jpg)

The target is the red and white 2008 Monte Carlo C4. The body retains its forward quarter glass, long door and upswept rear quarter. The new nose carries paired bright grille blades, curved multi-cell optics, two bonnet outlets, recessed coolers and brake ducts. The rear has a clear vertical pane beneath the sloping glass, tapered light towers, a high brake light and two bowed wing elements. The single tailpipe exits on the right.

The driver pulls the right-hand carbon paddle to shift up and pushes it to shift down. The model moves the same paddle about 13 mm in each direction. Look for the four steering-wheel rotaries, yellow handbrake grip, low navigator display and switch panel. The small display graphics and switch bank are decorative. The game instrument remains live.

| Evidence | Use |
| --- | --- |
| [2008 C4 WRC five-view drawing](https://getoutlines.com/blueprints/24150/2008-citroen-c4-wrc-tag-blueprints) | Body proportions, wing separation, extraction slots and paint placement |
| [Citroën Origins photo collection](https://www.citroenorigins.kr/en/cars/c4-wrc) | Lamp surrounds, grille blades, rear glass, wheel controls and switchgear. Some close-ups show later paint schemes |
| [Girardo Monte Carlo car](https://girardo.com/features/reliving-loeb-s-monte-carlo-magic-with-our-title-winning-citroen-c4-wrc/) | Event and works specification |
| [Automotive Daily driving account](https://www.autodaily.com.au/driving-the-citroen-c4-wrc/) | Right-side push-pull action, handbrake grip and cockpit layout |
| [JUWRA dimensions](https://www.juwra.com/citroen_c4_wrc.html) | Length 4,274 mm, width 1,800 mm and wheelbase 2,608 mm |

The project retains its estimated 1,400 mm roof height. Track remains 1,585 mm at both ends to keep the existing gravel tyres inside the arches. The reference lists 1,598 mm. The hatch check uses the sloping glass for the 71° design angle. A separate test checks the area and threshold of the upright pane.

## 32 · Pellam 4T

[Exterior](pellam/exterior.jpg) · [Front and rear](pellam/elevations.jpg) · [Cockpit](pellam/cockpit.jpg) · [Controls](pellam/controls.jpg) · [Night kit](pellam/night.jpg) · [Lighting](pellam/lighting.jpg) · [Measurements](pellam/measurements.json)

![Pellam before and after](pellam/comparison.jpg)

The target is the 2002 Accent WRC3 represented by X22 HMC. The short rear deck carries two green blades between scalloped endplates. The revised bumper has stacked mesh openings, a thin separator, fog covers, relief vents and a tow loop. Four banks of bonnet louvres sit ahead of the scuttle feed. The rear light band rises into the quarter panel. The exhaust sits to the right of the raised rear floor.

The sequential lever is above, ahead of and closer to the driver than the separate hydraulic handbrake. Both animate along with the three pedals. The hatch compartment includes a spare, console bag, crossbar, diagonal braces, damper towers and two reservoirs.

| Evidence | Use |
| --- | --- |
| [Invelt X22 HMC gallery](https://www.inveltcollection.com/hyundai-accent-wrc/p-108/) | Both profiles, front, rear, corner views, gates, wheels, lamps, boot hardware and paint |
| [WRCWings development history](https://www.wrcwings.tech/2020/04/12/hyundai-accent-wrc-aerodynamics/) | Separates WRC3 cooling and bonnet changes from earlier cars |
| [JUWRA recognition guide](https://www.juwra.com/hyundai_recognition_guide.html) | Cross-check of the bumper and bonnet generation |
| [Earlier Accent cutaway and photo set](https://www.planetcarsz.com/carros/hyundai-accent-wrc-2001) | General three-door shell, seating and cage context |
| [JUWRA dimensions](https://www.juwra.com/hyundai_accent_wrc3.html) | Length 4,200 mm, width 1,770 mm, height 1,332 mm, wheelbase 2,440 mm and both tracks 1,550 mm |

No dimensioned WRC3 factory body or cockpit drawings were verified. The model uses the project's existing window tracings, the listed dimensions, and the photo elevations. The fascia, switches, pedal spacing, lever pivots and handbrake travel are estimates. Neither car has a surveyed surface model. Both retain the game's names, numbers, tyre sets and simplified sponsor graphics. The night pods represent a playable lighting configuration. This pass keeps the existing powertrain, suspension and tyre parameters.

## Verification

| Car | Build | Detail | Exterior | Cabin | Whole car | Base draws | Shell boundary edges |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| Caspen | 134 | High | 10,462 | 596 | 25,322 | 7 | 313 |
| Caspen | 135 | High | 12,745 | 2,094 | 30,905 | 7 | 103 |
| Caspen | 134 | Very Low | 8,988 | 316 | 21,192 | 6 | 313 |
| Caspen | 135 | Very Low | 10,264 | 1,522 | 24,208 | 6 | 102 |
| Caspen | 135 | Night High | 13,545 | 2,094 | 31,705 | 7 | 103 |
| Pellam | 134 | High | 10,995 | 648 | 25,699 | 7 | 322 |
| Pellam | 135 | High | 13,236 | 2,272 | 30,694 | 7 | 102 |
| Pellam | 134 | Very Low | 9,437 | 356 | 21,397 | 6 | 322 |
| Pellam | 135 | Very Low | 10,904 | 1,932 | 24,724 | 6 | 102 |
| Pellam | 135 | Night High | 14,068 | 2,272 | 31,526 | 7 | 102 |

The whole-car count includes the crew, wheels and running gear. Base draws exclude light overlays. The shell check still records open edges. Both cars have separate glass and body pieces and remain unsuitable for watertight solid export. No non-manifold shell edges, winding conflicts or collapsed triangles were reported. Each car passed 30 project landmarks in all three configurations. This verifies the mesh against the design targets, which include estimated values.

- All 143 automated tests passed. All 54 models rendered on High. The other 52 matched Build 134 in exterior and authored triangle counts, render measurements, shell checks, issues and lamp lists.
- All eight WRC cars passed Very Low rendering and damage checks. Both new models passed the day and night checks for their circuits and removable lighting equipment. Two front wipers sweep 88° and 102° on each car. The motion suite checked 137 assemblies across 54 models.
- Chromium ran the standalone game on the desktop WebGL 2 path with Caspen and the emulated touch WebGL 1 path with Pellam. These runs use SwiftShader. They verify function and cannot establish frame rates on physical mobile GPUs.

Run `npm run verify` from the project root, then start the game server with `npm start`. With Chromium and Playwright installed, the following checks run from a second terminal.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --wrc --render
node tools/models.cjs --software --wrc --damage
node tools/motion.cjs --software
for car in caspen_4t pellam_4t
do
  GALLERY_DIR=review/day node tools/models.cjs --software --wrc --car="$car" --render --bodywork
  GALLERY_DIR=review/night node tools/models.cjs --software --wrc --car="$car" --render --bodywork --night
  GALLERY_DIR=review/cabin node tools/models.cjs --software --wrc --car="$car" --render --cabin
done
```
