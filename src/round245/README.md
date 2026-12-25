# Bantam 6X · Build 245

[Play Solo offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/bantam-245/src/round245/Seed-Rally-86-245-Bantam-Solo.html) · [Compare 30 cockpit views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/bantam-245/src/round245/Bantam-6X-245.html) · [Dashboard and controls](comparison.jpg) · [Interior details](details.jpg)

The Bantam 6X now has the right-hand driving position of the MG Metro 6R4 International. The driver looks over an open shelf and reads the rev counter near the centre of the car. The left hand operates the gear lever and the hydraulic handbrake. The navigator sits on the left with the pace notes, fuel gauge, oil thermometer and road computer.

Download the comparison HTML and open it locally. Use the arrow keys to change views. The slider compares Build 244 with 245. The dashboard and overhead cameras stay fixed. Crew-specific cameras follow the driver or navigator across the car. The cutaways hide the surrounding body or the crew to show the structure and fittings. Both sets of images come from the game. The source links open the original reference sites.

## Which car the model follows

The [FIA B-277 cockpit photograph](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=18) shows the right-hand wheel, the tall instrument box and the inclined electrical panel at homologation. The [03-02 VO cage drawing](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=22) specifies 34.925 mm outside diameter tubing. It shows one intrusion bar on each side and two rear stays meeting at a central pickup. The [mounting photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1601077801/homologation_form_number_277_group_b.pdf#page=23) show the rear joints. The game uses that tube diameter, with bends and pickup positions fitted to the Bantam body.

For the trim and removable equipment I used [C874 EUD](https://collectingcars.com/for-sale/1985-mg-metro-6r4), an Austin Rover development car returned to works specification after its competition career. The [second car](https://classicmoto.rs/de/news/400-ps-rallye-rambo-zu-verkaufen-20250624.html) has a [different wheel](https://imgr1.auto-motor-und-sport.de/1987er-MG-Metro-6R4-Group-B-Rally-Car-von-Colin-McRae-mklFotoshow1600x1070-61ab6c04-2215057.jpg), [gear knob](https://imgr1.auto-motor-und-sport.de/1987er-MG-Metro-6R4-Group-B-Rally-Car-von-Colin-McRae-mklFotoshow1600x1070-99274e8a-2215059.jpg) and [trip computer](https://imgr1.auto-motor-und-sport.de/1987er-MG-Metro-6R4-Group-B-Rally-Car-von-Colin-McRae-mklFotoshow1600x1070-4cf50cb0-2215060.jpg). The build follows C874 EUD where the fittings differ. The intercom, harnesses and navigation equipment reflect the restored car. Their fitment at a specific 1985 or 1986 rally is uncertain. The wheel diameter, seat contours and panel dimensions are estimates from the photographs. The badges and embroidery use simplified game artwork.

| Area | Photo references | What to look for |
|---|---|---|
| Dashboard | [Driver side](https://images.collectingcars.com/069884/DSC06315.jpg) · [Navigator side](https://images.collectingcars.com/069884/DSC06239.jpg) · [Across the dash](https://images.collectingcars.com/069884/DSC06237.jpg) | Open ledge behind the wheel, twin demister outlets, recessed passenger tray, curved edge of the instrument box |
| Instruments | [Main cluster](https://images.collectingcars.com/069884/DSC06325.jpg) · [Warning lamp](https://images.collectingcars.com/069884/DSC06320.jpg) | Tachometer graduated to 10,000 rpm, oil pressure to 10 bar, coolant temperature from 40 to 120 °C, fan rockers and three lamp toggles |
| Steering and pedals | [Steering wheel](https://images.collectingcars.com/069884/DSC06319.jpg) · [Column](https://images.collectingcars.com/069884/DSC06316.jpg) · [Footwell](https://images.collectingcars.com/069884/DSC06318.jpg) | Three shallow spokes, six fasteners, column shroud, ribbed pads, perforated footrest and a transverse extinguisher |
| Electrical panel | [Panel](https://images.collectingcars.com/069884/DSC06324.jpg) · [Switches](https://images.collectingcars.com/069884/DSC06330.jpg) · [Isolator](https://images.collectingcars.com/069884/DSC06327.jpg) | Two staggered rows of circuit protectors, two rows of five relay blocks, exposed wiring and the red battery key |
| Navigator | [Road computer](https://images.collectingcars.com/069884/DSC06326.jpg) · [Header intercom](https://images.collectingcars.com/069884/DSC06331.jpg) | Two windows, 20 keys, separate horn button, curled lead and a two-knob roof unit |
| Tunnel | [Selector](https://images.collectingcars.com/069884/DSC06240.jpg) · [Side view](https://images.collectingcars.com/069884/DSC06238.jpg) | Low cast pivot, black knob, exposed linkage, handbrake and pipes |
| Seats and side bars | [Seats](https://images.collectingcars.com/069884/DSC06245.jpg) · [Shoulder wings](https://images.collectingcars.com/069884/DSC06321.jpg) · [Harness](https://images.collectingcars.com/069884/DSC06246.jpg) · [Door opening](https://images.collectingcars.com/069884/DSC06247.jpg) | Black shells with harness slots, gold stitching, red belts, yellow tabs, white door bars and padded roof rails |
| Doors | [Catch](https://images.collectingcars.com/069884/DSC06337.jpg) · [Door panel](https://images.collectingcars.com/069884/DSC06338.jpg) | Black cards, release cables, top fasteners and latches |

## Working controls and checks

The wheel, lever, handbrake, pedals and harnesses move with the crew. The dashboard shows engine speed, oil pressure, coolant temperature, oil temperature and fuel level. The trip readouts use stage distance in kilometres and road speed in km/h. As on the Tasman, the tank shows three quarters when the simulation supplies no fuel fraction. The toggles, relays, keypad and intercom are visual fittings. The driving specifications and handling are unchanged.

The high and very low detail checks exercise the controls, both ends and intermediate points of the needle sweeps, day and night meshes and 32 road angles per configuration. The shell and glazing still share 280 boundary edges. The steering, shifting, brake and pedal bones all moved in the browser test.

| Detail | Lighting | Visible road triangles |
|---|---|---:|
| High | Day | 4,289–4,597 |
| High | Night | 4,377–4,597 |
| Very low | Day | 3,999–4,596 |
| Very low | Night | 4,071–4,598 |
