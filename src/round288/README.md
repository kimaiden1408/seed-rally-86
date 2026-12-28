# Esker KR · Peugeot 306 Maxi Evo 2 · Build 288

[Compare 48 views](Esker-KR-288.html) · [Drive offline](Seed-Rally-86-288-Esker-Solo.html) · [Body comparison](comparison.jpg) · [Detail comparison](details.jpg)

This round refines F2 Kit Car No. 17 from [Build 287](../round287/README.md). The target is the Peugeot Sport 306 Maxi Evo 2 at the 1998 Monte Carlo Rally. Esker keeps its number, badge, original colour scheme, cockpit and handling.

Download the comparison HTML and open it locally. The two builds share cameras and studio lighting. Use the arrow keys to switch views or choose **Slider** to move the dividing line. **Open reference** links to the source for each view.

![Esker KR in eight matched views before and after the exterior changes](comparison.jpg)

## Exterior

| View | What to look for |
|---|---|
| Side | A low bonnet runs into a swept A-pillar. The long door and dark B-pillar meet a short rear window with a rounded trailing corner. The rear arch rises into the broad C-pillar below the circular filler. |
| Plan | Both screens curve across the car. The windscreen centre projects forward of the A-pillars and the rear glass bows back over the hatch. The roof tapers between the wider front and rear wings. |
| Nose | The slim lights have two fluted reflector sections and a clear corner lens. A narrow grille sits above a painted bridge. A shorter upper opening and two lower rows feed the cooling core. The side ducts turn into the bumper corners. |
| Rear | Red upper lenses wrap around the quarters above the reverse lights and amber indicators. Two straps secure the hatch above the recessed plate. The valance curves around the exhaust outlet. |
| Equipment | Five-spoke tarmac wheels have four recessed fasteners. The night kit adds four bonnet lamps and two round bumper lamps. The raised wing has reshaped end plates and inboard supports. |

![Glass, pillars, bonnet, lights, bumper inlets and rear wing](details.jpg)

## Dimensions and evidence

| Model measurement | Millimetres |
|---|---:|
| Body length × width × roof height | 3,995 × 1,835 × 1,330 |
| Wheelbase | 2,580 |
| Front / rear track | 1,647 / 1,628 |
| Front / rear overhang | 780 / 635 |
| Lower intake width / central divider | 1,296 / 14 |
| Rear foil span / chord | 1,000 / 170 |
| End plate envelope | 170 × 170 |

The dimensions use the [306 II Maxi specifications](https://tech-racingcars.wikidot.com/peugeot-306-ii-maxi) and the Group A kit extensions in FIA file A-5510. The [opening drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=98) and [wing dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=121) establish the equipment envelopes. The July 1997 [25/03 VK photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=145) and [bumper and grille sheet](https://historicdb.fia.com/sites/default/files/car_attachment/1601048401/homologation_form_number_5510_group_n.pdf#page=148) guide the Evo 2 revisions.

The [Beemax Evo 2 five-view sheet](https://media.spotmodel.com/docs/Beemax%20Model%20Kits/BX24026.pdf#page=14) and [earlier Kit Car outline](https://www.vector-templates.com/modules/templates/preview/15967-mid-wm.jpg) were aligned by wheelbase in profile and plan, and by body width in the end views. The Beemax sheet depicts the night pod. The earlier drawing differs at the bonnet, lamps and wing. The 1998 photographs take priority for visible trim. Glass radii, flare sections, bumper returns and duct depths are estimates from the views available.

- [Peugeot Sport archive](https://peugeot-sport.com/en/old_car/306maxi/) and [Panizzi at the 1998 Monte Carlo Rally](https://peugeot-sport.com/wp-content/uploads/2022/01/1998-rmc-team-panizzi-min-1920x1303.jpg) for the works configuration.
- [Motor-Fan front view](https://motor-fan.jp/wp-content/uploads/2026/01/PEUGEOT306MAXI.jpg?v=1767349478) and [Girardo archive via DirtFish](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2026/03/Girardo_Co._Archive_615840-1220x628.jpg) for the grille, reflectors, lower cooling slots and flare profiles.
- [Ex-works car gallery](https://www.mikadoracing.com/Annonce-2065415-PEUGEOT-306-MAXI-7-VITESSE-EX-USINE.html) for the bonnet, roof, screen and hatch from higher angles.
- [Rear elevation](https://thumbs.dreamstime.com/b/vintage-rally-car-peugeot-maxi-s-based-portugal-features-striking-blue-silver-red-livery-its-rear-spoiler-434666505.jpg), [rear three-quarter view](https://d2j6dbq0eux0bg.cloudfront.net/images/117853281/4934834890.jpg) and [Rallye du Var side view](https://cdn-1.motorsport.com/images/amp/6DB1az42/s1000/rally-rallye-du-var-2017-sebastien-loeb-sebastien-loeb-racing-peugeot-306-maxi-6676446.webp) for details also visible on later cars. Liveries and event equipment vary.

## Checks

- All 435 tests passed under `npm run verify`. The new checks cover front and rear screen sweep, station order and the four rear lens regions.
- The assembled body and glass are closed at High and Very Low detail. The geometry inspector found zero open edges, non-manifold edges or winding conflicts.
- The daylight and night rigs stayed within 5,590 triangles and four draw calls for each of 32 road headings at both detail levels. The WebGL comparison now selects the same road heading as the geometry report and restores the inspection meshes afterward.
- Both wipers were sampled at 33 positions. The 549 mm and 500 mm blades swept 86° and 99° respectively, with 2.4–4.5 mm clearance over the glass.
- The door damage test passed. The offline game loaded Esker KR at the stage countdown in both the chase and cockpit views. Chromium used software rendering, so these checks do not establish device frame rates.
