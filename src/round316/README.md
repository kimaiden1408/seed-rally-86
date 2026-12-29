# Ouzel 16T and rear glass · Round 316

[Compare 30 views](study.html) · [Play offline](Seed-Rally-86-316-Fleet-Solo.html) · [Upper profile](profile.json) · [Rear lid checks](rear-glass.csv) · [Previous round](../round315)

The Ouzel has a shorter, rounder roof, a fixed triangular front pane on each side, a rising waist and a wing supported at its ends. In the front view, compare the tapered headlamps, the grille and the two corner ducts. The bonnet view shows the upper vents and release pins.

![Ouzel body, controls and running gear](details.jpg)

## Exterior and moving panels

Twenty-six roof and screen sections define the curved glass, the swept pillars and the taper into the hatch. The separate projectors, light guides and grilles follow the local curvature of the nose. The five-stud wheels have fifteen spokes. The rear lamp clusters split at the lid seam. The licence panel, pins, wing and inner lenses rise with the lid. The corner lenses and bumper stay behind.

On 16 hatchbacks a builder had checked for an explicitly declared hatch. This left the backlight suspended in the air when the body shape supplied the hinge instead. The pane now follows the actual hinge. The lower skin on the six Rally2 cars follows the same cut planes as the hatch seam. The glass damage code also uses the hinge to recognise shallow sections of a rear window. The same per-face index replaces repeated searches through arrays of triangles when opening or losing a panel.

![Ouzel, Bastion and Esker with the rear panels open](hatches.jpg)

## Cockpit and mechanical layout

Both six-button pads on the steering wheel flank a gold hub. A thin shift light strip sits above the driver's display. The exposed sequential linkage and hydraulic handbrake lead down between the seats. The pedals pivot at floor level. The navigator's display, switch bank, low seat shells, belts, door crosses, rear stays, spare and jack follow the interior photographs.

A transverse four-cylinder engine carries four individual inlet runners in front and the turbo at the bulkhead. The intake has a black duct and plenum, a curved alloy return, blue hose joints and a pressure sensor. Separate components include the fuel rail, fluid containers, transmission case, handbrake disconnect, transfer drive, rear differential, struts and remote damper reservoirs. The exhaust runs through the tunnel and over the right half-shaft to the silencer.

## Reference basis

- [2019 technical specification](https://www.m-sport.co.uk/_files/ugd/89553f_621ede2335ac4c48a5cb1abb1f96d215.pdf) lists a length of 4,065 mm, width of 1,820 mm, 1,230 kg weight, 32 mm inlet restrictor, five-speed sequential transmission, front and rear struts and four-piston calipers with 300 × 32 mm gravel or 355 × 32 mm tarmac discs. The [technical list, page 5](https://www.omae-epa.gr/images/documents/2022/Tech_List_SPECS_Popular_A_N_R_Rally_2022.pdf#page=5) gives the 2,493 mm wheelbase and 85 × 71.3 mm bore and stroke for A-5775.
- [Test car side, front and wing photographs](https://www.wrcwings.tech/2019/07/10/aerodynamics-of-the-new-ford-fiesta-r5-mk2/) and [ex-works chassis 59](https://racemarket.net/rally/rally-cars-for-sale/r5/ford-fiesta-r5-rally2-ex-works-59-i4719) establish the outline. The earlier body and road drawings differ from this competition specification.
- [Chassis 138](https://candmmotorsport.com/stock/ford-fiesta-rally2-chassis-138/) shows both sides, the cabin, rear compartment and engine. [Chassis 140](https://racemarket.net/rally/rally-cars-for-sale/r5/ford-fiesta-rally2-140-2024-past-racing-i5930) shows the controls. These later customer cars can differ from the 2019 test car.

## Checks and limits

The mean absolute difference from the side trace at 33 stations fell from 111.42 to 2.48 mm. The largest fell from 295 to 9 mm. This measures the fit to a calibrated photograph. The 1,021 mm rise above wheel centres, overhang split, track, underside, clutch internals, pickup points, pipe routes and hidden mounts are estimates. A dimensioned factory surface drawing was unavailable.

All four detail and lighting variants passed the shell and distance budget tests at 5,037–5,634 triangles in four base draws. The high-detail shell has zero open edges, non-manifold edges and winding conflicts. In a 12-angle distance comparison, 204 of 11,799 original foreground pixels were missing and 11 were added. Fine lettering and wheel details simplify at that distance.

The [rear glass audit](rear-glass.csv) checks opening, reloading, breakage and complete lid loss on 42 vehicles in high daytime and very low night detail. All 84 passed. The intermediate normal-based count was measured on cars 9 to 38. It missed portions of five backlights and incorrectly included two small fixed quarter faces on the Ouzel. The boot windows stayed on their shells. Separate collision, replay and repair runs passed on 20 cars in both settings. The largest replay position difference was below 0.001 mm and repair left no residual displacement.

All 500 automated tests passed. The offline Ouzel reached countdown without a script error. A separate software-rendered run at 900 × 540 reproduced long frames during countdown and after the start signal. The triangle and draw budgets alone cannot establish frame rates on other devices.
