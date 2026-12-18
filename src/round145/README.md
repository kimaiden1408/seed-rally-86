# Pavane 2S lamp fit

Build 145 · F2 Kit Cars · Car 21 · Hyundai Coupé Kit Car Evo 2

![Same front and rear crops in Build 144 on the left and Build 145 on the right](lamps.jpg)

[Full five-angle comparison](comparison.jpg) · [Day](body.jpg) · [Night kit](night.jpg) · [Lighting states](lights.jpg) · [Measurements](measurements.json)

## Scale and shape

Each width and height is the bounding box of one visible lens in straight front or rear projection. Wrap measures the fore-and-aft span of the outline from the side. These measurements exclude the gasket and texture padding.

| Lens | Build 144 face | Build 145 face | Wrap before → after | Projected area change |
| --- | ---: | ---: | ---: | ---: |
| Headlight | 466 × 174 mm | 395 × 130 mm | 372 → 209 mm | −42.4% |
| Rear light | 483 × 213 mm | 424 × 157 mm | 307 → 164 mm | −34.1% |

The gap between the two inner tips grows from 612 to 720 mm at the front and from 676 to 742 mm at the rear. The painted nose, bonnet joint, rear apron and hatch seam follow the smaller outlines. The main reflector, projector and corner light share the new front curve. A narrower clear insert separates the reverse and indicator sections above the red rear lens.

## Reference views

- [FIA A-5571, extension 09/02 VK, page 76](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) shows the kit car from both ends at three-quarter angles. The [Evo 2 rally photograph](https://tech-racingcars.wdfiles.com/local--files/hyundai-coupe-rd-evo-2/hyundai_1.jpg) shows how the tapered inner ends sit against the bonnet opening and where the outer indicator meets the wing.
- The [1999 RD FX brochure scan](https://i.ebayimg.com/images/g/ZOUAAOxyyghQ7hbx/s-l1600.jpg) gives near-axial front and rear views and a side view. The front lamp spans about 69 pixels across a body roughly 295 pixels wide. The model spans 395 mm across a 1,770 mm kit body. The [rear quarter photograph](https://upload.wikimedia.org/wikipedia/commons/8/84/1998_Hyundai_Coupe_%28RD%29_FX_coupe_%282015-08-07%29_02.jpg) shows the short outboard turn and the red end of the rear housing.
- The individual lens dimensions are estimates fitted to these views. The sources do not provide a dimensioned lamp drawing. Perspective, viewing height and the road car’s narrower body limit the precision of photo scaling.

## Verification

The browser checks measure each assembled lens from the clipped faces on both sides. The geometry tests check convexity, mirrored bends, cell coverage, spacing and projected size. The lighting check samples both sides with lights off, dipped beams, high beams, fog lights, tail lights, braking and reverse. The corner indicators retain the existing passive treatment.

| Configuration | Exterior triangles | Total triangles | Draw calls |
| --- | ---: | ---: | ---: |
| High | 11,989 | 28,956 | 7 |
| Very Low | 10,131 | 23,202 | 6 |
| High with night kit | 12,805 | 29,772 | 7 |

The revised panel joins and lens outlines add 12 exterior triangles with unchanged draw counts. The existing open shell floor and older advisory targets of 5,600 body and cabin triangles and four draws remain as documented in [Build 144](../round144/README.md). Browser checks use Chromium and software WebGL. Physical phone performance remains unmeasured.
