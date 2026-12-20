# Tartane 16V · Build 177

[Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-177/src/round177/Seed-Rally-86-177-Tartane-Solo.html) · [Compare 28 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-177/src/round177/Seed-Rally-86-177-Tartane-Views.html) · [Build 176](../round176/README.md) · [Progress index](../../README.md)

Open the downloaded HTML files in a browser. Select **Group 4 → Tartane 16V** and open the workshop engine view to raise both covers. In the gallery, press **B** to compare the same angle in Builds 176 and 177. The first ten views hide the bonnet to reveal both engine bays. Views 21–28 isolate selected mechanical assemblies.

![Engine from the exhaust side](engine.jpg)

## Front compartment

The bonnet now hinges at the nose and latches at the scuttle. Its frame, vent backing and lower rail travel with it. The lamps stay fixed to the front panel. The longitudinal four has separate cam covers, a distributor, four ignition leads, a mechanical metering pump, individual injector lines, screened bellmouths, four exhaust primaries and a belt drive. Two diagonal braces meet the crossbar above the engine. The radiator, fan, expansion vessels, relay panel and reinforced top mounts stay with the body.

![Intake and expansion vessels](inlet.jpg)
![Overhead view of the brace and ignition](above.jpg)
![Forward-opening bonnet](bonnet.jpg)

## Boot

The Invelt car provides the reference for the exposed equipment. Its fuel cell wraps around a separate cylindrical reservoir, leaving room for a horizontal pump on the left. The filler neck, cap and tray stay fixed as the reinforced lid lifts around them. Other competition cars show different equipment, including a spare wheel.

![Fuel cell, central reservoir and pump](boot.jpg)
![Tank unions and hose routing](oil.jpg)

## Running gear

A track control arm and a forward compression strut locate each front upright. The rear end has braced triangular lower arms, separate toe links, a differential carrier and articulated half-shafts. The added parts follow the existing wheel motion and damage states. The power, gearing, spring rates and other driving settings are unchanged.

![Front suspension](frontaxle.jpg)
![Rear suspension and differential](rearaxle.jpg)

## Scope and verification

The game geometry is a reconstruction from photographs and homologation material. Dimensions of concealed fittings, hose routing, materials and hardware placement are estimates. The model combines the Invelt layout with documented Group 4 hardware. It does not claim to reproduce a specific chassis at one event.

| Check | Result |
|---|---|
| [Mechanical inspection](service177.csv) | 304 checks passed across four graphics presets in daylight and at night. Includes hinge motion, hub movement, wheel loss, impact, repair and the close-up detail switch. |
| [Cockpit](cockpit177.csv) | All 240 checks passed on the Build 176 cockpit. |
| [Geometry and road rendering](audit177.csv) | 40 configurations × 32 angles. Zero boundary, non-manifold or winding warnings. 4,178–5,094 road triangles and four draw calls. Fine workshop hardware is a separate on-demand mesh. |
| [Moving lids](travel177.csv) and [tyres](clearance177.csv) | 168 lid poses and 864 tyre samples. No contacts with the tested geometry. The new fixed assemblies also cleared the body shell and lamp meshes in the reference pose. |
| [Damage](impact177.csv) | 22 cases passed, including lamps, mirrors, bumpers, exhaust and panel ownership. |
| [Fleet comparison](regression177.csv) | 216 rows. The other 53 cars match Build 176, including 13 with existing warnings. |
| Packaged game | All 67 repository tests passed. Both compressed files expand to the same page. The Tartane ran on a stage in Solo and in the web package. |
| Comparison gallery | All 28 image pairs decoded at 1360 × 816. Keyboard switching, zoom and the narrow mobile layout passed. |

[Car model](tartane177.js) · [Mechanical checks](service177.js) · [Cockpit checks](cockpit177.js) · [Damage checks](impact177.js) · [Complete offline source](Seed-Rally-86-177-Tartane-Solo.html)

## Photo references and technical features

- [Invelt Collection · Group 4 gallery](<https://www.inveltcollection.com/fiat-131-abarth-gr-4/p-50/>)
- [GRACE · ex-Röhrl car, engine and lubrication](<https://www.kunoschaer.ch/images/upload/GRACE_September_2008_Fiat_131_Abarth2.pdf#page=6>)
- [Retrovisore · independent suspension](<https://www.kunoschaer.ch/images/upload/Fiat_131_Retrovisore_Jan_2017.pdf#page=5>)
- [Invelt · exhaust side and bonnet hinge](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134851DSC03717.jpg>)
- [Invelt · inlet side and brace](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134851DSC03718.jpg>)
- [Invelt · engine detail](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134852DSC03719.jpg>)
- [Invelt · ignition detail](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134853DSC03723.jpg>)
- [Invelt · boot, pump, tanks and filler](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134849DSC03713.jpg>)
- [RM Sotheby’s · 1977 Group 4 engine bay](<https://cdn.rmsothebys.com/5/2/2/1/d/1/5221d13008f39da446fb1e40c44a1a383f146045.webp>)
- [Alternative boot with spare wheel](<https://cdn.classic-trader.com/I/images/640_480/vehicle_ad_standard_image_5774245a2386157b70ea4099c1d8f89c.jpg>)
- [FIA 647 · suspension · p. 11](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=11>)
- [FIA 647 · control arms and top plates · p. 23](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=23>)
- [FIA 647 · injection layout · p. 36](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=36>)
- [FIA 647 · external filler · p. 45](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=45>)
- [FIA 647 · uprights · p. 50](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=50>)
- [FIA 647 · rear arms · p. 55](<https://rallybodykits.com/pdf/fia-homologation-papers-fiat-abarth-131-rally-stradale-and-group-4-number-647.pdf#page=55>)
