# Round 378 · Limber 4×4

[Play this round offline](Seed-Rally-86-378-Fleet-Solo.html) · [Compare 30 pairs](study.html) · [Inspect the 436 landmarks](landmarks.html) · [Round 377](../round377/README.md)

Download each HTML file and open it in a browser. The two viewers work offline. The landmark viewer overlays each render with the points picked on its source photograph. It links to the original sources.

![Matched views of the two rounds](checks.jpg)

## What changed

The [Round 333 high roof](../round333/README.md) remains the starting point. The three supplied photographs guide the width of the nose, the short doors, the stepped brow, the square windscreen corners, the rear flares and the equipment on each side. The body has a pressed lower seam, a tapered door return and different lockers on the two sides. A second mirror sits on the passenger post. The roof has raised equipment supports, folded rails and flexible-looking aerials. The paint continues over the detachable panels.

The new nose has three staggered rows of openings with four blind pockets, a perforated lower guard, twin hanging rings and four curved round lamp covers. The outboard lamps sit inside the stamped corner returns. The near edge of the grille hides the far headlamp from the third supplied angle. The cab has two footwells around a sloping transmission cover. Three short wipers sweep down from the upper rail.

The tyres use staggered blocks around the shoulders, separate sidewalls and a recessed centre with two rings of fasteners. The chassis has formed rails which step over the shafts. The cab doors carry their own mirrors, and the side lockers, aerials, steps, mud flaps and roof cases can separate in smaller sections. The service door clears the fixed ladder.

## How closely the model fits

Each row compares the same projected points in the same cameras. Distances are image pixels after scaling the frame to a height of 720 px. The full-size group includes the supplied photographs.

| Sources | Shared points | Mean in 377 | Mean in 378 | Median in 377 | Median in 378 |
|---|---:|---:|---:|---:|---:|
| Three supplied views | 127 | 4.13 | 3.59 | 3.19 | 2.88 |
| Seven full-size views | 320 | 10.32 | 6.39 | 5.61 | 4.38 |
| Three views of a scale display | 113 | 14.42 | 11.94 | 9.12 | 8.39 |

[Source links and results by frame](views.csv) · [Observed and projected coordinates](observations.csv) · [Camera matrices](cameras.json)

Three new landmarks have no counterpart in 377. The points and cameras are manual estimates used during modelling, so these are fit residuals. They cannot establish factory dimensions. The [2019 exhibit](https://www.gukjenews.com/news/articleView.html?idxno=1185239) has a different screen surround. The [display](https://m.blog.naver.com/kevin1406/222411579305) helps with the rear and roof but has uncertain proportions. The median error grew on frames 6, 9 and 10. The passenger side is also visible in the [press image](https://www.yna.co.kr/view/AKR20250123064800504) and [equipment photograph](https://samyangchem.com/product_01/).

The [cab](https://www.metroseoul.co.kr/article/2015010600237), [base chassis](https://special.kia.com/en/kltv/cab-chassis-truck) and [suspension views](https://m.blog.naver.com/jsh2742341/222323990739) cover related vehicles. The exact switch layout, dial ranges, rear seating, equipment depths, underside routes and internal mounts remain estimates. All badges and markings in the game are original.

![Details from the in-game model](details.jpg)

## Browser and geometry checks

- The [surface checks](structure.csv) cover the shell with its glazing and 84 selected parts at High and Very Low. The closed surfaces had no open edges, winding conflicts or self-crossings in this sample.
- [976 hinge poses](hinges.csv) cover the bonnet, both cab doors and the rear door, day and night. Closed seam vertices within 0.000011 mm are listed separately. [1,760 tyre poses](wheeltravel.csv) include four spin positions, steering to ±0.53 rad and travel from −140 to +160 mm.
- The [17 running-gear poses](axles.csv) cleared the fixed skin and guards. The frame still touches 29–31 elements per pose. This count includes joint and mounting contacts. It leaves the exact linkage and routing clearances unresolved.
- [Light movement](lampTravel.csv) covers 124 bonnet angles at each of two detail settings. The test checks lens vertices, normals and glow points against the hinge transform. [Pane groups](panes.csv), [wiper paths](glazing.csv) and the [18,189 wet-screen samples](sweeps.json) check the glass coverage. [44 instrument and pedal cases](instruments.csv) compare the driving and display paths for engine speed, road speed and fuel.
- [Impact and release checks](impact.csv) cover four hinges, 35 removable assemblies, empty spaces and paired contacts. A blow near the inside edge of a front flap leaves the step attached. A central strike can reach both. [Save checks](restore.csv) cover all 19 legacy groups, the 35 named fittings in shuffled order and two ajar doors for each setup.
- The road exterior took four draws in each of 12 sampled directions, with 6,663–8,184 triangles at High by day and 5,724–7,167 at Very Low by night. The full workshop view used eight draws and 59,528 triangles with the panels closed. Opening panels, the cockpit, effects and scenery add cost.

The [lighting](lamps.js), [instrument](instruments.js), [glazing](glazing.js), [impact](impact.js) and [restore](saves.js) probes run as function expressions in the Solo page with the main loop paused and CarLights initialised. The impact probe takes a night flag and a [scenario](scenarios.json). These tests check the implemented geometry and scale functions. They do not certify the real vehicle’s electrical system.

The two viewers passed at 360 px and desktop widths. The gauge close-up is an unchanged control image. The other 29 pairs differ. The Solo page reached countdown without a script error. The build and all 650 project tests passed.
