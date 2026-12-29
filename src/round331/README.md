# Limber 4x4 · Round 331

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-331-Fleet-Solo.html) · [Opened panels](open.jpg) · [Previous round](../round330)

![Limber exterior, cockpit and mechanical details](details.jpg)

The workshop truck has a four-door cab, a separate tall service box, a forward-tilting bonnet and split rear doors. The spare moves with the left rear door. The ladder moves with the right one. The glazing is split between eleven panels. The original Limber lettering sits on the dashboard beside the centre stack, rotary climate controls, selector and switch banks.

The longitudinal 3.0-litre diesel V6, automatic gearbox and transfer case sit between ladder rails. Long shafts run to the two final drives. Each wheel has a separate raised input shaft, portal housing, twin arms, coil, damper and brake. The instrument needles follow engine speed, road speed and fuel level, with a default reading when the fuel signal is absent.

## References and limits

- [Vehicle family](https://special.kia.com/en/kltv) · [shop van](https://special.kia.com/en/kltv/shop-van) · [cab chassis](https://special.kia.com/en/kltv/cab-chassis-truck). The side view on the transporter, elevated front and rear views, servicing photographs, dash, instrument close-up and chassis illustration guided the model. Published maximum dimensions are 6,000 × 2,204 × 2,790 mm. Ground clearance is 405 mm, GVW 7 tonnes, power 225 PS and torque 51 kgf·m. The family specification lists 315/85 R16 tyres and eight forward speeds.
- [Field and front quarter views](https://m.blog.naver.com/kevin1406/222156544368) · [cabin](https://www.metroseoul.co.kr/article/2015010600237) · [suspension](https://m.blog.naver.com/jsh2742341/222323990739) · [related V6 service photos](https://m.blog.naver.com/eoclfrhr/223795593319) · [engine architecture](https://mymotorlist.com/engines/hyundai/d6eb/).
- No dimensioned workshop body plan was found. The 3,925 mm wheelbase from round 106 is a working estimate. Body sections, door seams, service fittings, arm geometry, engine installation, loaded mass distribution and ratios include estimates. The game models driven front and rear axles with a locked transfer. The actual transfer has selectable modes.
- [Landmarks](stations.csv) use [three camera matrices](cameras.json) fitted to the wheels. The first coordinate points towards the camera, the second runs aft from the front axle and the third is height. Divide the mm coordinates by 1,000, append a 1, multiply by the selected matrix and divide the first two results by the third. Average residuals fell from 19.02 to 4.41 pixels at 13 picks in a 352 px elevation, 29.69 to 5.62 at 15 picks in a 490 px front quarter and 30.27 to 7.95 at 11 picks in a 730 px field view. These are manual fits on the reference images. The field vehicle has a different workshop body. Its rear corner accounts for the largest remaining discrepancy at 20.76 pixels.

## Verification

- Closed 3,206-triangle shell including glazing. Zero open edges, conflicting winding, non-manifold edges or detected shell intersections.
- [1,760 wheel poses](wheeltravel.csv) include four wheel angles, ten heights from −140 to +160 mm and 21 steering positions on the front axle. [17 suspension positions](axles.csv) and [588 bonnet and door samples](travel.csv) also cleared the tested surfaces.
- [Wipers](glazing.csv) · [Glazing assignment](panes.csv) · [44 instrument and pedal cases](instruments.csv) · [64 release, articulation and impact cases](impact.csv). The cases cover thirteen separately releasable fittings. The Solo scene is initialised with the animation loop paused for these checks.
- Exterior road views use four draws with 4,482–5,446 triangles on Very Low and 4,545–5,511 on High. Workshop, cockpit, damaged meshes, effects and surroundings have extra costs. The gallery passed all 30 pairs at 360 and 1,120 px. The Solo page reached countdown with zero script errors. Build and 538 tests passed.
