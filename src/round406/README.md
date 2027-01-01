# Round 406 · Service vehicle lamps

[Compare 22 matched views](study.html) · [Drive Solo](Seed-Rally-86-406-Fleet-Solo.html) · [Previous round](../round405/README.md)

![Paired studio views of the three lamp assemblies](details.jpg)

Save both HTML files together. In the comparison, select **Limber 4x4 → Ladder side under braking** and toggle **Split view**. **Step side** shows the opposite side with reverse and the right indicator on. The Solo file starts with Limber selected.

## Reference checks

* **Limber 4x4** retains the two-door high roof, windscreen and bonnet from the [three supplied views](../round333/README.md). The brake, turn and reversing lamps fit between the ladder rails below the rung. The step support clears the reversing lamp. The passenger-side reflector clears the tool rack. All six rear lamps stay on the bumper. The [parade](https://maily.so/sheldon/posts/w6ov21w9rk5) and [two front views](https://www.newsdaily.kr/news/articleView.html?idxno=264123) do not show the full rear panel. The [related road vehicle](https://org-military.kia.com/kltv) and [exhibition model](https://m.blog.naver.com/kevin1406/222411579305) inform the lamp order and ladder. Spacing remains an estimate. The ladder still partly screens the lamps from some angles.
* **Palanquin 25D** uses a continuous tapered front housing with clear, curved sections around a round reflector. The amber bulb sits in the outer lower compartment as seen on the [mounted lamp](https://www.ebay.com/itm/175223122065) and [early vehicle](https://m.blog.naver.com/geeh99/221256982079). The high stop clears the liftgate header. The [short lens with five bowls](https://www.ebay.com/itm/364851804117) guides its appearance. The exact lamp fitted to the [ambulance](../round332/README.md) and its internal wiring remain uncertain. The five sources share a stop switch and one breakable cover.
* **Caisson 6x6** has a formed shield over the lower part of the amber lens. [Front quarter](https://m.blog.naver.com/wkfyd0188/220162538427) and [head-on](https://m.blog.naver.com/aggressor_1/50192267647) photos show the dark lower section. The active lens ends at this shield. Each upper rear reflector sits on the outside of the load-bed rail. Its treatment as a passive reflector is provisional. See the [full vehicle study](../round330/README.md).

## Fit and movement

In the previous High daytime build, 18 of the 55 forward, side and rear covers had obstructed interior samples. In this build none had blocked samples. The [coverage table](coverage.csv) includes both versions. The original sample set uses the same three bodies and lamp geometry retained through Round 405.

* The check casts along the local axis through 100 points per triangle, tests the perimeter vertices separately and checks triangle intersections. Reported percentages estimate projected area, with small facets weighted by projected size. The 220 cover checks across High and Very Low with both kits found no crossings or blocked points in 259,200 interior samples. This measures direct local obstruction out to 225 mm. It excludes the four all-around warning heads and does not test every viewing angle.
* [Light sources](sources.csv) stayed within 0.12 mm of the appropriate [optical face](faces.csv) in 172 checks. The one additional reflector texture fits in the existing 1,024 and 2,048 pixel atlases. Beam intensity, colour and throw remain estimates.
* [1,716 poses](travel.csv) checked the moving and fixed lights through 33 positions per panel, including the return to closed. Limber carries eight lamps on its bonnet. Palanquin carries the centre brake lamp on the rear hatch. All [124 releases](release.csv) removed the expected fittings and their lights. All [236 individual breaks](damage.csv) passed.
* [Switch outputs](switches.csv) exercise individual electrical commands. The [driving tests](weather.csv) also check the van's front fog relay with parking lights off. [Playback](playback.csv) covers 960 indicator ticks and 528 comparisons between local and remote states.

## Performance

Across [18 builds and 576 road views](budgets.csv), the cars used 4,146–8,290 triangles in three or four draws. The High daytime peak changed by +6 triangles for Caisson, −12 for Limber and +5 for Palanquin. The inspection meshes are more expensive. These checks measure the vehicles alone.

The [exterior checks](surfaces.csv) found no collapsed or repeated same-facing triangles, unassigned faces, shell boundary edges, shell winding conflicts or non-manifold shell edges. The 36 narrow triangle occurrences and opposing wiper faces remain visible in the counts.

[Mesh capture](inspect.js) · [Lighting and movement probe](probe.js) · [Breakage and playback](bench.js) · [Regression checks](../../tests/service406.test.cjs)

All 783 project tests passed. The Solo drive exercised both inspection modes, light controls and live instruments without a script error. All 44 images passed the comparison controls at widths from 320 to 1,160 pixels without horizontal overflow.
