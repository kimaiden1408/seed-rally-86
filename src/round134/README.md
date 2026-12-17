# Halvik 4T · Škoda Fabia WRC 05

Choose **WRC → Halvik 4T**, car **30**. In cockpit view, shift up or down to see the two rings move along the steering column. On a night stage, main beam lights the four bonnet lamps. The front fog switch operates two low inserts.

[Exterior](exterior.jpg) · [Elevations](elevations.jpg) · [Interior](cockpit.jpg) · [Controls and boot](controls.jpg) · [Night kit](night.jpg) · [Lighting modes](lighting.jpg) · [Measurements](measurements.json)

![Build 133 and Build 134 in the same three cameras](comparison.jpg)

## Identifying the car

The [fleet reference](../round106/reference.json) specifies a Fabia WRC. The existing engine data, torque at 3,500 rpm and six-speed semi-automatic transmission fit the 2005 works version. The [FIA register](https://argent.fia.com/web/fia-public.nsf/AE47C231EEB9FF96C12572FB0055A0FF/%24FILE/Group_A_homologation.pdf#page=2) lists that version as **A 5663, extension 13/03 WR**. [Jani Paasonen at Rally Mexico](https://au.motorsport.com/wrc/news/rally-mexico-pre-event-press-conference-2005-03-12/1208901/) describes the revised front wings and rear bumper. The mechanical tune stays as it was in Build 133.

| Measurement | Build 134 | Basis |
|---|---:|---|
| Body length | 4,002 mm | [WRC 05 technical specifications](https://www.crash.net/wrc/feature/113888/1/skoda-fabia-wrc-05-technical-specifications) |
| Body width | 1,770 mm | Same specification, measured across the flares |
| Wheelbase | 2,462 mm | Same specification and factory drawing SP32_69 |
| Roof height | 1,429 mm | Existing project datum. [Auta5P](https://auta5p.eu/lang/en/katalog/auto.php?idf=Skoda-Fabia-WRC-05-14264) gives 1,440 mm. The setup behind that difference is unknown. |
| Overhangs, front and rear | 846 / 694 mm | Project estimates that sum to the length outside the wheelbase |
| Tracks, front and rear | 1,530 / 1,530 mm | Existing estimates |
| Rear wing and lower bridge spans | 1,312 / 1,252 mm | Photo fit |
| Front bumper aperture envelope | 844 × 285 mm | Photo fit across both openings and the divider |
| Bonnet outlets, outside to outside | 806 mm | Photo fit |

## Reference views

| Source | Features used |
|---|---|
| [Škoda technical programme 32, printed page 54](https://www.vag-technique.fr/ext_files/ssp/skoda/SSP_032_FABIA_-_Informations_techniques.pdf#page=53) | Factory side, front and rear drawings SP32_69–71. The five-door 6Y supplies the axle datum, door cuts, pillar positions and quarter glass. Its 3,960 × 1,646 mm road body has different bumpers and fenders. |
| [2005 launch specification](https://www.novinky.cz/clanek/auto-skoda-fabia-wrc-05-pred-mexickou-premierou-324382) · [JUWRA high front view](https://www.juwra.com/skoda_fabia_wrc05.html) | Variant, bonnet outlets, roof intake, stalks and white, green and red works scheme |
| [Janne Tuohino’s gallery](https://www.tuohino.com/gallery/) · [low front](https://www.tuohino.com/wp-content/uploads/kausi2005004.jpg) · [front three-quarter](https://www.tuohino.com/wp-content/uploads/kausi2005015.jpg) · [side](https://www.tuohino.com/wp-content/uploads/kausi2005018.jpg) | The 2005 bumper divider, dark cooling ducts, lower lip, arch clearances, swept side graphics and white wheels |
| [JUWRA comparison](https://www.juwra.com/skoda_recognition_guide.html) · [wing close-up](https://www.juwra.com/images/rec_guide/fabia_wrc05_rear_wing.jpg) | Curled ends, one support in the middle and four upper fences on the 2005 wing |
| [2005-spec McRae car](https://www.racecarsdirect.com/Advert/Details/140181/mcrae-skoda-fabia-wrc) · [rear corner](https://racecarsdirect.com/content/UserImages/140181/812287.jpg) · [driver controls](https://racecarsdirect.com/content/UserImages/140181/812288.jpg) | Rear apron, lights, tow recess, red and green rings, gear display and pedal faces |
| [Škoda archive](https://www.skoda-storyboard.com/en/press-releases/skoda-fabia-wrc-2003-paving-the-way-for-future-success/) · [grille](https://www.skoda-storyboard.com/en/211203-skoda-fabia-wrc-2003-9/) · [taillamp](https://www.skoda-storyboard.com/en/211203-skoda-fabia-wrc-2003-4/) · [console](https://www.skoda-storyboard.com/en/211203-skoda-fabia-wrc-2003-5/) | Earlier car, common lamp casings, bonnet locks, cage and instrument hoods |
| [Invelt walkaround](https://www.inveltcollection.com/skoda-fabia-wrc/p-107/) · [lamp pod](https://www.inveltcollection.com/UserFiles/Product/Image/1751874711untitled-5-of-6-3.jpg) · [rear](https://www.inveltcollection.com/UserFiles/Product/Image/1751874747foto-11.jpg) · [passenger side](https://www.inveltcollection.com/UserFiles/Product/Image/1751877997foto-19.jpg) | Stagger of the four removable lamps, hatch recess, spare restraints, handbrake, standby selector and trip computer |

I could verify the FIA listing and base-car drawings. I could not verify the complete 13/03 WR drawings or a works CAD surface. The lens depth grids, grille, aero sections and cockpit hardware are reconstructed from these views. The lettering uses the fictional Halvik identity and car number. All comparison sheets are rendered in the game. The source photographs stay on their original sites.

## Implementation

- The five-door shell uses separate side window outlines, front and rear pull handles, belt and sill lines, and two working front wipers. The grille has a rolled bright surround and 30 vertical blades. The hood has two outlets and catches.
- Both light sets wrap around the corners using clipped cells on depth grids. The rear units have two clear strips and red upper and lower chambers. The daytime brake ducts stay dark. The night fog inserts are a game adaptation to retain the fog control. I could verify the auxiliary pod in photographs, but could not confirm those two inserts on the 2005 works car.
- The dash combines the live game instrument with three molded hoods, a sloping switch bank, a navigator keypad and a strapped spare behind the cage. The standby selector, small displays and auxiliary dial are visual details. The three pedals, hydraulic handbrake and shift rings are animated. The 8 mm ring stroke and assignment of colors to shift directions are estimates.
- Halvik uses the existing body, trim, glass, cabin and lighting paths. Very Low reduces foil, arch, cooling fin, switch and crew detail. No external model or texture download is required.

## Browser verification

| Build and graphics | Exterior triangles | Cabin triangles | Whole car triangles | Base draws | Shell boundary edges |
|---|---:|---:|---:|---:|---:|
| 133 High | 10,557 | 620 | 26,059 | 7 | 299 |
| 133 Very Low | 9,043 | 340 | 21,889 | 6 | 299 |
| 134 High | 12,679 | 1,933 | 30,602 | 7 | 105 |
| 134 Very Low | 10,654 | 1,505 | 24,697 | 6 | 106 |
| 134 High, night | 13,479 | 1,933 | 31,402 | 7 | 105 |

The whole-car count includes crew, wheels and running gear. Light overlays are excluded from base draws. High adds 4,543 whole-car triangles and Very Low adds 2,808. Both preserve their previous base draw counts. The daytime exterior is below the Halvik reference ceiling of 14,031 triangles. The older general budget of 6,200 authored triangles and four draws is still exceeded. There are open shell edges, with zero non-manifold edges, winding conflicts or collapsed faces in these checks.

- All 30 landmark checks passed for the three configurations. These check the implemented targets, including the photo fits. The lens tests check left and right coverage, depth, cell separation and the angle of the lower clear strip.
- All 54 models passed High rendering. Compared with Build 133, the other 53 matched on mesh totals, render measurements, shell checks, issue lists and lamp lists. All eight WRC models passed Very Low rendering and damage tests.
- The control test measured about 8 mm of travel at each ring and 0.300 rad at the handbrake. Both rings and the brake returned to rest. The two front wipers swept 88° and 102°. The motion run checked 139 assemblies on 54 vehicles.
- All 137 automated tests passed. The solo build loaded car 30 from the local file. Desktop WebGL 2 completed 1,931 physics ticks in 8.05 simulation seconds on a repeat run. Touch emulation with WebGL 1 completed 1,944 in 8.10 simulation seconds. The tests checked driving, pausing and resuming. These are software-rendered Chromium checks using SwiftShader. No physical phone was benchmarked.

### Reproduce

Run `npm run verify` from the project root. Start the game server with `npm start`. With Playwright and Chromium installed, run these checks from a second terminal.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --wrc --render
node tools/models.cjs --software --wrc --damage
node tools/motion.cjs --software
GALLERY_DIR=review/day node tools/models.cjs --software --wrc --car=halvik_4t --render --bodywork
GALLERY_DIR=review/night node tools/models.cjs --software --wrc --car=halvik_4t --render --bodywork --night
GALLERY_DIR=review/cabin node tools/models.cjs --software --wrc --car=halvik_4t --render --cabin
```
