# Hiryu 18T · 1993 Mazda 323 GT-R Group A · Build 285

[Compare 54 exterior views](Hiryu-18T-285.html) · [Drive offline](Seed-Rally-86-285-Hiryu-Solo.html) · [Exterior sheet](comparison.jpg) · [Detail sheet](details.jpg)

This pass starts from [Build 284](../round284/README.md). The clearest changes are the lower bonnet edge, the shape of the glass and the way the rear wings taper around the lights. The No. 16 livery, cockpit, mechanical layout and driving physics carry over.

Download the comparison file and open it in a browser. Start with **Matched** for six angles based on photographs. Use **Slider** to compare both builds from the same camera, then use the arrow keys to step through the views. The link below each pair opens the reference. Only the reference links need an internet connection.

![Two competition angles, four road-car angles, side elevation and plan for builds 284 and 285](comparison.jpg)

## Exterior changes

| View | What to inspect |
|---|---|
| Side and plan | The leading edge of the bonnet sits 18 mm lower at the centre. A shallow crown runs from the windscreen into the roof. The rear wing now tapers progressively into the hatch on both sides. |
| Side windows | The front pillar follows the curved screen. The dark centre post leans back between the long door and the fixed quarter window. The painted rear pillar meets a rounded glass corner. |
| Doors and wings | The mirror housings have flatter tops and squarer ends. Check the handle recess, lock, side repeater, window seals and the channel above the glass. |
| Nose | The bonnet lip dips between the lamps. The three vents sit between reshaped creases. The two upper grilles follow the curve of the nose above the cooler and circular brake ducts. |
| Headlights | The leading corners sweep back towards the arches. The fluted H4 glass, clear strip and amber indicator follow the same contour as the surround. |
| Rear glass and spoiler | The lower edge of the glass reaches farther down the hatch. The resting wiper follows the lower seal. The thinner visor follows the roofline, with an inset high brake lamp. |
| Rear lighting | The red lens narrows towards the top in rear view while keeping its depth on the side. The clear band rounds off near the hatch seam. The centre reflector remains separate from the working lights. |

![Side window and pillar profiles, bonnet, grille, lenses, ducts, rear spoiler and bumper](details.jpg)

## Comparing the shapes

The [FIA A-5473 dimensions on page 2](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=2) set the scale. The wheelbase is 2,450 mm, with 865 mm ahead of the front axle and 765 mm behind the rear axle. Overall length is 4,080 mm. Body width at the axles is 1,690 mm in front and 1,695 mm at the rear.

The four-view drawing and homologation sketches establish the overall profile. Oblique photos help estimate the curvature between those sections. The white Group A car guides the daytime duct and cooler layout. The road-going 323 and Familia GT-R show the glass, mirror housings, door hardware and lamp details more clearly.

For each matched view, 12–17 landmarks on the car and photo were used to estimate camera position, angle, roll and focal length. Both builds use the same camera, aspect ratio and studio lighting for that view. The wheels remain straight in the renders. The two competition cars are moving, and the road cars have different tyres, suspension settings and bumper equipment. These differences are most visible around the wheel openings and lower valance.

| Matched view | Reference | Main comparison |
|---|---|---|
| Road ¾ | Auto Messe Web | Bonnet height, windscreen rake, front wing |
| Rear ¾ | Auto Messe Web | Shoulder, rear pillar, hatch slope and lens return |
| Rally | White Group A car | Bonnet vents, grille spacing and ducts |
| No. 11 | Opposite front quarter in motion | Roof, front corners and bumper |
| Head-on | Auto Messe Web | Screen outline, mirrors, lamps and grille |
| Tail | Auto Messe Web | Rear glass, lamp width and bumper recess |

The fitted landmarks differ from the photo targets by a mean of about 3–6 pixels per coordinate at 750 pixels across, depending on the view. That measures the camera fit at the chosen points. The photographs do not establish exact panel radii or production tolerances. For example, the three bonnet openings sit slightly higher in the head-on render than in the road-car photo. Their position follows the plan and side elevations.

<details>
<summary>Repeat the six camera angles in Three.js</summary>

[Camera settings](cameras.json) use metres in Hiryu’s assembled model coordinates, with the car at rest and its nose towards positive Z. Each target is one metre along the viewing direction. The settings already include the offset of the axles from the model origin.

```js
function matchedCamera(view) {
  const camera = new THREE.PerspectiveCamera(view.verticalFovDegrees, view.aspect, 0.15, 70)
  camera.position.set(...view.position)
  camera.up.set(...view.up)
  camera.lookAt(...view.target)
  return camera
}
```

Render at the listed width and height with a pixel ratio of one. Keep the original image framing when comparing the reference and render.

</details>

## Verification

- All 426 tests passed with `npm run verify`. The new checks cover rear quarter taper, glass and pillar positions, lens curvature and texture spacing.
- The shell has no boundary edges, non-manifold edges or winding conflicts across both tested detail levels, in daylight and at night.
- Each of the 32 road views used 5,290 triangles and four draw calls in all four configurations.
- The offline file loaded the stage with Hiryu selected. The cockpit camera and three wiper paths were present at countdown.

## Reference material

- [FIA homologation photographs](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=1) and [three-quarter drawings](https://historicdb.fia.com/sites/default/files/car_attachment/1731517201/homologation_form_number_5473_group_a.pdf#page=19)
- [Get Outlines four-view drawing](https://getoutlines.com/blueprints/car/mazda/mazda-323-gtr-1992.gif)
- [Tech-RacingCars Group A front quarter](https://tech-racingcars.wikidot.com/mazda-323-bg8-gtr), [No. 11 in motion](https://media-eu.invisioncic.com/m304542/monthly_2007_06/76.jpg.a87ffae1a5319e5b1e6fd1cc37aedd78.jpg), [Road & Track rally profile](https://www.roadandtrack.com/motorsports/a30984585/mazda-323-gt-r-sound/) and [Essen display car](https://commons.wikimedia.org/wiki/File:EMS_2024,_Essen_(P1032231).jpg)
- [Racecarsdirect competition car](https://racecarsdirect.com/Advert/Details/111978/mazda-323-gtx-gtr-gr-a) for the alternate duct treatment and rear view in motion
- [Auto Messe Web walkaround](https://www.automesseweb.jp/2026/09/15/1988591), [Gazoo Familia GT-R details](https://gazoo.com/ilovecars/lifestyle/ashikaga/23/11/13/familia/) and [Barn Finds high-angle photographs](https://barnfinds.com/rare-rally-special-1993-mazda-323-gtr-4wd/)
