# Acrobat 2T · Round 436

[Compare 40 pairs](study.html) · [Play offline](Seed-Rally-86-436-Fleet-Solo.html) · [Earlier body study](../round347) · [Previous round](../round435)

This version follows the four-door 1995 rally saloon. The front wings and rear quarters now wrap around the ends of the lamps. The bonnet scoop has a raised lip and the two roof vents sit farther forward and farther apart. The high brake light follows the wing and the amber repeaters flash on the front wings. The game retains its own markings.

![Acrobat 2T exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=2) gives 4,340 × 1,690 mm, a 2,520 mm wheelbase and overhangs of 875 and 945 mm. The [drawing](https://carblueprints.info/eng/view/subaru/subaru-impreza-wrx-1994) and the earlier [profile](../round265/profile.jpg) and [plan](../round265/plan.jpg) checks locate the glasshouse. The rally photos set the trim. The front corner lights, bonnet and rear lenses move down, the screen and rear window bow across the car, and the boot lid tapers under a separate wing. The gold six-spoke wheels have a 457.2 mm bead diameter and five fixings on a 100 mm circle.

I compared the [four-view drawing](<http://autoautomobiles.narod.ru/autoautomobiles/subaru/subaru-impreza-wrx-1993.gif>) with the approved dimensions and the rally photographs. The screen bows less at the scuttle, the front roof edge sits lower and the rear glass rolls into a narrower shoulder. The dark divider between the side windows sits 15 mm farther aft. The mirrors sit 4 mm farther forward. Their shells are about 5% narrower. The leading edge of each foot meets a deeper triangular seal. Both rear supports now meet the wing blade. The curved inner boot lip follows the moving panel.

[Left profile](https://static.wixstatic.com/media/04330f_cb2d925ec7bc47d5ae2d9caf97a95702~mv2.jpg) · [Front at bonnet height](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg) · [Rear at spoiler height](https://static.wixstatic.com/media/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg) · [Low front quarter](https://static.wixstatic.com/media/04330f_ea9bd34a2a644916baad52805daa8b92~mv2.jpg) · [Low rear quarter](https://static.wixstatic.com/media/04330f_96460833b424450eb794961e4b298035~mv2.jpg) · [Wheel and front wing](https://static.wixstatic.com/media/04330f_0e95fc0dae78480398ee07f037344b5f~mv2.jpg) · [Studio front quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147244DSC05990.jpg) · [Studio rear quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147233DSC05929.jpg) · [Front from above](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/c5a03c0f-1a3d-4de8-910c-9dd9097e574b/McRae+Celebration+-+Turweston+Airfield-60.jpg) · [Bonnet and lamps](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/14abe7b1-0a2c-4b52-973b-baa9a3b22063/McRae+Celebration+-+Turweston+Airfield-63.jpg) · [Side of front wing](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/d0210de3-ff2e-4608-be31-ca24f31ffe30/McRae+Celebration+-+Turweston+Airfield-76.jpg) · [Fender from the door](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/a3ee2d31-528f-4f34-90b6-dfde7a039b5b/McRae+Celebration+-+Turweston+Airfield-91.jpg) · [Under load](https://static.wixstatic.com/media/04330f_452dbd3671c440909d30b6ee18086e42~mv2.jpg) · [Front press view](https://www.rallyplus.net/wp-content/uploads/2016/07/RCS_13_01.jpg) · [Rear with doors open](https://creative311.com/wp-content/uploads/2021/10/20211015_Impreza2.jpg)

The mean image distance across 542 landmarks changed from 11.11 to 11.02 source pixels. It fell in 12 of 15 views. View 10 changed from 15.05 to 15.12. View 11 changed from 19.63 to 19.69. View 14 changed from 11.99 to 12.10. The largest remaining offset is 58.07 pixels at the front joint mark in view 14. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. The front arch crown is 8 mm lower. An earlier trial with a 40 mm drop fouled the tyres in 20 of 80 steering and suspension poses. The adopted arch keeps clearance at maximum compression. The ride height and tyre profile vary between events.

The [feature comparison](landmarks.csv) follows the same 10 features through both meshes. It uses 73 projected picks, including the wheel centres. These are measured vertices on the parts themselves. The average includes the existing camera alignment error.

| Feature | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| A foot | 9 | 13.34 | 12.40 |
| B foot | 6 | 5.20 | 4.65 |
| screen head | 11 | 9.26 | 7.20 |
| screen top | 5 | 12.15 | 9.83 |
| rear foot | 11 | 14.01 | 10.54 |
| rear base | 3 | 13.12 | 12.02 |
| front arch | 10 | 21.88 | 19.43 |
| rear arch | 6 | 3.42 | 3.42 |
| front hub | 8 | 11.25 | 11.25 |
| rear hub | 4 | 8.30 | 8.30 |
| Combined | 73 | 11.92 | 10.38 |

I checked both [mirrors on their own doors](mirrors.csv) with the side glazing fitted. In the four distinct meshes the smallest window clearance was 3.15 mm to the shell and 1.14 mm to the foot. Both mounting plates meet the door skin. A separate component test checks the reflective faces against the plates.

The [opening check](openings.csv) moved 6 panels one at a time through 1,032 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. I checked all four doors, the bonnet and the boot at [156 small opening angles](first-motion.csv). The [second sweep](night-clearance.csv) repeats the check at 936 nonzero angles with the four driving lamps fitted.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

At long range Acrobat 2T uses 328–364 triangles for all the wheels together. Each tyre has a continuous tread and an inner face. The outer dish uses the original rim material. The rings reference existing skinned vertices. Close-ups, inspection, panel movement and crash damage use the original full geometry. The [wheel test](rollcheck.js) compared the [submitted indices and wheel motion](rotation.csv) with the bone transforms at all 32 headings in six builds. It exercises steering, vertical movement and spin. Peak position error was 0.000000 mm.

The camera uses this index set only at a distance of at least 24 m, below the 88-pixel threshold and between roughly −2° and 10° of elevation. I sampled 32 directions at 0°, 5° and 10° for each of four variants. At 180 pixels nominal length the [angle comparison](angles.csv) found 2.49% mean missing area in the first build (.mask) and 1.24% with the new wheels and surface selection (.ring36). The worst case changed from 5.02% to 3.27%. These figures count missing pixels against the complete projection. Holes and added coverage have different effects, so extra pixels earn no credit.

The wider 320-pixel stress test includes an 18° elevation that would normally use full detail. Its [first build](first-area.csv) had 3.655% median missing area.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 1.821% of filled pixels. The largest loss was 6.197% overall and 2.461% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 347. The study covers 542 marks in 15 views. The six shown include view 12, which has the largest average offset (28.84 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 4 | 0 |
| Largest sampled rim distance | 4.819 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 971,200 interior rays and the tested vertices. The [rim survey](edges.csv) checked 11,460 points across 52 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.169 mm. Proximity is checked separately from panel ownership.

I used the [assembly diagram](<https://cdn-illustrations.revolutionparts.io/strapr1/f9fc01c14f670a5a0546ab44252f6e36/c73df2169c28e488b986a8c1acc0c3b8.png>) to distinguish the main reflector from the clear corner light. A [frontal photograph](<https://www.motorsportmagazine.com/wp-content/uploads/2023/01/Subaru-Impreza-Carlos-Sainz-1994.jpg>) shows how the lens meets the grille. Each wing now has a separate [oval repeater](<https://i.ebayimg.com/images/g/NC8AAOSw2Otm6QdC/s-l1200.jpg>). The bumper indicator, seal and tray sweep around its outer edge. The fog lamps are 21 mm farther inboard and 6 mm higher. The blanking plates give way to curved glass when the fog lamps are on. The [night photographs](<https://cdn-cpfgb.nitrocdn.com/dRxFEBZBvMUrSIsoXplluqPbGwZVXSCF/assets/images/optimized/rev-02e03fe/dirtfish-editorial.s3-accelerate.amazonaws.com/950121MC-McRae-rk-0924.jpg>) guided the two pairs of driving lamps on the bonnet.

On the [lowest detail setting](minimum.jpg) the lower pair shows the side repeater between flashes and during a flash. All six builds have working side indicators, including the versions that omit the door handles. The lamp survey found four intersections in the previous two high-detail meshes and none after the changes. The largest sampled edge distance to a support fell from 4.819 mm to 0.170 mm. A small part of the headlamp is masked by the bumper when viewed along its axis. This amounts to about 0.03% by area in the test.

![Mirror mounting plate and repeater test](minimum.jpg)

The rear lens [from behind](<https://i.ebayimg.com/images/g/PwMAAOSwgFleOnOz/s-l1200.jpg>), [from the side](<https://i.ebayimg.com/images/g/5GoAAeSwu1dqzAIF/s-l1200.webp>) and [on the car](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC13255-1/REC13255-1_23.jpg.webp?dummy=1797960471>) shows a red return behind the amber section and a small rectangular reversing window. The paint carries around below the full length of the lens. Two luminous centres per side brighten under braking along with the separate wing lamp. The red tip uses the same glass without an extra bulb. Cover curvature, fluting, housing depth and bracket details between visible surfaces are estimates. No photometric measurements were available.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Fog | 11 | 9.38 | 5.57 |
| Stop | 5 | 4.66 | 4.37 |
| Indicator | 13 | 18.31 | 18.05 |
| Combined | 29 | 12.57 | 10.96 |

I projected every lens vertex through the same cameras and measured the distance from the centre of the [projected bounds](apertures.csv) to the same mark. This accounts for the change in apparent centre as a wraparound lamp turns away from the camera. The calculation uses the complete lens before occlusion by trim.

| Projected lens | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Indicator | 13 | 13.21 | 13.17 |
| Stop | 5 | 4.67 | 4.38 |
| Fog | 11 | 9.32 | 5.42 |
| Combined | 29 | 10.26 | 8.72 |

## Operation and cost

[Instrument panel](instruments.jpg) · [Cockpit during the stage launch](cockpit.jpg)

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 126 source observations. The largest distance to a light's own cover triangle was 0.0195 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 78 individual lamp failures. The [panel tests](travel.csv) cover 1,188 poses and [release tests](release.csv) cover 15 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,294 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 80 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 807 tests.
