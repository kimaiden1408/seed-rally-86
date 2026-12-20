# Carrack 24 · Opel Ascona B 400 Group 4 · Build 188

[Download the 28-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-188/src/round188/Seed-Rally-86-188-Carrack-Views.html) · [Download Solo 188](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-188/src/round188/Seed-Rally-86-188-Carrack-Solo.html) · [Build 187 cockpit](../round187/README.md)

Open the downloaded HTML in a WebGL browser. Press **B** to compare Builds 187 and 188. Switch angles with **←** and **→**, drag to look around, scroll to zoom and press **0** to reset. The suspension views have steering and wheel travel controls.

![Carrack 24 with the bonnet and boot lid raised](service.png)

| Build 187 | Build 188 |
|---|---|
| ![Previous engine](engine187.png) | ![Group 4 engine](engine.png) |
| ![Previous boot](boot187.png) | ![Fuel equipment and spare-wheel retainer](boot.png) |
| ![Previous front suspension](wishbones187.png) | ![Upper and lower wishbones](wishbones.png) |
| ![Previous rear suspension](axle187.png) | ![Live axle and lateral rod](axle.png) |

## Under the bonnet

The [Invelt car](https://www.inveltcollection.com/opel-ascona-400-gr-4/p-97/) first competed with Gerhard Kalnay in 1981. Its current photographs show the same car from both wings and above the engine. The longitudinal 16-valve four has a silver cam cover, central plugs, orange leads, a yellow-green block and a front timing case. The two side-draught carburettors feed four inlet tracts from a single screened filter. On the opposite side, four curved exhaust primaries lead to the existing exhaust system.

| [Top view](top.png) | [Twin carburettors](webers.png) | [Bulkhead](bulkhead.png) |
|---|---|---|
| ![Cooling circuit](top.png) | ![Brass fittings and linkage](webers.png) | ![Brake fluid reservoirs](bulkhead.png) |
| [Screen and bands](filter.png) | [Four primaries](manifold.png) | [Powertrain](drive.png) |
| ![Air filter](filter.png) | ![Exhaust side](manifold.png) | ![Powertrain cutaway](drive.png) |

## Under the boot lid

The forward tank enclosure has retaining straps. The raised left enclosure carries the white filler cap and a bolted ring. The small reservoir beside it has its own strap. Two pumps share an upright plate on the right with fuel lines, unions and wiring. The spare wheel is out in the reference photos, leaving the threaded retainer visible. The temporary wooden prop in the photos is omitted. The game holds the panels open on their hinges.

| [Boot floor](floor.png) | [Filler](filler.png) | [Pumps](pumps.png) |
|---|---|---|
| ![Spare-wheel clamp and floor ribs](floor.png) | ![Filler and vent](filler.png) | ![Two pumps](pumps.png) |

## Suspension and limits of the reconstruction

The period [Group 4 report](https://www.senatorman.de/tb_ascona_b_400.html) describes double front wishbones, a live rear axle, four longitudinal links and a Panhard rod. [FIA homologation 666](https://historicdb.fia.com/car/opel-ascona-400-1) gives the coil springs and damper count. Its photographs D and E show the axle assemblies. The extensions illustrate the relocated filler and alternative reinforced arms. The [rear suspension view](damper.png) shows the separate spring seats, damper mounts and brake pipes.

The model follows the photographed installation. Equipment varied between events and restorations. The exact pivots, casting profiles, hidden plumbing and lid reinforcements were estimated from the available space and photos. Related 400-series suspension pictures informed the bracket shapes and finishes. The animated parts follow the existing wheel and chassis transforms. Driving physics, gear ratios and suspension settings are unchanged.

## Verification

| Check | Result |
|---|---|
| [Road rendering](audit188.csv) | 40 configurations × 32 angles. 4,247–5,063 triangles, four draw calls, no reported issues. The 5,100 limit applies to the road model. The workshop uses higher detail |
| [Shell](vertices188.csv) and [landmarks](landmarks188.csv) | Closed, outward-facing shell with zero boundary, winding or non-manifold edges. All 30 landmark checks passed |
| [Lids](lids188.csv) and [tyres](clearance188.csv) | 168 lid positions and 864 wheel positions. No detected crossings in the sampled geometry. Narrowed the forward tunnel flange and boot floor edges to clear the widest tyres |
| [Motion](mechanisms188.csv) | 60 steering and travel configurations, including opposite wheel travel. Checked 13 links and arms, fixed chassis ends, wheel movement, finite buffers, both service stops and closure |
| [Damage](impact188.csv) and [door trim](door188.csv) | 22 day and night scenarios, plus eight door checks. The lid braces travel with their respective panels |
| [Comparison](views188.csv) and [baseline](baseline188.csv) | All 56 camera and build combinations rendered. The comparison’s previous model matched 20 Build 187 mesh samples. Checked steering, travel, reset and phone-width layout |
| [Cockpit](instruments188.csv), [glass](glass188.csv) and [stage](stage.png) | 35 instrument checks, 14 glass sections, garage and Solo driving checks. All 67 regression tests passed and both compressed web builds decoded to the same HTML |

[Model source](carrack188.js) · [Motion tests](mechanisms188.js) · [Damage tests](impact188.js) · [Rendering tests](audit188.js) · [Visibility](visibility188.cpp) · [Instrument checks](instruments188.js) · [Glass](optics188.js) · [Door tests](door188.js)

## Photographs and technical references

- [Invelt · 1981 Group 4 Ascona 400, full gallery](<https://www.inveltcollection.com/opel-ascona-400-gr-4/p-97/>)
- [Invelt · Engine bay · DSC 03473](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812031DSC03473.jpg>)
- [Invelt · Engine bay · DSC 03472](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812030DSC03472.jpg>)
- [Invelt · Engine bay · DSC 03471](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812030DSC03471.jpg>)
- [Invelt · Engine bay · DSC 03476](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812122DSC03476.jpg>)
- [Invelt · Engine bay · DSC 03475](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812032DSC03475.jpg>)
- [Invelt · Engine bay · DSC 03474](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812031DSC03474.jpg>)
- [Invelt · Engine bay · DSC 03478](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812123DSC03478.jpg>)
- [Invelt · Engine bay · DSC 03477](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812123DSC03477.jpg>)
- [Invelt · Engine bay · DSC 03479](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812032DSC03479.jpg>)
- [Invelt · Boot · DSC 03456](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812024DSC03456.jpg>)
- [Invelt · Boot · DSC 03457](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812025DSC03457.jpg>)
- [Invelt · Boot · DSC 03459](<https://www.inveltcollection.com/UserFiles/Product/Image/1648812026DSC03459.jpg>)
- [FIA · Group 4 homologation 666](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036101/homologation_form_number_666_group_4.pdf>)
- [Ascona B 400 · Technical data and rally test](<https://www.senatorman.de/tb_ascona_b_400.html>)
- [Petrolicious · Röhrl’s Ascona and competition variants](<https://petrolicious.com/blogs/articles/driving-walter-roehrl-s-opel-ascona-400-rally-car>)
- [400 axle · General arrangement](<https://cdn.mantaclub.org/omoc/imageproxy/400axle.jpg.301d8c5b90dcfc3d4d8a61d4185fab80.jpg>)
- [Qvick · Ascona and Manta suspension arms](<https://static.wixstatic.com/media/462b31_158f3381124d49dbb64979f026e0175c~mv2.jpg/v1/fill/w_1200%2Ch_890%2Cal_c%2Cq_85/462b31_158f3381124d49dbb64979f026e0175c~mv2.jpg>)
- [Manta 400 · Comparative spring and axle detail](<https://cdn.mantaclub.org/omoc/imageproxy/P1010567.jpg.0d2d8b3be53d208bd1a38ec6d8590917.jpg>)
- [Manta 400 · Comparative damper mounting](<https://cdn.mantaclub.org/omoc/imageproxy/P1010565.jpg.58aeadf359312ba0c34c716656564fe8.jpg>)
