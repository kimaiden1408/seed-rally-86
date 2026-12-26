# Acrobat 2T · 1995 Subaru Impreza 555 Group A · Build 265

[Compare 36 views](Acrobat-2T-265.html) · [Play offline](Seed-Rally-86-265-Acrobat-Solo.html) · [Body comparison](comparison.jpg) · [Detail comparison](details.jpg)

This round continues [Build 264](../round264/README.md). The body reference is the four-door Prodrive GC8, chassis 94022, registered L 555 BAT. Acrobat keeps its competition number 11, gold markings, six-spoke wheels, crew and driving setup.

Download and open the comparison HTML in a browser. Start with **Plan** and drag **Slider** over the cowl and boot. Choose **Plan outline** to see the drawing over the model, then **Side outline** to check the roofline. **Dimensions** shows the axle locations and overhangs. The camera and studio lighting stay fixed between builds.

![Build 264 and Build 265 from the same cameras](comparison.jpg)

## Roof and glass

![Plan overlay of the four-view drawing on Build 265](plan.jpg)

In plan view the old windscreen ended in a straight line across the bonnet. In the overhead photograph the centre of the glass reaches forward of the A-pillars. The lower rear glass wraps in the opposite direction. Both screens now share 14 strips across the roof, with separate curves at the headers and lower edges. The seals, blue visor bands and scuttle follow the new surface. The heated rear glass stays with the cabin when the boot opens.

The A-pillars bow out above the mirrors and roll inward towards the roof. On the side, the trailing edge of the rear door glass turns through a tighter radius. The door seam sweeps around the wheel opening before meeting the C-pillar. The revised waist, shoulder and lower door sections give the sides a more pronounced tuck above the sills.

![The 1994 elevation over the game profile, scaled by wheel centres](profile.jpg)

## Front and rear

The headlamps now curve vertically as well as around the front wings. The main reflector has a silver brow, a darker centre and a short row of lower prisms. The separate corner light sits above the ribbed indicator and the two brake ducts. The grille bar turns up into the lamps. The front beam sits farther back so it clears the recessed cooler opening.

The rear lenses have two red reflector bowls over a smoked amber band, with the reversing light set into its inner end. The bumper wraps earlier around the quarters. A higher boot pressing and a narrower pair of supports carry the shallow arched wing.

![Glass, pillars, lenses, ducts and spoiler](details.jpg)

## Reference fit

| Feature | Model | Basis |
|---|---:|---|
| Length | 4,340 mm | FIA A-5480 §202 |
| Width | 1,690 mm | FIA §§203–204 |
| Wheelbase | 2,520 mm | FIA §206 |
| Front and rear overhangs | 875 and 945 mm | FIA §209 |
| Roof height | 1,405 mm | Existing game specification, excluding vents and antenna |
| Lower windscreen centre ahead of the sides | 144 mm | Visual estimate in plan |
| Lower rear glass centre behind the sides | 129 mm | Visual estimate in plan |

The [FIA homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1601049001/homologation_form_number_5480_group_a.pdf#page=2) supplies the principal dimensions. The [1994 four-view drawing](https://carblueprints.info/eng/view/subaru/subaru-impreza-wrx-1994) is scaled by wheel centres in profile and overall length in plan. The gold line follows the outer shape. Mint traces the glass. The side drawing shows a higher roof and boot than the 1995 car appears to have in the profile photo. The model follows the photographed car there.

[DH ROFGO’s 94022 photographs](https://www.dhrofgo.com/product-page/1995-subaru-impreza-555-ex-colin-mcrae) guide the lamps, pillars, waist and spoiler. [Rally Plus](https://www.rallyplus.net/22028) shows the screen curvature and taper from overhead. [Invelt Collection](https://www.inveltcollection.com/subaru-impreza-555-gr-a/p-82/) shows the opposite flank and rear quarters of a second car. The [reference index](../round264/README.md#photographs-and-drawings) links to the individual photographs, other drawings and auxiliary lighting reference. The fitted panel shapes remain visual estimates. Lens perspective, tyres, suspension and event equipment vary between the cars.

## Checks

- All 357 tests passed with `npm run verify`. The new tests cover screen and pillar continuity, blade clearance, lamp curvature and clearance behind the grille.
- With the final shell, the front blades clear the glass by 2.4 to 4.0 mm at 1,122 sampled locations across 33 sweep positions.
- The high and very low detail shells have no open edges, non-manifold edges or winding conflicts. Both measured 4,340 × 1,690 × 1,405 mm.
- In daylight and at night, each of 32 road headings uses 5,290 triangles and four draw calls at both tested detail levels.
- The offline game reached the stage countdown in cockpit view with Acrobat 2T selected and outside requests blocked. The comparison passed checks for all 36 pairs, both outlines, dimensions, the slider, keyboard navigation and mobile width.
