# Pinnace 20 · Round 413

[Compare 31 pairs](study.html) · [Play offline](Seed-Rally-86-413-Fleet-Solo.html) · [Earlier body study](../round321) · [Previous round](../round412)

The front and rear wheel openings now share their curves with the painted stripes and the fastener strips. Their different front and rear widths are retained. The shallow crown on the door windows continues into the quarterlights. A soft spoiler tapers over the rear corners and formed spring clips follow the bonnet.

![Pinnace 20 exterior and lamp details](details.jpg)

## Shape and references

The underlying reference is the 1979 Ford Escort Mk II RS1800 Group 4. The [FIA form 650](<https://historicdb.fia.com/sites/default/files/car_attachment/1601033401/homologation_form_number_650_group_4.pdf#page=1>) lists a 2,407 mm wheelbase, 3,978 mm length and widths of 1,664 mm at the front and 1,700 mm at the back. [Glass specification](<https://historicdb.fia.com/sites/default/files/car_attachment/1601033401/homologation_form_number_650_group_4.pdf#page=2>) and [four elevations](https://www.the-blueprints.com/vectordrawings/show/16343/ford_escort_mk_ii_rs1800/) inform the new outline. Compare the [rally](https://getoutlines.com/blueprints/16185/ford-e-escort-mk.ii-rs1800-rallye-coupe-blueprints) and [road drawing](https://getoutlines.com/blueprints/5972/1974-ford-escort-mk-ii-rs1800-sedan-blueprints).

The [1979 lamp carriers](<https://www.iconicauctioneers.com/1979-ford-ford-escort-mkii-rs1800-rec06315-2-1117>) and [front three-quarter](<https://supercarnostalgia.com/blog/one-to-buy-1980-british-championship-winning-rothmans-rally-team-ford-escort-mk2-rs1800-gr4>) show the stacked spot lamps, short bumper blades, horizontal grille and bolted wing extensions. The [rear view](<https://silodrome.com/ford-escort-mk-ii-rs1800/>) shows the spoiler and lamp position. The [front of the loose lamp](<https://motorsport-tools.com/product/ford-escort-mk2-rear-lamp-tail-light-cluster-no-lens-left-hand-near-side-166328>) and [three-socket housing](<https://www.grp4fabrications.com/rear-tail-lamp-left-side>) support the interpretation of a common rear position and brake compartment. A red reflector sits between the clear reversing section and the illuminated red section. Different rallies used different lamp arrangements.

In the [tyre sweep](wheels.csv) no tyre triangles intersected the shell across 80 static wheel poses. This check rotates the front tyres from −27° to 27° and samples vertical offsets of −60, 0, 50, 80 and 100 mm. It does not simulate suspension linkages or impacts.

The [projected area comparison](projection.csv) samples 256 orthographic views across 32 headings, two elevations and four mesh variants. The test uses a 320-pixel nominal car length, counts triangles from both sides and includes the glazing and lenses in each projection. Against the full mesh the road model lost a median 0.318% of filled pixels. The largest loss was 1.279% overall and 0.098% in the level side views. This test measures coverage. It cannot detect changes in reflections, shading or which part fills a pixel.

The [upper silhouette](profile.csv) was checked at 31 stations. The mean absolute difference from the calibrated image trace is 1.68 mm in model scale and the largest difference is 7 mm. The [calibration](profile.json) records how the photograph or drawing was scaled. These distances describe the game geometry. Lens curvature, panel depths and event-specific fittings are estimates from the available views. The comparison cannot establish factory tolerances or certify an exact competition chassis. The game retains original lettering and graphics.

## Fitting the lamps

| High-detail day and night checks | Before | After |
|---|---:|---:|
| Intersecting face pairs | 128 | 0 |
| Largest sampled rim distance | 3.300 mm | 0.180 mm |

The [aperture survey](coverage.csv) checks light faces against surrounding triangles. The revised high and very low detail models had 0 unbacked samples across 460,800 interior rays and the tested vertices. The [rim survey](edges.csv) checked 5,488 points across 32 lens observations. The largest gap along the [shortest mounting paths](mounts.csv) back to the body was 0.180 mm. Proximity is checked separately from panel ownership.

The indicator now illuminates around the corner. Its old static amber return and the redundant flat lens are gone. Four visible fasteners slightly increase the optically covered percentage. They sit on the face without crossing it. The shared red bulb uses the tail channel at running intensity, then brightens under braking. The clear lens has an independent source. Two paired stands support the night lights. The front indicators remain with the short bumper blades when the light bar is lost.

## Operation and cost

- [Optical surfaces](faces.csv) and [bulb positions](sources.csv) cover 72 source observations. The largest distance to a light's own cover triangle was 0.0002 mm.
- The [switch tests](switches.csv) exercised 78 states across six builds. The [damage tests](damage.csv) include 48 individual lamp failures. The [panel tests](travel.csv) cover 792 poses and [release tests](release.csv) cover 9 detachments. The [network checks](weather.csv) include 264 comparisons. The [replay checks](playback.csv) include 480 indicator ticks.
- The [surface audit](surfaces.csv) records skin, glass and shell topology. The [road meshes](budgets.csv) used 5,094 triangles and at most 4 draw calls across 192 headings in total. This is geometry cost for the vehicle. It does not measure frame rates on individual devices.
- The [mesh probe](inspect.js), [motion probe](probe.js) and [circuit checks](bench.js) run on the game.  The offline build reached the countdown and ran the instrument replay without a script error. The comparison loaded all 62 images at widths of 320, 360, 770 and 1,160 CSS pixels. Project verification passed 800 tests.
