# Pinnace 20 · Build 178

[Download the 24-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-178/src/round178/Seed-Rally-86-178-Pinnace-Views.html) · [Download Solo 178](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/pinnace-178/src/round178/Seed-Rally-86-178-Pinnace-Solo.html) · [All builds](../../README.md)

Open the downloaded HTML in a browser with WebGL. In the viewer, press **B** to swap between Builds 177 and 178 at the same angle. Use **←** and **→** to change views, drag to orbit, scroll to zoom and press **0** to reset the view. In Solo, select **Group 4 → Pinnace 20**, car 42.

![Pinnace 20 with round lamps, split front bumpers and lower intakes](front.png)

## Exterior

The reference is the late-1970s Ford Escort Mk II RS1800 in Group 4 trim. The blue and white number 42 livery belongs to Seed Rally 86.

- The bonnet slopes down from a vented scuttle. Two round headlamps sit in stepped buckets at the ends of the recessed grille. The split bumpers turn around the wings above a lower lip, a centre opening and two ducts with inset walls.
- The two-door shell has a gently crowned roof, a bowed windscreen, broad rear pillars and a separate boot. Flared arches follow the wheel openings. Each arch has a return lip and a line of fasteners. The wheels have eight spokes and stepped rims.
- A low black spoiler wraps around the boot corners. Each rectangular rear lamp has an inner reversing light, red tail and stop sections and an outer amber section. A full-width bumper follows the tail corners.
- The bonnet and boot open independently of the light assemblies. Each mirror follows its door. The bumpers, mirrors, exhaust and night lamp rack retain separate damage behaviour.

![Side profile showing the glass, beltline, wheel arches and boot](side.png)

The existing axle locations and driving setup are unchanged. The body targets are 3,978 × 1,700 × 1,352 mm with a 2,407 mm wheelbase. Published competition specifications vary by car and event. The four-view drawings are outline references. The roof height, glass curvature, arch sections and small fittings are estimates. The linked interior photos show the competition cockpit and cage. This round retains the existing cockpit and mechanical models.

![Rear three-quarter view with segmented lamps, bumper and spoiler](rear.png)

These three stills are software renders of the game mesh with simplified glass and lamp shading. The downloadable comparison uses the game's 3D models and lamp system.

## Verification

| Check | Result |
|---|---|
| [Mesh and rendering](audit178.csv) | 40 configurations × 32 headings. No shell boundary edges, non-manifold edges, winding conflicts or budget warnings. |
| Road rendering | 3,065–4,818 triangles and four draw calls per sampled view. |
| [Model dimensions](landmarks178.csv) | 30 checks against the game's shape targets. These check consistency with the model specification. |
| [Panel and impact tests](impact178.csv) | 22 day and night scenarios passed, including opening both lids and striking a single lamp. A hard hit can release the four auxiliary lamps together. |
| [Bonnet and boot travel](lids178.csv) | 168 sampled positions across both kits, with no intersections detected against the tested fittings. |
| [Tyre clearance](clearance178.csv) | 864 positions across four tyre sizes and both sides. No intersections detected in this sample, with front steering up to ±40° and travel from −60 to +100 mm. |
| [Viewer](views178.csv) | 24 camera presets exercised on each build. |
| [Regression suite](../../tests/vireo129.test.cjs) | 67 cases passed with a JavaScript test harness. |

Tests ran in V8 with a simulated browser environment. Actual WebGL output, frame rate and stage driving remain unverified. Both compressed copies of the website were decoded and compared with the HTML. The gzip check used pako 2.1.0 and the Brotli check used Google's Brotli decoder.

## Implementation

[Pinnace geometry](pinnace178.js) contains the model functions embedded in [the website](../../index.html). The website and Solo also contain the car registration, landmarks, damage attachments and road visibility data. The [mesh check](audit178.js) and [impact check](impact178.js) are function expressions for use in a disposable copy of the game's script scope with CarLights initialized and the game loop stopped. Each takes a pair of values as an array.

## Reference material

The FIA record identifies the homologated model. The preparation manual covers arch and spoiler construction. The linked drawings, competition photographs and auction galleries cover different cars, years and restoration choices.

- [FIA Historic Database · Group 4 form 650](<https://historicdb.fia.com/car/ford-escort-rs-0>)
- [Invelt Collection · 1979 Escort RS1800 Group 4](<https://www.inveltcollection.com/ford-escort-rs1800-gr-4/p-51/>)
- [Iconic Auctioneers · 1979 FNO 33T photo set](<https://www.iconicauctioneers.com/1979-ford-escort-1st-gen-rec16519-2-stoneleigh-0226>)
- [Ford Escort Rally Preparation · wheel arch extensions, section 1.6](<https://www.doublegmotorsport.com/rsprep/01-Body%20Shell.pdf#page=10>)
- [Juwra · Escort RS1800 competition specification](<https://www.juwra.com/ford_escort_rs1800.html>)
- [Dioski · four-view graphic layout](<https://dioski.com/en/car-graphic-kits/2502-graphic-kit-ford-escort-mk2-rs-1800-rs-2000.html>)
- [Model Copy · Escort Rally orthographic drawing](<https://model-copy.info/product_info.php?language=en&products_id=20251>)
- [Iconic Auctioneers · FNO 33T, front elevation](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_3.jpg.webp?dummy=1775198406>)
- [Racecarsdirect · left profile and flares](<https://www.racecarsdirect.com/content/UserImages/161114/1004665.jpg?v=0>)
- [EUW 938V · period competition profile](<https://cdn.classic-trader.com/I/images/1920_1920_inset/vehicle_ad_standard_image_3dc140ca5557d75ea7a02f015b800fbd.jpg>)
- [FNO 33T · tail panel and spoiler](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/REC16519-2/REC16519-2_9.jpg.webp?dummy=1775198406>)
- [KOL 643P · rear three-quarter](<https://cdn.classic-trader.com/I/images/1920_1920_inset/vehicle_ad_standard_image_e2cfa624119162a880c616573e740718.jpg>)
- [C Bradley Motorsport · rear lens detail](<https://cbradleymotorsport.co.uk/cdn/shop/products/rp1166_2048x.jpg?v=1700222263>)
- [1977 Group 4 · cockpit and seats](<https://am-s3-bucket-assets.s3.eu-west-2.amazonaws.com/silverstone/prod/lot_images/large/rec00586-3/rec00586-3_12.jpg?dummy=1772689312>)
- [1979 Mk II · interior and cage](<https://cdn-inveltcollection.arsy.cz/UserFiles/Product/Image/1648798849DSC03400.jpg>)
