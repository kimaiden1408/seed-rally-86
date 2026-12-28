# Distance detail · Round 291

[Compare 80 pairs of views](distance.html) · [Drive the offline build](Seed-Rally-86-291-Fleet-Solo.html) · [Inspect the complete road audit](render-audit.csv) · [Previous round](../round290/README.md)

Open the comparison locally to check the ten vehicles that missed the Round 290 limits. The two columns use the same camera at the same distance. Select **Original size** to see each image at its native pixel scale.

## Body and glass

Caisson and Limber now share the competition kit's edge splitting at pane and body joins. Palanquin has a continuous tailgate aperture. A fixed return and weather seal meet the edges of a moving gate, with a separate inner lining. The opening stays clear when the gate lifts.

Ballista has a corrected nose cross section, inlet faces that use every vertex of each sidepod, a recessed intake rim and returns on the floor and diffuser. The wind deflector and mirrors have thickness. The driver, suspension, working dashboard and warning strip stay visible at distance.

## Rendering

Xebec, Lugger, Tartane, Pinnace, Felucca and Galliot use a compact distance mesh. Rest positions in the same small cell share a representative point. Adjacent panes and bodywork use the same cells. Paint films and independent pivots retain their separation. The distance buffers use the original colour, normal and skin data. Each of 32 headings has a list of visible faces sampled over elevations, steering angles and wheel travel.

The three closed special vehicles keep their original positions at distance. Their road pass retains moving wheels, the cabin, narrow bars, lamps, antennae and wipers even at headings where these parts might be hidden. The single-seater keeps its full body geometry, batches both live display surfaces and uses a lighter driver mesh at distance.

Damage, open panels, close views and inspection retain source geometry. Small trim, reflections and antialiased edges can differ between the two views. The comparison shows those differences at magnification.

## Checks

- All 54 stock cars passed the road audit at both detail extremes, with and without night equipment. The 216 cases cover 6,912 heading samples. Each stayed within the class triangle budget and took four mesh calls. The combined body and glass checks found no open edges, non-manifold edges or winding conflicts at a 0.1 mm weld tolerance.
- The ten changed vehicles passed 20 impact, replay and service trials. Maximum position disagreement after reloading was less than 0.001 mm.
- All 446 automated tests passed, including separate checks of paint, glass, independent pivots, screen size and the tailgate. The offline build started and entered cockpit view with external requests blocked.

These counts cover the vehicle mesh pass. Track, weather, effects, close-ups, damaged geometry and shadows have separate costs. Hardware frame rates depend on the browser, device and scene.
