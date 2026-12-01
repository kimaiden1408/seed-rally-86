# Every racing class's tyres and wheels, and a single-seater whose wheels meet the wall (round 64)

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
- This round's own builds, never live by themselves: website 0B6B and artifact DD34 (on round 63's F27E and ED4F);
  its private test copy was version `1796122414-c970`; its source commit `678c7b7`; stamps in `notes/stamps64.txt`.

Two requests, 1 Dec 2026: (18:26) "Implement every wheel and tire compound detailed models across all 4 wheel
motorsport series with accurate tread patterns tire performance, wear and thermodynamics, etc specs matching exactly
like real life counterparts." and (18:46) "Also, improve Ballista's collider which currently if I try to crash wheel
and suspension into wall, invisible collider hits instead and wheel and suspension doesn't torn off."

How far "exactly like real life" goes, said first: **sizes, wheel sizes, Formula One's working temperatures, tyre
warmers and the tread of each kind are as published; grip, wear rates, graining and blistering are estimates**, because
no maker publishes them. No maker's name is in the game and no maker's tread is copied: the treads are of each kind
(four grooves, a deep V, a rally gravel block), drawn for this game. The sidewall still reads Seedgrip.

## What was wrong

- Round 61 let a car be built on tyres of its own design, but its list of ready-made tyres was road and historic ones
  with a handful of racing sizes. There was no Formula One compound range, no endurance, oval, drag, dirt, kart or
  truck tyre, and nothing wider than 420 mm or on a wheel smaller than 10 inches could be made at all.
- A racing compound behaved like any other rubber: grip against temperature, wear against sliding. Nothing grained
  when it was pushed cold, blistered when it was cooked, or fell off a cliff when it was nearly worn out; every racing
  tyre got warmers if its best temperature was 80 °C or more, whatever its class allows.
- Wet-weather racing tyres were drawn with a road tyre's tread.
- **The single-seater's collision shape was one box 1.98 m wide from nose to tail** (round 62 gave it its own contact
  points against barriers, but solid things and the damage still used the saloon-shaped box). The air beside the nose
  and between the front and rear wheels was solid. Against a barrier the first blow came 8 to 11 cm before the tyre
  reached it, it was counted as a blow to the body, and the suspension took a share sized for a car whose wheels sit
  under wings and arches. In five runs at a wall, up to 100 km/h at 35 degrees, no suspension broke.

## What changed

### The catalogue: 33 classes, 111 tyres

In the Workshop's Tyres tab, "Start from a class's tyres" now asks for the racing class first and then lists that
class's tyres; picking one sets both axles (size, construction, tread, compound, wheel), and anything can be changed
after. Round 61's road and historic tyres are the last entry of the same list. A car built this way is shared, saved
and raced as any other build.

Behind it: 7 new constructions (endurance and GT radial, oval radial, drag slick with wrinkle walls, dirt-oval
crossply, kart, truck, reinforced cross-country) making 16; 11 new treads making 27; 52 new compounds making 68; 7
new wheels making 16 (forged magnesium with one nut and a covered face, forged aluminium with one nut, a five-nut
steel racing wheel, a reinforced rally wheel, a beadlock, a spindle-mount front runner, a truck wheel). Widths now go
from 75 to 560 mm and wheels from 5 to 24 inches. Sizes are written the way each class writes them (305/720-18,
29/71-18, 36.5 x 17.5-16, 10 x 4.50-5, 37 x 12.5 R17).

"Window" below is the compound's best temperature and the scale its grip falls over: grip is within 1% of its best
from 0.5 of the figure below the centre to 0.5 above (for C3: 105 to 135 °C, the published range), about 5% down at
the full figure below and 8% down at the full figure above. "Grip" is on dry tarmac at the tyre's rated load, new and
warm. "Life" is against a rally tarmac tyre's (1.00), front axle then rear where they differ.

| Class | Tyre | Front | Rear | Window | Grip, dry | Life | Grains / blisters | Falls away |
|---|---|---|---|---|---|---|---|---|
| Formula One, 2026 | C1 | 280/705-18 | 375/710-18 | 125 ± 30 °C | 1.67 | 1.03, 1.39 | slight / moderate | from 80% worn |
|  | C2 | 280/705-18 | 375/710-18 | 122 ± 25 °C | 1.69 | 0.86, 1.16 | moderate / moderate | from 78% worn |
|  | C3 | 280/705-18 | 375/710-18 | 120 ± 30 °C | 1.72 | 0.70, 0.95 | moderate / moderate | from 76% worn |
|  | C4 | 280/705-18 | 375/710-18 | 105 ± 30 °C | 1.74 | 0.55, 0.75 | marked / moderate | from 74% worn |
|  | C5 | 280/705-18 | 375/710-18 | 100 ± 30 °C | 1.77 | 0.43, 0.58 | marked / moderate | from 70% worn |
|  | Intermediate | 280/705-18 | 375/710-18 | 55 ± 25 °C | 1.37 | 0.61, 0.79 | none / marked | from 80% worn |
|  | Full wet | 280/705-18 | 375/710-18 | 45 ± 25 °C | 1.20 | 0.69, 0.89 | none / marked | from 80% worn |
| Formula One, 2022-25 | C0 | 305/720-18 | 405/715-18 | 125 ± 30 °C | 1.65 | 1.32, 1.74 | slight / moderate | from 82% worn |
|  | C1 | 305/720-18 | 405/715-18 | 125 ± 30 °C | 1.67 | 1.14, 1.51 | slight / moderate | from 80% worn |
|  | C2 | 305/720-18 | 405/715-18 | 122 ± 25 °C | 1.69 | 0.95, 1.26 | moderate / moderate | from 78% worn |
|  | C3 | 305/720-18 | 405/715-18 | 120 ± 30 °C | 1.72 | 0.78, 1.03 | moderate / moderate | from 76% worn |
|  | C4 | 305/720-18 | 405/715-18 | 105 ± 30 °C | 1.75 | 0.61, 0.81 | marked / moderate | from 74% worn |
|  | C5 | 305/720-18 | 405/715-18 | 100 ± 30 °C | 1.77 | 0.48, 0.63 | marked / moderate | from 70% worn |
|  | C6 | 305/720-18 | 405/715-18 | 95 ± 30 °C | 1.79 | 0.37, 0.49 | marked / moderate | from 68% worn |
|  | Intermediate | 305/720-18 | 405/715-18 | 55 ± 25 °C | 1.37 | 0.69, 0.86 | none / marked | from 80% worn |
|  | Full wet | 305/720-18 | 405/715-18 | 45 ± 25 °C | 1.21 | 0.77, 0.97 | none / marked | from 80% worn |
| Formula One, 2017-21 | C1 | 305/670-13 | 405/670-13 | 125 ± 30 °C | 1.66 | 1.07, 1.41 | slight / moderate | from 80% worn |
|  | C2 | 305/670-13 | 405/670-13 | 122 ± 25 °C | 1.69 | 0.89, 1.18 | moderate / moderate | from 78% worn |
|  | C3 | 305/670-13 | 405/670-13 | 120 ± 30 °C | 1.71 | 0.73, 0.96 | moderate / moderate | from 76% worn |
|  | C4 | 305/670-13 | 405/670-13 | 105 ± 30 °C | 1.74 | 0.57, 0.76 | marked / moderate | from 74% worn |
|  | C5 | 305/670-13 | 405/670-13 | 100 ± 30 °C | 1.77 | 0.44, 0.59 | marked / moderate | from 70% worn |
|  | Intermediate | 305/670-13 | 405/670-13 | 55 ± 25 °C | 1.37 | 0.64, 0.81 | none / marked | from 80% worn |
|  | Full wet | 305/670-13 | 405/670-13 | 45 ± 25 °C | 1.21 | 0.72, 0.91 | none / marked | from 80% worn |
| Formula One, 2011-16 | Hard | 245/660-13 | 325/660-13 | 125 ± 30 °C | 1.65 | 0.84, 1.12 | slight / moderate | from 80% worn |
|  | Medium | 245/660-13 | 325/660-13 | 122 ± 25 °C | 1.68 | 0.70, 0.93 | moderate / moderate | from 78% worn |
|  | Soft | 245/660-13 | 325/660-13 | 120 ± 30 °C | 1.70 | 0.57, 0.76 | moderate / moderate | from 76% worn |
|  | Supersoft | 245/660-13 | 325/660-13 | 105 ± 30 °C | 1.73 | 0.45, 0.60 | marked / moderate | from 74% worn |
|  | Intermediate | 245/660-13 | 325/660-13 | 55 ± 25 °C | 1.36 | 0.50, 0.67 | none / marked | from 80% worn |
|  | Full wet | 245/660-13 | 325/660-13 | 45 ± 25 °C | 1.20 | 0.57, 0.75 | none / marked | from 80% worn |
| Formula One, 1998-2008 | Dry, grooved | 265/660-13 | 340/665-13 | 95 ± 18 °C | 1.52 | 0.38, 0.50 | marked / moderate | from 72% worn |
|  | Wet | 265/660-13 | 340/665-13 | 45 ± 25 °C | 1.19 | 0.61, 0.79 | none / marked | from 80% worn |
| Formula 2 | Hard | 275/705-18 | 325/705-18 | 105 ± 18 °C | 1.56 | 0.76, 0.89 | moderate / marked | from 70% worn |
|  | Medium | 275/705-18 | 325/705-18 | 100 ± 18 °C | 1.59 | 0.58, 0.69 | marked / marked | from 68% worn |
|  | Soft | 275/705-18 | 325/705-18 | 95 ± 18 °C | 1.62 | 0.45, 0.53 | marked / marked | from 66% worn |
|  | Supersoft | 275/705-18 | 325/705-18 | 90 ± 18 °C | 1.64 | 0.34, 0.41 | marked / marked | from 64% worn |
|  | Wet | 245/705-18 | 325/705-18 | 45 ± 25 °C | 1.18 | 0.61, 0.80 | none / marked | from 80% worn |
| Formula 3, 2025 on | Hard | 250/640-16 | 290/640-16 | 95 ± 20 °C | 1.53 | 0.70, 0.80 | moderate / moderate | from 72% worn |
|  | Medium | 250/640-16 | 290/640-16 | 90 ± 20 °C | 1.56 | 0.52, 0.60 | moderate / moderate | from 70% worn |
|  | Soft | 250/640-16 | 290/640-16 | 85 ± 20 °C | 1.59 | 0.39, 0.45 | marked / moderate | from 68% worn |
|  | Wet | 250/640-16 | 290/640-16 | 45 ± 25 °C | 1.18 | 0.56, 0.65 | none / marked | from 80% worn |
| Formula 3, 2019-24 | Hard | 250/575-13 | 290/590-13 | 95 ± 20 °C | 1.54 | 0.62, 0.74 | moderate / moderate | from 72% worn |
|  | Medium | 250/575-13 | 290/590-13 | 90 ± 20 °C | 1.56 | 0.47, 0.56 | moderate / moderate | from 70% worn |
|  | Soft | 250/575-13 | 290/590-13 | 85 ± 20 °C | 1.59 | 0.35, 0.42 | marked / moderate | from 68% worn |
|  | Wet | 250/575-13 | 290/590-13 | 45 ± 25 °C | 1.18 | 0.50, 0.60 | none / marked | from 80% worn |
| Super Formula | Dry | 270/620-13 | 360/620-13 | 95 ± 18 °C | 1.67 | 0.66, 0.87 | moderate / moderate | from 75% worn |
|  | Wet | 270/620-13 | 360/620-13 | 45 ± 25 °C | 1.19 | 0.59, 0.78 | none / marked | from 80% worn |
| Indy car | Primary | 305/650-15 | 400/685-15 | 100 ± 20 °C | 1.63 | 0.86, 1.19 | slight / moderate | from 78% worn |
|  | Alternate | 305/650-15 | 400/685-15 | 92 ± 18 °C | 1.67 | 0.43, 0.59 | marked / moderate | from 68% worn |
|  | Oval | 305/44 R15 | 400/38 R15 | 105 ± 22 °C | 1.56 | 1.41, 1.95 | slight / marked | from 80% worn |
|  | Rain | 305/650-15 | 400/685-15 | 45 ± 25 °C | 1.20 | 0.85, 1.20 | none / marked | from 80% worn |
| Formula E | All-weather | 255/660-18 | 315/710-18 | 60 ± 30 °C | 1.25 | 2.29, 3.01 | slight / slight | from 85% worn |
| Le Mans Hypercar | Soft, for a cool track | 290/710-18 | 340/710-18 | 75 ± 20 °C | 1.63 | 2.03, 2.37 | slight / marked | from 80% worn |
|  | Medium | 290/710-18 | 340/710-18 | 88 ± 18 °C | 1.63 | 2.42, 2.82 | moderate / moderate | from 80% worn |
|  | Hard, for a hot track | 290/710-18 | 340/710-18 | 100 ± 18 °C | 1.61 | 2.82, 3.29 | moderate / slight | from 80% worn |
|  | Wet | 290/710-18 | 340/710-18 | 45 ± 25 °C | 1.20 | 1.04, 1.21 | none / marked | from 80% worn |
| Le Mans Hypercar, four-wheel drive | Soft, for a cool track | 310/710-18 | same | 75 ± 20 °C | 1.64 | 2.17 | slight / marked | from 80% worn |
|  | Medium | 310/710-18 | same | 88 ± 18 °C | 1.63 | 2.58 | moderate / moderate | from 80% worn |
|  | Hard, for a hot track | 310/710-18 | same | 100 ± 18 °C | 1.61 | 3.01 | moderate / slight | from 80% worn |
|  | Wet | 310/710-18 | same | 45 ± 25 °C | 1.21 | 1.11 | none / marked | from 80% worn |
| LMP2 | Dry | 300/680-18 | 310/710-18 | 90 ± 18 °C | 1.61 | 2.22, 2.41 | moderate / moderate | from 80% worn |
|  | Wet | 300/680-18 | 310/710-18 | 45 ± 25 °C | 1.20 | 1.03, 1.11 | none / marked | from 80% worn |
| LMGT3 | Medium | 300/680-18 | 310/710-18 | 88 ± 20 °C | 1.56 | 2.00, 2.17 | moderate / moderate | from 80% worn |
|  | Wet | 300/680-18 | 310/710-18 | 45 ± 25 °C | 1.20 | 1.03, 1.11 | none / marked | from 80% worn |
| GT3 | Slick | 325/680-18 | 325/705-18 | 88 ± 18 °C | 1.59 | 1.35, 1.41 | moderate / moderate | from 75% worn |
|  | Wet | 325/680-18 | 325/705-18 | 45 ± 25 °C | 1.21 | 1.09, 1.15 | none / marked | from 80% worn |
| GT4 | Slick | 265/650-18 | 305/660-18 | 82 ± 20 °C | 1.51 | 1.21, 1.41 | moderate / moderate | from 75% worn |
|  | Wet | 265/650-18 | 305/660-18 | 45 ± 25 °C | 1.20 | 0.85, 0.98 | none / marked | from 80% worn |
| TCR touring car | Slick | 265/660-18 | same | 78 ± 22 °C | 1.48 | 1.07 | moderate / moderate | from 75% worn |
|  | Wet | 265/660-18 | same | 45 ± 25 °C | 1.20 | 0.87 | none / marked | from 80% worn |
| GT500 | Tyre-war slick | 330/710-18 | same | 95 ± 14 °C | 1.73 | 0.88 | marked / marked | from 70% worn |
|  | Wet | 330/710-18 | same | 45 ± 25 °C | 1.21 | 1.18 | none / marked | from 80% worn |
| Stock car, Cup, 2022 on | Short track and road course | 365/37 R18 | same | 105 ± 22 °C | 1.44 | 1.32 | slight / marked | from 75% worn |
|  | Intermediate oval | 365/37 R18 | same | 110 ± 22 °C | 1.39 | 1.98 | slight / marked | from 78% worn |
|  | Superspeedway | 365/37 R18 | same | 115 ± 24 °C | 1.32 | 3.95 | slight / marked | from 82% worn |
|  | Option, softer | 365/37 R18 | same | 100 ± 20 °C | 1.47 | 0.66 | moderate / marked | from 68% worn |
|  | Wet | 365/37 R18 | same | 45 ± 25 °C | 1.28 | 0.99 | none / marked | from 80% worn |
| Stock car on 15-inch steel wheels | Intermediate oval | 325/49 R15 | same | 110 ± 22 °C | 1.39 | 1.69 | slight / marked | from 78% worn |
|  | Superspeedway | 325/49 R15 | same | 115 ± 24 °C | 1.31 | 3.38 | slight / marked | from 82% worn |
| Rally1 and Rally2 | Gravel, hard | 205/65 R15 | same | 66 ± 27 °C | 1.23 | 1.68 | – | – |
|  | Gravel, soft | 205/65 R15 | same | 52 ± 25 °C | 1.26 | 0.95 | – | – |
|  | Tarmac, hard | 235/40 R18 | same | 66 ± 27 °C | 1.46 | 1.62 | – | – |
|  | Tarmac, soft | 235/40 R18 | same | 52 ± 25 °C | 1.50 | 0.92 | – | – |
|  | Tarmac, supersoft | 235/40 R18 | same | 28 ± 28 °C | 1.50 | 0.58 | – | – |
|  | Tarmac, rain | 235/40 R18 | same | 35 ± 30 °C | 1.29 | 0.77 | – | – |
|  | Snow, 384 studs | 205/65 R15 | same | 15 ± 36 °C | 0.91 | 1.71 | – | – |
|  | Winter, studded | 235/40 R18 | same | 15 ± 36 °C | 1.06 | 1.56 | – | – |
|  | Winter, no studs | 235/40 R18 | same | 15 ± 36 °C | 1.18 | 1.56 | – | – |
| Rally3 and Rally4 | Gravel, hard | 195/65 R15 | same | 66 ± 27 °C | 1.22 | 1.52 | – | – |
|  | Gravel, soft | 195/65 R15 | same | 52 ± 25 °C | 1.25 | 0.86 | – | – |
|  | Rally3 tarmac, hard | 205/47 R17 | same | 66 ± 27 °C | 1.46 | 1.37 | – | – |
|  | Rally3 tarmac, soft | 205/47 R17 | same | 52 ± 25 °C | 1.49 | 0.77 | – | – |
|  | Rally4 tarmac, hard | 195/50 R16 | same | 66 ± 27 °C | 1.45 | 1.24 | – | – |
|  | Rally4 tarmac, soft | 195/50 R16 | same | 52 ± 25 °C | 1.49 | 0.70 | – | – |
| Rallycross | Dry | 225/46 R17 | same | 55 ± 28 °C | 1.45 | 0.63 | – | – |
|  | Wet | 225/46 R17 | same | 55 ± 28 °C | 1.25 | 0.69 | – | – |
| Cross-country | All-terrain | 37 x 12.5 R17 | same | 50 ± 40 °C | 0.71 | 11.64 | – | – |
| Trophy truck | All-terrain | 40 x 13.5 R17 | same | 50 ± 40 °C | 0.70 | 15.86 | – | – |
| Truck racing | Control tyre | 315/70 R22.5 | same | 70 ± 30 °C | 1.01 | 8.39 | – | – |
| Kart | Hard | 10 x 4.50-5 | 11 x 7.10-5 | 80 ± 22 °C | 1.57 | 0.15, 0.26 | moderate / moderate | from 78% worn |
|  | Medium | 10 x 4.50-5 | 11 x 7.10-5 | 72 ± 22 °C | 1.67 | 0.08, 0.13 | moderate / moderate | from 75% worn |
|  | Soft | 10 x 4.50-5 | 11 x 7.10-5 | 65 ± 20 °C | 1.77 | 0.04, 0.07 | marked / moderate | from 70% worn |
|  | Wet | 10 x 4.10-5 | 11 x 5.90-5 | 35 ± 25 °C | 1.24 | 0.05, 0.07 | none / marked | from 80% worn |
| Top Fuel and Funny Car | Fuel slick | 90/70-17 | 36.5 x 17.5-16 | 90 ± 35 °C | 0.94 front, 1.98 rear | 0.14, 0.02 | none / none | from 90% worn |
| Pro Stock | Pro Stock slick | 4.55-15 | 33.0 x 17.0-16 | 80 ± 35 °C | 0.94 front, 1.91 rear | 0.20, 0.03 | none / none | from 90% worn |
| Sprint car, dirt | Soft | 86/9.0-15 | 105/16.5-15 | 60 ± 30 °C | 1.09 | 0.30, 0.72 | – | – |
|  | Medium | 86/9.0-15 | 105/16.5-15 | 72 ± 30 °C | 1.07 | 0.48, 1.16 | – | – |
|  | Hard | 86/9.0-15 | 105/16.5-15 | 85 ± 30 °C | 1.04 | 0.80, 1.93 | – | – |
| Dirt late model | Soft | 90/11.5-15 | same | 60 ± 30 °C | 1.10 | 0.44 | – | – |
|  | Medium | 90/11.5-15 | same | 72 ± 30 °C | 1.07 | 0.70 | – | – |
|  | Hard | 90/11.5-15 | same | 85 ± 30 °C | 1.04 | 1.16 | – | – |
| Formula Ford 1600 | Control tyre | 160/72-13 | 205/62-13 | 55 ± 30 °C | 1.25 | 0.41, 0.54 | – | – |

### How a racing compound now behaves

The 52 new racing compounds carry four things more than grip, hardness, best temperature and wear rate:

- **Graining.** Worked hard while well below its window (sliding, not just rolling), the surface tears into grains:
  up to 10% of its grip goes, and it comes back as the tyre is brought into its window and cleans up. Soft compounds
  grain more than hard ones; wets and intermediates do not.
- **Blistering.** Held above the top of its window, the tread blisters: up to 14% of its grip, and that does not
  come back. Wets and intermediates on a dry road do it soonest.
- **The cliff.** From a point late in its life (70% worn for the softest Formula One compound, 82% for the hardest)
  grip falls away steeply, to a little over half by the time it is worn out.
- **Heat from sliding.** A racing tread is thin and takes more of its sliding work as heat (1.25 times a road
  compound's share, 1.5 for Formula One's), which is what gets a 120 °C compound to 120 °C.

Both tyre models carry these: the brush model every car uses and the flexible ring (there each strip of the tread has
its own). **Tyre warmers follow the class**: Formula One slicks start at 70 °C, intermediates at 60 and full wets
cold; Super Formula and GT500 at 80; Formula 2 and 3, Indy cars, Formula E, Le Mans Hypercars, LMP2, GT3, GT4, touring
cars, stock cars and karts start cold; a drag slick starts at 75 to 85 °C, as after its burnout. The Workshop's sheet
for a design shows four new lines (graining, blistering, where the cliff is, warmers), and the report after a stage
says how much the tyres grained and blistered. Compounds from before this round behave exactly as they did.

### Treads and sidewalls

Ten new tread drawings, all as geometry the wheel is built from (not a picture): four straight grooves, an
intermediate, a deep-V full wet, a GT wet with channels and angled grooves, an all-weather racing tread, a rally rain
tyre, a rallycross cut slick, a cross-country all-terrain, dirt-oval bars and a treaded control crossply. A thin
coloured band on the sidewall tells compounds apart (white, yellow and red for hard to soft, green for an
intermediate, blue for a wet).

### The single-seater against walls, things and its own wheels

- **Its own boxes.** Ten in place of two: the tub and sidepods (1.4 m wide), the cockpit and engine cover, the nose
  (0.4 m), the engine and gearbox, the front wing, the rear wing, and **one for each wheel**. The air beside the nose
  and between the wheels is air again. They follow the build (track, wheelbase, wing spans, tyre sizes).
- **A wheel meets a barrier as a tyre**: three contact circles across its width along the way it rolls, in place of
  one ball at its centre. The first blow now lands as the tyre touches (2 to 4 cm into it) and not 8 to 11 cm before.
- **A blow to a wheel is the wheel's.** It goes to that corner's suspension alone and is sized by the speed the wheel
  met the thing at. An open wheel has nothing around it, so its wishbones take about two and a half times what the
  same blow does to a car with arches; a broken corner hit again at 8.5 m/s or more loses its wheel nine times in
  ten. A hit that reaches the front wing first breaks the wing and passes three quarters of the blow to the wheel
  behind it.
- **What you see.** A broken corner's wheel hangs out of line, as before. A wheel torn off rolls away as before, and
  now takes its upright and brake with it; the wishbones, push-rod, track rod and driveshaft that held it stay on
  the car as broken stubs, each snapped at its own length. Replays and other players' cars show the same. A wheel
  put back at service brings them back.
- Cars with their wheels under arches are untouched: same boxes, same damage, same rolls of the dice.

This is with **Damage: Real**. On Visual the body crumples and nothing mechanical breaks, for every car, as always;
a first-time player starts on Visual.

## Tests

All on the final builds unless said. The machine ran three sets of tests side by side; the two-page race ran alone.

**Nothing else moved.** The seeded stage's hash is still fa8afef7b331 and the 13 seeded drives hash as round 63's on
both builds. Every other body's builds and codes (53) read as on round 63; every other car's crew the same. Round 62's
and 63's own checks of the single-seater give the same results as on round 63's build, on both builds. The artifact
runs offline with its five modules. The pit-lane drive is as round 63's. Two pages raced a real course over the race
server at version 17 and finished as round 63's run did, with no errors (run on its own: beside the other tests it
timed out waiting for the start).

**The catalogue.** All 111 tyres made through the game's own functions on both builds: every one cleans to itself,
registers, and gives a sheet with no missing figure. Counts: 33 classes, 111 tyres, 68 compounds, 27 treads, 16
constructions, 16 wheels. Against 36 published figures (diameters, section and tread widths, masses,
circumferences), 35 are within tolerance (3 mm or 1% on diameters; 10% on masses):

| Published | Built |
|---|---|
| Formula One 2022-25: 720 mm across, front and rear | 720, 716 |
| Formula One 2026: 705 front, 710 rear | 704, 712 |
| Formula 2: 705 · Formula 3: 640 (2025), 575 and 590 (2019-24) | 705 · 641, 575 and 591 |
| Indy car: 648 front, 686 rear (the middle of the published ranges) | 649, 685 |
| Le Mans Hypercar: 710 | 712 front, 709 rear |
| GT3: 680 front, 705 rear · TCR: 660 | 678, 704 · 659 |
| GT4 rear: circumference 2,093 mm, 10.6 kg, 307 mm wide, tread 283 | 2,069, 9.9, 305, 290 |
| Stock car, Cup: circumference 2,277 mm, 11.8 kg | 2,285, 12.9 |
| Rally gravel: 648 across, 221 wide, tread 185 | 648, 219, 192 |
| Rally tarmac: 650 across, tread 210 | 645, **235 (out)** |
| Rally3 and Rally4 tarmac: 625, 600 · Rallycross: 640 | 625, 601 · 639 |
| Fuel dragster rear: 930 across, 21.8 kg, 554 wide, tread 439, circumference 2,921 | 928, 21.4, 555, 444, 2,916 |
| Formula E: 661 front, 709 rear | 661, 709 |

**Where the tyres settle.** A level plane of dry tarmac, air 25 °C: 12 s at 250 km/h, then 8 s on a circle at
150 km/h at 0.9 of the car's best cornering, twelve times over (about 11 km). Tread temperatures at the end of each
bend, front and rear:

| Car and tyre | Window | Start | End | Graining | Notes |
|---|---|---|---|---|---|
| Ballista, its own slicks (as round 63) | 88 ± 18 | 80 | 85 to 104 | – | no change from before |
| Ballista, Formula One C1 | 125 ± 30 | 70 | 129, 138 | 25%, 14% | first blisters 1%, 5% |
| Ballista, Formula One C3 | 120 ± 30 | 70 | 97 to 130 through rounds 4 to 11 | 31%, 12% | see below |
| Ballista, Formula One C5 | 100 ± 30 | 70 | 88, 85 | 30%, 21% | steady |
| F3000-class car, Formula 2 medium | 100 ± 18 | 37 | 87, 95 | 51%, 50% | no warmers |
| Halberd X4, GT3 slick | 88 ± 18 | 37 | 85, 78 | 29%, 30% | no warmers |
| Halberd X4, stock car, intermediate oval | 110 ± 22 | 37 | 83, 86 | 32%, 34% | spun twice on cold tyres early |
| Halberd X4, Le Mans Hypercar medium | 88 ± 18 | 37 | 107, 69 | 26%, 29% | fronts blistered 50% |
| Formula Ford, control tyre | 55 ± 30 | 37 | 79, 63 | – | |
| Ballista, C3, flexible ring | 120 ± 30 | 70 | 104, 93 | 25%, 46% | steady |
| Halberd X4, GT3 slick, flexible ring | 88 ± 18 | 37 | 74, 72 | 28%, 32% | |
| Ballista, C3, air 8 °C, 0.6 of best cornering | 120 ± 30 | 70 | 88, 93 | 61%, 69% | never gets there |
| Ballista, C5, air 38 °C, flat out, 27 km | 100 ± 30 | 70 | 107, 97 | 8%, 1% | front 34% worn |

On C3 the rears climbed through rounds 9 to 11 (119, 130 °C at the bend) and in the twelfth went to 171 °C under
power: 12% blistered, and the car spun. The test's throttle lets the rear wheels slip 10% before easing; that is a
heavy right foot, and it is what overheating rears do. The same compound on the flexible ring, and C1 and C5 on the
brush model, ran steady.

**Laps of a real course** (a 7.7 km circuit, the game's own test driver, a slow lap then a quick one). The slow lap
repeats run to run. On Formula One C3 the Ballista's tyres fell from 70 °C to 59 (front) and 67 to 74 (rear) over the
slow lap (415 s) and grained fully: that driver corners at 1.5 g, and these compounds need the pace of the car they
were made for. The Halberd X4 on GT3 slicks went from cold to 62 and 60 °C over its slow lap (492 s); in the one run
where it finished its quick lap (453 s) they reached 78 and 71, the bottom of their window, grained 34% and 59%. The
quick lap is not a fair test: that driver crashes on it most times, somewhere different each run, on round 63's
build as on this one (the Ballista lost a wheel at 3.3 and 3.5 km on round 63's build; at 1.0, 3.3 and 8.3 km here,
on its own slicks and on C3 alike; the Halberd finished one of two).

**The wall.** A straight wall met at an angle, Damage: Real, the same five runs on round 63's build and this one:

| Run | Speed into the wall | Round 63 | Now |
|---|---|---|---|
| 40 km/h at 15° | 2.9 m/s | first blow 10.6 cm before the tyre; nothing | as the tyre touches; suspension 92% |
| 60 km/h at 20° | 5.7 m/s | 7.9 cm before; suspension 91% | as the tyre touches; suspension 48% |
| 80 km/h at 25° | 9.4 m/s | 8.0 cm before; suspension 75% | wing first, then tyre; suspension 33% |
| 100 km/h at 35° | 15.9 m/s | steering knocked; no corner hurt | front right broken, punctured and torn off; rear right broken; out |
| 60 km/h head-on | 16.7 m/s | steering knocked | steering knocked; wheels unharmed (the nose takes it) |

**In the game**, on a real circuit with the keys: steered into the barrier at 91 km/h, the front wing broke up and
the front right suspension broke, and the rear right's was nearly gone (6% left). At 129 km/h both right wheels were
torn off and the car could not go on. A front wheel off hides 4 parts (upright, disc, caliper, duct) and leaves 6
stubs; a rear, 4 and 7 (its driveshaft too); put back, none. No errors.

**The Workshop.** Nineteen tyres picked through the two lists on the Ballista and the Halberd X4: each set both axles,
read back from its share code, drew, and showed the new sheet lines; nothing overflows on a phone-sized window; the
compound list is grouped under 22 class headings. Korean: everything new is translated; LMP2 and LMGT3 stay as they
are.

## Limits, plainly

- **Grip, wear, graining, blistering and the cliff are estimates** set so compounds stand in the order and roughly
  the spacing teams describe (each Formula One step about 2% of grip; a softer tyre wears faster and grains more).
  They were not fitted to measurements; none are published. Most windows outside Formula One are estimates too:
  Formula One's are the maker's published ranges for C1 to C5 (2019), the Hypercar compounds are placed by the track
  temperatures their maker gives, the rest by what the class is known to run.
- **The heat model was tuned on one test cycle.** It puts Formula One compounds in their windows on the Ballista when
  it is driven near its limit and leaves them cold when it is not. It was not checked against a real car's tyre
  temperatures over a lap.
- **Sizes not exact:** Formula One 2022-25 rear builds 716 mm across against 720 (and reads 405/715-18); the rally
  tarmac tyre's tread is 235 mm against a published 210; a Cup stock car's reads 365/37 R18 against 365/35 R18 (it
  is sized to the published circumference); the fuel dragster's reads 36.5 x 17.5-16 against 36.0.
- **From memory, not looked up this round:** Super Formula, LMP2, GT500, 15-inch stock cars, karts, sprint cars and
  dirt late models, cross-country and trophy trucks, rallycross, truck racing, Formula Ford, the grooved Formula
  One years and Rally3/Rally4 sizes. They are as generally listed; treat them as estimates.
- **Not modelled:** stagger and left and right tyres of different sizes or compounds on ovals (both sides are the
  same); a drag slick growing with speed and wrinkling at launch (its low pressure and soft sidewalls are there, the
  growth is not); tyre wear changing the tread drawing; flat spots from this round's compounds beyond what the game
  already did; rubber laid on the track; mandatory pit stops or compound rules.
- **"Every series" is 33 classes.** Not there: Australian Supercars, British touring cars, DTM's own tyre, historic
  classes beyond round 61's, monster trucks, autocross, hill climb specials, and anything on two or three wheels.
- **The game's cars are not these classes' cars.** A Formula One tyre on the Ballista (600 kg, 1990s downforce) or a
  Hypercar tyre on a Group B body is that tyre on a different car: the Hypercar medium's fronts blistered on the
  Halberd X4 in the test above.
- **Languages:** Korean has everything. In Japanese, Chinese, Spanish, French and German the picker, the sheet lines,
  the compound names and the report are translated; class names, and the names of the new treads, constructions and
  wheels, are in English.
- **Collider:** the wheel boxes are boxes (a wheel is 0.3 m wide and 0.65 m long and tall in them), so a thing can
  touch a wheel's box at its corner where the round tyre would miss by a few centimetres; against barriers the tyre
  is three circles and is closer. Car against car, a wheel hit is found by the same boxes but the blow is still
  shared as a body blow (wheel-to-wheel contact does not launch a car or break a corner on its own). Wishbones do not
  bend or fold; they are whole or stubs. The front wing breaks into the same pieces as before.
- The level-plane tests' driver is crude: several runs show a half-spin on cold tyres in the first rounds. The lap
  harness's quick lap crashes in the Ballista on every build.
- The tread and wheel pictures were taken on earlier builds of this round; the drawing code did not change after.
- The single-seater's crew check differs from round 63's in one measure: the driver's arm dips 4.5 cm into the
  cockpit wall at its worst while steering, against 3.2 cm then (4.1 cm in another run of this round). Nothing in the
  cockpit or the crew was changed; the measure depends on when its samples fall (426 samples against 424).

## Sources

Published figures and where they came from (full notes in `notes/tyres64_research.md`):

- Formula One sizes, compounds and 2019 working ranges: pirelli.com/tires/en-us/motorsport/f1/tires;
  press.pirelli.com/whats-new-with-pirellis-2019-formula-1-tyres; formula1.com (beginner's guide to tyres);
  FIA event notes 2023 (pressures, blankets at 70 °C); mercedesamgf1.com (2026 sizes).
- Le Mans Hypercar and LMGT3: michelin.co.uk/michelin-exclusive-tyre-supplier-wec-hypercar; fiawec.com/en/news/tyre-partners/8259.
- Rally: press.pirelli.com/pirelli-returns-to-the-wrc-with-a-renewed-tire-range; the maker's 2023 rally brochure (fga.es).
- Stock cars: speedwaydigest.com/?p=75274; sportskeeda.com/nascar/what-size-are-nascar-tires.
- Indy cars: indycar.com (Anatomy of an INDYCAR); firestonetire.com/firestone-racing/indycar-experience.
- GT3, GT4, TCR: pirelli.com motorsport product sheets; pcaclubracing.org (305/660-18 data sheet).
- Formula 2 and 3: formulascout.com (what the FIA wants from the next tyre supplier); pirelli.com (Formula 3's 16-inch tyres).
- Formula E: fiaformulae.com/en/news/431822.
- Drag racing: racegoodyear.com drag catalogue; nhra.com.

## Files

- `patches/r64_ty.js`: the module (constructions, treads, compounds, wheels, the catalogue `TY64_SER`; `ty64Comp`,
  `ty64K`, `ty64Step`, `ty64Report`; the picker `ty64Pick`, `ty64RubSel`, `ty64Rows`; the single-seater's boxes
  `fm64Boxes`, wheel contacts `fm64WheelBars`, torn suspension `fm64Torn`).
- `patches/r64.py`: the patch on round 63's builds (page, flexible ring, detailed wheels); `build64.sh`.
- `patches/r64_tr.py` and `patches/r64_i18n.js`: 131 texts in six languages.
- `harness/`: `ty64sheet.js`, `ty64heat.js`, `ty64treads.js`, `ws64.js`, `pics64.js`, `fm64wall.js`, `fm64game.js`;
  `fm62drive.js` (a lap on a catalogue tyre); `work/r64/tests/run.sh` runs the lot.
- `notes/tyres64_research.md`, `notes/tyres64_table.md`, `notes/stamps64.txt`, `notes/README64.md`.
