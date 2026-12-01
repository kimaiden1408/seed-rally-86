# Each car's aerodynamics part by part, and drafting (round 66)

## Status

**Status: live** (2 December 2026, about 07:40 KST), with round 67 together, as the user asked ("publish", 07:29).
- **Website**: commit `910a7f9` on `main`: the round 66 and 67 sources fast-forwarded onto it, then the page (round 67's
  build 235C) and its compressed copies, and round 67's courses in `real/`.
  - Fetched back from GitHub Pages and from the race server on Render, both by hash: `index.html` (`6f0805ca...`) and
    all 29 course files from each.
  - Render's brotli and gzip copies of the page unpack to the same file.
  - `server.js` unchanged.
- **Game artifact**: version `1796164785-67c9`, checked by hash (`index.html` build 57F2 `8603da0a...` and round 67's 29
  course packs; `ft55.js`, `wv35.js`, the other scripts and the voices unchanged). The private test copy has the same
  build (version `1796163377-7b13`).
- **Source and tests** are on `main` now too.
- **Race Friends is at version 18**: this round kept 17, round 67 raised it. A page still open on round 65 can't join
  these races until it is reloaded.
- This round's own builds, never live by themselves: website 1078 and artifact 93C9 (on round 65's 8F26 and 0333); its
  private test copy was version `1796146612-4d16`; its source commit `0c8e11c`; stamps in `notes/stamps66.txt`.

The request, 2 Dec 2026 (00:35 KST): "Implement real aerodynamics and drafting(slipstreaming) for all cars which gives
every shape of cars and parts affecting air flows and car behaviors with real physical mechanisms accurately."

**The reading taken** (the user was away; nothing could be asked): every car's air worked out part by part, each part
where it sits on that car and answering the air it really meets - its body's shape, its wheels, the air through its
radiator, and each fitting that works the air - with the real mechanisms (dynamic pressure, yaw, pitch and incidence,
ride height and ground effect, a wing's angle of attack and stall, induced drag, wakes) as reduced models fitted to
published measurements. Not a flow solver: computational fluid dynamics in a browser at 240 steps a second for a field
of cars is out of reach, and is not what driving games or simulators run either.

## What was wrong

- **One sum for the whole car.** The air on a car was three numbers (`S.aero`: drag area, downforce area, the front
  axle's share): the drag pushed through the centre of gravity, so it never turned the car; the downforce grew with
  the square of the car's speed over the ground (the wind not counted) and was split between the axles at the fixed
  share; across the car, a flat 3 m² of side area met the crosswind, its centre of pressure fixed 0.25 m ahead of the
  centre of gravity.
- **No part answered the air on its own.** A wing worked the same in yaw, pitched nose up over a crest or flying off a
  jump as the body did; nothing depended on the ride height (no ground effect, no stall); a crosswind turned a van no
  more than a single-seater, for its size.
- **No car felt another's air.** Behind another car the air was as clean as alone: no slipstream, no "dirty air" costing
  a wing its downforce, no push on the car ahead from a nose close behind it, no pull between two cars side by side.
  The radiator was cooled by the car's speed over the ground whatever the wind or a car ahead did.
- **Damage took nothing away.** A rear wing torn off in a crash left the car's downforce as it was.

## What changed

- **Each car's parts** (`ae66Sheet`, built once per car and setup):
  - **The body**, from its own drawing: its cross-sections give its frontal area, side area and plan, the slope of its
    rear glass (near 30 degrees the worst for drag and lift, as wind-tunnel models show; a square back's base; a boot's
    notch), its windscreen's rake and its nose's height. From these: its drag (at the frontal area's middle height), its
    lift over each axle, how its drag and lift change in yaw, how its front lift changes with the body's incidence, how
    each axle's lift changes with the ride height there, and its side force.
  - **The wheels** (in their arches, or open on a single-seater, with a rotating wheel's lift), **the mirrors** (one
    each side), **the radiator's air** (its openings, where the engine's layout puts the radiator; an air-cooled
    engine's fan intake).
  - **Every fitting that works the air**, from the parts each car is drawn with (the kits' and the Workshop's): chin
    lips and splitters, air dams and canards under the nose (each in its own ground effect); skirts and diffusers under
    the body; ducktails, lips, flush spoilers and roof spoilers on the tail; wings on posts, pedestals, arches and roofs
    (each with its span, chord, angle and end plates: its lift-curve slope, its margin to the stall, its induced drag);
    bonnet vents and louvres (the nose's lift relieved); scoops, lamp pods, bull bars and wide arches (their drag where
    they stand). A Workshop build's pieces carry the Workshop's own figures for them.
  - **A single-seater** (the Ballista and the Workshop's classes) from its build, as its own aero sum (`fm63Aero`) adds
    it up: the tub, the open wheels, the floor with the build's own ride-height law, the barge boards, the front and
    rear wings with their angle settings (a wing turned further up stalls sooner).
  - **Matched to the car's figures.** The parts' drags are scaled together to the car's drag area; the fittings'
    downforce is scaled together, as close to their own estimates as the figures allow, and the body's lift over each
    axle is what is left, so the downforce and its front share - the downforce's own centre of pressure, as the game's
    figures and the single-seater's sum have it - are exactly the car's. A car alone, level, at its ride height in still
    air has its old drag and downforce; the drag now acts at its own height (before, through the centre of gravity).
- **Each step** (`ae66Step`, in place of the old sum in `stepCar`; the old kept behind `AE66.on` for the checks): each
  part meets the air at its own place: the car's motion less the wind, plus its own motion as the car turns, pitches and
  rolls (so a wing far behind damps a pitching car, and the sides damp a yawing one), less the wakes of the cars ahead.
  - Each part's downforce stands square to the air it meets and its drag along it.
  - The body: drag rising in yaw; lift rising in yaw; front lift rising with the nose up against the air (over a crest,
    in flight); each axle's downforce falling as that end rises; its side force in yaw by slender-body theory (its
    height with its mirror image under the road, acting where its sections grow, so its centre of pressure sits ahead of
    the centre of gravity) and by cross-flow on each half of its side; flat into the air from above or below.
  - A lip, splitter, air dam or diffuser: more downforce as the gap under it closes, until the flow chokes and it
    stalls; less in yaw (the air leaking in under the sides).
  - A wing: its angle of attack from the air's angle at it (pitch, heave, the turn of the body, scaled for the body's
    own flow round it), its stall past its margin, its induced drag with its lift squared, its end plates a fin in yaw.
  - Air density as before (height and temperature); the wind and its gusts as before.
- **The cars near** (`ae66Near`; every car in a rallycross race, the player's and the game's drivers', and other
  players' cars in a Race Friends race with contact on):
  - **Wakes.** Each car keeps the path of each car near it through the air - a point every 2 m: where it was, its air
    speed then, when - and its wake lies along that path, drifting with the wind since (in a crosswind the best tow is
    off to the side, as cyclists' echelons are). At each of the follower's parts the wake's deficit moves the air along
    with the car ahead: the body's wake (its deficit by its momentum, the leader's drag spread over a wake growing with
    the square root of the distance, deeper in the near wake, with its mirror image under the road) and, for a car
    making downforce, its wings' trailing vortices (weaker, kept longer). So each part meets slower air: less drag,
    less downforce, less air through the radiator - and warmer air (the heat the car ahead sheds in it). Downforce
    devices lose more than the dynamic pressure alone takes (the turbulence and the flow's angles): "dirty air".
  - **A nose close behind** raises the pressure on the car ahead's base: less drag for it, and less downforce on its
    rear wing and spoiler (it goes loose).
  - **Side by side**, the air between two cars speeds up: they pull together, and each has a little more drag.
  - The wake's constants were fitted (`notes/wakefit.py`) to full-size vans measured in tandem on a dry lakebed and to
    the FIA's figures for a 2019 Formula One car behind another; the rest follows from each car's own drag, downforce,
    size and shape.
- **Cooling.** The engine's radiator is cooled by the air its part meets (the wind and a wake count; reversing, a
  little), at the air's temperature there; the brakes by the air at the wheels.
- **Damage.** In realistic damage, a fitting torn off in a crash (a wing, a spoiler, a lip, a front bumper with its
  splitter, a mirror, a lamp pod, a scoop) takes its air with it; a dent where a fitting sits takes some of what it does
  (a crushed nose, its splitter); the crushed body's extra drag and open panels' drag as before. The body's repair at
  service puts the fittings back.

## Tests

On the game's own code in the built pages (the harnesses in `harness/`, their output in `results/`):

- **The sheets** (`aero66 sheet`, both builds): all 57 specs (the 54 cars and the Workshop's three single-seater
  classes) build their parts - 6 to 16 each, 12 on average - and every sum equals the car's figures (drag area,
  downforce area, front share) to 0.002; both builds give the same sheets. The parts' raw drag estimates came within
  0.95 to 1.41 of the cars' figures (2.8 for the two lorries, whose drawn cabs leave their load beds to a plan). The
  fittings' downforce kept 0.6 to 1.7 of its estimates on most cars; on the 13 cars whose figures are net lift (the ten
  Group 4 cars and the three special vehicles) it is held at the floor of 0.3, their bodies carrying the lift.
- **At rest** (`aero66 rest`): settled on a level plane each car sits 0.5 to 2.6 cm (1.2 on average) below its drawn
  heights - its springs' sag - and its parts with it; the single-seater's nose 2 cm lower.
- **Alone, straight, flat out** (`dyn66 top`: 38 specs, the parts' air against the old sum, on a level plane): every
  top speed within 0.6 km/h of the old (the single-seaters 0.2 to 0.6 faster, the lorry and the van 0.3 to 0.4 slower);
  after a 15 s coast in neutral from top speed, every car within 1.8 km/h of the old. At top speed a winged rally car's
  downforce is within a few per cent of its figure (the Ardent 5T 0.544 m², 0.55 nominal) and its nose sits a little
  higher than before (its drag now acting at its own height).
- **The parts' answer** (`aero66 probe`, ten cars at 45 m/s):
  - Yaw: the side force grows with the yaw angle, about 0.035 to 0.044 per degree of frontal area for the rally and
    road-going cars (0.058 the van, 0.072 the lorry, 0.023 the single-seater); its centre of pressure ahead of the
    centre of gravity: 0.52 m on the Ardent, 1.18 on the mid-engined Vespera, 1.44 on the van, 1.98 on the lorry, 0.54
    on the single-seater. Along the car, drag 5% more at 10 degrees and 19% at 20 (the Ardent); its downforce 17% less
    at 10 degrees, 63% less at 20 (the wing and spoiler lose it, the body's lift rises).
  - Pitch: 1.5 degrees nose down gives the Ardent 30% more downforce, nose up 28% less (its body's front lift, its
    wing's angle, its splitter nearer the road); the single-seater ±5% (its floor at its best already).
  - Ride height: the Ardent 4 cm lower, 9% more downforce; 5 cm higher, 9% less; 1.5 m up in the air, 53% less. The
    single-seater 2 cm up, 3% less; 5 cm up, 13% less (its floor's own law).
- **Drafting** (`aero66 draft`: the same car behind, nose to tail, both at 45 m/s on a straight; the chart in
  `pics/aero66.png`):
  - The rally car behind (Ardent 5T): its drag 64% of alone at 1.1 m, 72% at 2.7 m, 79% at 4.9 m (a car length),
    86% at 9.8 m, 92% at 19.6 m, 95% at 39 m, 97.5% at 90 m; its downforce 39%, 49%, 59%, 71%, 81%, 88%, 93% (most of
    it lost at the front: aero push). The air through its radiator 70% of its speed at 1.1 m, 85% at 4.9 m, 2.9 and
    1.4 K warmer.
  - The van behind (Palanquin): its drag 58% at 1.1 m, 66% at 2.7 m, 73% at 4.9 m; the van ahead 66%, 81% and 92% of
    its own. Measured on full-size vans in tandem on a dry lakebed: the one behind 73%, 63 to 64% and 74 to 75%; the one
    ahead 64%, 70 to 79% and 89 to 95% at the same gaps. The model's van behind gains more than the measured at 1.1 m.
  - The single-seater behind (Ballista V10): its downforce 45% of alone at 4.9 m, 57% at 9.8 m, 68% at 19.6 m, 78% at
    39 m; its drag 64%, 73%, 81%, 87%. The FIA's figures for a 2019 Formula One car (computed): 55% at 10 m nose to
    nose (a gap of about 5.5 m), 65% at 20 m (about 15.5 m), and about 79% seven car lengths back: the model keeps
    about 47%, 64% and 75% there - about 8 points less at the closest, within 4 at the others. The single-seater ahead
    loses 5% of its drag and 7% of its downforce at 2.7 m.
  - Behind a lorry (the Ardent behind the Caisson): its drag 33% at 4.9 m, 51% at 9.8 m, 69% at 19.6 m, 82% at 39 m.
  - Side by side, 0.2 m apart: a pull of 0.21 m² of dynamic pressure between them (250 N at 45 m/s) and 2.4% more
    drag; nothing past 2 m.
- **Two cars flat out** (`dyn66 tow`: the follower 12 m behind at 150 km/h): the Katana 4T behind closes the gap and
  reaches the leader's bumper 19 s later, the single-seater in 6.4 s (11 km/h faster at 5 s); the Ardent and the Esker
  close 1 to 3 m, then sit in the tow at their top speed in top gear, which no tow can lift past the rev limit. With
  the wakes off (`AE66.on` 'solo') no gap changes by more than a centimetre.
- **A crosswind** (`dyn66 wind`: 12 m/s from the side - the "Strong wind" weather's speed - at 100 km/h, the steering
  held straight for 8 s): the Ardent turned 8.1 degrees downwind and moved 14.9 m across (the old sum: 1.7 degrees,
  3.7 m); the Katana 4T 6.4 degrees; the single-seater 4.0; the mid-engined Vespera 13.2, the rear-engined Ketch 15.0;
  the van 24, the lorry 17. A car now has to be steered against a strong crosswind.
- **The game's drivers** (`stage66`: six cars on two seeded stages, still and windy, the parts' air against the old
  sum): on stage 777 every run with the parts' air finished (the single-seater too, where the old sum's two runs broke a
  driveshaft), the times within 4 s of the old but for three (the Ketch's old run spun off once, 45 s slower; the
  Vespera 8 s quicker in still air and 36 s slower in the wind); on stage 4321 the parts' air finished every run the
  old sum did and one more (the Vespera in still air), the times within 14 s either way (the van ran out of the test's
  420 s both ways, the single-seater went out both ways). These drives are chaotic: a small change sends a car off
  or not. A rallycross race (`rx66`: five cars, the player's driven by the race's own driver): the four game drivers
  finished six laps within 16 s of each other, no one went out; each car spent 1.6 to 13% of the race with a wake at
  its body (over 2% deficit), up to 2.7% close in (over 10%); a nose was close behind the leaders about 4% of the
  time. No page errors.
- **Damage** (`aero66 dmg`, realistic): the Ardent's post wing torn off takes its downforce from 0.55 m² to none, its
  rear axle from 0.62 to -0.15 (the tail lifts); its chin splitter torn off leaves 0.13 m², its front axle from -0.07
  to -0.66; the Katana 4T's wing off, 0.42 to 0.25 m²; its front bumper with its splitter, to 0.21; a mirror off, 1.3%
  less drag; a 12 cm dent in the Ardent's nose, its front axle to -0.25 and 2.6% more drag.
- **Engines** (`cool65 plane`, round 65's harness on both rounds' builds, 25 °C, still air): the water-cooled rally
  cars within 0.2 °C of round 65 at every held speed and flat out (the single-seater spun off at its 150 km/h hold on
  both builds); air-cooled engines within 0.4 °C held, the Ketch's oil 2 °C cooler flat out (242 km/h).
- **The cost** (`bench66`, on a machine shared with the other tests): a car's step alone costs the same either way
  (40 to 50 µs, within the noise); with eleven cars near it, 45.8 µs against 40.7 (13% more). A sheet takes 4.5 ms,
  once per car and setup.
- **Nothing else changed**: with the parts' air off (`stagehash66 off`), the seeded stages and the two drives hash as
  round 65's bit for bit on both builds (fa8afef7b331); with it on, the eleven stage layouts are unchanged and only the
  two drives differ (890ffbd78ac8), as they must. The artifact offline (`art52t`: build 93C9, Race Friends 17, no
  errors), the pit lane (`pitdrive58`), every other car's crew and every other body's builds and codes (`fm62crew`,
  `fm63check others`: 53 each), the tyre catalogue's sheet (`ty64sheet`, identical to round 65's on both builds), the
  single-seater's own checks (`fm62check`, `fm63check`: as round 65's) and two pages racing Inje then a seeded stage
  over the race server (`mp46`: no errors on either page) as before. The single-seater driven round the GP circuit by
  the stage driver (`fm62drive`) crashed in its first lap on both rounds' builds, as it did in round 65 (1.9 km on round
  65, 3.3 km on 66).

## Limits, plainly

- **Not a flow solver.** Each part follows a reduced model of a real mechanism, with its constants from theory, typical
  wind-tunnel trends and a handful of measurements; nothing here is a computed flow field. The parts' sizes and places
  come from each car's drawing, but the split of a car's drag and downforce between its parts is an estimate: only the
  sum is the car's researched figure.
- **What the wake was fitted to.** Two sets: full-size vans in tandem (Hong et al., 1998: drag, both cars, gaps of 1 to
  5 m) and the FIA's computed downforce losses for a 2019 Formula One car (10 and 20 m, plus a reported figure seven car
  lengths back). Rally cars and road cars behind each other, the lorry, the drag of a single-seater in a wake and every
  gap past 5 m (past 39 m for the single-seater) follow from the model, not from a measurement. The model's van behind
  gains more than the measured vans at 1.1 m; its single-seater loses about 8 points more downforce than the FIA's
  figure at the closest gap.
- **The yaw, pitch and height terms** (side force by slender-body theory, the body's lift with yaw and incidence, its
  ride-height slope, a wing's flow angle) use constants I set from theory and typical values, not fitted to a measured
  car of the game's shapes. Howell and Panigrahi found the slender-body side force fits one- and two-box shapes but not
  notchbacks and fastbacks, which the game applies it to as well. The side forces at 30 degrees and beyond (a car
  sliding) are extrapolated.
- **Crosswind.** A strong crosswind now turns a car several times more than before (the Ardent 8 degrees in 8 s at 100
  km/h, steering held straight, against 1.7). The figures behind it are a normal car's; the game's own drivers coped on
  the windy stages tested, but a player will need to steer more in the "Strong wind" and gale weathers.
- **The single-seater.** Its suspension lets its nose drop about 5 cm at top speed, more than a real car's: its front
  wing is therefore given no ground effect (it would have shifted the car's balance a long way), and its floor keeps
  its build's own law (best at 30 mm and below) without a stall near the road.
- **Front share.** A car's front share is read as the downforce's own centre of pressure (as the single-seater's build
  sums it); the drag now acts at its height on top of that. A winged rally car's front axle is therefore a little
  lighter at speed than before (the Ardent's by about 0.07 m² of dynamic pressure).
- **Which cars meet.** Wakes, the push and the pull come only from cars the physics can touch: the cars of a rallycross
  race, and other players' cars in a Race Friends race with contact on. A ghost (no contact, a rally start, a car just
  put back on the road) leaves no wake. A rally's rivals are times, not cars on the road. The game's drivers get the
  tow's effects but do not seek it.
- **Wakes in the world.** A wake follows the path its car drove and drifts with the wind; it does not bend round walls,
  buildings or hills, and a tunnel does not hold it.
- **Damage.** Only realistic damage takes a torn-off fitting's air away (in visual damage the car drives as new, as
  before). A single-seater's wings cannot be torn off (they are not among the damage's fittings).
- **Readouts.** The drag and downforce against the figures that the tests read (`c.ae66`) are for the tests; nothing on
  screen shows a tow.

## Sources

- Full-size vans in tandem: Hong, Marcu, Browand and Tucker, "Drag Forces Experienced by Two, Full-Scale Vehicles at
  Close Spacing", California PATH report UCB-ITS-PRR-98-5, 1998 (escholarship.org/uc/item/50q2p3sn): both vans' drag
  ratios at gaps of 0.23 to 1.0 vehicle lengths, the lead van's falling below the trailing van's below about 0.43
  lengths.
- Wind-tunnel platoons: Zabat, Stabile, Frascaroli and Browand, "The Aerodynamic Performance of Platoons: A Final
  Report", California PATH UCB-ITS-PRR-95-35, 1995 (escholarship.org/uc/item/8ph187fw).
- Formula One following: formula1.com, "10 things you need to know about the all-new 2022 F1 car" (35% of the downforce
  lost 20 m behind, 47% at 10 m, nose to nose); the-race.com, "How F1 teams broke the ground effect era" (the FIA's
  2019 figures: 55% kept at 10 m, 65% at 20 m); autosport.com, "Unpacking the technical changes behind F1 2022's rules
  shakeup" (79% kept seven car lengths back); a racing-car engineering magazine's report (via issuu.com) that the loss
  was relatively balanced between the axles.
- Drafting and passing: Romberg, Chianese and Lajoie, "Aerodynamics of Race Cars in Drafting and Passing Situations",
  SAE 710213, 1971 (abstract: saemobilus.sae.org/content/710213); supercars.net on that study (two cars abreast both
  meet more drag).
- Side force in yaw: Howell and Panigrahi, "Aerodynamic Side Forces on Passenger Cars at Yaw", SAE 2016-01-1620 (side
  force about linear in yaw, ruled by the car's height as slender-wing theory with the mirror image gives; not for
  notchbacks and fastbacks); Araya Reyes and others, "Wind-tunnel characterisation of road-vehicles in crosswind
  conditions" (Politecnico di Milano, 2026: high-sided vehicles' far larger side forces).
- Theory used without a measurement of its own: a turbulent wake's momentum deficit and spreading; slender-body (Munk)
  side force; a finite wing's lift-curve slope and induced drag; Ahmed-body trends for a rear slant's drag and lift.

## Files

In `src/round66/` (round 65's builds in, round 66's out):

- `patches/r66_aero.js` (the module), `patches/r66.py` (the patch: 7 replacements), `patches/r66_i18n.js` (empty),
  `build66.sh`.
- `harness/`: `aero66.js`, `dyn66.js`, `stage66.js`, `rx66.js`, `bench66.js`, `stagehash66.js`, `survey66.js`.
- `notes/`: `stamps66.txt` (the builds' hashes), `wakefit.py` (the wake's fit), `chart66.py`.
- `results/`: everything the tests wrote, and `run.sh`; `pics/aero66.png` (drafting and yaw against the measurements).
- `README.md`.
