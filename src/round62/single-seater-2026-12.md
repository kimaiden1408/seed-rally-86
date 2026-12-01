# The single-seater: the Ballista V10 among the special vehicles, its driver, and a driver's own field of view (round 62)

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
- This round's own builds, never live by themselves: website 12CC and artifact 6198 (on round 61's 2289 and 0FE1);
  its private test copy was version `1796101261-02ad`; its source commit `006bf7a`; stamps in `notes/stamps62.txt`.

Two requests, 1 Dec 2026: the car (03:57), then (12:40) "Driver models should be same as other cars driver model. Also,
make FOV default value to real drivers' view, not real size FOV."

## What was wrong

The first request was to put the car in the photos (a 1996 Formula One car) into the special category, every size,
proportion and part modelled exactly like the real one. The game has no open-wheeled car, and its car kit cannot draw
one: it lofts a closed body round two seats side by side.

A real car's own styling, livery and sponsors' names are not ours to copy, so the car built here is an original
single-seater of that year's kind, with an invented name and livery, drawn to the published sizes of a 1996 Formula One
car and to that year's technical rules. Nothing on it is shaped after the car in the photos.

Then:

- **Its driver was a figure of its own**: a helmet shape, a box for the shoulders and tubes for the arms, fixed in place
  but for the helmet. Every other car's driver is the crew's model (crew.js): a person in a suit, gloves and helmet with
  a face, on a skeleton, who steers, shifts, braces and reacts. That model could not seat anyone alone: it always built
  a driver and a co-driver side by side, with a handbrake and three pedals.
- **The default lens was life-size**, which on most single screens is narrow: 27 degrees up and down (46 across) on a
  27-inch monitor at 70 cm, 20.7 (36 across) on a 15.6-inch laptop at 55 cm. A driver takes in far more than that at
  once.

## What changed

**The car: Ballista V10, number 54, the special category.** Its own builder (`fm62BuildRig`) draws it; the special
vehicles' factory hands it the car, so it is built, listed, raced, replayed and damaged as the others are.

Sizes, published and as built (measured off the model, in metres):

| | Published / the 1996 rules | As built |
|---|---|---|
| Wheelbase | 2.950 | 2.950 |
| Track, front / rear | 1.700 / 1.618 | 1.700 / 1.618 |
| Length, nose to rear wing | 4.450 | 4.448 |
| Width over the tyres | 2.000 at most | 1.998 |
| Height, to the roll hoop | 0.950 | 0.950 |
| Front wing: width; reach ahead of the front axle | 1.400 at most; 0.900 at most | 1.400; 0.895 |
| Body between the wheels | 1.400 wide at most | 1.400 |
| Rear wing: width; top over the reference plane; reach behind the rear axle | 1.000; 0.800; 0.500 at most | 1.000; 0.800; 0.500 |
| Floor | stepped 50 mm over a 300 mm plank, 10 mm thick | the same |
| Tyres, front / rear | 25.5 x 11.5-13 / 26.0 x 15.0-13 (648 x 292, 660 x 381 mm) | drawn 648 x 292, 660 x 381; run as 649 x 290, 657 x 380 (the tyre designs' 5 mm steps) |
| Mass with the driver | 600 kg (the rules' least) | 600 kg |

Its parts: a carbon tub with a raised nose and the year's raised cockpit sides round the driver's head; the cockpit
open over one driver, a low wind deflector under his eye, a mirror on a stalk each side; sidepods with rounded inlets
and ducts behind them, narrowing to the rear; barge boards behind the front wheels; an engine cover rising to the airbox
over the driver's head (its mouth under the roll hoop, a camera pod and a radio aerial); the refuelling flap on the
tank's right; a front wing of main plane, flaps and endplates hung from the nose on two pylons; a rear wing of main
plane and flap over a beam wing, on endplates and a pillar; the stepped floor, plank and a diffuser with its fences and
strakes; the gearbox, the rear crash structure and its rain light; two exhausts above the diffuser; 13-inch six-spoke
wheels with centre-lock nuts on slicks. The running gear follows the wheels as they rise, fall and steer: double
wishbones at each corner, push-rods to rockers on the tub (on the gearbox at the back), track rods from the rack, toe
links, driveshafts turning with the rear wheels, uprights, carbon discs, calipers and brake ducts. Livery: teal over
warm white with an orange stripe, the name and the number in white.

**Its driver: the crew's own model, as in every other car.** Alone on the tub's middle line, seated as his eye puts
him: the eye 0.74 m up and 1.505 m behind the front axle, so he lies back 43 degrees with his hips 0.225 m up on a seat
moulded to the floor, and his helmet's top comes to 0.895 m, under the airbox's 0.95 (as in the period's photographs,
where the helmet sits just under the airbox and the cockpit sides come up round it). His legs run out along the nose,
knees at 0.39 m, to two pedals 0.32 m behind the front axle (the rules' feet behind it): brake and throttle, the clutch
being a paddle; he brakes with his left foot. His hands hold the crew's modern wheel, small (0.13 m to the rim) and
flat-bottomed, with its buttons and the shift paddles behind it. Full-face helmet in the livery's colours, no
head-and-neck restraint (1996), orange belts. The crew's animation moves him as it moves every driver: the wheel turned
by the car's steering (1.6 turns lock to lock) with the hands holding on, the paddles flicked at each shift, the head
thrown about by the car's motion and turned into bends, his head left out of his own view, the start, jumps, blows, a
roll and the finish (cheering, despairing or nodding). No co-driver: no notes, no count-down hand, and the replay's
camera facing the crew from the dash is not offered for this car (it takes the chase camera); the onboard camera sits
over his helmet. Round him: the cockpit's floor brought down to the tub's floor (0.10 m) so he sits in it, its walls
standing out up to 5 cm at elbow height under the padded sides, the wind deflector lowered under his eye (it was in his
line of sight with the eye at its new height), a moulded seat behind him and a steering column.

For this the crew's model learned four things, each used only where a car asks for it: a driver alone (no co-driver
built, moved or filmed); a car's own feet (its pedals, the left foot's rest, the ankles' height and reach, the knees'
least bend, no clutch pedal); no handbrake; and a cockpit's own walls for the elbows to keep inside. Every other car's
crew is built and moved exactly as before.

**A driver's own field of view, the default lens now.** As much as a driver takes in at once: 120 degrees across - the
field both eyes see together, and the least a driver must have to hold a licence in Europe (EU Directive 2006/126/EC,
annex III: at least 120 degrees across) - shown whole on the screen as a flat picture, at most 90 degrees up and down.
It is never narrower than life-size: three screens round the player that already take in 120 degrees stay life-size.
The bonnet camera uses the same lens, as before. The View tab offers Driver's view (new, the default), Auto, Life-size
and Your own; a status line says how big the world looks against its true size.

| Window | Driver's view (up and down / across) | Life-size, as before |
|---|---|---|
| 16:9 (most monitors, laptops, TVs) | 88.5 / 120 | 27 / 46 on a 27-inch monitor at 70 cm; 20 / 35 on a 15.6-inch laptop at 55 cm |
| 16:10 | 90 / 116 | |
| 4:3 tablet | 90 / 106 | |
| 21:9 | 73 / 120 | |
| 32:9 | 52 / 120 | 24 / 74 at 80 cm |
| Phone on its side (19.5:9) | 77 / 120 | 11 / 24 at 35 cm |
| Phone upright | 90 / 50 | |
| Three 27-inch screens at 70 cm, sides turned in 60 (or 30) degrees | 27 each, life-size: 149 (130) in all | the same |
| The same three side by side, flat | 35 each: 120 in all | 27 each: 105 in all |

A choice kept in the browser from before is read as follows: Auto (the old default) becomes the new default; Life-size
and Your own are kept. Its texts in the game's seven languages.

**Its figures (est. where nothing was published).** A 3.0-litre 72-degree V10 of about 700 hp at 15,400 rpm and 345 Nm
at 12,500 (the year's engines made 650 to 750 hp at 14,000 to 16,500), revving to 16,000, idling at 4,000; its friction
scaled to a racing engine's (the game's curve, made for engines turning a third as fast, gave 13 bar at 16,000 rpm).
Six-speed semi-automatic gearbox on paddles, 30 ms a shift; plate limited slip; no handbrake. Slicks set up as round
61's designs (racing construction, medium compound, forged magnesium wheels; each axle its own size), out of their
warmers at 80 C. Drag area 1.12 m2 and downforce 3.4 m2, 40% on the front axle (a lift-to-drag ratio of 3, the
period's medium setting). Stiff springs (5.0 and 5.3 Hz), 40 mm of bump travel, centre of gravity 0.28 m up, the rear
set 18 mm higher than the front. It keeps its own setup on every surface (the engineer's tarmac and snow changes are for
rally cars). No lamps but the rain light, lit as a rear fog lamp is: no beams at night.

**Its voice.** The game's procedural engine, set as a 72-degree V10: the banks firing alternately every 72 degrees, ten
equal pipes into a collector each side and a short open tailpipe, a throttle per cylinder, gear-driven camshafts,
pneumatic valves, dry sump, straight-cut gears.

**Round it in the game.** Not offered as a body in the Workshop (its builder is its own). The points it meets the ground
and walls with are its own (plank, floor edges, wing endplates, diffuser, nose, roll hoop, helmet, cockpit and sidepod
shoulders). Its texts in Korean, Japanese, Chinese, Spanish, French and German.

## Tests

- **Every car builds**: all 54, plain, as a ghost and with the night kit, no error and no coordinate that is not a
  number (both builds).
- **Nothing else changed**: the seeded stage hash fa8afef7b331 and the 13 drive hashes as round 61's on both builds; Race
  Friends' course signatures as round 61's, host and joiner without errors (mp46); the artifact offline (art52t) and
  the pit lane (pitdrive58) as before.
- **Every other car's crew as before**: the 53 other cars' crews - mesh, rest pose, and 4 s of the same driving moved by
  the crew's animation (the start, steering, shifting, the handbrake), its random numbers seeded alike - hashed on
  round 61's build and on both of this round's: the same, car for car.
- **The single-seater's driver** (fm62crew): one person, 53 bones, 5,116 triangles (1,928 in the light copy drawn from
  further off); seated as above. At rest none of him or his pedals stands outside the tub but two points of his seat,
  6 mm under the cockpit floor's face. Moved by the animation for 40 s - the start, steering hard, shifts, a jump, a
  blow, a roll, the three kinds of finish, on show - with no error; his head left out of his own view; the handbrake key
  moves nothing. His arms keep inside the cockpit's walls but for up to about 4 cm at the elbow while the wheel is turned
  far.
- **The lens** (fm62crew): the table above; the old choices read as described; in the game on Spa at 1280 x 720 the
  driver's seat gave 88.5 degrees up and down and 120 across in this car and in a rally car (the Vireo 4T), life-size
  20.7 and 36 when chosen.
- **What the wider lens costs to draw**: in a rally car's seat on Turini's start line, software rendering (for comparing
  only): 42% more triangles drawn (330,000 against 232,000), 113 draw calls against 101, and each frame 4% longer
  (136 ms against 131). Not measured on a graphics card.
- **Replay** (Spa): the onboard camera over his helmet; asked for the camera facing the crew, the chase camera; the
  wheel, bonnet, chase and helicopter cameras and the highlights reel; no crew error, no page error.
- **Sizes**: the table above, measured off the built model.
- **On a level plane** (the game's physics; dry tarmac, 20 C), the same to the last digit as before the driver changed:
  0-100 km/h 2.5 s, 0-200 km/h 5.2 s; top speed 295 km/h, in sixth at 14,750 rpm (power runs out before the revs);
  braking from 300 km/h, 4.7 g at the most and 129 m to 100 km/h, then to a stop in about 1.7 s on locked wheels (no
  anti-lock); on steady circles 1.5 g at 60 km/h, 1.9 at 100, 2.25 at 150, 2.7 at 200 and 3.2 at 250 as the wings take
  hold. The plank stays clear at 250 km/h.
- **In the game** (Spa, as a player): started, driven off the line with the keys (100 km/h at about 2.5 s of game time,
  200 at about 5), the chase and driver's views, the detailed wheels on, the damage model's fittings found (front
  wing, rear wing, mirrors, exhausts, aerial), at night only the rain light; no errors.
- **The game's driver on the GP circuit**: its first lap, at its warm-up pace, took 421.9 s (a rally car, the Xebec,
  539.0 s on the same lap at the same pace). At full pace: in the first run it crashed seven times and did not finish
  the second lap; run again with the new driver it finished it in 465.6 s with two recoveries. The car's physics is the
  same in both; the runs part after the first lap by chance (the game's random events), so neither second lap measures
  the car.
- **Its sound** rendered offline: no errors; flat out at 15,500 rpm it fires at 1,292 Hz and is about 4.4 dB louder
  than the V6 and V8 rally cars at their red lines. Not checked by ear.

## Limits, plainly

- It is not the car in the photos: shapes, livery and name are ours. Only the sizes are published ones; the shapes
  between them (the nose, tub and sidepod sections, the engine cover, the wings' profiles) are drawn by eye to the
  period's general layout, not measured from any car. The driver's seat is set by eye too: the eye's height from the
  photographs' helmet, the recline (43 degrees) and the rest following from the crew's model, a person of about 1.76 m.
- The driver's view makes the world look smaller and further off than life on any single screen (about 25% of its size
  on a 27-inch monitor at 70 cm, 18% on a 15.6-inch laptop at 55 cm): bends come sooner than they look, the speed looks
  higher, and the edges of a flat picture this wide are stretched. That is the trade the request asked for; Life-size
  is one tap away in the View tab.
- The driver's elbows can sink up to about 4 cm into the cockpit's padded walls when the wheel is turned far (the
  crew's elbows keep clear of the walls as well as they can); this is not seen from outside or from his seat.
- No co-driver, so none of what a co-driver does (the notes, the count-down hand) and no camera facing the crew.
- Its physics is a first pass on estimated figures. Its slicks run cool: on the circuit they fell from 80 C to 40-55 C
  against a window of 88 C, give or take 18 (round 61's tyre heating warms racing slicks too little), so they grip less
  than they should, and the game's driver, planning on full grip, crashes at full pace. Neither is tuned yet.
- Its rivals in a race are the other special vehicles (the truck, the tactical vehicle, the ambulance).
- The cockpit has no working dials.
- Lifting off at the top of its revs it is louder still, by about 5 dB, as the game makes every engine on the overrun.
- On the artifact build the texts stay English (its translations are not carried, as before).
- The car kit's inspection reports its thin plates and wing sections as not closed solids (their end faces pass over
  points lying on straight runs); nothing shows of it.

## Files

- `patches/r62_fm.js`: the car's builder (`fm62BuildRig`: its driver built by the crew's model, alone, with its feet and
  the cockpit's walls; its running gear `fm62Mech`; its contact points `fm62Shell`; the cockpit's wall `fm62Wall`), its
  sizes (`FM62`, with the driver's eye, seat and feet), the factory's hand-over, its tyre designs.
- `patches/r62.py`: the patch (exact-count replacements): its figures, suspension type, engine place, design, sound
  settings and starter; its own setup and rake; tyre warmers; lamps; not a Workshop body; the wheels at each axle's size;
  Race Friends version 16; `CREW` (the crew's model: a driver alone, a car's own feet, no handbrake, a cockpit's walls;
  the replay's cameras for a driver alone); `VIEW` (the driver's own field of view as the default lens, the old choices
  read, the View tab's texts).
- `patches/r62_tr.py` writes `patches/r62_i18n.js`: its ten texts in six languages.
- `build62.sh`; `harness/fm62pics.js`, `fm62check.js`, `fm62crew.js` (the driver, every other crew, the lens),
  `fm62phys.js`, `fm62drive.js`, `fm62game.js`, `fm62replay.js`, `fov62perf.js`, `sheets62.py`; results and pictures
  under `results/`.
