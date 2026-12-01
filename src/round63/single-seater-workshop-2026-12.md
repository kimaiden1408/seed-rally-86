# The single-seater in the Workshop: a working dash, its own parts, classes in one step, any car you like (round 63)

## Status

**Status: live** (1 December 2026, about 22:33 KST), with rounds 61 to 65 together, as the user asked ("publish",
22:31).
- **Website**: commit `547408c` on `main`: the round 61 to 65 sources fast-forwarded onto it, then the page (round 65's
  build 8F26) and its compressed copies; `real/` unchanged (none of these rounds changed a course's file).
  - Fetched back from GitHub Pages and from the race server on Render, both by hash (`index.html` `530c29b9...`; the
    Nordschleife's course file from GitHub Pages, Spa's from Render).
  - Render's brotli copy of the page unpacks to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796132152-ad47`, checked by hash (`index.html` build 0333 `c2d5cd0a...`, `ft55.js`
  `4bd7b0b0...`, `wv35.js` `e045e244...`; its courses, other scripts and voices unchanged). The private test copy has
  the same build (version `1796131410-9c7e`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 17** (round 61 raised it from 14 to 15, round 62 to 16, round 64 to 17): a page still
  open on round 60 can't join these races until it is reloaded.
- This round's own builds, never live by themselves: website F27E and artifact ED4F (on round 62's 12CC and 6198);
  its private test copy was version `1796113907-23b5`; its source commit `366660f`; stamps in `notes/stamps63.txt`.

Two requests, 1 Dec 2026: (15:36) "Implement real gauge of Ballista's real life counterpart. Make Ballista fully
customizable from drivetrain to suspension, aero parts with its own parts which can customize and turn Ballista into
formula 3000, ford or vee and other subcategory cars by taking rid of aero parts and shorten wheels, etc.." and (15:55)
"Players should freely customize it to whatever various creative cars they want."

## What was wrong

- **The cockpit had no working dials** (round 62's limits said so): a blank bulkhead in front of the driver.
- **It could not be changed at all.** Its builder was its own, so it was not offered as a body in the Workshop: one car,
  one engine, one set of wings. Every other car can be rebuilt part by part.
- The Workshop's parts are a saloon car's (bonnet, doors, bumpers, roof, a spare wheel, strut or wishbone kits), and
  its engines are made from production blocks: none of that describes an open-wheeled car, and no setting of it would
  give a 16,000 rpm Grand Prix engine.

## What changed

**The dash.** The car in the photos carries a display on the bulkhead ahead of the wheel: a trapezoid carbon bezel, a
wide window with a scale of revs printed across its top (7 to 17, in thousands, in amber over a thin red line), five
shift lights on the cowl's edge above it, a red N button, and toggle switches to the right. Ours is laid out the same
way and works:

- the printed scale runs from 0.42 of the red line to a thousand past it (7 to 17 for 16,000 rpm, as in the photo; 4 to
  10 for a 9,000 rpm Formula 3000 engine), with a bar under it that fills as the revs rise and turns red over the last
  400;
- five shift lights (three amber, two red) come on in turn from 1,800 rpm under the red line and all flash 250 rpm
  short of it;
- under the bar: the road speed, the gear (large, in the middle; red while the lights flash) and the water's
  temperature; with the ignition off the glass is dark but for the printed scale;
- a red N button, three toggle switches and a button on the bulkhead beside it.

The game feeds it the readings it feeds every car's display (revs, gear, speed, water, oil pressure, the shift
lights), drawn at most fifteen times a second and only when a reading changes. A second dash, **dials**, is a rev
counter to a thousand past the red line with oil pressure and water temperature either side (an air-cooled engine's
reads its oil); the class presets below choose one or the other and so can the player.

Where it sits follows from the driver's eye: from the seat the wheel's rim hides a band of the bulkhead, so the five
lights sit in a small pod on the bulkhead's top edge, seen over the rim, and the window (176 mm wide) sits where the eye
finds it through the upper half of the wheel. The bulkhead is no higher than round 62's, so the road ahead is hidden no
more than it was but by the lights' pod (13 cm wide, 3 cm tall).

**A Workshop body, with parts of its own.** The Ballista is now in the Workshop's list of bodies. Its tabs are Body,
Engine, Drive, Chassis, Tyres, Aero and kit, and Paint; the saloon car's tabs (Exhaust, Parts, Wheels, Lights,
Interior, Styling) are hidden for it. Every part is drawn on the car, weighed, and driven by the physics:

| Tab | What can be chosen |
|---|---|
| Body | A class to start from (below); the name (painted on the sidepods), number and colours |
| Engine | Everything the Workshop offers any car (layout: inline, V, flat, W or rotary; 2 to 16 cylinders; size; valve gear; era; state of tune; turbo or supercharger; restrictor; the well-known engines), plus **how it is built**: from a production engine, made for racing (a quarter lighter), or a Grand Prix engine of the 1990s (a very short stroke, air-sprung valves: it revs to 19,000 and weighs least). Headers, crossover, tailpipes and silencer |
| Drive | Rear-, front- or four-wheel drive with its split and centre differential; each axle's differential; gearbox: H-pattern, sequential lever, paddles, automatic or CVT; gears, spread and gearing |
| Chassis | Frame: carbon tub, riveted aluminium tub (12 kg more) or welded steel tubes (24 kg more). Wheelbase 2.40 to 3.40 m. Tracks 1.2 to 2.0 m, front and rear. Suspension: push-rods to springs inside the body; a coil spring over a damper at each corner; or a saloon car's beam axle on trailing arms with swing axles behind. Springs 1.2 to 6.0 Hz. Ride heights up to 150 mm over the lowest. Brakes: carbon discs, iron discs or drums. Dash: display or dials. Ballast |
| Tyres | Round 61's tyre designs, each axle its own: construction, width, profile, rim (to 24 inches), tread, compound, wheel |
| Aero and kit | Front and rear wings, each Grand Prix, F3000, F3 or none; flap angles; spans (front 0.8 to 2.0 m, rear 0.6 to 2.0 m); rear wing height 0.5 to 1.4 m. Floor: stepped (the 1995 rules), flat with a diffuser, a plain tray, or ground-effect tunnels with skirts. Barge boards. Sidepods or radiators in the open. Engine cover: airbox, low, or none |

What is drawn follows the parts: the wings by kind, span, height and flap; with no engine cover the engine itself, by
its layout and cylinders (an inline engine's block and trumpets, a vee's two banks, a flat engine's barrels, an
air-cooled one's fan housing) behind a roll hoop; radiators standing in the open without sidepods; the four floors;
the car's back half moved with the wheelbase; wheels and tyres at each design's own size (steel disc wheels where
chosen); the suspension by kind (push-rods and rockers, outboard coil-overs, a beam axle's tubes and trailing arms,
swing axles), drums or discs sized to the rims, brake ducts only with carbon discs, front driveshafts where the front
wheels are driven; in the cockpit a gate lever, a sequential lever or paddles, a clutch pedal where the gearbox has
one, and the dash chosen. The driver shifts with whichever the car has (his right hand goes to a lever, his left foot
to the clutch).

What the physics drives follows them too: the weight part by part (the car as first built comes to its 600 kg
exactly); drag, downforce and its balance summed from the body, wheels, floor, wings (by span, height and flap),
sidepods, cover and suspension in the air (the car as first built sums to its own 1.12 / 3.4 / 40%); a floor works less
the higher it rides, a ground-effect floor losing it twice as fast; springs, travel and droop; a beam axle's and swing
axles' geometry (wheels that lean with the body in front, a high rear roll centre that jacks the tail up in a bend);
the brakes' bite; tyre warmers only for rubber that works hot; the gearing worked out from its drag and wheels.

**Classes in one step.** On the Body tab, five buttons each make it a car of that class; the name, number and colours
are kept. Figures from published ones where found, est. otherwise:

| Class | Published | As built here |
|---|---|---|
| Grand Prix, 1996 | (round 62) | As first built: 699 hp at 15,400 rpm, 600 kg, wings 1.40 / 1.00 m, stepped floor, paddles, carbon brakes, display |
| Formula 3000 (the 1996 single-make car) | 3.0 V8, 450 to 460 hp, held to 9,000 rpm, 374 to 393 Nm; five-speed sequential; 540 kg with driver; tracks 1.708 / 1.594 m; wheelbase 2.819 m | V8 2,997 cc built for racing, 479 hp at 9,000 rpm, 393 Nm; five-speed sequential lever; 587 kg; tracks 1.708 / 1.594; wheelbase 2.80; simpler wings over a flat floor, iron discs, slicks 250 and 340 mm wide on 13-inch rims, display |
| Formula 3 (a 1997 chassis) | 2.0 four with an air restrictor, about 240 hp in the listing found; five-speed manual; 530 kg with driver; front track 1.500 m; wheelbase 2.611 m | Four 1,998 cc, 209 hp at 7,000 rpm, 234 Nm; five-speed gate; 537 kg; tracks 1.500 / 1.430 (rear est.); wheelbase 2.60; small wings, flat floor, low cover, iron discs, slicks 200 and 240 mm, dials |
| Formula Ford 1600 (a 1990 car) | 1.6 pushrod four, about 115 hp; four-speed; steel space frame; wishbones with coil-overs; discs; no wings; 420 kg | Four 1,598 cc pushrod on a carburettor, 115 hp at 6,400 rpm, 149 Nm; four-speed gate, open differential; steel tubes; outboard springs; iron discs; no wings, sidepods or cover, plain floor; 498 kg with driver; wheelbase 2.55; treaded cross-ply tyres 150 and 185 mm on 13-inch rims; dials |
| Formula Vee 1200 (the class rules) | 1,192 cc air-cooled flat four, 56 to 58 hp, 6,500 rpm at most; four-speed; beam axle in front, swing axles behind; drums; at least 476 kg with driver; wheelbase 2.12 m; tracks 1.384 / 1.308 m | Flat four 1,192 cc air-cooled on a carburettor, 61 hp at 5,500 rpm, 94 Nm, 6,500 rpm; four-speed gate, open differential; beam axle and swing axles; drums; 482 kg; tracks 1.384 / 1.308; wheelbase 2.55; road-pattern cross-plies on 4.5 by 15-inch steel wheels; dials |

**Any car you like.** The classes are places to start, and the tab says so: no rule holds a build to a class and any
part goes with any other. The sliders run well past any class (wheelbase to 3.40 m, tracks to 2.0 m, wings two metres
wide, a rear wing 1.4 m up, 150 mm of ride height, 24-inch wheels, sixteen cylinders, four-wheel drive, a CVT). A
build is saved to the garage, shared as a code and raced with friends as every other car's build is.

## Tests

- **Nothing else changed**: the seeded stage hash fa8afef7b331 and the 13 drive hashes as round 62's, on both builds;
  every other body's own build and its code (53 bodies) the same as on round 62's page, and a build's code made before
  this round reads as before; every other car's crew as on round 61's build; Race Friends' course signatures alike on
  host and joiner, no errors (mp46); the artifact offline (art52t); the pit lane (pitdrive58) as round 62's.
- **The car as first built is unchanged**: its figures the physics drives are the same, field for field, on round 62's
  and this round's pages; the game's driver's first lap of the GP circuit took 421.83 to 421.87 s on three runs (round 62: 421.88; the lap carries the game's random events); on a level
  plane 0-100 km/h 2.52 s, 0-200 5.17 s, 295 km/h, the same braking and cornering figures as round 62. (That level-plane
  run does not repeat to the last digit: two runs on round 62's own page differ in their logs' third figures. Its
  headline figures repeat.) A Workshop build of it with every part as built differs from the first car in four fields
  that do not drive it (fuel named, 3 against 2.998 litres shown, width 1.998 against 2, anti-lag off against unset).
- **Every class and seven free builds** (four-wheel drive twin-turbo V6 automatic; ground effect on the longest
  wheelbase with two-metre wings; lifted 150 mm on gravel tyres; the smallest of every slider; the largest; front-wheel
  drive rotary on a CVT; a beam axle with every wing) are made, registered and drawn plain, as a ghost and at night with
  no error and no coordinate that is not a number, on both builds (16,500 to 18,600 triangles, 11 to 13 draw calls);
  each one's code (about 1,190 characters) reads back as the same build.
- **On a level plane** (the game's physics; dry tarmac, 20 C; tyres at their rubber's working temperature):

  | | Mass | Power | 0-100 km/h | 0-200 | Top speed | Most braking | Cornering at 100 / 150 / 200 km/h |
  |---|---|---|---|---|---|---|---|
  | Grand Prix | 600 kg | 699 hp | 2.5 s | 5.2 s | 295 km/h | 4.3 g from 270 | 1.9 / 2.3 / 2.7 g |
  | Formula 3000 | 587 | 479 | 2.8 | 7.0 | 276 | 3.2 g from 250 | 1.8 / 2.1 / 2.5 |
  | Formula 3 | 537 | 209 | 3.8 | 14.6 | 232 | 2.5 g from 210 | 1.7 / 1.9 / 2.2 |
  | Formula Ford | 498 | 115 | 5.9 | 27.9 | 211 | 1.5 g from 190 | 1.2 / 1.2 / - |
  | Formula Vee | 482 | 61 | 9.5 | - | 161 | 1.3 g from 140 | 1.55 / - / - |
  | Free: turbo V6 1.5, four-wheel drive, ground effect, 2 m wings | 640 | 733 | 2.5 | 4.6 | 260 | 5.1 g from 230 | 2.1 / 2.5 / 3.1 |
  | Free: Formula Ford, four-wheel drive, ground effect, high rear wing, lifted 120 mm, 3.30 m | 577 | 115 | 6.3 | - | 168 | 2.2 g from 150 | 1.1 / 1.0 / - |

  No run gave a number that is not one.
- **In the game** (Spa, as a player, keys): the Grand Prix build, Formula 3, Formula Ford and Formula Vee each started
  and driven off the line: 100 km/h at 2.4, 3.7, 5.4 and 7.8 s of game time (Spa's start runs downhill); each
  went up through its gears; in the three gate cars the driver's left foot worked the clutch (3 cm of pedal; it does
  not move in the paddle car) and his right hand went out to where the lever stands, 0.19 to 0.21 m off the middle
  line; no crew error, no page error. From the driver's seat the
  display and the dials read as the HUD does (pictures).
- **The Workshop** (as a player, on a desktop and a phone-sized window): the Ballista picked as a body; six tabs hidden,
  seven shown; each class button pressed, the car redrawn and the figures tiles updated, the pressed class marked; a
  free build made with the controls themselves (rear wing, its height and span, a ground-effect floor, wheelbase, ride
  heights, four-wheel drive); saved, its code read back; nothing wider than the phone-sized window; no errors.
- **Languages**: 95 new texts in Korean, Japanese, Chinese, Spanish, French and German. With each language set, every
  tab of four classes was read back: in Korean, Japanese and Chinese nothing of the new texts is left in English; in
  Spanish, French and German only words those languages spell as English does (Grand Prix, Cockpit, Display, Turbo).

## Limits, plainly

- The display is laid out after the photo (bezel, printed scale, five lights, N button, switches), not copied from the
  real unit: the photo shows it switched off, so where the gear, speed and temperature sit on the glass is ours. The
  window is narrower than the photo's so that all of it shows through the wheel, and the lights sit in their own pod
  above the rim.
- The tub, nose and cockpit stay the Grand Prix car's. The shortest wheelbase is 2.40 m (a Vee's is 2.12 m) and the
  presets use 2.55 to 2.80 m; a Formula Ford or Vee made here is a bigger car than a real one, with more drag: the Vee
  tops out at 161 km/h on the level plane.
- Formula 3000 is 47 kg over the published 540 kg (the tub and gearbox are the Grand Prix car's). Formula 3 makes
  209 hp against about 240 in the listing found: the game's restrictor chokes an engine harder than the class's (at the
  class's 26 mm this engine made 167 hp), so the preset uses 31 mm.
- The engine stays behind the driver whatever is driven: a front- or four-wheel-drive build draws front driveshafts and
  drives as one, with no propeller shaft drawn.
- Each part's drag and downforce, the floor's loss with ride height, the beam axle's and swing axles' geometry, the
  frames' and parts' weights and the brakes' bite are est. A ground-effect floor simply makes less as the car is set
  higher: its skirts are fixed, and nothing is lost suddenly over a kerb or as the car pitches.
- The classes are not race categories: there are no grids or rules of their own, and nothing checks a build against a
  class. In rallies and races its rivals are picked by pace as for any Workshop build.
- Not run: the game's driver lapping a circuit in each class; each class's engine sound (the procedural engine follows
  the build's layout as for any Workshop engine, but none was rendered or heard this round); a graphics card; a real
  phone (a phone-sized window only).
- The body tab's line under the classes still says the wheelbase and tracks are the body's own; for this car they are
  the build's.
- On the artifact build the texts stay English, as before.

## Files

- `patches/t63/mk63_fm.py`: makes `patches/r63_fm.js` from round 62's module: the parts read from the build
  (`fm63P`, `FM63_STOCK`), the wheelbase's remap (`fm63M`), the wings by kind (`FM63_FW`, `FM63_RW`), the dash
  (`fm63Dash`: display and dials on one canvas, the lights' strip and the window as two faces), the engine in the open
  (`fm63Engine`), the roll hoop (`fm63Hoop`), floors, radiators, wheels by design, the lever and clutch, the running
  gear by kind (`fm62Mech`), the contact points (`fm62Shell`).
- `patches/t63/r63_wsA.js`: the build's new keys (`FM63_KEYS`, `FM63_DEF`) and the Grand Prix engine's shaping
  (`CU_TUNE_GP`). `patches/t63/r63_wsB.js`: the parts' weights (`fm63Parts`), aerodynamics (`fm63Aero`), the build onto
  the car the physics drives (`fm63Apply`), its design (`fm63Design`), the classes (`FM63_CLS`, `fm63Class`), the
  Workshop's tabs for it (`fm63Tabs`, `fm63Tab`, `fm63After`).
- `patches/r63.py`: the patch (exact-count replacements): the module swapped in; the engine's build level; the car a
  Workshop body; its stock build, cleaning, parts, spec and design hooked to the above; gearing; the figures tiles; the
  tabs' hooks; a build's code (other bodies' unchanged, older codes read).
- `patches/r63_tr.py` writes `patches/r63_i18n.js`: 95 texts in six languages.
- `build63.sh`; `harness/fm63check.js` (classes, free builds, other bodies), `fm63phys.js` (a build on the level plane),
  `fm63game.js` (builds played in the game), `fm63pics.js`, `ws63.js` (the Workshop, the phone-sized window, the
  languages); results and pictures under `results/`.
