# Shallop 22 · Group 4 · Build 182

[Download the 30-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-182/src/round182/Seed-Rally-86-182-Shallop-Views.html) · [Download Solo 182](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-182/src/round182/Seed-Rally-86-182-Shallop-Solo.html) · [Model source](shallop182.js)

Open the downloaded HTML file in a browser. In the comparison, press **B** to switch between builds at the same angle. Use **←** and **→** to change views, drag to orbit and scroll to zoom. The last eight views include lights, opening panels and low angles.

![Shallop 22 with the revised front wings, grille and air dam](front-three-quarter.png)

## Profile

| Build 181 | Build 182 |
|---|---|
| ![Original side](side181.png) | ![Revised side](side.png) |
| ![Original three-quarter](front-three-quarter181.png) | ![Revised three-quarter](front-three-quarter.png) |

The long doors meet a slim black B-pillar. The roof rolls down into a steep glass hatch. Three small slots follow the slope of each rear pillar. The white arch extensions interrupt the waist stripe and carry a line of exposed fasteners.

| Front | Rear |
|---|---|
| ![Head-on](front.png) | ![Rear](rear.png) |
| ![Recessed rectangular lamp and amber lens](headlamp.png) | ![Tail, stop, reverse and indicator lenses](tail-lamp.png) |
| ![Air dam with recessed cooling openings](valance.png) | ![Rear pillar, hinge and fuel cap](pillar.png) |
| ![Four night lamps on their carrier](night.png) | ![Glass hatch and rear bumper](rear-three-quarter.png) |

## Reference choices

The FIA lists the 2,174 cc Chrysler Sunbeam Lotus under Group 4, form 662. Talbot Sunbeam Lotus photos also show later competition cars with different equipment. The model combines the early rectangular lamps and narrow grille with the white and blue rally bodywork. It keeps the game's number 43. The paint, lamp carrier, flares and trim represent a composite of rally examples.

The brochure supplies the wheelbase, length and height. The later FIA form 227 provides a cross-check on the overhang split. The Profil24 side elevation and parts drawings, cutaway and photographs guided the curves, pillars and panel lines. Factory body tooling drawings and a measured Group 4 flare width were unavailable. The model retains the project's 1,709 mm width across the extensions. The brochure gives 1,603 mm for the road body.

| Dimension | Model | Basis |
|---|---:|---|
| Wheelbase | 2,413 mm | Brochure |
| Length at bumper mouldings | 3,829 mm | Brochure |
| Height at roof crown | 1,404 mm | Brochure |
| Front and rear overhangs | 689 and 727 mm | Later FIA reference |
| Maximum width over flares | 1,709 mm | Project estimate |
| Front and rear tracks | 1,415 and 1,410 mm | Project estimates |

The [30 measured landmarks](landmarks182.csv) distinguish published dimensions from project estimates and design targets. Passing the geometry checks establishes consistency with these targets. Photo-derived details still have uncertainty.

## Panel movement and damage

| Bonnet | Glass hatch | Left door |
|---|---|---|
| ![Open bonnet](bonnet.png) | ![Open hatch](hatch.png) | ![Open door](door.png) |

The bonnet carries its pins and pressed folds. The headlights stay on the front panel. The rear glass lifts on two hinges above the fixed combination lamps and number plate. Door mirrors travel with the doors. The bumper assemblies, mirrors, exhaust and four-lamp night carrier retain separate damage fittings. This round focuses on the exterior and retains the previous cockpit and powertrain.

## Verification

| Check | Result |
|---|---|
| Closed shell and glass | 4,784 triangles, outward winding, zero open edges, non-manifold edges, winding conflicts or detected self-crossings |
| [Road rendering](audit182.csv) | 40 setups × 32 headings, 3,857–5,095 triangles per car, four calls, no warnings |
| [Panel and impact tests](impact182.csv) | 22 passed across day and night |
| [Bonnet and hatch clearance](lids182.csv) | 168 sampled poses clear of tested fixed parts and tyres |
| [Wheel clearance](clearance182.csv) | 864 samples across four tyre sizes, up to ±40° front steer and −60 to +100 mm vertical movement, zero detected crossings |
| [Comparison viewer](views182.csv) | 30 angles × two builds, zero WebGL errors |
| Browser and stage | Web garage inspected, [Solo stage driven](stage.png), desktop and mobile viewer checked |
| Regression and packaging | 67 tests passed, Brotli and gzip reproduce the root page byte for byte |

The [render audit](audit182.js) and [impact cases](impact182.js) run against the Solo game's mesh builder and damage routines. The triangle counts above apply to the car in road views. The gallery displays the full-detail mesh.

## Reference index

The first five links cover identification, dimensions and drawings. The remaining illustrations and photographs show different cars, angles and equipment. All game geometry was built in code.

- [FIA Historic Database · Group 4 homologation 662](<https://historicdb.fia.com/car/chrysler-sunbeam-lotus-0>)
- [Sunbeam Lotus · original brochure, dimensions and glass](<https://storm.oldcarmanualproject.com/talbot/sunbeam/Talbot%20Sunbeam%20Lotus.pdf>)
- [FIA recognition 1700 · shell dimensions, page 1](<https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1700_group_b.pdf>)
- [FIA form 227 · later overhang reference, page 2](<https://historicdb.fia.com/sites/default/files/car_attachment/1601079601/homologation_form_number_227_group_b.pdf>)
- [Profil24 · 1981 Monte Carlo and Corsica elevation and assembly drawings](<https://media.spotmodel.com/docs/Profil24/P24074K.pdf>)
- [Red Bull · side illustration](<https://img.redbull.com/images/q_auto%2Cf_auto/redbullcom/2025/9/23/r6fgn5hvofw3caj4gmkt/w-r-c_world-rally-car_-talbot-sunbeam-lotus_1981_16x9>)
- [Cutaway · body and structure](<https://lirp.cdn-website.com/fe5428c8/dms3rep/multi/opt/LotusRallyeblau-640w.jpg>)
- [Investor Classics · side photograph](<https://static.wixstatic.com/media/a28b95_0379b2fd200f4234837d23eac3fc89ce~mv2.jpg>)
- [Investor Classics · front quarter](<https://static.wixstatic.com/media/a28b95_976bd13a0699479d8c9931c6f3361888~mv2.jpg>)
- [Pond and Toivonen style bodywork · side](<https://www.kitsdefibra.com/imagenes/talbot-sunbeam-lotus-toivonen.jpg>)
- [Rear three-quarter · hatch hinges](<https://www.kitsdefibra.com/imagenes/talbot-sunbeam-lotus-tras.jpg>)
- [Autopaedia · rear lamp panels and returns](<https://www.autopaedia.com/auta/Talbot/Talbot_Sunbeam/Talbot_Sunbeam_1980-1981_%281980_Gr._B_Sunbeam_Lotus_2176ccm%29_%2801%29_-CC1-.jpg>)
- [Left rear · bumper and mud flaps](<https://www.planetcarsz.com/img/carros/galeria/2023/04/talbot-sunbeam-lotus-1982-02-20230424165016-1600x1200.jpg>)
- [Head-on · black rally car](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1580063142108-TLT0CAW80ACUWQXJP3KG/24948186-1-18.jpg?format=1000w>)
- [Lamp support and valance](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1580063137185-XSQWL2P9W7KO2T3QFEYA/24948186-1-12.jpg?format=1000w>)
- [Rally Body Kits · bonnet and grille](<https://www.rallybodykits.com/images/talbot-sunbeam-lotus-group-2.jpg>)
- [Iconic Auctioneers · KKV 394V head-on](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/rec09834-1/rec09834-1_4.jpg>)
- [Iconic Auctioneers · KKV 394V in profile](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/rec09834-1/rec09834-1_5.jpg>)
