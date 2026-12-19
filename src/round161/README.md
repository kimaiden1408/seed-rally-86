# Build 161 · Jacana 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round](../round160/README.md) · [Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/jacana-161/src/round161/Seed-Rally-86-161-Jacana-Solo.html) · [Download 19 paired views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/jacana-161/src/round161/Seed-Rally-86-161-Jacana-Views.html)

Car 36 now follows the Hyundai i20 N Rally2 customer car in white. The web build keeps the existing vehicle selection. For a direct look at the Jacana, open the Solo file with a fresh browser profile or select **Rally2 → Jacana 16T**.

## Comparison

Both columns show the Jacana. Open the gallery in a browser and press **B** to switch builds at a fixed camera angle. The arrow keys move between cameras. The last three comparisons show the bonnet open, the bumper removed and a left-front impact.

| Build 160 | Build 161 |
|---|---|
| ![Side profile before](prev161-flank.jpg) | ![Side profile after](final161-flank.jpg) |
| ![Front three-quarter before](prev161-three.jpg) | ![Front three-quarter after](final161-three.jpg) |
| ![Front before](prev161-nose.jpg) | ![Front after](final161-nose.jpg) |
| ![Rear three-quarter before](prev161-aft.jpg) | ![Rear three-quarter after](final161-aft.jpg) |
| ![Rear before](prev161-hatch.jpg) | ![Rear after](final161-hatch.jpg) |
| ![Cockpit before](prev161-office.jpg) | ![Cockpit after](final161-office.jpg) |
| ![Wheel and display before](prev161-wheel.jpg) | ![Wheel and display after](final161-wheel.jpg) |

## Modeling notes

- **Dimensions.** The game retains the technical sheet’s 4,040 mm length, 1,820 mm width and 2,560 mm wheelbase. The customer manual lists a 4,035 mm nominal length with a 1.5% tolerance. The two lengths differ by 5 mm. The existing 1,600 mm wheel-centre track is an estimate. Applying the sheet’s 1,810 mm track entry as the centre spacing would put the outside faces of the tyres beyond the 1,820 mm body. This round keeps the current physics, setup and tyre positions.
- **Form.** The side and rear wing drawings, the public five-view preview and customer car photographs guide the body sections. The panel curvature, window edges, roof height, lamps and trim are visual reconstructions. No factory CAD, paid template artwork or photographic textures are embedded.
- **Front.** The bonnet carries two louvred banks, four fasteners and the badge. Twin reflectors and the running light share the curved carrier. The grille, corner inserts and lower lip leave with the front bumper.
- **Side and tail.** The front and rear arches have individual inner returns. The doors carry the handles, window trim and creases. The red bridge travels with the hatch while the outer lamp units stay on the quarters. The wing has a 1,096 mm inner span, 199 mm chord, two supports and 6 mm end plates. It follows the hatch and can detach.
- **Cabin.** The wheel has a flush centre stripe, 13 buttons, two rotary switches, two scroll wheels and the left washer paddle. The sequential lever and handbrake use the existing animation. Driver and co-driver screens read live game data. The layout and small legends are simplified. The physical switches are visual details. The manual’s full menu system and switch functions are outside this model update.

## Verification

| Check | Result |
|---|---|
| [Mesh and budget](audit161.csv) | All 40 Jacana builds passed across four quality levels, five wheel configurations and day and night. Zero reported shell boundaries, non-manifold edges or winding conflicts. |
| Road views | 5,027–5,997 triangles and four draw calls across 32 headings per configuration. The existing limit is 6,000. |
| Close views | Up to 40,446 triangles with crew. The road visibility masks are separate from the inspection mesh. |
| [Wheelhouses](clearance161.csv) | Zero intersections in 32 checks covering both sides, both axles, four tyre sets and two mesh levels. Minimum static clearance was 57 mm. At 100 mm compression the smallest gaps were 2.38 mm front and 1.26 mm rear. |
| [Headlight fit](lamp-fit161.csv) | 170 lens and glow vertices per case, 40 checks with parked, open and dented geometry. The light surfaces follow the carriers at the designed 5 mm offset. |
| [Damage and repair](round161-crashes.csv) | 28 scenarios passed by day and night, including local hits, panel movement, detachments, glass damage, repeated hits, old saves and restoration. |
| [Fleet checks](regression161.csv) | 144 checks across 36 cars at high and very low detail, day and night. |
| Browser builds | Both the standalone and packaged web versions drove a stage in cockpit view. All 67 repository tests passed. Both compressed pages decompressed byte-for-byte to the web build. |
| Gallery | All 19 pairs loaded. Browser checks covered enlarged views, keyboard comparison and a 390 px mobile layout. |

To repeat the wheel opening test, run [check-wheelhouses.js](check-wheelhouses.js) in the browser console after the game loads. The script clips non-wheel triangles to each opening and reports crossings deeper than 0.05 mm. The clearance CSV also measures projected distances with the wheels straight and the suspension at three fixed positions. Steering, crash deformation and dynamic suspension motion can change those gaps. The crash tests verify in-game part behaviour. They do not measure real-world impact forces.

## Drawings and photographs

- [Hyundai Motorsport · Technical data](https://motorsport.hyundai.com/Corporate%20Site/Car%20Spec/i20%20N%20Rally2/Hyundai%20Rally2%20Tech%20Specs.pdf)
- [Hyundai · Side and wing drawings](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=11)
- [PXLSRS · Five-view preview](https://pxlsrs.com/2021-2025-hyundai-i20n-rally2-full-premium-vector-template/)
- [Race & Rally · White customer car](https://raceandrally.com/cdn/shop/collections/Hyundai_i20_Rally2.png?v=1762896306)
- [Top Gear · Side profile](https://www.topgear.com/sites/default/files/images/news-article/carousel/2020/10/d6b87562dd513b5428b7572479c21d97/i20nrally2sideview1.jpg)
- [MotorBox · Rear three-quarter](https://media.motorbox.com/image/hyundai-la-nuova-i20-n-rally2-vista-34-posteriore/6/9/4/694188/694188-16x9-lg.jpg)
- [Carview · Competition rear](https://cdn.snsimg.carview.co.jp/minkara/userstorage/000/063/874/029/adf1c307a0.jpg?ct=1a3335ad064c)
- [Hyundai · Centre console](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=58)
- [Hyundai · Steering wheel](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=61)
- [Hyundai · Driver display](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=65)
- [Hyundai · Co-driver display](https://hyundairacingparts.com/wp-content/uploads/2026/01/User-Manual-v4-v2-i20n-Rally2.pdf#page=70)
- [Mercado Racing · Cockpit](https://mercadoracing.com/imagenes-anuncios/81/765094/hyundai-i20-rally2-full-evo_2.jpg)
