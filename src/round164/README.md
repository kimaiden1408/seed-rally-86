# Build 164 · Rally2

[Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/rally2-164/src/round164/Seed-Rally-86-164-Rally2-Solo.html) · [Compare the six cars](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/rally2-164/src/round164/Seed-Rally-86-164-Rally2-Views.html) · [Setup data](Seed-Rally-86-164-Rally2-Setups.csv) · [Previous build](../round163/README.md)

Download either HTML file and open it in a browser. The game opens with Dunlin selected on a fresh profile. The comparison page works offline and lets you switch surface, camera, C3 grip and gear sets. Its studio views identify the wheel kit independently of the selected table.

## Recommended setups

Select a Rally2 car and open **Car setup**. To replace an older saved setup for this car and surface, choose **Recommended** and **Save setup**. **View specs with these settings** previews a draft, and the surface tabs show standard recommendations. Dunlin and Jacana also have a **Gear set** selector under **Gearing**. It loads the matching final drive, which you can change separately.

All six use a five-speed sequential gearbox, a rigid interaxle coupling, front and rear plate differentials and a handbrake that disconnects rear drive. Each has a 1,230 kg baseline plus 160 kg for the crew. Front and rear values are listed in that order.

| Car | Reference | Rating | Simulated peak torque | Gravel springs | Dry tarmac springs | Tarmac discs |
|---|---|---:|---:|---:|---:|---:|
| Avocet 16T | 2025 Škoda Fabia RS Rally2 | 216 kW | 432 Nm | 26 / 21 | 53 / 46 | 355 / 355 |
| Siskin 16T | 2024 Toyota GR Yaris Rally2 | ≈210 kW | ≈410 Nm | 24 / 21 | 49 / 44 | 355 / 300 |
| Dunlin 16T | 2023 Citroën C3 Rally2 | 282 bhp | 420 Nm | 20 / 20 | 55 / 50 | 355 / 355 |
| Jacana 16T | 2025 Hyundai i20 N Rally2 | 300 HP | 350 Nm | 23 / 17.5 | 47 / 42.5 | 355 / 355 |
| Pipit 16T | 2026 Lancia Ypsilon Rally2 HF Integrale | 287 CV | 425 Nm | 23 / 20 | 52 / 47 | 355 / 355 |
| Ouzel 16T | 2019 Ford Fiesta R5 Mk II / Rally2 | 290 bhp | 475 Nm | 24 / 20 | 51 / 43 | 355 / 355 |

Spring rates are in N/mm with an assumed 1∶1 strut motion ratio. Disc diameters are in mm. All six use 300 mm gravel discs. Rim diameter determines the discs in both the mesh and the brake solver. Speeds shown for each gear are calculated from the tyre radius at the rev limit with zero slip.

![Six cars with the dry tarmac settings](overview164.jpg)

## Evidence and model limits

The CSV has four nominal surfaces per car and two additional C3 grip conditions. Dry examples use 15 °C, snow uses −5 °C and the generic mixed example uses equal parts gravel and asphalt. The recommendations use the actual road mix and weather when available. Cold tyre pressures come from the simulation. The 2 bar Citroën workshop pressure is a static measurement condition.

- **Dunlin** uses the gravel Evo and three tarmac spring, alignment and differential sheets. Tarmac switches to the medium sheet at 25% simulated wetness and the low sheet at 60%. These thresholds are simulation choices. Front and rear line pressures of 30 and 21 bar give the model a 58.82% front setting. The gravel ride datums of 168 / 188 mm and tarmac datums of 111 / 134 mm give changes of −57 / −54 mm. Per-wheel toe uses nominal rim diameter, with positive values pointing in. The fixed liners stay at the same body coordinates with the 1,618 mm track.
- **Jacana** uses Hyundai's standard option 4 gearbox and offers options 1 and 2. Spring rates, bar positions, ramp angles and friction faces come from the manual. Preloads are choices from the spring stack examples. The model interprets the manufacturer's HP as mechanical horsepower.
- **Siskin** uses the three-cylinder layout and a 355 / 300 mm tarmac brake combination. Power, torque and wheelbase are provisional. **Avocet** uses the published power and torque, with gearing chosen for about 200 km/h on gravel. **Pipit** uses the Italian metric CV rating. **Ouzel** uses the Mk II rating and the dimensions in the homologation summary.
- **Simulation estimates** include undocumented ratios, weight distribution, centre of gravity, tracks where unavailable, aerodynamic coefficients, intermediate torque values, some peak speeds, damper curves, effective bar rates and unsourced alignment and differential settings. Ramp angles and friction faces remain visible separately. The lock fraction estimate is 0.039 × active faces × cotangent of the ramp angle, capped at 95%. A 90° ramp contributes zero beyond preload. The game retains its 1–20 damper scales. Neither these conversions nor the mixed and winter baselines are factory setup sheets.

![Dunlin technical sheet](sheet164.png)

## References

- **Avocet** · [Škoda Motorsport](https://www.skoda-motorsport.com/en/skoda-fabia-rs-rally2/) · [Powertrain](https://www.skoda-motorsport.com/en/skoda-fabia-rs-rally2/powertrain/) · [Technical background](https://www.skoda-storyboard.com/en/press-kits/skoda-fabia-rs-rally2-press-kit/drive-newly-developed-turbo-engine-sequential-gearbox-and-all-wheel-drive/)
- **Siskin** · [Toyota Gazoo Racing](https://newsroom.toyota.eu/gr-yaris-rally2-granted-fia-homologation/) · [Output report](https://tn.nova.cz/auto/clanek/564998-kladivo-na-fabii-trivalcova-raketka-dokaze-konecne-zavodit-se-souteznimi-skodovkami) · [Technical report](https://leadlap.de/neue-marke-in-der-drm-2025-das-ist-die-technik-hinter-dem-toyota-gr-yaris-rally2/)
- **Dunlin** · [Citroën Racing](https://www.media.stellantis.com/em-en/citroen-racing/press/c3rally2-fighting-on-all-fronts) · [SADEV ratios](https://raceandrally.com/products/ratio-options-c3-rally-2) · [Manual](https://boutique.citroenracing.com/fr/download-documentation/735-c3-rally2#page=128) · [Setup archive](https://raceandrally.com/collections/c3-rally-2-setup-sheets) · [Gravel Evo](https://raceandrally.com/cdn/shop/files/Setup_Base_Gravel_210329_Evo_b_a897fc21-ef31-4984-b125-27641f30dfed.pdf?v=16635021380231504479) · [High grip](https://raceandrally.com/cdn/shop/files/Setup_Base_Asphalte_EVO_230921_Good_Grip.pdf?v=29436600003219250) · [Medium grip](https://raceandrally.com/cdn/shop/files/Setup_Base_Asphalte_EVO_230921_Medium_Grip_0fc78fb1-8350-4065-b16e-07f97b4830eb.pdf?v=6924916959709771685) · [Low grip](https://raceandrally.com/cdn/shop/files/Setup_Base_Asphalte_EVO_230921_Low_Grip_77825233-a84b-4c52-a962-56f8d0fe442e.pdf?v=16118189778160255613)
- **Jacana** · [Hyundai technical data](https://motorsport.hyundai.com/Corporate%20Site/Car%20Spec/i20%20N%20Rally2/Hyundai%20Rally2%20Tech%20Specs.pdf#page=1) · [Customer manual v4](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=21)
- **Pipit** · [Stellantis Italia](https://www.media.stellantis.com/it-it/lancia/press/lancia-scrive-un-nuovo-capitolo-nella-storia-dei-rally) · [Lancia Corse HF](https://lancia-corsehf.com/en/blog/documentations-lancia-corse-hf/77-lancia-ypsilon-rally2-hf-integrale) · [Order sheet](https://www.globalmotorsport.cz/user/documents/upload/Lancia/gm_order_form_lancia_ypsilon_rally2_2025%20%281%29.pdf#page=2)
- **Ouzel** · [M-Sport Mk II](https://www.m-sport.co.uk/_files/ugd/89553f_621ede2335ac4c48a5cb1abb1f96d215.pdf#page=1) · [OMAE A 5775](https://www.omae-epa.gr/images/documents/2022/Tech_List_SPECS_Popular_A_N_R_Rally_2022.pdf#page=5)

## Verification

| Check | Result |
|---|---|
| [Physics and transmission](verify164.cjs) | 54 setup cases and 81 gear-set combinations. 24 seven-second driving runs at 240 Hz per build. Both builds exported identical setup data. |
| [Rally2 rendering](audit164.csv) | 240 combinations across four quality levels, day and night, and five wheel configurations. All 32 headings per case met the budget with 4,518–5,999 road triangles and four calls. Full detail with crew reaches 42,326 triangles. No shell edge, winding or non-manifold warnings. |
| [Fleet regression](regression164.csv) | 152 day and night cases across 38 cars at high and very low quality passed each car's budget. |
| [Dunlin wheel openings](clearance164.csv) | No crossings across 32 straight-wheel mesh cases. Minimum projected clearance was 57 mm at rest, 52.45 mm at +50 mm and 2.53 mm at +100 mm. These samples do not cover every simultaneous steering and suspension position. |
| [Panel and light tests](rally164-crashes.csv) | 72 deterministic day and night scenarios covered bonnet, hatch, both front doors, scuff and headlight damage with restoration. The [test function](impact164.js) takes a car index, scenario and kit in an isolated game page. |
| Browser and packaging | Six technical sheets on four surfaces, two extra grip tabs, gear selection, save and reset, and stage launches in Solo and web builds passed. All 67 existing web tests passed. Both compressed files decompress to the exact web HTML. |

From the repository root, run the following to test the web build and generate a fresh CSV. The optional output path can be omitted.

```sh
node src/round164/verify164.cjs index.html /tmp/rally2-setups.csv
```
