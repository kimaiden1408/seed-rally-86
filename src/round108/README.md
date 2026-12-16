# Seed Rally 86 · Group B bodywork · Build 108

Select a car for six orthographic views and two perspective details rendered from the stock game mesh. Each sheet uses the game’s tone mapping under the same studio lights. The cameras frame each vehicle separately. The links below each car lead to the previous build and to the photographs or drawings used for this pass.

[![Front and rear details for all eight competition cars](overview.jpg)](overview.jpg)

## Geometry and rendering cost

Dimensions are in millimetres. The width spans the fender arches. Length includes the main bumper and chin splitter. Roof height is the highest glass or shell vertex. The measurements exclude wings, mirrors, antennas and exhaust tips. All eight lengths and widths match their game specifications after rounding. Wheel centres and handling parameters are unchanged.

| Car | Length × width × roof | Wheelbase | High 107 | High 108 | Very Low 108 | Night High 108 | Lens faces¹ |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Ardent 5T](ardent_5t.jpg) | 4240 × 1860 × 1342 | 2224 | 8,524 | 8,188 | 6,670 | 8,668 | 30 |
| [Vespera SC](vespera_sc.jpg) | 3890 × 1800 × 1237 | 2440 | 7,207 | 7,719 | 6,309 | 8,067 | 112 |
| [Petrel M4](petrel_m4.jpg) | 3825 × 1770 × 1351 | 2540 | 7,512 | 7,398 | 6,110 | 7,746 | 62 |
| [Halberd X4](halberd_x4.jpg) | 3990 × 1750 × 1227 | 2530 | 7,993 | 8,066 | 6,694 | 8,414 | 84 |
| [Mamba TC](mamba_tc.jpg) | 3990 × 1880 × 1343 | 2440 | 7,468 | 7,222 | 5,938 | 7,570 | 84 |
| [Tasman 6R](tasman_6r.jpg) | 4235 × 1780 × 1318 | 2272 | 7,028 | 7,201 | 6,163 | 7,549 | 172 |
| [Bantam 6X](bantam_6x.jpg) | 3657 × 1860 × 1348 | 2400 | 6,727 | 6,808 | 5,552 | 7,316 | 48 |
| [Corbeau Maxi](corbeau_maxi.jpg) | 3700 × 1770 × 1321 | 2430 | 7,314 | 7,378 | 5,870 | 7,378 | 200 |
| **Total** | | | **59,773** | **59,980** | **49,306** | **62,708** | **792** |

¹ Exterior triangle counts include the three main body, trim and glass meshes, the engine bay and stock wheels. The final column counts the separate illuminated lens mesh in High daylight. The cabin, crew, replacement wheels, running gear and stage effects fall outside both counts. These figures measure model complexity. They cannot predict frame rate on a specific phone.

Across the eight main exteriors, High daylight adds 207 triangles (0.35%) and Very Low saves 711 (1.42%) against [Build 107](../round107/README.md). Night High adds 499 triangles (0.80%). The separate High lens geometry is shown for this build only.

The added lip around the arches uses a separate edge loop. Curved flares receive more subdivisions on higher settings without adding stations across the floor. Solid dish wheels use one front surface. The generator also removes nearly straight intermediate sections, keeps the glass transitions and preserves panel indices for damage and opening animations.

## Scope and limits

These are original game meshes based on the eight competition variants listed below. The [reference register](../round107/sources.json) includes drawing sources, dimensions, cockpit views and other angles. Some drawings cover a related car or an earlier evolution. Event equipment, restorations and sponsor liveries vary. Local curvature, openings, glass radii, intake depth and fittings are estimated from visual references. No scanned surfaces, manufacturer CAD or third-party models are included. The original fictional names and paint schemes remain.

The checks in [measurements.json](measurements.json) found no collapsed triangles, non-finite attributes, non-manifold shell edges or winding conflicts on the tested stock rigs. The existing floor, glass and panel boundaries remain open. The internal inspector still reports legacy triangle and draw-call budget warnings. The models are designed for rendering and animated damage. They are unsuitable for fabrication.

## Car-by-car review

### 01 · Audi Sport quattro S1 E2

The front has a continuous black mask, narrow rectangular headlamps, corner signals and a projecting air dam. The squared fenders now have an outer lip. The tail carries twin cooling grilles, separate vertical lamp clusters and an upper plate carrier. The night rig adds four driving lights and two fog lamps.

[Build 107](../round107/ardent_5t.jpg) · [Drawing source](https://3dmodels.org/ko/blueprints/audi-quattro-sport-s1-e2-1985-blueprint/) · [Gallery](https://www.ecurie.co.uk/blog/2022/10/11/1985-audi-quattro-s1-e2-group-b-works) · [Front](https://silodrome.com/wp-content/uploads/2022/10/1985-Audi-Sport-quattro-S1-E2-Group-B-Works-07-Neil-Fraser-%C2%A92022-Courtesy-of-RM-Sothebys.jpg) · [Rear](https://image.jimcdn.com/app/cms/image/transf/dimension%3D2048x2048%3Aformat%3Djpg/path/sb5664003a2a6e683/image/i640b521acc1de54b/version/1577837077/image.jpg)

[![Ardent 5T exterior, plan and detail views](ardent_5t.jpg)](ardent_5t.jpg)

### 02 · Lancia Rally 037 Evo 2

The bonnet drops between raised shoulders. Two pairs of round headlamps sit in separate recesses around a divided grille. The new ducktail rises from the engine cover. Below it are two round, split-colour lamps in a dark panel, hanging guards and a cutaway lower tail.

[Build 107](../round107/vespera_sc.jpg) · [Drawing source](https://getoutlines.com/blueprints/9680/1983-lancia-rally-037-martini-coupe-blueprints) · [Gallery](https://girardo.com/car/1984-lancia-037-rally-evo-2-group-b-8/) · [Front](https://images.girardo.com/girardo/image/upload/2021/09/lancia037final-full129-copy.jpg) · [Rear](https://images.girardo.com/girardo/image/upload/c_fill/2020/08/1280-139.jpg)

[![Vespera SC exterior, plan and detail views](vespera_sc.jpg)](vespera_sc.jpg)

### 03 · Peugeot 205 Turbo 16 E2

The new side glass has a raked front edge and a shorter quarter window. The headlamps have slanted outer edges and separate indicators. A tapered bonnet outlet, front fog lamps, open rear glass, slatted rear grille, vertical amber sections and twin guards around a centre exhaust distinguish the car.

[Build 107](../round107/petrel_m4.jpg) · [Drawing source](https://getoutlines.com/blueprints/17676/1985-peugeot-205-turbo-16-hatchback-blueprints) · [Gallery](https://www.artcurial.com/ventes/4058/lots/7-a) · [Plan and elevation](https://getoutlines.com/blueprints/car/peugeot/peugeot_205_turbo_16_1985-44742.jpg) · [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214806581-O8WB1U8H5U60QF4TXCNB/4058_10692500_11.jpg?format=1000w)

[![Petrel M4 exterior, plan and detail views](petrel_m4.jpg)](petrel_m4.jpg)

### 04 · Ford RS200

The bonnet drops below two inclined headlamp housings. Round auxiliary lamps, a narrow upper slot, corner signals and low brake ducts occupy the front bumper. The revised glass line leads into a wider roof intake with side returns. The rear lamp band has separate clear, red and amber sections.

[Build 107](../round107/halberd_x4.jpg) · [Drawing source](https://tech-racingcars.wikidot.com/ford-rs200) · [Gallery](https://www.classicdriver.com/en/car/ford/rs-200/1986/517150) · [Front quarter](https://www.classicdriver.com/sites/default/files/cars_images/050_07.jpg)

[![Halberd X4 exterior, plan and detail views](halberd_x4.jpg)](halberd_x4.jpg)

### 05 · Lancia Delta S4 Corsa

The roof rail now runs continuously over the front doors. Upper air inlets sit above squared arches. A trapezoidal grille and four circular lights fill the front panel. The rear is cut away below a central cooling outlet and two tall amber-over-red lamps.

[Build 107](../round107/mamba_tc.jpg) · [Drawing source](https://getoutlines.com/vector-drawings/32317/1986-1986-lancia-delta-drawings) · [Gallery](https://petrolicious.com/blogs/articles/the-rac-rally-winning-lancia-delta-s4-the-ultimate-group-b-monster-is-heading-to-auction-in-london) · [Rear](https://images.girardo.com/girardo/image/upload/2023/PS203%20-%201985%20Lancia%20Delta%20S4%20Corsa%20Group%20B/Modern/LanciaS4-2472.jpg)

[![Mamba TC exterior, plan and detail views](mamba_tc.jpg)](mamba_tc.jpg)

### 06 · Porsche 911 SC/RS (954)

The shoulder panels climb around raised round headlamps. The bumper has separate indicators, lower lamps and a central cooler. The trailing lid has a tapered support and rubber lip above the centre reflector. Two exhaust outlets sit below the new rear bumper.

[Build 107](../round107/tasman_6r.jpg) · [Drawing source](https://findblueprints.com/catalog/cars/porsche/porsche-911-sc-coupe-1979) · [Gallery](https://supercarnostalgia.com/blog/porsche-911-sc-rs-954) · [Rear](https://cdn.dealeraccelerate.com/bagauction/15/2728/122301/790x1024/1984-porsche-911-sc-rs-gruppe-b-evolutionsserie)

[![Tasman 6R exterior, plan and detail views](tasman_6r.jpg)](tasman_6r.jpg)

### 07 · MG Metro 6R4

The lower front wing has its own end plates. Black frames follow the side glass and the short doors have curved lower returns. Four horizontal cooling slots sit between the rear clusters. The bumper has a perforated centre section, two red fog lamps and separate exhausts.

[Build 107](../round107/bantam_6x.jpg) · [Drawing source](https://getoutlines.com/blueprints/11131/1984-mg-metro-6r4-group-b-hatchback-blueprints) · [Gallery](https://collectingcars.com/for-sale/1985-mg-metro-6r4) · [Front](https://static.automarket.ro/img/auto_resized/db/article/099/403/188959l-1000x640-b-ed4a7d92.jpg) · [Rear](https://images.collectingcars.com/069884/DSC06266.jpg?q=75&w=2048)

[![Bantam 6X exterior, plan and detail views](bantam_6x.jpg)](bantam_6x.jpg)

### 08 · Renault 5 Maxi Turbo

The front carries two rectangular headlamps, two round driving lamps in upper housings and two pairs of lamps in the deep lower valance. The bonnet opening is a tapered ramp. Narrow rear lights flank a dark hatch strip above the bumper.

[Build 107](../round107/corbeau_maxi.jpg) · [Drawing source](https://getoutlines.com/vector-drawings/12288/1985-1987-renault-5-drawings) · [Gallery](https://www.artcurial.com/ventes/4058/lots/11-a) · [Front](https://media.1815.io/topgear/i/full/2023/04/renault-5-maxi-turbo-statisch-voorkant.jpg) · [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1611352773809-OJLIQYVL34D9WIH0TCTZ/4058_10690480_8.jpg?format=1000w)

[![Corbeau Maxi exterior, plan and detail views](corbeau_maxi.jpg)](corbeau_maxi.jpg)

## Repeat the checks

Use Node.js 18 or newer. Run `npm run verify` to rebuild both compressed copies and run the unit tests. Start the server with `npm start`. In another terminal with Playwright and Chromium available, run the commands below. Set `PORT` and `CHROMIUM_PATH` if needed. Add `--software` for SwiftShader.

```sh
GALLERY_DIR=src/round108 REPORT=high.json node tools/models.cjs --bodywork
LEVEL=vlow REPORT=low.json node tools/models.cjs --group-b
REPORT=night.json node tools/models.cjs --group-b --night
node tools/models.cjs
```

The browser test checks wheel placement, the three exterior batches, the lamp pairs and their direction, live lens faces and glow points, cockpit instruments, dimensions, geometry and panel ranges. The full fleet test keeps the existing daylight triangle ceilings for all 54 cars.
