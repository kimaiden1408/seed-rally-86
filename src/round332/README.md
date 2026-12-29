# Palanquin 25D · Round 332

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-332-Fleet-Solo.html) · [Open the panels](open.jpg) · [Previous round](../round331)

![Exterior, driver and patient compartments, engine and frame](details.jpg)

The standard-roof ambulance has a short bonnet, swept lamps, a curved windscreen and an extended passenger cell. The green stripe, rescue insignia and Palanquin lettering are original. Both front doors carry their mirrors and trim. Each rear side door moves out on its track before sliding back. The high stop lamp follows the liftgate. Both corner lamp assemblies remain on the body.

A four-spoke wheel faces three instruments with working needles. The automatic lever sits below the climate controls. A divided window links the front seats to the patient bay. A rolling cot, cylinders and storage sit across the aisle from an attendant bench. The floor steps around the rear wheel boxes.

The longitudinal four-cylinder diesel drives a five-speed automatic and the rear axle. The front uses independent struts and discs. The rear uses a leaf-sprung beam and drums, with the spare under the floor. The service view adds the belt and its accessories, charge and fuel lines, cooling system, transmission casing and spare cradle.

## Shape comparison

![Measured sections on three elevations](checks.jpg)

[68 points and sections](stations.csv) were read by hand on the drawing and registered orthographic renders. A section records distance along one axis. A point records planar distance. The road line and 3,200 mm wheelbase set the side scale at 218.6 px/m. The end views use 221.6 px/m. The local road baselines are y = 508 and 518. The wheel centres in profile are x = 218 and 917. The front and rear centre lines are x = 274.5 and 314. Mean errors below use the same points for both builds.

| View | Samples | Round 331 | Round 332 |
| --- | ---: | ---: | ---: |
| Left | 38 | 12.31 px | 2.56 px |
| Front | 17 | 13.08 px | 4.33 px |
| Rear | 13 | 15.34 px | 3.46 px |

These checks measure selected features at image resolution. The roof fittings, some glass borders and the ambulance conversion differ from the passenger-van drawing. The clearest remaining differences are the front glass border and the upper end of the tail lamp. Small pixel differences can reflect rounding or the chosen edge.

## Reference material

- [2007–15 body drawing](https://getoutlines.com/vector-drawings/607/2007-2015-hyundai-grand-starex-drawings) · [Registered elevations](https://drawingdatabase.com/tag/hyundai-grand-starex/) · [Conversion family](https://www.hyundai.com/kr/ko/vehicles/grand-starex-special/20my/ambulance.html)
- [Early front and side](https://www.beforward.jp/hyundai/grand-starex/bk213323/id/2709759) · [Opposite quarter](https://m.salecars.co.kr/search/detail/FB35E7D1D9F1FD482F344A60ACB32678) · [Liftgate and lamps](https://m.seobuk.org/search/detail/AAE9D353B3203C97EE05313FC29DDABF)
- [Cab and patient compartment](https://m.blog.naver.com/jjw5650/220631906559) · [Alternative cot and seat layout](http://inartwork.co.kr/starex_innerset/) · [Instrument face](https://autoparts.beforward.jp/detail/Interior-Parts/Instrument-Panels/PA92986879/)
- [2009 engine replacement](https://m.blog.naver.com/tj166/222988919438) · [Bare engine](https://globalparts.com.pl/en/engines/107J14AU00/hyundai-h1-h-1-2-5-crdi-bare-engine-d4cb-with-99k-miles-warranty) · [Van rear springs](https://m.blog.naver.com/kny2583/222941947664)
- The references span several donor vehicles. The delivery-van rear suspension and the partitioned interior are configuration choices. Mounts, fittings, spring paths, pipe bends, accessory positions and running weight are estimates. The crew retain game safety equipment. The service parts and equipment are visual assemblies, with independent damage only where the simulation supplies a joint, fitting or breakable surface.

## Checks

- The closed 7,338-triangle shell with glazing passed the boundary, manifold, winding and self-intersection checks.
- [Wheel travel](wheeltravel.csv) covers 1,760 combinations of steering, travel and rotation including interior equipment. [Suspension sweep](axles.csv) covers 17 linked steering and travel positions. [Opening travel](travel.csv) covers 504 positions across six panels in daylight and at night. No triangle crossings were found in the tested pairs.
- [Three wiping paths](glazing.csv) · [Eight panes](panes.csv) · [44 instrument and pedal cases](instruments.csv) · [44 impact and attachment cases](impact.csv). The tests check individual parts, return positions and matching lamp and glass ownership.
- The optimized exterior drew in four calls at 5,424–6,704 triangles on High and 5,396–6,688 on Very Low. These counts exclude cockpit rendering, detailed service or crash mode, effects and the stage. The browser entered the stage countdown and the build and test suite passed 541 tests.
