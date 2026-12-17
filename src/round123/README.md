# Katana Evo and Acrobat 2T lamps · Build 123

![Build 122 and 123 front corners on both cars and rear corner on the Acrobat](comparison.jpg)

[Compare both cars straight on](elevations.jpg) or check the switches on the [Katana Evo](katana-lights.jpg) and [Acrobat 2T](acrobat-lights.jpg). Each comparison uses the same WebGL camera and lighting for both revisions.

## Katana Evo

The Evolution V has a steep inner headlamp edge beside the grille. The lower edge rises toward the indicator more quickly than the upper edge. The new lens tapers from about 125 mm near the grille to 115 mm at the joint. A separate amber lens continues around the wing. The backing fits behind the aperture and the bumper cut clears the lower edge. The [Build 122 rear lamps](../round122/README.md) are unchanged.

- [Toprank, 1998 Lancer Evolution V](https://toprankglobal.jp/picture/vehicle/104603_7.jpg) shows the proportions straight on. On the right of the picture the lower edge rises about 7 pixels over 132 pixels. The corresponding model rise is about 15 mm over 297 mm.
- [Mitsubishi Motors, 1998 works car](https://www.mitsubishi-motors.com/en/brand/motorsports/wrc/1998/images/1998_02.png) shows how the amber corners meet the bonnet and wings.

## Acrobat 2T

The early Impreza headlamp rises steeply beside the grille and levels out toward the clear corner. Each clear corner wraps back along the wing. The amber indicators stay in the bumper. The inner wing flange now clears the swept glass.

At the rear, a single lens follows each quarter panel. The red upper section curls down around the outer amber tip. The clear reversing window sits inside the amber band. It occupies about 27% of the projected cluster width and 22% of its height.

- [Duncan Hamilton ROFGO, L555 BAT front](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg/v1/fill/w_1487%2Ch_836%2Cq_90%2Cenc_avif%2Cquality_auto/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg) and [rear](https://static.wixstatic.com/media/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg/v1/fill/w_1487%2Ch_836%2Cq_90%2Cenc_avif%2Cquality_auto/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg) show the inner curves and the reverse window. The visible window spans roughly 40 by 13 pixels within a 140 by 61 pixel cluster.
- Invelt Collection's [front quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147244DSC05990.jpg) and [rear quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147233DSC05929.jpg) show the wrap and the outer red tip.

All lamp dimensions and depths are estimates from photographed proportions fitted to the [GC8](../round119/README.md) and [CP9A](../round121/README.md) bodies. The model retains the game's fictional paint schemes.

## Geometry and lighting checks

The backing, rubber edge and textured lens follow the same sampled curve. Each assembly uses one damage record per side. Mirrored polygon tests check coverage, overlap, depth, the gap between the front lenses and the four amber borders around the reverse window. Pixel checks sample the main reflectors, front corners, fog lamps, tail and brake lamps, rear indicators and reversing lamps with the glow hidden. Switch tests include dipped and main beams, with both beam settings tested alongside fog lamps.

The full test suite passed 89 tests. All eight Group A cars passed the browser model checks. The other six returned the same reports as Build 122. Both revised cars also passed night, damage and Very Low checks. Neither gained non-manifold edges or winding conflicts. The open shell boundaries remain at 135 for the Katana and 221 for the Acrobat on High.

## Render cost

One isolated WebGL colour pass in software Chromium, with standard wheels, dipped beam, brake input, lens faces and glow visible. Draw counts were identical in both builds.

| Car | Quality | Build 122 triangles | Build 123 triangles | Draw calls |
|---|---|---:|---:|---:|
| Katana Evo | High | 26,383 | 26,515 | 9 |
| Katana Evo | Very Low | 20,661 | 20,797 | 8 |
| Acrobat 2T | High | 27,175 | 27,377 | 9 |
| Acrobat 2T | Very Low | 21,041 | 21,255 | 8 |

The standard model report hides the two lamp draws. Its High exterior totals are 9,185 triangles for the Katana and 9,862 for the Acrobat. The separate lamp faces use 208 and 244 triangles respectively. Both models still exceed the original Group A budget. Device frame rates depend on the course, weather, traffic and GPU.

## Repeating the checks

Run `npm run verify` and then `npm start`. In a second terminal with Playwright and Chromium available, run these commands from the repository root.

```sh
mkdir -p out
REPORT=out/group-a.json node tools/models.cjs --software --render --group-a --bodywork
for id in katana_evo acrobat_2t
do
  LEVEL=vlow node tools/models.cjs --software --render --group-a --bodywork --car="$id"
  node tools/models.cjs --software --render --group-a --bodywork --night --car="$id"
  node tools/models.cjs --software --damage --car="$id"
done
CP9A_LIGHTS=out/katana.jpg GC8_LIGHTS=out/acrobat.jpg node tools/motion.cjs --software
LEVEL=vlow CP9A_LIGHTS=out/katana-low.jpg GC8_LIGHTS=out/acrobat-low.jpg node tools/motion.cjs --software
```
