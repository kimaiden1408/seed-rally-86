# Build 176 · Tartane 16V

[Compare 25 views of Builds 175 and 176](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-176/src/round176/Seed-Rally-86-176-Tartane-Views.html) · [Play Build 176 Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/tartane-176/src/round176/Seed-Rally-86-176-Tartane-Solo.html) · [Build history](../../README.md)

Open either downloaded HTML file in a browser. In Views, use **B** to compare the same angle and the arrow keys to move between cameras. Solo opens with the Tartane on a fresh save. An existing save can retain the last car.

![Tartane dashboard from the navigator’s side](hero.jpg)

## Reference choice

The Invelt Group 4 car is the main visual reference. It has the two-spoke wheel, full-width black dash, orange instrument markings, white relays and a fuse rack below the fascia. The GRACE feature on the ex-Röhrl car documents the disconnected instrument-panel fuel gauge and twin distance recorder. Surviving cars have different fittings. The three-dimensional layout, switch lettering, gauge graduations and cage bends are photo-based estimates. The horn button keeps a fictional badge.

## Driver and navigator

| Component | Build 176 |
|---|---|
| [Driver’s view](wheel.jpg) | Two unequal cutouts, six-bolt centre, fixed stalks and a higher steering axis. The top of the scale clears the upper rim by 36 mm at the wheel plane in the reference driving position. |
| [Instruments](gauges.jpg) | The orange tachometer reads in hundreds of rpm. The band begins at the car’s 8,000 rpm limit. Oil pressure, oil temperature and coolant use the game’s existing signals and estimates. Road speed stays on the HUD. |
| [Night view](lit.jpg) | Instrument lights illuminate the face and hands. The fuel needle parks at empty and the ammeter stays at zero because the game has no current signal. |
| [Control panel](controls.jpg) | Italian label strips, individual toggle boots and nuts, heater sliders, paired outlets, nine relays, sixteen fuse inserts and wiring. These fittings are visual. |
| [Twinmaster](navigator.jpg) | Five-digit drum displays show kilometres to two decimal places. The top row reads the stage odometer. The lower row starts again at each recorded split. Gallery examples use sample readings of 18.12 and 2.36 km. |
| [Seats](pair.jpg) and [crew](pilot.jpg) | Sculpted twin buckets, shoulder wings, foam pads, harness openings and piping. Red shoulder straps, yellow tabs and lap webbing follow the occupants. |
| [Roof and cage](cage.jpg) | Pillar tubes, padded door bars, roof rails, main hoop, diagonal, stays, harness bar, bolted feet and contoured headlining. |
| [Door open](open.jpg) | Liner, pull, winder and upper pad remain attached to the door. The lower bar and its yellow sleeve remain on the cage. |

The H-pattern stick, bellows, handbrake and three pedals follow their control bones. The tunnel cover follows the transmission case. The driving setup and collision thresholds are unchanged.

## Verification

| Test | Result |
|---|---|
| [Cockpit](cockpit176.csv) | 240 passes across four graphics presets in daylight and at night. Covers live needles, oil damage, split resets, steering, pedal placement, controls and door ownership. |
| [Cabin fit](fit176.csv) | No triangle intersections in the listed static comparisons, including cage against shell and glass. This check covers the reference pose. |
| [Geometry and road rendering](audit176.csv) | 40 configurations × 32 angles. Zero shell boundary, winding or non-manifold warnings. 4,335–5,051 road triangles and four draw calls. Maximum full inspection detail including crew is 40,035 triangles. |
| [Moving lids](travel176.csv) and [tyre clearance](clearance176.csv) | 168 lid poses and 864 tyre samples. Zero contacts with the tested geometry. |
| [Damage](impact176.csv) | 22 cases passed, including light and bumper ownership. |
| [Fleet regression](regression176.csv) | 216 rows. The other 53 cars match Build 175, including 13 cars with pre-existing warnings. |
| Game and web build | Drove the Tartane on a stage in Solo and in the packaged web build. All 67 repository tests passed. Both compressed artifacts expand to the web page byte for byte. |

[Car model](tartane176.js) · [Cockpit checks](cockpit176.js) · [Damage checks](impact176.js) · [Complete offline source](Seed-Rally-86-176-Tartane-Solo.html)

## Photo references and technical features

- [Invelt Collection · Group 4 gallery](<https://www.inveltcollection.com/fiat-131-abarth-gr-4/p-50/>)
- [GRACE · ex-Röhrl car, instruments and Halda, p. 5](<https://www.kunoschaer.ch/images/upload/GRACE_September_2008_Fiat_131_Abarth2.pdf#page=5>)
- [Retrovisore · Fiat 131 Abarth, January 2017](<https://www.kunoschaer.ch/images/upload/Fiat_131_Retrovisore_Jan_2017.pdf#page=5>)
- [Invelt · steering wheel and instrument layout](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134848DSC03710.jpg>)
- [Invelt · relay panel, fuses and Twinmaster](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134846DSC03701.jpg>)
- [Invelt · seat profiles, belts and door bars](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134857DSC03738.jpg>)
- [Driver’s side and steering column](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1651134848DSC03708.jpg>)
- [RM Sotheby’s · 1980 car for comparison](<https://cdn.rmsothebys.com/5/0/c/a/5/4/50ca54133b1aaa6b2f8522c099809865f9e16846.webp>)
- [Alternative wheel and switch layout](<https://cdn.whap.live/ff2454e6-7e69-4c71-8298-f4f6b8cc63ae/images/projects/fiat-131-abarth-grp-4-rally-car/fiat-131-abarth-grp-4-rally-car-30-xlarge.jpg>)
- [Instrument detail and markings](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/Marco-Annunziata-Fiat-131-Abarth-31.jpg?v=1739263419>)
