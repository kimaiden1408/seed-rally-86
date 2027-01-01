# Round 403 · Grilles, badges and paint

[Compare 120 views](study.html) · [Drive Solo](Seed-Rally-86-403-Fleet-Solo.html) · [Round 402](../round402/README.md)

![The revised Ronin grille and Caspen bonnet at the same camera positions as the previous build](details.jpg)

Download the two HTML files to the same folder. In the comparison, choose a car and a view. Use **Split view** to compare the same angle in both builds. **Enlarge** brings the small fittings closer.

## What changed on 29 vehicles

* The [Ronin TX](../round351/README.md) now has separate dark recesses on the two sides of the centre bridge. The mesh ends follow the openings. Compare the [front](https://motor-fan.jp/wp-content/uploads/sites/4/2024/06/D4S_9371.jpg) and [low right](https://motor-fan.jp/wp-content/uploads/sites/4/2024/06/D4S_9429.jpg) views.
* The [Jacana 16T](../round374/README.md) has a curved insert in its grille. The nose trim leaves with the bumper. Its wing graphics follow the wing. See the [chassis 10 photographs](https://candmmotorsport.com/stock/hyundai-i20n-rally2-step2-chassis-10/).
* The [Caspen 4T](../round369/README.md) carries paint across the separate facets of the bonnet and centre rib. The finish follows the change in slope at the edge of each face.
* Both Quintels and Katana 4T keep their grille badges on the car when the bonnet opens. The game retains its original makes, marks and liveries.

## Mounts and motion

The [mount table](mounts.csv) covers 54 raised badges and 19 printed marks in high detail. Eighteen of the badges previously sat at least 10 mm clear of the nearest solid surface with the same panel and fitting. The largest gap was 52 mm at the back of Acrobat 4T. All 54 revised stampings reach a local support. Their backs have positive volume and closed, consistently wound edges.

The [paint table](prints.csv) measures the distance along the printing axis to the supporting triangles. A plain transfer sits 0.48 mm above the host. Layered marks use 0.40, 0.76 and 1.12 mm to keep the border, field and ink separate. The two inspected variants contain 141 marks in total. Very low detail omits five. [Carrier checks](carriers.csv) cover the two new supporting pieces.

[Panel travel](sweep.csv) records 8,000 comparisons at 25 positions per tested direction. The revised marks and carriers cleared neighbouring exterior panels. The [assembled damage checks](damage.csv) cover 174 mounted states, 240 hinge movements and 10 fitting releases, with no wrong owners or invalid buffers. The [regression tests](../../tests/emblems403.test.cjs) exercise the stampings and paint directly.

## Fleet checks

All 324 builds met the road limits across 10,368 headings. With three levels of detail and both lighting configurations, each car took 3–4 draw calls and 3,894–13,680 triangles on the road. Full inspection meshes contained 29,055–116,299 triangles. All 769 project tests passed.

Of 6,749,700 exterior triangles across the builds, none were unassigned, collapsed, duplicated with the same winding or narrower than 5 µm. The shell checks found no inconsistent winding or non-manifold edges. Nine shells retain 17 intentional openings underneath. In high detail by day there were 26 opposing face pairs at independently moving wiper ends on Caisson, Limber and Palanquin. The narrow-face review flagged 142 triangles on 34 cars in this configuration and 810 including repeats across builds. The review covers altitudes under 50 µm on faces of at least 0.1 mm². These flags alone do not establish a visible fault.

[All vehicle budgets](fleet-budgets.csv) · [All exterior surfaces](fleet-surfaces.csv) · [29 changed vehicles](budgets.csv) · [Changed surfaces](surfaces.csv) · [Browser capture](inspect.js)

The road figures measure the vehicle mesh at each heading. The high-detail inspector, damage, lighting effects and the environment add work. The numbers do not predict frame rate on every browser.

## Remaining fit work

Contact at a badge does not establish a continuous mounting path from the grille to the car. A second inspection flagged the upper grilles on Halvik 4T, Caspen 4T and Pellam 4T for separate checks with the bonnet open. Other trim, lettering and hidden supports also need inspection. Reference photos establish the placement of visible parts better than the shape of the fasteners behind them.
