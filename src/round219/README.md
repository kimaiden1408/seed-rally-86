# Ardent 5T · Build 219

[Download the 15-angle comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ardent-219/src/round219/Ardent-5T-219.html) · [Play Ardent Solo offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/ardent-219/src/round219/Seed-Rally-86-219-Ardent-Solo.html) · [Group B review](../round218/README.md) · [Competition specifications](../round215/README.md)

Open the downloaded HTML files in a browser. The comparison includes both builds and a draggable divider. Solo starts with the Ardent 5T selected.

![Ardent 5T from five matching camera positions in builds 218 and 219](comparison.jpg)

## 1985 Audi Sport quattro S1 E2

The configuration follows works chassis RE10 as photographed by Neil Fraser for RM Sotheby’s. The six round lights stay mounted in daylight and at night. The outer lower pair uses the fog circuit. The game retains its own paint, door number and unbranded grille. The wheel style, auxiliary lights and mudflaps represent one rally configuration. The existing competition specifications and handling settings are unchanged.

![Ardent side elevation with the axle centres, wheelbase and both overhangs marked in millimetres](profile.jpg)

| Reference dimension | Build 219 | How it is checked |
|---|---:|---|
| Wheelbase | 2,224 mm | Axles at ±1,112 mm from their midpoint |
| Front overhang | 1,111 mm | Front axle to the leading edge of the splitter |
| Rear overhang | 905 mm | Rear axle to the trailing edge of the wing |
| Overall length | 4,240 mm | Front tip at +2,223 mm and rear edge at −2,017 mm |
| Width across the flares | 1,860 mm | 930 mm per side at both axles |

The length diagnostic now scans the splitter and wing vertices. Build 218 reported a 3,916 mm body measurement that excluded those projections. The roof retains the game's 1,344 mm target. Roof curvature, the angles of the pillars and the local panel contours are visual fits from drawings and photographs. They carry less certainty than the homologated dimensions.

## What to look for

- **Profile** · A shorter roof flows into a longer rear screen. The front screen has a new surround, and a narrow B-pillar separates the sliding door pane from the clipped rear side glass. Circular arch returns sit inside wide, straight flares.
- **Front** · A folded apron joins the corners of the front wings. The black mask carries two rectangular headlamps above the indicator shelf. The stepped tubular rack holds two upper lamps and four lower lamps. Bonnet openings follow the crown of the panel.
- **Rear** · The wing has a curved section, raised carrier, side supports and shaped endplates. The upright tail lamps sit between the two radiator grilles and the outer wheel outlets. The lower valance has a separate cooling strip.
- **Oblique views** · Look for the divided air intake behind each door, vents on the rear shoulders, a filler on one side, five-spoke wheels and wide mudflaps.

## Reference views

- [FIA B-264, wheelbase](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=56) and [12/01 ES, body dimensions](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=73). See also the [cooling openings](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=75) and the [front without the rack](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_264_group_b.pdf#page=81).
- [Sport quattro S1 multi-view drawing](https://www.car-drawings.narod.ru/images/audi/audi-sport-quattro-s12.gif) via [Tech-RacingCars](https://tech-racingcars.wikidot.com/audi-sport-quattro-s1) and [supplementary front drawing](https://www.skodateam.cz/Rally_modely__Audi_Quattro_rally-img_6euI.jpg). These guide the glass openings, pillar lines and lamp positions.
- [ECURIE · 1985 works car RE10](https://www.ecurie.co.uk/blog/2022/10/11/1985-audi-quattro-s1-e2-group-b-works). Side, front, rear and both three-quarter views show the stance, wing supports, lamp rack and panel edges.
- [Goodwood · Sport quattro S1](https://www.goodwood.com/grr/race/historic/this-audi-sport-quattro-is-a-group-b-legend-that-could-be-yours/). Elevated and opposite-side views show the plan of the bonnet, cooling slots and rear body.

## Verification

The automated bodywork test measures the actual splitter and airfoil vertices. In the browser, both detail settings and both lighting states were checked across 32 road headings each. The existing 2,500–4,600 triangle budget includes lit surfaces. All 15 image pairs use matched framing and lighting with the crew hidden for visibility.

| Ardent road view | Minimum triangles | Maximum triangles |
|---|---:|---:|
| High, day or night | 2,977 | 4,071 |
| Very low, day or night | 2,717 | 3,808 |

The other seven Group B cars returned the same 28 diagnostic results as build 218. Six still use full geometry in this check and report the existing road budget warnings documented in the [Group B review](../round218/README.md). The Ardent had no geometry or budget warnings.

Run `npm run verify` to repack the page and run the tests, including the checks for the wheel casting, lamp sizes, glazing and overhangs.
