# Round 407 · Rear-engine coupé lighting

[Compare 24 matched views](study.html) · [Drive Solo](Seed-Rally-86-407-Fleet-Solo.html) · [Fleet lamp measurements](fleet-lamps.csv) · [Previous round](../round406/README.md)

![Before and after views of the Ketch and Tasman lamps](details.jpg)

Open **Ketch 30 → Corner return** and turn on **Split view**. The old amber side strip stayed the same colour when the signal flashed. The working lens now wraps onto the wing. In **Night equipment**, the lower fog lamp clears the inboard edge of the indicator. **Tasman 6R → Front indicator** shows the revised bumper insert. Save both HTML files together to launch the drive from the comparison.

## What changed

* **Ketch 30** keeps the [1981 Sanremo body](../round326/README.md). The upper shoulder curves under the headlamp ring. The amber insert follows both breaks in the bumper slope. Its rim and the lower driving lamp clear the flashing window. At the rear the red chambers sit next to the centre reflector. A short reversing window separates them from the amber return. The old separate corner strip is gone.
* **Tasman 6R** keeps its [1984 competition apron and lid](../round340/README.md). The front glass follows the recessed bumper. The red and clear sections of each rear lamp follow the proportions of the straight rear photograph. The three slotted heads on each side follow the local tangent. Each bonnet-mounted auxiliary lamp has a back at the first shoulder of the housing.
* The curved covers use surface distance for the horizontal texture coordinates. Both main beam origins follow the centre of the convex glass while the damage anchors stay in the retaining rings. Existing panel, lamp and fitting indices are preserved.

The [period front](https://www.stuttcars.com/wp-content/uploads/2021/12/walter-rohrl-1981-porsche-911sc-san-remo-1-370x247.jpeg), [European rear quarter](https://www.humbertellis.com/bidding/marketplace/1981-porsche-911-super-carrera-30-only-2857-miles-from-new-26), [pair of loose lenses](https://i.ebayimg.com/images/g/FJsAAeSwzOlq80s9/s-l1200.webp), [period front quarter](https://supercarnostalgia.com/blog/porsche-911-sc-rs-954), [straight rear](https://cdn.elferspot.com/wp-content/uploads/2024/08/16/1984-porsche-911-scrs-2024-08-16t112243.128.jpeg?class=ml) and [rear quarter](https://cdn.elferspot.com/wp-content/uploads/2024/08/16/1984-porsche-911-scrs-97.jpeg?class=l) guide the window order, glass curvature, fasteners and seams. The road car and loose lenses only establish the construction of this family of lamps. The exact bulb positions, fastener sizes and alignment of removable night equipment on a specific rally stage remain estimates. All lettering and paint in the game are original.

## Lamp clearance across the fleet

The [survey](fleet-lamps.csv) covers 54 vehicles in high detail with day and night equipment. Each row records the build used. The 52 unchanged cars use their Round 406 measurements. The two changed cars use Round 407. The pop-up lamps were raised for the measurement. The ambulance roof lights that shine in all directions were excluded.

Each of the 1,072 assembly observations is sampled along its own axis. The test divides every optical triangle into 100 equal-area regions and samples each centroid. It weights the regions by projected area. The 3,708,000 samples include the same housing in both builds when it is present in both. Edges and intersections are checked separately. The axial test includes nearby triangles extending into the region up to 225 mm in front of the face. A driver approaching from another direction can see a different overlap.

| Review item | Vehicles |
| --- | ---: |
| At least one face more than 15% obscured | 11 |
| At least one face more than 5% obscured | 18 |
| A triangle crossing involving a lamp | 22 |
| Check backing within the sampled region | 3 |

The rows overlap. The thresholds set review priorities. Protruding fasteners, protective bars and auxiliary lights can interrupt a sight line even when a lamp fits correctly. Mesh intersections require a separate inspection. These results cannot establish road legality, measured photometry or complete physical accuracy.

## Two-car results

The [day and night comparison](coverage.csv) covers 34 housing observations per round at high detail. The number of intersecting triangle pairs fell from 388 to zero. The largest measured blockage fell from 38.72% to 0.63%. Only the new screw heads obscured samples. The low-resolution comparison at minimum detail also found no intersections or uncovered backing samples. Across both tested resolutions, the revised assemblies passed 264,800 area samples with only these small fastener shadows.

The [circuit and texture checks](faces.csv) cover 174 [light sources](sources.csv) in twelve builds. The largest source-to-glass distance was 0.023 mm. The [panel test](travel.csv) checked 1,584 positions, including the four lamp housings hinged to the Tasman bonnet. All [18 fitting releases](release.csv), [102 separate lamp breaks](damage.csv), [156 switch combinations](switches.csv), [528 remote lighting cases](weather.csv) and [960 flasher ticks](playback.csv) passed.

Both [shells](surfaces.csv) stayed closed. Ketch retains two narrow triangles in its windscreen sun strip. Across [384 road headings](budgets.csv), the cars used 4,884–5,094 triangles and four draw calls each. The daylight inspection models shed 108 triangles on Ketch and 232 on Tasman. Browser frame rate still depends on the scene and device.

All 787 project tests passed. The Solo drive checked inspection mode, switches and live instruments without script errors. The study passed the 48-image comparison and keyboard tests at widths from 320 to 1,160 pixels.
