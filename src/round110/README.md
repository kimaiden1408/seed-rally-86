# Seed Rally 86 · Group B drivetrains and controls · Build 110

Select one of the eight factory cars and open **Looks → Interior**. Use **Shifter**, **Pedals** or **Engine bay** to inspect the installed hardware. Drag in the cabin to look around. The sheets below isolate the engines and running gear by hiding the body and crew in the test renderer. The in-game engine view opens the car’s cover.

[![Engines, levers and footwells for the eight Group B cars](overview.jpg)](overview.jpg)

[Photo and technical sources](sources.json) · [Geometry and motion results](measurements.json) · [Previous cockpit views](../round109/README.md)

## What the models represent

These are photo-informed reconstructions within the existing wheelbases and cabins. The control layouts, visible hardware and mount styles follow the competition references where visible. Hidden mechanisms, dimensions, clearances and routing are fitted estimates. All eight retain the simulator’s left-hand-drive seating. The short 037 and Maxi rear bays constrain the lengths of the block and bellhousing. Handbrake bracket locations and pedal travel have no verified factory coordinates.

The moving levers, foot plates and driver share their pivot points. Foot targets follow the pedal arc, including the opposite motion of the Porsche floor pivots. The fixed clevises, cross pins, pedal mounts and tunnel stay with the cabin. Small holes in pedal plates are drawn as dark faces. Custom knobs still use the Workshop shape.

The physics update changes gear ratios, reverse where supported and the selected differentials. It uses the existing engine torque curves, boost and clutch models. The turbocharger, blower, external housings, pipes and pulleys are static visual parts. Internal gears, impellers and pistons are not individually simulated. The RS200 input animation assumes the clutch is engaged. Case detail loads on demand for inspection and can also appear after panel damage. Custom engine builds keep their configurable engine geometry.

## Factory gearing

Base final drive includes any selected transfer reduction. Stage setup and tyre choices can change effective gearing. The table shows the factory values before those adjustments. The simulator’s plate preload, ramps and viscous coefficients remain estimates. These changes can affect stage times.

| Car and full sheet | Forward ratios | Reverse | Base final | Front / centre / rear |
|---|---|---:|---:|---|
| [Audi Sport quattro S1 E2](ardent_5t.jpg) | 3.500 · 2.273 · 1.706 · 1.318 · 1.040 · 0.889 | 3.455 | 4.625 | plate / locked / plate |
| [Lancia Rally 037 Evo 2](vespera_sc.jpg) | 2.417 · 1.706 · 1.368 · 1.167 · 1.000 | 2.867 | 5.625 | — / — / plate |
| [Peugeot 205 Turbo 16 E2](petrel_m4.jpg) | 2.923 · 1.944 · 1.480 · 1.170 · 0.970 | 3.154 | 5.120 | plate / viscous / plate |
| [Ford RS200](halberd_x4.jpg) | 3.091 · 2.143 · 1.688 · 1.368 · 1.143 | 3.083 | 5.066 | viscous / viscous / viscous |
| [Lancia Delta S4 Corsa](mamba_tc.jpg) | 2.538 · 1.706 · 1.250 · 1.000 · 0.840 | 2.500 | 5.682 | plate / viscous / plate |
| [Porsche 911 SC/RS (954)](tasman_6r.jpg) | 3.182 · 2.188 · 1.480 · 1.170 · 0.970 | 3.300 | 4.190 | — / — / plate |
| [MG Metro 6R4](bantam_6x.jpg) | 2.938 · 2.263 · 1.696 · 1.300 · 1.091 | 3.000 | 5.522 | plate / viscous / plate |
| [Renault 5 Maxi Turbo](corbeau_maxi.jpg) | 3.250 · 2.235 · 1.619 · 1.261 · 1.036 | 3.182 | 3.889 | — / — / plate |

## Car-by-car inspection

### 1 · [Audi Sport quattro S1 E2](ardent_5t.jpg)

Front longitudinal five, a single turbo, a forward charge cooler and a gearbox behind the engine. The H-pattern selector uses a short alloy shaft, a round top and a raised metal pivot. The three face plates and the footrest have separate drilling patterns. The six-speed manual and locked centre represent a selected setup. Audi also ran other transmissions. The six-speed gear data do not prove an exact manual chassis match.

[In-game sheet](ardent_5t.jpg) · [Cockpit photo](https://i.auto-bild.de/ir_img/1/6/1/1/4/6/7/_DSC8363-44ac7996c67d5226.jpg?impolicy=leadteaser) · [Gallery](https://www.autobild.de/artikel/audi-sport-quattro-s1-e2-im-test-1985-mitfahrt-in-der-rallye-legende-9736691.html) · [Technical source 1](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=2) · [Technical source 2](https://a1.myautoworld.com/9431) · [Technical source 3](https://tech-racingcars.wikidot.com/audi-sport-quattro-s1)

### 2 · [Lancia Rally 037 Evo 2](vespera_sc.jpg)

The four drives a Volumex blower by belt. The ZF transaxle sits aft of the engine. The cranked lever rises from a low, exposed casting. First is left and back. The handbrake lies to the driver’s side of the gear lever. This uses a listed competition set with direct fifth. The shorter first gear differs from the 1.875 set also described by the 037 archive.

[In-game sheet](vespera_sc.jpg) · [Cockpit photo](https://images.girardo.com/girardo/image/upload/2025/PS298%20-%201984%20Lancia%20037%20Group%20B%20-%20USA/1984_Lancia_037_Rally_Evo_2_Group_B_-_416-145_resize.jpg) · [Gallery](https://girardo.com/car/1984-lancia-037-rally-evo-2-group-b-9/) · [Technical source 1](https://www.lanciarally037.com/e-corsadati.htm) · [Technical source 2](https://www.lanciarally037.com/e-corsaprova.htm) · [Technical source 3](https://tech-racingcars.wikidot.com/lancia-rally-037)

### 3 · [Peugeot 205 Turbo 16 E2](petrel_m4.jpg)

The transverse turbo four sits behind the passenger, with the gearbox on the driver’s side. The centre transfer drives a front propeller shaft. A long bent selector with a wood-coloured pear grip pivots on a braced mount. The model uses a five-speed box. First and second use B-262 tooth counts. Third through fifth and the base final drive retain the game tune. Reverse uses a published T16 figure. These do not establish a complete E2 rally set.

[In-game sheet](petrel_m4.jpg) · [Cockpit photo](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2021.jpg?force_webp=true&w=700) · [Gallery](https://www.artcurial.com/ventes/4058/lots/7-a) · [Technical source 1](https://www.roadandtrack.com/car-culture/a43326218/ford-rs200-peugeot-205-t16-driving-group-b-rally-legends/) · [Technical source 2](https://www.motorsportmagazine.com/archive/article/november-2004/61/peugeot-205-t16/) · [Technical source 3](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=6) · [Technical source 4](https://usermanual.wiki/Porsche/01.889442575.pdf#page=57)

### 4 · [Ford RS200](halberd_x4.jpg)

The engine sends power forward to a five-speed transaxle. A separate parallel shaft returns power to the rear axle. The input shaft follows engine speed and the return follows rear wheel speed through the effective final drive. The ribbed gaiter and taller tunnel carry a stubby grey gear lever and a separate transfer selector. That second lever is fixed. The 37/63 split remains the game setup.

[In-game sheet](halberd_x4.jpg) · [Cockpit photo](https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1648810501DSC03343.jpg) · [Gallery](https://www.inveltcollection.com/ford-rs200-gr-b/p-55/) · [Technical source 1](https://www-live-dr.ricardo.com/projects/ford-rs200-drivetrain-solution) · [Technical source 2](https://s3cf792cad773e861.jimcontent.com/download/version/1501815917/module/12670981622/name/Ford%2520RS200_Owners_Manual.pdf#page=157) · [Technical source 3](https://tech-racingcars.wikidot.com/ford-rs200)

### 5 · [Lancia Delta S4 Corsa](mamba_tc.jpg)

The longitudinal four faces the other way from the 037. Its gearbox and transfer unit sit towards the crew. Both axle drives, the turbine and compressor, the belt-driven Volumex, a bypass and two cooler cores are modelled. The short ball-topped lever sits on a raised block alongside a steeper brake handle. The five-speed set and transfer pair follow 1986 figures.

[In-game sheet](mamba_tc.jpg) · [Cockpit photo](https://images.squarespace-cdn.com/content/v1/5cd2b26c7980b31c79517151/6e3e0d62-bc10-4859-91d9-2206c622dea3/Goodwood%2BFoS%2B-%2BLancia%2BDelta%2BS4.jpg) · [Gallery](https://www.raeburn-ward.com/lancia-delta-s4-group-b) · [Technical source 1](https://www.chelseamagazines.com/wp-content/uploads/2017/01/Racecar-Engineering-February-2017.pdf#page=49) · [Technical source 2](https://www.classicdriver.com/de/car/lancia/delta/1985/740664) · [Technical source 3](https://www.rallyssimo.it/2020/04/05/lancia-delta-s4-tecnica-2-la-trasmissione/) · [Technical source 4](https://tech-racingcars.wikidot.com/lancia-delta-s4)

### 6 · [Porsche 911 SC/RS (954)](tasman_6r.jpg)

The flat six sits behind the rear axle with a tail-facing fan, two rows of intake trumpets and a transaxle ahead. The cranked lever, narrow low tunnel and floor-hinged pedal cluster follow the rear-engined layout. The accelerator runs down to its hinge. First and second follow the short option in B-207. Third through fifth, reverse and the final drive retain the simulator settings.

[In-game sheet](tasman_6r.jpg) · [Cockpit photo](https://uncrate.com/p/2024/10/porsche-911-sc-rs-3.jpg) · [Gallery](https://uncrate.com/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie/) · [Technical source 1](https://supercarnostalgia.com/blog/porsche-911-sc-rs-954) · [Technical source 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601080201/homologation_form_number_207_group_b.pdf#page=34)

### 7 · [MG Metro 6R4](bantam_6x.jpg)

The naturally aspirated V6 has two banks of three inlet trumpets. The box sits forward of the engine, with a viscous centre coupling and a rear final drive in the sump area. A drilled pedal set, a straight shaft, a barrel grip and a handbrake on the passenger side distinguish the cockpit. The viscous coefficient of 1,750 is an estimate borrowed from the existing T16 model. The 35/65 distribution remains unchanged.

[In-game sheet](bantam_6x.jpg) · [Cockpit photo](https://msmproduction.s3-eu-west-1.amazonaws.com/s3fs-public/content/MG%20Metro%206R4/dscf9304-2.jpg) · [Gallery](https://www.motorsportmagazine.com/articles/rally/mg-metro-6r4-gallery/) · [Technical source 1](https://www.autozine.org/Archive/MG/classic/Metro_6R4.html) · [Technical source 2](https://www.6r4.com/6R4Transmission.htm) · [Technical source 3](https://tech-racingcars.wikidot.com/austin-mg-metro-6r4)

### 8 · [Renault 5 Maxi Turbo](corbeau_maxi.jpg)

The longitudinal turbo four uses a rear transaxle. A long dark grip and swept shaft rise from a low selector base beside the forward-facing handbrake. The competition gear set uses the corrected fourth gear of 29/23 from the B-267 erratum.

[In-game sheet](corbeau_maxi.jpg) · [Cockpit photo](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2021.jpg?force_webp=true&w=700%2Fwidth%3D10%2Fheight%3D10%2Fquality%3D50%2Fblur%3D3) · [Gallery](https://www.artcurial.com/ventes/4058/lots/11-a) · [Technical source 1](https://cdn.group.renault.com/ren/master/renault-classic/tools-and-services/Renault5TURBO.pdf.asset.pdf/d687c20fd2.pdf#page=24) · [Technical source 2](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=66) · [Technical source 3](https://tech-racingcars.wikidot.com/renault-5-maxi-turbo)

## Geometry and verification

| Factory car | High exterior | Very Low exterior | Extra inspection triangles | Minimum pedal clearance (mm) |
|---|---:|---:|---:|---:|
| Ardent 5T | 6932 | 6398 | 3764 | 204 |
| Vespera SC | 7063 | 6355 | 2168 | 31 |
| Petrel M4 | 6662 | 6064 | 3664 | 162 |
| Halberd X4 | 7299 | 6617 | 3688 | 23 |
| Mamba TC | 6579 | 5985 | 4302 | 18 |
| Tasman 6R | 6894 | 6168 | 3568 | 14 |
| Bantam 6X | 6248 | 5620 | 3964 | 113 |
| Corbeau Maxi | 6670 | 5852 | 2806 | 20 |

Clearance is the smallest model-space distance from a pedal’s leading edge to the inner face of the toe board across eleven samples of each stroke. The full-travel regression uses the actual game rigs. It checks both crew meshes, drives the high-detail animation through a shift and a handbrake pull, and checks all three pedal rotations. The separate simulation test launches every factory Group B car on a level surface, waits for an upshift under load, then applies the brakes with a short handbrake pull.

In measurements.json the control positions are millimetres measured left from the tunnel centreline, up from the floor and forward from the seat datum. Shift and brake pairs give pivot then grip. The pedals are clutch, brake and accelerator. Engine, shaft and gearbox coordinates are metres in the body frame. The recorded final drive is the base value.

Exterior counts include body, glass and trim. The eight high-detail exteriors total 54,347 triangles, down from 59,980 in build 109. The very low total is 49,059. The closed race model keeps the cases in the body batch. The inspection layer adds one mesh with a shared vertex-colour material per inspected car. The legacy inspector counts that mesh even after it has been hidden. It still flags open shell boundaries and its older total-triangle and draw-call targets. Counts alone do not establish frame rate on any particular device.

The software Chromium checks built all 54 factory cars. The eight Group B cars passed High, Very Low and night checks with finite geometry, no collapsed faces in the checked exterior and inspection meshes, and no non-manifold shell edges or winding conflicts. The browser smoke test also opened the control and engine views, checked ghost and custom looks, and started a stage. Physical device performance and individual chassis measurements remain unverified.

With the project server running and Playwright and Chromium available, run these checks from the repository root.

```sh
npm run verify
GALLERY_DIR=src/round110 REPORT=day.json node tools/models.cjs --software --drivetrain
LEVEL=vlow REPORT=low.json node tools/models.cjs --software --group-b
REPORT=night.json node tools/models.cjs --software --group-b --night
REPORT=fleet.json node tools/models.cjs --software
```
