# WRC · Cars 25–32 before remodeling

[Fleet review](README.md) · [30 landmarks per car](wrc.json) · [Performance baseline](fleet.json) · [Full comparison image](WRC.jpg)

[![Eight stock WRC models shown from the front quarter, side and rear quarter](WRC.jpg)](WRC.jpg)

Start with **25 Vireo 4T**. Its bumper extensions, short wheelbase and five-speed lever make a useful first comparison. Then check **28 Acrobat 4T**, the largest WRC rig at 28,499 visible triangles and 351 shell boundary edges.

Each car name opens a sheet with six exterior angles, two detail views and three cockpit views rendered in the game. The reference links come from the [existing project index](../round106/reference.json). Confirm the season and event configuration before using them for measurements.

| Model sheet | Game ID | Working reference | Wheelbase mm | High exterior | Very Low exterior | High visible | Edges |
|---|---|---|---:|---:|---:|---:|---:|
| [25 · Vireo 4T](vireo_4t.jpg) | `vireo_4t` | [Peugeot 206 WRC](https://juwra.com/peugeot_206wrc_2002.html) | 2,468 | 11,685 | 9,639 | 26,985 | 300 |
| [26 · Quintel 4T](quintel_4t.jpg) | `quintel_4t` | [Citroën Xsara WRC](https://mail.juwra.com/citroen_xsara_wrc.html) | 2,555 | 11,699 | 9,623 | 27,049 | 320 |
| [27 · Brenik 4T](brenik_4t.jpg) | `brenik_4t` | [Ford Focus WRC 2000](https://www.juwra.com/ford_focus_wrc00.html) | 2,615 | 11,893 | 9,305 | 27,047 | 296 |
| [28 · Acrobat 4T](acrobat_4t.jpg) | `acrobat_4t` | [Subaru Impreza WRC 2006](https://mail.juwra.com/subaru_impreza_wrc2006.html) | 2,545 | 12,709 | 10,901 | 28,499 | 351 |
| [29 · Katana 4T](katana_4t.jpg) | `katana_4t` | [Mitsubishi Lancer WRC04](https://www.juwra.com/mitsubishi_lancer_wrc04.html) | 2,600 | 11,019 | 9,265 | 26,163 | 331 |
| [30 · Halvik 4T](halvik_4t.jpg) | `halvik_4t` | [Škoda Fabia WRC](https://www.juwra.com/skoda_recognition_guide.html) | 2,462 | 10,557 | 9,043 | 26,059 | 299 |
| [31 · Caspen 4T](caspen_4t.jpg) | `caspen_4t` | [Citroën C4 WRC](https://en.wikipedia.org/wiki/Citro%C3%ABn_C4_WRC) | 2,608 | 10,462 | 8,988 | 25,322 | 313 |
| [32 · Pellam 4T](pellam_4t.jpg) | `pellam_4t` | [Hyundai Accent WRC](https://www.juwra.com/hyundai_accent_wrc2.html) | 2,440 | 10,995 | 9,437 | 25,699 | 322 |

## What to verify first

The controls column describes the **current game setup**. Compare each car against period cockpit photos, including the co-driver side and footwell. Check related Group A cars separately after changing shared components.

| Car | Controls | First comparison |
|---|---|---|
| Vireo | 5-speed lever | Match the extended bumpers to the 4,005 mm length and 2,468 mm wheelbase. Check the grille opening, swept lights, bonnet vents and wing feet. |
| Quintel | 6-speed lever | Trace the long front doors and rear quarter glass. Compare the nose curvature, hatch pitch and roof spoiler supports. |
| Brenik | 6-speed paddles | Keep the three-door body. Check the 2000 front opening, arch shoulders, rear pillars and tall corner lamps. |
| Acrobat | 6-speed paddles | Check the 2006 nose, bonnet scoop, saloon rear deck, wing and flat-four layout. Keep the Group A `acrobat_2t` independent. |
| Katana | 5-speed lever | Check the WRC04 overhangs, wing location, tail lamps and mechanical differential layout separately from `katana_evo`. |
| Halvik | 6-speed paddles | Verify rear door cuts, tall roof, short overhangs, vertical tail lamps and wing mounts. |
| Caspen | 6-speed paddles | Check the roof arc, rear glazing split, hatch edge, wing and paddle position. |
| Pellam | 6-speed lever | Match both overhangs to the short axle spacing. Check the bonnet and lamp profiles, hatch shape and rear spoiler supports. |

## Evidence and gaps

- **Dimensions.** The browser compared 240 landmarks against the game's targets. All met its 2% tolerance. The largest reported deviation was 0.89%. Existing source flags label 69 as published, 19 as estimates and 152 as design choices. The flags include derived widths. These checks measure consistency with the game data. Historical accuracy still requires independent drawings and photographs.
- **Lighting.** Every WRC rig registers two headlamps, two front fog lamps, two tails, one rear fog lamp and one reversing lamp. The night build adds no auxiliary pods on these eight cars. Verify event-specific lamp fitment before modeling new brackets or lenses.
- **Cockpit and drivetrain.** All eight use the shared cabin configuration. Six use the same estimated six-speed ratios. Resolve the gear set, selector, handbrake, pedals, instruments and cage per car. Check engine orientation, induction, cooling, gearbox, differentials and exhaust routing together before adding inspection views.
- **Geometry.** All 10,444 previously unregistered WRC triangles now have part ranges. All eight rigs take seven near-camera draws on High and six on Very Low. Each exceeds the original 6,200 authored triangles and four calls. Keep costs visible as the details change.

## Where to work

In [index.html](../../index.html), start with `CARS_WRC` and `wrcSpec` for vehicle data and `WRC_LANDMARKS` for dimensions. The latter supplies wheelbase, track, length and width to physics as well as the model. Review handling effects before editing those dimensions. `WRC_SHAPE` defines the body sections, `WRC_STYLE` supplies model details and `WRC_COCKPIT` configures the cabin. `wrcDesign` combines them for `WRCCarFactory`.

Use the [fleet setup](README.md#repeat-the-checks) and run the desired pass. Keep body and cabin output in different folders because both use the car ID as the filename. The checked-in sheets stack the two renders vertically.

```sh
REPORT=vireo.json node tools/models.cjs --software --render --wrc --car=vireo_4t
node tools/compare-models.cjs high vireo.json 117
REPORT=wrc.json node tools/models.cjs --software --render --wrc
LEVEL=vlow REPORT=wrc-low.json node tools/models.cjs --software --render --wrc
REPORT=wrc-night.json node tools/models.cjs --software --render --wrc --night
GALLERY_DIR=review/overview node tools/models.cjs --software --wrc
GALLERY_DIR=review/body node tools/models.cjs --software --wrc --bodywork
GALLERY_DIR=review/cabin node tools/models.cjs --software --wrc --cabin
```

Detailed powertrain and plumbing close-ups remain available for Groups A and B. The tool rejects those options for WRC until the corresponding assemblies exist.
