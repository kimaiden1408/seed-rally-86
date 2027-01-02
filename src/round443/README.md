# Acrobat 2T · Round 443

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-443-Fleet-Solo.html) · [Earlier body study](../round347) · [Previous round](../round442)

This follow-up to [Round 436](../round436) reshapes both panes of the four-door 1995 saloon. The centre of the upper windscreen now leads its corners in plan. Both screens taper towards the roof. Rounded rubber channels turn over short painted returns. The scuttle, roof and rear deck meet the new curves. The game retains the fictional paintwork and name.

![Acrobat 2T front and rear glass](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=2) gives 4,340 × 1,690 mm, a 2,520 mm wheelbase and overhangs of 875 and 945 mm.

I used the [1994 body drawing](https://carblueprints.info/eng/view/subaru/subaru-impreza-wrx-1994) and the [rally plan](<http://autoautomobiles.narod.ru/autoautomobiles/subaru/subaru-impreza-wrx-1993.gif>) for the overall outline. A [period rally car](<https://c8.alamy.com/comp/BE53YE/colin-mcraes-1995-subaru-impreza-555-at-goodwood-festival-of-speed-BE53YE.jpg>) and [side elevation](<https://japanesenostalgiccar.com/wordpress/wp-content/uploads/2021/10/Subaru-Impreza-555-WRC-Colin-McRae-barn-find-03.jpg>) help locate the sun strip and posts. I checked the edges separately against a [removed saloon windscreen](<https://www.autoglasswarehouse.com.au/subaru-impreza-n-4-1993-to-9-2000-4dr-sedan-front>), a [second view](<https://www.autoglasswarehouse.com.au/subaru-impreza-wrx-1-1992-to-12-2000-4dr-sedan-5dr>) and the [heated rear glass for the four-door](<https://www.autoglasswarehouse.com.au/subaru-impreza-n-4-1993-to-9-2000-4dr-sedan-rear-w>). The loose parts show the shape of the edges. The competition photographs determine the installed position.

### Glass from the loaded mesh

![Front and rear sections](sections.jpg)

The front and rear sheets now combine curvature in plan with a separate transverse rise. The post sections and glass share their outer vertices. I also revised the vent openings, reset both wiper pivots on the scuttle, allowed for the foam over the upper cage joints and fixed the door cards to their own waistline. The rear glass has eleven fine heater traces on its inside at high detail. These are a visual treatment. The fixed lower lip stays with the screen when the boot opens.

The average error for the three marks at the centre of the rear base rose from 12.02 to 13.57 pixels. Those marks are partly hidden by the wing in some views. The lower rear corners improved from 10.54 to 5.17 pixels. I kept the curved lower edge indicated by the plan and the detached glass.

The dimensions below are in millimetres on the game model. Sweep is the distance from the chord between the posts to the centre, forwards on the windscreen and rearwards on the back glass. Rise is the vertical offset. Bow is the component perpendicular to the plane through the two post chords. The middle measurement uses the row nearest halfway through the centreline in plan. The [section coordinates](sections.csv) cover the earlier high-detail car and all four distinct revised meshes.

| Glass | Section | Width | Sweep | Rise | Previous bow | Revised bow |
|---|---|---:|---:|---:|---:|---:|
| Front | Upper | 1046 | 49.0 | 24.0 | 14.8 | 45.7 |
| Front | Middle | 1270 | 65.3 | 24.0 | 34.7 | 54.1 |
| Front | Lower | 1382 | 82.0 | 8.6 | 32.9 | 49.4 |
| Rear | Upper | 974 | 54.0 | 24.0 | 34.6 | 47.9 |
| Rear | Middle | 1168 | 64.3 | 21.0 | 33.8 | 50.6 |
| Rear | Lower | 1246 | 74.0 | 6.0 | 22.5 | 42.5 |

### Camera check

I reused 14 fixed camera fits with identifiable glass marks. The [screen-only comparison](camera-glass.csv) projects the same physical points on each mesh, including the corners, independently of the nearest-surface calculation below. Distances are in pixels at each reference image's working resolution. A projected outline depends on the camera pose, seal width and visibility under the visor. It cannot determine a unique three-dimensional curve. The drawings, detached panes and photographs constrain the shape. I could not verify factory glass radii or an exact scanned surface.

| Landmarks | Picks | Mean before | Mean after | Largest after |
|---|---:|---:|---:|---:|
| Front | 40 | 10.55 | 7.63 | 31.18 |
| Rear | 26 | 11.85 | 9.32 | 24.96 |
| All | 66 | 11.06 | 8.30 | 31.18 |

[Left profile](https://static.wixstatic.com/media/04330f_cb2d925ec7bc47d5ae2d9caf97a95702~mv2.jpg) · [Front at bonnet height](https://static.wixstatic.com/media/04330f_76376f5ae0a74627ac75f8bbfd206ec3~mv2.jpg) · [Rear at spoiler height](https://static.wixstatic.com/media/04330f_4aa3c6d5980249aeacf039843cf6bf62~mv2.jpg) · [Low front quarter](https://static.wixstatic.com/media/04330f_ea9bd34a2a644916baad52805daa8b92~mv2.jpg) · [Low rear quarter](https://static.wixstatic.com/media/04330f_96460833b424450eb794961e4b298035~mv2.jpg) · [Wheel and front wing](https://static.wixstatic.com/media/04330f_0e95fc0dae78480398ee07f037344b5f~mv2.jpg) · [Studio front quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147244DSC05990.jpg) · [Studio rear quarter](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1710147233DSC05929.jpg) · [Front from above](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/c5a03c0f-1a3d-4de8-910c-9dd9097e574b/McRae+Celebration+-+Turweston+Airfield-60.jpg) · [Bonnet and lamps](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/14abe7b1-0a2c-4b52-973b-baa9a3b22063/McRae+Celebration+-+Turweston+Airfield-63.jpg) · [Side of front wing](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/d0210de3-ff2e-4608-be31-ca24f31ffe30/McRae+Celebration+-+Turweston+Airfield-76.jpg) · [Fender from the door](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/a3ee2d31-528f-4f34-90b6-dfde7a039b5b/McRae+Celebration+-+Turweston+Airfield-91.jpg) · [Under load](https://static.wixstatic.com/media/04330f_452dbd3671c440909d30b6ee18086e42~mv2.jpg) · [Front press view](https://www.rallyplus.net/wp-content/uploads/2016/07/RCS_13_01.jpg) · [Rear with doors open](https://creative311.com/wp-content/uploads/2021/10/20211015_Impreza2.jpg)

The mean image distance across 542 landmarks changed from 11.02 to 11.06 source pixels. It fell in 5 of 15 views.  The largest remaining offset is 58.07 pixels at the front joint mark in view 14. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor.

### Moving parts

The [wiper probe](sweeppane.js) checks 33 points along each blade at 129 positions from park to the sweep limit. The [full sweep](sweepglass.csv) covers 1,032 blade positions and 34,056 samples. Each point projected onto the glass. No moving arm intersected the body or another moving arm in these poses. Angles use the game's local wiper plane. Clearance measures the blade rail above the glass. The model does not simulate rubber compression or water removal.

| Screen | Blade | Length | Park | Limit | Rail clearance |
|---|---|---:|---:|---:|---:|
| Front | 1 | 525 mm | 3.0° | 87.2° | 2.14–3.72 mm |
| Front | 2 | 475 mm | 2.8° | 102.7° | 2.12–3.82 mm |

I checked the [padded cage and crew](crewpane.js) above 880 mm against the shell, glass and exterior trim at rest. The [contact table](cageroof.csv) includes both crew detail levels. There were no intersections. Both [door mirror feet](mirrors.csv) touch the door on all four meshes. The smallest clearance from the mounting to a side window is 1.06 mm.

The [opening check](openings.csv) moved 6 panels one at a time through 1,038 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. I also checked the [night kit](night-clearance.csv) and smaller first motions on the [day car](first-motion.csv) and [night car](night-first-motion.csv). The [minimum-detail views](minimum.jpg) show both panes and their corner seals.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

At long range Acrobat 2T uses 328–364 triangles for all the wheels together. Each tyre has a continuous tread and an inner face. The outer dish uses the original rim material. The rings reference existing skinned vertices. Close-ups, inspection, panel movement and crash damage use the original full geometry. The [wheel test](rollcheck.js) compared the [submitted indices and wheel motion](rotation.csv) with the bone transforms at all 32 headings in six builds. It exercises steering, vertical movement and spin. Peak position error was 0.000000 mm.

The camera uses this index set only at a distance of at least 24 m, below the 88-pixel threshold and between roughly −2° and 10° of elevation. I sampled 32 directions at 0°, 5° and 10° for each of four variants. At 180 pixels nominal length the [angle comparison](angles.csv) found 2.52% mean missing area in the first build (.mask) and 1.25% with the new wheels and surface selection (.ring36). The worst case changed from 5.17% to 3.36%. These figures count missing pixels against the complete projection. Holes and added coverage have different effects, so extra pixels earn no credit.

The wider 320-pixel stress test includes an 18° elevation that would normally use full detail. Its [first build](first-area.csv) had 3.604% median missing area.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 1.837% of filled pixels. The largest loss was 6.137% overall and 2.498% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 347. The study covers 542 marks in 15 views. The six shown include view 12, which has the largest average offset (28.84 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.170 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 971,200 interior rays and the tested vertices. The [rim survey](edges.csv) checked 11,460 points across 52 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.169 mm. Proximity is checked separately from panel ownership.

[Round 436](../round436) describes the headlamps, indicators, fog lamps, brake lamps and four auxiliary units. This round retains those units and rechecks their attachment and controls after the changes above the waistline.

## Operation and cost

[Instrument panel](instruments.jpg) · [Cockpit during the stage launch](cockpit.jpg)

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 126 source observations. The largest distance to a light's own cover triangle was 0.0195 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 78 individual lamp failures. The [panel tests](travel.csv) cover 1,188 poses and [release tests](release.csv) cover 15 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,294 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 814 tests.
