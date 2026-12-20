# Build 170 · Lugger 18

[Play Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-170/src/round170/Seed-Rally-86-170-Lugger-Solo.html) · [Compare 19 views with Build 169](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/lugger-170/src/round170/Seed-Rally-86-170-Lugger-Views.html) · [Build history](../../README.md)

Download either HTML file and open it locally. Go to **Group 4 → Lugger 18**. In the comparison, press **B** to switch builds at the same camera angle, use **←** and **→** to change views, or click the image to enlarge it.

![The revised Lugger 18](three.jpg)

## 1973 Alpine A110 1800 Group 4

The two front wings rise around a recessed bonnet with a centre rib. Each wing houses a large inclined headlight. Two smaller lamps sit either side of the central intake. The front and rear use split bumper blades. Night stages add two auxiliary lights on brackets in front of the bumper.

The roof falls away into a curved rear screen above two banks of engine-cover slots. The side profile combines a thin waist crease, quarter windows, a lower duct behind each door and an upper inlet beside the glass. Each rear cluster has separate reflector, red and amber sections.

![Rear deck and lamps](aft.jpg)

| Model landmark | Dimension |
|---|---:|
| Wheelbase | 2,100 mm |
| Length over standard bumpers | 3,845 mm |
| Width across rear arches | 1,650 mm |
| Roof height | 1,130 mm |

![Side profile](flank.jpg)

The 1600 SC drawing guided the glazing and cabin proportions. The competition body, flares and equipment were reconstructed from photographs of multiple rally cars. Their lamp arrangements, rear trim and intakes vary. The photos do not establish every panel radius or the fittings of a single chassis. The game keeps its number 40, original track widths, engine specification and handling setup.

## Driver’s view

The instrument panel has two larger faces and four smaller gauges. The tachometer reads engine speed and the speedometer uses the game’s 200 km/h scale. The black steering rim and drilled alloy spokes turn with the driver’s hands. Seats, roll cage and navigation equipment retain the game’s period components.

![Drilled steering wheel and gauges](wheel.jpg)

## Panel movement and rendering

![Opening panels](open.jpg)

The lamp housings and bumper blades stay on the body as either lid rises. Each door carries its mirror and trim. The exhaust has its own attachment. A heavier central impact can reach the silencer as well as the bumper.

| Test | Result |
|---|---|
| [Body and rendering](audit170.csv) | 40 configurations with 32 road headings each. Zero boundary edges, non-manifold edges or winding conflicts. 4,216–5,100 road triangles and four draw calls. |
| [Tyre clearance](clearance170.csv) | 648 sampled positions. Three wheel sizes, both sides, steering up to 40° and travel from −60 to +100 mm. No tyre intersections with the shell or tested bay and exterior meshes. |
| [Hinge clearance](travel170.csv) | 168 positions across both lids and lighting kits. No intersections with the tested lights, bumpers, bay parts, exhaust or tyres. |
| [Impact scenarios](impact170.csv) | 22 passed, including individual lamp hits, mirror loss, bumper separation and panel movement. |
| [Roster comparison](regression170.csv) | The other 53 cars returned the same audit rows as in Build 169. Fourteen retain earlier warnings. |

The checks cover the sampled game geometry and movement. They do not validate real-world crash loads. The source for the new mesh is in [lugger170.js](lugger170.js). Both game builds include the integration code and road visibility data.

## Reference drawings, records and photographs

- [Group 4 dimensions and wheelbase](https://www.ultimatecarpage.com/spec/6743/Alpine-A110-1800-Group-4.html)
- [Artcurial · 1973 works car](https://www.artcurial.com/en/sales/3888/lots/75-a)
- [Gooding · 1973 A110 1800](https://www.goodingco.com/lot/1973-alpine-a110-1800/)
- [FIA · Alpine 110 1600 base homologation](https://historicdb.fia.com/car/alpine-110-1600-0)
- [1973 A110 1600 SC · road-car elevations](https://findblueprints.com/catalog/cars/renault-auto/renault-alpine-a110-1600-sc-coupe-1973)
- [Rally side profile and window line](https://media.classicandsportscar.com/sites/default/files/styles/slideshow_slide/public/2022-01/13-alpine-a110-rally.jpg?itok=bK5kRu00)
- [Front wing and lamp close-up](https://storagegohistorics.blob.core.windows.net/stock/16795-5.jpg?v=63859134387790)
- [Rear light housings and valance](https://storagegohistorics.blob.core.windows.net/stock/16795-34.jpg?v=63859134944300)
- [Driver’s view and steering wheel](https://image.invaluable.com/housePhotos/artcurial/90/427790/H1118-L49735942.jpg)
- [Cabin and roll bar](https://www.planetcarsz.com/img/carros/galeria/2021/10/alpine-a110-mulet-usine-1973-16-20211019090149-1600x1067.jpg)
- [Front grille and auxiliary lamps](https://www.artcurial.com/item-images/FR/854/10714854_Vue%2009.jpg?force_webp=true&w=700)
- [Rally side elevation](https://images.squarespace-cdn.com/content/v1/6598c8e83ff0af0197ff19f9/1725476099371-SYTD3DIBDGQ6EY0KGFHD/1972-Alpine-A110-1800-18.jpg)
