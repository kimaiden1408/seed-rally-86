# Round 388 · Sentai GT4

[Compare 22 views](study.html) · [Open Solo](Seed-Rally-86-388-Fleet-Solo.html) · [Previous round](../round387)

![Old and revised rear lamps, braking, reverse, breakage and repair](details.jpg)

## What to try

In **View car → Lights & dials**, choose **Rear**. Compare off, side, brake and reverse. Select the left indicator, break the left rear lamp and restore it. The red pair, clear reversing window and amber return share the housing. Breaking it leaves the opposite side working. Switch to **Front** to try the retractable lights and the night kit.

## Rear lamp fit

This continues the [previous body study](../round344). The Toyota Celica GT-Four ST185 Group A references include a [straight rear view](https://images1.bonhams.com/image?src=Images/live/2014-05/27/8986972-1-8.jpg), [K-AM 78 at an angle](https://d1uzk9o9cg136f.cloudfront.net/f/16783018/rc/2017/05/02/d3d714baa31539f10aab3ecbf8b87eb77b380444_xlarge.jpg), a [low rear view](https://JapaneseNostalgicCar.com/wordpress/wp-content/uploads/2014/03/toyota-celica-S1016773-3.jpg), and the [left](https://cdn.snsimg.carview.co.jp/minkara/userstorage/000/074/700/402/a6ef963f88.jpg?ct=daf3b09bd9f9) and [right](https://cdn.snsimg.carview.co.jp/minkara/userstorage/000/074/700/704/c88b368139.jpg?ct=daf3b09bd9f9) returns from above. The game retains its original markings.

The lamp is narrower, with a deeper sweep into the quarter and a shorter amber end. Two red chambers flank the reversing light. A lower reflex strip, an amber bulb and seven ribs use the existing lamp texture. The boot wall and stationary lamp seat clear the hatch. The return and its seal keep their shape on the simplified mesh.

### Comparison in pixels

The [66 observations](lens.csv) cover 17 source frames. Each pair uses the same [camera](../round344/cameras.csv) and 900 × 600 reference image. Both builds use the optical boundary and the actual reversing window centre. The older body table used nearby body samples for those two locations. The three outer points use the extremities of the visible lens outline.

| Feature | Observations | 387 mean | 388 mean |
|---|---:|---:|---:|
| Amber boundary | 15 | 10.82 | 3.52 |
| Reversing window | 12 | 6.35 | 4.25 |
| Upper inner corner | 12 | 10.59 | 5.10 |
| Lower inner corner | 12 | 6.16 | 5.23 |
| Tip | 15 | 9.90 | 5.77 |
| All | 66 | 8.91 | 4.76 |

59 points improved. The median fell from 8.06 to 3.70 pixels. The largest remaining error is 33.35 pixels at the far rear tip in [view 16](../round344/README.md), an oblique front view. These measurements describe the fitted photos. They include camera and manual marking errors. The photographs show reflector shapes, but they do not establish calibrated lamp intensity, beam photometry or the exact internal bulb centres.

## Checks

- The housing, exterior face and seal cleared the shell on both sides in two full builds and four simplified builds. The smallest sampled axial seal gap was 6.5 mm. The [hatch sweep](hatch.csv) covered 128 positions per build and both lamp assemblies, including the shut position, the stop and the full opening.
- [Six graphics and lighting combinations](builds.csv) each peaked at 5,294 stock road triangles and four draws across 32 headings. The game still reports open shell edges in the wheel housings. The count remains 252 on High and Low and 210 on Very low, with no non-manifold edges.
- Checks covered 20 lamp break and repair cases, left, right and hazard controls, and instrument replay during countdown. The offline gallery loaded all 22 views at 320, 360, 770 and 1,160 pixels. [Fixture probe](fit.js) · [Damage probe](bench.js) · [Hatch extraction](travel.js).

- All 704 project tests passed. The Solo smoke test reached the stage countdown with no script errors.
