# Round 394 · Exterior details

[Compare 31 views](study.html) · [Open Solo](Seed-Rally-86-394-Fleet-Solo.html) · [Previous round](../round393)

![Running and brake lights on the same cover, followed by a grille, side folds and a bumper](details.jpg)

## Barque 21T

In **View car → Lights & dials**, select the rear view. Switch on **Side** and press **Brake**. Each rear cluster has a single lower red cover. Its inner position lamp stays dim while the outer stop lamp brightens.

The previous build clipped the two red regions to their shared texture coordinates. That put a second surface on top of the first and let one bulb control the whole strip. The renderer now respects the two original cut lines. All 58 redundant triangles are gone, and each side retains one damage record for its housing. The [earlier photo and drawing study](../round325/README.md) shows the two recesses in the red cover. Assigning a specific filament to each one follows the existing model data. A period wiring diagram would provide stronger evidence.

## Exterior changes

* Ardent, Petrel, Bantam, Brenik, Lugger, Limber and Palanquin now visit each clipped lens vertex once. The cut preserves texture boundaries and winding.
* Pinnace, Shallop, Carrack and Felucca now close a bumper section only at a free end. A continuous bar has no centre plate. The two short front blades on Pinnace still have four end faces.
* Petrel, Carrack and Caisson have full-width grille rails. Limber has closed, continuous side extrusions with intermediate sections for local bending. See the [three supplied angles and side details](../round378/README.md).
* The O on Polacca’s bonnet and the middle stroke of Ouzel’s race number now draw once. Palanquin has a new internal diagonal along each front window seal. The edge vertices stay in place.

## Measured change

For all 54 cars at high detail in daylight, the exterior audit counted 1,134,180 triangles before and 1,133,718 after. These counts include bodywork, exterior trim, glass and the luminous faces. They exclude wheels, engine-bay groups and the interior.

| Check | 393 | 394 |
|---|---:|---:|
| Collapsed faces | 42 | 0 |
| Repeated faces with matching orientation | 118 | 0 |
| Coincident faces with opposite orientation | 72 | 8 |
| Nonzero faces below 5 µm altitude | 2 | 0 |
| Faces below 50 µm altitude and over 0.1 mm² | 140 | 138 |

The remaining eight opposing pairs close the ends of separate wiper segments on Caisson and Limber. The sections pivot independently on the windscreen. Their other poses are covered by the [wiper sweep study](../round376/README.md).

## Reproduction and limits

* [Earlier builds](earlier.csv), [individual findings](corrections.csv) and [revised surfaces](surfaces.csv) use the assembled positions of the factory meshes. [The capture](inspect.js) takes the factory car in a paused game, with the lights initialised. Save its returned metadata as JSON and decode the two file entries as binary arrays with the same filename stem. [The surface check](surface.py) takes the input and result directories as arguments and uses Python with NumPy. It classifies areas below 0.000001 mm² as collapsed and matches triangles by sorted corners rounded to 0.001 mm.
* [Road budgets](budgets.csv) cover all 54 cars at high, low and very low detail, each with daylight and night equipment. All 324 builds met their individual limits at 10,368 tested headings, with 3 to 4 draw calls. Full inspection geometry can be much larger. These are draw counts, with no frame-rate guarantee on untested browsers.
* [Lamp results](lamps.csv) and [the electrical check](lamps.js) cover 48 builds of the eight cars with lamp edits. They include 3,840 signal samples, 678 fixture damage and repair cycles and 2,112 local and remote state comparisons. The project suite passed 723 tests. The standalone study passed at 320, 360, 770 and 1,160 pixels.
* The shell and glass tests found no non-manifold edges or winding conflicts. The [17 lower openings on nine cars](../round390/README.md) stay open around mechanical components. Repeated-triangle checks cannot detect every pair of partially overlapping surfaces or a detached bracket. A separate mounting survey found gaps at several mirror bases. Exterior accuracy and separation remain under review.
