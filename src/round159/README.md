# Build 159 · Dunlin 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Build 158](../round158/README.md) · [Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/dunlin-159/src/round159/Seed-Rally-86-159-Dunlin-Solo.html) · [Download all 19 paired views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/dunlin-159/src/round159/Seed-Rally-86-159-Dunlin-Views.html)

The Dunlin 16T is the game’s Rally2 no. 35. Its engine figures, length and axle spacing correspond to the Citroën C3 R5, later named C3 Rally2. This round uses the white customer car as the base. The Dunlin name, driver aids, tyres, gearing and suspension settings remain unchanged.

## Comparison

Open the downloaded gallery in a browser. Press **B** or use the two build buttons to switch at the same camera angle. The arrow keys step through the views. The studio cameras hide the crew to expose the cabin, while the damage tests leave both occupants in place.

| Build 158 | Build 159 |
|---|---|
| ![Front quarter, before](prev159-three.jpg) | ![Front quarter, revised](final159-three.jpg) |
| ![Side elevation, before](prev159-flank.jpg) | ![Side elevation, revised](final159-flank.jpg) |
| ![Rear quarter, before](prev159-aft.jpg) | ![Rear quarter, revised](final159-aft.jpg) |
| ![Cabin, before](prev159-office.jpg) | ![Cabin, revised](final159-office.jpg) |
| ![Driver view, before](prev159-driver.jpg) | ![Driver view, revised](final159-driver.jpg) |
| ![Bonnet open, before](prev15934-hood.jpg) | ![Bonnet open, revised](final15934-hood.jpg) |
| ![Left-front impact, before](prev15934-impact.jpg) | ![Left-front impact, revised](final15934-impact.jpg) |

## Construction

- The five-door body has shaped arches, a recessed door pressing, two handles per side, front window sliders, raised mirrors, a roof intake and a tailgate wing with two supports.
- Twin running-light strips meet the bright grille bars above the two lower headlight pods. The front bumper carries the rounded intake, mesh, splitter, towing eye and moulded corner blanks. The bonnet carries two vent banks and the pins.
- The outer rear quarters carry the ring lamps, leaving the tailgate, wing and rear bumper free to move separately. The game disconnects the high stop lamp when the tailgate is knocked loose.
- The cockpit has a column display with shift lights, colour-ringed steering wheel buttons, a flush yellow stripe, a second telemetry screen, a tunnel keypad, sequential and handbrake levers, and a perforated passenger footrest.

| Reference | Value used |
|---|---|
| Length × width | 3,996 × 1,820 mm |
| Wheelbase | 2,567 mm |
| Tarmac wheels and discs | 18 in and 355 mm |
| Gravel wheels and discs | 15 in and 300 mm |

The competition drawing and perspective photos guide the silhouette, lamp profiles, ducts, interior and panel depths. They do not establish factory CAD tolerances. The screens display game telemetry. The simulation retains its 1,614 mm track for gravel tyre clearance. Citroën lists 1,618 mm, a difference of 2 mm per side.

## Verification

| Check | Result |
|---|---|
| [Dunlin mesh and draw budget](audit159.csv) | All 40 combinations of four quality levels, five wheel configurations and day or night passed. The shell had zero boundary edges, non-manifold edges or winding conflicts. |
| Road model | 5,028–5,871 triangles and four car draw calls across 32 headings. The road limit is 6,000 triangles. |
| Close view | Up to 36,757 triangles including crew. The game switches away from the distant mesh for damage and open panels. |
| [Lamp attachment](lamp-fit159.csv) | 164 lens and glow points checked in each of 40 states. The game’s 5 mm lens offset tracked the housing through bonnet opening, two dents and repair. |
| [Damage](round159-crashes.csv) | All 28 controlled scenarios passed by day and night. These cover local strikes, latches, hinges, broken glass, debris, save restoration and repeat impacts. |
| [Fleet regression](regression159.csv) | All 140 checks passed for 32 earlier competition cars and the three refined Rally2 cars at high and very low quality in daylight and darkness. |
| Browser and packaging | Both Solo and web builds ran a stage in cockpit view. All 67 repository tests passed. The gzip and Brotli copies unpacked to the original web page byte for byte. |
| Gallery | All 19 pairs loaded, including the enlarged view, keyboard controls and mobile layout. |

These are checks of the game’s geometry and behaviour. The impact scenarios use repeatable test inputs and do not establish real crash loads.

## Drawings and photographs

- [Citroën Racing · C3 R5 specifications](https://www.media.stellantis.com/em-en/citroen-racing/press/press-kit-c3-r5)
- [Citroën Racing · Rally2 documentation](https://boutique.citroenracing.com/en/blog/documentations-citroen/3-citroen-c3-rally2)
- [Four-view competition drawing](https://www.speedactiontv.be/Getimage.aspx?d=imgnews&m=M&n=MARTENS-THOMAS-25-06L.jpeg)
- [C3 Rally2 Trophy diagrams · PDF](https://www.irishtarmac.com/wp-content/uploads/2024/01/2024-Citreon-Racing-C3-Rally2-Trophy-Regulations.pdf)
- [Order form and cockpit · PDF](https://www.globalmotorsport.cz/user/documents/upload/Citro%C3%ABn%20C3%20Rally2%20order%20form.pdf)
- [Stellantis · side profile](https://www.media.stellantis.com/cache/a/a/8/1/2/aa812c205b840fdaf1b8ab8795b2f748f4672bc4.jpeg)
- [Front three-quarter view](https://siol.net/media/img/33/18/a045c41bf0ed4d75a6b9-marko-grossi-opv-citroen-c3-rally2.jpeg)
- [Bonnet and lamps](https://c0.carsie.ie/d43864c90df075c94489ddbe4ca5ffe90389da0299d0902e3b2fb9a735f0cc7a.jpg)
- [Rear quarter and hatch](https://c0.carsie.ie/d43864c90df075c94489ddbe4ca5ffe995c3639280094df2a6b4b31c528bbe58.jpg)
- [Rear bumper and wing](https://c0.carsie.ie/d43864c90df075c94489ddbe4ca5ffe90780c07369cbfc73c625f2c06b503834.jpg)
- [Driver’s controls](https://staticv2.revistascratch.com/images/noticia/diego-ruiloba-estoy-tratando-de-construir-la-confianza_full.jpg)
- [Tunnel and passenger footrest](https://img.over-blog-kiwi.com/1/66/19/97/20180326/ob_30ddd9_dx2-5742.jpg)
