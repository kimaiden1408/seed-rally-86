# Petrel M4 · Round 337

[Play Solo 337](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-337/src/round337/Seed-Rally-86-337-Fleet-Solo.html) · [Compare 30 views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/fleet-337/src/round337/study.html) · [Open panels](open.jpg) · [Matched views](checks.jpg)

Download either HTML file and open it in a browser. The comparison uses the same cameras in both rounds. Choose Exterior, Cockpit or Mechanics. Drag across an image to compare the parts.

![Exterior, cockpit and mechanical cutaways](details.jpg)

## Peugeot 205 Turbo 16 Evolution 2

The [body](../round227/README.md), [section drawings](../round228/README.md), [cockpit](../round229/README.md) and [drivetrain](../round230/README.md) in Round 336 provided the starting point. The Petrel has its own diving bird, teal and blue paintwork, amber flash, number and lettering. The real names below identify the sources.

The [B-262 homologation form](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=2) specifies 671 mm from the front blade to the front axle, 2,540 mm between axles and 614 mm behind the rear axle. The total length is 3,825 mm in daytime trim. The [09/02 ET extension](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=59) specifies 1,770 mm across the front and 1,737 mm across the rear axle. The [cradle photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=65) show the tube frames and cooling system. The [rear and side views](https://historicdb.fia.com/sites/default/files/car_attachment/1611151201/homologation_form_number_262_group_b.pdf#page=66) show the slats, wing, rear opening and front blades. The competition car used a transverse four behind the seats, inclined 20 degrees rearwards.

### Six camera comparisons

The [C209 collection](https://www.artcurial.com/ventes/4058/lots/7-a) includes both sides of the car, straight front and rear views and two three-quarter views. The [profile with both shells open](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214810900-2B9YO6ZJUTWU50QQQ3B5/4058_10692500_15.jpg) shows how access to the front spare differs from access to the rear engine.

I marked 211 positions on 900-pixel-wide copies of the six photographs. The perspective fit shares landmarks between cameras and uses the axle spacing for scale. I projected the two game meshes with the same [cameras](cameras.csv) and recorded the [offsets](alignment.csv). Coordinates are lateral distance, distance behind the front axle and height above ground in millimetres. The [alignment overlay](checks.jpg) shows the measured positions in each matched view.

| Source view | Points | 336 mean (px) | 337 mean (px) | 337 max (px) |
|---|---:|---:|---:|---:|
| [Left side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214802062-DWSQB4EVAXILWDW0XCMX/4058_10692500_5.jpg) | 38 | 6.04 | 4.52 | 18.23 |
| [Front](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214842200-R2ECXUA3O3DHSWVBVCOG/4058_10692500_50.jpg) | 25 | 6.90 | 5.82 | 13.97 |
| [Rear](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214806581-O8WB1U8H5U60QF4TXCNB/4058_10692500_11.jpg) | 20 | 6.00 | 4.99 | 15.48 |
| [Right side](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214839047-VJEL9AM32XF0RN435WWA/4058_10692500_47.jpg) | 37 | 6.47 | 5.77 | 15.91 |
| [Front right](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214798012-R7KG3Z168NKUD6727EO2/4058_10692500_0.jpg) | 45 | 8.78 | 7.96 | 21.22 |
| [Rear left](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214798000-7DB9KQ1BW8DS98K36PIX/4058_10692500_1.jpg) | 46 | 10.10 | 9.28 | 26.75 |
| **All views** | 211 | 7.68 | 6.71 | 26.75 |

The mean falls from 7.68 to 6.71 pixels across these specific points. The largest remaining gap is 26.75 pixels at the sill start in view 6. The oblique views are sensitive to lens distortion, exposed edges of the front blades and where a sill blends into the wheel arch. The fit cannot resolve panel tolerances or hidden dimensions.

### Assemblies

- **Bodywork** follows the [closed car](https://www.mad4wheels.com/img/free-car-images/desktop/20043/peugeot-205-t16-evo2-rally-1986-700327.jpg). There are separate bonnet seams outside the pressed recess, twin reflectors behind ribbed covers, tapered indicators and raised side blades. The wing tips turn down beside the rear glazing. The rear bumper and lamps lift with the shell while the inner shields, side intakes and [scalloped exhaust guard](https://www.ultimatecarpage.com/images/mediums/63794.jpg) stay with the running gear.
- **Cabin** follows the [door](https://images.squarespace-cdn.com/content/v1/567812df7086d7c6a3ddcd61/1612214814254-MYWN3U8SGOUESTEZX2JS/4058_10692500_18.jpg), [instruments](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2028.jpg), [wheel](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2027.jpg), [pedals](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2031.jpg) and [co-driver controls](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2029.jpg). The accelerator has ten through holes. Its dual arm moves with it. The other pedals have diamond grip strips. The relay covers, switch colours, timer, bottle straps, pull handles and gear knob use the [wide cabin view](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2023.jpg). The inner door cards and edge seals now follow their hinges.
- **Powertrain and suspension** retain the canted engine, short header branches, gearbox and moving links. The [open rear](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2035.jpg), [engine and oil lines](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2039.jpg), [fittings](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2038.jpg) and [canister](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2043.jpg) guided the shaped air inlet, couplers, filter lid and filler. The tan liners stay beside the rear wheels. The front [spare](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2044.jpg) has cast openings, four fasteners and a three-way buckle. The [left](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2045.jpg) and [right](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2046.jpg) pickups have bolted plates.
- **Geometry** uses eight open spokes with continuous beveled edges on each detailed wheel. Low detail keeps the holes and bolt pattern. The two [shell boundary loops](boundaries.csv) have 112 and 106 edges around the front and rear frames. The central pan folds upward over the shaft. The four night lamps have their own breakaway carrier.

## Checks in the browser

| Check | Result |
|---|---|
| Shell and glass | 6,710 triangles checked for self-intersection and reversed shared edges. No failures |
| [Glass](panes.csv) | 416 triangles across 6 panes in high detail |
| [Wipers](sweeps.csv) | 8 sweeps at 129 angles and 49 points per blade. All samples on glass |
| [Moving panels](panels.csv) and [fittings](mounts.csv) | 4 panels and 6 independently releasable fittings in daylight high detail |
| [Panel travel](travel.csv) | 616 poses tested against mechanical parts and four tyre heights. No mechanical or tyre crossings |
| [Suspension](axles.csv) | 17 positions from 60 mm droop to 100 mm bump. No crossings with the checked shell and supports |
| [Wheel motion](wheeltravel.csv) | 864 steering, rise and spin combinations. No crossings in the tested meshes |
| [Wheel housing envelope](wells.csv) | 240 samples on gravel and tarmac. Minimum estimated gap -61.5 → 15.7 mm |
| [Initial opening](firstmotion.csv) | 104 additional poses from 0.0004 through 0.071 radians. No detected body intersections |
| [Impact trials](hits.csv) | 24 controlled impacts with the four combinations of lighting and quality |
| Road geometry | 4,135–4,594 triangles in the reduced model. Peak 4 draw calls |
| Build and launch | 561 tests passed. Solo launched and entered the cockpit at countdown. The comparison loaded all 30 pairs at a width of 360 pixels without overflow |

The browser checks used Chromium. A reduced road pass excludes the stage, separate wheel and suspension passes, the high-detail inspection model and damage debris. These counts do not establish a frame rate on every device. The impact tests exercise the game’s deformation and breakaway logic. They cannot establish real crash forces.

The browser probes included here run inside the game after selecting a vehicle. In the tables, h and v identify high and very low detail, and n adds night lighting. For the panel test, the first pose is the shut position. The body column includes coincident seams and trim contacts at panel edges.

Four shut poses have contact at shared edges. All 612 moving poses and the additional 104 small-angle samples cleared the surrounding body. These tests move one panel at a time, starting from an intact car. The visible suspension check stops at 100 mm of upward travel. Interior depths, bracket angles, pipe routes and hinge positions are reconstructed from their visible ends.
