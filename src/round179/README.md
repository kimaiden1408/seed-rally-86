# Pinnace 20 · Group 4 · Build 179

[Download the comparison viewer](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-179/src/round179/Seed-Rally-86-179-Pinnace-Views.html) · [Download Solo 179](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-179/src/round179/Seed-Rally-86-179-Pinnace-Solo.html) · [Build history](../../README.md)

Open the downloaded HTML file in a WebGL browser. Press **B** to switch between 178 and 179 at the same angle. Drag to orbit, use the wheel to zoom and press **0** to reset. The arrow keys move through 30 views. Start with **02** for the profile and **07–12** for the window outlines, pillars, waist and boot.

![Pinnace 20 in the comparison viewer](front.png)

## Where the profile changed

The Ford Escort Mk II RS1800 Group 4 has a long rear side window. The side photograph of FNO 33T and both outline drawings place the trailing corner behind the rear wheel centre. Build 178 ended the window ahead of that centre. The revised door frame and quarter window now meet at a slimmer painted centre pillar.

| Build 178 | Build 179 |
|---|---|
| ![Previous profile](side178.png) | ![Revised profile](side.png) |

![Projected window edges of both models at the same scale](glass179.svg)

The diagram uses the [projected edges of the actual glass meshes](glass179.csv). The trailing vertex is 2,622 mm behind the front axle, up from 2,289 mm. With a 2,407 mm wheelbase, this puts it 215 mm behind the rear axle. The 333 mm change describes the difference between builds. The drawings gave approximate proportions and the photographs guided the surface shapes. No dimensions were taken directly from an individual works shell.

- The A-pillar narrows into the roof. The windscreen curves along the scuttle and the upper seal follows the roof crown.
- Separate points for the base and head of each side window allow the quarterlight to taper along the C-pillar. The folded rain channel continues down the rear edge.
- A pressed line runs through the doors and rear quarters above the blue band. The paint follows both flared wings and stops at the wheel openings and door seams.
- The rear screen slopes into a lower deck with repositioned locking pins, a short black spoiler and amber lamp returns around the tail corners.

| C-pillar and rear screen | Boot and lamp returns |
|---|---|
| ![C-pillar detail](pillar.png) | ![Revised rear](rear.png) |

The original number 42, wheelbase, tracks, tyre setups, cockpit and driving physics are retained. The livery is fictional. The ride height and arch clearances accommodate the game's suspension travel. Different competition cars used different arch, bumper and spoiler configurations.

## Verification

| Test | Outcome |
|---|---|
| [Shell and rendering](audit179.csv) | 40 trim and graphics combinations × 32 headings. No mesh or budget warnings. 3,875–4,919 road triangles and four draw calls per sample. |
| [Model dimensions](landmarks179.csv) | All 30 checks matched the game targets within tolerance. The shell and glass share a closed surface with no winding conflicts. |
| [Damage](impact179.csv) | All 22 day and night cases passed, including opening panels, mirrors, bumper strikes, lights and exhaust. |
| [Panel sweep](lids179.csv) | 168 bonnet and boot positions. No detected contacts with tested fittings or tyres. |
| [Tyre sweep](clearance179.csv) | 864 positions across both sides and four size envelopes, including a wide stress case. No detected contacts with the shell or tested fittings at the sampled steering angles and vertical offsets. |
| [Comparison viewer](views179.csv) | Chromium rendered all 30 presets on each model without WebGL errors. Desktop and phone layouts were checked. |
| Browser and tests | Solo opened on the Pinnace and reached driving speed on a stage. The local web build passed the showroom check. All 67 repository tests passed. Both compressed pages decoded byte for byte. |

The [model functions](pinnace179.js) are embedded in the [game](../../index.html). The [mesh audit](audit179.js) and [damage test](impact179.js) are expressions for use in a disposable game script context with the loop stopped and CarLights initialized. The first takes a pair of graphics level and night flag. The second takes a night flag and scenario name.

## References

The four-view drawings guided the side and plan outlines. FNO 33T supplied the main photographic comparison, with other competition cars used to check variant details. The sources are linked below.

- [FIA Historic Database · Group 4 form 650](<https://historicdb.fia.com/car/ford-escort-rs-0>)
- [Invelt Collection · 1979 Escort RS1800 Group 4](<https://www.inveltcollection.com/ford-escort-rs1800-gr-4/p-51/>)
- [Iconic Auctioneers · 1979 FNO 33T photo set](<https://www.iconicauctioneers.com/1979-ford-escort-1st-gen-rec16519-2-stoneleigh-0226>)
- [Ford Escort Rally Preparation · wheel arch extensions, section 1.6](<https://www.doublegmotorsport.com/rsprep/01-Body%20Shell.pdf#page=10>)
- [Juwra · Escort RS1800 competition specification](<https://www.juwra.com/ford_escort_rs1800.html>)
- [Dioski · four-view graphic layout](<https://dioski.com/en/car-graphic-kits/2502-graphic-kit-ford-escort-mk2-rs-1800-rs-2000.html>)
- [Model Copy · Escort Rally orthographic drawing](<https://model-copy.info/product_info.php?language=en&products_id=20251>)
- [Iconic Auctioneers · FNO 33T, front elevation](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_3.jpg.webp?dummy=1775198406>)
- [FNO 33T · profile, side glass and door](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_4.jpg.webp?dummy=1772080421>)
- [FNO 33T · front corner and quarterlight](<https://static.wixstatic.com/media/edbfb1_fa45a38233d3401da6c72f97c70ed1ae~mv2.jpg/v1/fill/w_2000%2Ch_1334%2Cal_c%2Cq_90/1979%20Ford%20Escort%20RS1800%20FIA%20Group%204%20Tarmac%20Rally%20Car.jpg>)
- [FNO 33T · rear screen, deck and gutters](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_23.jpg.webp?dummy=1774149425>)
- [FNO 33T · low rear view and lamp returns](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_9.jpg.webp?dummy=1775198406>)
- [1977 RS1800 · opposite rear quarter](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/rec00586-3/rec00586-3_17.jpg?dummy=1780397311>)
- [EUW 938V · rear three-quarter](<https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/61600105-75a0-4a89-b0ec-17ce87c68400/02.jpg?format=1000w>)
- [BCP 329R · front wings and lighting](<https://editorial.pxcrush.net/carsales/general/editorial/1979-ford-escort-mkii-001.jpg>)
