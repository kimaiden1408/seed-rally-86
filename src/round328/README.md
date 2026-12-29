# Yawl 20T · Round 328

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-328-Fleet-Solo.html) · [Opened panels](open.jpg) · [Previous round](../round327)

![Body, crew and mechanical details](details.jpg)

This build follows the 1978 99 Turbo three-door Combi Coupé in Group 4 preparation. The steeply bowed screen wraps into slender pillars. The rear glass, raised rubber lip and lettering now share a longer liftgate, with a separate latch and light panel below. The curved wing stripes frame the extraction slots. Round lamp buckets, two-tone indicators, open eight-spoke wheels and the two or four driving lamps take cues from period rally cars. The name, sailing emblem and competition graphics are original to the game.

The cabin has a three-spoke wheel with a six-bolt centre, veneered switch panel, raised boost instrument, trip computer and exposed relay bank. The yellow needles move independently. The fuel needle has a fixed reading because the game does not simulate fuel use. The manual pedal set includes drilled brake and clutch faces and a ribbed accelerator. The caged rear compartment carries one spare, a centre clamp and a strapped bag.

The inclined turbo four sits over a separately modelled gearbox. The clutch faces forward. Its primary drive, ribbed case, selector, differential, sump guard and exhaust have separate geometry. The double wishbones swing in recesses below the front spring pans. A step in the rear floor provides room for the beam, coil seats and Panhard anchor. The anchor has its own bolted bracket.

## Sources and scale

- [FIA form 652](<https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_652_group_4.pdf>) · pages 1, 2, 5, 6, 8, 13, 15, 20 and 21. Wheelbase 2,473 mm, overall length 4,530 mm, tracks 1,410 and 1,430 mm, front and rear widths 1,650 and 1,690 mm. Page 5 supplies the four ratios and final drive.
- [Turbo side drawing](<https://getoutlines.com/blueprints/car/saab/saab-99-turbo.gif>) · [Other elevations](<https://www.the-blueprints.com/modules/vectordrawings/preview-wm/1978_saab_99_turbo.jpg>) · [Rally front](<https://i.pinimg.com/originals/d8/fd/3a/d8fd3ad37220db8a21cb0ccd5d0b0349.jpg>) · [Rear quarter](<https://i.pinimg.com/originals/b4/ac/df/b4acdf735c11dd9830afba0db749fe77.jpg>) · [Competition body](<https://www.kolesa.ru/uploads/bnnews/2014/12/18/61017bfbed8d4bb6cce0253d8a00ddb0.jpg>) · [Open bonnet](<https://upload.wikimedia.org/wikipedia/commons/e/ea/Saab_99_Turbo_Rally.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original>).
- [Cockpit](<https://upload.wikimedia.org/wikipedia/commons/8/85/Saab_99_Turbo_Rally_2008-05-20_001.jpg>) · [Period instruments](<https://upload.wikimedia.org/wikipedia/commons/d/da/Saab_99_instrument_cluster.jpg>) · [Engine room](<https://i0.wp.com/www.saabplanet.com/wp-content/uploads/engine-saab-99-trubo.jpg?resize=900%2C600&ssl=1>) · [Cutaway](<http://ranwhenparkeddotnet.files.wordpress.com/2011/01/rwp_saab_turbo_engine.jpg>) · [Gearbox](<http://saabisti.fi/wp-content/uploads/2019/04/saab-99-turbo-gear-box.jpg>) · [Front suspension](<http://saabisti.fi/wp-content/uploads/2019/01/front-suspension.jpg>) · [Rear spring](<http://saabisti.fi/wp-content/uploads/2019/01/new-disk-brakes.jpg>) · [Rear links](<http://saabisti.fi/wp-content/uploads/2019/01/rear-suspension-saab-99-turbo.jpg>).
- The calibrated [side profile](profile.json) compares 53 points above the axle baseline. The mean absolute difference fell from 48.85 to 1.38 mm and the largest difference from 193 to 5 mm. This measures agreement with a scaled drawing. It cannot establish physical accuracy to that tolerance. The photos include production and restored cars. The arch lips allow full simulated bump travel. Hidden brackets, the spare location and service fittings are estimates.

## Verification

- The combined shell and glazing have 7,756 triangles. The checks found no open edges, inconsistent winding or self-intersections. [Sixteen pane checks](panes.csv) verified glass ownership and breakage. [Eight sweeps](glazing.csv) sampled both wipers with a 12 mm margin.
- The minimum sampled [tyre clearance](wells.csv) changed from -39.7 to +8.9 mm. All [864 complete wheel poses](wheeltravel.csv) and [168 cover positions](travel.csv) cleared the tested parts. The [17 suspension checks](axles.csv) include the underside of the closed shell as well as the front and rear body fittings.
- Both quality levels passed [35 mechanical poses](mechanisms.csv) each. [Ten cockpit configurations](instruments.csv) include optional instruments on the curved pillar. [Twenty panel and impact checks](impact.csv) cover moving panels, broken lamps and detached fittings. These are sampled tests of the damage system.
- All four road variants used four draw calls and at most 5,094 triangles in the vehicle mesh audit. The close camera and inspection views use higher detail. The full project suite passed 529 tests.
