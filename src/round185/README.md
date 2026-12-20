# Carrack 24 · Group 4 exterior · Build 185

[Download the 31-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-185/src/round185/Seed-Rally-86-185-Carrack-Views.html) · [Download Solo 185](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-185/src/round185/Seed-Rally-86-185-Carrack-Solo.html) · [Reference list](#references)

Open either downloaded HTML file in a WebGL browser. In the comparison, press **B** to switch builds at the same angle and **←** or **→** to change views. Drag to orbit, scroll to zoom and press **0** to reset. Views 23–25 show the night kit and working lamps. Views 26–29 open the bonnet, boot and doors.

![Build 185, front three-quarter view](front.png)

## Shape and scale

The 1982 Group 4 Opel Ascona B 400 guided the two-door body, high boot, square arch extensions and front air dam. The production elevations set the glasshouse proportions. The photos of GG OA 400H and the side view of the number 4 car helped locate the screen seals, quarter window, wheel openings and spoiler. The Carrack keeps competition number 44 and its own sponsor-free paint scheme.

| Build 184 | Build 185 |
|---|---|
| ![Earlier profile](side184.png) | ![Lower sill, thinner B pillar, reshaped side glass and flares](side.png) |
| ![Earlier nose](front184.png) | ![Tapered grille and wraparound corners](front.png) |
| ![Earlier tail](rear-quarter184.png) | ![Rear three-quarter view showing the extended deck and spoiler](rear-quarter.png) |

| Dimension | Build 185 | Basis |
|---|---:|---|
| Wheelbase | 2,518 mm | FIA Group 4 form 666 |
| Length including bumpers | 4,320 mm | FIA Group 4 form 666. Build 184 used 4,315 mm |
| Roof height | 1,360 mm | Published production dimension at the model’s static ride height |
| Front and rear overhangs | 720 and 1,082 mm | Estimated split from the side elevation |
| Width across the flares | 1,760 mm | Estimated rally body width. The production body is narrower |
| Front and rear tracks | 1,455 and 1,445 mm | Existing setup estimates |

The [vertex measurements](vertices185.csv) use the tyre centres, contact plane, roof, shell and bumper meshes. Length excludes the auxiliary lamps. The full [landmark table](landmarks185.csv) distinguishes published data from setup estimates and design targets. Local contours, glass curvature, flare sections, reflectors and small hardware were reconstructed from the available angles. These values can vary by preparation and event.

## Exterior details

| Front | Rear |
|---|---|
| ![Front elevation](head-on.png) | ![Rear elevation](rear.png) |
| ![Seven horizontal grille bars with a narrow surround](grille.png) | ![Raised boot spoiler and fasteners](spoiler.png) |
| ![Recessed main lamp and fluted amber corner lens](indicator.png) | ![Clear inner reverse lamp and separate red and amber lenses](tail-lamp.png) |
| ![Air dam, recessed ducts and front lip](air-dam.png) | ![Backlight, rear pillar and ventilation slots](quarterlight.png) |
| ![Front extension and mud flap](arch.png) | ![Rear extension and strapped silencer](rear-arch.png) |
| ![Bonnet pressings, scuttle and twin wind deflectors](bonnet.png) | ![Raked windscreen, centre pillar and rain channel](pillars.png) |
| ![Five-spoke cast wheel](wheel.png) | ![Plan view](plan.png) |
| ![Auxiliary light mount](pod.png) | ![Brake lights](brakes.png) |

The bonnet rises with its pins and two tapered wind deflectors, each up to 40 mm tall. Both headlamps, the amber indicators and the grille remain on the shell. The boot carries the spoiler and upper catches. Rear lamps stay fixed. The door numbers, handles and mirrors follow their doors. A hard rear strike can shed the bumper and exhaust outlet together. This round retains the existing cockpit, engine model and driving setup.

| Bonnet | Boot | Door |
|---|---|---|
| ![Open bonnet](raised.png) | ![Open boot](open-boot.png) | ![Open driver door](door.png) |

## Verification

| Check | Result |
|---|---|
| Combined body and glazing | 4,860 triangles, closed and outward facing. Zero open edges, non-manifold edges, winding conflicts or detected self-intersections |
| [Rendering](audit185.csv) | 40 combinations of quality, tyre kit and lighting × 32 road headings. 3,915–4,977 triangles per road view, four draw calls and zero warnings. The detailed inspection model remains available in the viewer |
| [Tyre clearance](clearance185.csv) | 864 positions across standard, gravel, tarmac and wide tyres. Front steering from −40° to +40°, vertical offset from −60 to +100 mm. No contacts with the tested shell, bay or trim |
| [Bonnet and boot](lids185.csv) | 168 positions including the stay and maximum angle, with and without auxiliary lamps. Zero contacts with the checked fixed parts or tyres |
| [Damage and panel movement](impact185.csv) | 22 of 22 scenarios passed, including separate lamp hits, mirror and bumper impacts, and a heavy rear impact |
| [Viewer](views185.csv) | All 31 angles rendered for both builds with zero WebGL errors. Checked desktop and mobile layouts |
| Game | 67 regression tests passed. Verified the Build 185 garage, launched a [Solo stage](stage.png) and checked the Brotli and gzip copies against the web page |

[Geometry source](carrack185.js) · [Render audit](audit185.js) · [Impact checks](impact185.js) · [Stage lights](lights.png)

## References

- [FIA Historic Database · Group 4 form 666 and extensions](<https://historicdb.fia.com/car/opel-ascona-400-1>)
- [FIA · Homologation photographs and dimensions](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf>)
- [Opel · 1982 championship car and body equipment](<https://www.media.stellantis.com/de-de/opel/press/vor-40-jahren-walter-roehrl-wird-auf-opel-ascona-400-weltmeister>)
- [Ascona B · Two-door production elevations](<https://findblueprints.com/catalog/cars/opel/opel-ascona-b-2-door-sedan-1975>)
- [Belkits · 1981 assembly and orthographic drawings, pages 10–16](<https://www.dominomodel.com/files/belkit-manual/MANUALBEL019.pdf>)
- [DModelkits · 1982 front, rear and plan drawing](<https://dmodelkits.store/cdn/shop/files/22AACE0E-E7D6-414F-8561-C9C13A6124C8.png?v=1727172641&width=1445#>)
- [Auto Bild · GG OA 400H photo set](<https://www.autobild.de/artikel/opel-ascona-b-400-rallye-roehrls-rallyeauto-als-klassiker-des-tages-14828385.html>)
- [Auto Bild · Left side and rear wheel arch](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-44311fd15aa98187.jpg>)
- [Auto Bild · Rear lights and deck](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-83184a89ac762289.jpg>)
- [Auto Bild · Front wheel and wing](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-9224503ee90a1bb0.jpg>)
- [Auto Bild · Grille and bumper](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-a694d435cfe8fe02.jpg>)
- [Auto Bild · Right rear quarter](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-b5cc5964124ebd95.jpg>)
- [Auto Bild · Front three-quarter and bonnet deflectors](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-dec660380d667cb7.jpg>)
- [Side elevation · Number 4, different event](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/2025_07_-_OPEL_ASCONA_400-00629.jpg?v=1774579129#>)
- [Stellantis · Competition front view](<https://www.media.stellantis.com/cache/2/1/3/0/0/21300ed8e6dff9870bba8fd983d07afc732089e2.jpeg#>)
- [Opel · Auxiliary lamp arrangement](<https://www.opel.nl/Media/News/Storytelling/Opel-Minded-Walter-Rohrl-foto2.jpg#>)
- [WRCWings · Irmscher deflectors, front lip and spoiler](<https://www.wrcwings.tech/2026/02/24/opel-ascona-400-the-rally-car-with-windsplits/>)
- [Rally Life · Production dimensions](<https://www.rallylife.cz/star-rally-opel-ascona-400/>)
