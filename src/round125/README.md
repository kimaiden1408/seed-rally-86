# Kaiser 3R · 1987 BMW M3 E30 Group A · Build 125

[Eight exterior views](exterior.jpg) · [Front and rear comparison](elevations.jpg) · [Night kit](night.jpg) · [Lamp switches](lighting.jpg) · [Wheels](wheels.jpg) · [Cockpit](cockpit.jpg) · [Controls](controls.jpg) · [Measurements](measurements.json)

![The same side and quarter views in Build 124 at left and Build 125 at right](comparison.jpg)

The Kaiser keeps its number 14 and game colours. The daylight front end follows the 1987 Tour de Corse car. White outer lamps and yellow inner main beams sit in a black slatted grille with two bright-edged centre openings. The bumper carries the indicators above the outer ducts. The game’s fog switch lights the recessed auxiliary lamps. The night kit adds four lamps on the bonnet.

The flares now have a round inner lip and a separate, nearly flat upper fold. Both levels of detail place the broadest section just ahead of the rear axle. A swept rear post connects the quarter window to the raised boot. A fixed bridge with two broad feet spans the lid. The upper row of each tail lamp has an inboard reversing light and an outboard amber lens. The lower row includes a passive reflector between two red sections. Twin outlets finish under the left corner of the valance.

## Dimensions

| Dimension in mm | Reference | High | Very Low |
|---|---:|---:|---:|
| Length | 4,355 | 4,355 | 4,355 |
| Wheelbase | 2,565.5 | 2,565.5 | 2,565.5 |
| Front overhang | 789.5 | 789.5 | 789.5 |
| Rear overhang | 1,000 | 1,000 | 1,000 |
| Width at front axle | 1,662 | 1,662 | 1,662 |
| Width 300 mm ahead of rear axle | 1,680 | 1,680 | 1,680 |
| Width at rear axle | 1,661 | 1,661 | 1,661 |
| Roof height, production datum | 1,370 | 1,370 | 1,370 |

[BMW’s FIA A-5327 form, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1662735601/homologation_form_number_5327_group_a.pdf#page=2) provides the first seven dimensions. The browser test intersects the generated flare triangles with three transverse planes and measures the overhangs from the wheel centres to the bumpers. The body measurements exclude mirrors, antenna, exhaust and auxiliary equipment. [BMW’s technical sheet, first column](https://www.ausmotive.com/downloads/BMW/M3-tech-specs-25yrs.pdf#page=1) supplies the roof height. Stage ride height varies with setup.

The shared car specification gains 10 mm in length and 0.5 mm in wheelbase. These dimensions also feed the simulation. Mass, engine output, gear ratios, differential settings and aerodynamic coefficients are unchanged.

## Reference choices

| Reference | Applied to the model |
|---|---|
| [Side and end elevations](https://i.pinimg.com/originals/d7/23/f6/d723f6ca74d8bdbc2b96edd18a7b0bfd.jpg) and [E30 outline](https://drive-my.com/wp-content/uploads/2014/10/images_2014-news_1988-BMW-M3-Evolution-E30.jpg) | Align the side silhouette on both axle centres. Check the bonnet slope, side glass, rear pillar, boot height and fixed wing. |
| [SPEEDWEEK, Tour de Corse 1987](https://www.speedweek.com/a/wrc/korsika-1987-einziger-bmw-sieg-in-der-fahrer-wm) and [Goodwood, rally photograph](https://www.goodwood.com/globalassets/.road--racing/race/historic/2017/may/otdi-1987/87_rally_15-1.jpg?rxy=0.5%2C0.5) | Check the front lighting colours, twin grille, apron openings, arches and tarmac stance. |
| [1988 Prodrive BMW France car](https://supercarnostalgia.com/blog/one-to-buy-ex-bmw-france-1988-prodrive-bmw-e30-m3-gra) · [rear](https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1709235446425-HJD8H1DGY2RS86J7FY7Q/10.jpg) · [rear quarter](https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/1709235445314-ZDU7WJZJRQS96J05QWGP/08.jpg) | Check outer lens returns, bumper paint, plate, spoiler supports, twin exhaust and white five-spoke wheels. |
| [Invelt Collection Prodrive M3](https://www.inveltcollection.com/bmw-m3-e30-rally-gr-a-prodrive/p-57/) · [cockpit](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651132777DSC03754.jpg) · [controls](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651132777DSC03759.jpg) | Fit the perforated three-spoke wheel, pair of central vents, rotary dials, toggle switches, co-driver instruments and slim metal selector. |
| [BMW Motorsport Group A workshop manual, section 35](https://m3e30.e-monsite.com/medias/files/e30-m3-group-a-manual.pdf#page=151) | Drawing 2 221 537 locates the accelerator pivot at the floor. The clutch and brake hang from the pedal box. The pedal, shoe and ankle use the same pivot and angle. |

The drawings and photos guide the profile between measured sections. Lamp outlines, wing section, lever positions, wheel spoke profiles and pedal travel are visual estimates. The rear and cockpit references include a later Prodrive car and a preserved example. The registration and paint scheme are fictional. The model does not claim an exact chassis or event-specific restoration.

The side drawing spans about 338 pixels between the axles at the inspected scale. That corresponds to roughly 7.6 mm per pixel. The B-pillar lies about 68 pixels behind the axle midpoint, or roughly 516 mm. The model places the trailing door shut line 497 mm behind that midpoint and inclines the post between the two panes. Small differences in these contours are below the accuracy available from the drawing and oblique photos.

## Browser checks

| Build and preset | Exterior triangles | Interior triangles | Visible triangles | Draw calls | Geometry bytes |
|---|---:|---:|---:|---:|---:|
| 124 High | 8,356 | 2,209 | 24,763 | 7 | 2,584,709 |
| 125 High | 8,264 | 2,479 | 24,496 | 7 | 2,601,421 |
| 125 Very Low | 7,006 | 1,478 | 18,749 | 6 | 2,162,052 |
| 125 High with night kit | 8,612 | 2,479 | 24,844 | 7 | 2,646,085 |

These whole-car counts include the crew and running gear. They exclude lamp faces, glow and shadows. With the daytime lamp faces and glow enabled, High draws 24,596 triangles in nine calls and Very Low draws 18,849 in eight. Those counts are down by 275 and 71 triangles respectively, with the same draw calls as Build 124. The optional detailed wheels were checked separately with the game’s 225/50 R16 tarmac setup at 3 kN per wheel.

The High shell and glass have 69 open boundary edges, down from 241. Very Low has 67. Both remain open. The inspector found no collapsed triangles, winding conflicts or non-manifold shell edges. The combined exterior and interior still exceed the original 5,300-triangle budget, and the renderer exceeds its four-call target. These measurements use software WebGL in Chromium. Physical phone frame rates remain unmeasured.

All 94 automated tests passed, including shoe contact and forward motion at 21 positions per pedal. All 54 cars passed the WebGL model check. Each of the other seven Group A model reports matched Build 124. The lighting checks sampled both sides in dipped, main, fog, tail, brake and reverse states. Wiper checks covered 142 assemblies across 54 vehicles at each preset. The Kaiser also passed the front-left door and deformation recovery checks.

### Reproduce

Run `npm run verify` and `npm start` in the repository. With Playwright and Chromium available, use a second terminal for the model checks.

```sh
mkdir -p out
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a --bodywork
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --bodywork --car=kaiser_3r
GALLERY_DIR=out/night node tools/models.cjs --software --render --group-a --bodywork --night --car=kaiser_3r
GALLERY_DIR=out/cabin node tools/models.cjs --software --render --group-a --cabin --car=kaiser_3r
GALLERY_DIR=out/controls node tools/models.cjs --software --render --group-a --drivetrain --car=kaiser_3r
REPORT=out/damage.json node tools/models.cjs --software --damage --car=kaiser_3r
E30_LIGHTS=out/lighting.jpg E30_WHEELS=out/wheels.jpg REPORT=out/motion.json node tools/motion.cjs --software
LEVEL=vlow E30_LIGHTS=out/low-lights.jpg REPORT=out/low-motion.json node tools/motion.cjs --software
REPORT=out/fleet.json node tools/models.cjs --software --render
```
