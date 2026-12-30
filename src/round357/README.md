# Pavane 2S · Round 357

[Play Solo 357](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-357/src/round357/Seed-Rally-86-357-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-357/src/round357/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Hyundai Coupé RD · 1998–99 Evo 2 kit

This builds on [Round 297](../round297/README.md). The car retains its Pavane script, pennant, race identity and red, white and blue scheme. All the reference images stay at their sources.

### Which car

* [FIA A-5571](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) shows the 09/02 VK kit front and rear. See pages 77–88 for the two-litre engine, inlet, exhaust and body openings. The shell uses the 2,475 mm wheelbase and 973 / 892 mm overhangs. The upper and lower bonnet openings measure 640 × 50 and 500 × 60 mm with 375 mm between their leading edges. The main lower opening spans 638 mm.
* [The 1998 works car](https://www.flickr.com/photos/157325404@N07/50496039253), [the high side view](https://commons.wikimedia.org/wiki/File:Hyundai_Coupe_Kit_Car_Evo_2_(52343803806).jpg), [Sanremo](https://www.juwra.com/hyundai_coupe_evo2.html) and the [gravel front](https://tech-racingcars.wikidot.com/hyundai-coupe-rd-evo-2) show how the wider wings meet the glasshouse. The production cars in views 15–27 inform the shared glass, body lines, lights and closures. Their wings and valances differ. View 12 shows an earlier kit in flight and excludes hub and arch measurements.
* The [cage photos](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=22) and the [installation photograph](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=77) take precedence for the structure and powertrain. The [US competition interior](https://gemclassiccars.com/wp-content/uploads/2026/04/DSC_6835-scaled.jpg) and [earlier kit](https://mercadoracing.com/hyundai-coupe-kit-car-250-cv-evo-1-ad-365424) inform individual details. Switch labels, upholstery, wiring, hidden brackets and trim colours are interpretations. Surviving cars have different parts.

### Comparing the renders

The [same cameras](cameras.csv) and [941 annotated points](alignment.csv) are used for both rounds. The five lamp centres use the folded surfaces of the individual lens sections. The lower red point is halfway through the lower strip at mid-width. The earlier [housing check](housings.csv) used nearby mesh vertices instead, giving 15.59 → 9.96 px. Neither method supplies a tolerance in millimetres. The fit uses these same images, with uncertain recess depths, riding heights, partially hidden edges and perspective. The largest remaining point error in the section-based check is 45.24 px on the base of the rear glass in view 18.

| Source view | Points | 356 mean (px) | 357 mean (px) | 357 max (px) |
|---|---:|---:|---:|---:|
| [Night stage, number 32](https://live.staticflickr.com/65535/50496039253_ea039d12ce_b.jpg) | 34 | 14.61 | 9.69 | 24.58 |
| [High right quarter, number 30](https://upload.wikimedia.org/wikipedia/commons/e/e9/Hyundai_Coupe_Kit_Car_Evo_2_%2852343803806%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 45 | 15.93 | 9.24 | 29.41 |
| [Snow, number 27](https://cdn-cpfgb.nitrocdn.com/dRxFEBZBvMUrSIsoXplluqPbGwZVXSCF/assets/images/optimized/rev-02e03fe/dirtfish-editorial.s3-accelerate.amazonaws.com/2021/03/990211S-Eriksson-0262.jpg) | 43 | 21.59 | 12.44 | 33.08 |
| [Gravel, front](https://tech-racingcars.wdfiles.com/local--files/hyundai-coupe-rd-evo-2/hyundai_1.jpg) | 40 | 19.66 | 10.74 | 26.62 |
| [Sanremo, number 36](https://www.juwra.com/images/kuvitus/11_hyundai_coupe_e2.jpg) | 52 | 10.86 | 6.59 | 20.93 |
| [Red competition car, front](https://images.squarespace-cdn.com/content/v1/6474f719b363214dc56f0511/ff0041ec-d808-4158-b42c-fd5785e005d9/hyundai-hero.png) | 50 | 18.24 | 11.48 | 30.94 |
| [H5 MSD with auxiliary lights](https://live.staticflickr.com/65535/53537563657_74c474d975_b.jpg) | 43 | 16.80 | 11.15 | 41.18 |
| [Red competition car, right](https://c8.alamy.com/comp/HT38B5/1999-hyundai-coupe-network-q-a-mccrae-artist-unknown-HT38B5.jpg) | 48 | 14.47 | 9.75 | 23.12 |
| [Indoor display, left](https://cdn-fastly.autoguide.com/media/2024/06/01/20414/if-you-dont-know-about-hyundai-motorsport-gmbh-you-should.jpg?size=720x845&nocrop=1) | 43 | 12.22 | 8.40 | 22.89 |
| [Gravel, number 28](https://i.pinimg.com/736x/45/af/f7/45aff78ddd1223c2719c8d40cc494059.jpg) | 44 | 9.34 | 6.03 | 14.70 |
| [Circuit, number 20](https://i.pinimg.com/736x/75/05/80/750580429df317a97ba7e37157ea4168.jpg) | 48 | 11.05 | 7.56 | 23.28 |
| [Earlier kit on the jump, fixed landmarks only](https://pbs.twimg.com/media/FFtEKWFWQAwvoXe?format=webp&name=large) | 30 | 17.11 | 8.01 | 23.02 |
| [A-5571 09/02 VK, front](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) | 49 | 13.72 | 8.13 | 19.15 |
| [A-5571 09/02 VK, rear](https://historicdb.fia.com/sites/default/files/car_attachment/1601045401/homologation_form_number_5571_group_a.pdf#page=76) | 39 | 25.61 | 17.14 | 43.35 |
| [Production coupé, left profile](https://www.esquirekorea.co.kr/resources/online/online_image/2024/11/21/1d50d433-368d-4047-aec0-be9bad294745.jpg) | 26 | 12.80 | 6.94 | 18.27 |
| [Production coupé, right rear](https://cdn.caranddriving.com/f2/images/used/big/hycoupe2.jpg) | 29 | 12.77 | 7.05 | 21.10 |
| [White coupé, right rear](https://upload.wikimedia.org/wikipedia/commons/8/84/1998_Hyundai_Coupe_%28RD%29_FX_coupe_%282015-08-07%29_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 31 | 17.15 | 10.67 | 25.75 |
| [High rear three-quarter](https://d3hrnetf5izp16.cloudfront.net/original/4X/5/f/6/5f6c7baabbeaccd631e4298752934099856805d8.jpeg) | 31 | 18.95 | 13.09 | 45.24 |
| [Rear glass and deck](https://driveshare-assets.com/cars/1054661/legacy-1208633_800w.webp) | 18 | 33.50 | 12.90 | 32.56 |
| [Yellow coupé, lamp detail](https://static0.topspeedimages.com/wordpress/wp-content/uploads/2026/11/today1997_hyundai_tiburon_rear_close_up-1.jpg?w=1600&h=900&fit=crop) | 11 | 26.36 | 16.50 | 39.31 |
| [Blue coupé, rear](https://mblogthumb-phinf.pstatic.net/MjAyMDAzMjFfMjgg/MDAxNTg0NzkxMDM4NzU2.b2Y6OVnPRYQ82cPFGtyxY19hKQuCcJf6d2QP-LX20sEg.--9QfYH1cMdezs_aFC2N3VKnIY9sHWn5DKFREwAqb_Yg.JPEG.shaper5/SE-d356d6a0-5a4d-4585-8964-67ab6f6b69f0.jpg?type=w800) | 17 | 25.70 | 9.37 | 16.73 |
| [White coupé, left rear](https://i.pinimg.com/736x/e7/ff/bb/e7ffbbd2db6a1042913c2a3d83513f5e.jpg) | 32 | 12.85 | 9.00 | 19.95 |
| [Silver coupé, left rear](https://images.autouncle.com/de/car_images/7bd66d6c-fb43-421e-894b-1e9294f003d0_1998-hyundai-coupe-139.webp) | 27 | 11.28 | 9.84 | 32.97 |
| [Red coupé, left rear](https://upload.wikimedia.org/wikipedia/commons/7/7f/Hyundai_Coupe_rear_20071212.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 31 | 18.83 | 11.91 | 29.84 |
| [Blue coupé, right profile](https://bparts-eu.s3-eu-west-1.amazonaws.com/brands/car_pictures/183/1575/183_1575.jpg) | 22 | 11.23 | 6.96 | 13.88 |
| [Yellow coupé, left front](https://static0.topspeedimages.com/wordpress/wp-content/uploads/2026/11/1997_hyundai_tiburon_front-1.jpg?q=49&fit=crop&w=825&dpr=2) | 31 | 9.95 | 6.56 | 14.29 |
| [Blue coupé, low right front](https://images.contentstack.io/v3/assets/blt1bd0ccbd0b7d1870/bltc71d9d6fc308c423/68a5ae2984813b2d099ed936/3_1023c423d2bafd0-3139pre_a80aa12cad5cc62.jpg) | 27 | 13.10 | 7.00 | 19.55 |
| **All views** | 941 | 15.76 | 9.60 | 45.24 |

### Shape and assembly

* A longer door aperture meets a slimmer post and curved quarter light. The front and rear glass bow around the edge of the roof. The lower wing and its two shorter mounts follow the liftback.
* The nose has a curved headlamp seat and a separate stepped opening for the inset bonnet grille. Both rear lamps have a continuous red surround with separate reversing and indicator sectors inside. The [lamp check](lenses.csv) samples the shell at 4 mm intervals from three directions at each end, allowing 1.9 mm for the seal.
* The [door linings](cards.csv) and their fittings follow the two hinges, with [no detected crossing](cardcheck.csv) through the door skins. The four-lamp pod rises with the bonnet. [Initial motion](nightmotion.csv) and [full travel](nighttravel.csv) were retested with it fitted.
* A narrower upper cage and revised screen legs meet the scalloped dash. Twin ringed vents sit over the breaker panel and wired hand control. The silver shift knob and black shaft pivot in a pale bridge. The navigator has an independent recessed timer.
* A clamped hose feeds the rear plenum from the side airbox. The catch tank and filter clear the wheel return. The reservoir stays on its tower brace as the hose follows the upright. Dedicated stabiliser bushes tie to the rear carrier clear of the tank. The [first test](automatic.csv) found crossings at the automatic support posts in all 17 positions. The [revised support test](axles.csv) repeats those poses.
* Before this work, 5,304 of 5,376 fitted wheel poses at High produced intersections, including the front wheel boxes and tower castings. The new returns allow both steering lock and spring travel.

## Tyres and moving parts

The [mounted-wheel tests](mounted.csv) found no intersections in 22,656 samples. The fitted wheels use the game's road and gravel settings, including alignment and suspension travel. The additional stress test turns, compresses and spins the wheels independently. Each sample represents one wheel on one mesh. These are discrete tests. A damaged car or a position between samples can still produce contact.

To repeat the mounted-wheel tests from this checkout, run `sh sweep.sh ../../../index.html h 21` in [src/round346/audit](../round346/audit). Repeat with `l` and `v`. The [test notes](../round346/README.md#repeating-the-checks) list the tools.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 10,656 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 1,498 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 7 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 5,264–5,594 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 600 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.
