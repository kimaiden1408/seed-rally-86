# Esker KR · Peugeot 306 Maxi Evo 2

Build 137 revises F2 Kit Car number 17. The reference is the Peugeot Sport works car at the 1998 Monte Carlo Rally. Select **F2 kit cars → Esker KR** in the garage. Start a night stage to fit the bonnet pod and bumper lamps. The game keeps the Esker name, number 17, original graphics, fictional badge, handling, gearing and saved car ID.

[Build 136 and 137 side by side](comparison.jpg) · [Night equipment](night.jpg) · [Cockpit](cockpit.jpg) · [Measurements](measurements.json)

![Front, side, rear, overhead and detail views](body.jpg)

## What changed

The bonnet now rises from a slim central slot to a lower scuttle. The smooth outer creases lead into the A-pillars. Twin bonnet catches on each side replace the central extractor. The shoulder, side glass, door cuts, sloping rear screen and round filler covers follow the three-door body. The tarmac wheels use broader five-spoke centres with four fasteners.

The headlamps wrap around both front corners. The main and dipped reflectors sit behind a fluted surface next to clear indicator lenses. Two new tiles fit into the existing lamp texture. The lower intake has inset cooling fins, a centre divider, brake feeds and separate corner ducts. Daylight trim leaves the lower openings clear. Four shallow auxiliary lamps and two round lower lamps fit for night running.

The tail has tapered amber and red clusters, two hatch straps, a bumper-mounted registration plate, a lower outlet and a narrower raised wing. The foil is 1,000 mm across. The end cheeks occupy the 170 × 170 mm side envelope. The foil alone is thinner.

![Night equipment shown under studio lights](night.jpg)

## Crew and controls

The instrument hood flows into the switch panel. The co-driver has a recessed display and a separate trip computer. The driver's LCD remains live. The three-spoke wheel, sequential selector, hydraulic handbrake and three pedals retain the game's animated controls. The selector support, handbrake linkage and control locations are reconstructed from photographs and driver reach. The car uses the existing rally cage and seats.

![Driver view and roof cutaway](cockpit.jpg)

## Reference record

| Evidence | Use and limits |
| --- | --- |
| [Peugeot Sport archive](https://peugeot-sport.com/en/old_car/306maxi/) · [Panizzi at Monte Carlo, 1998](https://peugeot-sport.com/wp-content/uploads/2022/01/1998-rmc-team-panizzi-min-1920x1303.jpg) | Daylight front view, bonnet, colours, mirrors, aerials and wing. The game uses simplified colour fields and omits sponsor reproductions. |
| [FIA A-5510, 11/01 VK, opening drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=98) · [17/02 VK, dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=121) · [Wing photo](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=122) | The FIA scan includes Group A kit extensions. The earlier drawings provide the 1,296 mm inlet span, 14 mm divider and wing envelope. |
| [FIA 25/03 VK](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=145) · [Bumpers](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=148) · [Front grille](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=150) | July 1997 evolution. Cross-check for the revised corner profiles, projecting chin and upper slot. |
| [Beemax BX24026 five views](https://media.spotmodel.com/docs/Beemax%20Model%20Kits/BX24026.pdf#page=14) · [Dashboard assembly](https://media.spotmodel.com/docs/Beemax%20Model%20Kits/BX24026.pdf#page=6) | Secondary scale-kit drawings for roof and glass proportions, lamp row and instruments. |
| [Ex-works car gallery](https://www.mikadoracing.com/Annonce-2065415-PEUGEOT-306-MAXI-7-VITESSE-EX-USINE.html) · [Interior photograph](https://www.mikadoracing.com/annonces/images/2026_08/ed1df0f0b5a2486ff8f2dbd43c3ceccc.jpg) · [Other exterior views](https://commons.wikimedia.org/wiki/Category:Peugeot_306_Maxi) | Switch layout, selector, wheel, navigator instruments and hatch. Later cars and restorations vary in equipment. |
| [Peugeot 306 II Maxi specifications](https://tech-racingcars.wikidot.com/peugeot-306-ii-maxi) | Cross-check for the existing dimensional targets. The model measures 3,995 × 1,835 × 1,330 mm over the body with a 2,580 mm wheelbase. Mirrors, aerials, wing and auxiliary lights are excluded. |

No full factory surface drawings or interior coordinate survey were available. Panel curvature, lens depth, trim, small hardware, track widths and cockpit locations are estimates. The mesh checks compare the build to its design targets. They cannot establish exact dimensional agreement with the rally car. All game geometry and lamp textures are procedural. The game loads no reference images.

## Checks and performance

| Configuration | Exterior triangles | Car draw calls | Triangles rendered with crew |
| --- | ---: | ---: | ---: |
| Build 136 High | 7,962 | 7 | 23,894 |
| Build 137 High | 9,013 | 7 | 25,440 |
| Build 137 High with night equipment | 9,917 | 7 | 26,344 |
| Build 136 Very Low | 6,296 | 6 | 18,794 |
| Build 137 Very Low | 7,435 | 6 | 20,400 |

The exterior gains 1,051 triangles on High. The High exterior and cabin together use 10,638 triangles. The original F2 inspection limits of 5,600 triangles and four calls still report warnings. The shell and glass have 21 boundary edges on High and 23 on Very Low. Both have zero non-manifold edges, winding conflicts and collapsed faces in the checks. The combined shell remains open. Measurements are from Chromium with SwiftShader. A stage adds road, scenery and lighting. Physical phone performance remains unmeasured.

All 162 automated tests passed. The High run checked 54 cars. The other 53 produced identical reports to Build 136. The eight F2 cars passed Very Low and door damage checks. The motion run checked 130 wiper assemblies across 54 cars. The Esker's front blades swept 86° and 99° with 2.4–3.2 mm model clearance. The standalone build ran in desktop WebGL 2 and touch-emulated WebGL 1.

From the project root, run the following commands with Chromium available. Start the local server in a separate terminal before the browser checks.

```sh
npm run verify
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --f2 --render
node tools/models.cjs --software --f2 --damage
node tools/models.cjs --software --f2 --car=esker_kr --render --bodywork --night
node tools/motion.cjs --software
```
