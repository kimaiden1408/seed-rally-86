# Petrel M4 · Round 428

[Compare 33 pairs](study.html) · [Play offline](Seed-Rally-86-428-Fleet-Solo.html) · [Earlier body study](../round337) · [Previous round](../round427)

The revised Petrel follows the second evolution of the 205 Turbo 16. The bonnet slopes into a new screen profile and a narrower roof. The forward blade has a rolled lip and a curved outer tip. The rear blade tapers into rounded ends with bolted stays. The wing returns, door slider, release handle, mirror shells, intake screen, lower sill and front and rear lamp clusters also changed. The car keeps its original diving bird, number and two-tone paint.

![Petrel M4 exterior and lamp details](details.jpg)

## Shape and references

![Scale drawing from the game mesh](elevations.jpg)


The [B-262 homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=2) specifies 671 mm from the front blade to the front axle, 2,540 mm between axles and 614 mm behind the rear axle. The total length is 3,825 mm in daytime trim. The [09/02 ET extension](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=59) specifies 1,770 mm across the front and 1,737 mm across the rear axle. The [cradle photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=65) show the tube frames and cooling system. The [rear and side views](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=66) show the slats, wing, rear opening and front blades. The competition car used a transverse four behind the seats, inclined 20 degrees rearwards.

The [four-view drawing](<https://www.the-blueprints.com/vectordrawings/show/21329/peugeot_205_t16_evo_2/>) was useful for the stance, wing, window shapes and overhangs. I checked the [front apron variants](<https://www.wrcwings.tech/2025/07/02/peugeot-205-turbo-16-evolution-2-aerodynamics/>), [period rally view](<https://supercarnostalgia.com/blog/peugeot-205-t16-evolution-2-chassis-c208>) and [rear cover and wing](<https://www.flickr.com/photos/29687978@N02/26232753290>) against the six C209 photographs below. The measured dimensions come from the homologation papers. The images determine which body fittings to follow.

[Left side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214802062-DWSQB4EVAXILWDW0XCMX/4058_10692500_5.jpg) · [Front](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214842200-R2ECXUA3O3DHSWVBVCOG/4058_10692500_50.jpg) · [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214806581-O8WB1U8H5U60QF4TXCNB/4058_10692500_11.jpg) · [Right side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214839047-VJEL9AM32XF0RN435WWA/4058_10692500_47.jpg) · [Front right](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214798012-R7KG3Z168NKUD6727EO2/4058_10692500_0.jpg) · [Rear left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214798000-7DB9KQ1BW8DS98K36PIX/4058_10692500_1.jpg)

The mean image distance across 203 landmarks changed from 6.87 to 6.63 source pixels. It fell in 6 of 6 views.  The largest remaining offset is 26.79 pixels at the sill start mark in view 6. These image measurements are sensitive to the camera fit, curved outlines and the choice of anchor. Wheel marks are restricted to rim geometry. The exhaust pick falls within the open pipe and therefore has to project to its lip.

The [opening check](openings.csv) moved 4 panels one at a time through 1,028 nonzero positions. There were no intersections with the fixed structure, mechanical assembly or tyres at the four tested suspension heights in those poses. The closed stop can include contact along mating edges and trim. The sweep does not cover simultaneous openings or a deformed chassis. The bonnet seam stops at the cowl. The narrow outer returns around the rear arches lift with the clamshell, leaving the inner guards with the frame. The free edges of the shell form exactly [two underside loops](boundaries.csv), 116 at the front and 110 at the rear.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts. This includes the flare, lining, side inlet, sill and bumper geometry.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and 4 mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.763% of filled pixels. The largest loss was 3.191% overall and 0.696% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [extended tyre sweep](fulltravel.csv) checked 1,904 static poses at 10 mm height intervals. It includes every degree from −27° to 27° at the front. No tyre triangles intersected the body shell at these positions.

The [camera comparisons](cameras.jpg) use the same picks and transforms as round 337. View 1 has 36 marks with a mean offset of 4.55 pixels. View 2 has 25 marks with a mean offset of 5.48 pixels. View 3 has 20 marks with a mean offset of 4.98 pixels. View 4 has 35 marks with a mean offset of 5.76 pixels. View 5 has 43 marks with a mean offset of 7.79 pixels. View 6 has 44 marks with a mean offset of 9.28 pixels. Each [projected point](profile.csv) comes from the nearest triangle to an earlier 3D landmark. The [coordinates and cameras](profile.json) exclude wheel centres. Reused landmarks give a local check of the fitted model, including hidden points. They do not measure the accuracy of every contour. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 50 | 0 |
| Largest sampled rim distance | 3.793 mm | 0.170 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 411,200 interior rays and the tested vertices. The [rim survey](edges.csv) checked 5,660 points across 32 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.166 mm. Proximity is checked separately from panel ownership.

The tilted main lenses have moulded crowns, silver shelves and fluted glass. Each of the four removable lamps has a domed front, reflector and stepped collar. I used this [detached amber lens](<https://www.aliexpress.com/item/1005010545030737.html>) to study the ribbing and outer corner. The separate painted strip and tube around the indicator are gone. One lens now wraps around the wing, with a gasket and mounting tray that follow its outline. The [signal test](../../tests/signals380.test.cjs) checks the flutes and the visible amber cover between flashes.

The [loose early rear lenses](<https://www.classic-parts-finder.com/en/car-parts/peugeot/205/bodywork/pair-of-taillights_11898>) show the high red section and small clear window beside the lower red section. Those sections and the amber return share the same curved surface. The grille upright ends outside the clear opening. The colour divisions follow the photographs. Beam spread, filament placement and weather switching remain game approximations.

I also matched the [centres of the light units](lamp-centres.csv) directly to the photographs. This tracks the same component through each revision. The projected point is the lamp anchor, so the result includes camera error and the uncertainty of picking a centre in a photograph.

| Aperture | Picks | Previous mean (px) | Current mean (px) |
|---|---:|---:|---:|
| Headlight | 6 | 3.31 | 3.33 |
| Outer lens | 6 | 4.11 | 3.28 |
| Tail light | 6 | 7.18 | 6.34 |
| Combined | 18 | 4.87 | 4.32 |

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 84 source observations. The largest distance to a light's own cover triangle was 0.0001 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 48 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 3 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 4,594 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 66 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 803 tests.
