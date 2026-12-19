# Build 166 · Xebec 24V

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-166/src/round166/Seed-Rally-86-166-Xebec-Solo.html) · [Compare 26 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-166/src/round166/Seed-Rally-86-166-Xebec-Views.html) · [Build 165](../round165/README.md)

Open either download in a browser. The Solo build selects the Group 4 Xebec on a fresh profile. In the gallery, use **B** to compare the two builds and the arrow keys to change the view. Select a picture to enlarge it.

![Xebec 24V with the revised canopy and low front wings](three.jpg)

## Lancia Stratos HF Group 4

The target is the round-arch 1977 Monte Carlo car. The profile and plan drawings use the wheel centres as reference points. The 24-valve specification gives a 2,180 mm wheelbase and a 3,710 × 1,810 × 1,140 mm body. The roof deflector and aerial extend above the main roof. Xebec retains number 39, its own colours and the previous mechanical setup.

The windscreen curves around both sides of the cockpit. Its lower edge sweeps back 515 mm from the centre to the posts. The top edge sweeps back 170 mm. The roof widens behind the brow, and each side window turns upwards into a rounded corner in front of the rear pillar. The cage follows the revised pillars. The two seat centres moved 49 mm inboard on each side.

The door skin folds along a rising waist crease. Its rear seam angles forward towards the sill. The roof deflector forms an open bridge above the cabin. The other spoiler rises from the rear clamshell across the whole deck. Opening the engine cover carries that lip and the louvres with it. The front cover carries the lamp pods. The windscreen and its seal remain on the centre section.

| Camera | Build 165 | Build 166 |
|---|---|---|
| Side profile | ![Previous side](before-flank.jpg) | ![Revised door and sill](flank.jpg) |
| Canopy | ![Previous glass](before-canopy.jpg) | ![Revised screen](canopy.jpg) |
| Pillars | ![Previous pillars](before-glass.jpg) | ![Revised glass return](glass.jpg) |
| Plan | ![Previous roof](before-plan.jpg) | ![Revised roof and screen arcs](plan.jpg) |
| Rear | ![Previous lip](before-aft.jpg) | ![Revised tail and roof deflector](aft.jpg) |

## Measurements

These are model measurements. The local curvature comes from the drawings and photographs. A factory surface scan would be needed to verify an exact match. Restoration details vary between individual cars.

| Feature | Build 165 | Build 166 |
|---|---:|---:|
| Windscreen width between lower corners | 1,402 mm | 1,148 mm |
| Windscreen width between upper corners | 1,061 mm | 804 mm |
| Lower seal centre above ground | 746 mm | 759 mm |
| Upper seal centre above ground | 1,096 mm | 1,074 mm |
| Main roof crown above ground | 1,140 mm | 1,140 mm |

[Section measurements](contours166.csv) give the coordinates in millimetres for one half of each symmetric body. Use the last column for the distance behind the front axle. The station ID is a mesh index. The [measurement script](contours166.js) checks the corresponding glass vertices on both sides. In Build 166 all 2,193 samples along the wiper sweep land on glass, and all 55 central sightlines from the driver’s eye reach the screen first.

## Checks

- All [40 Xebec configurations](audit166.csv) passed at four quality levels with day and night lights and five tyre selections. The 4,284-triangle shell including glass has no open edges, non-manifold edges or winding conflicts. Road rendering used 4,298–5,050 triangles and four vehicle draw calls across 32 headings per configuration. The budget is 2,400–5,100. Close views retain up to 27,811 triangles including the crew.
- The rear suspension towers sit inside the wheelhouses. [Straight tyre checks](clearance166.csv) covered all four corners at two quality levels with four tyre types. Minimum gaps measured 43.75 mm at rest, 35.65 mm at 50 mm compression and 14.80 mm at 100 mm. Steering and crash deformation can change those gaps.
- All [22 panel and impact tests](impact166.csv) passed. The [test script](impact166.js) covers hinge travel and return, lamp ownership and retraction, mirror and bumper loss, and lamp impacts.
- All [156 fleet regression cases](regression166.csv) passed across 39 cars. The repository test suite passed all 67 tests. Both compressed copies reproduced the web build byte for byte.
- The Solo and packaged web builds both entered a running stage in Chromium. The comparison gallery passed desktop and mobile checks. Its studio views hide the crew for visibility. The driver camera follows each build’s own eye point.

## Drawings and photographs

- [FIA · Stratos HF, form 640](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_640_group_4.pdf#page=2)
- [24-valve technical data · page 12](https://automotivemasterpieces.com/file/5q61QY4r80#page=12)
- [1976 rally car · elevations and plan](https://getoutlines.com/blueprints/2353/1976-lancia-stratos-rally-coupe-blueprints)
- [1977 Monte Carlo · plate 6](https://media.spotmodel.com/docs/Italeri/3654.pdf#page=6)
- [Stellantis Heritage · works car profile](https://www.media.stellantis.com/cache/f/e/2/3/0/fe2309f8d81e3b973c642370db5ef7c15cc371e7.png)
- [Windscreen · high front view](https://images.squarespace-cdn.com/content/v1/583c9490be659429d110c269/1669244238773-F0MSXTUNKSEP0GJZEENF/E15-15_smaller.jpg)
- [Rear pillar, door and latch](https://storage.ghost.io/c/62/cf/62cf4eaa-3504-4d7c-bf19-95873eb32115/content/images/2025/09/41976-lancia-stratos-hf-group-4-specification.jpg)
- [Window return and roof spoiler foot](https://www.planetcarsz.com/img/carros/galeria/2023/09/lancia-stratos-hf-1976-079-20230930131804-1600x1066.jpg)
- [Italeri · clamshell and cabin drawings](https://www.italeri.com/uploads/news/TERRG69M8qJDR8jitcQm3bCMZtJimu5XH0zhK5GI.pdf#page=2)
- [Monte Carlo · 1977 photographs](https://rallyazores.blogspot.com/2010/12/rallye-monte-carlo-1977.html)
- [Red Bull · Munari and the nose lamps](https://www.redbull.com/es-es/motor-rally-wrc-montecarlo-sandro-munari-rey-montana-lancia)
- [Ecurie · lamp panel, sides and tail](https://www.ecurie.co.uk/blog/2025/9/15/group-4-greatness)
- [Ecurie · San Remo car with both covers raised](https://www.ecurie.co.uk/blog/2023/2/12/xs1g7ejkwzqg4fagovfdnjofu8w85g)
- [Petrolicious · cockpit and controls](https://petrolicious.com/blogs/articles/this-ex-jolly-club-group-4-lancia-stratos-lives-on-lake-como)
- [Detail · steering wheel and dashboard](https://www.pinterest.com/pin/346214290088507538/)
