# Build 160 · Dunlin 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Build 159](../round159/README.md) · [Play offline](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/dunlin-160/src/round160/Seed-Rally-86-160-Dunlin-Solo.html) · [Download all 19 comparisons](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/dunlin-160/src/round160/Seed-Rally-86-160-Dunlin-Views.html)

The upper nose and tail now slope back toward the glass. Both rear wheel openings are clear. The white strip behind the tyre came from the rear bumper and the panel below the tail lamps crossing the liner.

## Comparison

Open the gallery in a browser and press **B** to switch between builds at the same angle. Use the arrow keys to change cameras. Views **02 and 07** show the front and rear profiles. Views **10–12** show the wheelhouses with tarmac and gravel wheels.

| Build 159 | Build 160 |
|---|---|
| ![Side elevation, before](final159-flank.jpg) | ![Side elevation, revised](final160-flank.jpg) |
| ![Nose profile, before](final159-fore.jpg) | ![Nose profile, revised](final160-fore.jpg) |
| ![Front quarter, before](final159-three.jpg) | ![Front quarter, revised](final160-three.jpg) |
| ![Rear profile, before](final159-rear.jpg) | ![Rear profile, revised](final160-rear.jpg) |
| ![Rear quarter, before](final159-aft.jpg) | ![Rear quarter, revised](final160-aft.jpg) |
| ![Left wheel opening, before](final159-side.jpg) | ![Left wheel opening, revised](final160-side.jpg) |
| ![Right wheel opening, before](final159-well.jpg) | ![Right wheel opening, revised](final160-well.jpg) |
| ![Gravel wheel, before](final159-gravelwell.jpg) | ![Gravel wheel, revised](final160-gravelwell.jpg) |

## Bodywork

- The bonnet, grille bars, running lights and headlamp housings follow the same curved front surface. The lower intake projects ahead of the lamps, with an inset grille and a splitter that turns back beneath it.
- The tailgate, lamp surrounds and rear shoulders lean toward the rear glass. The bumper wraps around the plate recess and curves inward below the black corners. Its sides now end beneath the flares, independently of the lamp shape.
- The outer lamps remain on the body when the bonnet or tailgate opens. The bumpers, wing and flaps retain their own damage attachments. A hidden panel behind the dashboard now clears the front wheel openings.
- The wheelbase, wheel sizes, handling and cockpit controls are unchanged.

The [section measurements](profile160.csv) show the outer body projection at each height from the nearest axle. At 800 mm above the model ground plane, the nose projects 660.6 mm instead of 749.6 mm. At 950 mm, rear projection falls from 584.3 mm to 521.3 mm. These figures compare the game meshes. The Citroën C3 Rally2 drawings and photographs guide the curves, and factory surface data was unavailable.

## Wheelhouse clearance

| Rear opening | Build 159 | Build 160 |
|---|---:|---:|
| Left, crossing triangles | 11 | 0 |
| Right, crossing triangles | 10 | 0 |
| Minimum radial gap at rest | −26.43 mm | 57.00 mm |
| Minimum gap at 50 mm compression | −76.37 mm | 55.83 mm |
| Minimum gap at 100 mm compression | −126.31 mm | 9.60 mm |

The [clearance report](clearance160.csv) covers both axles and both sides for four tyre options at high and very low detail. It checks the body, trim, interior and glass with the moving wheel geometry excluded. The opening check clips each triangle to the area at least 648 mm outboard of the centreline and within 381.99 mm of the axle. It tests every segment of the arch with a 0.05 mm height tolerance.

The gap calculation projects the surrounding mesh onto the wheel plane and subtracts the tyre radius from the shortest distance to its centre. A negative gap indicates overlap. These are straight-wheel checks on the undamaged model at three fixed suspension positions. The [wheelhouse check](check-wheelhouses.js) can be run in the browser console after the Solo garage loads. It reports all 32 opening checks and throws if any triangle crosses the arch.

## Verification

| Check | Result |
|---|---|
| [Dunlin mesh and draw budget](audit160.csv) | All 40 combinations of four quality levels, five wheel configurations and day or night passed. The shell had zero boundary edges, non-manifold edges or winding conflicts. |
| Road model | 4,980–5,988 triangles and four car draw calls across 32 headings. The road limit is 6,000 triangles. |
| Close view | Up to 37,907 triangles including crew. The game switches away from the distant mesh for damage and open panels. |
| [Lamp attachment](lamp-fit160.csv) | 164 lens and glow points checked in each of 40 states. The game’s 5 mm lens offset tracked the housing through bonnet opening, two dents and repair. |
| [Damage](round160-crashes.csv) | All 28 controlled scenarios passed by day and night. These cover local strikes, latches, hinges, broken glass, debris, save restoration and repeat impacts. |
| [Fleet regression](regression160.csv) | All 140 checks passed for 32 earlier competition cars and the three refined Rally2 cars at high and very low quality in daylight and darkness. |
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
