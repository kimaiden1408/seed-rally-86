# Ouzel 16T · Round 376

[Play Solo 376](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-376/src/round376/Seed-Rally-86-376-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-376/src/round376/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg) · [Inspect the landmarks](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-376/src/round376/landmarks.html)

Download an HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Ford Fiesta R5 MkII and Fiesta Rally2

This pass refines the Ouzel 16T from [Round 375](../round375/). The three-door competition car first appeared in [Round 316](../round316/). The playable model retains the Ouzel name, original insignia and blue livery. The manufacturer and team names below identify reference material.

### Which car the model represents

The [2019 technical sheet](https://www.m-sport.co.uk/_files/ugd/89553f_621ede2335ac4c48a5cb1abb1f96d215.pdf) gives a 4,065 mm length, 1,820 mm width, five-speed sequential gearbox, 80 litre tank, four-piston calipers and front and rear struts. The [A-5775 entry on page 5](https://www.omae-epa.gr/images/documents/2022/Tech_List_SPECS_Popular_A_N_R_Rally_2022.pdf#page=5) gives the 2,493 mm wheelbase. The body uses those three dimensions. The track, tower locations, unladen height, spring rates and packaging behind the panels include estimates.

The shape combines the [early shell](https://www.wrcwings.tech/2019/07/10/aerodynamics-of-the-new-ford-fiesta-r5-mk2/) with the [2022 rear wing](https://www.wrcwings.tech/2022/07/25/upgraded-aero-package-for-the-ford-fiesta-rally2/) and [later cooling layout](https://www.wrcwings.tech/2023/12/04/the-keys-to-success-of-the-revamped-ford-fiesta-rally2/). The left-hand-drive interior follows [chassis 138](https://candmmotorsport.com/stock/ford-fiesta-rally2-chassis-138/) and [chassis 32](https://candmmotorsport.com/stock/ford-fiesta-rally2-chassis-32/). [Chassis 84](https://candmmotorsport.com/stock/ford-fiesta-rally-2-rhd-chassis-84/) shows a right-hand-drive layout. Equipment varies with team, year and surface.

### Where to look

* The [open-panel comparison](open.jpg) shows the long doors and narrow rear opening. Follow the curved screen, small sliding vents, tapered rear quarters and raised lip above the tailgate. Separate lenses span the gate joint. Look behind the grille for the two coolers, front beam and duct openings.
* The driver looks through a three-spoke wheel at a hooded display and warning strip. The sequential lever operates through a slotted guide. Each pedal has a separate pivot. The moulded door interiors taper under the window frames. The harnesses wrap around the transverse tube, and the two upper braces meet the forward shoulders of the rear damper towers.
* The [service views](service.jpg) show the transverse engine, accessory drive, intake, charge pipe, upper cooling circuit and spare. The propeller shaft runs under the centre tunnel. The exhaust bends over the rear shaft to an offset tailpipe. The [service contact table](service_pairs.csv) records 116 touching component pairs out of 2,850, including mating castings, hose connections and brackets. It lists triangle intersections, even where parts are meant to touch.

### Photo and drawing comparison

[Download the interactive landmark viewer](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-376/src/round376/landmarks.html) and open it in a browser. Both game renders use the same camera. Select a ring to inspect the two distances. Zoom centres the view on the reference point. The source button opens the original outside the game. The [printable sample](checks.jpg) shows ten views. The tables include the [camera matrices](cameras.csv), [point coordinates](alignment.csv) and [component groups](observations.csv).

The comparison uses seven views from two road-car drawings and 136 photographs. The drawings establish proportions. Wider arches, bumpers, cooling openings, competition glazing, ride heights and wing details come from the photographs. Camera positions and hand-picked points depend on visible features. Some images also guided the fitting, so the results describe agreement with these views. They cannot establish production tolerances.

| Measurement | Shared points | Round 375 mean (px) | Round 376 mean (px) |
|---|---:|---:|---:|
| All views | 13,340 | 26.16 | 11.59 |
| Road drawings | 320 | 16.64 | 8.72 |
| Exterior features in photographs | 12,062 | 24.36 | 10.64 |
| Pillars and glazing | 1,089 | 24.14 | 10.97 |
| Headlights | 1,371 | 30.07 | 10.16 |
| Rear lights | 460 | 32.41 | 9.98 |
| Engine bay | 536 | 65.24 | 29.58 |
| Boot and rear shell | 70 | 56.67 | 14.79 |
| Exposed hubs | 29 | 91.00 | 13.96 |
| Wheel centres in photographs | 171 | 14.98 | 16.51 |

The median shared distance fell from 18.05 to 8.44 pixels. Another 381 observations have a current position only. The largest shared error is 148.51 pixels at the radiator connection in view 124. Wheel centres regressed. The new centre lies deeper in the wheel. Measuring at the [outer lip](hubs.csv) instead gives 14.97 and 14.87 pixels across the same 171 observations. The comparison above keeps the actual centre measurement. Surface setup, steering, suspension travel, lens distortion, hidden features and differences between cars influence the errors.

<details>
<summary>Sources and distances for all 143 camera views</summary>

| Source view | Points | 375 mean (px) | 376 mean (px) | 376 max (px) |
|---|---:|---:|---:|---:|
| [Three-door drawing, left side](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_ford_fiesta_st_3-door.jpg) | 55 | 20.91 | 11.94 | 46.22 |
| [Three-door drawing, front](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_ford_fiesta_st_3-door.jpg) | 38 | 12.20 | 5.24 | 13.42 |
| [Three-door drawing, rear](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_ford_fiesta_st_3-door.jpg) | 38 | 14.56 | 6.46 | 21.13 |
| [Three-door drawing, plan](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2018_ford_fiesta_st_3-door.jpg) | 76 | 21.30 | 11.58 | 38.56 |
| [Production outline, right side](https://getoutlines.com/vectors/car/ford/large/Ford-Fiesta-7-Gen-Mk-VII-3-door-2017-blueprint-large.png) | 41 | 19.65 | 10.75 | 24.04 |
| [Production outline, front](https://getoutlines.com/vectors/car/ford/large/Ford-Fiesta-7-Gen-Mk-VII-3-door-2017-blueprint-large.png) | 36 | 8.82 | 5.57 | 18.17 |
| [Production outline, rear](https://getoutlines.com/vectors/car/ford/large/Ford-Fiesta-7-Gen-Mk-VII-3-door-2017-blueprint-large.png) | 36 | 11.52 | 4.69 | 18.33 |
| [Studio, right front with lamps lit](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxvLxq48IH3HWaC6ebSsX6RJFjHeZxz2xN3jlhTl0aFkzdG0qDWO08uzz4NAC5n-gO-D6Xf0Hfvc0fmyhlIvP1kX92pQ2acpjDEScG61-SJKwmiMBWHVtthGDcUTJG-zRFGzsnFj-laejTLnHsokZimdfkcwkQYQ1hK76NOLPM4NO5_7pzV6LLRyCxYA/s2048/325515186_1189641305005169_3153481052550376505_n.png) | 115 | 14.56 | 8.16 | 36.88 |
| [Studio, left front with lamps lit](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjxvLxq48IH3HWaC6ebSsX6RJFjHeZxz2xN3jlhTl0aFkzdG0qDWO08uzz4NAC5n-gO-D6Xf0Hfvc0fmyhlIvP1kX92pQ2acpjDEScG61-SJKwmiMBWHVtthGDcUTJG-zRFGzsnFj-laejTLnHsokZimdfkcwkQYQ1hK76NOLPM4NO5_7pzV6LLRyCxYA/s2048/325515186_1189641305005169_3153481052550376505_n.png) | 116 | 13.90 | 7.40 | 30.99 |
| [Studio, door and front wheel](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiYLnGYTgW-DRLYXUVS5wpiA6NWlr8OrDhPdWzZFi9w8XnfxmXGE7IJgHZuOLbvQFynIXO3A-8wBRcbKmYnjpMSCQhPuZ8SeT1lO3i3T-Ii1kNM0WyCvwf9O_-5Z1-Sx8H3saDqMvHIHWk3PESHMTKCp6hyJcZ3a4NEW2u0MGfmq2kfwesO23k24jgk2A/s2048/323956022_6318990421463302_8390585627586953918_n.png) | 48 | 24.31 | 13.77 | 61.54 |
| [Studio, rear window and wing](https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgwpcej-uZn5xYx9xBsGrAXg53DUe4JF8j7l5mZIlwUdqsV48L9521hpf_g3noAQcMYiZY4ad-8BKY6Eig_-hnjs4thIvUW3ensP_QH_ju4CdsK63lJTSBf8a_PtsnNj90cHgjiDKiiV-yjhnvmWv3_pVIPPZioRKfC52NbKnqfsqKQoJEKezQAbaKnow/s2048/323531295_1296194421237220_6690143798876393942_n.png) | 28 | 70.75 | 31.88 | 111.58 |
| [White and red, left front](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.32-1536x1157.jpeg) | 154 | 21.76 | 12.92 | 68.22 |
| [White and red, head-on](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.32-1-1536x1157.jpeg) | 116 | 24.63 | 10.07 | 43.27 |
| [White and red, right front](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.33-1536x1157.jpeg) | 146 | 25.36 | 14.08 | 84.90 |
| [White and red, right profile](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.33-1-1536x1157.jpeg) | 130 | 26.24 | 11.83 | 52.93 |
| [White and red, right rear](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-8-1536x1157.jpeg) | 124 | 43.75 | 20.39 | 100.51 |
| [White and red, tailgate](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-9-1536x1157.jpeg) | 96 | 38.39 | 12.77 | 46.77 |
| [White and red, left rear](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.37-1536x1157.jpeg) | 133 | 40.51 | 19.25 | 88.90 |
| [White and red, left profile](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.35-2-1536x1157.jpeg) | 136 | 23.43 | 10.89 | 35.63 |
| [Wing pedestal and endplate](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-1-1536x1157.jpeg) | 23 | 131.25 | 21.87 | 55.51 |
| [Door mirror from the rear](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-2-1536x1157.jpeg) | 23 | 52.93 | 31.15 | 76.89 |
| [Roof scoop and top of glass](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-1536x1157.jpeg) | 11 | 56.33 | 16.21 | 66.81 |
| [Blue car, left front](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0015-1536x1152.jpg) | 153 | 22.43 | 11.49 | 42.35 |
| [Blue car, head-on](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0022-1536x1152.jpg) | 115 | 30.64 | 10.51 | 33.40 |
| [Blue car, right front](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0004-1536x1152.jpg) | 146 | 23.33 | 10.88 | 49.82 |
| [Blue car, right profile](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0003-1536x1152.jpg) | 127 | 23.16 | 11.71 | 58.27 |
| [Blue car, rear](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0007-1536x1152.jpg) | 88 | 37.97 | 12.33 | 44.03 |
| [Blue car, left rear](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0017-1536x1152.jpg) | 120 | 37.55 | 16.23 | 68.99 |
| [Blue car, left profile](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0024-1536x1152.jpg) | 128 | 24.46 | 11.62 | 40.73 |
| [Blue car, low left front](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0025-1536x1152.jpg) | 122 | 24.69 | 12.18 | 66.87 |
| [Wing vanes and lip](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0001-1536x1152.jpg) | 23 | 136.76 | 27.73 | 75.98 |
| [Mirror case from above](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0005-1536x1152.jpg) | 19 | 118.06 | 43.95 | 94.88 |
| [Black and blue, left front](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7926-1536x1152.jpeg) | 146 | 22.33 | 11.29 | 35.73 |
| [Black and blue, head-on](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7928-1536x1152.jpeg) | 115 | 28.28 | 10.74 | 33.61 |
| [Black and blue, right side](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7931-1536x1152.jpeg) | 128 | 23.53 | 12.45 | 43.94 |
| [Black and blue, left side](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7934-1536x1152.jpeg) | 107 | 28.79 | 13.60 | 52.39 |
| [Black and blue, right rear](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7932-1536x1152.jpeg) | 133 | 36.89 | 16.33 | 72.70 |
| [Black and blue, rear](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7933-1536x1152.jpeg) | 92 | 39.05 | 12.91 | 52.19 |
| [Black and blue, left rear](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7935-1536x1152.jpeg) | 132 | 38.35 | 16.64 | 74.20 |
| [Black and blue, front corner](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7937-1536x1152.jpeg) | 125 | 26.99 | 13.59 | 46.82 |
| [Mirror head and foot](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7939-1536x1152.jpeg) | 32 | 64.17 | 23.59 | 67.30 |
| [Gravel wheels, low right front](https://racemarket.net/oc-content/uploads/47/47068.jpg) | 105 | 23.51 | 10.90 | 37.84 |
| [Gravel wheels, right side](https://racemarket.net/oc-content/uploads/47/47069.jpg) | 92 | 19.01 | 10.09 | 42.27 |
| [Gravel wheels, right front](https://racemarket.net/oc-content/uploads/47/47070.jpg) | 101 | 17.38 | 8.53 | 30.79 |
| [Gravel wheels, bonnet and grille](https://racemarket.net/oc-content/uploads/47/47071.jpg) | 106 | 23.40 | 12.52 | 37.14 |
| [Gravel wheels, high front](https://racemarket.net/oc-content/uploads/47/47072.jpg) | 82 | 33.21 | 12.01 | 42.73 |
| [High view down the left side](https://racemarket.net/oc-content/uploads/47/47073.jpg) | 106 | 24.03 | 12.17 | 45.87 |
| [Gravel wheels, straight rear](https://racemarket.net/oc-content/uploads/47/47074.jpg) | 74 | 32.04 | 11.24 | 31.56 |
| [Gravel wheels, low right rear](https://racemarket.net/oc-content/uploads/47/47075.jpg) | 89 | 26.75 | 12.56 | 43.44 |
| [Left roof edge at speed](https://racemarket.net/oc-content/uploads/58/76881.jpg) | 90 | 25.65 | 11.29 | 48.78 |
| [Right side over unloaded hubs](https://racemarket.net/oc-content/uploads/58/76882.jpg) | 72 | 22.71 | 9.50 | 25.38 |
| [Front in flight](https://racemarket.net/oc-content/uploads/58/76886.jpg) | 119 | 19.86 | 8.55 | 37.62 |
| [Front without the cover](https://racemarket.net/oc-content/uploads/58/76887.jpg) | 92 | 12.38 | 6.49 | 19.50 |
| [Hatch and left flank at speed](https://racemarket.net/oc-content/uploads/58/76888.jpg) | 138 | 22.63 | 10.24 | 33.27 |
| [Front on gravel under roll](https://racemarket.net/oc-content/uploads/59/99889.jpg) | 135 | 20.19 | 10.27 | 43.08 |
| [Early car, straight rear](https://www.wrcwings.tech/wp-content/uploads/2019/07/Eric-by-Tapio-Lehtonen-01.jpg) | 90 | 20.72 | 9.33 | 26.13 |
| [Test car, left side](https://www.wrcwings.tech/wp-content/uploads/2019/07/Test_Days_Camilli_Fiesta_R5_May20th08.jpg) | 75 | 17.73 | 7.36 | 28.75 |
| [Test car, right side](https://www.wrcwings.tech/wp-content/uploads/2019/07/testing-Fiesta-R5-new.jpg) | 85 | 16.54 | 7.28 | 30.84 |
| [Updated front and roof scoop](https://www.wrcwings.tech/wp-content/uploads/2023/12/Fourmaux-CER23-05-named-scaled.jpg) | 146 | 18.22 | 8.03 | 28.29 |
| [High view of scoop and bonnet](https://www.wrcwings.tech/wp-content/uploads/2023/12/Fourmaux-MC23-named-scaled.jpg) | 154 | 20.34 | 9.29 | 38.66 |
| [Updated grille with dust plume](https://www.wrcwings.tech/wp-content/uploads/2023/12/06_2023_WRCItaly__422detail-scaled.jpg) | 172 | 17.01 | 8.11 | 38.62 |
| [Updated cooling inlets at speed](https://www.wrcwings.tech/wp-content/uploads/2023/12/Fourmaux-CER23-04-named-scaled.jpg) | 169 | 18.21 | 7.80 | 30.30 |
| [Updated lower corners](https://www.wrcwings.tech/wp-content/uploads/2023/12/013_WRC_Japan_BB_345detail-scaled.jpg) | 135 | 20.35 | 9.00 | 28.78 |
| [Wing sections from the roof](https://www.wrcwings.tech/wp-content/uploads/2022/07/rear-wing-by-MS.jpg) | 23 | 106.47 | 18.49 | 46.63 |
| [Right front on a steep slope](https://www.wrcwings.tech/wp-content/uploads/2022/07/WRC_Estonia-950.jpg) | 171 | 17.44 | 8.47 | 28.19 |
| [Later gravel wing, left side](https://www.wrcwings.tech/wp-content/uploads/2022/07/Nou-Fiesta-by-JanneV04-detail.jpg) | 173 | 14.42 | 6.84 | 29.67 |
| [Later gravel wing under load](https://www.wrcwings.tech/wp-content/uploads/2022/07/Nou-Fiesta-by-JanneV10.jpg) | 159 | 16.03 | 6.84 | 31.79 |
| [Front at maximum droop](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2023/10/ICSFn3nx-Fiesta-Rally2--780x520.jpg) | 112 | 12.50 | 7.14 | 67.44 |
| [Low front three-quarter studio view](https://racemarket.net/oc-content/uploads/59/99886.jpg) | 132 | 18.58 | 10.11 | 37.35 |
| [Right front over a crest](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Rally_Poland_2021_Cais_Erik_01.jpg/1280px-Rally_Poland_2021_Cais_Erik_01.jpg?utm_source=commons.wikimedia.org&utm_campaign=parser&utm_content=thumbnail) | 133 | 16.12 | 7.87 | 26.73 |
| [Left door open in service](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/2020_Rally_Bohemia_-_Cais.jpg/1280px-2020_Rally_Bohemia_-_Cais.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 97 | 14.44 | 6.83 | 27.66 |
| [Left front, damp tarmac](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/2021_Barum_Czech_Rally_Zl%C3%ADn_-_Cais.jpg/1280px-2021_Barum_Czech_Rally_Zl%C3%ADn_-_Cais.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 139 | 17.92 | 7.89 | 30.59 |
| [Left front on wet gravel](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/2021_Barum_Czech_Rally_Zl%C3%ADn_-_Devine.jpg/1280px-2021_Barum_Czech_Rally_Zl%C3%ADn_-_Devine.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 135 | 16.91 | 6.82 | 27.67 |
| [Left flank, white wheels](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/2021_Barum_Czech_Rally_Zl%C3%ADn_-_Kurka.jpg/1280px-2021_Barum_Czech_Rally_Zl%C3%ADn_-_Kurka.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 147 | 16.17 | 8.01 | 31.46 |
| [Red and white, left front](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/2021_Ford_Fiesta_Rally2_1.jpg/1280px-2021_Ford_Fiesta_Rally2_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 147 | 19.35 | 8.31 | 29.38 |
| [Red and white, bonnet](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/2021_Ford_Fiesta_Rally2_2.jpg/1280px-2021_Ford_Fiesta_Rally2_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 150 | 21.22 | 10.48 | 32.84 |
| [Rear arch, side window and wing](https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/2021_Ford_Fiesta_Rally2_3.jpg/1280px-2021_Ford_Fiesta_Rally2_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 42 | 50.63 | 14.57 | 44.06 |
| [On stands without rear wheels](https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2021_Ford_Fiesta_Rally2.jpg/1280px-2021_Ford_Fiesta_Rally2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 129 | 24.74 | 11.56 | 42.05 |
| [Left profile at speed](https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/2022_Bohemia_Rally_Mlad%C3%A1_Boleslav_-_Zedn%C3%ADk.jpg/1280px-2022_Bohemia_Rally_Mlad%C3%A1_Boleslav_-_Zedn%C3%ADk.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 97 | 18.40 | 8.22 | 31.44 |
| [White car in flight](https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/2022_Rally_Poland_-_Ken_Torn.jpg/1280px-2022_Rally_Poland_-_Ken_Torn.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 109 | 13.68 | 5.15 | 16.67 |
| [Pink car, grille and lamps](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/2024_Ford_Fiesta_Rally_2.jpg/1280px-2024_Ford_Fiesta_Rally_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 129 | 23.62 | 10.81 | 45.18 |
| [Orange car, left front](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/2024_Ford_Fiesta_Rally2_1.jpg/1280px-2024_Ford_Fiesta_Rally2_1.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 144 | 25.47 | 10.87 | 45.11 |
| [Green car, left rear](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/2024_Ford_Fiesta_Rally2_2.jpg/1280px-2024_Ford_Fiesta_Rally2_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 143 | 25.66 | 10.71 | 42.36 |
| [Right front in the service park](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/2024_Ford_Fiesta_Rally2.jpg/1280px-2024_Ford_Fiesta_Rally2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 131 | 20.63 | 9.46 | 35.08 |
| [Yellow and black, left side](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/550Challenge3894_%2851562465618%29.jpg/1280px-550Challenge3894_%2851562465618%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 87 | 20.88 | 7.92 | 25.83 |
| [Yellow and black, left front](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/550Challenge4259_%2851566509754%29.jpg/1280px-550Challenge4259_%2851566509754%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 102 | 14.01 | 7.82 | 24.81 |
| [Yellow and black, roof line](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/550Challenge4261_%2851566508784%29.jpg/1280px-550Challenge4261_%2851566508784%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 89 | 19.96 | 9.35 | 31.54 |
| [Yellow and black, left rear](https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/550Challenge4263_%2851565028727%29.jpg/1280px-550Challenge4263_%2851565028727%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 86 | 23.15 | 10.44 | 35.79 |
| [Indoor display, left side](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Ford_Fiesta_Rally2_von_Fabio_Schwarz_und_Tim_Rauber.jpg/1280px-Ford_Fiesta_Rally2_von_Fabio_Schwarz_und_Tim_Rauber.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 84 | 19.26 | 10.11 | 40.21 |
| [Indoor display, right rear](https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Ford_Fiesta_Rally2.jpg/1280px-Ford_Fiesta_Rally2.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 127 | 27.97 | 12.95 | 52.02 |
| [Damaged front, right side](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Phil_Price_Memorial_Woodpecker_Rally_2023_Ford_Fiesta_Rally_2_-_geograph.org.uk_-_7595849.jpg/1280px-Phil_Price_Memorial_Woodpecker_Rally_2023_Ford_Fiesta_Rally_2_-_geograph.org.uk_-_7595849.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 72 | 13.74 | 7.43 | 32.39 |
| [Red roof scoop and lower openings](https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Rajd_%C5%9Awidnicki_2020_-_Jaros%C5%82aw_Ko%C5%82tun_i_Ireneusz_Pleskot.jpg/1280px-Rajd_%C5%9Awidnicki_2020_-_Jaros%C5%82aw_Ko%C5%82tun_i_Ireneusz_Pleskot.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 110 | 17.53 | 9.21 | 32.24 |
| [Front arch at steering lock](https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Rajd_%C5%9Awidnicki_2023_-_Jaros%C5%82aw_Ko%C5%82tun.jpg/1280px-Rajd_%C5%9Awidnicki_2023_-_Jaros%C5%82aw_Ko%C5%82tun.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 115 | 14.75 | 8.20 | 23.38 |
| [Right front on gravel](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Rally_Poland_2021_Cathan_McCourt.jpg/1280px-Rally_Poland_2021_Cathan_McCourt.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 87 | 11.44 | 6.55 | 28.22 |
| [Grille and front guard at speed](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Rally_Poland_2021_Devine_Callum.jpg/1280px-Rally_Poland_2021_Devine_Callum.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 111 | 19.13 | 7.96 | 29.52 |
| [Orange mirrors and arch lips](https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Rally_Poland_2021_Jaros%C5%82aw_Ko%C5%82tun.jpg/1280px-Rally_Poland_2021_Jaros%C5%82aw_Ko%C5%82tun.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 116 | 16.44 | 8.39 | 36.66 |
| [Head-on across gravel](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Rally_Poland_2021_Robert_Kocik.jpg/1280px-Rally_Poland_2021_Robert_Kocik.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 90 | 14.27 | 5.86 | 23.31 |
| [High view over bonnet](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Rhys_Yates_%26_James_Morgan%2C_M-Sport_Ford_Fiesta_Rally2%2C_Rallye_Monte-Carlo_2020.jpg/1280px-Rhys_Yates_%26_James_Morgan%2C_M-Sport_Ford_Fiesta_Rally2%2C_Rallye_Monte-Carlo_2020.jpg?utm_source=commons.wikimedia.org&utm_campaign=gallery&utm_content=thumbnail) | 101 | 11.86 | 7.01 | 26.36 |
| [Low front, left side](https://img.redbull.com/images/c_fill,g_auto,w_1200,h_600/f_auto,q_auto/redbullcom/2025/3/14/p9ajqiigm5z4utre3cph/140325_-m-sport_-jon-armstrong_2025-livery) | 108 | 17.06 | 8.88 | 34.89 |
| [Lift over a tarmac crest](https://img.redbull.com/images/c_crop,w_4999,h_2499,x_0,y_834/c_auto,w_1200,h_630/f_auto,q_auto/redbullcom/2025/10/4/rkzx643jyeuzwgbnn8ku/jon-armstrong-leads-into-erc-croatia-rally-final-day) | 112 | 14.89 | 5.99 | 16.32 |
| [Left front jump on gravel](https://img.redbull.com/images/c_fill,g_auto,w_1200,h_630/f_auto,q_auto/redbullcom/2025/5/28/heckoimwojq5s9edlvdo/armstrong-is-fighting-back-in-the-e-r-c-title-race) | 138 | 14.84 | 7.44 | 63.72 |
| [White car, high left rear](https://www.hrallyrent.com/wp-content/uploads/2025/11/hrallyrent-ford-fiesta-mk2-1.jpg) | 124 | 39.72 | 18.25 | 64.40 |
| [Three-quarter view at sunset](https://i.redd.it/yt6e6vhcagoe1.jpg) | 139 | 18.57 | 9.05 | 34.71 |
| [Right side under braking](https://www.donegallive.ie/jpim-static/image/2026/04/20/06/iconic-upload-2025_03_17-3078318_Cropped-1742202848621.jpg?crop=3:2,smart&trim=&width=640&quality=70&enable=upscale) | 129 | 11.69 | 5.96 | 21.49 |
| [Right front hard on gravel](https://www.irishexaminer.com/cms_media/module_img/9288/4644487_7_org_SI202505310077.jpg) | 142 | 18.83 | 9.02 | 29.42 |
| [Left rear on a street stage](https://www.irishexaminer.com/cms_media/module_img/9536/4768139_3_org_JONARMSTRONG1.jpg) | 140 | 22.53 | 9.77 | 30.06 |
| [Front through dust](https://www.irishexaminer.com/cms_media/module_img/9225/4612654_6_org_JONARMSTRONG.jpg) | 130 | 15.15 | 7.00 | 25.90 |
| [Low head-on, parked](https://www.donegallive.ie/jpim-static/image/2026/04/19/16/iconic-upload-2025_06_11-Untitled_design-61-1749634612777.png?crop=3:2,smart&trim=&width=640&quality=70&enable=upscale) | 87 | 13.75 | 5.87 | 14.54 |
| [Blue car, high right front](https://www.motorsportauctions.com/uploads/d8685a21b9a73c60.jpg) | 134 | 26.45 | 11.96 | 44.63 |
| [Blue car, lamps and vents](https://www.motorsportauctions.com/uploads/a3dd67a2a0ee6278.jpg) | 110 | 24.54 | 11.06 | 34.17 |
| [Blue car, right rear](https://www.motorsportauctions.com/uploads/94f4319c18d26798.jpg) | 126 | 32.15 | 13.36 | 52.01 |
| [Blue car, left front wheel](https://www.motorsportauctions.com/uploads/52cbfbf26b357612.jpg) | 88 | 26.92 | 10.75 | 43.23 |
| [Blue car, lamps on](https://www.motorsportauctions.com/uploads/5d9c0be05ecdab76.jpg) | 116 | 24.18 | 10.93 | 39.18 |
| [Low front, exposed gravel tyre](https://img.redbull.com/images/c_fill,g_auto,w_1200,h_630/f_auto,q_auto/redbullcom/2026/2/12/ayhicnhlmssmz2pll2yo/this-is-the-ford-fiesta-rally2-johansson-will-drive-in-wrc2) | 116 | 23.72 | 11.66 | 42.60 |
| [Engine bay, overhead](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-3-1536x1157.jpeg) | 66 | 68.06 | 28.57 | 98.59 |
| [Timing drive and right tower](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-4-1536x1157.jpeg) | 16 | 121.49 | 40.86 | 97.80 |
| [Turbo intake and left tower](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-5-1536x1157.jpeg) | 22 | 114.61 | 42.42 | 135.86 |
| [Accessory drive and cold side](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-6-1536x1157.jpeg) | 36 | 78.60 | 33.00 | 126.69 |
| [Restrictor and intake bell](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.36-7-1536x1157.jpeg) | 27 | 112.29 | 35.79 | 98.63 |
| [Engine and airbox](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7942-1536x1152.jpeg) | 57 | 54.41 | 25.37 | 64.96 |
| [Intake runners](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7943-1536x1152.jpeg) | 19 | 68.43 | 42.73 | 77.13 |
| [Right tower in service](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7945-1536x1152.jpeg) | 2 | 203.50 | 23.05 | 30.84 |
| [Intake bend and expansion tank](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7944-1536x1152.jpeg) | 10 | 269.69 | 59.05 | 115.67 |
| [Compressor outlet pipe](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7946-1536x1152.jpeg) | 17 | 76.62 | 49.63 | 148.51 |
| [Cooling pack and top hose](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0016-1536x1152.jpg) | 54 | 57.38 | 21.73 | 66.37 |
| [Engine cover and fuel rail](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0009-1536x1152.jpg) | 20 | 56.99 | 34.88 | 64.83 |
| [Right apron and valve](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0008-1536x1152.jpg) | 15 | 72.57 | 56.31 | 131.34 |
| [Charge elbow and induction pipe](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0002-1536x1152.jpg) | 17 | 137.47 | 39.92 | 105.24 |
| [Overhead service view](https://racemarket.net/oc-content/uploads/59/99890.jpg) | 86 | 64.77 | 24.07 | 69.42 |
| [Bonnet raised, blue car](https://www.motorsportauctions.com/uploads/15615c876cd78fe8.jpg) | 64 | 35.55 | 17.61 | 54.31 |
| [Service blanket at left tower](https://www.gotothegrid.com/storage/ads/Obrdvq0CFFyyxFuCq2aoWeDZ9rw0VpEOr1X34qFr.jpg) | 61 | 43.53 | 18.78 | 66.63 |
| [Rear cage and empty tray](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.34-1-1536x1157.jpeg) | 28 | 53.26 | 14.32 | 57.91 |
| [Straps and turret junctions](https://candmmotorsport.com/wp-content/uploads/2026/09/WhatsApp-Image-2026-09-17-at-16.31.35-1-1536x1157.jpeg) | 21 | 70.23 | 13.72 | 42.33 |
| [Rear cage and storage](https://candmmotorsport.com/wp-content/uploads/2025/05/IMG_7948-1536x1152.jpeg) | 24 | 75.14 | 12.48 | 42.22 |
| [Stowed spare and straps](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0021-1536x1152.jpg) | 26 | 70.64 | 17.37 | 67.44 |
| [Left rear under repair](https://racemarket.net/oc-content/uploads/58/76883.jpg) | 62 | 34.39 | 16.98 | 55.03 |
| [Right rear under repair](https://racemarket.net/oc-content/uploads/58/76884.jpg) | 104 | 39.72 | 17.03 | 56.60 |
| [Front intake and tow point](https://www.wrcwings.tech/wp-content/uploads/2019/07/First-customer-car-Mads-Johnson.jpg) | 106 | 30.23 | 14.00 | 36.87 |
| [Low right front arch](https://www.wrcwings.tech/wp-content/uploads/2019/07/car-side.jpg) | 102 | 29.82 | 16.93 | 56.42 |
| [Right front wheel](https://www.wrcwings.tech/wp-content/uploads/2019/07/front-fenders.jpg) | 49 | 52.08 | 29.31 | 76.11 |
| [Wing mirror and bracket](https://www.wrcwings.tech/wp-content/uploads/2022/07/wing-mirrors-comparative-scaled.jpg) | 24 | 76.86 | 25.33 | 71.13 |
| [Rear wheel face](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0006-1536x1152.jpg) | 25 | 41.20 | 25.66 | 73.57 |
| [Front wheel face](https://candmmotorsport.com/wp-content/uploads/2024/10/IMG-20251224-WA0012-1536x1152.jpg) | 25 | 39.31 | 23.85 | 77.61 |
| **All views** | 13340 | 26.16 | 11.59 | 148.51 |

</details>

### Wheels, suspension and controls

* The [tarmac rim](https://www.mann-engineering.com/products/speedline-turini-type-2120-18x8-5x135-ford) and [centre bore listing](https://www.sklep.rally-tech.pl/en/rally-tarmac-wheel-arcasting-zar-ford-fiesta-r5-8x18) document the 5 × 135 mm pattern and 100.1 mm bore. The model uses 56 mm tarmac and 57 mm gravel offsets. The two rim diameters use [different rotors](wheelsizes.csv), 300 × 32 mm on 15-inch gravel wheels and 355 × 32 mm on 18-inch tarmac wheels. The front calipers sit forward of the axle. The rear pair sit behind it.
* The [wheel fit test](mounts.csv) checks five holes per wheel, 460 stud positions total. The studs remain on the flange when the rim comes off. The [rotating fit check](detailed_clearance.csv) covers 32 combinations at five-degree increments. The [brake fit sweep](brakefit.csv) checks fixed union positions and moving lines, including separate 15-inch snow and 18-inch winter combinations. Counts in the last four columns refer to the whole setup. The [free section](brakeLines.csv) remains 282 mm at the front and 279 mm at the rear through 225 poses.
* Across [225 steering and travel combinations](locks.csv), the [driveshafts, track rods and damper hoses](articulation.csv) clear the other moving groups checked. The [44 contacts with fixed equipment](interfaces.csv) sit at subframe attachments, couplings, bearings and the front output sleeve. The [link measurements](links.csv) include stabiliser arms and steering shanks. At this round the [rear toe rod](toe.csv) still varies from roughly 465 to 482 mm over the full sweep. The anchors meet their bearings, but this span needs a rigid linkage solution.
* The same poses clear the crew compartment at [high](cellhigh.csv), [low](celllow.csv) and [very low](cellvlow.csv) detail. Separate [seated checks](crew.csv) cover 471 poses with 153 pedal strokes. [Arm checks](arms.csv) add 327 steering and handbrake poses. See also the [closed doors](cardcheck.csv), [lighting](visibility.csv), [initial night motion](nightmotion.csv) and [full night travel](nighttravel.csv).

### Damage and visibility

The [service comparison](service.jpg) uses a controlled set of dents, pane breaks and six part removals. The [left](https://racecarsdirect.com/content/UserImages/105750/575431.jpg?v=1), [front](https://racecarsdirect.com/content/UserImages/105750/575432.jpg?v=1) and [right](https://racecarsdirect.com/content/UserImages/105750/575433.jpg?v=1) photographs guide exposed geometry. The [event script](event.js) explicitly sets the failure pattern. The [result](event.json) records 124 yielded constraints and 139.5 mm maximum movement. These photographs do not establish impact forces. The [front and rear covers](cover_groups.csv) each form a connected piece. The remaining shell and glass also form one connected surface. [Release checks](carried_parts.csv) exercise both door mirrors and the wing with panels closed, raised or removed.

The two wipers use separate spindle offsets and arcs. Blade geometry, dirt clearing and glass-hit projection now share the windscreen coordinates. Restarting preserves the crank offsets and starts with clean fluid buffers. The [fleet test](wipers.csv) samples 106 front blades on 53 cars in three detail settings, including all three blades on Limber. The 318 checks include a cached restart. Across 1,928,034 blade positions, all samples fell inside the corresponding dirt-clearing region. The largest measured difference along the glass was 0.0011 mm. Ballista has an open cockpit and no front wiper. The sample checks the relationship between the visible blade and its wiped region. It does not predict water flow from a physical experiment.

## Tyres and moving parts

The [mounted-wheel tests](mounted.csv) found no intersections in 22,656 samples. The fitted wheels use the game's road and gravel settings, including alignment and suspension travel. The additional stress test turns, compresses and spins the wheels independently. Each sample represents one wheel on one mesh. These are discrete tests. A damaged car or a position between samples can still produce contact.

To repeat the mounted-wheel tests from this checkout, run `sh sweep.sh ../../../index.html h 38` in [src/round346/audit](../round346/audit). Repeat with `l` and `v`. The [test notes](../round346/README.md#repeating-the-checks) list the tools.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 12,350 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 1,654 triangles across 8 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 18 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No moving parts cross the checked shell or supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 5,933–5,994 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 643 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.
