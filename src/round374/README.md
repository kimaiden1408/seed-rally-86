# Jacana 16T · Round 374

[Play Solo 374](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-374/src/round374/Seed-Rally-86-374-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-374/src/round374/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Hyundai i20 N Rally2 Step 2 · 2025

Jacana retains the original in-game badge and markings. The comparison starts at [Round 373](../round373/) and develops the working assemblies from [Round 314](../round314/).

### Body and crew

* The leading edge of the bonnet follows the bend in the lamp bar. Separate brake inlets, cooling openings, splitters, arches and splash panels surround it. The wiper pivots sit in the cowl. Both arms have a cranked section so that the blades follow the bowed screen. The rear quarter glass narrows behind the second pair of doors.
* The upper edge of the windscreen meets the 1,414 mm roof below a forward intake. The two outer lamps stay on the quarters when the centre strip and inner units lift with the hatch. Two open brackets support the rear wing. It can break off without taking the upper stop lamp with it. Air passages and the slotted plastic around the screens use a separate material mask in the existing body and trim draws.
* The [chassis 10](https://candmmotorsport.com/stock/hyundai-i20n-rally2-step2-chassis-10/) and [chassis 95](https://candmmotorsport.com/stock/2025-hyundai-i20-n-rally2-chassis-95/) galleries cover the doors, cockpit, rear structure, front carrier and running gear. The position of the seats, steering column, pedals and hand controls changed together. The screen and shift lights are visible through the wheel when centred. A five-hole spare, orange restraints and the rear cross-bracing fit under the hatch.
* The crew mesh builder now tests corners at the same precision used by the graphics buffer. On this car it removes two collapsed steering-column triangles from each of the two meshes while preserving seams that move on different bones. The [scan](care.js) checked [108 meshes in 54 cars](crew_topology.csv) for triangles that repeat a corner with the same skin weights and bone indices. None remained.

### Under the panels

* The black filter case sits over the radiator support. The intercooler and radiator sit beside one another with two smaller coolers underneath. The separate starter, transfer case, gearbox casings, water pump and oil heat exchanger leave space for both charge pipes. The pipe behind the turbo runs down under the floor and past the differential guard to the offset tailpipe.
* The [steering schematic](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=102) shows the two hydraulic paths and the quick-release fittings. A pressure line now runs from the pump to the fixed rack housing. The return leaves the housing for the cooler and reservoir. The exact paths and bends are estimates. The rod ends attach at the shimmed arms. The CV stubs rotate inside separate bearing housings. Both stabilisers have brackets on the subframes. The folded suspension towers surround the moving springs and leave the rear damper hoses room to bend.
* The [specification](https://motorsport.hyundai.com/Corporate%20Site/Car%20Spec/i20%20N%20Rally2/Hyundai%20Rally2%20Tech%20Specs.pdf) gives 4,040 × 1,820 mm and a 2,560 mm wheelbase. The [inspection drawing](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=11) has tolerances and the manual lists a nominal 4,035 mm length. The 1,600 mm track, roof height, body sections and component centres are fitted estimates. The gravel control arm targets are 376.1 and 395.4 mm at the front and 510.1 and 488.3 mm at the rear. The wing has a 1,096 mm clear span, 6 mm plates and a 199 mm section. The five fixings on a 133 mm circle, 98.1 mm bore and 40 mm offset use a [compatible 18-inch wheel](https://en.oreca-store.com/cinel-racing-tarmac-8x18-5x133-et40-cb98-1-wheel-for-hyundai-i20-rally-2-from-2021-cin01650003.html). The exact offsets of the photographed wheels are unknown.

### What the comparisons show

The 87 views include six drawing views, five illustrations and 76 photos, including five open engine bays. The [cameras](cameras.csv) stay fixed between rounds. The [alignment table](alignment.csv) has 9,502 usable observations. Of those, 9,363 have corresponding features in both cars. Their mean image error fell from 20.73 to 12.34 pixels. These are manual annotations at the listed image resolutions. Perspective, suspension travel, different trims and occluded points limit their precision.

The [breakdown by component](observations.csv) gives 7,753 comparable fixed exterior points in photographs. The mean fell from 19.23 to 11.58 pixels and the median from 14.98 to 8.32. The 441 shared engine-bay landmarks went from 50.97 to 21.85 pixels. The largest shared error is 102.5 pixels for the outer foil in view 32, where the endplate obscures the edge. This observation remains in the figures. The two visible plate tips in the same view measure 6.12 and 5.39 pixels. The factory section and plate dimensions take precedence over that single estimate.

| Source view | Points | 373 mean (px) | 374 mean (px) | 374 max (px) |
|---|---:|---:|---:|---:|
| [Customer manual inspection outline, page 11](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=11) | 108 | 18.62 | 16.87 | 59.62 |
| [Side drawing with front at left](https://cdn11.bigcommerce.com/s-1okcoe5ixr/images/stencil/1280x1280/products/1503/3130/PXL_2021-2025_Hyundai_i20n_Rally2_Side_F__24414.1740170234.jpg?c=2) | 113 | 19.27 | 13.64 | 57.39 |
| [Front drawing](https://cdn11.bigcommerce.com/s-1okcoe5ixr/images/stencil/1280x1280/products/1504/3133/PXL_2021-2025_Hyundai_i20n_Rally2_F__83640.1740278709.jpg?c=2) | 88 | 11.41 | 6.62 | 26.29 |
| [Rear drawing](https://cdn11.bigcommerce.com/s-1okcoe5ixr/images/stencil/1280x1280/products/1504/3133/PXL_2021-2025_Hyundai_i20n_Rally2_F__83640.1740278709.jpg?c=2) | 60 | 11.92 | 6.27 | 20.10 |
| [Roof and wing plan](https://cdn11.bigcommerce.com/s-1okcoe5ixr/images/stencil/1280x1280/products/1504/3133/PXL_2021-2025_Hyundai_i20n_Rally2_F__83640.1740278709.jpg?c=2) | 124 | 12.84 | 9.16 | 52.05 |
| [Opposite side drawing](https://cdn11.bigcommerce.com/s-1okcoe5ixr/images/stencil/1280x1280/products/1504/3133/PXL_2021-2025_Hyundai_i20n_Rally2_F__83640.1740278709.jpg?c=2) | 113 | 17.23 | 12.03 | 46.96 |
| [Launch profile](https://www.topgear.com/sites/default/files/images/news-article/carousel/2020/10/d6b87562dd513b5428b7572479c21d97/i20nrally2sideview1.jpg) | 103 | 23.90 | 18.74 | 69.55 |
| [Head-on studio view](https://www.rallye-magazin.de/wp-content/uploads/2026/11/Hyundai-i20-Rally2.jpg) | 77 | 23.64 | 14.16 | 52.32 |
| [Rear studio view](https://www.topgear.com/sites/default/files/images/news-article/carousel/2020/10/d6b87562dd513b5428b7572479c21d97/i20_n_rally2_rear_view.jpg) | 54 | 25.27 | 14.76 | 58.12 |
| [Front three-quarter studio view](https://paultan.org/image/2020/10/2021-Hyundai-i20-N-Rally2-1-1.jpg) | 107 | 24.22 | 18.58 | 84.91 |
| [Rear three-quarter studio view](https://media.motorbox.com/image/hyundai-la-nuova-i20-n-rally2-vista-34-posteriore/6/9/4/694188/694188-16x9-lg.jpg) | 90 | 23.61 | 18.09 | 63.69 |
| [Barcelona display, 2023](https://c8.alamy.com/comp/2RBYRC8/barcelona-spain-may-14-2023-hyundai-i20-n-rally2-on-display-at-automobile-barcelona-2023-in-barcelona-spain-2RBYRC8.jpg) | 136 | 21.44 | 12.83 | 57.98 |
| [Chassis 95, left flank](https://candmmotorsport.com/wp-content/uploads/2025/09/8067968b-78db-4a54-a057-87c84db0e9e5-1536x1152.jpeg) | 123 | 25.52 | 18.30 | 66.39 |
| [Chassis 95, right flank](https://candmmotorsport.com/wp-content/uploads/2025/09/8ab02032-1ae5-4db4-af46-1dcba7eb0639-1536x1152.jpeg) | 124 | 23.35 | 15.20 | 61.91 |
| [Chassis 10, front and lower duct](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6102-1-1536x1152.jpeg) | 97 | 28.50 | 16.39 | 85.66 |
| [Chassis 95, hatch and wing feet](https://candmmotorsport.com/wp-content/uploads/2025/09/b2af681f-fb11-44cd-b3e5-823f0459b927-1536x1152.jpeg) | 74 | 27.47 | 14.71 | 44.16 |
| [Chassis 10, left front](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6101-1-1536x1152.jpeg) | 136 | 23.30 | 14.93 | 89.04 |
| [Chassis 10, right front](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6103-1-1536x1152.jpeg) | 137 | 23.81 | 15.20 | 74.35 |
| [Chassis 10, upper rear corner](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6105-1-1536x1152.jpeg) | 116 | 34.30 | 20.16 | 86.85 |
| [Chassis 10, wing supports from above](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6107-1-1536x1152.jpeg) | 72 | 25.15 | 17.64 | 44.97 |
| [Chassis 10, wing oblique](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6108-1-1536x1152.jpeg) | 113 | 35.67 | 20.81 | 78.11 |
| [Chassis 10, straight rear](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6106-1-1536x1152.jpeg) | 70 | 29.19 | 15.10 | 44.35 |
| [Chassis 10, left side](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6109-1-1536x1152.jpeg) | 120 | 26.82 | 18.18 | 73.20 |
| [Chassis 10, right side](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6104-1-1536x1152.jpeg) | 126 | 24.14 | 16.47 | 63.62 |
| [Chassis 95, bonnet and splitter](https://candmmotorsport.com/wp-content/uploads/2025/09/21c0b420-198e-4c7b-b3fc-94f3ba6f1f6c-1536x1152.jpeg) | 153 | 21.78 | 14.15 | 60.64 |
| [Chassis 95, main opening](https://candmmotorsport.com/wp-content/uploads/2025/09/a3ca4044-1aef-419b-9560-d0e2f769c798-1536x1152.jpeg) | 102 | 20.09 | 9.49 | 68.66 |
| [Chassis 95, front corner](https://candmmotorsport.com/wp-content/uploads/2025/09/7776baad-34f3-4c24-943b-ecc68f3357e8-1536x1152.jpeg) | 145 | 20.71 | 12.20 | 66.24 |
| [Chassis 95, right rear corner](https://candmmotorsport.com/wp-content/uploads/2025/09/28d1d68d-6cde-45f3-832b-5902fa40ea19-1536x1152.jpeg) | 98 | 34.52 | 18.86 | 63.86 |
| [Chassis 95, left rear corner](https://candmmotorsport.com/wp-content/uploads/2025/09/b68fe275-4ff5-4df9-a3b6-4f79c08da4c7-1536x1152.jpg) | 94 | 35.72 | 18.98 | 86.95 |
| [White car, right front](https://racemarket.net/oc-content/uploads/70/102892.jpg) | 127 | 25.69 | 14.65 | 56.06 |
| [White car, left front](https://racemarket.net/oc-content/uploads/70/102891.jpg) | 131 | 24.24 | 13.98 | 64.34 |
| [White car, left rear](https://racemarket.net/oc-content/uploads/78/109941.jpg) | 109 | 28.11 | 16.21 | 102.50 |
| [White car, right rear](https://racemarket.net/oc-content/uploads/78/109942.jpg) | 108 | 28.83 | 16.51 | 80.94 |
| [White car, bonnet and lamp](https://racemarket.net/oc-content/uploads/78/109940.jpg) | 125 | 21.80 | 12.44 | 53.57 |
| [White car, high front corner](https://candmmotorsport.com/wp-content/uploads/2025/06/Hyundai-i20-N-Rally2-Full-Step2-spec-Car.jpg) | 114 | 15.55 | 8.12 | 37.99 |
| [White car, exposed intake and lamp seam](https://rallycarsforsale.net/wp-content/uploads/2026/12/322320.png) | 131 | 22.06 | 13.58 | 52.28 |
| [Wheel removed, strut and front arch](https://racemarket.net/oc-content/uploads/78/109934.jpg) | 118 | 23.87 | 12.12 | 51.66 |
| [Wheel removed, rear disc and guard](https://racemarket.net/oc-content/uploads/78/109935.jpg) | 105 | 24.26 | 13.64 | 53.26 |
| [Nose cover removed, duct and support](https://www.gotothegrid.com/storage/ads/9Mcslw9pe1veTplKCsyd0WlLuujfPzwkDWcDgPX6-800.webp) | 85 | 22.19 | 12.25 | 53.63 |
| [Rear cover removed, rear corner and exhaust](https://www.gotothegrid.com/storage/ads/PLNg1xF4v5HIn5IY2agBC5pvXyNiIwK8Z2Bnt6w9-800.webp) | 96 | 22.92 | 12.27 | 46.53 |
| [Unloaded hub centres with wheels off](https://www.gotothegrid.com/storage/ads/psRx7nhTDorvYLc1nEY447FuoGxjNjeIBPgyju1u-800.webp) | 116 | 15.40 | 10.19 | 46.83 |
| [Opposite side at full droop](https://www.gotothegrid.com/storage/ads/UEpFXU5pZKmE12VdMQ1vMlgHQFGI5Gjbp8wjEIRa-800.webp) | 113 | 16.45 | 11.01 | 63.61 |
| [Exposed tail and rear suspension](https://www.gotothegrid.com/storage/ads/Fxz21Y1nNekIo1cBqWzOUthVwGN3WuLc9yfhv0fs-800.webp) | 97 | 20.98 | 10.46 | 44.57 |
| [Nose cover removed, light carrier and grille surround](https://www.gotothegrid.com/storage/ads/HXF1QFqBID9k9MJsJyX04qsKGs2uYnkMGrKiSvyM-800.webp) | 90 | 21.75 | 12.31 | 55.12 |
| [Wheels off, front corner](https://www.gotothegrid.com/storage/ads/Mq79KhT7FGOv0qSnjSoXErvArwMkFIpXHr6iqHy9-800.webp) | 100 | 13.98 | 7.10 | 31.34 |
| [Exposed tail, pipe mouth and heat shield](https://www.gotothegrid.com/storage/ads/wfQYhHl0FU19S3zYmCOyY7eZDF9txw3S28dodqkM-800.webp) | 96 | 23.55 | 12.29 | 56.53 |
| [Service awning, front](https://lesvoitures.fr/wp-content/uploads/2021/09/Hyundai-i20-Rally-2-Co-Drive-Pierre-Louis-Loube-10-785x523.jpg.webp) | 95 | 13.33 | 6.94 | 34.87 |
| [Service awning, back](https://lesvoitures.fr/wp-content/uploads/2021/09/HD-Hyundai-i20-Rally-2-Co-Drive-Pierre-Louis-Loubet-242-785x524.jpg.webp) | 60 | 12.50 | 8.02 | 24.04 |
| [Awning, low front](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-16.jpg) | 96 | 16.37 | 8.55 | 25.77 |
| [Awning, low rear](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-6.jpg) | 60 | 14.10 | 9.04 | 32.19 |
| [Rear three-quarter view near service](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-14.jpg) | 125 | 21.66 | 13.45 | 51.03 |
| [Front hub, spoke pattern and duct](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-17.jpg) | 51 | 22.38 | 13.30 | 56.58 |
| [Bonnet, grille and pinned leading edge](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-19.jpg) | 46 | 36.89 | 13.98 | 41.27 |
| [Service, oblique front](https://lesvoitures.fr/wp-content/uploads/2021/09/HD-Hyundai-i20-Rally-2-Co-Drive-Pierre-Louis-Loubet-237-785x524.jpg.webp) | 124 | 12.15 | 8.40 | 48.26 |
| [Service, long front view](https://lesvoitures.fr/wp-content/uploads/2021/09/Hyundai-i20-Rally-2-Co-Drive-Pierre-Louis-Loube-11-785x523.jpg.webp) | 146 | 9.05 | 6.30 | 26.06 |
| [Rear arch, wing and door opening](https://www.blog-moteur.com/wp-content/uploads/2021/10/Hyundai-Codrive-i20N-Rally2-Rallye-Ardennes-2021-2.jpg) | 42 | 25.57 | 20.26 | 61.89 |
| [Tarmac, front corner](https://raceandrallymarket.com/wp-content/uploads/2026/11/hyundai-i20-n-rally2-front.jpg) | 140 | 15.88 | 11.02 | 39.76 |
| [Turn-in under compression](https://motorsport.hyundai.com/Media%20Center/Customer%20Racing/2025/Rally%20de%20Portugal/56096/image-thumb__56096__teaserNewsSmall/2025-%20Rally%20de%20Portugal-%20Rally2.6263a363.jpg) | 136 | 12.29 | 8.51 | 51.59 |
| [Gravel, forward quarter](https://www.wrcwings.tech/wp-content/uploads/2020/11/Tanak-14-by-Rallyssimob.jpg) | 138 | 16.76 | 12.31 | 55.88 |
| [Gravel, roof and intake](https://www.wrcwings.tech/wp-content/uploads/2020/12/front-image2.jpg) | 150 | 11.27 | 7.29 | 43.03 |
| [Banked approach](https://www.wrcwings.tech/wp-content/uploads/2020/11/Tanak-01-by-Davide-Giaccoli-rear-wing.jpg) | 111 | 11.73 | 7.10 | 32.13 |
| [Gravel approach with auxiliary lights](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2021/07/Rally2_ITA10.jpeg) | 143 | 16.07 | 9.15 | 26.64 |
| [Rear quarter in dust](https://cdn-1.motorsport.com/images/amp/2QedxrP2/s1000/hyundai-rally2.webp) | 69 | 17.70 | 12.23 | 35.23 |
| [Side on loose surface](https://www.wrcwings.tech/wp-content/uploads/2020/11/front-splitter-by-HMS-arrow.jpg) | 117 | 13.75 | 10.19 | 55.55 |
| [Rear wing and track in dust](https://www.wrcwings.tech/wp-content/uploads/2020/11/Tanak-03-by-Davide-Giaccoli-rear-of-rear-wing.jpg) | 64 | 12.70 | 7.27 | 34.13 |
| [Front approach over crest](https://lesvoitures.fr/wp-content/uploads/2021/09/Hyundai-i20-Rally-2-Co-Drive-Pierre-Louis-Loube-Couv.jpg) | 127 | 12.00 | 7.30 | 47.51 |
| [Front quarter on broken surface](https://www.ultimatecarpage.com/images/car/8068/Hyundai-i20-N-Rally2-157434.jpg) | 150 | 17.48 | 10.08 | 52.97 |
| [Rearward weight transfer on loose surface](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2020/11/i20-4.jpeg) | 148 | 14.29 | 8.94 | 37.38 |
| [Barcelona display, 2025](https://c8.alamy.com/comp/3BD3B84/barcelona-spain-may-18-2025-hyundai-i20-n-rally-2-on-display-at-automobile-barcelona-2025-in-barcelona-spain-3BD3B84.jpg) | 130 | 19.61 | 11.76 | 30.92 |
| [Head-on approach in shade](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2024/09/Test_Hyundai_DaniSordo_Asturias_01082024-3.jpg) | 124 | 14.74 | 7.86 | 29.37 |
| [Airborne side profile](https://img.redbull.com/images/c_fill,g_auto,w_1200,h_600/f_auto,q_auto/redbullcom/2026/1/13/gvgef5dp8ad6bx8xy3fg/wagner-impressed-in-the-e-r-c-with-hyundai-power-in-2025) | 91 | 12.87 | 8.55 | 36.44 |
| [Front corner in a slide](https://raceland.eu/media/da/da/c4/1776993957/20-36930.jpg?ts=1776993957) | 144 | 17.96 | 12.19 | 47.99 |
| [Airborne approach](https://www.gotothegrid.com/storage/ads/KMN5uYo3OYwLO6xjrEw08yftGvWKCZmzNlGlQbwF-800.webp) | 90 | 10.28 | 5.87 | 32.24 |
| [Rear over crest](https://www.wrcwings.tech/wp-content/uploads/2020/11/Tanak-05-by-Davide-Giaccoli-rear-diffuser.jpg) | 127 | 12.55 | 8.25 | 29.25 |
| [Steering lock on loose surface](https://www.gotothegrid.com/storage/ads/ZIjNG5UhQEV8Bh1ntmnlawpa45TnQ66HUmlPAiG2-800.webp) | 145 | 9.31 | 6.51 | 25.42 |
| [Front corner on tarmac](https://www.gotothegrid.com/storage/ads/tuvByvMPYTxBs8NVLnb4N4RbHDcAqRxdct5c727Z-800.webp) | 116 | 12.03 | 6.91 | 25.02 |
| [Rear on tarmac](https://www.gotothegrid.com/storage/ads/6yE5osoqOWGvmx3CeX26b55IUCIal6LPVSYlSxNm-800.webp) | 87 | 10.41 | 6.11 | 33.61 |
| [Service side profile](https://www.gotothegrid.com/storage/ads/9VLTWAlsF8P6LGDCElXaVVQZTHaU5LPbsIlpo8gg-800.webp) | 106 | 12.29 | 8.40 | 29.45 |
| [Side in motion](https://www.gotothegrid.com/storage/ads/LO5snf5wpgcwacT0d0ShbnlfOywvsBPGdytppaCr-800.webp) | 107 | 15.62 | 10.92 | 37.89 |
| [Low front corner on loose surface](https://rallycarsforsale.net/wp-content/uploads/2026/09/468776-1200x750.jpg) | 148 | 13.20 | 8.31 | 56.89 |
| [Winter test, airborne front](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2026/12/2026_rally2_testing_vt_270-1-scaled.jpg) | 115 | 13.53 | 8.08 | 37.28 |
| [Airborne front and undertray](https://img.redbull.com/images/c_limit,w_1500,h_1000/f_auto,q_auto/redbullcom/2026/12/1/dm98dpygycncr4bnwkpd/hy) | 117 | 11.74 | 6.72 | 21.90 |
| [Chassis 10, top of radiator with duct removed](https://candmmotorsport.com/wp-content/uploads/2025/06/IMG_6120-1536x1152.jpeg) | 95 | 53.26 | 22.87 | 76.92 |
| [Chassis 95, complete cooling and intake layout](https://candmmotorsport.com/wp-content/uploads/2025/09/86d8b567-a4e4-447a-b47d-b0567e55e741-1536x1152.jpeg) | 93 | 46.10 | 20.56 | 66.55 |
| [Front channel and bleed elbow with duct removed](https://racemarket.net/oc-content/uploads/70/102895.jpg) | 95 | 52.58 | 21.79 | 62.09 |
| [Complete induction path and front duct](https://racemarket.net/oc-content/uploads/78/109944.jpg) | 88 | 58.10 | 24.01 | 74.00 |
| [Filter box removed, charge hoses exposed](https://www.gotothegrid.com/storage/ads/snZplFT7ytAEqFYTUPQNArFPdfLOdOZruswxmq6Y-800.webp) | 73 | 43.58 | 19.69 | 66.52 |
| **All views** | 9363 | 20.73 | 12.34 | 102.50 |

### Separate attachments and clearances

* The [47 interfaces](interfaces.csv) include subframe pivots, stabiliser stays and lugs, hose feet, steering line ends, shaft supports and couplings. The [contact counts](interfaces_travel.csv) separate those connections from unrelated intersections. The [arch and body test](locks.csv) records the stationary rear hose feet separately. Across all 153 poses the [running gear test](articulation.csv) checks 20 shaft parts, two track rods and 12 reservoir hose segments against neighbouring parts, excluding their own joints and clips. These are sampled mesh tests. They cannot establish clearance through every deformation.
* The [routing checks](routing.csv) cover 155 combinations of parts. The [liners](insert.csv), [rim and rotor fit](wheelsizes.csv) and [caliper sweep](detailed_clearance.csv) have separate checks. The previous high-detail car intersected fixed parts in 5,220 of 5,376 fitted wheel poses and 3,024 of 3,072 stress poses.
* The [crew tests](crew.csv) include 471 seated poses and 153 pedal strokes. An additional [264 steering and handbrake poses](arms.csv) check clearance against the cabin. Each lamp remains visible in the [96 sampled projections](visibility.csv). The [bumper covers](cover_groups.csv) and the shell remaining after both detach each form a connected region. See [door linings](cardcheck.csv), [first movement after dark](nightmotion.csv) and [night travel](nighttravel.csv).

## Tyres and moving parts

The [mounted-wheel tests](mounted.csv) found no intersections in 22,656 samples. The fitted wheels use the game's road and gravel settings, including alignment and suspension travel. The additional stress test turns, compresses and spins the wheels independently. Each sample represents one wheel on one mesh. These are discrete tests. A damaged car or a position between samples can still produce contact.

To repeat the mounted-wheel tests from this checkout, run `sh sweep.sh ../../../index.html h 36` in [src/round346/audit](../round346/audit). Repeat with `l` and `v`. The [test notes](../round346/README.md#repeating-the-checks) list the tools.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 11,120 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 1,574 triangles across 8 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 6 panels and 11 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 924 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No moving parts cross the checked shell or supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Initial opening](firstmotion.csv) | 156 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 5,807–5,994 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 630 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.
