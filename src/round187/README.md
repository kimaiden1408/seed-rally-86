# Carrack 24 · Opel Ascona B 400 Group 4 cockpit · Build 187

[Download the 25-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-187/src/round187/Seed-Rally-86-187-Carrack-Views.html) · [Download Solo 187](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/carrack-187/src/round187/Seed-Rally-86-187-Carrack-Solo.html) · [Build 186 exterior](../round186/README.md)

Open the downloaded HTML in a WebGL browser. Press **B** to compare Builds 186 and 187 at the same angle. Use **←** and **→** to change cameras, drag to look around, scroll to zoom and press **0** to reset. Views 24 and 25 show the crew wearing their harnesses.

![Build 187 cockpit](cockpit.png)

| Build 186 | Build 187 |
|---|---|
| ![Previous cockpit](cockpit186.png) | ![Revised cockpit](cockpit.png) |
| ![Previous driving position](driver186.png) | ![New driving position](driver.png) |
| ![Previous seats](buckets186.png) | ![New seat profiles](buckets.png) |

## Reference car

The main reference is the left-hand-drive Ascona 400 photographed in the Röhrl features from Petrolicious and AUTO BILD. The straight-on photograph establishes the four small VDO gauges flanking the rev counter. The open-door views establish the separate speedometer, exposed fuse row, steering column, heater ducting and black floor. AUTO BILD specifies a **360 mm steering wheel**, Recaro seats and five-point belts. The African competition car shows an alternative instrument layout and wheel.

The shapes are original game geometry reconstructed from those views. The diameter is measured across the outside of the modelled rim. Panel depths, seat contours, cage bends and hidden mounts are visual estimates. Some scale markings, switch captions and the horn motif are simplified. Individual cars and events differed. No source photographs are embedded.

## Inside the car

| Area | Changes |
|---|---|
| [Dashboard](open.png) | Rounded padded top, flat black fascia, slotted panel fasteners, outboard vents and heater elbows |
| [Driver’s instruments](instruments.png) | A central 8,000 rpm tachometer, coolant and oil temperature to its left, fuel and oil pressure to its right. [Illumination](illumination.png) follows the car’s lighting circuit |
| [Switches](switches.png) | Exposed ceramic fuses, separate speedometer, rotary controls, toggles and two warning lamps |
| [Navigation](twinmaster.png) | Two mechanical-style counters above the drilled foot brace. The upper register follows stage distance and the lower register restarts at each split |
| [Wheel](wheel.png) | A stitched rim, two holes in each of the three spokes, six screws and a concentric horn button on the moving wheel |
| [Feet](pedals.png) and [tunnel](lever.png) | Ribbed clutch and brake pads, drilled accelerator, black shift ball, folding gaiter and low handbrake |
| [Seats and belts](crew.png) | Black bucket shells, cushion sections, shoulder openings, red webbing, metal adjusters and a single lower strap per occupant |
| [Cage](cage.png) | Padded door bars, front legs, [roof rails](roof.png), main hoop, harness rail and [rear stays](stays.png) |
| [Door trim](door.png) | Vinyl panel, satin band, release lever, pull strap and manual window crank attached to the door |

The game animates the rev counter, speed, oil pressure and both temperature needles. The fuel needle is fixed because the simulation has no fuel-level signal. The warning lights use game thresholds for low oil pressure and high rpm. The switch hardware and reset spindles are visual details. The viewer holds an example at 5,800 rpm, 87.2 km/h, 12.34 km total and 2.71 km since the split. Vehicle performance and suspension settings are unchanged.

## Verification

| Check | Result |
|---|---|
| [Instrumentation](instruments187.csv) | 35 checks passed, including sweep endpoints, the steering diameter, live readings, warning lamps, stage and split resets |
| [Door movement](door187.csv) | Both vinyl backings moved with their respective doors in eight side, quality and lighting combinations |
| [Render budget](audit187.csv) | 40 configurations × 32 directions. 4,251–5,055 triangles for the road model, four draw calls. Full inspection geometry remains available close up |
| [Geometry](landmarks187.csv) | All 30 landmarks passed. The shell is closed and outward-facing with zero open edges, non-manifold edges or winding conflicts |
| [Dimensions](vertices187.csv) and [glass](glass187.csv) | 4,320 mm overall length, 2,518 mm wheelbase. The windscreen and rear glass vertex samples agree at both tested qualities |
| [Wheel clearance](clearance187.csv) and [lids](lids187.csv) | Zero reported crossings for 864 wheel positions and 168 bonnet and boot positions |
| [Crash response](impact187.csv) | All 22 cases passed across day and night |
| [Comparison](views187.csv) | 50 renders without WebGL errors. The [Build 186 geometry check](baseline187.csv) matched vertex counts and position and index checksums for all 20 mesh, quality and lighting combinations |
| [Stage](stage.png) | Verified the web garage, Solo startup and cockpit driving. All 67 regression tests passed. Both compressed pages decode to the website HTML |

[Interior source](carrack187.js) · [Instrument tests](instruments187.js) · [Door checks](door187.js) · [Rendering](audit187.js) · [Lighting and glass](optics187.js) · [Damage](impact187.js) · [Visibility](visibility187.cpp)

## Photos and vehicle history

- [FIA Historic Database · Ascona 400 Group 4, form 666](<https://historicdb.fia.com/car/opel-ascona-400-1>)
- [Petrolicious · Driving Walter Röhrl’s Ascona 400](<https://petrolicious.com/blogs/articles/driving-walter-roehrl-s-opel-ascona-400-rally-car>)
- [Petrolicious · Driver’s door, fascia and shift boot](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/c86ee471b6b2aedf3b1c715ad76f7417837e96fe.jpg?v=1739313978>)
- [Petrolicious · Tachometer, auxiliary instruments and switch labels](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/50e6f8754a34647335f1f499ddc7ebbbf2a40e32.jpg?v=1739313998>)
- [Petrolicious · Steering wheel, spoke holes and fasteners](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/57b5b3a5ddef87b3c1448d4a28e3681748d8095a.jpg?v=1739313988>)
- [Petrolicious · Fuse row, reset spindles and double trip meter](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/9acee68b4276ffd721749a68b6236e0e8697f5fb.jpg?v=1739313981>)
- [Petrolicious · Door trim, cockpit and heater ducts](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/ef7a4375cff46295e8fbb2184047e5336a848312.jpg?v=1739314001>)
- [Petrolicious · Seat profile, belts and cage padding](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/7f4a2ace6ec6454c8a9bb7f437f6310a0188de08.jpg?v=1739314008>)
- [AUTO BILD · Wheel diameter, seats and five-point harnesses](<https://www.autobild.de/artikel/opel-ascona-b-400-rallye-roehrls-rallyeauto-als-klassiker-des-tages-14828385.html>)
- [AUTO BILD · Complete cockpit and navigator footboard](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-cbd8cd328ae3472a.jpg>)
- [AUTO BILD · Pedal box and drilled throttle](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-5425dd809f40547c.jpg>)
- [AUTO BILD · Harnesses and side protection](<https://i.auto-bild.de/ir_img/2/3/0/4/4/3/1/Opel-Ascona-B-400-Rallye-1981-1200x800-3632ab907582d6c9.jpg>)
- [Petrolicious · African competition car, for comparison](<https://petrolicious.com/blogs/articles/django-the-rohrl-ascona-lost-in-africa>)
- [Petrolicious · Alternative fascia and wheel](<https://cdn.shopify.com/s/files/1/0905/5702/2506/files/2025_07_-_OPEL_ASCONA_400-01599.jpg?v=1774579086>)
