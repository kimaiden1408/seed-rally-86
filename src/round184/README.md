# Shallop 22 · Group 4 service detail · Build 184

[Download the 28-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-184/src/round184/Seed-Rally-86-184-Shallop-Views.html) · [Download Solo 184](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/shallop-184/src/round184/Seed-Rally-86-184-Shallop-Solo.html) · [Model source](shallop184.js)

Open the downloaded HTML in a WebGL browser. Press **B** to compare Builds 183 and 184 at the same angle. Use **←** and **→** to change cameras, drag to look around, scroll to zoom and press **0** to reset. The steering and travel controls appear in views 18–26.

![Shallop 22 with both covers raised](service.png)

## Engine bay

| Build 183 | Build 184 |
|---|---|
| ![Earlier front compartment](engine183.png) | ![Shallop 22 engine bay](engine.png) |

FIA form 662 identifies the 2,174 cc rear-drive Chrysler Sunbeam Lotus in Group 4. The main photographic reference is the prepared French 1979 Sunbeam Lotus sold by Artcurial, also used for the cockpit in Build 183. The air cleaner, fittings and baggage arrangement follow that particular car. Preparations varied by team and event.

| Induction and cooling | Cylinder head and mounts |
|---|---|
| ![Twin side-draught carburettors](carburettors.png) | ![Ribbed Lotus cam covers and filler](cam-cover.png) |
| ![Cam timing drive and water pipes](timing.png) | ![Turret and brace](strut-plate.png) |
| ![Plan view of the engine](top.png) | ![Hinged bonnet reinforcement](bonnet.png) |

The crankcase, cylinder head, cam carriers and sprockets share an inclined local frame. Four intake runners connect two side-draught carburettors to the red-edged filter. The service mesh adds the return spring, fuel line, ignition leads, clamps and caps. The inner wings extend to the fixed wing returns and the front tunnel flange clears the tyres through steering and droop.

## Glass hatch and rear compartment

| Build 183 | Build 184 |
|---|---|
| ![Earlier load bay](hatch183.png) | ![Revised load bay](hatch.png) |

The rear glass lifts independently of the lamps, lock panel and floor. The workshop opens it with the bonnet. The small access plate opens in comparison view 12 only. The inset box and plumbing reproduce visible shapes in the reference without assuming the function of concealed components.

| Rear deck | Crew side |
|---|---|
| ![Alloy deck with access cover](deck.png) | ![Upright spare and blue straps](spare.png) |
| ![Recess under the cover](inspection.png) | ![Soft stowage and case](tool-bag.png) |
| ![Rear fluid reservoir](reservoir.png) | ![Bottle in its strapped cradle](extinguisher.png) |

## Suspension and drivetrain

| Build 183 | Build 184 |
|---|---|
| ![Earlier axle](rear-axle183.png) | ![Live axle and separate coil springs and dampers](rear-axle.png) |

| Front | Rear |
|---|---|
| ![Strut, tie bar and steering](strut.png) | ![Trailing links from below](links.png) |
| ![Powertrain with body hidden](powertrain.png) | ![Ribbed differential cover](differential.png) |

The MacPherson legs have fixed spring pans, transverse lower arms and forward tie bars. Two long lower arms and two shorter angled upper arms locate the live axle in the visual rig. Each spring sits inboard of a separate telescopic damper. The links follow the wheel and body transforms. The differential cover follows the moving axle.

The engine and compartment dimensions are inferred from photographs within the existing shell. The Malkin build, later HRCT specification and Group 2 suspension description are comparative references. The exact works-car pickup coordinates and concealed geometry remain unverified. This round preserves driving physics, tuning, damage thresholds and the other cars.

## Verification

| Test | Result |
|---|---|
| [Road rendering](audit184.csv) · [test](audit184.js) | 40 quality, lighting and tyre combinations across 32 headings each. 3,911–4,802 triangles and four draw calls. No budget or mesh warnings. |
| [Body landmarks](landmarks184.csv) | 30 existing checks passed. The shell remains closed and outward facing with zero open edges, non-manifold edges or winding conflicts. |
| [Tyre clearance](clearance184.csv) | 864 positions across gravel, tarmac, wet and wide profiles. No surface crossings with the tested shell, bay and trim. |
| [Panel sweeps](lids184.csv) | 168 bonnet and hatch positions, including travel beyond the stays, clear the tested fixed fittings and tyres. |
| [Suspension travel](mechanisms184.csv) · [test](mechanisms184.js) | 60 cases with steering up to ±35°, wheel travel from −60 to +100 mm and split travel. The chassis ends stayed fixed and the moving ends followed their anchors. |
| [Impact scenarios](impact184.csv) · [test](impact184.js) | 22 day and night scenarios passed for covers, doors, lamps, mirrors, bumpers and rear damage. |
| [Instruments](instruments184.csv) · [door trim](door184.csv) | 31 instrument and eight door checks passed. |
| [Viewer](views184.csv) | 28 angles in both builds, zero WebGL errors. Steering, travel, reset and mobile layout checked. |
| [Driving view](stage.png) | Solo reached the running stage and the web garage loaded Build 184. All 67 regression tests passed. |

The page stores 172 distinct visibility payloads for 214 lookup keys. A value beginning with **@** points to the first matching payload. The game expands the aliases at startup. All three pages reproduced the full lookup table exactly, including the 210 existing keys. The compressed web files decompress to the same page.

## Photo and technical references

The links lead to the original publications. The geometry is generated by the game.

- [FIA · Group 4 form 662 and listed extensions](<https://historicdb.fia.com/car/chrysler-sunbeam-lotus-0>)
- [Artcurial · 1979 Talbot Sunbeam Lotus, lot 112](<https://www.artcurial.com/en/sales/3359/lots/112-a>)
- [Artcurial · Induction and oil filler](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2024.jpg?force_webp=true&w=700>)
- [Artcurial · Twin carburettors and turret brace](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2025.jpg?force_webp=true&w=700>)
- [Artcurial · Coolant plumbing and cam drive](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2026.jpg?force_webp=true&w=700>)
- [Artcurial · Cam cover and plug valley](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2027.jpg?force_webp=true&w=700>)
- [Artcurial · Spare and tool bag](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2017.jpg?force_webp=true&w=700>)
- [Artcurial · Rear compartment from the right](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2018.jpg?force_webp=true&w=700>)
- [Artcurial · Extinguisher](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2019.jpg?force_webp=true&w=700>)
- [Artcurial · Reservoir](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2020.jpg?force_webp=true&w=700>)
- [Artcurial · Access plate and recess](<https://www.artcurial.com/item-images/FR/371/10638371_Vue%2023.jpg?force_webp=true&w=700>)
- [Iconic Auctioneers · Other engine installation](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/xlarge/rec09834-1/rec09834-1_2.jpg>)
- [Malkin Motorsport · Sunbeam build archive](<https://www.malkinmotorsport.co.uk/talbot-sunbeam-lotus.html>)
- [Malkin Motorsport · Front strut and spring pan](<https://www.malkinmotorsport.co.uk/uploads/2/5/6/6/25665374/10ab-sunbeam-email-orig_orig.jpeg>)
- [Malkin Motorsport · Differential cover](<https://www.malkinmotorsport.co.uk/uploads/2/5/6/6/25665374/2sp-sunbeam-gearbox_orig.jpeg>)
- [Malkin Motorsport · Rear turret fabrication](<https://www.malkinmotorsport.co.uk/uploads/2/5/6/6/25665374/4004863_orig.jpg>)
- [Malkin Motorsport · Engine bay comparison](<https://www.malkinmotorsport.co.uk/uploads/2/5/6/6/25665374/9ab-sunbeam-email-orig_orig.jpg>)
- [Malkin Motorsport · Hatch and rear deck variant](<https://www.malkinmotorsport.co.uk/uploads/2/5/6/6/25665374/pr-sunbeam-after-paint2-orig_orig.jpg>)
- [HRCT · Later Sunbeam preparation, comparative suspension specification](<https://hrct.co.uk/category-3-talbot-sunbeam-lotus/>)
- [Racing Cars · Group 2 axle architecture for comparison](<https://tech-racingcars.wikidot.com/chrysler-sunbeam-lotus>)
