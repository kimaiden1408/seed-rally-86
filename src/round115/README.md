# Seed Rally 86 · Build 115

[![Animated retractors and articulated wipers on the Sentai GT4](Sentai-GT4.gif)](Sentai-GT4.gif)

[Rear views](Wings.jpg) · [Day](A.jpg) · [Night equipment](night.jpg) · [References](sources.json) · [Fleet measurements](measurements.json)

## Sentai GT4

Select the factory headlamps and use **Lamps** while driving. Off and position lights keep the lids down. Dipped and main beam raise both reflectors. Auto follows the existing visibility, weather and ambient light thresholds. Flash holds the lamps up long enough to light the road. A second switch input can reverse the motor during travel.

The hinge carries both buckets, their covers and their reflector housings. Lens vertices, normals, glow points and the beam origin follow it. The beam fades in during the last 30% of opening. The bumper lamps stay fixed. The game stores retractor position and beam state in the fractional part of the existing replay switch field. Multiplayer uses the light flags to drive a local motor. The preview uses live WebGL geometry and a scripted wiper cycle under fixed lighting, with glare hidden to show the hinges.

The opening and closing times of 0.36 and 0.41 seconds are animation settings. The reference material supports the equipment layout. The linkage, panel sections and timing are estimates. Custom headlamp conversions keep their own appearance.

## Wipers

The 53 enclosed models carry 107 front assemblies and 35 rear assemblies. The open-wheel Ballista V10 has no windscreen wiper. The rear blades follow the front motor request. The front wet-glass effect tracks each spindle, start angle, stop angle, inner radius and tip. Intermittent mode finishes its stroke before pausing. Washing requests three passes.

The model builder projects glass triangles into the plane of each sweep and precomputes five contact points at 33 positions. Four sections pivot at the joints. The crank, saddle and rubber use the existing body skin, and parked blades skip pose updates. The roof-hung and three-arm installations retain their individual layouts.

[Measurements](measurements.json) list the fitted rubber length, angular travel and sampled normal clearance in millimetres. The Very Low results are listed separately wherever they differ. At both levels, all 142 blades stayed within the sampled glass and 137 had a peak clearance of 10 mm or less. The largest gap was 17.8 mm on the Citroën C3 Rally2, followed by 15.4 mm on the Hyundai Coupé Kit Car. A section spanning a sharp change in glass curvature can still lift locally. These measurements describe the simulated parts and exclude flex under wind pressure.

## Group A wings

[![Rear views of all eight Group A installations](Wings.jpg)](Wings.jpg)

The links open full inspection sheets. The last three columns count exterior triangles, including wheels, glass and trim. The change compares High daytime geometry with Build 114.

| Model | Fitted parts | Front blades, mm | High | Very Low | Change |
|---|---|---:|---:|---:|---:|
| [Veloce HR](veloce_hr.jpg) | Raised roof flap, paired cheeks and pivots | 475 + 450 | 7,832 | 7,030 | +316 |
| [Sentai GT4](sentai_gt4.jpg) | Three-piece spoiler with curved shoulder extensions and two retracting headlamp buckets | 457 + 427 | 8,413 | 7,409 | +368 |
| [Acrobat 2T](acrobat_2t.jpg) | Low curved boot bridge with broad feet | 525 + 475 | 8,335 | 7,262 | +200 |
| [Katana Evo](katana_evo.jpg) | Raised adjustable-style centre plane, trailing wicker and capped endplates | 523 + 445 | 8,748 | 7,612 | +264 |
| [Bastion RS](bastion_rs.jpg) | Separate upper plane and lower shelf with a central support | 500 + 472 | 7,977 | 6,824 | +384 |
| [Kaiser 3R](kaiser_3r.jpg) | Low boot wing with swept supports and a narrow trailing strip | 500 + 475 | 8,420 | 7,292 | +154 |
| [Ronin TX](ronin_tx.jpg) | Deep hatch wing and extended side supports | 500 + 455 | 7,781 | 6,790 | +316 |
| [Hiryu 18T](hiryu_18t.jpg) | Shorter roof spoiler with tapered ends and a centre lens | 475 + 450 | 7,998 | 6,893 | +296 |

Each Group A car has its own wing sections, mounts and attachment heights. The shared wing builder also gives other compatible cars a tapered cross-section. Bespoke wings outside Group A retain their individual designs. The profiles follow the [reference list](sources.json) and [earlier bodywork research](../round114/sources.json). They represent selected configurations. Spans, section curvature, incidence and brackets are visual fits where dimensioned manufacturer drawings were unavailable. Wing adjustment is fixed in these models. This update leaves the physics coefficients unchanged.

## Browser checks

All 63 automated tests passed. The stock model checks covered 54 cars in High and Very Low and eight Group A cars with night equipment. The shell checks reported zero non-manifold edges and zero winding conflicts. The legacy inspector still flags open boundaries and its earlier triangle and draw-call targets. The stock checks enforce the per-car exterior ceilings from Build 106. The eight Group A cars each use nine measured calls on High and eight on Very Low, unchanged from Build 114. These counts exclude the lighting overlays and optional inspection geometry. Software-rendered Chromium checks geometry and behaviour. Physical-device frame rates are unmeasured.

Run `npm run verify` in the project root. With `npm start` running, use another terminal with Playwright and Chromium available. Set `CHROMIUM_PATH` for an external Chromium binary. The motion test clicks the actual Lamps control and advances the game systems under controlled weather. It checks both front and rear wipers at 17 points per blade in every sampled position.

```sh
REPORT=high.json node tools/models.cjs --render --software
LEVEL=vlow REPORT=low.json node tools/models.cjs --render --software
GALLERY_DIR=review/day node tools/models.cjs --group-a --render --software
GALLERY_DIR=review/night node tools/models.cjs --group-a --night --render --software
GALLERY_DIR=review/detail node tools/models.cjs --group-a --bodywork --render --software
REPORT=blades.json FRAMES=review/frames node tools/motion.cjs
LEVEL=vlow REPORT=blades-low.json node tools/motion.cjs
```
