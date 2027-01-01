# Tartane 16V · Round 412

[Compare 32 pairs](study.html) · [Play offline](Seed-Rally-86-412-Fleet-Solo.html) · [Earlier body study](../round320) · [Previous round](../round411)

This pass follows the 1980 Group 4 saloon. The wheel openings turn under at the lip and blend into the shoulder through extra cross sections. The rear pillars carry ribbed vents and a recessed circular detail. Spring clips replace the four solid bonnet catches. Ten close grille slats run behind the four round lamps.

![Tartane 16V exterior and lamp details](details.jpg)

## Shape and references

The 1980 Fiat 131 Abarth Rally Group 4 is the reference. The [FIA sheet 647](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_647_group_4.pdf#page=2>) gives a 2,490 mm wheelbase, 1,460 mm tracks and a 4,181 × 1,720 × 1,360 mm envelope. The [four-view drawing](<https://getoutlines.com/blueprints/car/fiat/fiat-131-abarth.gif>) provides the side outline.

The [1980 competition car](<https://copleymotorcars.com/showroom/1980-fiat-131-abarth-rally/>) shows the grille, two diameters of headlamp, white indicator surrounds and lower lamp spacing. The [earlier works car](<https://www.broadarrowauctions.com/vehicles/ql26_r0038/1978-fiat-131-abarth-supermirafiori-group-4-works-rally>) gives another view down the rear wings and across the arch lips. The [pillar close-up](<https://www.euroclassixcars.com/products/1978-fiat-131-abarth-replica-ecc-209>) is from a replica, used for the rib and insert shape only. The [loose rear lamp](<https://www.ebay.com/itm/324747128409>) shows the four fixings, reflector inset and chamber order. The [upper-body study](../round320/profile.json) supplies the measured station targets.

The [tyre sweep](wheels.csv) checks the high-detail tyres against the shell at 80 poses. The front wheels use seven yaw angles from −27° to 27° and the rear wheels stay straight. All four wheels were translated vertically at −60, 0, 50, 80 and 100 mm. No tyre triangle crossed the shell. This geometric sweep does not reproduce suspension kinematics.

The [upper silhouette](profile.csv) was checked at 29 stations. The mean absolute difference from the calibrated image trace is 1.76 mm in model scale and the largest difference is 6 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 380 | 0 |
| Largest sampled rim distance | 3.000 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 582,400 interior rays and the tested vertices. The [rim survey](edges.csv) checked 8,768 points across 52 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.175 mm. Proximity is checked separately from panel ownership.

Each headlamp has a shallow bowl, a convex lens with a separate rim and three adjusters. The round front indicators sit in painted trays. The fog lamp support now stops behind the glass. The optional driving lamps sit closer together and clear the fog lamp rims. A raised divider separates the two rear mouldings. The small red inset is passive. Reverse, braking, tail and turn inputs use separate portions of the cover. Four fixing heads per cluster account for slight optical occlusion.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 114 source observations. The largest distance to a light's own cover triangle was 0.0002 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 78 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 64 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
