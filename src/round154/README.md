# 154 · Rally2 crash inspection

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Avocet 153](../round153/README.md) · [Siskin 152](../round152/README.md)

[Play Solo 154](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/impact-154/src/round154/Seed-Rally-86-154-Impact-Solo.html) · [Download the 12 paired views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/impact-154/src/round154/Seed-Rally-86-154-Impact-Views.html) · [Impact results](impact-tests.csv) · [34-car review](fleet-154.csv)

Open either downloaded file in your browser. In Solo, select **Rally2** and either **Avocet 16T** or **Siskin 16T**. Choose **Realistic** damage. In the viewer, drag the slider or press **B** to compare the two builds from the same angle.

## Inspection

A controlled front-left contact at a change in speed of 11 m/s and 34 kJ gave a 200 mm dent in both builds. The Avocet used to leave half the bumper on the car and break both lights. It now sheds the complete bumper and loses only the struck light. The lens, seal and mounting flange follow the same ribs as the nose deforms.

| Before · 153 | After · 154 |
|---|---|
| ![Avocet corner hit with part of the bumper left behind](before32-impact.jpg) | ![Same hit with the bumper removed as a unit](after32-impact.jpg) |
| ![Avocet bonnet lifts the lamps and the door carries the sill](before32-nose.jpg) | ![Lamps and sill stay on the shell](after32-nose.jpg) |
| ![Avocet sill and rear door overlap](before32-doors.jpg) | ![Avocet doors on separate hinges](after32-doors.jpg) |
| ![Siskin hatch takes the rear lamps, fuel filler and plate](before33-hatch.jpg) | ![Siskin hatch released with lamps and filler on the quarters](after33-hatch.jpg) |

The first row uses the game’s hit queue. The other rows use forced hinge poses to expose the joints. The cars are shown in studio lighting. Detached debris is counted separately and hidden in the pictures.

| Assembly | Avocet 16T | Siskin 16T |
|---|---|---|
| Hinged panels | Bonnet, hatch and four doors | Bonnet, hatch and two doors |
| Front and rear bumper | 3 front groups and 2 rear groups consolidated to one at each end | 2 front groups and 2 rear groups consolidated to one at each end |
| Rear plate | Hatch | Rear bumper |
| Fixed body parts | Headlight seats, outer tail lamps, arch outlets, sills and floor | Headlight seats, outer tail lamps, quarter number, fuel filler, sills and floor |
| Breakaway fittings | Both bumpers, wing, two mirrors, four flaps, roof scoop and exhaust | Same 11 fittings |

Both cars use the original collision hull and dent forces. A contact can tear a fitting away when it reaches the part’s bounds within the half-depth contour of the dent. This is a game approximation. The fender flares deform with the shell. The hinged skins and bumper returns are simplified surfaces without individual rigid-body colliders. A hard hit can still expose thin edges from inside.

The wing can break off independently while the hatch is shut. It moves with an opened hatch if still attached. The high stop lamp stays on the hatch rail and its wiring disconnects on release. Window rails, vents and numbers disappear when the corresponding pane shatters, including on an open door. Earlier default Rally2 saves map a lost section to the whole corresponding bumper.

## Checks

- [110 damage and restoration checks](impact-tests.csv) across both cars and day/high and night/very-low settings. These include 76 controlled contact cases, 34 hinge, glass or legacy save cases and a save and reload of every result. A fixed random draw of 0.41 makes breakaway outcomes reproducible. The tests use the damage pipeline directly, with no stage collision detection or debris flight simulation.
- [32 corresponding baseline checks](impact-before.csv) in Build 153. Positive light signs name the car’s left side, negative signs its right. The result column evaluates Build 154 expectations.
- [80 Rally2 geometry checks](rally2-mesh.csv) across four quality settings, day and night, and five wheel configurations. [136 fleet checks](fleet-mesh.csv) cover the 34 refined cars at high and very low quality. Each checks 32 road headings on undamaged cars. Open panels and flying debris add draw calls during a crash.
- Both Solo and the local online build reached a driving stage. All 67 repository tests passed. The compressed pages decompress to the same bytes as the root page.
- The [test runner](check-impact.py) uses Python Playwright with Chromium. Run `python check-impact.py` from this folder with the Solo file beside it.

## Earlier models

[Build 153](fleet-153.csv) and [Build 154](fleet-154.csv) include separate day and night rows. Only the two Rally2 cars changed. In 18 older models lifting the bonnet disables both main lights. A separate count finds 18 older cars with a split bumper. The groups overlap. Custom lamp arrangements and intentional multi-part mouldings need individual review before changing those cars.

| Class | Main lights on bonnet | Rear lights on hatch | Multiple groups at one end |
|---|---:|---:|---:|
| Group B | 2 of 8 | 5 of 8 | 2 of 8 |
| Group A | 0 of 8 | 5 of 8 | 0 of 8 |
| F2 | 8 of 8 | 7 of 8 | 8 of 8 |
| WRC | 8 of 8 | 4 of 8 | 8 of 8 |
| Rally2 in 154 | 0 of 2 | 0 of 2 | 0 of 2 |
