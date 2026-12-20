# Carrack 24 · Opel Ascona B 400 Group 4 · Build 186

[Download the 39-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-186/src/round186/Seed-Rally-86-186-Carrack-Views.html) · [Download Solo 186](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-186/src/round186/Seed-Rally-86-186-Carrack-Solo.html) · [Drawings and photographs](#references)

Open the downloaded file in a WebGL browser. Press **B** to switch between Builds 185 and 186, **←** and **→** to step through the views, and **0** to reset. Drag to orbit and scroll to zoom. The final three views use perspective cameras.

![Build 186 in front perspective](front-perspective.png)

## What changed

The photos of the number 4 car in profile and the Ascona on snow show how the bonnet rises towards the scuttle. The new bonnet sits lower above the axle. The roof has a fuller crown, the side glass extends into a rounder rear corner and the boot slopes into a lower spoiler. The Carrack keeps its number 44 paint scheme.

| Build 185 | Build 186 |
|---|---|
| ![Previous silhouette](side185.png) | ![New silhouette](side.png) |
| ![Previous front glass](front-glass185.png) | ![New front glass viewed from above](front-glass.png) |
| ![Previous rear window](rear-glass185.png) | ![New backlight viewed from above](rear-glass.png) |
| ![Previous side glass](quarterlight185.png) | ![Rounded heel of the rear quarterlight](quarterlight.png) |
| ![Previous headlamp](headlamp185.png) | ![Fluted headlamp and amber corner](headlamp.png) |
| ![Previous tail cluster](tail-lamp185.png) | ![Wider, curved combination lamp](tail-lamp.png) |

## Scale and interpretation

FIA Group 4 form 666 gives the scale. The [generated mesh](vertices186.csv) measures 4,320 mm across the front lip and rear bumper with 2,518 mm between axle centres. Its static roof height is 1,360 mm. The 1,760 mm width across the rally flares and the overhang split remain estimates.

Each screen now has seven transverse sections. The seals and the blue sun strip follow the curved geometry. Halfway up each screen, the centre projects 87 mm forward at the front and 89.5 mm aft at the rear relative to the outer edges. These [model measurements](glass186.csv) describe the reconstruction. The plan drawings and photographs guide the radii, pillar contours and lamp depths. The sources do not specify those curves as factory coordinates. The [landmark table](landmarks186.csv) separates published dimensions from setup and design targets.

| Front | Rear |
|---|---|
| ![Windscreen, seals and scuttle](windscreen.png) | ![Backlight and C pillars](backlight.png) |
| ![Grille, lamps and air dam](head-on.png) | ![Lamp spacing, bumper and raised deck](rear.png) |
| ![Curved corner and ribbed indicator](indicator.png) | ![Boot edge and straps](spoiler.png) |
| ![H4 lamp illuminated](dipped.png) | ![Brake cell lit](brake.png) |
| ![Bonnet open with fixed lamps](raised.png) | ![Boot raised above fixed lamps](open-boot.png) |

The main lenses have a sloping grille edge, curved outer corners, stepped silver surrounds and a new fluted reflector pattern. Each rear unit now bends around the wing, with a clear inner cell, two red sections and an amber outer end. The bonnet and boot carry their fasteners while the lights stay on the shell. The cockpit, drivetrain and driving setup carry over.

![Build 186 in rear perspective](rear-perspective.png)

## Checks

| Check | Result |
|---|---|
| Shell and glazing | 5,096 triangles. Zero detected self-intersections, open edges, non-manifold edges or winding conflicts |
| [Road rendering](audit186.csv) | 40 combinations × 32 headings. 4,236–5,048 triangles, four draw calls and no warnings. At long range, the visibility masks skip hidden outer rim detail on the far side, allowing for steering. The full mesh remains available for inspection and damage |
| [Wheels](clearance186.csv) | No intersections in 864 tyre positions over four tyre configurations, steering up to 40° either way and offsets from −60 to +100 mm |
| [Bonnet and boot](lids186.csv) | No contacts with the tested fixed components or tyres in 168 positions |
| [Crash response](impact186.csv) | 22 scenarios passed, including separate lamp, bumper and mirror impacts and a heavy rear strike |
| [Optics](optics186.js) | Mirrored lamp outlines and depth, glass vertex positions and H4 tile bounds checked at both 1,024 and 2,048 pixels |
| [Comparison](views186.csv) | 78 renders, zero WebGL errors. The [original 31 cameras](baseline186.csv) reproduced Build 185 exactly in 30 views. Three pixels differed in the side view |
| Game | Verified garage and [Solo stage](stage.png), 67 regression tests passed. Both compressed copies decompress to the web page |

[Body source](carrack186.js) · [Reflector drawing](reflector186.inc) · [Visibility generator](visibility186.cpp) · [Render checks](audit186.js) · [Damage checks](impact186.js)

## References

- [FIA Historic Database · Group 4 form 666 and extensions](<https://historicdb.fia.com/car/opel-ascona-400-1>)
- [FIA · Homologation photographs and dimensions](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf>)
- [Opel · 1982 championship car and body equipment](<https://www.media.stellantis.com/de-de/opel/press/vor-40-jahren-walter-roehrl-wird-auf-opel-ascona-400-weltmeister>)
- [Ascona B · Two-door production elevations](<https://findblueprints.com/catalog/cars/opel/opel-ascona-b-2-door-sedan-1975>)
- [Belkits · 1981 assembly and orthographic drawings, pages 10–16](<https://www.dominomodel.com/files/belkit-manual/MANUALBEL019.pdf>)
- [DModelkits · 1982 front, rear and plan drawing](<https://dmodelkits.store/cdn/shop/files/22AACE0E-E7D6-414F-8561-C9C13A6124C8.png?v=1727172641&width=1445>)
- [Auto Bild · GG OA 400H photo set](<https://www.autobild.de/artikel/opel-ascona-b-400-rallye-roehrls-rallyeauto-als-klassiker-des-tages-14828385.html>)
- [Auto Bild · Left side and rear wheel arch](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-44311fd15aa98187.jpg>)
- [Auto Bild · Rear lights and deck](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-83184a89ac762289.jpg>)
- [Auto Bild · Front wheel and wing](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-9224503ee90a1bb0.jpg>)
- [Auto Bild · Grille and bumper](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-a694d435cfe8fe02.jpg>)
- [Auto Bild · Right rear quarter](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-b5cc5964124ebd95.jpg>)
- [Auto Bild · Front three-quarter and bonnet deflectors](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-dec660380d667cb7.jpg>)
- [Petrolicious · Ascona 400 number 4 in profile](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/2025_07_-_OPEL_ASCONA_400-00629.jpg?v=1774579129>)
- [Stellantis · Competition front view](<https://www.media.stellantis.com/cache/2/1/3/0/0/21300ed8e6dff9870bba8fd983d07afc732089e2.jpeg>)
- [Opel · Auxiliary lamp arrangement](<https://www.opel.nl/Media/News/Storytelling/Opel-Minded-Walter-Rohrl-foto2.jpg>)
- [WRCWings · Irmscher deflectors, front lip and spoiler](<https://www.wrcwings.tech/2026/02/24/opel-ascona-400-the-rally-car-with-windsplits/>)
- [Rally Life · Production dimensions](<https://www.rallylife.cz/star-rally-opel-ascona-400/>)
- [Petrolicious · History and photographs of the number 4 car](<https://petrolicious.com/blogs/articles/django-the-rohrl-ascona-lost-in-africa>)
- [Petrolicious · Bonnet, light and bumper detail](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/2025_07_-_OPEL_ASCONA_400-02234_bee5f066-5ff4-4c85-b2b0-e2b538043e1a.jpg?v=1774625055>)
- [Petrolicious · Driving the Ascona 400](<https://petrolicious.com/blogs/articles/driving-walter-roehrl-s-opel-ascona-400-rally-car>)
- [Petrolicious · Rear quarter in snow](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/793aa1c9cd83f948ac6be72d42bc3a5665f6a187.jpg?v=1739313991>)
- [Petrolicious · Side view in snow](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/9bdfc1518a99f16d217701a4931ff08a12b4ec0e.jpg?v=1739314011>)
- [Petrolicious · Front three-quarter in snow](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/1e221240c121ad2a84f231949735f8cb044737ed.jpg?v=1739314018>)
- [Petrolicious · Headlights on](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/6f572297b06adf940321c52c25057d84497ae8a1.jpg?v=1739314021>)
