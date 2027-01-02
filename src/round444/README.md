# Hiryu 18T · Round 444

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-444-Fleet-Solo.html) · [Earlier body study](../round352) · [Previous round](../round443)

This follow-up to [Round 441](../round441) reshapes the windscreen and the liftgate glass on the three-door hatch. The centre of each sheet stands out from the posts. The lower edge wraps farther around the body than the top. Both panes now have rounded corner seals on painted returns. The original fictional name, graphics and colours remain.

![Hiryu 18T front and rear glass](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


[Form A-5473, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=2) sets 4,080 mm length, 2,450 mm between axles, 865 and 765 mm overhangs and 1,690 and 1,695 mm widths at the axles. These take precedence over the dimensions on the [road drawing](https://getoutlines.com/blueprints/car/mazda/mazda-323-gtr-1992.gif).

I compared the [four elevations](<https://getoutlines.com/blueprints/car/mazda/mazda-323-gtr-1992.gif>) and [three-door drawing](<https://www.the-blueprints.com/modules/vectordrawings/preview-wm/1992_mazda_323_gtr.jpg>) with [the rally car from above](<https://notenoughcylinders.com/wp-content/uploads/2026/11/en-mazda-323-gt-r-rallye-ardeche-1024x683.jpg>), the [front three-quarter view](<https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Mazda_Familia_GT-R_GoT24.jpg/1280px-Mazda_Familia_GT-R_GoT24.jpg>), a [rear side view](<https://clc.nazwa.pl/Foty/Mazda323BGspoilerb.jpg>) and two views of the spoiler over the rear seal ([one](<https://i.ebayimg.com/images/g/gCsAAOSwPCVYB8zj/s-l1200.jpg>), [two](<https://clc.nazwa.pl/Foty/Mazda323BGspoilerc.jpg>)). The [loose windscreen](<https://www.autoglasswarehouse.com.au/mazda-323-7-1989-to-5-1994-3dr-5dr-hatch-front-win>) and the [heated rear screen for the three-door](<https://www.autoglasswarehouse.com.au/mazda-323-familia-3dr-hatchback-7-89-to-1-94-bg10~282853>) help separate the shape of the glass from the border, wipers and overlapping bodywork. Those images show a contour. They do not supply measured curvature radii.

### Glass from the loaded mesh

![Front and rear sections](sections.jpg)

The front aperture narrows from 1,402 mm at the cowl to 1,060 mm at the roof. I moved the posts and reshaped the inner roof and its three ribs to clear the outer panel. The windscreen base, black finisher and spindle mounts follow the curve across the cowl. The rear opening narrows from 1,310 to 980 mm. A dark band under the visor and thirteen fine heater lines at high detail sit behind the rear glass. These lines are a visual detail.

The revised lower front corners improve from 6.28 to 5.11 pixels and the lower rear corners from 4.48 to 3.04. At the centre of the rear base the mean error of four points rises from 2.99 to 3.81 pixels. The front header corners go from 4.68 to 4.81 and the cowl centre from 9.70 to 9.73. The lower seal and the edge of the glass are partially hidden by trim and parked wipers.

The [attachment audit](attachments.csv) identifies the fixed front parts and the parts that travel with the liftgate, including the blade, seal and heater. The [inner roof probe](header.js) captures the upper cabin geometry above 1,190 mm. Its [contact check](headroom.csv) found no crossings with exterior trim, sheet metal or glass in the four tested configurations.

The dimensions below are in millimetres on the game model. Sweep is the distance from the chord between the posts to the centre, forwards on the windscreen and rearwards on the back glass. Rise is the vertical offset. Bow is the component perpendicular to the plane through the two post chords. The middle measurement uses the row nearest halfway through the centreline in plan. The [section coordinates](sections.csv) cover the earlier high-detail car and all four distinct revised meshes.

| Glass | Section | Width | Sweep | Rise | Previous bow | Revised bow |
|---|---|---:|---:|---:|---:|---:|
| Front | Upper | 1060 | 38.0 | 16.0 | 20.6 | 34.3 |
| Front | Middle | 1238 | 58.5 | 24.0 | 27.7 | 52.2 |
| Front | Lower | 1402 | 78.0 | 14.8 | 28.5 | 55.3 |
| Rear | Upper | 980 | 32.0 | 16.0 | 24.4 | 33.0 |
| Rear | Middle | 1148 | 58.7 | 18.1 | 40.4 | 52.1 |
| Rear | Lower | 1310 | 84.0 | 8.0 | 49.4 | 61.0 |

### Camera check

I reused 24 fixed camera fits with identifiable glass marks. The [screen-only comparison](camera-glass.csv) projects the same physical points on each mesh, including the corners, independently of the nearest-surface calculation below. Distances are in pixels at each reference image's working resolution. A projected outline depends on the camera pose, seal width and visibility under the visor. It cannot determine a unique three-dimensional curve. The drawings, detached panes and photographs constrain the shape. I could not verify factory glass radii or an exact scanned surface.

| Landmarks | Picks | Mean before | Mean after | Largest after |
|---|---:|---:|---:|---:|
| Front | 108 | 6.22 | 5.84 | 25.67 |
| Rear | 33 | 7.44 | 6.81 | 21.00 |
| All | 141 | 6.50 | 6.06 | 25.67 |

[A8 · snow](https://racecarsdirect.com/content/UserImages/111978/604836.jpg?v=1) · [A8 · front quarter](https://racecarsdirect.com/content/UserImages/111978/604837.jpg?v=1) · [A8 · rear quarter](https://racecarsdirect.com/content/UserImages/111978/604838.jpg?v=1) · [Stage · number 11](https://tech-racingcars.wdfiles.com/local--files/mazda-323-bg8-gtr/sx0.jpg) · [Stage · number 21](https://media-eu.invisioncic.com/m304542/monthly_2007_06/76.jpg.a87ffae1a5319e5b1e6fd1cc37aedd78.jpg) · [Fassina · front](https://www.rallyplus.net/wp-content/uploads/2015/10/RCS10_P090-091.jpg) · [Forest · grille](https://www.gotothegrid.com/storage/ads/QF3e6QjEPlqPC37pXo3hhcCxSjBjqmDWgQxKnAUc-800.webp) · [Number 319 · plan](https://notenoughcylinders.com/wp-content/uploads/2026/11/en-mazda-323-gt-r-rallye-ardeche-1024x683.jpg) · [Exhibit · right wing](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/EMS_2024%2C_Essen_(P1032231).jpg/1280px-EMS_2024%2C_Essen_(P1032231).jpg) · [White · head-on](https://image-automesseweb.com/wp-content/uploads/2026/09/04_AMW_260913_mazda-323_-1200x800.jpeg) · [White · tail](https://image-automesseweb.com/wp-content/uploads/2026/09/05_AMW_260913_mazda-323_-1200x799.jpeg) · [White · right side](https://image-automesseweb.com/wp-content/uploads/2026/09/00_AMW_260913_mazda-323_.jpeg) · [White · left quarter](https://image-automesseweb.com/wp-content/uploads/2026/09/03_AMW_260913_mazda-323_.jpeg) · [White · left profile](https://gazoo.com/-/media/TMC/gazoo/ilovecars/lifestyle/ashikaga/23/11/13/familia/15.jpg?rev=b3d93d84d8604292941fdca625ae9ece&sc_lang=ja-JP&la=ja-JP&h=562&w=844&hash=83D051F3B74709D52160B6A3C58E52A2) · [White · low front](https://gazoo.com/-/media/TMC/gazoo/ilovecars/lifestyle/ashikaga/23/11/13/familia/01.jpg?rev=eadae3ec9bc448528b63ff8c48da82d8&sc_lang=ja-JP&la=ja-JP&h=562&w=844&hash=48CC5867A4CC76E1F594C8753E7E53DF) · [White · rear pillars](https://gazoo.com/-/media/TMC/gazoo/ilovecars/lifestyle/ashikaga/23/11/13/familia/10.jpg?rev=5f1aac61e01e4db98ffb80bcaf061a08&sc_lang=ja-JP&la=ja-JP&h=562&w=844&hash=A5FF14CF33B6DD777241321C27E30CAF) · [Red · shoulder](https://meisha.co.jp/wp-content/uploads/2020/08/248-7p01-1.jpg) · [Red · upper glass](https://gazoo.com/pages/contents/article/meisha_100ps/150729/top.jpg) · [Stage · bonnet](https://meisha.co.jp/wp-content/uploads/2020/08/248-8p04-1.jpg) · [Red · left rear](https://barnfinds.com/wp-content/uploads/2021/04/1993-Mazda-323-GTR-4WD-side1-e1619194644979-630x390.jpg) · [Red · right rear](https://barnfinds.com/wp-content/uploads/2021/04/1993-Mazda-323-GTR-4WD-side2-e1619195023449-630x390.jpg) · [Red · low rear](https://www.carthrottle.com/sites/default/files/uploads/posts/2021/02/a51b340cbf84280f44b2bc6880161dce.jpg?width=1600&aspect_ratio=1:1) · [Grey · front](https://i.redd.it/b4uk3hwlc3k71.jpg) · [White · ducts](https://benzin.fra1.digitaloceanspaces.com/lead/original/img_5f184abc4bb48.jpg)

The mean image distance across 1,107 landmarks changed from 8.10 to 8.07 source pixels. It fell in 13 of 24 views.  The largest remaining offset is 47.00 pixels at the tailpipe mark in view 11. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor.

### Moving parts

The [wiper probe](sweeppane.js) checks 33 points along each blade at 129 positions from park to the sweep limit. The [full sweep](sweepglass.csv) covers 1,548 blade positions and 51,084 samples. Each point projected onto the glass. No moving arm intersected the body or another moving arm in these poses. Angles use the game's local wiper plane. Clearance measures the blade rail above the glass. The model does not simulate rubber compression or water removal.

| Screen | Blade | Length | Park | Limit | Rail clearance |
|---|---|---:|---:|---:|---:|
| Front | 1 | 475 mm | 4.9° | 85.6° | 2.19–3.56 mm |
| Front | 2 | 450 mm | 5.0° | 103.0° | 2.20–3.52 mm |
| Rear | 3 | 412 mm | 4.7° | 130.7° | 2.18–3.46 mm |

I checked the [padded cage and crew](crewpane.js) above 880 mm against the shell, glass and exterior trim at rest. The [contact table](cageroof.csv) includes both crew detail levels. There were no intersections. Both [door mirror feet](mirrors.csv) touch the door on all four meshes. The smallest clearance from the mounting to a side window is 6.68 mm.

The [opening check](openings.csv) moved 4 panels one at a time through 692 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. I also checked the [night kit](night-clearance.csv) and smaller first motions on the [day car](first-motion.csv) and [night car](night-first-motion.csv). The [minimum-detail views](minimum.jpg) show both panes and their corner seals.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

At long range Hiryu 18T uses 376 triangles for all the wheels together. Each tyre has a continuous tread and an inner face. The outer dish uses the original rim material. The rings reference existing skinned vertices. Close-ups, inspection, panel movement and crash damage use the original full geometry. The [wheel test](rollcheck.js) compared the [submitted indices and wheel motion](rotation.csv) with the bone transforms at all 32 headings in six builds. It exercises steering, vertical movement and spin. Peak position error was 0.000000 mm.

The camera uses this index set only at a distance of at least 24 m, below the 88-pixel threshold and between roughly −2° and 10° of elevation. I sampled 32 directions at 0°, 5° and 10° for each of four variants. At 180 pixels nominal length the [angle comparison](angles.csv) found 2.38% mean missing area in the first build (.mask) and 0.45% with the new wheels and surface selection (.ring36). The worst case changed from 6.20% to 1.62%. These figures count missing pixels against the complete projection. Holes and added coverage have different effects, so extra pixels earn no credit.

The wider 320-pixel stress test includes an 18° elevation that would normally use full detail. Its [first build](first-area.csv) had 3.505% median missing area.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.763% of filled pixels. The largest loss was 2.632% overall and 1.301% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 352. The study covers 1,107 marks in 24 views. The six shown include view 11, which has the largest average offset (17.39 source pixels). Image resolutions differ. The full table lists each observation. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 0 | 0 |
| Largest sampled rim distance | 0.170 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 922,400 interior rays and the tested vertices. The [rim survey](edges.csv) checked 9,736 points across 40 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.145 mm. Proximity is checked separately from panel ownership.

[Round 441](../round441) records the lamps, wing repeaters, high stop and night kit. I retained those units and rechecked their attachment, switching and individual failures.

## Operation and cost

[Instrument panel](instruments.jpg) · [Cockpit during the stage launch](cockpit.jpg)

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 120 source observations. The largest distance to a light's own cover triangle was 0.0424 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 60 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 12 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,294 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 815 tests.
