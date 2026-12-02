# The four classes' own bodies: Formula 3000, Formula 3, Formula Ford and Formula Vee drawn to their real cars (round 68)

## Status

- **Live** (2 December 2026, about 20:35 KST), as the user asked ("Publish", 20:32).
- **Website**: commit `6805888` on `main`: this round's source fast-forwarded onto it, then the page (build `3FA6`) and
  its compressed copies. `real/` and `server.js` unchanged.
- **Fetched back** from GitHub Pages and from the race server on Render, both by hash: `index.html` (`74982e88...`) and
  all 29 course files from each (`notes/fetchback68.txt`). Render's brotli and gzip copies of the page unpack to the
  same file.
- **Game artifact**: version `1796211279-a53d`. Its `index.html` (build `FF04`) read back with the build's sha256
  (`79851c60...`); its courses, scripts and voices are round 67's. The private test copy has the same build (version
  `1796207513-028f`). Checked by hash only: no class was opened on the artifact's host itself.
- **Source and tests** are on `main` now too (source commit `d3924ff`). Builds: website `3FA6`, artifact `FF04` (on
  round 67's `235C` and `57F2`); stamps in `notes/stamps68.txt`.
- **Each of the four classes now has a body of its own.** Until now each was the Grand Prix car's tub, nose and cockpit
  with other parts hung on it.
- **Race Friends is at version 19.** A page of round 67 cannot read a single-seater's new build, so a page still open
  on it must be reloaded before it can race.

The request, 2 Dec 2026 (18:22 KST), with twelve photographs: "Improve F3000, F3, Formula ford, Formula Vee models to
match real life counterparts accurately."

The reading taken:

- The photographs show a 1990 Formula 3000 field, a late-1990s Formula 3 car, Formula Ford 1600 cars of about 1990 and
  Formula Vee (Formula First) cars. Each class is drawn to that kind of car.
- Sizes come from published figures and class rules where there are any. Layout and proportions come from the
  photographs. Where neither says, the figure is marked est.
- The standing rule holds: no car copies a maker's design, livery or lettering. The classes keep the player's own
  name, number and colours. Nothing of the photographs is in the game or the repository.

## What was wrong

- **Every class was the Grand Prix car underneath.** Round 63's limits said so: the tub, raised nose and high cockpit
  sides stayed the 1996 Grand Prix car's. A Formula Ford or a Formula Vee made from it was a bigger car than a real one.
- **A Formula Vee could not be its real length.** The shortest wheelbase was 2.40 m and the class used 2.55 m. The
  class's rules allow 2.07 to 2.12 m.
- **Formula 3000 was sized as the 1996 single-make car**, with a sequential lever and a display. The photographs show
  1990 cars: low noses, the wing on the nose's sides, a gate gearbox, dials.
- **Formula Ford had no bodywork behind the driver, no radiator pods and outboard springs.** The photographs show a
  cover over the engine, short pods and push-rods. Its rear tyres were on 7-inch rims; the class uses 5.5-inch wheels
  at both ends.
- **Formula Vee ran on tall road tyres** (145/90-15). It topped out at 164 km/h on the level plane; the class's cars
  reach about 190.
- **Weights were off**: Formula 3000 587 kg against a published 540, Formula Vee 482 kg against the rules' 465.
- **Found while testing: the Workshop did not redraw the single-seater when one of its own parts changed.** This dated
  from round 63 and was live until this round. Choosing a wing, a cover, sidepods or a wheelbase changed the figures but left the car on
  show as it was, until a class's button was pressed or the build was saved. Round 63's write-up said the controls
  redrew the car; that was checked from the figures, not from the mesh.

## What changed

### A build's body shape

- A single-seater's build has one more choice, its **body shape**: Grand Prix (the first car's), F3000, F3, Ford or
  Vee. Each class's button sets it with the class's other parts. The Body tab has a row for it alone, so any shape can
  carry any parts.
- Each shape has its own tub and nose sections, cockpit opening, windscreen, seat, wheel, pedals, dash, mirrors,
  sidepods, engine covers (with an air intake, low, or none), roll hoop, floor, diffuser, gearbox, tail light, wing
  mounts, exhaust, wheels, suspension pickups, contact points and wall boxes.
- The driver is the crew's own model in each, seated from his eye as in every car.
- The Grand Prix shape is the first car's own builder, untouched.

### The four shapes

**Formula 3000 (a 1990 car)**

- A low pointed nose with the front wing's planes on its sides, no pylons.
- An open cockpit whose sides stop under the driver's shoulders: his helmet stands clear of the body.
- Long sidepods from just behind the front suspension to the rear wheels.
- The air intake over the driver's head, the cover falling to the gearbox.
- A two-tier rear wing 0.2 to 0.7 m behind the rear axle.
- A flat floor with a diffuser; push-rods at both ends.

**Formula 3 (a late-1990s car)**

- A slim tub with a lightly raised nose; the wing hung under it on two plates, a little ahead of the nose's tip.
- A roll hoop faired in the body's colour, a low engine cover behind it.
- The restrictor's air box as a dark pod on the cover's right flank.
- Sidepods only 0.35 m tall, from behind the front wheels to ahead of the rear ones.
- A two-tier rear wing between tall endplates; one tailpipe out of the back over the gearbox.
- Five-spoke wheels.

**Formula Ford 1600 (a 1990 car)**

- A slab-sided body over a tube frame, with a long, wide, flat chisel nose.
- No wings. Short radiator pods beside the back of the cockpit.
- A black tube roll hoop with stays; a low cover over the engine.
- The gearbox and rear suspension in the open behind it; the tail light on a stalk.
- The exhaust along the right side to a silencer high at the back.
- Steel disc wheels on four studs; mirrors on stalks.

**Formula Vee**

- 2.12 m between the axles; a narrow cigar body with a round nose.
- The saloon car's beam axle in the open across the nose: two tubes, a trailing arm from each to each stub axle, a
  damper up to a tower at each end.
- A tube roll hoop with stays; a low tail cowl over the top of the flat four, its barrels and heads showing under it.
- Swing axles with a radius arm and a coil spring each; the gearbox behind the axle; one megaphone tailpipe.
- Narrow 15-inch steel wheels on five wide-spaced studs; drum brakes.

### The classes' figures

Published where found, est. otherwise.

| Class | Published | As built now | Before |
|---|---|---|---|
| Formula 3000 | Wheelbase 2.628 m; tracks 1.700 / 1.560 m; 540 kg; five-speed manual; about 450 hp | 2.63 m; 1.700 / 1.560 m; 540 kg; five-speed gate; 479 hp; dials | 2.80 m; 1.708 / 1.594 m; 587 kg; sequential; display |
| Formula 3 | Wheelbase 2.611 m; front track 1.500 m; 3.90 m long; 1.75 m wide; 0.93 m high; 530 to 550 kg with driver; six-speed sequential | 2.61 m; 1.500 / 1.430 m (rear est.); 3.85 m; 1.72 m; 0.95 m; 545 kg; six-speed sequential lever; 209 hp | 2.60 m; 537 kg; five-speed gate |
| Formula Ford 1600 | 420 kg without driver; 115 hp at 6,000 rpm; four-speed; steel frame; discs. No sizes published | 498 kg with driver; 115 hp at 6,400 rpm; 2.50 m and 1.52 / 1.46 m (all three est.); push-rods; pods; low cover; 5.5-inch steel wheels | 2.55 m; 1.45 / 1.43 m; outboard springs; no pods or cover |
| Formula Vee 1200 | Wheelbase 81.5 to 83.5 in (2.07 to 2.12 m); 1,025 lb with driver (465 kg); longest 140 in (3.56 m); about 190 km/h; about 1.7 g | 2.12 m; 465 kg; 3.45 m long; tracks 1.384 / 1.308 m; slicks 21.0 x 5.0-15 in front (rear est.) | 2.55 m; 482 kg; 145/90-15 road tyres |

### What a shape does to the car the physics drives

- **Length and the box it strikes things with** are the shape's own.
- **Contact points and wall boxes** come from the shape's own tub, pods, hoop, wings and floor.
- **Body drag**: each shape has its own figure for the bare tub and driver (Grand Prix 0.195 m², F3000 0.185, F3 0.165,
  Ford 0.16, Vee 0.11; est.). The wheels, pods, cover, floor and wings add to it as before.
- **Weight**: each shape's frame is weighed so the class meets its published weight.
- **Balance**: each shape moves a little weight from the front axle to the rear (12 to 18 kg, est.). The parts' sum was
  made for the first car and put a Formula Vee at 50% on the front.
- The wheelbase's step is now 1 cm from 2.00 m (it was 5 cm from 2.40 m).

### Builds made before this round

- A build's code made before this round still reads.
- **A build that was exactly one of the classes as they were** now has that class's new shape, sizes and running gear.
  Its engine, gearbox, name and colours are kept. It gets the class's new tyres only if it still had the old ones.
- **A build that had been changed from a class** keeps the Grand Prix tub, as it looked. The Body tab's shape row
  changes it.

### The Workshop

- The Body tab has the shape's row under the classes, with a line on each shape.
- The car on show is now redrawn when any of the single-seater's own parts changes.
- 13 new texts in Korean, Japanese, Chinese, Spanish, French and German.

## Tests

All on this machine, in headless Chrome with software rendering, on the final builds unless said.

- **Sizes off the built models** (`fm63pics`): the table above's "as built" lengths, widths and heights.
- **The Formula 3 car against the side-on photograph.** The photograph was scaled from its wheelbase (2.611 m) and read
  on a pixel grid:

  | | Photograph | Model |
  |---|---|---|
  | Overall length | 3.85 m | 3.85 m |
  | Nose tip ahead of the front axle | 0.68 m | 0.68 m |
  | Front wing's leading edge | 0.82 m | 0.81 m |
  | Rear wing's back, behind the rear axle | 0.42 m | 0.43 m |
  | Scuttle's top | 0.69 m | 0.69 m |
  | Sidepod's top | 0.35 m | 0.35 m |
  | Roll hoop | 1.39 m behind the front axle | 1.39 m |
  | Tyre diameter, front | 0.55 m | 0.53 m |

  The other three classes were compared with their photographs by eye only: they are three-quarter views.
- **Every class and 24 free builds** (`fm68check`, both builds): each shape with an air intake, sidepods, a stepped
  floor and Grand Prix wings; with no cover, pods or wings; with a beam axle, four-wheel drive and a ground-effect
  floor; at 2.00 m and 1.20 m tracks; at 3.40 m and 2.00 m tracks; and alone on the first car's parts.
  - All 29 were made, registered and drawn plain, as a ghost and at night, with no error and no coordinate that is not
    a number. Each code read back as the same build.
  - 16,800 to 18,600 triangles and 11 to 13 draw calls each.
- **Nothing else changed**:
  - The first car's mesh hashes the same on round 67's page and this round's, and so does its class's. Its class's
    spec is identical field for field.
  - Every other body's own build, code and spec (53 bodies) is the same as on round 67's page.
  - The seeded stages hash as round 67's on both builds: `fa8afef7b331` with round 66's air switched off, `890ffbd78ac8`
    with it on.
- **Builds made on round 67's page read here** (`fm68check`, its codes made by round 67's page):
  - Grand Prix reads as itself. Formula Ford and Formula Vee read as the classes now are.
  - Formula 3000 and Formula 3 take the new shape and sizes and keep their old gearboxes.
  - A Formula Ford changed to 2.70 m keeps the Grand Prix tub. A Formula Vee with another name, colour and engine size
    takes the Vee's shape and keeps all three.
- **Each driver in his body** (`fm68fit`): hips, knees, ankles, pedals, elbows and shoulders lie inside the tub at
  their places. Helmet tops: 0.945 m under the Formula 3000 car's 0.99 m intake; 0.92 m under the Formula 3 hoop's
  0.93 m; 0.99 m under the Ford's and the Vee's 1.02 m hoops. He lies back 25 to 36 degrees.
- **Contact points and wall boxes** (`fm68shell`): 24 to 48 points and 8 to 10 boxes a class, every figure a number.
- **On a level plane** (`fm68phys`; dry tarmac, 20 C, tyres at their rubber's working temperature):

  | | Mass | Power | 0-100 km/h | Top speed | Most braking | Cornering at 60 / 100 / 150 / 200 km/h |
  |---|---|---|---|---|---|---|
  | Formula 3000 | 540 kg | 479 hp | 2.8 s | 280 km/h | 3.3 g | 1.6 / 1.9 / 2.3 / 2.7 g |
  | Formula 3 | 545 | 209 | 3.6 | 235 | 2.4 | 1.5 / 1.8 / 2.0 / 2.4 |
  | Formula Ford | 498 | 115 | 5.8 | 215 | 1.4 | 1.2 / 1.2 / 1.2 / - |
  | Formula Vee | 465 | 61 | 8.3 | 185 | 1.4 | 1.5 / 1.5 / 1.6 / - |

  - The Formula Vee was 164 km/h and 0.9 to 1.0 g before; its class's cars are said to reach about 190 km/h and 1.7 g.
  - The cornering figure is read only while the body slips less than 8 degrees. Round 63's reading counted a spin's
    yaw as cornering.
  - The Formula Vee spins when the steering is wound on past its limit (as it did before); the other three do not.
- **In the game** (`fm63game`, Spa, as a player, keys): each class started and driven off the line.
  - 100 km/h came at 2.9, 4.2, 6.3 and 8.9 s of game time for Formula 3000, Formula 3, Formula Ford and Formula Vee.
  - Each went up through its gears. No crew error, no page error.
  - Spa now starts before La Source, so each run ends at the hairpin after about 8 s.
- **The Workshop** (`ws68`, as a player):
  - Each class's button pressed: the shape's row shows that class's shape and the car is redrawn.
  - The Ford's body chosen under the Formula 3000 class's parts: drawn, and no class marked.
  - The wheelbase slider runs 2.00 to 3.40 m in centimetres.
  - Nothing is wider than a phone-sized window. No errors.
  - With each language set, nothing of the Body tab's new texts is left in English.
- **Race Friends** (`mp46`, two pages and a race server run here): Inje, then a seeded stage; laid alike on both
  pages; no errors.
- **The artifact offline** (`art52t`): opened, driven, replayed; no errors, no request left the page.
- **Pictures** (`pics/`): each class from the front and rear quarters, side on, and from the seat; the Workshop.

## Limits, plainly

- **Three of the four were matched by eye.** Only the Formula 3 car had a side-on photograph to measure. No maker's
  drawing was used for any of them.
- **Est. figures**: the Formula Ford's wheelbase and tracks; the Formula 3 car's rear track (a published 1.300 m looks
  like an error beside its successor's 1.470 m); the Formula 3000 car's length and heights; the Vee's rear tyre size;
  every shape's body drag and weight balance.
- **Tyre construction is not the year's.** Formula 3000 ran cross-ply slicks in 1990 (radials came in 1991); the class
  keeps the racing radial it had.
- **Formula 3 makes 209 hp**, as before: the game's restrictor chokes an engine harder than the class's.
- **Not drawn**: anti-roll bars, the Formula Ford's aluminium plates at its front suspension, radiators inside pods,
  the engine under a cover (but the Vee's), wheel designs of any maker, a second damper or a mono-damper's rocker.
- **Liveries are the player's.** The photographs' colours, sponsors and numbers are not used.
- **Free builds are tested only for errors.** Any part goes on any shape, and some look odd: an air intake on a Vee, a
  Grand Prix wing on a Formula Ford.
- **The driver is one size** (about 1.76 m), seated by eye in each shape.
- **The Formula Vee still tops out 5 km/h short** of the class's figure and corners at 1.5 to 1.6 g against 1.7.
- **Mirrors look large from the seat** in the Formula 3000 and Formula 3 cars: they stand 0.4 m ahead of the eye.
- **Not run**: the game's driver lapping a circuit in each class; each class's engine sound; the other cars' crews
  (their code is untouched); a graphics card; a real phone.
- **On the artifact build the new texts stay English**, as before.

## Sources

- The twelve photographs sent with the request: layout and proportions. Viewed only.
- Formula 3000, 1990: the maker's heritage page for the year's champion chassis (tracks 67 and 61.4 in, wheelbase
  103.5 in, 540 kg): https://lolaheritage.co.uk/type_numbers/t90-50/t90-50.html ; radial tyres from 1991:
  https://lolaheritage.co.uk/type_numbers/t91-50/t91-50.html
- Formula 3, 1997-99 (wheelbase, front track, length, width, height, weight, gearbox):
  https://en.wikipedia.org/wiki/Dallara_F3_cars ; a later car's manual (tracks 1,520 / 1,470 mm):
  https://es.scribd.com/document/308613322/F302Manual-pdf
- Formula Ford 1600, 1990 (weight, power, gearbox, frame): https://en.wikipedia.org/wiki/Van_Diemen_RF90 ; a later car
  of the maker (wheelbase 101.5 in, tracks 61 and 56.25 in): https://www.elfwerx.com/documents/zetec.pdf ; the class's
  tyre sizes: https://svra.com/wp-content/uploads/2018/01/SVRA-Formula-Ford-Rulebook-rev-118-1.pdf
- Formula Vee: weight, top speed and cornering: https://formulavee.us/ ; wheelbase and length limits:
  https://www.apexspeed.com/forums/showthread.php?p=675924 and https://www.apexspeed.com/forums/showthread.php?p=675919 ;
  the front tyre's size:
  https://www.hoosiertire.com/news/article/68724/Hoosier_Releases_New_Spec_Tire_for_SCCA_Formula_Vee

## Files

- `patches/r68_fm.js`: the four shapes (`FM68`), their builder (`fm68BuildRig`), running gear (`fm68Mech`), contact
  points and wall boxes (`fm68Shell`, `fm68Boxes`), and what a shape weighs, drags and measures.
- `patches/r68_ws.js`: the classes' corrected parts, a class as it was read as it is now (`fm68Old`), the hull box.
- `patches/r68.py`: the patch (23 replacements a build, each matched once). `patches/r68_tr.py` writes `patches/r68_i18n.js`.
- `build68.sh`: both builds from round 67's.
- `harness/`:
  - `fm68check.js`: classes, free builds, the first car's mesh, other bodies, old codes;
  - `fm68phys.js`: the level plane, with cornering read without spins;
  - `fm68fit.js`: each driver in his body;
  - `fm68shell.js`: contact points and wall boxes;
  - `ws68.js`: the Workshop.
- `notes/`: `stamps68.txt`; `fetchback68.txt` (the live copies' hashes as fetched back); `refgrid.py`, `refsize.py` (a pixel grid over a photograph, for reading sizes off it).
- `results/`, `pics/`: the runs and pictures above.
