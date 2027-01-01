# Round 390 · Corbeau Maxi

[Compare 30 views](study.html) · [Open Solo](Seed-Rally-86-390-Fleet-Solo.html) · [Previous round](../round389)

![Wheel, orange instrument dials and navigator readouts, before and after](details.jpg)

## From the driver's seat

In **View car → Lights & dials**, choose **Dials → Main instruments**. Change road speed and engine speed separately. The speed dial runs to 240 km/h, with 220 near twelve o'clock. Its upper six drums count whole stage kilometres. Below the needle, the right-hand red drum reads tenths. Watch the carry into the next place. Both registers follow the recorded stage odometer and reset with it. There is no permanent mileage counter.

The large red and amber lamps continue to show engine trouble and high revs. Low fuel and low charging voltage now light the small amber and red lenses independently. The blue and green pair follow driving and side lights. Try the individual warning presets, turn on the road lights, then compare **Lamp test** and **Power off**. Mechanical counters remain readable with the electrical circuit off.

Under **Pressure pair**, the white gauge reads absolute pressure. With 1 bar at noon, the blue hand wraps around to the last graduation at 3 bar. It assumes 1 bar ambient. The adjacent black scale shows relative boost. Both respond to the same sender.

## Navigator

The 14 raised keys surround a long upper LCD and a shorter lower one. The distance page shows the stage total and distance since the most recent split. In the car, time of day follows the local stage clock and the stopwatch follows elapsed time. The stand uses midnight as its origin. Its presets also show the four TSD pairings, an all-eights check and a disconnected unit.

| Page | Top | Bottom |
| --- | --- | --- |
| DIS | Total km | Interval km |
| TIME | 24-hour clock | Stopwatch in minutes and seconds |
| TSD 1 | Stopwatch | Interval km |
| TSD 2 | Clock | Interval km |
| TSD 3 | Total km | Road speed |
| TSD 4 | Mean speed | Interval km |

Page selection is a stand function. Racing uses DIS and automatic split resets. Individual key travel, manual calibration, reverse and freeze sequences are outside this implementation. Use the separate stand presets to see all six pages.

## Evidence and interpretation

* [1985 competition car, sale 4058, lot 11](https://www.artcurial.com/ventes/4058/lots/11-a) and [homologation extension, photograph X](https://historicdb.fia.com/sites/default/files/car_attachment/1589846401/homologation_form_number_267_group_b.pdf#page=32). The mouldings, the two banks of instruments and several details of the chosen car differ from standard road equipment.
* Photographs of the [driver side](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2022.jpg), [second view](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2023.jpg), [switches](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2024.jpg), [trip computer](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2025.jpg) and [white pressure dial](https://www.artcurial.com/item-images/FR/480/10690480_Vue%2026.jpg). The game retains its own identity and artwork.
* A [clearer photograph of the same dial pattern](https://images.classicdriver.com/sites/default/files/1983-renault-5-turbo-hatchback-13.jpg) supplied the [55 sampled marks](angles.csv). In the 1400 × 751 image, rays pass through the dark gaps between coloured blocks. Fits use separate centres and uniform angular spacing. Mean absolute errors on the fitted marks are 0.30° for 22 speed positions and 0.18° for 33 engine speeds. Speed below the first readable mark and engine speed beyond the last one are extrapolated. These measure printed graduation placement. The reference is a related car. The fit does not establish sender accuracy on the rally car.
* The [manual for discontinued rally computers](https://cdn.shopify.com/s/files/1/0737/4631/7632/files/Discontinued-English.pdf?v=1679514562) specifies display modes for the 303 Plus. The car carries an earlier 303 with a different keyboard. Its exact firmware, wiring, warning thresholds and night colours remain unverified. The reserve trigger is estimated at 12%, the charging trigger at 12.4 V, the large red warning at 1.15 bar or 110 °C and the shift trigger at 96% of the limiter.

## Checks

* [Runtime sweep](sweep.js) · [readings](sweep.csv) · [signals](signals.csv) · [six builds](builds.csv). Each configuration exercised 841 linked speed, engine and boost samples, with 256 independently varied warning cases. All ten needles moved. The driving mesh used 4,594 triangles and four draw calls in the sampled views.
* [Visibility](visibility.csv) · [ray test](sight.js). At the regular eye position with straight steering, all 264 main-scale samples and 20 rectangular-lamp samples clear the wheel. High detail previously obscured 32 and 15 respectively. The rim still hides parts of the outboard gauges and the round amber lens. The close-ups let you inspect those areas. The previous low-detail reference uses the matching high-detail wheel.
* [Crew poses](crew.csv). The column is 18 mm higher, the elbow solver allows for the raised door trim and the footwell pipes run closer to the tunnel. Eight limb groups were checked at 88 poses per detail setting, including full steering, gear change and handbrake. This check covers the fixed cabin, with moving controls excluded. All 264 sampled poses cleared the fixed cabin.
* [Fleet shell scan](shells.csv) · [measurement](seam.js). Two small quarter-light faces had zero area when rounded to a 0.1 mm grid. Replacing a shared diagonal on each side keeps the same vertices and rubber seal. Across 54 vehicles at two detail settings the combined body and glass scan finds no zero-area faces, conflicting windings or non-manifold edges. Forty-five shells close completely. Nine retain 17 symmetric lower service openings in total per detail level. The audit checks every perimeter for one incoming and one outgoing edge at each vertex. Those openings remain visible to the in-game inspector. This is an edge check, with no claim that every part of every vehicle is free of intersections.

All 711 automated tests passed. The offline build reached the countdown and exercised the turn switches, lamps, instruments and replay without script errors. The 30-view gallery loaded at 320, 360, 770 and 1160 CSS pixels.
