# Sentai GT4 · Build 262

[Compare 30 views](Sentai-GT4-262.html) · [Play Solo](Seed-Rally-86-262-Sentai-Solo.html) · [Drawing overlays](outlines.jpg) · [Overall views](comparison.jpg) · [Detail views](details.jpg)

The 1993 Rally Australia winner **K-AM 78** guides this pass. The work continues from [Build 261](../round261/README.md) and the existing [Round 256](../round256/README.md) car. The No. 10 Sentai paint, cockpit, powertrain and driving model carry through.

## Follow the glass from above

Open **Plan** and move the **Slider** across the windscreen and hatch. Toggle **ST185 outline** to check the roof and window edges without the lines. Both renders use the same orthographic camera. The red lines follow the [Four-view drawing](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_sketch_1-1920w.webp) of K-AM 3390, the 1992 1000 Lakes car.

![The same ST185 drawing traced over both builds in four views](outlines.jpg)

The front glass now bows towards the nose at the cowl and curves back into the roof above the mirror. The rear screen sweeps aft at both ends. The glass, steel and seals share each transverse section. The wipers sample the revised glass triangles. Narrow channels follow the crown above the doors.

### Check against the drawing

The side and plan use the published **2,525 mm wheelbase**. At a drawing width of 1,510 pixels, the wheels are 532 pixels apart. The table gives distances along the car from the axle midpoint, measured on the centreline. Ahead points towards the nose. Each pixel represents about 4.7 mm. The trace is approximate, especially at the rubber seals.

| Centreline landmark | Drawing, approximate | Build 261 | Build 262 |
|---|---:|---:|---:|
| Windscreen at bonnet | 980 mm ahead | 809 mm | 974 mm |
| Windscreen at roof | 210 mm ahead | 274 mm | 205 mm |
| Hatch glass at roof | 980 mm aft | 831 mm | 979 mm |
| Hatch glass at deck | 1,815 mm aft | 1,620 mm | 1,802 mm |

Front and rear guides use the width over the arches and the tyre contact line. The opposite side mirrors the side guide. These are illustrative elevations, so discrepancies remain around the roof corners, wheel openings, spoiler and bumper extremities. The [K-AM 78 · front](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/b939abda22f451c4798d173b500e2c786d184023_xlarge.jpg) and [K-AM 78 · rear](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/d3d714baa31539f10aab3ecbf8b87eb77b380444_xlarge.jpg) photos take priority for lamp and trim details. Tyre diameter, equipment and ride height vary by event.

## Walk around the car

| View | What to inspect |
|---|---|
| Side | A lower window edge runs from the mirror to the slim B-pillar. A rounded quarter window leaves a tapered C-pillar. The door seam, belt moulding and rolled sill follow the side pressing between fuller arches. |
| Front quarter | The bonnet joints run into shorter, swept pop-up covers. A revised hinge angle lifts both reflectors and their retainers. The smoked corner lamps stay fixed. |
| Bonnet and bumper | The shallower RC extractor and offset feed sit farther forward. Separate grille lips, indicators and brake ducts follow the rounded bumper corners. |
| Rear quarter | The spoiler’s outer supports blend into the shoulders. The lower rear lamps have richer red reflectors and shorter amber returns. The bumper curves under the hatch and down towards the wheels. |

![Paired views of the revised Sentai GT4](comparison.jpg)

## Verification

The in-game inspector measures the body at **4,410 × 1,745 × 1,300 mm**, using [Group A dimensions](https://toyotagazooracing.com/jp/eventexhibition/tokyoautosalon2017/lineup/historical-wrc-car/) for the competition car. The [FIA homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5451_group_a.pdf) documents the production base. The existing competition dimensions and wheelbase stay fixed.

Both high and very low detail meshes pass the closed-shell check with zero open, non-manifold or conflicting edges. In daylight and with the night kit, 246 ray samples put the parked headlight covers 5–6 mm above the bonnet. The fixed trays share the cover grid. The road model uses 5,290 triangles and four draw calls across each of 32 headings. The [Group A tests](../../tests/group-a.test.cjs) check screen curvature and symmetry, shell joins, lamp tray clearance, lens layout and retractor motion.

![Close views of the pillars, lamps and trim](details.jpg)

## Reference library

The works photos take priority where the cars differ. The rally drawing of K-AM 3390 helps locate the glazing and spoiler in plan. The tarmac, Safari and road cars have different ride heights, equipment and trim. The research used the public drawing previews and accessible photographs. Private collections and unavailable images are outside this list.

| View or subject | Sources |
|---|---|
| Works car, raised lights and front three-quarter | [K-AM 78 · front](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/b939abda22f451c4798d173b500e2c786d184023_xlarge.jpg) · [K-AM 4193 · front](https://www.turbocelica.nl/images/tteregister/kam4193.jpg) · [K-AM 6983](https://www.turbocelica.nl/images/tteregister/kam6983.jpg) · [Catalunya 1992](https://commons.wikimedia.org/wiki/File:Sainz%2C_Rallye_Catalunya_1992._-_panoramio.jpg) |
| Rear three-quarter, lamp housings and hatch | [K-AM 78 · rear](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/d3d714baa31539f10aab3ecbf8b87eb77b380444_xlarge.jpg) · [Rally Australia · rear](https://commons.wikimedia.org/wiki/File:Toyota_Celica_GT-Four_1993_Rally_Australia_winner_rear.jpg) · [Rally Australia No. 6](https://commons.wikimedia.org/wiki/Category:Toyota_Celica_GT-Four_ST185_%281993_Rally_Australia,_No.6%29) |
| Dimensions, factory images and roof construction | [Group A dimensions](https://toyotagazooracing.com/jp/eventexhibition/tokyoautosalon2017/lineup/historical-wrc-car/) · [FIA A-5451](https://historicdb.fia.com/car/toyota-celica-turbo-4wd-st185-1998) · [FIA homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1731517801/homologation_form_number_5451_group_a.pdf) · [Roof and pillars](https://www.jdmfsm.info/Auto/Japan/Toyota/Celica/T180%20Celica%20%281989-1993%29/1989-1992%20Celica%20ST182%20ST183%20ST185%20Service%20Manual%20JDM%20JP%20%2862314%29/ncf/61358/001.pdf#page=14) |
| Elevations and plan | [Four-view drawing](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_sketch_1-1920w.webp) · [Tarmac drawing](https://www.the-blueprints.com/vectordrawings/show/16543/toyota_celica_st_185_gt_four_tarmac/) · [GT-Four elevations](https://www.the-blueprints.com/blueprints/cars/toyota/10019/view/toyota_celica_gt_four/) · [Auxiliary lamps](https://www.the-blueprints.com/vectordrawings/show/2777/toyota_celica_gt-four/) |
| Period side views and rally variants | [1993 side elevations](https://www.the-blueprints.com/blueprints/cars/toyota/54659/view/toyota_celica_gt-four_1993/) · [1993 Turbo GT-4](https://www.the-blueprints.com/blueprints/cars/toyota/44816/view/toyota_celica_turbo_gt-4_1993/) · [1993 Safari drawing](https://www.the-blueprints.com/blueprints/cars/toyota/44070/view/toyota_celica_safari_1993/) · [Safari drawing](https://www.the-blueprints.com/vectordrawings/show/18262/toyota_celica_safari/) |
| Side profile and road shell | [ST185 profile](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2025/01/30/dcd2f191fdd3644b76696949c173835f908b8d32_xlarge.jpg) · [1990–93 liftback](https://www.the-blueprints.com/blueprints/cars/toyota/10018/view/toyota_celica_1990-1993_5th_gen/) · [Carlos Sainz edition](https://www.the-blueprints.com/vectordrawings/show/22877/toyota_celica_wrc_carlos_sainz/) · [1991 Turbo 4×4](https://www.the-blueprints.com/vectordrawings/show/3996/toyota_celica_turbo_4x4/) |
| Front and rear bumper corners | [RC bumper](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_project_3-1920w-1024x682.webp) · [K-AM 3390 · rear](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_project_4-1920w-1024x682.webp) · [K-AM 3390 · body](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_ready_1-1920w.webp) · [K-AM 3390 · livery](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_ready_2-1920w-1024x682.webp) · [K-AM 3390 · side](https://rallygraphics.fi/wp-content/uploads/2026/10/kam3390_ready_3-1920w-1024x683.webp) |
| Overhead, heat outlet and auxiliary lights | [Overhead · Sanremo](https://www.turbocelica.nl/images/tteandthest185/sanremo1994.jpg) · [Bonnet mesh](https://mag.toyota.co.uk/wp-content/uploads/sites/2/2021/02/Nicky-Grist-Toyota-Celica-6-696x416-1.jpg) · [TOYOTA · Goodwood](https://media.toyota.co.uk/wp-content/uploads/sites/5/2012/06/Celica-Goodwood-2010b1.jpg) |
| Additional rally and museum views | [GT-Four WRC gallery](https://commons.wikimedia.org/wiki/Category:Toyota_Celica_GT-Four_ST185_%28WRC%29) · [K-AM 6196](https://www.turbocelica.nl/images/tteregister/kam6196.jpg) · [K-AM 9317](https://www.turbocelica.nl/images/tteregister/kam9317.jpg) · [Fuji Motorsports Museum](https://fuji-motorsports-museum.jp/assets/downloads/media/fmm_celica185.jpg) · [1995 Safari equipment](https://commons.wikimedia.org/wiki/File:Osaka_Auto_Messe_2017_%28170%29_-_Toyota_CELICA_GT-FOUR_ver.1995_Safari_Rally.jpg) |
