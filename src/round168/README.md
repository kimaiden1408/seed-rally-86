# Build 168 · Xebec 24V

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-168/src/round168/Seed-Rally-86-168-Xebec-Solo.html) · [Compare 28 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-168/src/round168/Seed-Rally-86-168-Xebec-Views.html) · [Build 167](../round167/README.md)

Save either HTML file and open it in a browser. The gallery uses **B** to switch builds, the arrow keys to change angles and a click to enlarge a view.

![Xebec with both clamshells raised](service.jpg)

## Under the clamshells

The engine is a transverse 65° V6. Three twin-choke carburettors feed the two banks through six screened trumpets. The four cam covers, ignition leads, throttle linkage and fuel lines fit inside the upper frame. Below them sit the ribbed transmission housing, driveshafts and two sets of exhaust runners leading into a transverse silencer. The engine bay also carries the saddle tanks, expansion tank, battery and oil cooler.

The front compartment has a dished spare with a centre hold-down. A radiator with two static fans stands ahead of it. The scuttle carries fluid reservoirs on the driver’s side and a ribbed air duct on the other side.

The front upper arms, lower links and forward stays support the uprights. Rear radius rods run forward from the lower uprights. The springs, seats, brake hoses, discs and calipers follow the existing steering and suspension pivots. Vehicle physics, tuning and the Build 167 instruments remain unchanged.

The wheelhouse liners, lamp housings and backing ribs move with the front and rear covers. Both pivots have been repositioned. A revised rear flap angle clears the tyre as the tail opens. The four night lamp buckets are shallower behind the lenses to clear the top of the radiator.

## Photo interpretation

The reference cars differ in preparation and year. This version uses exposed intake trumpets. Some cars in the photographs have a large central airbox. The front layout follows the Gr. IV car photographed by DK Engineering, with the twin fans informed by a road car. Component shapes, hidden pipework, mounts and hinge coordinates are fitted estimates. The individual service parts share the existing damage system and do not have separate failure models.

## Comparison with Build 167

The game renders use the same cameras for both builds. Panel-open views use the actual hinged components. Close-ups hide the covers. Wheel-off views additionally hide the road wheels to show the moving running gear.

| View | Build 167 | Build 168 |
|---|---|---|
| Engine bay | ![Previous engine bay](before-hero.jpg) | ![Revised engine bay](hero.jpg) |
| Intake | ![Previous intake](before-feed.jpg) | ![Revised intake](feed.jpg) |
| Front compartment | ![Previous front compartment](before-rec.jpg) | ![Revised front compartment](rec.jpg) |
| Front suspension | ![Previous front suspension](before-upper.jpg) | ![Revised front suspension](upper.jpg) |
| Rear suspension | ![Previous rear suspension](before-strut.jpg) | ![Revised rear suspension](strut.jpg) |
| Exhaust | ![Previous exhaust](before-tail.jpg) | ![Revised exhaust](tail.jpg) |
| Front cover | ![Previous front cover](before-hood.jpg) | ![Revised front cover](hood.jpg) |
| Both covers | ![Previous both covers](before-both.jpg) | ![Revised both covers](both.jpg) |

## Verification

| Check | Result |
|---|---|
| [Cover travel](travel168.csv) | 168 positions across both panels and light kits. No detected crossings with the fixed bay equipment, exhaust tips or standard wheels at −60, 0, +50 and +100 mm travel. |
| [Moving suspension](motion168.csv) | 192 poses across four tyre choices, two graphics levels, two light kits and three steering positions. All four spring lengths decreased during bump. All 15 assembly groups retained the intended panel assignments. |
| [Wheelhouses](clearance168.csv) | 32 checks. Minimum gaps were 43.75 mm at rest, 35.65 mm at +50 mm and 14.8 mm at +100 mm. |
| [Impacts](impact168.csv) | 22 panel, lamp and fitting cases passed. |
| [Mesh audit](audit168.csv) | 40 configurations, 32 road headings each. No shell boundary, non-manifold or winding warnings. |
| [Cockpit](cockpit168.csv) | 200 checks passed. |
| [Fleet](regression168.csv) | 156 configurations passed. |
| Rendering | 4,298–5,052 triangles and four draw calls on the road. The close model reaches 50,490 triangles with crew. |
| Game | 67 repository tests passed. Solo and the packaged web build entered a stage in Chromium. |

The hinge check uses [extracted panel geometry](extract168.py), [sampled hinge poses](travel168.py) and [triangle intersections](touch168.cpp). The [suspension checks](motion168.js) inspect the moving geometry. These are sampled tests on the undamaged model. Combinations of damage and extreme steering can change the clearances.

## Reference photographs and technical descriptions

- [Competition V6 · intake trumpets, cables and filters](https://images.squarespace-cdn.com/content/v1/5c0ceb8d25bf0270ab977fae/1775936424975-3LRJVENHVS6N7EDG45IG/image-12.jpeg)
- [Front bay · spare, duct and reservoirs](https://www.dkeng.co.uk/sales_images/1767225600/large_1768842807_stratos_jan26_pf_25.jpg)
- [Front cooling pack · radiator and fans, road car](https://www.planetcarsz.com/img/carros/galeria/2022/09/lancia-stratos-hf-stradale-by-bertone-1975-053-20220913185141-1600x1200.jpg)
- [Group 4 · rear cradle, spring and battery](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1757967959681-PT27I67RAAIEUIXHT88X/1976-lancia-stratos-hf-group-4-specification%2B%2873%29.jpg?format=1000w)
- [Filter housing and bracing on a second car](https://www.motorious.com/content/images/2025/09/321976-lancia-stratos-hf-group-4-specification.jpg)
- [Rear view · exhaust, transaxle and driveshafts](https://autohs.ru/wp-content/uploads/2020/01/lancia-stratos-engine.jpg)
- [Art & Revs · Group 4 suspension and brakes](https://www.artandrevs.com/car.php?id=110)
- [Motor Sport · July 1976 suspension description](https://www.motorsportmagazine.com/archive/article/july-1976/79/the-lancia-stratos-v6/)
- [24-valve specifications · carburettor options](https://tech-racingcars.wikidot.com/lancia-stratos-hf-24v)
