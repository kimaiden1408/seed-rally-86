# Round 385 · Palanquin 25D

[Compare 21 views](study.html) · [Open Solo](Seed-Rally-86-385-Fleet-Solo.html) · [Previous round](../round384)

![Both roof bars, independent rear damage, the switch bank and a night view](details.jpg)

**J** switches on the green roof lights. The key can be reassigned. On touchscreens, swipe diagonally upwards on the light control. The overhead power switch, warning indicator and both HUD layouts follow the same switch. The switch and beam angle also work in replays. The four lamps share one circuit but each lens can fail separately. Detaching the front bar removes both its lamps together.

In **View car → Lights & dials**, select **Rotate** or hold a cardinal direction. Check the **Lightbar**, **Rear beacons** and **Roof panel** views. Try a damaged lens, release a fitting, then restore it. Try holding **R** under **Dials → Inputs → Clock**. The display blinks once as the format changes and releasing the button leaves the minutes alone.

## Reference views

The [front bar](https://www.beforward.jp/hyundai/grand-starex/bk213323/id/2709759), [three-quarter view](https://m.salecars.co.kr/search/detail/FB35E7D1D9F1FD482F344A60ACB32678) and [rear corners](https://m.seobuk.org/search/detail/AAE9D353B3203C97EE05313FC29DDABF) establish the housing shapes and lens colours. A [later conversion](https://m.blog.naver.com/hysong91/221853982223) informs the overhead controls. A [rotating warning light](https://ksmro.com/m/shop/view.php?gs_id=17548) provides a mechanism reference. The [clock instructions](https://www.manualslib.com/manual/739089/Hyundai-H-1.html?page=147#manual) describe the format confirmation.

Each head has a dark reflector interior and a sweeping bright sector. The 2 Hz sweep, phase differences, electric loads, flux, switch lettering and hold and blink times are estimates. The other keys on the overhead panel are decorative. The photos do not establish the exact warning-light electronics or flash sequence of an individual conversion.

## Checks

- [Directions](directions.csv), [lens failures](lenses.csv) and [mounts](damage.csv) cover all 16 combinations of four broken lenses and 16 combinations of detached fittings on High and Very low. The [fault checks](faults.js) compare the running car, replay and network states. The packet sizes are unchanged.
- The four reflectors add 312 vertices and 560 indexed triangles within the existing draws. The exterior distance mesh peaks at 7,254 triangles on High and Low and 7,238 on Very low, with four calls. [Bench checks](bench.js) exercise 29 electrical cases at three detail settings by day and night.
- [Roof clearance](clearance.csv) is at least 6.4 mm. The straight-wheel view clears all 516 instrument samples and the updated interior clears 264 crew poses. Controls were checked at 12 screen sizes, the gallery at four. A Solo drive checked both J transitions against the HUD, mesh and recording. All 690 repository tests passed.
