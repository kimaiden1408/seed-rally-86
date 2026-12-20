# Build 175 · Tartane 16V

[Compare 26 views of Builds 174 and 175](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-175/src/round175/Seed-Rally-86-175-Tartane-Views.html) · [Play Build 175 Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-175/src/round175/Seed-Rally-86-175-Tartane-Solo.html) · [Build history](../../README.md)

Open the downloaded HTML files in a browser. In the comparison, press **B** to switch between builds at the same camera position. Use the arrow keys to change views. A fresh Solo session selects the Tartane. An existing save may retain the last car.

![Tartane 16V front three-quarter](three.jpg)

## Fiat 131 Abarth Rally Group 4

The model follows the late works two-door saloon with wide two-row rear lamps. The drawings and photographs cover several years and event specifications. They show variations in the lamps, bonnet intakes, wheels and additional lights. Number 41 and the paint scheme belong to Seed Rally 86.

| Dimension | FIA form 647, page 2 | Game |
|---|---:|---:|
| Wheelbase | 2,490 mm | 2,490 mm |
| Length | 4,181 ± 25 mm | 4,181 mm |
| Width | 1,720 ± 25 mm | 1,720 mm |
| Height | 1,360 ± 25 mm | 1,360 mm |
| Front track | 1,460 ± 25 mm | 1,460 mm |
| Rear track | 1,460 ± 25 mm | 1,458 mm |

The dimensions refer to the body and axle landmarks. Mirrors, aerial, exhaust tips and auxiliary lamps project beyond the shell. Section shapes, overhangs, glass angles, intake depths and hinge axes are estimates from the drawings and photos. The existing engine, gearing and handling settings remain in place.

![Side elevation](flank.jpg)

### Front and rear

Four individually mounted round reflectors sit in the slatted grille. The inner pair is larger. The front apron carries the lower lamp pair, rectangular corner lights, radiator opening and brake ducts. A separate bracket holds the extra night lamps. The bonnet scoop sits off centre between ridged wings.

![Front valance and grille](front.jpg)

The roof deflector stays above the rear screen. The short boot spoiler and filler move with the lid. Twin outlets sit below the rear valance. The louvred quarter intakes remain on the wings behind the doors.

![Rear three-quarter](aft.jpg)

![Rear screen, spoiler and deck](rear.jpg)

### Cockpit and moving parts

The cabin uses a black three-spoke wheel, six working dials, a switch panel and dark seats. The switch rows are decorative. Dial graphics, crew and the basic cabin structure come from the game. Both doors carry their own glass, numbers, handles and mirrors.

![Steering wheel and instruments](wheel.jpg)

![Raised bonnet and boot](open.jpg)

![Night lighting](night.jpg)

## Checks

| Test | Result |
|---|---|
| [Tartane audit](audit175.csv) | 40 configurations covering four quality levels, five wheel choices and day and night. Zero open edges, non-manifold edges or winding conflicts. |
| Road rendering | 32 headings in each configuration, 4,384–5,092 triangles and four draw calls. Existing budget of 2,400–5,100 triangles. |
| Close-up rendering | Up to 28,719 triangles including the crew. |
| [Lid travel](travel175.csv) | 168 sampled poses. No contacts with the tested bay, lamp, bumper, exhaust and wheel meshes. |
| [Tyre clearance](clearance175.csv) | 864 samples for base, fitted tarmac, nominal tarmac and gravel tyres. Six vertical offsets from −60 to +100 mm. Front steering from −40° to +40° in 5° steps. Zero intersections with the tested shell and fixed parts. |
| [Impact and panel checks](impact175.csv) | 22 cases passed. The bonnet leaves all headlamps fixed. A low rear strike on the exhaust side can detach the bumper and exhaust. |
| [Fleet comparison](regression175.csv) | 216 configurations across 54 cars. The other 53 cars match Build 174, including 13 with existing warnings. |
| Game and comparison pages | 67 project tests passed. Solo and website builds reached a driving stage in Chromium. All 26 view pairs switched correctly. Mobile enlargement and navigation passed. |

The travel and impact tests sample game geometry and damage behaviour. They do not measure real crash forces. The comparison uses the same unoccupied car cameras for the two builds.

[Model source](tartane175.js) · [Impact test](impact175.js) · [Complete offline source](Seed-Rally-86-175-Tartane-Solo.html)

## Reference drawings, records and photographs

- [FIA Historic Database · Group 4, form 647](<https://historicdb.fia.com/car/fiat-abarth-131-rally>)
- [Homologation form · dimensions on page 2](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=2>)
- [Fiat Heritage · 131 Abarth Rally Gr.4](<https://www.heritagehubitaly.com/en-uk/heritage/stories/fiat-131-abarth-rally-gr-4>)
- [Competition elevations · Tamiya, page 11](<https://cdn.simba-dickie-group.de/downloads/300020013/300020013_FIAT_131_Abarth_Rally.pdf#page=11>)
- [Four-view drawing · Italeri, page 9](<https://media.spotmodel.com/docs/Italeri/3621.pdf#page=9>)
- [Side, front, rear and plan drawings](<https://getoutlines.com/blueprints/car/fiat/fiat-131-abarth.gif>)
- [Cutaway drawing](<https://media.fotki.com/2v2HKHAAWxHzrnL.jpg>)
- [1980 works car · profile](<https://www.gotothegrid.com/storage/ads/kUVrkAo7vL3UTcGWzOoMej4Tkk3EXsiwPbQ6csFh-800.webp>)
- [Headlamp surrounds and air dam](<https://copleymotorcars.com/wp-content/uploads/2025/03/i13114.jpg>)
- [Works front · stage equipment](<https://www.f1-web.com.ar/rally-argentina/rally-argentina-1980-32.JPG>)
- [Works rear · two-row lamps](<https://files.speedweek.com/images/c_fill%2Cf_auto%2Cq_auto%2Cw_750%2Ch_502/2025/10/20/roehrl1980mcfiatjpg/1a606efa631e445a99ec28f851b49f1d>)
- [Alternate rear lamp arrangement](<https://www.artcurial.com/item-images/847577/PICTURE_CATALOG/1976%20Fiat%20131%20Abarth%2029.JPG?force_webp=true&w=700>)
- [Left rear and boot lid](<https://www.gotothegrid.com/storage/ads/bPVEVOA0M0nPfwo7v9TCCL9vYIZo7xTj34XWN5Ek-800.webp>)
- [Quarter intakes and roof deflector](<https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1739137756611-QR0LHO88ZMEA0ACZ8JLD/1976%2BFiat%2B131%2BAbarth%2B2.jpg>)
- [Replica · front duct detail](<https://images.squarespace-cdn.com/content/v1/5963ddd1cd0f688984b84376/1608320295872-EGVP6MXOZE4YY817APWS/Fiat%2B131-Malikovski%2B%2811%29.jpg>)
- [Replica · rear lamp detail](<https://images.squarespace-cdn.com/content/v1/5963ddd1cd0f688984b84376/1608320297505-8S2OCEPL7QV6OUZDGEL9/Fiat%2B131-Malikovski%2B%2817%29.jpg>)
- [Competition cockpit and instrument panel](<https://cdn.rmsothebys.com/5/0/c/a/5/4/50ca54133b1aaa6b2f8522c099809865f9e16846.webp>)
- [Three-spoke wheel and dashboard](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/Marco-Annunziata-Fiat-131-Abarth-30.jpg?v=1739263416>)
- [Auxiliary gauges](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/Marco-Annunziata-Fiat-131-Abarth-31.jpg?v=1739263419>)
- [Cabin and cage](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134846DSC03701.jpg>)
