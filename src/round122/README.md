# Katana Evo · Rear combination lamps · Build 122

![Build 121 above and Build 122 below in the same WebGL rear camera.](comparison.jpg)

Each lamp now has a sloping boot-lid insert and a larger housing on the rear quarter. The lid seam rises outwards through both lens bands. The clear strip ends in a curve inside the amber indicator, and the red lower lens wraps around the body. The deck crease meets both upper points. A slim reflector follows the slanted cut beside the brake lens.

![The same corner before and after refinement.](corner.jpg)

## Reference fit

- [1998 Evo V GSR, direct rear view](https://media.dreamcargiveaways.co.uk/media/transformed/tlab41lzeCKakZJ3X-aNE0?w=3840). At 1,363 pixels wide the right cluster runs from approximately column 868 to 1,137, with its peak near 1,040. The peak is about 64% of the way across the lens from its inboard point. In the model it is about 66%. These are approximate proportions because of perspective and the depth of the corner.
- [Iconic Auctioneers, fitted right-hand assembly](https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/RECC32294-1/RECC32294-1_12.jpg.webp?dummy=1772549405). The diagonal panel gap divides the clear and red bands. The inner insert stops at the upper lip of the plate recess, well below the tip of the amber lens.
- [Stanley RR1711, paired CP9A housings](https://www.evolutionracingspares.com.au/cdn/shop/products/DSC09806_2a2600c0-029e-4545-ac90-e00ccfb22b8a_800x.jpg?v=1672564297). The bare corner units show the arched amber section, curved clear cutout, inclined reflector and rounded bottom return.

These are photographs of production Evo V cars and parts. The lens depths and radii are estimated. The prior [Group A body dimensions and works-car references](../round121/README.md) still apply.

## Lighting

![Brake lights above and reverse below, with the glow halo hidden.](brake-reverse.jpg)

The boot insert lights up in reverse. The outer clear section remains passive. Both red sections and the centre strip respond to braking. The two housings share a single lamp record per side for the existing switches and damage system. The model uses the same surface profile for the backing and the lit lens, with normals following the rounded return.

## Checks

All 87 automated tests passed. The new geometry test checks that the mirrored panels fill their two housings without overlap, with an open diagonal seam. All eight Group A models rendered in software Chromium. The other seven returned identical model reports to Build 121. High and Very Low passed the switch and wiper tests. The High night kit and damage checks also passed.

| Standard wheels | Exterior triangles | Whole car with lamp faces hidden | Separate lamp faces | Car draws with lamp faces hidden |
|---|---:|---:|---:|---:|
| 121 High | 9,101 | 26,223 | 92 | 7 |
| 122 High | 9,097 | 26,219 | 164 | 7 |
| 121 Very Low | 7,900 | 20,513 | 84 | 6 |
| 122 Very Low | 7,892 | 20,505 | 156 | 6 |
| 122 High night kit | 9,537 | 26,659 | 228 | 7 |

The existing lamp mesh gained 72 triangles with no additional material or draw. With the lamp faces included the change is +68 triangles at High and +64 at Very Low. The underlying shell remains open and the car remains over the original triangle and draw targets. Phone frame rates have yet to be measured.

[Switch tests](lighting.jpg) · [Model and pixel measurements](measurements.json)

To reproduce the checks, run `npm run verify` and then `npm start`. In a second terminal with Playwright and Chromium available, run the following from the repository root.

```sh
mkdir -p out
REPORT=out/body.json node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork
LEVEL=vlow REPORT=out/low.json node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork
REPORT=out/night.json node tools/models.cjs --software --render --group-a --car=katana_evo --bodywork --night
REPORT=out/damage.json node tools/models.cjs --software --damage --car=katana_evo
CP9A_LIGHTS=out/lighting.jpg node tools/motion.cjs --software
LEVEL=vlow CP9A_LIGHTS=out/low-lights.jpg node tools/motion.cjs --software
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a
```
