# Rhodon KX · Round 360

[Play Solo 360](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-360/src/round360/Seed-Rally-86-360-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-360/src/round360/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Nissan Almera GTi N15 Kit Car · 1998

This round builds on the [previous Rhodon](../round300/README.md). The target is the 1998 three-door kit in gravel trim. The number 24 car in Finland guides the white, blue and red layout. The lettering and shields belong to the game.

### Measuring the shell

The [base file](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=2) and [02/01 VK extension](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=53) give a 2,535 mm wheelbase and a 4,120 by 1,847 mm competition envelope. The [bumper and bonnet photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=60) show the two corner ducts, central bridge and extractor. The [side drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=62) identifies the revised arch openings. It omits some trim and wheel data.

The [number 24 side view](https://static.wixstatic.com/media/1b354b_ecbb30d987e7430e94bbe8781bea1a71~mv2.jpg/v1/fill/w_796%2Ch_388%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/1b354b_ecbb30d987e7430e94bbe8781bea1a71~mv2.jpg), [car on a crest](https://1.bp.blogspot.com/-Gl2L31SMfdc/UfvnjeNaLCI/AAAAAAAATk4/Iqkc1foXljo/s1600/%2B1998%2B%2BFINLANDIA%2B%2BM%2BHIGGINS-P%2BMILLS%2B%2BNISSAN%2BALMERA.jpg), [rear quarter](https://static.wixstatic.com/media/1b354b_3e43f9b24bd64e12bdb7f59f97b49370~mv2.jpg/v1/fill/w_868%2Ch_591%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/1b354b_3e43f9b24bd64e12bdb7f59f97b49370~mv2.jpg) and [period gallery](https://fail-auto.wixsite.com/website/post-1/almeraf2) help distinguish the competition panels from the [standard three-door](https://s.auto.drom.ru/i24218/c/photos/fullsize/nissan/almera/nissan_almera_789394.jpg). The [restored car](https://www.gotothegrid.com/storage/ads/Wn6iIAaRXVXXxlspk6ghTaMiIfcfqZ23WHnyL3u2-800.webp) has a different grille. Only the original slatted arrangement is modelled. Common window features on other variants constrain the glass. Ride height, lens distortion, reflections, foreshortening and differences between cars limit the comparison.

The same [cameras](cameras.csv) project corresponding [points on both builds](alignment.csv). The largest discrepancy is 30.15 pixels at the upper rear glass corner in view 18. Part of the surrounding roof is difficult to separate from the wing and seal in that photograph.

| Source view | Points | 359 mean (px) | 360 mean (px) | 360 max (px) |
|---|---:|---:|---:|---:|
| [Finland 1998, number 24](https://static.wixstatic.com/media/1b354b_ecbb30d987e7430e94bbe8781bea1a71~mv2.jpg/v1/fill/w_796%2Ch_388%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/1b354b_ecbb30d987e7430e94bbe8781bea1a71~mv2.jpg) | 31 | 9.71 | 5.20 | 14.76 |
| [FIA kit, front quarter](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=53) | 59 | 14.13 | 7.44 | 19.42 |
| [FIA kit, rear quarter](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=53) | 43 | 17.58 | 8.41 | 25.30 |
| [FIA kit, front bumper](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=60) | 42 | 19.56 | 9.02 | 24.04 |
| [FIA kit, rear bumper](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=60) | 23 | 22.76 | 7.98 | 22.92 |
| [FIA kit, extractor](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=60) | 8 | 15.85 | 11.86 | 20.31 |
| [FIA kit, body drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=62) | 8 | 14.03 | 11.40 | 24.60 |
| [Gravel crest, nose](https://1.bp.blogspot.com/-Gl2L31SMfdc/UfvnjeNaLCI/AAAAAAAATk4/Iqkc1foXljo/s1600/%2B1998%2B%2BFINLANDIA%2B%2BM%2BHIGGINS-P%2BMILLS%2B%2BNISSAN%2BALMERA.jpg) | 55 | 10.50 | 6.29 | 20.07 |
| [Number 7, right rear](https://static.wixstatic.com/media/1b354b_3e43f9b24bd64e12bdb7f59f97b49370~mv2.jpg/v1/fill/w_868%2Ch_591%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/1b354b_3e43f9b24bd64e12bdb7f59f97b49370~mv2.jpg) | 51 | 12.82 | 6.62 | 26.49 |
| [White and blue car, left rear](https://static.wixstatic.com/media/1b354b_7e2a04662f8a4ad3851416cce19c5492~mv2.jpg/v1/fill/w_750%2Ch_563%2Cal_c%2Cq_85%2Cenc_avif%2Cquality_auto/1b354b_7e2a04662f8a4ad3851416cce19c5492~mv2.jpg) | 39 | 15.50 | 7.74 | 28.87 |
| [Number 34, right side](https://www.mckleinimagedatabase.com/image/medium/188894/188894_981010Sanremo+Higgins+0618.jpg) | 45 | 9.34 | 5.91 | 19.09 |
| [R5 NME, front](https://live.staticflickr.com/65535/50496748986_af4f3ea857_b.jpg) | 46 | 14.09 | 8.11 | 25.40 |
| [On a crest, head on](https://wieck-nissanao-production.s3.amazonaws.com/photos/5bcd5317131d785133d612858384a5e24cd1b015/preview-768x432.jpg) | 55 | 8.73 | 6.30 | 18.74 |
| [Number 34, front left](https://i.pinimg.com/736x/93/91/7c/93917cf5821d70b2899f9deb9303cb09.jpg) | 60 | 9.66 | 6.36 | 25.92 |
| [Number 23, right rear](https://i.pinimg.com/736x/38/22/98/38229823f5892a42ac1b456363534049.jpg) | 28 | 11.08 | 5.70 | 13.89 |
| [Number 7, left side](https://live.staticflickr.com/5058/5465597713_2e3b455c0d_b.jpg) | 37 | 17.36 | 8.78 | 24.59 |
| [White and blue car, front right](https://tech-racingcars.wdfiles.com/local--files/nissan-almera-n15-kit-car/HlHJ1Pj.jpg) | 25 | 7.90 | 6.02 | 24.17 |
| [Number 35, rear right](https://i.pinimg.com/736x/89/04/9d/89049d8af02eb22e2b4719b7685f5e17.jpg) | 34 | 12.90 | 7.93 | 30.15 |
| [White car, head on](https://i.pinimg.com/564x/a7/63/f8/a763f8252ac616156647552a2e53e5d4.jpg) | 43 | 8.63 | 4.80 | 15.01 |
| [Ex-works car, left front](https://www.gotothegrid.com/storage/ads/Wn6iIAaRXVXXxlspk6ghTaMiIfcfqZ23WHnyL3u2-800.webp) | 46 | 12.59 | 8.87 | 29.22 |
| [Ex-works car, air intakes](https://www.gotothegrid.com/storage/ads/74nAWkqxtx9YIaPWZ3lzWXAmVfbHfYImpOTEeUiN-800.webp) | 44 | 17.54 | 8.63 | 26.43 |
| [Number 5, left side](https://live.staticflickr.com/3550/3409221121_6388baf171_b.jpg) | 28 | 8.84 | 5.95 | 26.93 |
| [Red car, front left](https://i.pinimg.com/474x/1b/40/1a/1b401a4bdb01b0114eda8a230fa0cac1.jpg) | 50 | 8.08 | 5.33 | 19.08 |
| [FIA base, front](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=1) | 33 | 9.18 | 5.50 | 22.59 |
| [FIA base, rear](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=1) | 36 | 13.53 | 6.68 | 22.74 |
| [Three-door, left profile](https://s.auto.drom.ru/i24218/c/photos/fullsize/nissan/almera/nissan_almera_789394.jpg) | 20 | 13.32 | 6.26 | 14.28 |
| [Three-door, right profile](https://assets.carandclassic.com/uploads/cars/nissan/C1984987/1998-nissan-almera-69354f9c0a62e.jpg?fit=fillmax&h=800&ixlib=php-4.1.0&q=85&w=800&s=8ad659ea02e6add4fafeb9bc38a4e043) | 18 | 13.54 | 7.46 | 22.08 |
| [Red car, front right](https://assets.carandclassic.com/uploads/cars/nissan/C2078875/1998-nissan-almera-6a1be62784024.jpg?fit=fillmax&h=800&ixlib=php-4.1.0&q=85&w=800&s=1f9590b1f05d8c90934d919a8625f316) | 20 | 16.88 | 8.80 | 21.12 |
| [Black car, front right](https://upload.wikimedia.org/wikipedia/commons/f/ff/1998_Nissan_Almera_2.0_GTi_JDM_front.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 22 | 11.43 | 5.96 | 21.34 |
| [Red car, left rear](https://upload.wikimedia.org/wikipedia/commons/0/08/Nissan_Almera_1999_Rear.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 33 | 17.28 | 8.15 | 17.30 |
| [Facelift, right corner](https://assets.carandclassic.com/uploads/cars/nissan/C1608476/1997-nissan-almera-20-gti-64ad048d5d688.jpg?fit=fillmax&h=800&ixlib=php-4.1.0&q=85&w=800&s=f878d22c9e99169c7bc8f81545f1f5f3) | 21 | 14.00 | 7.75 | 20.92 |
| [Front right on road](https://i.pinimg.com/736x/fe/d7/47/fed7475f9344334678a9a1d6fdf8051a.jpg) | 27 | 11.24 | 5.24 | 14.49 |
| [Front left on driveway](https://upload.wikimedia.org/wikipedia/commons/b/b8/Nissan_Almera_1999_Front.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 26 | 10.30 | 4.98 | 11.70 |
| [Rear view, backlight](https://img.ukcardata.co.uk/rs:fill:640:480:1/g:ce/q:60/f9/43/v1-168894301681-0/v1-168894301681-0-5.jpg) | 34 | 23.06 | 7.36 | 20.52 |
| [Front, from above](https://img.ukcardata.co.uk/rs:fill:480:320:1/g:ce/q:60/1c/4a/v1-336928950235-0/v1-336928950235-0-0.jpg) | 21 | 8.25 | 5.76 | 16.17 |
| [Right side and windscreen](https://media.fastestlaps.com/nissan-almera-gti.jpg?400x250m) | 20 | 11.13 | 6.96 | 16.76 |
| [Three-door, front left](https://assets.carandclassic.com/uploads/cars/nissan/C2257033/1996-nissan-almera-6b226c5fb6310.jpg?fit=fillmax&h=600&ixlib=php-4.1.0&q=85&w=800&s=ecb1fa5b72e6ec697fef6b6a76151f62) | 20 | 14.98 | 7.25 | 23.89 |
| [Black car, right side](https://media.carsandbids.com/cdn-cgi/image/width=542,quality=70/1477bbe21e8d6b5e719c7c3ccab577fd47dd8cc3/photos/exterior/9Az4wEEj-LnLjcZj/edit/XFVwe.jpg?t=176007082809) | 18 | 15.93 | 9.73 | 28.51 |
| [Facelift, head on](https://media.carsandbids.com/cdn-cgi/image/width=542,quality=70/1477bbe21e8d6b5e719c7c3ccab577fd47dd8cc3/photos/exterior/9Az4wEEj-EwwRSZM/edit/MlEZu.jpg?t=176007075340) | 22 | 12.70 | 6.42 | 10.73 |
| [Green car, left rear](https://i.pinimg.com/736x/c2/d9/55/c2d955a1817ce46e998e75764e6f89f4.jpg) | 43 | 15.90 | 7.06 | 23.69 |
| **All views** | 1334 | 13.08 | 7.02 | 30.15 |

### Opening panels and running gear

* The screen bows forward by 64 mm at the cowl. The tapered fixed side glass follows the rounded end of the roof. The new hatch carries the 1,000 by 170 mm wing, two stands and lock.
* The hatch cut slopes outwards by about 64 mm over the height of the lamps. Each side keeps the inside red lens on the moving panel. The reverse, turn and outboard stop sections stay on the body. The [lens check](lenses.csv) tests for sheet metal covering the lights in straight, 38° and 68° views.
* The [crew area](https://www.gotothegrid.com/storage/ads/5vcrZJn7eACUQTkE1ulIFlk75F3nAinyFdUU784B-800.webp) has a digital dash, vertical outer registers, pilot lights above the switch panel and shaded twin trip readouts. The door cards carry the releases and retained map pockets. The hoop, padded side bars and ties into the front strut tops follow the [cage attachment drawings](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=88).
* The [engine bay](https://www.gotothegrid.com/storage/ads/HUQ9oTofR0WTgh3Bgw2aVjlXfOCWpY8Wk7V9aGuf-800.webp) guides the blue expansion tank, induction elbow, airbox and rear collector. The collector pipes pass under raised crossmembers above the shield. The [type B rear beam](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5570_group_a.pdf#page=77) works with a lateral rocker, a pair of links, trailing arms and two upper shock seats. The cell and both straps sit aft of its travel. Unseen housings, fasteners, hoses and bracket sections remain estimates.
* In the previous High mesh, 5,194 of 5,376 fitted wheel poses met the wheel housing, liners or other components. The checks below cover both fitted and extended steering positions, the suspension, the opening panels and damage recovery.

## Tyres and moving parts

The [mounted-wheel tests](mounted.csv) found no intersections in 22,656 samples. The fitted wheels use the game's road and gravel settings, including alignment and suspension travel. The additional stress test turns, compresses and spins the wheels independently. Each sample represents one wheel on one mesh. These are discrete tests. A damaged car or a position between samples can still produce contact.

To repeat the mounted-wheel tests from this checkout, run `sh sweep.sh ../../../index.html h 24` in [src/round346/audit](../round346/audit). Repeat with `l` and `v`. The [test notes](../round346/README.md#repeating-the-checks) list the tools.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 11,070 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 1,458 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 7 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 4,996–5,594 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 600 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.
