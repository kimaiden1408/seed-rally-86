# Seed Rally 86 · Group A bodywork · Build 114

[![The eight Group A cars from the front quarter, side and rear quarter](A.jpg)](A.jpg)

[Full size](A.jpg) · [Night equipment](night.jpg) · [Technical references](sources.json) · [Mesh measurements](measurements.json) · [Build 113 and mechanical cutaways](../round113/README.md)

Each vehicle link opens six views plus front and rear close-ups of the actual browser mesh. The lighting stays constant on the night sheet to make the lamp pods and the Celica’s raised headlamps easy to inspect.

| # | Counterpart | Garage name | Length × width, mm | Wheelbase, mm | High exterior | Very Low exterior | High change |
|---:|---|---|---:|---:|---:|---:|---:|
| 9 | [Lancia Delta HF Integrale Evoluzione](veloce_hr.jpg) | Veloce HR | 3900 × 1770 | 2480 | 7,516 | 6,772 | +563 |
| 10 | [Toyota Celica GT-Four ST185](sentai_gt4.jpg) | Sentai GT4 | 4410 × 1745 | 2525 | 8,045 | 7,075 | +314 |
| 11 | [Subaru Impreza 555](acrobat_2t.jpg) | Acrobat 2T | 4340 × 1690 | 2520 | 8,135 | 7,092 | +523 |
| 12 | [Mitsubishi Lancer Evolution V](katana_evo.jpg) | Katana Evo | 4350 × 1770 | 2510 | 8,484 | 7,458 | +1,019 |
| 13 | [Ford Escort RS Cosworth](bastion_rs.jpg) | Bastion RS | 4211 × 1738 | 2550 | 7,593 | 6,524 | +448 |
| 14 | [BMW M3 E30](kaiser_3r.jpg) | Kaiser 3R | 4345 × 1680 | 2565 | 8,266 | 7,138 | +1,269 |
| 15 | [Nissan Pulsar GTI-R](ronin_tx.jpg) | Ronin TX | 3975 × 1690 | 2430 | 7,465 | 6,504 | +479 |
| 16 | [Mazda 323 GT-R](hiryu_18t.jpg) | Hiryu 18T | 3996 × 1675 | 2450 | 7,702 | 6,627 | +809 |

Lengths and widths cover the shell, glass, arches and aprons. The table excludes mirrors, wings, exhaust tips and auxiliary lights from these dimensions. Triangle counts include wheels, lamps, trim and glass. Changes use the corresponding Build 113 car as the baseline.

## Features to check

- **Lancia Delta HF Integrale Evoluzione** · Boxed arch shoulders, unequal circular headlamps, grille border and centre shield, pressed bonnet, vented rear posts and raised hatch lip. [Reference](https://www.lanciadeltaintegraleclub.net/StoriaIntegrale.shtm)
- **Toyota Celica GT-Four ST185** · Pop-up lid and bucket envelopes, RC-style extractor, offset inlet, flanking vents, swept bumper opening and curved rear spoiler. [Reference](https://jdmfsm.info/Auto/Japan/Toyota/Celica/T180%20Celica%20%281989-1993%29/1989-1992%20Celica%20ST182%20ST183%20ST185%20Service%20Manual%20JDM%20JP%20%2862314%29/ncf/61206/003.pdf#page=2)
- **Subaru Impreza 555** · Narrow headlamp apertures, trapezoidal upper opening, twin fog lamp bowls, scoop, small side extractors and low boot wing. [Reference](https://www.gotothegrid.com/en/ads/race-cars/rally/subaru/for-sale/5169-prodrive-subaru-impreza-gc8-historic-rally-car)
- **Mitsubishi Lancer Evolution V** · Swept light edges, broad intercooler opening, fog lamp recesses, flared wing shoulders, divided bonnet vents and tall endplates. [Reference](https://www.jdmfsm.info/Auto/Japan/Mitsubishi/Lancer%20Evolution/CN9A%20CP9A%20Lancer%20Evolution%20IV%20V%20VI%20%281998-1999%29/1998%20Lancer%20Evolution%20IV%20V%20CN9A%20CP9A%20Workshop%20Manual/G51.PDF#page=5)
- **Ford Escort RS Cosworth** · Oval grille, corner signals, paired rows of bonnet louvres, double rear wing and centre support. [Reference](https://www.exoticspotter.com/ford-escort-rs-cosworth/guide/)
- **BMW M3 E30** · Four round lamps, narrow twin grille inserts, bumper rub strips, boxed wings over curved openings, raised boot and separate spoiler mounts. [Reference](https://xr793.com/wp-content/uploads/2019/10/1988-BMW-E30-M3.pdf#page=9)
- **Nissan Pulsar GTI-R** · Deep scoop with flanking vent banks, rectangular front lamps, hatch garnish, roof extension and quarter glazing. [Reference](https://www.nissan-global.com/EN/HERITAGE_COLLECTION/pulsargti-r2.html)
- **Mazda 323 GT-R** · Three openings across the bonnet, flared round fog housings, bright upper indicator corners, rising quarter glass and rear roof lip. [Reference](https://waghornswood.net.nz/Manuals_01_18/Vehicles/Mazda_323/1992_gtr_supp.pdf#page=139)

## Accuracy and limits

The cars retain their project dimensions, wheel locations, original liveries and in-game names. The new cross-sections, corner radii, ducts, lens outlines and panel gaps are hand-built approximations. Model-family documentation, period reference material and restored examples inform the shapes. The reference list includes road models and homologation records for comparison. Parts can differ by event and season. No scan registration or point-by-point dimensional comparison with a specific chassis was available. The ventilation recesses are visual geometry over the shell. They do not model airflow.

## Browser cost

The totals below add eight individual static car measurements in Chromium with SwiftShader. The WebGL counters include the visible crew, interior and running gear. These are triangle, allocation and draw-call measurements. Device frame rates and thermal throttling remain untested.

| Mode | Exterior triangles, 113 → 114 | Visible triangles, 113 → 114 | Geometry bytes, 113 → 114 | Draw calls per car |
|---|---:|---:|---:|---:|
| High, day | 57,782 → 63,206 | 192,278 → 197,782 | 19,408,841 → 20,128,768 | 9 |
| Very Low, day | 53,160 → 55,190 | 151,830 → 153,940 | 16,975,556 → 17,262,451 | 8 |
| High, night equipment | 60,474 → 65,954 | 194,970 → 200,530 | 19,754,657 → 20,482,792 | 9 |

The compressed page grew by 6,283 bytes with Brotli. The extra parts share the three exterior meshes. Very Low uses fewer arch sections and lamp-bowl segments, simplifies the curved wings, and omits fine louvres and rails. No new per-frame car updates are required.

## Checks

All 59 project tests and the 54-car High render check passed. The 46 cars outside Group A kept their Build 113 render counts. All eight Group A models retained their length, width and wheelbase. Each passed daytime High and Very Low checks and a High test with night equipment. The inspection covered lamp placement and mirroring, rear wing bounds, triangle collapse, edge multiplicity, winding, pedal clearance, gauges and drivetrain cutaways. The shell and panes retain 197–256 boundary edges on High around openings and panel cuts. They remain open meshes.

Run `npm run verify` in the project root. For the render checks, start `npm start` and use a second terminal with Playwright and Chromium available. Set `CHROMIUM_PATH` if using an external Chromium binary.

```sh
REPORT=fleet.json node tools/models.cjs --render --software
GALLERY_DIR=review/day REPORT=day.json node tools/models.cjs --group-a --render --software
GALLERY_DIR=review/night REPORT=night.json node tools/models.cjs --group-a --night --render --software
GALLERY_DIR=review/detail node tools/models.cjs --group-a --bodywork --render --software
LEVEL=vlow REPORT=low.json node tools/models.cjs --group-a --render --software
```
