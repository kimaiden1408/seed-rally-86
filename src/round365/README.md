# Lamp housings · Round 365

[Play Solo 365](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-365/src/round365/Seed-Rally-86-365-Fleet-Solo.html) · [Compare 30 close-ups](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-365/src/round365/study.html) · [Previous round](../round364/README.md)

The divider shows the same camera and lighting in both rounds. The gallery contains views with a visible change. The checks include all sixteen cars.

![Selected lamp housings in the two rounds](details.jpg)

## Glass, reflectors and body edges

The clear lens and the dark surface immediately below it previously used different triangles across some bends. Parts of the dark backing could appear in front of the lit surface. The new backing uses the same diagonals as the cover, offset 2.8 mm along the car's length. A separate rim connects the cover to the housing. Where the lamp has individual reflector apertures or a joint across an opening panel, an inset carrier keeps the space between the separate parts dark.

The same triangulation now handles concave corners on both sides of the car. Reordering the vertices keeps the triangles facing outwards. A regression test also covers a forked outline that needs more than one triangle fan.

The changes to body edges include the lip under Corvid's lights, the end of the Katana 4T arch shoulder, the Caspen rear glass surround and the lettering ahead of the Acrobat 4T tail lamp. Torvo and Rhodon retain separately mounted lamp sections. The car names, badges and lettering are the game's own.

## What the test found

Each count is a view of one lamp assembly with at least one opaque triangle in front of it. The first two columns show the [earlier High preset](visibility-364.csv) out of 20 views per car. They can overlap. The last column combines both checks for [High, Low and Very Low](visibility-365.csv), 60 views per car.

| Car | Backing visible before | Body over lens before | Either after |
|---|---:|---:|---:|
| Esker KR | 5 | 10 | 0 |
| Corvid F2 | 5 | 10 | 0 |
| Quintel 2.0 | 0 | 0 | 0 |
| Sorrel VE | 10 | 10 | 0 |
| Pavane 2S | 0 | 0 | 0 |
| Torvo 20 | 10 | 10 | 0 |
| Linnet 20V | 10 | 0 | 0 |
| Rhodon KX | 20 | 10 | 0 |
| Vireo 4T | 10 | 10 | 0 |
| Quintel 4T | 10 | 10 | 0 |
| Brenik 4T | 0 | 0 | 0 |
| Acrobat 4T | 20 | 20 | 0 |
| Katana 4T | 10 | 20 | 0 |
| Halvik 4T | 20 | 4 | 0 |
| Caspen 4T | 15 | 20 | 0 |
| Pellam 4T | 20 | 0 | 0 |

The [projection test](audit) covers both sides of the front and rear from five angles. It found backing ahead of the lens in 165 of 320 views on the earlier build. All 960 daytime projections cleared the 0.1 mm threshold on this build. This check uses the undamaged car. It cannot establish visibility at every camera angle or during a collision.

## Related checks

* The [wheel checks](wheel-travel.csv) used the [Round 346 sweep](../round346/audit) at three detail levels. The eleven cars through Brenik 4T cleared all 249,216 fitted and stress poses. Acrobat 4T, Katana 4T, Halvik 4T, Caspen 4T and Pellam 4T have existing contact between the tyres and other parts, including wheel tubs and cage feet. For these five cars the table covers only triangles changed since Round 364. These surfaces cleared 113,280 sampled wheel positions after trimming the returns. Complete clearance on these five cars remains work for their individual body rounds.
* [Panel travel](motion.csv) covered 2,864 nonzero opening positions in daytime and night trim on the two cars with split rear lamps. The first part of the motion checks body parts. Full travel also checks mechanics and four tyre heights. The table excludes the closed position, where seals can be in contact.
* The car builder passed 448 damage and refit checks. The 64 regenerated body configurations passed the closed-shell check. The [fleet budget test](budgets.csv) covered 54 cars, four detail levels, two lighting modes and 32 headings per configuration. The counts measure the reduced vehicle pass and do not predict whole-game frame rate.
* 620 project tests passed. The standalone game reached the countdown. The comparison page loaded all 30 pairs at 360 and 1,120 CSS pixels.
