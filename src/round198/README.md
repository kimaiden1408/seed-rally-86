# Ketch 30 · Build 198

[Download the 28-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ketch-198/src/round198/Seed-Rally-86-198-Ketch-Views.html) · [Download Solo 198](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ketch-198/src/round198/Seed-Rally-86-198-Ketch-Solo.html) · [All builds](../../README.md)

Open either downloaded HTML file in a browser. In the comparison, press **B** to switch between Builds 197 and 198 at the same angle. Use the arrow keys to change views, drag to orbit, scroll to zoom and press **0** to reset the camera. The car and viewer work offline. **Open reference** loads a drawing or photograph online.

[![Interactive Ketch 30 comparison](viewer.png)](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ketch-198/src/round198/Seed-Rally-86-198-Ketch-Views.html)

## The reference car

The exterior follows the **Porsche 911 SC Group 4** driven by Walter Röhrl and Christian Geistdörfer at Sanremo in 1981. The [Sanremo history](https://www.stuttcars.com/porsche-911-sc-san-reno/) explains the car’s one-event competition history and later appearance in Tasmania. Build 197 used the 1974 Carrera RS 3.0 listed in the earlier game catalogue. That version remains available in the comparison.

- The [1979 SC coupe elevation](https://getoutlines.com/blueprints/9234/1979-porsche-911-sc-coupe-blueprints) sets the positions of the roof, glazing and pillars. The [1978 SC Rally drawing](https://model-copy.info/product_info.php?language=en&products_id=44855) gives a second outline and plan view. These are public drawing previews. The event photographs take precedence for the rally equipment.
- [Sanremo side](https://www.rallylife.cz/wp-content/uploads/2020/04/walter-rohrl-rallye-sanremo-1981.png), [gravel approach](https://motor.ru/thumb/908x0/filters:quality(75)/imgs/2024/06/27/23/6516294/e2887b23b676317c92696b85935c101367ea6e34.jpg), [front apron](https://cs9.pikabu.ru/post_img/2020/07/13/9/og_og_1594654198284530540.jpg) and [left side](https://motor.ru/thumb/908x0/filters:quality(75)/imgs/2024/06/27/23/6516293/c389c6520a60afba73f199f2697be1dc68c904f2.jpeg) show the flares, bumper, arch returns and competition colours. The [museum car](https://c8.alamy.com/comp/2M6HCB0/historic-racing-car-porsche-911-for-rally-group-4-by-almeras-freres-for-rally-san-remo-1981-by-driver-rally-world-champion-walter-roehrl-porsche-2M6HCB0.jpg) gives a closer view of the bonnet, polished lamp rings, bumper bellows and left mirror.
- The [later Targa Tasmania car](https://img.carswp.com/porsche/911-sc/wallpapers_porsche_911-sc_1981_1.jpg) shows the right side and roof aerial. The [rear three-quarter view](https://images.classicdriver.com/sites/default/files/cars_images/porsche_911_gr._4_2.jpg) is a [different Group 4 SC rebuilt for historic competition](https://www.classicdriver.com/en/car/porsche/911-g/1981/557067). It helps locate the single engine grille, rear glass, lamp ends and the base of the ducktail.

Ketch keeps number 47, its own lettering and a simplified red and navy stripe pattern. The night kit keeps the game’s four auxiliary lights and two fogs. Rim finishes, small fittings, decal placement and suspension travel vary between photos. The car uses the existing tyres, stance, physics and setup choices.

## Shape and dimensions

The bonnet slopes down between the round headlamps. The front panel has inset indicators, ribbed black bellows and two rectangular mesh ducts. The vent frames and swept B-pillars share vertices with the door glass. The rear quarter curves into the C-pillar above the riveted arch. The single-grille ducktail lifts with the engine lid, leaving the centre reflector and curved lamp housings fixed to the car.

| Model dimension | mm |
| --- | ---: |
| Wheelbase | 2,272 |
| Track, front / rear | 1,437 / 1,462 |
| Length between bumpers | 4,292 |
| Maximum body width | 1,778 |
| Roof height | 1,320 |
| Overhang, front / rear | 963 / 1,057 |

The game’s Group 4 dimensions exclude the mirror, aerial, exhaust and auxiliary lights. They set the scale for the model. Local contours are estimates from the references.

The side check aligns the front and rear axle centres with the 1979 coupe drawing at 980 pixels wide. The root mean square distance for 14 selected body and glass points is **4.18 pixels**. This compares shared profile features only. It cannot establish the exact dimensions of the Sanremo modifications.

Views 25–28 use perspective cameras estimated from 13–15 visible points per image. The fit includes camera roll for the tilted stage photo. The selected points have a root mean square projection distance of 7.1–16.3 pixels at image widths of 680–900 pixels. The viewer centres the model and adds space around the museum view. Perspective, tyre deflection and body roll limit the precision of these comparisons.

[Reference index](references198.json) · [Camera settings](cameras198.json) · [Photo measurements](calibration198.json)

## Before and after

| Angle | Build 197 | Build 198 |
| --- | --- | --- |
| Front three-quarter | [![Front three-quarter in 197](front197.jpg)](front197.jpg) | [![Front three-quarter in 198](front.jpg)](front.jpg) |
| Side elevation | [![Side elevation in 197](profile197.jpg)](profile197.jpg) | [![Side elevation in 198](profile.jpg)](profile.jpg) |
| Rear three-quarter | [![Rear three-quarter in 197](rear197.jpg)](rear197.jpg) | [![Rear three-quarter in 198](rear.jpg)](rear.jpg) |
| Front elevation | [![Front elevation in 197](nose197.jpg)](nose197.jpg) | [![Front elevation in 198](nose.jpg)](nose.jpg) |
| Rear elevation | [![Rear elevation in 197](tail197.jpg)](tail197.jpg) | [![Rear elevation in 198](tail.jpg)](tail.jpg) |
| Plan view | [![Plan view in 197](plan197.jpg)](plan197.jpg) | [![Plan view in 198](plan.jpg)](plan.jpg) |
| Quarter window | [![Quarter window in 197](quarter197.jpg)](quarter197.jpg) | [![Quarter window in 198](quarter.jpg)](quarter.jpg) |
| Engine lid | [![Engine lid in 197](spoiler197.jpg)](spoiler197.jpg) | [![Engine lid in 198](spoiler.jpg)](spoiler.jpg) |
| Night kit | [![Night kit in 197](lights197.jpg)](lights197.jpg) | [![Night kit in 198](lights.jpg)](lights.jpg) |
| Photo · Sanremo | [![Photo · Sanremo in 197](stage197.jpg)](stage197.jpg) | [![Photo · Sanremo in 198](stage.jpg)](stage.jpg) |

## Verification

Run the browser checks with Playwright and Chromium installed. Set `CHROMIUM_PATH` for a system Chromium installation.

```sh
node src/round198/check.cjs
```

- The [road audit](audit198.csv) covers 40 combinations of graphics quality, lighting and tyres at 32 headings each. The range is 4,045–4,700 triangles and four draw calls. The combined body and glass form a closed, outward-facing shell with zero boundary edges, non-manifold edges or winding conflicts.
- The [20 panel and impact cases](impact198.csv) cover both doors, both lids, the mirror, front and rear lamps, bumpers and rear exhaust impacts in daylight and at night.
- The Solo check starts a stage in Ketch 30 and accelerates under keyboard input. A separate comparison checked the day and night mesh positions and colours of Tasman 6R, Barque 21T and the viewer’s Build 197 model against the previous build.
- The repository suite has 170 passing tests and the same 15 failures as Build 197. One is the older car factory check in `tests/models.test.cjs`. Fourteen are historical specifications in `tests/specs128.test.cjs`.

[Model source](ketch198.js) · [Road checks](audit198.js) · [Visibility counts](bake198.txt) · [Panel checks](impact198.js) · [Browser checks](check.cjs) · [Mobile view](mobile.png)
