# Pipit and Ouzel · Round 377

[Download the 3D axle viewer](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-377/src/round377/travel.html) · [30 paired stills](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-377/src/round377/study.html) · [Drive offline](Seed-Rally-86-377-Fleet-Solo.html) · [Previous round](../round376/)

![Pipit rear suspension with movable wheel and selectable parts](details.jpg)

Move the slider to full droop, select **Toe link**, then switch rounds. The black boot and the upright move inboard as the lower arms swing down. The thin rod joining the upright to the rear crossmember should keep the length set in the workshop.

| Car | Part | Round 376 range (mm) | Round 377 (mm) |
|---|---|---:|---:|
| Pipit 16T | Toe rod | 454.93–471.00 | 455.36 |
| | Leading leg | 478.79–506.08 | 479.37 |
| | Trailing leg | 475.11–502.61 | 475.70 |
| Ouzel 16T | Toe rod | 465.19–482.21 | 465.42 |
| | Leading leg | 485.78–511.14 | 486.15 |
| | Trailing leg | 479.32–505.00 | 479.69 |

The [bench measurements](bench.csv) use the neutral display alignment. Each axle has 25 positions at 10 mm intervals from −140 to +100 mm. The viewer displays those positions directly, with a coordinate step of 1/28 mm. Numeric readings use the original game buffers. The body, wheels, prop shaft and fixed inner wing are hidden to expose the links. The viewer includes its renderer and assets and needs WebGL and browser decompression for 3D. The still comparison works without those features.

### Fitting the assemblies

The [Pipit service photograph](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_010.jpeg) and [rear caliper listing](https://lancia-corsehf.com/en/f41-rear-caliper/12156-f41-rear-caliper.html) show the strut and the brake ahead of the axle. The Ouzel uses a trailing caliper, with [left](https://racemarket.net/oc-content/uploads/58/76883.jpg) and [right](https://racemarket.net/oc-content/uploads/58/76884.jpg) service views and the [technical specification](https://www.m-sport.co.uk/_files/ugd/89553f_621ede2335ac4c48a5cb1abb1f96d215.pdf). See the [Pipit](../round375/) and [Ouzel](../round376/) body and mechanical studies for photo measurements. Exact hard points, link lengths and hose routing are estimates. All dimensions here describe the game models.

* Both lower legs meet at one ball joint. That joint turns about the line through the two inner pivots. The wheel then turns about the ball joint to satisfy the fitted toe rod. A change of setup refits these lengths at the original wheel centres. Both sides keep the selected camber. The same geometry runs on the inspection stand, in the stage and in replay.
* The rear anti-roll levers start at a different angle to accommodate the longer drop links. The brake hose leaves the caliper towards the inner wing. The reservoir line runs from the bottle to its own clip. The short sections move with the strut, while the free loops bend. The Ouzel rear cooling hose also has a revised bend to keep its ribs clear.
* The new reservoir hose uses eight shared six-sided rings per side. The moving suspension mesh loses 240 vertices and 24 triangles per car. Pipit now has 17,194 vertices and 11,412 triangles in that mesh. Ouzel has 17,914 vertices and 11,844 triangles. The links and both hoses use the original draw calls. The comparison assets stay outside the playable game.

### Checks and limits

| Evidence | Result |
|---|---|
| [Fitted lengths](paths.csv) | 4,456 individual rear-wheel poses, including additional rebound and setup extremes. Maximum rigid span variation below 0.00013 mm, measured line variation below 0.00021 mm, joint mismatch below 0.00009 mm |
| [Component contacts](contacts.csv) | 26,736 additional high-detail comparisons of rims and treads at three rotation angles. No wheel contacts with the suspension or chassis. Brake contacts were at the Ouzel stud flange. The table includes the expected subframe, damper, bearing, hose and hub interfaces |
| [Wheel clearance](corners.csv) | 45,312 static and running positions across high, low and very low detail. No body crossings detected. The lowest detail has fewer wheel variants |
| [Impact and repair](repair.csv) | 48 rear-corner cases across three detail levels and four setups. Bent alignment survives replay. A lost wheel releases once, stays off through a tyre refit, and returns with residual damage on a field repair. Full repair returned to the starting pose over 19 cycles |
| [Detailed measurements](measurements.zip) | Per-pose linkage, contact, brake and wheel tables. Stock uses the inspection rig. Four stage setups cover gravel, tarmac, snow and winter. Cases e0–e7 combine the two limits for toe, camber and rear ride height |

The stage checks step through the stroke at 4 mm intervals, with endpoint and extra samples. The eight limit cases use the bits of the case number, from low to high, to select toe (−0.8° or +0.8°), camber (+0.5° or −4°) and height (−65 or +45 mm). The table includes 4,408 in-stroke poses and 48 extra poses. The contact probe checks the moving pieces against the fixed structure, the selected hub and brake pieces, and the neighbours of the modified links and reservoir. It does not test every possible impact or simultaneous steering and damage state.

The driving forces and setup tables stay unchanged. With the four recommended setups, the rendered toe differed from the linear simulation input by at most 0.032° before the visual wheel stop, and 0.380° including the stop. At the eight setup extremes those figures were 0.268° and 0.493°. The model limits hub height to clear the body while the simulated spring can compress further. In the neutral bench view the input angle is always zero, so the change in angle is visible directly. The measured consistency of a fitted linkage is separate from the uncertainty in its real mounting locations.

The [mesh capture](sweep.js) and [damage exercise](recovery.js) run inside the game test harness. [Motion capture](motion.js) supplies the rotating comparison. The automated [linkage tests](../../tests/kit293.test.cjs) cover the fixed pivots, hub position, repeated updates, bent alignment, replay and repair.
