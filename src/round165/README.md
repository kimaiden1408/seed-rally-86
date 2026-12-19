# Build 165 · Xebec 24V

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-165/src/round165/Seed-Rally-86-165-Xebec-Solo.html) · [Compare all 21 angles](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/xebec-165/src/round165/Seed-Rally-86-165-Xebec-Views.html) · [Previous build](../round164/README.md)

Download either HTML file and open it in your browser. Solo selects the Group 4 Xebec on a fresh profile. In the comparison, press **B** to switch between builds 164 and 165. Use the arrow keys to change angles.

![Build 165 front three-quarter view](three.jpg)

## 1977 Monte Carlo reference

The Xebec’s 2,418 cc transverse V6, 24-valve heads and 2,180 mm wheelbase point to the Lancia Stratos HF Group 4. The target is the round-arch competition car. The narrower car on the original FIA form and later square-arch conversions differ from this version.

| Dimension | Model target |
|---|---:|
| Length | 3,710 mm |
| Width | 1,810 mm |
| Height | 1,140 mm |
| Wheelbase | 2,180 mm |
| Front track | 1,490 mm |
| Rear track | 1,570 mm |

The competition dimensions come from the 24-valve data sheet on page 12 linked below. The width in the vehicle data changed from 1,860 to 1,810 mm. The procedural model uses section curves drawn from multiple elevations. Local curves, hardware placement and hinge positions are approximations. The car retains game number 39 and a simplified tricolour paint scheme. The 1977 Monte Carlo entry wore number 1. The game’s existing powertrain and setup remain in place.

## Comparison

| Camera | Build 164 | Build 165 |
|---|---|---|
| Side | ![Earlier profile](before-flank.jpg) | ![Revised profile](flank.jpg) |
| Rear | ![Earlier tail](before-aft.jpg) | ![Tail panel and rear louvres](aft.jpg) |
| Night | ![Earlier night lights](before-night.jpg) | ![Raised lights with pod](night.jpg) |
| Controls | ![Earlier dashboard](before-office.jpg) | ![Revised dashboard](office.jpg) |
| Covers | ![Earlier hinges](before-both.jpg) | ![Both clamshells open](both.jpg) |

The bonnet and front wings pivot forward with the headlights, indicators and radiator grille. At night the four auxiliary lamps share a removable mounting. The tail panel carries the red and amber lamps, reversing lamps, louvres and ducktail. The exhaust and roof lip have separate mounting points. The seven clocks, switch bank and trip meter use the game’s instrument system. The two main needles move with engine and road speed. The five smaller gauges use fixed readings.

## Checks

- [Xebec mesh and rendering](audit165.csv) covers 40 combinations of four detail levels, day and night, and five tyre selections. The 4,196-triangle shell including glass has zero boundary edges, non-manifold edges or winding conflicts. All 32 road headings per combination stayed within the 2,400–5,100 budget at 4,168–5,087 triangles and four vehicle draw calls. The detailed view retains up to 26,665 triangles with the crew.
- [Wheel openings](clearance165.csv) measures straight tyres on four compounds at two quality levels on all four corners. Minimum clearances were 43.75 mm at rest, 35.65 mm at 50 mm of bump and 14.80 mm at 100 mm. Steering, impact deformation and custom wheels can change these gaps.
- [Panel and collision checks](impact165.csv) records 22 day and night scenarios. [Test script](impact165.js) checks hinge motion and return, retraction, lamp buffers and isolated mirror and bumper loss. A night headlight impact can also take the nearby auxiliary pod with all four lamps.
- [Fleet regression](regression165.csv) checks 39 cars at two detail levels in daylight and darkness. All 156 passed. The earlier classes retain their own targets.
- Both the offline and packaged web builds loaded the Xebec and entered a running stage in Chromium. All 67 repository tests passed. Both compressed web files reproduced the web HTML byte for byte.

## Drawings and photographs

The homologation record and the competition data anchor the dimensions. Model-kit drawings and period photographs establish the silhouette, lamp positions and openings. Restored examples show the cockpit and hidden surfaces. The studio images above are renders of the game with the crew hidden.

- [FIA · Stratos HF, form 640](https://historicdb.fia.com/sites/default/files/car_attachment/1662976801/homologation_form_number_640_group_4.pdf#page=2)
- [24-valve technical data · page 12](https://automotivemasterpieces.com/file/5q61QY4r80#page=12)
- [1976 rally car · elevations and plan](https://getoutlines.com/blueprints/2353/1976-lancia-stratos-rally-coupe-blueprints)
- [1977 Monte Carlo · plate 6](https://media.spotmodel.com/docs/Italeri/3654.pdf#page=6)
- [Italeri · clamshell and cabin drawings](https://www.italeri.com/uploads/news/TERRG69M8qJDR8jitcQm3bCMZtJimu5XH0zhK5GI.pdf#page=2)
- [Monte Carlo · 1977 photographs](https://rallyazores.blogspot.com/2010/12/rallye-monte-carlo-1977.html)
- [Red Bull · Munari and the nose lamps](https://www.redbull.com/es-es/motor-rally-wrc-montecarlo-sandro-munari-rey-montana-lancia)
- [Ecurie · lamp panel, sides and tail](https://www.ecurie.co.uk/blog/2025/9/15/group-4-greatness)
- [Ecurie · San Remo car with both covers raised](https://www.ecurie.co.uk/blog/2023/2/12/xs1g7ejkwzqg4fagovfdnjofu8w85g)
- [Petrolicious · cockpit and controls](https://petrolicious.com/blogs/articles/this-ex-jolly-club-group-4-lancia-stratos-lives-on-lake-como)
- [Detail · steering wheel and dashboard](https://www.pinterest.com/pin/346214290088507538/)
