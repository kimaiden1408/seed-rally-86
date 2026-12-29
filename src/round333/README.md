# Limber 4x4 · Round 333

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-333-Fleet-Solo.html) · [Opened panels](open.jpg) · [Previous round](../round332)

![Limber body at three matched camera positions](checks.jpg)

The three supplied photographs identify the two-door K332 high body. This corrects the earlier workshop variant in [Round 331](../round331). Round 332 retained that version. The new roof starts immediately above a single wide windscreen, with a long bevel across the front and three top-mounted wipers. A shallow recess runs behind each cab door. The short left mirror follows the door and the braced right mirror stays on the pillar.

The bonnet and grille tilt together above a separate front beam and perforated guard. Twin lamps on either side sit in recessed pods. The lower panels carry the lockers, six rows of vents and corner markers. An offset glazed rear door opens alongside a fixed ladder. The folding edges of the arches wrap around the tyres and the roof carries separate external housings. All markings are original.

![Exterior, cabin and chassis](details.jpg)

## Camera comparison

[127 observations](stations.csv) · [Three fitted cameras](cameras.json)

| Source frame | All points | Shared points | Mean distance before | Mean distance now |
| --- | ---: | ---: | ---: | ---: |
| 1 · parade, 1600 × 1047 | 48 | 37 | 35.33 px | 4.39 px |
| 2 · front, 600 × 796 | 32 | 29 | 19.86 px | 6.18 px |
| 3 · front quarter, 1440 × 811 | 47 | 37 | 25.85 px | 4.60 px |

The last two columns compare the same landmarks with the same cameras. Including the features absent on the earlier car gives averages of 4.17, 6.63 and 4.45 px for Round 333. I used these photographs to shape the vehicle and fit the cameras. The residuals measure that fit and include uncertainty from hand selection and scale. They do not establish millimetre accuracy.

To project a point, convert its millimetres to metres. Use positive x to the vehicle’s left, distance aft from the front axle, height above ground and a final 1. Multiply the four values as a column by the corresponding 3 × 4 matrix and divide the first two results by the third. Frame numbers in the CSV start at 1.

## References and limits

- [Parade view and variant identification](https://maily.so/sheldon/posts/w6ov21w9rk5) · [Front and front quarter](https://www.newsdaily.kr/news/articleView.html?idxno=264123) · [Additional coverage](https://www.newstomato.com/ReadNews.aspx?no=1324736). The game and comparison sheets contain no third-party photos.
- [Opposite side](https://samyangchem.com/product_01/) · [Rear, underbody and exhibition model](https://m.blog.naver.com/kevin1406/222411579305). The roof and rear access use the exhibition model as secondary evidence. The rear seat and storage layout, concealed hardware and roof details remain estimates.
- [Base chassis](https://special.kia.com/en/kltv/cab-chassis-truck) · [Family specifications](https://special.kia.com/en/kltv). These guided the 225 PS diesel, eight-speed automatic and portal drives. The simulation uses 7,000 kg and a locked transfer case. The chassis has selectable modes in service. The 3,925 mm wheelbase, 1,860 mm track and 315/85 R16 tyres are working assumptions. The fitted body is about 2.20 m wide before mirrors, with a roof about 2.44 m above ground before the fittings. A dimensioned body drawing for this variant was unavailable.
- [Cabin](https://www.metroseoul.co.kr/article/2015010600237) · [Suspension](https://m.blog.naver.com/jsh2742341/222323990739) · [Related V6](https://m.blog.naver.com/eoclfrhr/223795593339) · [Engine architecture](https://mymotorlist.com/engines/hyundai/d6eb/).

## Verification

- Closed 2,702-triangle shell including the glazing. Zero open edges, conflicting winding, non-manifold edges or detected shell intersections.
- [1,760 wheel poses](wheeltravel.csv) include four spin angles, ten heights from −140 to +160 mm and 21 steering positions on the front axle. [17 suspension positions](axles.csv) and [336 bonnet and door samples](travel.csv) cleared the tested surfaces.
- [Wipers](glazing.csv) · [Pane assignment](panes.csv) · [44 instrument and pedal cases](instruments.csv) · [78 release, articulation and impact cases](impact.csv) across four hinged panels and 19 detachable assemblies. The Solo scene was initialised with the animation loop paused for these checks.
- The road exterior uses four draws with 4,579–5,676 triangles on Very Low and 5,401–6,544 on High. The fully detailed inspection mesh has 46,564 triangles. Cockpit, damage, effects and surroundings have separate costs. The gallery passed all 30 pairs at 360 and 1,120 px. The Solo page reached countdown with zero script errors. Build and 544 tests passed.
