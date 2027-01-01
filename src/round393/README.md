# Round 393 · Bastion RS

[Compare 38 views](study.html) · [Open Solo](Seed-Rally-86-393-Fleet-Solo.html) · [Round 392](../round392)

![Seat view, front direction signal and rear stop chambers](details.jpg)

Open **View car → Lights & dials** and choose **Dials**. Try the supply cut, lamp test and the individual pressure, coolant and voltage controls. Select a turn signal, then change to main beam. The upper left arrows follow the flasher and the blue lens below follows the actual high-beam circuit. The red windows on the right monitor generator voltage and oil pressure. **Lights** lets you compare the position lamp with the bumper signal and check the two sides of the rear assembly.

## Driver's view

* The [restored 1993 car](https://www.inveltcollection.com/ford-escort-rs-cosworth-gr-a/p-58/), [left door](https://www.inveltcollection.com/UserFiles/Product/Image/1648648920DSC03096.jpg?v=1794994165), [opposite door](https://www.inveltcollection.com/UserFiles/Product/Image/1648648925DSC03107.jpg?v=1794994169), [switches](https://www.inveltcollection.com/UserFiles/Product/Image/1648648922DSC03099.jpg?v=1794994166) and [fuse panel](https://www.inveltcollection.com/UserFiles/Product/Image/1648648917DSC03089.jpg?v=1794994164) show a low green LCD, two selectors and two pairs of corner windows. The previous [cockpit study](../round274) identifies the car and documents the mechanical controls.
* I measured [five visible centres](fit.csv) relative to the LCD in the left-door photo. The coordinates use a 150 × 25 mm aperture and an affine correction for the oblique view. Mean offset fell from 46.3 to 16.1 mm on that assumed scale. The wheel hides the lower left window, so its position uses the second view. The fit prioritizes visibility through the wheel. The upper left centre differs by 24 mm and the left selector by 2.8 mm. These residuals describe image alignment. Actual dimensions are uncertain.
* The LCD was unpowered in the reference. The simulated readout retains four rpm digits, three coolant digits and two pressure digits with a decimal. Display inversion at 7,000 rpm and 103 °C, the lower right symbol and alarm thresholds are estimates. The model retains original team graphics. The dashboard buttons and fuse board are physical details. Use the stand to drive the inputs.

## Exterior lighting

* The [front view](https://www.inveltcollection.com/UserFiles/Product/Image/1648648918DSC03093.jpg?v=1794994164), [upper parking light](https://www.motomobil.com/en/products/parking-lamp-complete-left-hand-only-rs-cosworth-mounted-in-front-wing-genuine-ford-61888290-2) and [amber indicator pair](https://shop.grahamgoode.com/amber-front-indicator-lamps-pair--ford-escort--sierra-cosworth-80678-p.asp) distinguish the wing position light from the lower signal. The latter now uses a continuous curved lens attached to the bumper. Its optical ribs replace separate decorative strips. The lit fog reflector clears the stamped emblem on the daytime shield. The night kit keeps the auxiliary bank.
* The [right housing](https://www.ebay.com/itm/397695573777), [left housing](https://www.ebay.com/itm/325733837136), [rear three-quarter](https://www.911assistant.com/used-cars-for-sale-detail-EN/1993-ford-escort-rs-cosworth-lux) and [second rear view](https://www.metropoleclassiccars.com/voertuigen/ford-escort-rs-cosworth/) support the socket layout. The outer reds take the two stop and position filaments. The middle reflectors remain passive. The left inner red chamber serves as the fog light on this left-hand-drive build. Its exact competition wiring is inferred. A full stop has the same rendered brightness with or without the side lights. Reverse uses the clear chamber above.

## Verification

[Builds](builds.csv) · [Readings](sweep.csv) · [Switches](signals.csv) · [Test code](sweep.js) · [Circuits](circuits.csv) · [Mounts](mounts.csv)

All six builds passed 8,118 instrument readings, including 3,072 combined switch and sender cases. Mask bits 0–3 represent turn, beam, supply ≤12 V and pressure ≤0.75 bar. Power cut is −1. Lamp test is 2,063. The lighting checks cover 480 flasher samples, 72 damage and repair scenarios and 264 local and remote comparisons. Road views used 5,006–5,294 triangles and four draw calls over 32 headings.

The [old fit](prior.js) blocked 348 samples. Moving the instrument panel 51 mm inboard and raising the steering wheel by 14 mm cleared [2,106 sampled rays](visibility.csv) from six eye positions across three detail levels, with the [wheel straight](sight.js). The centre stack and its lower tray moved 36 mm towards the passenger. All [264 sampled crew poses](crew.csv) cleared the tested fixed cabin geometry.

All 720 automated tests passed. Solo exercised the inspection controls, countdown, indicators and replay without script errors. The comparison loaded at 320, 360, 770 and 1160 CSS pixels.
