# Indicators and hazard lamps · Round 380

[Check all 54 cars offline](study.html) · [Drive Solo](Seed-Rally-86-380-Fleet-Solo.html) · [Compare six cars](details.jpg) · [Round 379](../round379/README.md)

![The game renders the same lights off and on from six fixed cameras](details.jpg)

## Try the lights

In **View car → Lights & dials**, select a vehicle and hold **Left**, **Right** or **Both**. **Flash** operates both sides together. Set **All intact** to a damaged housing to see which chambers go dark. The single-seater has a steady rain lamp. Left and right always refer to the driver’s side of the view looking forward.

On a stage the default keys are **,** for left, **.** for right and **/** for hazards. Press the same key again to cancel. After steering into a turn, return the wheel towards centre to cancel a single signal. Hazards stay selected through steering changes. Keyboard and controller bindings are editable. On touchscreens, tap the lamp button for lights, swipe left or right for a signal, up for hazards and down for fog lamps. Both HUD styles carry matching arrows.

## Which chamber should light up?

| Vehicle | Reference and interpretation |
| --- | --- |
| Sentai GT4 | The [earlier 22-view alignment](../round344/README.md) locates the amber insert on the curved rear corner. This round lights that insert. Its boundary still needs a check against the body at the side return. |
| Mamba TC | The [front view](https://autogen.pl/cars/LancDelS4R/8.jpg) and [right side](https://rmsothebys.com/auctions/lf19/lots/r0037-1985-lancia-delta-s4-rally/) show the small signal on the wing beside the four headlamps. Select the side pictures to see the far lamp. |
| Vireo 4T | The [bulb positions](https://www.packauto.fr/tutoriels/peugeot/peugeot-206/changer-ampoule-feu-arriere) and [right rear light](https://ultimatestyling.co.uk/peugeot-206-rear-light-tail-light-drivers-side-rh-ult4012-ll) put the amber bulb high in the outer reflector. The lower clear area stays available for reversing. |
| Quintel 4T | A [labelled bulb carrier](https://forum-auto.caradisiac.com/topic/364155-xsara-probl%C3%A8me-ampoule-veilleuse-arri%C3%A8re-droit/) and a [left unit](https://classic-parts-finder.com/fr/pieces-detachees/citroen/xsara/moteur/feu-arriere-gauche-phase-1_5446) put the indicator and reversing lamps beside one another behind a single band. The separate red chambers keep their own functions. |
| Caspen 4T | The [three-door bulb diagram](https://c4owners.org/images/c4/bulbs/rear-lightc.jpg) and [rear view of the competition car](https://commons.wikimedia.org/wiki/File:Citro%C3%ABn_C4_WRC_(rear)_-_Flickr_-_Cha_gi%C3%A0_Jos%C3%A9.jpg) show the tall corner units. The turn signal sits above reverse, with the combined brake and position lamp at the bottom. |
| Siskin 16T | An [illuminated front unit](https://www.aqua-alarm.com/?pid=183760464) shows the shape of the two-colour strip. The model changes the selected side from white to amber. The source is an accessory photograph. The precise event wiring remains an assumption. |
| Limber 4x4 | The [street view](https://maily.so/sheldon/posts/w6ov21w9rk5) and [two display angles](https://www.newsdaily.kr/news/articleView.html?idxno=264123) show a round outer unit and the upper repeater on each wing. The lower circular reflector stays passive. See the [body comparison](../round378/README.md). |
| Palanquin 25D | The [rear equipment](https://www.beforward.jp/hyundai/grand-starex/bk213323/id/2709759) and [front corner](https://m.salecars.co.kr/search/detail/FB35E7D1D9F1FD482F344A60ACB32678) inform the middle amber chamber, the small front corner lamp and the repeater. |
| Ballista V10 | See the [rear photograph](https://gpcars4sale.com/wp-content/uploads/F1_Jordan_196_Barrichello_1996_klein-29-1200x800.jpg) and [rain-lamp check](../round379/README.md). The gallery can hold this lamp off or on. |

The game retains the fictional names and emblems. These references locate equipment. Production bulb carriers help identify obscured sockets but do not establish how every crew wired a particular event car. Flashing at 90 cycles a minute, steering cancellation and lamp brightness are simulation choices.

## How to check the results

Each amber lens follows its individual facets. A filament has one point glow even behind multiple curved faces. A diffused LED strip uses the lens surface. The existing meshes and shaders carry both signals. Added sockets follow the original lamp list, preserving existing housing indices. A housing failure removes all of its sources. The network packet keeps its 103-byte size. Older peers can read their existing lights. New peers and replays receive the actual on or off phase.

| Evidence | Coverage |
| --- | --- |
| [Build inventory](builds.csv) · [geometry probe](fit.js) · [previous key probe](keys.js) | 54 cars × day and night × High and Very low. All 216 builds select road visibility data and stay within their peak triangle budgets. In Round 379 ten cars had lost that match in 40 builds. The previous key is recorded for the 56 builds checked for this regression. |
| [Lens bounds](signals.csv) · [damage attachments](mounts.csv) | 228 signal-bearing housings per configuration. Coordinates in millimetres, with positive X to the driver’s left, Y up and Z forward. The original cell name identifies the source geometry, including repurposed clear cells. A zero point count denotes a surface emitter. |
| [Off and on frames](frames.csv) | Each pair uses the same camera. The table counts amber or red gains inside a projected lens bounding box. Side-view captures complement the partly hidden far-wing signals. The check measures visible change, not luminous intensity. |
| [Housing failures](failures.csv) · [browser probe](bench.js) | 1,064 isolated failures and restores across High daytime and Very low night. The probe compares face and point ownership, beam origins, mist and replay behavior. |
| [Remote output](peers.csv) · [timing](timing.csv) | 4,752 local and remote comparisons and 8,640 samples at 30 Hz. Phase values are 0 off, 1 left, 2 right and 3 both. |
| [Regression tests](../../tests/signals380.test.cjs) | 17 frame rates, steering cancellation, touch input, chamber partitions, 1,024 network patterns and 20,400 replay combinations. |

The inspection viewer fit the 18 tested screen sizes from 320 × 568 to 1920 × 1080. The external gallery includes 250 game frames. Neither check establishes performance on every device. The existing shell and glass check still reports open edges on cars 1–5 and 7–10. Those counts are retained in the build table.
