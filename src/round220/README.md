# Ardent 5T · Build 220

[Download the 25-angle comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ardent-220/src/round220/Ardent-5T-220.html) · [Download Ardent Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ardent-220/src/round220/Seed-Rally-86-220-Ardent-Solo.html) · [Previous body study](../round219/README.md) · [Group B specifications](../round215/README.md)

Open either downloaded HTML file in a browser. The gallery starts at the rear window. Choose **Slider** and move the divider across the diagonal window seal to inspect the join.

![Builds 219 and 220 showing the C-pillar and the right-side filler](pillars.jpg)

## C-pillar repair

In build 219 a separate dark panel crossed the edge of the side window. From the side, body paint showed through as a narrow diagonal sliver. From above, the panel projected past the edge of the glass.

The new mesh shares the roof edge, quarter window surround and rear screen boundary. The red, silver and charcoal areas use the triangles of the pillar itself. The black seal follows the glass, and the filler sits on the sloping surface on the right side only. Both detail levels use the same pillar geometry.

## Exterior fit

The visual target is the 1985 Audi Sport quattro S1 E2, works chassis RE10. The roof now reaches farther back and the rear glass finishes higher, leaving a short step into the wing carrier. The blade projects past its two uprights and has a solid curved plate at each end. The car also has revised wheel openings and liners, vertical quarter intakes, screened shoulder vents, bonnet bands, black mirrors, ochre mudflaps and five-spoke wheels.

| Measured on the game mesh | Build 219 | Build 220 |
|---|---:|---:|
| Rear edge of roof behind axle midpoint | 867 mm | 978 mm |
| Rear glass length in plan | 760 mm | 598 mm |
| Height of rear glass at lower centre | 975 mm | 1,086 mm |
| Wing span across endplates | 1,348 mm | 1,694 mm |

These figures describe the model. The local contours and wing span were fitted visually to the reference views. The FIA dimensions remain 4,240 mm overall, 1,860 mm across the flares and 2,224 mm between axles. The front and rear overhangs remain 1,111 and 905 mm. The 1,344 mm roof target excludes the aerial socket.

The car retains the game’s name, number, unbranded paint and six-lamp rack. Competition specifications and handling are unchanged.

[View six matched comparisons](comparison.jpg)

## References

- [ECURIE · chassis RE10](https://www.ecurie.co.uk/blog/2022/10/11/1985-audi-quattro-s1-e2-group-b-works). Neil Fraser’s photographs for RM Sotheby’s show the window outline, filler position, wing, lower body and rear cooling panel.
- [Goodwood · Audi Sport quattro](https://www.goodwood.com/grr/race/historic/this-audi-sport-quattro-is-a-group-b-legend-that-could-be-yours/). The elevated and opposite-side views show the rear screen, endplate overhang and cooling inlets.
- [Multi-view drawing](https://www.car-drawings.narod.ru/images/audi/audi-sport-quattro-s12.gif) and [FIA B-264](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=73). See page 56 for the wheelbase, page 73 for the body dimensions and page 75 for the cooling arrangement.

## Verification

The browser check inspected both rear quarters in the generated body and glass meshes. It found 665 distinct edges within the sampled area, including 90 shared by glass and body. Every edge had two adjoining faces with opposite traversal. The check covered high and very low detail, in daylight and at night.

| Ardent road view | Headings per light setting | Triangle range, including lamps |
|---|---:|---:|
| High | 32 | 3,169–4,328 |
| Very low | 32 | 2,878–4,019 |

The existing road budget is 2,500–4,600 triangles. The wheel check also built the 15-inch and 16-inch models. Run `npm run verify` to repack the game and run the regression tests, including the checks for roof and deck joins, quarter-window clearance, wing span and overhangs.
