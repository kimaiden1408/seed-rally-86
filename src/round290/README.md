# Team marks · Round 290

[Explore 27 pairs of renders](team-marks.html) · [Drive the offline build](Seed-Rally-86-290-Fleet-Solo.html) · [Read the technical sources](research.json) · [Check 216 browser builds](render-audit.csv)

Download the gallery to compare front and rear views. Select a mark or use the arrow keys to step through the cars. The mark swatches are projected from the same geometry that the game uses.

![Katana 4T and the stamp library](team-marks.jpg)

## Fleet identity

The 50 competition specification cards keep the game names and technical data. The reference model, historical notes and source URLs now live in a separate research file. The four specials already use fictional names and have no competition cards. Workshop terminology and translations use Formula Sprint.

The exterior pass replaces manufacturer marks with 23 original stamp designs. Variants of Acrobat, Katana and Quintel share a stamp. The marks use the existing panel and material system, including the hatch, bonnet and removable fittings. Pipit and Ouzel use their own lettering. The cockpit pass changes the instrument and navigation sheets, seat and belt patches, horn pushes and steering wheel stamps. Raised lettering on the engine castings is geometry. The artwork uses the existing fictional suppliers.

Source comments, prior snapshots, historical measurements and third-party software notices retain their attribution. The work addresses in-game identity. It does not establish legal clearance for the bodies or colour schemes.

## Rendering

A position check matches existing road-visibility records to surviving triangles in occurrence order. Large replacement markings use the remaining triangle allowance. The dictionary contains the 160 distinct layouts used by the 44 cars with a road pass, sorted by run frequency. The uncompressed game dropped from 23,053,324 to 18,384,583 bytes. Brotli dropped from 8,241,794 to 6,128,275 bytes.

The browser audit built every model at high and very low detail by day and night. All 176 builds that use a road pass stayed within budget. All 50 competition body and glazing envelopes were closed. Six Group 4 cars and four specials still fall back to the full mesh at distance in this round. The four specials also have open boundaries. The CSV includes those results.

Run `npm run verify` for the regression suite, including the new identity checks. The offline game, the four-mode browser audit and the gallery at phone and desktop widths were checked separately.
