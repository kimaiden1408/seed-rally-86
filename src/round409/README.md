# Round 409 · Hatch lamps and headlight rings

[Compare 51 views](study.html) · [Drive Solo](Seed-Rally-86-409-Fleet-Solo.html) · [Previous round](../round408)

![Hatch, repeater and headlamp details from matching cameras](details.jpg)

## Four different installations

**Felucca 14T** now has two lanterns beside the registration plate. Each carries a rear-facing reversing window, a stepped visor and a narrow window aimed inwards at the plate. The hatch frame, crossbars and mounting bosses support the lamps through the full opening arc. A separate red rear fog lamp stays with the bumper. The wing lights have a tapered amber top above a shared red lower lens. At the front, the chrome headlight surround follows the fluted glass. A clear two-bulb insert and a recessed fog light sit in the bumper.

The [1981 body study](../round324), [front and rear views of a later works car](https://supercarnostalgia.com/blog/one-to-buy-ex-works-jean-ragnotti-1982-renault-5-turbo-gr4), [clear front lenses](https://www.classic-parts-finder.com/storage/products/11f11cae-6b9e-4f9e-a88d-d63e538f84ef_large.jpg) and [reverse and plate light assembly](https://www.classic-parts-finder.com/en/car-parts/renault/5-turbo-r5-907/bodywork/backup-and-license-plate-light_8178) informed the shapes. The yellow outer rally lamps and lower clear pair use separate pivots and diagonal braces. The game shows the inner lamps uncovered. The works photograph shows covers fitted.

**Barque 21T** now has a compact, nearly square headlamp, an upright wing repeater and a longer wraparound signal in a separate bumper tray. The rear lens has a notched amber upper section around the clear insert. A common red pattern runs through the two independently powered chambers below it. The texture follows the 197.46 mm contour of the middle row of the model as it turns the corner. See the [front light detail](https://silodrome.com/wp-content/uploads/2020/10/Audi-quattro-Group-4-Lights.jpg), [rear corner](https://cdn.planetcarsz.com/carros/2023/01/53257/audi-quattro-group-4-1981-galeria-0001354397.jpg) and [1981 body and homologation study](../round325).

**Tasman 6R and Ketch 30** use a common headlight design with different apertures. Each lens rises 19 mm from a tilted ring, with the glass boundary and the metal lip sampled at the same angle. Both front signals have continuous seals. Tasman carries four lifting bonnet lamps. Ketch has six removable lights with separate fog and driving patterns. The [ring drawing](https://www.rennline.com/rennline-h4-headlight-trim-rings-91163114100-sku-el13-t1/), [seal diagram](https://www.sunsetporscheparts.com/oem-parts/porsche-headlamp-mounting-seal-91163111502), [assembly photos](https://www.fcpeuro.com/blog/how-to-replace-the-headlights-on-a-classic-air-cooled-porsche-911) and [rear lighting study](../round407) show the construction.

The dimensions above describe the game meshes. The shapes, glass tints, brackets and event-specific equipment are estimates from photographs and parts drawings. They do not establish a particular chassis specification, measured light distribution or manufacturing tolerance. In-game graphics and names remain original.

## Measured fit

The table combines high-detail day and night equipment. Crossings count pairs of intersecting triangles between an optical face and nearby geometry. The two distance columns show the largest sampled gap to a surrounding surface in each build. The final column checks the largest gap along a path of opaque parts and lamp faces back to the body.

| Vehicle | Previous crossings | Revised crossings | Previous edge | Revised edge | Mount path |
|---|---:|---:|---:|---:|---:|
| Felucca 14T | 416 | 0 | 10.400 mm | 0.234 mm | 0.736 mm |
| Barque 21T | 232 | 0 | 25.412 mm | 0.229 mm | 0.229 mm |
| Tasman 6R | 0 | 0 | 7.223 mm | 0.374 mm | 0.257 mm |
| Ketch 30 | 0 | 0 | 8.919 mm | 0.374 mm | 0.932 mm |

The [aperture survey](coverage.csv) and [edge survey](edges.csv) cover 164 observations at high and very low detail. All 1,223,200 interior samples and the tested vertices had a surface behind or ahead of them along the optical axis. The 28,488 perimeter samples stayed within 0.374 mm of the surrounding geometry. The [assembly check](mounts.csv) follows each high-detail housing back to the main mesh. These distances measure proximity. The panel and break tests separately verify ownership.

Felucca's night kit masks part of each front bumper unit when viewed along the lens axis. The [separate circuit check](channels.csv) measures 95.95% obstruction of the small white position section and 0.47% of the amber section, including screws. The combined area is about 32%. The auxiliary lamps also mask up to 6.8% of the bumper fog lights. They stand in front of the glass. Lamp cases and covers do not intersect the measured apertures.

## Operation and performance

- The [402 source observations](sources.csv) were within 0.050 mm of their [own cover triangles](faces.csv). The [312 switch states](switches.csv) include reverse, fog, tails, brakes and indicators. Added lamps follow existing slots in the saved damage order.
- The [246 individual break tests](damage.csv), [3,168 panel poses](travel.csv), [42 releases](release.csv), [1,056 remote comparisons](weather.csv) and [1,920 flasher ticks](playback.csv) passed. The [runtime probe](probe.js), [circuit tests](bench.js) and [mesh export](inspect.js) run on the game code.
- All [four body shells](surfaces.csv) stayed closed. Ketch retains two thin sun-strip triangles in each build. Across [768 road headings](budgets.csv), vehicle draws used 4,879 to 5,094 triangles and four draw calls. These are geometry budgets. Frame rate on low-end hardware remains unverified.
- The [fleet lens survey](fleet-lamps.csv) and [edge survey](fleet-edges.csv) include the source round for each measurement. They cover all 54 vehicles. Seventeen still have detected intersections, and eighteen have at least one edge sample farther than 4 mm from the surrounding geometry. The groups overlap.

The full project suite passed all 794 tests. Solo inspection, switches, driving and instrument replay completed without script errors. The 102-image gallery passed at widths of 320, 360, 770 and 1,160 pixels.
