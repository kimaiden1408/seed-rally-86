# Ardent 5T · Round 335

[Play Solo 335](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-335/src/round335/Seed-Rally-86-335-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-335/src/round335/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## 1985 Sport quattro S1 E2

This continues the Ardent from [219](../round219/README.md), [220](../round220/README.md), [221](../round221/README.md) and [222](../round222/README.md). The game uses its own Ardent lettering, A emblem, 5T designation, race number and plates.

The dimensional anchors are the 2,224 mm wheelbase and 1,111 / 905 mm overhangs in [B-264, p. 56](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=56) and [the later body extension, p. 73](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=73). The model uses a 4,240 by 1,860 mm footprint and a roof height of 1,344 mm. The wing extends above the roof. The [earlier multi-view drawing](https://www.car-drawings.narod.ru/images/audi/audi-sport-quattro-s12.gif) helps locate the passenger cell. The large wings, lamp rack and radiator cover follow the [RE10 gallery](https://www.ecurie.co.uk/blog/2022/10/11/1985-audi-quattro-s1-e2-group-b-works).

### Six matched cameras

I marked the same features on the photographs, estimated camera positions with the wheelbase and a shared set of 3D landmarks, and projected the two models without changing cameras. The 900 × 600 images include both pairs of wheel centres, roof and glass edges, lights, intake, vents and rear wing where visible. The [paired views](checks.jpg) show a selection. [Every observation](alignment.csv) includes the reference coordinates, model positions and reprojection distances. [Camera matrices](cameras.csv) use metres, positive to vehicle left, aft of the front axle and up from the road. Divide the projected first and second coordinates by the third.

| Source view | Points | 334 mean (px) | 335 mean (px) | 335 max (px) |
|---|---:|---:|---:|---:|
| [Right side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505400405-G223WNJZYXH8HKNVSEUY/1985-Audi-Quattro-S1-E2-Group-B-Works1303769_.jpg) | 38 | 8.56 | 6.29 | 13.71 |
| [Front](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505401507-YLLCA1WIQGK9TW8S5R6H/1985-Audi-Quattro-S1-E2-Group-B-Works1303771_.jpg) | 29 | 12.07 | 7.17 | 17.39 |
| [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505402515-L8WS278OLJ3JI03RA7HV/1985-Audi-Quattro-S1-E2-Group-B-Works1303772_.jpg) | 20 | 8.26 | 5.42 | 10.11 |
| [Front left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505414786-OZM3VJFPVNSEG51XURGD/1985-Audi-Quattro-S1-E2-Group-B-Works1303806_.jpg) | 38 | 11.77 | 8.65 | 21.94 |
| [Front right](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505391312-92XZBNJSA3W4BIZERQ9D/1985-Audi-Quattro-S1-E2-Group-B-Works1303765_.jpg) | 37 | 10.92 | 6.92 | 15.92 |
| [Rear left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1665505395534-SC9HSVJ1VYUZ3HJN4S9A/1985-Audi-Quattro-S1-E2-Group-B-Works1303766_.jpg) | 38 | 8.40 | 7.54 | 24.56 |
| **All views** | 200 | 10.05 | 7.13 | 24.56 |

The [41-point side trace](profile.json) provides a second comparison using the same side photograph. Its average absolute height discrepancy fell from 30.9 to 17.3 mm on the scaled trace. The biggest remaining projection difference is at the front of the door glass seen obliquely past the mirror. Wheel offsets, ride height, hidden corners and lens perspective limit these comparisons. They describe the fit to these images. A separate survey would be required to establish manufacturing tolerances.

## Revised assemblies

* **Body.** The crown rises behind the screen and runs into the sloping quarter. A narrower windscreen seal, two radiused side openings, an outer quarter rail and smaller tapered mirrors follow the door profile. The forward and rear wheel openings use different curves and inner returns.
* **Lighting and panels.** The main headlights and indicators are separate from the two-level six-lamp rack. The ventilated rear cover carries the wing. The lamps and rear glass stay fixed. The model approximates the lift-off motion with a short pivot at the base of the screen. In the [panel study](open.jpg), the cooling fans remain in the car.
* **Cockpit.** The revised wheel boss, key bank, intercom, microphone cable, seat trim, door pulls and white inner pressings use the [RE10 and Goodwood dashboard images](../round221/README.md#photo-references). Door cards and the short opening windows now travel with the doors.
* **Powertrain.** The five plug positions follow the canted block. The shallow ribs, cable rail, runners, regulator, relay tray, reservoir lines and heat shield use [RE10 and RE09 engine and underside references](../round222/README.md#photographs-and-technical-evidence). The twin fans sit aft of a repositioned radiator. The single outlet turns down to 254 mm at the exit. The simulation samples cooling and exhaust height at the revised positions.
* **Axles and damage.** Front suspension pockets, a rear bridge recess, a raised tunnel and a separate exhaust recess allow wheel travel. The 100 mm visual bump limit affects the mesh. Suspension forces and the six ratios are retained. The [one 92-edge opening](boundaries.csv) is the sump and subframe aperture. The guard and drivetrain remain separate. The glass splitter retains the panel and fracture identity of each fragment.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 8,954 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 472 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 12 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Wheel housing envelope](wells.csv) | 240 samples on gravel and tarmac. Minimum estimated gap -74.2 → 18.5 mm |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 3,775–4,594 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 554 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.

All 612 nonzero opening samples cleared the surrounding body. At rest the exact triangle probe counted shared edge contacts on the bonnet and two doors. The samples cover discrete poses with the other panels closed and the undeformed shell. The mechanism, buried pipe paths, brace clearance and small switch labels are reconstructions. The [open-lid view](../round222/README.md) and [engine documentation](../round222/README.md) show the evidence used for hidden parts.
