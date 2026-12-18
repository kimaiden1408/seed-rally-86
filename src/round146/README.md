# Torvo 20 · Ford Escort RS2000 Maxi

Build 146 · F2 Kit Cars · Car 22

![Build 145 on the left and Build 146 on the right in the same cameras](preview.jpg)

[Five angles](comparison.jpg) · [Body and plan](body.jpg) · [Cockpit and cutaway](cockpit.jpg) · [Night equipment](night.jpg) · [Lamp states](lights.jpg) · [Measurements](measurements.json)

## Which Escort

The body follows the July 1997 kit variant in [FIA A-5450](https://historicdb.fia.com/car/ford-escort-rs-2000-mk3). The main visual reference is [Gordon Spooner Engineering's P2 FMC](https://onemoreford.co.uk/blogs/interesting-cars/p2-fmc/), built for Gwyndaf Evans. The photographs show the car later in its life. The white paint and burgundy stripes take their colours from those photographs. The game keeps its own number, graphics and plate. This represents a particular configuration, and the cockpit and livery may differ from those at the 1997 Ulster and Manx rallies.

| Reference | How it informed the model |
| --- | --- |
| [09/02 ET, PDF page 46](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=46) | The facelift measures 4,140 mm long. The 772 and 843 mm model overhangs preserve the 2,525 mm wheelbase within the stated tolerances. |
| [10/01 VK, page 54](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=54) | Four louvres per bonnet vent and the 1,000 mm hatch wing. |
| [14/02 VK, page 67](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=67) | Front and rear three-quarter views and the maximum body widths of 1,800 mm at the front axle and 1,830 mm at the rear. |
| [Page 74](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=74) and [page 75](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5450_group_a.pdf#page=75) | Bumper apertures, relocated rear wing, endplates and arch extensions. |
| [Base Escort drawing](https://model-copy.info/images/product_images/original_images/ford_0673.jpg) and [P2 FMC profile](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-6.jpeg) | Glass outline, scuttle, roof, quarter windows, hatch slope and door cut lines. The rally photos take priority for wheel arches, trim and aero. |
| [Front quarter](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-2.jpeg) | Oval upper grille, paired reflectors, clear corners, catches, cooling mouth, brake ducts, lower slots and bumper returns. |
| [Rear](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-7.jpeg) and [right quarter](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-5.jpeg) | Hatch seam through each lamp, round inner optic, low clear and amber inserts, plate recess, rear outlet, wing mounts and right sill exhaust. |
| [Dashboard](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-3.jpeg), [levers](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-10.jpeg) and [boot](https://i0.wp.com/onemoreford.co.uk/wp-content/uploads/2025/07/P2FMC-1.jpeg) | Left-hand drive, three instruments, switch bank, navigator equipment, blue selector stand, upright handbrake, extinguisher, spare and harness bar. |

## Fit to the photograph

![Comparison of the upper profile against 25 points from P2 FMC](profile.png)

The model test intersects the shell and glass with 25 vertical planes. The wheel centres set longitudinal scale and pitch. The vertical scale assumes 1,345 mm overall height and a 310 mm hub height. The roof scoop, antenna and wing are excluded.

Mean absolute difference from the same trace used to fit the model fell from **64.64 to 2.88 mm**. The largest difference fell from 163 to 10 mm. This is a consistency check. Perspective, suspension setup and image resolution limit real-world accuracy.

The visible headlamp outline measures 321 × 132 mm per side in front projection. Each rear lens measures 433 × 176 mm in rear projection. These are reconstruction dimensions. Lens depth, tracks, cabin coordinates, wing chord and endplates, the optional four-lamp pod and concealed surfaces are estimates. The model uses original procedural geometry. The powertrain and handling parameters remain unchanged.

## Rendering and checks

| Configuration | Exterior triangles | Interior triangles | Whole car with crew | Draw calls |
| --- | ---: | ---: | ---: | ---: |
| Build 145 High | 8,156 | 1,750 | 25,206 | 7 |
| Build 146 High | 9,057 | 1,998 | 26,569 | 7 |
| Build 146 Very Low | 7,911 | 1,602 | 21,765 | 6 |
| Build 146 High with night equipment | 9,929 | 1,998 | 27,441 | 7 |

The daytime High exterior remains under the 9,138-triangle regression limit. The older 5,600-triangle body and cabin goal and four-call goal remain exceeded. The shell has 12 boundary edges around the open engine floor, down from 21. The audit found no collapsed triangles, winding conflicts or non-manifold edges.

- The build and all 181 tests passed. All 30 Torvo landmarks passed. The other 53 High reports and seven Very Low F2 reports match Build 145.
- Eight F2 cars passed the damage checks. The motion suite checked 130 wiper assemblies across 54 cars. Rendered light tests covered dipped and main beams, fogs, the night pod, sidelights, brake and reverse.
- The standalone file started offline with Torvo 20 selected in fresh Chromium profiles. Desktop WebGL 2 and emulated touch WebGL 1 completed the drive and pause checks with zero lost simulation time. Both used SwiftShader, so these runs cannot predict frame rates on a physical phone.
