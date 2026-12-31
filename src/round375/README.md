# Pipit 16T · Round 375

[Play Solo 375](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-375/src/round375/Seed-Rally-86-375-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-375/src/round375/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Lancia Ypsilon Rally2 HF Integrale · 2026

The Pipit 16T retains its original name, wing emblem and paint. The comparison uses the state of the same car in [Round 374](../round374/) and builds on [Round 315](../round315/).

### How to inspect the changes

* In the side and overhead views, follow the slope of the windscreen into the crown of the roof. The door openings, window frames and glass follow the same curved sections. The front doors have a painted inner corner, a seal, a sliding vent and a separate mirror stalk. The rear handles sit high in the black trim.
* In front, the long, thin upper strip sits above the recessed pairs of projectors. The bonnet has its own perimeter, locks and vents. The lower intake widens at its base. The round tail lamps have separate optical surfaces. The short lip and the raised wing both follow the hatch, with the high stop lamp on the lip. The wing and its endplates separate together.
* [Open panels](open.jpg) reveal the inner door cards, rear aperture, folded wheel housings, braced towers, flat spare and net. The bonnet swings on a forward hinge line. The revised lower back door reaches the arch. The two gas springs telescope between fixed sockets on the body and the moving hatch. Across 154 angles per spring their spans ranged from 294.885 to 471.469 mm. The socket error stayed below 0.001 mm.
* [Steering hardware](https://lancia-corsehf.com/en/e45-steering-column/12149-e45-steering-column.html), [pedal assembly](https://lancia-corsehf.com/en/g11-pedalbox-tarmac/12160-g11-pedalbox-tarmac.html), [cage](https://lancia-corsehf.com/en/k9a-rollcage/12169-k9a-rollcage.html), [dashboard](https://lancia-corsehf.com/en/s1a-ensemble-planche-de-bord/12178-s1a-dashboard.html) and [display](https://lancia-corsehf.com/en/s1c-dashboard-display/12179-s1c-dashboard-display.html) informed the 330 mm steering wheel, switch locations, pedal spacing and cabin. The instrument screen sits within the rim from the driver's eye point. The shift lights, display and two navigator controls are separate from the moulded fascia.

### Measurements and sources

The [technical sheet](https://lancia-corsehf.com/modules/akki_documentation_psa/upload/documents/93b5aa484327167e35c30c4bf9ed7a2d.pdf) gives a length of 4,070 mm, a width of 1,820 mm and a wheelbase of 2,550 mm. It describes a 1,598 cc transverse turbo four, 32 mm restrictor, five-speed sequential transmission and four-wheel drive. The [rear wing and hatch parts](https://lancia-corsehf.com/en/k7c-rear-wing/12166-k7c-rear-wing.html) and [front door assemblies](https://lancia-corsehf.com/en/k7f-front-doors/12167-k7f-front-doors.html) helped identify what moves with each panel. I used 61 catalogue pages with 1,206 item entries to check the assembly layout. Entries include repeated fasteners. They do not define a complete set of coordinates.

The [95 camera comparisons](checks.jpg) use four views of a road-car drawing, two design illustrations, four studio or presentation views and 85 other photos. The road drawing constrains the base glasshouse. Competition photos take priority for the arches, nose, wing, ride height and underfloor. The images below link to the sources. [Camera matrices](cameras.csv) remain fixed between the two game models. [Alignment data](alignment.csv) lists each observation, both model positions where available and their distances to the marked image point at the recorded resolution.

**9,640 comparable observations** out of 9,984 have an average projection error of 12.73 pixels, down from 22.15. The median fell from 16.34 to 8.66 pixels. The [component breakdown](observations.csv) gives 8,505 comparable fixed exterior observations in the non-studio photographs, with means of 21.89 and 12.43 pixels. The upper lights and projector group fell from 21.82 to 7.44 pixels. The exposed-hub sample fell from 65.08 to 30.57 pixels. Just 28 engine-bay measurements have counterparts in both versions, with means of 80.46 and 21.56 pixels.

The largest shared miss is 153.71 pixels at the top of the front side-glass reference in view 24. The display car has a visible dark diagonal behind the glass. The open service door in view 88 shows a shorter triangular panel and a sliding vent. The model uses the latter arrangement. The wheel-centre estimate in the service views rose from 34.45 to 34.88 pixels. Lens distortion, occlusion, vehicle setup and hand placement limit these checks. They measure agreement with the selected images, with no independent guarantee of physical tolerances.

| Source view | Points | 374 mean (px) | 375 mean (px) | 375 max (px) |
|---|---:|---:|---:|---:|
| [Production outline, left side](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2025_lancia_ypsilon.jpg) | 56 | 18.22 | 12.73 | 51.27 |
| [Production outline, front](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2025_lancia_ypsilon.jpg) | 48 | 11.50 | 3.68 | 9.93 |
| [Production outline, rear](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2025_lancia_ypsilon.jpg) | 41 | 11.84 | 6.02 | 25.49 |
| [Production outline, plan](https://www.the-blueprints.com/modules/vectordrawings/preview-wm/2025_lancia_ypsilon.jpg) | 84 | 15.58 | 11.43 | 61.47 |
| [Production design, profile](https://www.lancia.fr/content/dam/lancia2023/fr/dimension/FR_Ibrida.png) | 50 | 17.92 | 15.89 | 42.13 |
| [Left side on tarmac](https://www.wrcwings.tech/wp-content/uploads/2025/09/side-fast.jpg) | 134 | 20.53 | 13.88 | 62.22 |
| [Right side in the service park](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally26.jpeg.webp?itok=lT38teDw) | 127 | 23.04 | 16.23 | 96.26 |
| [Side in motion](https://www.wrcwings.tech/wp-content/uploads/2026/03/GryazinSD-scaled.jpg) | 131 | 24.22 | 14.55 | 91.50 |
| [Rear quarter in low light](https://www.wrcwings.tech/wp-content/uploads/2025/09/side-rear-view.jpg) | 126 | 23.98 | 18.00 | 108.61 |
| [Front door open for service](https://www.wrcwings.tech/wp-content/uploads/2025/09/side-view.jpg) | 83 | 22.09 | 13.36 | 74.99 |
| [Forest stage, front quarter](https://www.wrcwings.tech/wp-content/uploads/2025/09/side-view-leo-rm-rallye.jpg) | 147 | 21.48 | 12.95 | 65.26 |
| [Front three-quarter view in a bend](https://lancia-corsehf.com/img/modules/totblog/620-image-e97ba70eed22b6ff50ffb3cda5cace83.jpg) | 155 | 14.03 | 8.74 | 39.85 |
| [Wheel lift on a crest](https://lancia-corsehf.com/img/modules/totblog/686-image-5aafd7cce4ed442ed3a07f3cbe83b5ca.jpg) | 126 | 12.25 | 7.35 | 33.83 |
| [Rear three-quarter view on tarmac](https://lancia-corsehf.com/img/modules/totblog/687-image-f15f2b668200daa18525d3e6d4e8121e.jpg) | 127 | 16.72 | 11.60 | 75.60 |
| [Bonnet and front arches](https://www.wrcwings.tech/wp-content/uploads/2026/03/splitters-bona-50-scaled.jpg) | 145 | 18.27 | 10.66 | 50.73 |
| [Front view on loose ground](https://www.wrcwings.tech/wp-content/uploads/2026/03/front-Lancia-scaled.jpg) | 109 | 15.04 | 6.87 | 22.89 |
| [Driver side approaching a bend](https://www.wrcwings.tech/wp-content/uploads/2026/03/roof-scoops-scaled.jpg) | 120 | 22.47 | 13.17 | 105.13 |
| [Wing tip and mounting feet](https://www.wrcwings.tech/wp-content/uploads/2026/03/alerons-bona-66-scaled.jpg) | 24 | 75.52 | 25.94 | 144.60 |
| [Wing and rear window from above](https://www.wrcwings.tech/wp-content/uploads/2026/03/rear-wing-rera-scaled.jpg) | 64 | 38.67 | 16.12 | 52.74 |
| [Rear arches on a crest](https://www.wrcwings.tech/wp-content/uploads/2026/03/rear-all2-scaled.jpg) | 146 | 19.11 | 10.19 | 68.76 |
| [Inner wing face](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally25.jpeg.webp?itok=05zsnc4M) | 36 | 74.39 | 32.62 | 98.95 |
| [Rear shoulder and back door](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally22.jpeg.webp?itok=XHrgZXbL) | 82 | 38.53 | 22.76 | 79.60 |
| [Front bumper under the lamps](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally2.jpeg.webp?itok=pO1fHTx7) | 128 | 22.28 | 15.56 | 129.49 |
| [Door pillars and glazing, display car](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally24.jpeg.webp?itok=-9nHxvnI) | 19 | 59.54 | 50.90 | 153.71 |
| [Rear shoulder and bumper](https://vauhdinmaailma.fi/sites/default/files/styles/wide/public/2026-01/Lancian-Rally23.jpeg.webp?itok=6C7tQxGG) | 133 | 25.28 | 17.04 | 93.83 |
| [Lower grille on gravel](https://immagini.alvolante.it/sites/default/files/news_galleria/2025/09/lancia-ypsilon-rally2-hf-integrale_3.jpg) | 142 | 19.28 | 10.09 | 52.49 |
| [Indoor front view](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0185-W-scaled.jpeg?fit=1024%2C768&ssl=1) | 122 | 21.14 | 11.60 | 84.05 |
| [Door open at a display](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0074-W.jpeg) | 78 | 24.70 | 12.97 | 90.15 |
| [Front shoulder and arch](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_9989-W-2.jpeg) | 125 | 28.02 | 16.63 | 84.78 |
| [Head-on grille view](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0178-W.jpeg) | 86 | 25.62 | 13.35 | 44.58 |
| [Upper lighting and left projector](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0110-W.jpeg) | 31 | 84.53 | 25.38 | 100.61 |
| [Wing and leading edge from above](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0128-W.jpeg) | 15 | 60.39 | 27.55 | 87.56 |
| [Rear wheel and rocker](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0133-W.jpeg) | 71 | 35.93 | 24.30 | 83.65 |
| [Low front quarter](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0156-W-1.jpeg) | 89 | 29.93 | 18.11 | 71.59 |
| [Upper foil and side plate](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0161-W.jpeg) | 17 | 51.14 | 24.64 | 52.18 |
| [Roof and leading side window](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0163-W.jpeg) | 59 | 37.60 | 23.37 | 88.15 |
| [Door handles and waist line](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0166-W.jpeg) | 84 | 23.00 | 17.65 | 92.41 |
| [Bonnet edge and lighting bar](https://www.rallytime.eu/wp-content/uploads/2025/11/IMG_0167-W.jpeg) | 50 | 63.13 | 18.55 | 68.97 |
| [Side profile on a pale background](https://cdn-cpfgb.nitrocdn.com/dRxFEBZBvMUrSIsoXplluqPbGwZVXSCF/assets/images/optimized/rev-02e03fe/dirtfish-editorial.s3-accelerate.amazonaws.com/2025/09/Screenshot-2025-09-02-at-17.55.23-1600x500.png) | 165 | 15.44 | 8.76 | 57.59 |
| [Lower projector and grille](https://news.mynavi.jp/article/20260629-4643458/images/img20260629-6884-187zj95.jpeg) | 38 | 48.84 | 17.71 | 78.10 |
| [Rear spoiler mounting](https://news.mynavi.jp/article/20260629-4643458/images/img20260629-6884-1rkfzz7.jpeg) | 28 | 94.65 | 34.06 | 117.54 |
| [Tail and rear diffuser](https://news.mynavi.jp/article/20260629-4643458/images/img20260629-6884-1mrk0a2.jpeg) | 88 | 19.66 | 10.70 | 68.77 |
| [Rough surface, front three-quarter view](https://news.mynavi.jp/article/20260629-4643458/images/img20260629-6884-1co1kos.jpeg) | 148 | 14.44 | 7.86 | 36.36 |
| [Front on a crest](https://news.mynavi.jp/article/20260629-4643458/images/img20260629-6884-p4d8nz.jpeg) | 115 | 11.57 | 6.14 | 26.71 |
| [Roof line in a hairpin](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_000.jpeg) | 162 | 14.35 | 10.26 | 63.34 |
| [Front track and wheel openings](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_001.jpeg) | 149 | 12.70 | 7.50 | 37.52 |
| [Rear wheel in a slow turn](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_005.jpeg) | 140 | 14.80 | 9.97 | 39.10 |
| [Front on a wooded road](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_006.jpeg) | 118 | 14.83 | 7.89 | 42.26 |
| [Headlamp strip and bonnet shoulders](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_009.jpeg) | 148 | 17.59 | 10.46 | 46.33 |
| [Front view, wheels turned](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_011.jpeg) | 144 | 13.13 | 7.46 | 40.60 |
| [Bonnet and splitter in motion](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_015.jpeg) | 108 | 18.54 | 9.45 | 56.53 |
| [Raised front in service](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_018.jpeg) | 101 | 21.09 | 11.30 | 38.95 |
| [Wing and rear bumper on stage](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_025.jpeg) | 129 | 21.62 | 13.84 | 75.15 |
| [Outside shoulder on gravel](https://upload.wikimedia.org/wikipedia/commons/6/6a/Lancia_Ypsilon_Croatia_Rally_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original) | 142 | 20.80 | 12.44 | 71.39 |
| [Front and side arches](https://moparinsiders.com/wp-content/uploads/2025/11/LANCIAYPSILONHFINTEGRALE-3-scaled.jpeg) | 149 | 16.81 | 9.67 | 43.04 |
| [Near head-on, road camber](https://moparinsiders.com/wp-content/uploads/2025/11/NewLanciaYpsilonRally2HFIntegrale-7.jpeg) | 102 | 22.91 | 9.67 | 35.66 |
| [Side window and upper lamp](https://moparinsiders.com/wp-content/uploads/2025/11/LANCIAYPSILONHFINTEGRALE-2.jpeg) | 147 | 21.52 | 13.63 | 61.51 |
| [Front under show lighting](https://www.italpassion.fr/wp-content/uploads/2025/11/lancia-ypsilon-rally2.jpg) | 111 | 29.22 | 14.35 | 58.08 |
| [Rear quarter, white test car](https://topgir.com.ua/wp-content/uploads/2026/12/lancia-ypsilon-hf-integrale-3.jpg) | 159 | 20.22 | 13.43 | 68.07 |
| [Front in dappled light](https://img-api.cloud.mediaset.net/api/images/kn/v2t/106148937/image_gallery/ms/1200/675?r=6) | 74 | 10.71 | 5.82 | 25.62 |
| [Nose on a loose surface](https://www.wrcwings.tech/wp-content/uploads/2026/03/portada.jpg) | 110 | 14.42 | 5.61 | 37.19 |
| [Front corner at the show](https://upload.wikimedia.org/wikipedia/commons/b/b2/Lancia_ypsilon_rally2_hf_integrale_rally_race_meeting_2026.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original) | 133 | 30.59 | 17.38 | 72.92 |
| [Side at speed](https://moparinsiders.com/wp-content/uploads/2025/11/NewLanciaYpsilonRally2HFIntegrale-5-scaled.jpeg) | 153 | 15.72 | 10.13 | 62.68 |
| [High front quarter](https://images.dailyrevs.com/0000/v3/Lancia/68c8f5e75966bb840dc82069/2026-ypsilon-rally2-hf-integrale-lancia-6j6f505ju1y6kzrmw.jpeg) | 112 | 14.27 | 8.31 | 31.35 |
| [Front fender and near side](https://moparinsiders.com/wp-content/uploads/2025/11/LANCIAYPSILONHFINTEGRALE-scaled.jpeg) | 154 | 18.10 | 12.00 | 46.71 |
| [Doors and mirror](https://www.italpassion.fr/wp-content/uploads/2025/09/lancia-hf-integrale-0.jpg) | 49 | 25.59 | 22.02 | 74.53 |
| [Jump, straight-on view](https://www.racecar-engineering.com/wp-content/uploads/2026/10/XPB_1437170_HiRes.jpg) | 108 | 15.96 | 6.14 | 32.53 |
| [Front and sill in the service park](https://www.italpassion.fr/wp-content/uploads/2025/11/lancia-miki.jpg) | 137 | 18.40 | 11.56 | 41.27 |
| [Outside arch in a slide](https://www.media.stellantis.com/cache/e/2/3/2/4/e232449c5efd5aed8f1ae86fac36e1aaea1a0524.jpeg) | 152 | 13.15 | 8.44 | 37.43 |
| [Both wheels and rear door](https://dirtfish-editorial.s3-accelerate.amazonaws.com/2026/05/V86Al6fV-YpsilonHFIntegrale-RallydiFoligno-780x520.jpg) | 112 | 15.56 | 12.23 | 46.49 |
| [Rear suspension under load](https://motori.quotidiano.net/wp-content/uploads/2025/09/Lancia-Ypsilon-HF-Integrale-1-scaled.jpg) | 114 | 18.12 | 9.66 | 38.09 |
| [Rear design illustration](https://stellantis3.dam-broadcast.com/medias/domain12808/media110152/3045789-64qpj5qo7a-whr.jpg) | 114 | 18.72 | 11.55 | 53.68 |
| [Grille and lower corners on a crest](https://www.media.stellantis.com/cache/9/4/9/3/d/9493dc197089ceaeddd49ad4039f3e76b14164d2.jpeg) | 107 | 15.66 | 7.78 | 49.63 |
| [Projectors and belt line](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_020.jpeg) | 153 | 18.48 | 11.77 | 97.78 |
| [Roof scoop and triangular apron](https://www.italpassion.fr/wp-content/uploads/2025/09/lancia-hf-integrale-1.jpg) | 136 | 25.51 | 14.76 | 53.65 |
| [Outer rear lamp and wing](https://www.italpassion.fr/wp-content/uploads/2025/09/lancia-hf-integrale-3.jpg) | 95 | 27.11 | 17.79 | 64.93 |
| [Side and rear arch in motion](https://www.italpassion.fr/wp-content/uploads/2025/09/lancia-hf-integrale-5.jpg) | 128 | 24.87 | 17.44 | 69.05 |
| [Rear bumper on snow](https://www.racecar-engineering.com/wp-content/uploads/2026/10/gryazin.jpg) | 121 | 15.57 | 11.09 | 51.93 |
| [Leading corner on rough gravel](https://www.media.stellantis.com/cache/0/c/c/0/f/0cc0f08e14a9d393954c74d471cec0986c90bdbc.jpeg) | 125 | 20.66 | 10.21 | 52.26 |
| [Side on a narrow road](https://www.italpassion.fr/wp-content/uploads/2025/11/lancia-ypsilon-rally2-3.jpg) | 126 | 18.07 | 10.99 | 43.00 |
| [Roof, aerials and wing from above](https://stellantis3.dam-broadcast.com/medias/domain12808/media109742/2922630-h8ty0u7160.jpg?dl=true&fileName=new-lancia-ypsilon-rally2-hf-integrale.jpeg) | 146 | 20.91 | 13.08 | 60.27 |
| [Unlettered body, side](https://www.italpassion.fr/wp-content/uploads/2026/08/lancia-rally2.jpg) | 170 | 20.03 | 12.54 | 56.21 |
| [Unlettered body, nose](https://www.italpassion.fr/wp-content/uploads/2026/08/lancia-rally2-2.jpg) | 101 | 32.62 | 12.96 | 57.80 |
| [Unlettered body, tail](https://www.italpassion.fr/wp-content/uploads/2026/08/lancia-rally2-0.jpg) | 105 | 33.17 | 20.10 | 112.59 |
| [Full rear width under show lighting](https://cdn.motorsport.com/images/mgl/6b8jpw32/s1000/lancia-ypsilon-hf-integrale.jpg) | 75 | 39.57 | 18.84 | 90.64 |
| [Pillar and cage detail](https://cdn.motorsport.com/images/mgl/01QdKpr0/s1000/lancia-ypsilon-hf-integrale.jpg) | 18 | 56.81 | 27.15 | 97.85 |
| [Upper grille and strip lighting](https://cdn.motorsport.com/images/mgl/Y9lL7Zq2/s1000/lancia-ypsilon-hf-integrale.jpg) | 9 | 89.42 | 15.67 | 35.34 |
| [Inside the open front door](https://www.rallytime.eu/wp-content/uploads/2025/09/Lancia-Ypsilon-HF-Integrale-Rally2-Foto-Jean-Luc-Vallier_5.jpeg) | 122 | 24.25 | 13.68 | 71.23 |
| [Bonnet and hatch open](https://www.rallytime.eu/wp-content/uploads/2025/09/Lancia-Ypsilon-HF-Integrale-Rally2-Foto-Jean-Luc-Vallier_3.jpeg) | 105 | 12.60 | 10.65 | 39.26 |
| [Hatch open, rear mounting points](https://www.rallytime.eu/wp-content/uploads/2025/09/Lancia-Ypsilon-HF-Integrale-Rally2-Foto-Jean-Luc-Vallier_2.jpeg) | 71 | 20.40 | 14.24 | 78.41 |
| [Raised rear, wing and hatch](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_019.jpeg) | 79 | 17.00 | 11.93 | 41.02 |
| [Hatch aperture and boot floor](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_004.jpeg) | 36 | 53.19 | 24.17 | 61.93 |
| [Rear brake and strut](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_010.jpeg) | 27 | 65.59 | 30.27 | 75.48 |
| [Front brake and cooling lines](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_016.jpeg) | 41 | 63.94 | 31.02 | 101.25 |
| [Open engine compartment](https://cdn-webcartop.com/wp-content/uploads/2026/12/261202_ypsilon_rally_017.jpeg) | 21 | 82.08 | 26.39 | 80.92 |
| **All views** | 9640 | 22.15 | 12.73 | 153.71 |

### Running gear and damage

* The [airbox](https://lancia-corsehf.com/en/a26-airbox/12092-a26-airbox.html), [turbo](https://lancia-corsehf.com/en/a27-turbo/12093-a27-turbo.html), [engine cooling](https://lancia-corsehf.com/en/b12-engine-cooling/12099-b12-engine-cooling.html), [exhaust](https://lancia-corsehf.com/en/b21-exhaust-line/12100-b21-exhaust-line.html), [transmission](https://lancia-corsehf.com/en/c23-gearbox/12103-c23-gearbox.html), [drive shafts](https://lancia-corsehf.com/en/c71-driveshaft/12126-c71-driveshaft.html), [gearbox cooler](https://lancia-corsehf.com/en/c81-gearbox-cooling/12127-c81-gearbox-cooling.html) and [rear cooler](https://lancia-corsehf.com/en/c82-reardiff-cooling/12128-c82-cooling-rear-differential.html) have separate service geometry. The inlet has a closed ribbed wall. The exhaust turns over the rear cradle and continues to the centre outlet. The [static pair table](service_pairs.csv) records 1,653 pairs of service groups. There are 98 overlaps, including casing joints, fasteners, pipe ends and hangers. The tank now has a high return fitting. It clears the timing chest, wiring, valve drive and inner arch. The brake feeds clear the subframe, the sensor lead clears the heat shield and the dipstick clears the alternator. The recorded bounds describe the triangles involved. Actual penetration depths and clearance under drivetrain movement remain unmeasured.
* The [rear stabiliser diagram](https://lancia-corsehf.com/en/e26-arb-connecting-rod-rear/12144-e26-arb-connecting-rod-rear.html) and [related drawing](https://boutique.citroenracing.com/en/c3-rally2/5398-e26-arb-connecting-rod-rear.html) share lever references 904600258C and 904600268C. The in-game lever and link lengths are estimated. Each blade rotates around its shaft. The [link and steering measurements](links.csv) show a change below 0.001 mm in drop-link lengths. Each front steering shank is 329.7 mm long and sits 27 mm inside the moving boot. The [42 mounting contacts](interfaces.csv) and [travel record](interfaces_travel.csv) distinguish the brackets and couplings from other parts. Four rear bushing parts touch the subframe intermittently. [Their centres](toe.csv) remain on the mounts within 0.001 mm. The simplified wheel path still changes the rear toe-rod span from 454.93 to 471.00 mm.
* The [front brake](https://lancia-corsehf.com/en/f21-front-caliper/12152-f21-front-caliper.html) and [rear brake](https://lancia-corsehf.com/en/f41-rear-caliper/12156-f41-rear-caliper.html) both sit in front of their respective axles. The [gravel front](https://lancia-corsehf.com/en/f11-front-brake-disc-gravel/12151-f11-front-brake-disc-gravel.html) and [rear discs](https://lancia-corsehf.com/en/f31-rear-brake-disc-gravel/12155-f31-rear-brake-disc-gravel.html) measure 300 × 33 mm. The [tarmac front](https://lancia-corsehf.com/en/f11-front-brake-disc-tarmac/12150-f11-front-brake-disc-tarmac.html) and [rear discs](https://lancia-corsehf.com/en/f31-rear-brake-disc-tarmac/12154-f31-rear-brake-disc-tarmac.html) measure 355 × 32 mm. The [rim listing](https://lancia-corsehf.com/en/e31-rim/12145-e31-rim.html) gives 7 × 15 and 8 × 18 sizes. The bolt circle of 122 mm is an estimate from the stud and disc radii in views 93–94. The two scale estimates were about 122 and 123 mm. The [wheel fit table](wheelsizes.csv) covers 60 corner, tyre and detail combinations. [Rotating rim checks](detailed_clearance.csv) cover 32 detailed combinations at 72 angles each.
* The front splash panel now folds around two cooling collars. A separate hose enters the rear wheel well. The [225 running positions](locks.csv) cover 140 mm droop through 100 mm compression and nine steering angles. The [drive shafts, steering rods and damper hoses](articulation.csv) clear one another outside their connections. Each [brake hose](brakeLines.csv) uses five equal spans with 282 mm of moving length in front and 279 mm at the rear. The 900 measured hoses stayed within 0.001 mm of those lengths. Wheel motion tests found no crossings in 9,000 brake-line checks and 9,000 caliper and duct-rib checks. See also [wheelhouse inserts](insert.csv) and [connected bumper regions](cover_groups.csv).
* [Cabin clearance](crew.csv) covers 471 seated poses and 153 pedal strokes. [Additional arm checks](arms.csv) cover 264 steering and handbrake poses. See [door cards](cardcheck.csv), [lamp visibility](visibility.csv), [night opening](nightmotion.csv) and [night travel](nighttravel.csv). The upper light strip now sits clear of the brow and central divider in all 96 sampled projection checks. With the new hinge axis, both top corners of the hatch clear the quarter panels even at 0.0004 and 0.001 radians of travel. Those two positions had come within the numerical tolerance of the old test.

### Changes shared with other cars

* The brake-disc builder now shares vertices within each sector and winds both caps and both walls consistently. Across all 54 cars, high-detail ring vertices went from 257,408 to 138,720. The [direction scan](directions.csv) checks the indexed moving-part buffers at three levels. It found no reversed, collapsed or non-finite ring triangles among 391,104 checked. The [mounting audit](brake_health.csv) includes the rear brake-line coordinate fix and 1,008 piston mounts across the cars using this caliper design.
* Wing and mirror strikes use each raised panel's current position. A released part starts from the position and orientation where it detached. A quiet restore clears its attached copy without creating debris. The [216 release cases](carried_parts.csv) exercise all six Rally2 cars at three detail levels. Each case checks the fitting and its parent. The test includes removing the owner panel after the fitting.
* The extra hatch strut draw is allocated only when the liftgate is active. The normal driving mesh keeps the existing draw-call limit. The collision and mesh checks are sampled. Further work on the physical damage model is tracked separately.

## Tyres and moving parts

The [mounted-wheel tests](mounted.csv) found no intersections in 22,656 samples. The fitted wheels use the game's road and gravel settings, including alignment and suspension travel. The additional stress test turns, compresses and spins the wheels independently. Each sample represents one wheel on one mesh. These are discrete tests. A damaged car or a position between samples can still produce contact.

To repeat the mounted-wheel tests from this checkout, run `sh sweep.sh ../../../index.html h 37` in [src/round346/audit](../round346/audit). Repeat with `l` and `v`. The [test notes](../round346/README.md#repeating-the-checks) list the tools.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 10,582 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 1,290 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 6 panels and 12 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 924 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No moving parts cross the checked shell or supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Initial opening](firstmotion.csv) | 156 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 5,979–5,994 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 637 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.
