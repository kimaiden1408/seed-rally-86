# Tyres and wheels of your own design (round 61)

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
- This round's own builds, never live by themselves: website 2289 and artifact 0FE1 (on round 60's 31FD and E9FE);
  its private test copy was version `1796051584-c77d`; its source commit `0e1eddd`; stamps in `notes/stamps61.txt`.

## What was wrong

The request (30 November, 22:01): let players build any tyre in the Workshop, from 1920s thin tyres to wide GT and
Formula slicks, and make every characteristic act on the tyre's behaviour, temperature and wear as the real tyres do.

Before this round the Workshop changed only the width of the body's rally tyres (145-335 mm) and its rim size. Every
car ran the game's own rally sets: gravel, tarmac, snow and wet tyres in the body's sizes. You couldn't choose how a
tyre is built, its profile, its tread or its rubber, and you couldn't fit anything older, narrower or wider than a
rally tyre.

## What changed

**The Workshop's Tyres tab.** A new tab between Chassis and Parts:
- **Rally tyres for each stage**, as before, or **Tyres of my own design**: one design on every stage.
- Each axle can be designed on its own, or both alike:
  - **Carcass**: nine constructions with their years, from the beaded-edge canvas tyre (1895-1920) through
    high-pressure cord, balloon, crossply, bias-belted and textile-belted radials to today's steel-belted, rally and
    racing radials.
  - **Size**: section width 75-420 mm, profile 20-110% of the width, rim 10-24 in, rim width 45-110% of the section.
  - **Tread**: 16 patterns (smooth, ribbed, non-skid blocks, road, all-season, winter with and without studs, rally
    gravel, tarmac and snow, slick, grooved slick, intermediate, full wet, cross-country lugs, mud-terrain) and a depth
    of 0.5-20 mm.
  - **Rubber**: 16 compounds with their years, from white natural rubber (1895-1915) and carbon-black natural rubber
    to the racing rubbers of the 1930s-50s, 1960s and 1970s-80s, today's road, all-season, winter, semi-slick, rally and
    soft, medium and hard slick compounds.
  - **Wheels**: wooden artillery spokes, wire spokes with steel or alloy rims, pressed steel, cast or forged aluminium
    and magnesium, carbon fibre.
- **Start from a real tyre**: 23 of them, from a veteran car's 30 x 3 and 30 x 3½ beaded-edge tyres (1905-15),
  vintage cord and balloon tyres, 1930s, 1950s and 1962 racing tyres, 1960s and 1970s road tyres and 1975 Formula One
  slicks, to Formula One's sizes of 1981-92, 2017-21, 2022-25 and 2026, GT3 and Cup car slicks, a track-day
  semi-slick, road summer, all-season and winter tyres and the rally gravel, tarmac and snow tyres.
- **What it gives**, worked out as the physics will run it: the size and diameter, the tyre's and the wheel's weight,
  the rated load, the pressure range, the grip on dry and wet tarmac, gravel and packed snow, the cornering stiffness
  and the slip angle where grip peaks, the temperature it works at, the rolling resistance, and the tread life against
  a rally tarmac tyre's. It also warns when the tyres are much taller or smaller than the body's own, or when front and
  rear differ in size.

**How a design is worked out.** Each design becomes the same data sheet and compound the rally tyres have, so both tyre
models (the brush and the flexible ring) run it:
- **Size, mass and inertia**: the diameter from the rim and profile; the section and tread widths from the rim width;
  the mass from the rubber (the tread's volume less its grooves, and each construction's plies per square metre, fitted
  to Formula One's published masses); the wheel's mass by its make and size.
- **Rated load**: the Tire and Rim Association's formula from section, profile, rim and pressure, times each
  construction's factor.
- **Stiffness**: vertical from the pressure and the sidewall; cornering and braking stiffness from the construction (a
  crossply's lower, peaking at a larger slip angle) and the tread (its rubber's hardness, its grooves, its depth).
- **Grip**: dry tarmac from the rubber, the construction and the pattern, set to published figures (Formula One tyres
  of the late 1950s 0.9-1.0, 1.15 by 1968; a 1940s car stopping at 0.79 g). Gravel, snow and ice follow the pattern's
  family, as the rally tyres' do. Wet grip comes from the pattern and the rubber, aquaplaning from the grooves.
- **Temperature**: each rubber has its working window (a slick narrow and hot, a road or winter tyre wide and cool) and
  a floor to the grip it keeps far outside it (a racing compound keeps less). The tyre's heat capacity comes from its
  mass, its cooling from its surface, the heat of its own flexing from its rolling resistance, and sliding heats the
  tread as before.
- **Rolling resistance**: by construction (canvas twice a radial's, a crossply about 35% more), rubber and tread depth.
- **Wear**: by the rubber and construction against the work the tread does sliding, over the tread's volume, faster
  when overheated. Road tyres are set by their eras' tread lives (about 2,500 miles for white rubber on canvas, 8-12,000
  for carbon-black cord, half a radial's for a crossply). Racing compounds are set so that each lasts its era's race
  distance on its own kind of car.
- **Pressure and punctures**: each construction's working pressure and range (a veteran tyre 3.4-6.6 bar cold, a
  racing radial 1.1-2.8), and how readily it punctures.

**In the physics**, each axle has its own:
- radius (its wheels' speed, and the engine's revs from the driven wheels'), inertia, compound (grip, window, wear,
  wet grip), working pressure, heat capacity, cooling, flexing heat and tread life;
- ride height: taller tyres lift that end of the car and smaller ones lower it, by their radius against the body's own
  gravel tyres. The car's height, rake and centre of gravity move as on a real car.

On four-wheel drive with different sizes front and rear, the two final drives are geared to match, so the centre
coupling doesn't wind the axles against each other.

**Drawn**: each axle's wheels at their own size and width. The Workshop's car stands on them as it will on a stage
(lifted or lowered, raked), and the Tyres tab looks along the car's side. Wooden, wire and steel wheels are drawn, and
the detailed wheels have slick, grooved, ribbed and non-skid treads.

**Languages**: the tab's 151 new texts in Korean, Japanese, Chinese, Spanish, French and German.

## Tests

Everything below ran on the final builds (website 2289, artifact 0FE1). Laps are two of Inje Speedium (11.84 km
each) driven by the game's own crew driver: the first at an easier pace to warm the tyres, the second at its stage
pace. That driver is steady but not a measuring instrument: it plans its pace on a tyre's grip when warm, and where it
crashed the lap says so.

**The data sheets against published figures: 26 of 26 within tolerance** (`results/sheet61.json`):
- Masses: Formula One 2017-21 tyres 9.4 and 11.7 kg (published 9.5 and 11.5); 2022 tyre and rim 17.9 and 21.0 kg
  (18 and 21 with about 1 kg of cover and sensors the game doesn't model); a 295/30 R18 track tyre 10.4 kg (11.3).
- Diameters within 1-2%: 30 x 3½ 30.1 in (30), 4.50-21 30.5 in (30.42), 6.00-16 28.4 in (28.56), Dunlop 5.50L15 and
  6.50L15 660 and 707 mm (659, 706), GT3 679 and 711 mm (680, 710), Formula One 672 and 720 mm (670, 720).
- Rated loads: 30 x 3½ 817 lb at 65 psi (800); 4.50-21 956 lb at 32 psi (855); 6.00-16 1,191 lb (1,400); 205/55 R16
  585 kg and 205/65 R15 647 kg at 2.5 bar (load indexes 91 and 94: 615, 670).
- Grip: a late-1950s racing tyre 0.95 (published 0.9-1.0), a 1962-68 one 1.12 (1.15 by 1968), a 1940s road tyre 0.84
  (a 1940s car braking at 0.79 g); a slick's grip at 1.5 and 2 times its load 0.93 and 0.89 of it (Milliken: 0.98,
  0.88).
- A radial's rolling resistance 0.74 of a crossply's (published 12-60% lower) and its tread life 2.0 times (up to
  twice).

**The game's own tyre, copied as a design, drives the same.** On a modern rally car (the Avocet 16T) on its own 235/40
R18 tarmac tyres, Inje took 423.8 s and then 372.0 s. On a design copying them (rally radial, rally tarmac tread, rally
soft rubber) it took 424.7 s and 373.6 s.

**On the Group 4 cars, designs with today's rubber are faster.** The game gives those cars their era's tyres, with 16%
less grip on tarmac. On the Carrack 24 the rally sets took 456.6 and 395.2 s; the same sizes as a design took 432.7 and
375.7 s.

**Drives on designs** (Carrack 24: rear drive, 1,050 kg, 260 hp; Lugger 18: rear drive, light; Halberd X4: four-wheel
drive, 445 hp):

| Car and tyres | Laps (s) | Tread °C, front / rear (window) | Wear after 23.7 km, front / rear |
|---|---|---|---|
| Carrack, its rally sets | 456.6, 395.2 | 59 / 56 (58 ± 22) | 0.06 / 0.05 |
| Carrack, road summer 225/45 R17 | 469.0, 411.3 | 63 / 79 (35 ± 38) | 0.04 / 0.07 |
| Carrack, track semi-slick 255/40 R17 | 440.7, 381.7 | 64 / 59 (60 ± 30) | 0.06 / 0.05 |
| Carrack, 1975 Formula One slicks | 438.4, 384.9 | 109 / 49 (85 ± 24) | 0.28 / 0.07 |
| Carrack, GT3 slicks | 430.9, crashed (5 recoveries) | 39 / 43 (88 ± 18) | 0.04 / 0.05 |
| Lugger, its rally sets | 452.8, 395.3 | 39 / 54 (58 ± 22) | 0.04 / 0.05 |
| Lugger, 1950s Grand Prix crossplies | 504.4, 588.8 (4 recoveries) | 50 / 96 (55 ± 28) | 0.12 / 0.58 |
| Lugger, balloon 6.00-16 | 532.9, crashed (7) | 38 / 92 (30 ± 32) | 0.07 / 0.83 |
| Lugger, vintage cord 30 x 3½ | 698.9, crashed (7) | 66 / 127 (30 ± 32) | 0.85 / 1.00 |
| Halberd, its rally sets | 423.8, 369.5 | 64 / 57 (58 ± 24) | 0.07 / 0.05 |
| Halberd, GT3 slicks | 406.7, 389.0 (1 recovery) | 59 / 57 (88 ± 18) | 0.09 / 0.07 |
| Halberd, 1975 Formula One slicks | 419.5, 370.2 | 116 / 52 (85 ± 24) | 0.40 / 0.07 |

What the drives show, plainly:
- The old tyres overheat at a modern car's speeds (the vintage rear at 127°C against a window topping out at 62), and
  then wear out and slide: they were made for 50-60 km/h.
- The 1975 Formula One front, made for a 575 kg car, overheats and wears on a 1,050 kg one.
- GT3 slicks on a car without downforce stay cold. The crew driver, planning on their warm grip, crashed the Carrack on
  them on the second lap with both tyre models. On the Halberd, with more power to heat them, its first lap on them was
  the quickest of its three sets of tyres.
- The track semi-slick beat the Carrack's rally sets because those are 1970s-era tyres.
- **Flexible ring** (the model the player's own car runs on detailed settings; `drive61_ring.json`): the rally sets
  458.1 and 435.9 s (one recovery), the 1950s crossplies 503.3 and 444.1 s, GT3 slicks 432.4 s, then a crash. Nothing
  went to "not a number".

**Each axle rolls at the road's speed** (`roll61.json`, a steady 80 km/h): every axle within 0.3-0.7% of the road's
speed, on rear, front and four-wheel drive. On four-wheel drive with 510 mm fronts and 660 mm rears, the viscous
centre's slip is nil and its torque 10 N m; the locked centre's is 39 N m. On the rally sets the viscous centre carries
24 N m.

**The car stands on its tyres** (`ride61.txt`): on 760 mm veteran tyres the Carrack's body is 5.9 cm higher than on its
rally sets. On the 1975 slicks it is 3.9 cm lower, raked nose-down.

**At the ends of the range** (`edge61.json`): none of eight designs gave a number that wasn't one.
- The biggest tyre (420/110 R24, 1.53 m across, 52 kg) lifts the Carrack 47 cm.
- The smallest (75/20 R10, 285 mm) lowers it 15 cm, and the car doesn't move off: its engine overheats as the driver
  tries.
- 75 mm tyres on 260 hp spin about 30% faster than the road under power.

**Nothing else moved**, on both builds:
- the seeded stage hash `fa8afef7b331` and the 13 drive hashes are the same as round 60's;
- two pages racing a real course as on the website: the same course signatures;
- the artifact offline: it boots (build 0FE1, Race Friends 15), drives and replays with no errors;
- the pit lanes are driven as before.

**The Workshop** (`results/pics/`): the tab, the real tyres, the sheet and the car standing on its tyres, pictured. In
Korean, Japanese and Chinese no text of the tab is left in English. In Spanish, French and German only words spelt the
same (Slick, Interior, Construction, Guide, Styling, Winter, Mud-terrain) are. The setup screen's line for a design is
translated in all six.

## Limits, plainly

- **Grip between the published points is the game's estimate.** The dry-tarmac grip of each rubber is set to the
  few published figures (late-1950s and 1968 Formula One tyres, a 1940s car's braking, and the game's own rally tarmac
  tyre); the rest sit between them. Wet grip, aquaplaning and the studs' bite follow the game's rally tyres' families.
  On gravel, snow and ice a design's grip is its dry grip times its pattern family's ratios, not a measurement of that
  tyre.
- **Wear is the least certain number.** Road tyres are set by their eras' tread lives. Racing compounds are set by race
  distances: a 1950s Grand Prix tyre 250-500 km on the Nordschleife, those of the 1960s and 1970s 320-340 km there, a
  GT3 tyre about 400 km, a 2017-21 Formula One medium 150-200 km. Those distances were turned into the game's wear
  figures through each car's weight, grip and slip at the limit, so each figure is good to about a factor of two: no
  one publishes a tyre's wear for the work put through it. The first figures of this round had the old racing
  compounds wearing several times too fast (a 1950s Grand Prix rear tyre worn out in 24 km); the race distances
  replaced them.
- **Veteran and vintage tyres' cornering stiffness is the model's own.** It works out at 76-300 N per degree, with
  grip peaking at 16-25° of slip; no measurements were found to check it. The radial's 1.3 times a crossply's
  cornering stiffness is also the model's.
- **Tyre temperatures weren't checked against measurements.** The heat model (capacity by mass, cooling by surface,
  flexing heat by rolling resistance) gives plausible behaviour, but no design's temperatures were compared with a real
  tyre's. GT3 slicks on the 1,050 kg Carrack at the crew driver's pace on Inje stayed well under their 70-106°C window
  (39-60°C); the game's rally tarmac tyres in the same drive ran in theirs. Slicks on a light car without downforce do
  struggle for heat, but the size of the effect here is the model's.
- **An overheated tyre loses grip and wears fast, but it doesn't burst or throw its tread.** Veteran and vintage tyres
  at a rally car's speeds overheat within a few kilometres (they were made for 50-60 km/h).
- **The bodywork isn't reshaped.** A very wide or tall tyre is drawn through the arches. Smaller tyres lower the car,
  so its floor can scrape: raise the ride height in the setup to make up for it.
- **The ride height is reckoned from the body's own gravel tyres.** The game's own tarmac sets keep the gravel height,
  as before, so a design copying a body's tarmac size sits about 2 cm lower than the game's tarmac set.
- **The crew driver plans its pace on a design's grip when warm.** A cold slick or an overheating vintage tyre catches
  it out: in the drives it crashed on both. Rivals still run their own rally sets.
- **One design runs on every stage**: there's no choosing between designs at service.
- **Tread patterns are 16 kinds, not drawn one by one.** The detailed wheels draw a slick, grooved, ribbed or non-skid
  tread, or the rally patterns.
- **Some sizes are assumed.** The 2022-25 Formula One rim widths (12 and 13.75 in) and the 1930s Grand Prix sizes are
  typical, not published for one car. Rated loads: the 30 x 3½ gives 817 lb at 65 psi (800 published), the 4.50-21
  balloon 956 lb (855), the 6.00-16 1,191 lb (1,400): one factor per construction can't fit both balloon figures closer
  than about 15%.
- **Race Friends version 15**: pages on round 60 can't race pages on round 61 until they're reloaded.

## Files

In the repository, `src/round61/` (on the branch `round61`):
- `README.md`: what each file is.
- `patches/r61_ty.js`: the module (the constructions, patterns, rubbers and wheels; a design's sheet and compound; the
  real tyres to start from; the Workshop's tab).
- `patches/r61.py`: the patch, exact-count replacements in both builds.
- `patches/r61_tr.py`, `patches/r61_i18n.js`: the new texts in six languages.
- `build61.sh`, `notes/stamps61.txt`: the builds and their hashes.
- `harness/`: `ty61sheet.js`, `ty61ride.js`, `ty61roll.js`, `ty61edge.js`, `ty61drive.js`, `ws61.js`, `pics61.js`,
  `ty61keys.py`, `ty61keys_have.js`.
- `results/`: what the tests printed (`run.sh` ran them), and `results/pics/`: the pictures.
- `own-tyres-and-wheels-2026-11.md`: this write-up.
