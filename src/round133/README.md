# Katana 4T · Mitsubishi Lancer WRC04

Select **WRC → Katana 4T**, car **29**. Use main beam on a night stage for the four bonnet lights. The fog switch operates the two lower lamps. The daytime car has blanking covers. Use cockpit view to see the floor-mounted sequential shifter, separate hydraulic handbrake and live instruments.

[Exterior](exterior.jpg) · [Front and rear](elevations.jpg) · [Cockpit](cockpit.jpg) · [Controls and boot](controls.jpg) · [Night kit](night.jpg) · [Lighting states](lighting.jpg) · [Measurements](measurements.json)

![Katana in the same three cameras before and after the WRC04 rebuild](comparison.jpg)

## Which Lancer

The [fleet reference](../round106/reference.json) identifies the 2004 Mitsubishi Lancer WRC04. The build uses the CS2A dimensions in FIA A-5632 together with the **14/03 WR** extension effective 1 January 2004. This distinguishes car 29 from the earlier Group A Katana Evo and from the 2005 works car. The handling, engine, gearing and aero force model are unchanged.

| Measurement | Reference | Model |
|---|---:|---:|
| Body length | 4,360 mm | 4,360 mm |
| Width at the front and rear axles | 1,770 mm | 1,770 mm |
| Roof height | 1,390 mm | 1,390 mm |
| Wheelbase | 2,600 mm | 2,600 mm |
| Front and rear track | 1,550 mm | 1,550 mm |
| Front overhang | 840 mm | 840 mm |
| Rear overhang | 920 mm | 920 mm |
| Rear wing span | 1,333 mm | 1,333 mm |
| Bumper opening, upper and lower widths | 1,150.5 and 1,138 mm | 1,150.5 and 1,138 mm |
| Bumper opening height | 212 mm | 212 mm |
| Bonnet outlet span | 864 mm | 864 mm |

The previous overhangs were 761 and 999 mm. Article 209 locates both ends relative to the axles. The WRC extension sets the wider arches. The model report rounds the upper intake width to whole millimetres. The trapezoid formed by the drawing's widths and height projects to 2,425.8 cm², within 0.14% of the 2,429 cm² annotation. The red bonnet carries a divided outlet with about 745 cm² of projected area. Its inset is drawn over the continuous body shell.

## Reference views

| Reference | How it informed the mesh |
|---|---|
| [FIA A-5632 register](https://historicdb.fia.com/car/mitsubishi-lancer-cs2a) and [form, page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1601042401/homologation_form_number_5632_group_a.pdf#page=2) | Base body, axle positions and overhangs |
| [14/03 WR, pages 143 and 159–161](https://historicdb.fia.com/sites/default/files/car_attachment/1601042401/homologation_form_number_5632_group_a.pdf#page=143) | Front and rear three-quarter photos, width, detached bumper skins, arch shoulders, wing, carbon fascia and two round outlets |
| [Bonnet and aero drawings, pages 164–165](https://historicdb.fia.com/sites/default/files/car_attachment/1601042401/homologation_form_number_5632_group_a.pdf#page=164) | Bonnet top and front projections, plan and side elevations of rear wing, bumper opening and chin |
| [Cage and controls, pages 170–178](https://historicdb.fia.com/sites/default/files/car_attachment/1601042401/homologation_form_number_5632_group_a.pdf#page=170) and [pedals, page 186](https://historicdb.fia.com/sites/default/files/car_attachment/1601042401/homologation_form_number_5632_group_a.pdf#page=186) | Door bracing, sequential rod and bracket, suspended clutch, wide centre brake and tall accelerator |
| [Mitsubishi Motors 2004](https://www.mitsubishi-motors.com/en/brand/motorsports/wrc/2004/) and [JUWRA](https://www.juwra.com/mitsubishi_lancer_wrc04.html) | Competition photos, overall dimensions and mechanical specification |
| [Essen walkaround](https://www.hadel.net/autos/html/d_pkw_mitsubishi_lancer_wrc_04.php) · [Nose](https://www.hadel.net/autos/assets/images/pkw_mit_wrc04_prem_05.jpg) · [Rear](https://www.hadel.net/autos/assets/images/pkw_mit_wrc04_prem_08.jpg) · [Wing](https://www.hadel.net/autos/assets/images/pkw_mit_wrc04_prem_19.jpg) | Lamp masks, silver panels, black pulls, mirror shape, roof intake, exhaust on the right, rear arch and both wing elements |
| [AirShaper interview with the aerodynamic team](https://airshaper.com/blog/transforming-rally-car-aerodynamics) | Forward wing mounting close to the bottom of the back window |
| [2003 launch specification](https://au.motorsport.com/wrc/news/mitsubishi-unveils-new-lancer-wrc04/1106707/) | Five-speed sequential gearbox with manual actuation |

The linked photographs stay on the source sites. All comparison images here use the in-game renderer. The public drawings cover selected components. The roof and quarter contours, lamp curvature, wing sections, lower vane, console placement, switch layout and night light housings are photo-based or estimated. The red and silver finish combines the launch and competition views with the game's number 29. It omits the sponsor lettering and retains the shared WRC spare wheel and crew. This is a reconstruction, with no factory CAD or scan comparison.

## Geometry and controls

- The new shell has a distinct bonnet, front and rear doors, triangular rear glass, pressed boot face, arched shoulders, recessed pulls, side mouldings, bumper returns and a right-side outlet. The roof intake has a splitter and two feet.
- The dipped and main beams use two new faces in the existing light atlas. The rear light wraps around the body with a sloping clear lower strip. The light tests check the mirrored curvature, lens coverage and both night switches.
- The upper wing bends continuously into the uprights above a second arched blade. The radiator and return faces share opening stations on the front bumper.
- The dashboard retains a functioning LCD. The sequential lever and handbrake have separate pivots. The control test drives both gear directions, all three pedals and the hydraulic brake, then checks that both levers return to rest.

## Browser verification

| Build and graphics | Exterior triangles | Cabin triangles | Whole car triangles | Base draws | Shell boundary edges |
|---|---:|---:|---:|---:|---:|
| 132 High | 11,019 | 640 | 26,163 | 7 | 331 |
| 132 Very Low | 9,265 | 348 | 21,741 | 6 | 331 |
| 133 High | 13,482 | 1,995 | 30,687 | 7 | 132 |
| 133 Very Low | 11,278 | 1,495 | 24,535 | 6 | 130 |
| 133 High at night | 14,370 | 1,995 | 31,575 | 7 | 132 |

The whole car includes crew, wheels and running gear. The base draw count excludes light overlays. More detailed geometry increases whole-car triangles by 4,524 on High and 2,794 on Very Low. No extra base draws or atlas textures were required. The combined body and cabin exceed the historical 6,200-triangle target. The six or seven base draws also exceed the target of four. The body and glass have open boundaries. The checked meshes have no collapsed triangles, non-manifold edges or winding conflicts.

- All 30 landmark checks passed at both detail levels and on the night car. These include design targets as well as published measurements.
- All 54 cars passed the High rendering test. The other 53 matched Build 132 on exterior and authored triangle counts, rendered totals, shell audits and lamp lists. All eight WRC cars passed Very Low rendering and damage tests.
- The measured peak brake lever rotation was 0.300 rad. The shifter reached 0.133 and 0.163 rad in opposing directions. Both controls returned to rest. The two wipers swept 88° and 102° in the simulation. The wet glass and parking tests covered 140 assemblies across the fleet.
- The unit and integration suite passed all 134 tests. The standalone game completed 1,943 physics ticks over 8.09 seconds on keyboard with WebGL 2, and 1,926 over 8.02 seconds on emulated touch with WebGL 1. Neither run lost simulation time. Chromium used SwiftShader and drew 132 and 141 frames respectively. These checks cover input and browser compatibility on that renderer. They do not predict frame rates on phones.

### Reproduce

Run `npm run verify` from the project root. With the local server running and Playwright Chromium available, the following commands reproduce the browser checks.

```sh
node tools/models.cjs --software --render
LEVEL=vlow node tools/models.cjs --software --wrc --render
node tools/models.cjs --software --wrc --damage
node tools/motion.cjs --software
GALLERY_DIR=review/day node tools/models.cjs --software --wrc --car=katana_4t --render --bodywork
GALLERY_DIR=review/night node tools/models.cjs --software --wrc --car=katana_4t --render --bodywork --night
GALLERY_DIR=review/cabin node tools/models.cjs --software --wrc --car=katana_4t --render --cabin
```
