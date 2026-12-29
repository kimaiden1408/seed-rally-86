# Galliot V8 · Round 327

[Compare 30 views](study.html) · [Drive offline](Seed-Rally-86-327-Fleet-Solo.html) · [Opened panels](open.jpg) · [Previous round](../round326)

![Exterior, cockpit and mechanical details](details.jpg)

Galliot follows the 1980 500 SLC rally hardtop. The long doors have frameless glass with narrow chrome seals. The rear quarters have seven vertical flutes per side. A black guard wraps around the paired headlights, and open basket-weave wheels expose the discs. At the back, the spoiler, catches and G badge lift with the lid. The lamp clusters stay on the body.

The crew sit in black buckets with blue belts and a crossed rear brace. The automatic brake has a diamond tread. The selector has a stepped gate, bright trim and a separate brake bias control. The fuse banks, lamps, microphone and pace clock follow the period console and navigator station. Temperature displays without simulated inputs use fixed readings.

The front wings now have recesses for the upper arms and spring cups. The four-speed transmission has a flared converter housing, side covers, control line and a separate tail casting. Behind the seats are a fire bottle, bulkhead, fuel cell and spare wheel with retaining straps.

## Reference and scale

- [FIA form 1706](<https://historicdb.fia.com/sites/default/files/car_attachment/1601081101/homologation_form_number_1706_group_2.pdf>) documents the 4,973 cc C107 under Group 2. Page 5 lists the four-speed automatic and optional three-speed unit. Pages 8–9 show suspension, gearing and brake variants. Galliot keeps its in-game Group 4 category and original competition graphics.
- The [profile study](profile.json) registers the page 7 side elevation to the axles, 2,815 mm apart. The mean absolute height difference fell from 6.11 to 1.11 mm across 46 samples, with a maximum of 6 mm. This measures agreement with a scaled drawing. The flares, competition ride height, lighting kit and photographs introduce further uncertainty.
- [Front quarter](<https://auta5p.eu/muzea/mercedes_2016/mercedes_092c.jpg>) · [Side](<https://carakoom.com/data/wall/787/6bd252f2.jpg>) · [Rear](<https://carakoom.com/data/wall/787/6a515d55.jpg>) · [Front](<https://auta5p.eu/muzea/mercedes_2016/mercedes_092d.jpg>) · [Rear quarter](<https://carakoom.com/data/wall/787/68dd9881.jpg>) · [Drawing](<https://i.etsystatic.com/30837539/r/il/288b92/4219675359/il_570xN.4219675359_ev47.jpg>) · [In competition](<https://media.classicandsportscar.com/sites/default/files/2021-03/Classic%20%26%20Sports%20Car%20%E2%80%93%20Mercedes-Benz%20450SLC%205.0%20%E2%80%93%20the%20world%E2%80%99s%20least%20likely%20rally%20car%3F%20%E2%80%93%2014.png>)
- [Period cockpit](<https://automuseum-stuttgart.de/wp-content/uploads/2021/03/21C0025_04.jpg>) · [Instruments](<https://cdn.rmsothebys.com/e/3/b/b/a/8/e3bba8e7a89c3269b70e65879a7f88c868cc1ceb.webp>) · [Selector](<https://cdn.rmsothebys.com/5/b/c/6/d/f/5bc6dfb93592818a7213950f41fdfed9d5c2b70d.webp>) · [Door](<https://cdn.rmsothebys.com/4/3/9/f/b/6/439fb6fd5ed7dbccf0a2e4e376729a394f23f340.webp>) · [Harness](<https://cdn.rmsothebys.com/4/6/6/0/d/d/4660dd0c90f908bbfb1da2661fd1663edb0af9ac.webp>) · [Engine](<https://cdn.rmsothebys.com/e/6/d/6/4/6/e6d64664b7af2660cab576be911157ed4954272b.webp>) · [Transmission](<https://www.theslshop.com/wp-content/uploads/2023/02/SYJC8826-scaled.jpg>) · [Floor](<https://www.beverlyhillscarclub.com/galleria_images/16802/16802_p34_l.jpg>) · [Front suspension](<https://www.german-spob.com/bilder_shop/EBAYBILDER/G5_11_R28_D_N.jpg>) · [Rear suspension](<https://cdn.izap24.ru/images/prodacts/sourse/299771/299771729_podveska-zadnyaya-zadnyaya-mersedes-107-r107-c107-350sl.jpg>). Some close-ups show related 450 SLC or production hardware. The packaging of the spare, tank, pipework, reinforcements and hidden brackets is estimated.

## Checks

- The 7,670 triangles of the body and glass form a closed surface with consistent winding and no detected self-intersections. [Pane tests](panes.csv) checked 16 ownership and breakage cases. All [eight wiper sweeps](glazing.csv) stayed on the glass with a 12 mm sampling margin.
- The smallest sampled gap in [240 tyre checks](wells.csv) changed from -53.4 to +10.2 mm. [864 complete wheel poses](wheeltravel.csv), [17 suspension positions](axles.csv) and [168 bonnet and boot positions](travel.csv) cleared the tested surfaces.
- [35 mechanical poses per quality](mechanisms.csv) checked the V8, automatic, rear drive and twin exhaust. There were [10 cockpit checks](instruments.csv) and [22 panel and impact tests](impact.csv). These discrete checks do not cover every possible crash or user modification.
- The four road variants each used 5,094 triangles and four draw calls in the mesh audit. Close views and inspection use higher detail. The project suite passed 527 tests.
