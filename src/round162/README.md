# Build 162 · Pipit 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round](../round161/README.md) · [Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pipit-162/src/round162/Seed-Rally-86-162-Pipit-Solo.html) · [Download 28 paired views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pipit-162/src/round162/Seed-Rally-86-162-Pipit-Views.html)

Car 37 now follows the Lancia Ypsilon Rally2 HF Integrale in white, black and red. The web build keeps the existing vehicle selection. For a direct look at the Pipit, open the Solo file with a fresh browser profile or select **Rally2 → Pipit 16T**.

## Comparison

Both columns show the Pipit. Open the gallery in a browser and press **B** to switch builds at a fixed camera angle. The arrow keys move between cameras. The last three comparisons show the bonnet open, the bumper removed and a left-front impact.

| Build 161 | Build 162 |
|---|---|
| ![Side profile before](prev162-flank.jpg) | ![Side profile after](final162-flank.jpg) |
| ![Front three-quarter before](prev162-three.jpg) | ![Front three-quarter after](final162-three.jpg) |
| ![Front before](prev162-nose.jpg) | ![Front after](final162-nose.jpg) |
| ![Rear three-quarter before](prev162-aft.jpg) | ![Rear three-quarter after](final162-aft.jpg) |
| ![Rear before](prev162-hatch.jpg) | ![Rear after](final162-hatch.jpg) |
| ![Cockpit before](prev162-office.jpg) | ![Cockpit after](final162-office.jpg) |
| ![Wheel and display before](prev162-wheel.jpg) | ![Wheel and display after](final162-wheel.jpg) |

## Modeling notes

- **Dimensions** follow Lancia Corse HF’s published 4,070 mm length, 1,820 mm width and 2,550 mm wheelbase. The game’s 1,600 mm wheel-centre track remains an estimate. This round keeps the existing setup, tyre positions and handling.
- **Body** uses the road Ypsilon dimension drawing for the underlying proportions, then uses Rally2 photos for the roof, glass, arches and overhangs. The front flare projects 69 mm beyond the central body section per side. The rear flare carries the flatter shoulder farther back. There is no factory surface data in this reconstruction. Graphics, contours and small fittings are approximate.
- **Nose** has twin projector bowls and a separate upper running light on each side, a centre blade, a stepped grille, inlets and splitter. The bonnet carries its louvres, catches and HF emblem. Twelve stations per side keep the lamps aligned to the front carrier as the panel deforms. The light units stay in place when the bonnet opens or the bumper detaches.
- **Tail** has two outboard circular lights with three inner branches, a centre trim panel, a recessed plate surround and a central exhaust. The upper brake lamp moves with the hatch. The spoiler mounts follow the hatch and the wing assembly can detach.
- **Cockpit** uses a tapered Sabelt-style steering plate with four indexed rotary switches, eight buttons and a flush yellow rim mark. The gear and engine speed sit high on the live driver display to clear the wheel. The sequential lever and handbrake retain their separate animations. The secondary display and console use the game’s telemetry and an estimated layout. Switches are visual details. The display pages do not replicate proprietary dashboard software.

## Verification

| Check | Result |
|---|---|
| [Mesh and budget](audit162.csv) | All 40 Pipit builds passed across four quality levels, five wheel configurations and day and night. Zero reported shell boundaries, non-manifold edges or winding conflicts. |
| Road views | 5,101–5,999 triangles and four draw calls across 32 headings per configuration. The existing limit is 6,000. |
| Close views | Up to 39,672 triangles with crew. The road visibility masks are separate from the inspection mesh. |
| [Wheelhouses](clearance162.csv) | Zero intersections in 32 checks covering both sides, both axles, four tyre sets and two mesh levels. Minimum static clearance was 57 mm. At 100 mm compression the smallest gaps were 6.47 mm front and 5.38 mm rear. |
| [Headlight fit](lamp-fit162.csv) | 158 lens and glow vertices per case, 40 checks with parked, open and dented geometry. The light surfaces follow the carriers at the designed 5 mm offset. |
| [Damage and repair](round162-crashes.csv) | 28 scenarios passed in daylight at high quality and at night at very low quality, including local hits, panel movement, detachments, glass damage, repeated hits, old saves and restoration. |
| [Fleet checks](regression162.csv) | 148 checks across 37 cars at high and very low detail, day and night. |
| Browser builds | Both the standalone and packaged web versions drove a stage in cockpit view. All 67 repository tests passed. Both compressed pages decompressed byte-for-byte to the web build. |
| Gallery | All 28 pairs loaded. Browser checks covered enlarged views, keyboard comparison and a 390 px mobile layout. |

To repeat the wheel opening test, run [check-wheelhouses.js](check-wheelhouses.js) in the browser console after the game loads. The script clips non-wheel triangles to each opening and reports crossings deeper than 0.05 mm. The clearance CSV also measures projected distances with the wheels straight and the suspension at three fixed positions. Steering, crash deformation and dynamic suspension motion can change those gaps. The crash tests verify in-game part behaviour. They do not measure real-world impact forces.

## Drawings and photographs

- [Lancia Corse HF · Rally2 data sheet](https://lancia-corsehf.com/en/blog/documentations-lancia-corse-hf/77-lancia-ypsilon-rally2-hf-integrale)
- [Stellantis Motorsport · Launch details](https://www.media.stellantis.com/em-en/stellantis-motorsport/press/lancia-writes-a-new-chapter-in-rallying-history)
- [Lancia France · Road body drawing](https://www.lancia.fr/content/dam/lancia2023/fr/dimension/FR_Ibrida.png)
- [Brussels · Side elevation](https://vauhdinmaailma.fi/index.php/messut/talta-nayttaa-brysselin-autonayttelyssa-esilla-oleva-lancian-uusi-ypsilon-rally2-hf)
- [DirtFish · Front three-quarter](https://dirtfish.com/rally/wrc/what-we-know-about-lancias-wrc2-program-so-far/)
- [Front fascia · Straight ahead](https://autos.yahoo.com/people-and-culture/articles/most-successful-name-rally-finally-213537766.html)
- [Rear elevation · Lights and valance](https://rallyzone.ru/rally/tpost/dz8k3sph91-lancia-ypsilon-rally2-to-replace-citroen-c3-in-2026)
- [Rear quarter · Wing and arches](https://www.alvolante.it/news/lancia-ypsilon-debutta-rally-2-407427)
- [Roof · Aerial photography](https://www.publiracing.pt/post/lancia-regressa-ao-rali-de-monte-carlo-com-o-novo-ypsilon-rally2-hf-integrale)
- [alVolante · Wheel and dash](https://www.alvolante.it/news/lancia-ypsilon-debutta-rally-2-407427/foto)
- [Cockpit · Column and display](https://s.yimg.com/lo/mysterio/api/3c6f0a7038850bdb4f03df52e0655f0d7f4703a4aac4a977acc23a94f420734b/lightyear_networkapi/resizefill_w976%3Bquality_80%3Bformat_webp/https%3A/media.zenfs.com/en/gear_patrol_593/590a0bdb200f4d6e787685bd520baf18)
