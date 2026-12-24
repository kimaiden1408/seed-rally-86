# Petrel M4 · Build 229

[Download Petrel Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/petrel-229/src/round229/Seed-Rally-86-229-Petrel-Solo.html) · [Download the 24-view comparison](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/petrel-229/src/round229/Petrel-M4-229.html) · [Full comparison sheet](comparison.jpg)

Open either downloaded HTML file in a browser. In the comparison, use the arrow keys to change views. **Slider** reveals the same camera angle in both builds. **Reference** opens the closest photograph online. Several inspection views hide the roof, bodywork or crew. The two side cutaways also hide the nearest door trim to show the cage.

![Petrel M4 dashboard, steering wheel, trip equipment and driver’s side cutaway in Builds 228 and 229](cockpit.jpg)

## Which 205 Turbo 16?

The model follows the works Peugeot 205 Turbo 16 Evolution 2, chassis **C209**, as photographed for [Artcurial’s 2021 sale, lot 7](https://www.artcurial.com/ventes/4058/lots/7-a). The catalogue lists the car under 1985 and describes its 1986 Swedish Rally entry, subsequent rallycross use and restoration. The museum car received the Saby and Fauchille seats and a repainted cockpit. This version follows that photographed configuration. Trim, equipment and placement could vary by crew and event.

## What changed from Build 228

| Area | Details taken from the photographs | C209 views |
|---|---|---|
| Driver’s panel | A shallow black shelf overhangs the flat panel. From left to right are the black 10,000 rpm tachometer, the small oil-pressure gauge above a red warning lamp and the white pressure dial. The lower edge opens around the column. | [Left door](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2022.jpg) · [Dashboard](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2024.jpg) · [Dial faces](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2028.jpg) |
| Steering and pedals | The smaller, lower wheel has a black rim, three pierced metal spokes, six centre fasteners and a ribbed boss. The stalks stay on the fixed column. The clutch and brake have textured plates and the accelerator has a drilled face. | [Wheel](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2026.jpg) · [Boss and stalks](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2027.jpg) · [Footwell](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2031.jpg) |
| Switches and fuses | The pump and ignition controls sit alongside three auxiliary dials, green, orange and blue rockers and three lower toggles. French legends mark the controls. Three covered fuse blocks and eight separate relay cases run across the top. | [Panel](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2030.jpg) · [Switch labels](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2029.jpg) |
| Co-driver | The Halda-style computer has two red displays, a 4 × 4 keypad and four timing keys. A separate pale display hangs below it. A silver cylinder, cables and the linkage for the tall shifter run along the tunnel beside a punched footboard. | [Right door](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2023.jpg) · [Trip equipment](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2029.jpg) |
| Buckets and harnesses | The deep-blue seats have raised shoulder wings, rolled bolsters and exposed amber shells. Red shoulder straps with yellow tabs follow the crew. The game keeps its fictional branding and crew. | [Seat fronts](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2033.jpg) · [Side and rear partition](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2034.jpg) |
| Doors and cage | The stripped white doors have shallow pockets and orange pulls. White uprights run down to floor plates. Red sleeves surround the rising door bars. The main hoop has a harness bar in front of the framed rear window. | [Door skin](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2021.jpg) · [Side bar](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2025.jpg) · [Opening](https://www.artcurial.com/item-images/FR/500/10692500_Vue%2032.jpg) |

The [Mad4Wheels Evo 2 gallery](https://www.mad4wheels.com/peugeot/205-t16-evo2-rally-1986) includes more views from the same photographic series. [Écurie’s feature](https://www.ecurie.co.uk/blog/2021/1/31/gvq67grav8k546fq1gnjnvkir2vkb3) provides additional context. The comparison contains game renders. Photographs remain on the source sites.

## Instrument readings

- Engine speed, oil pressure and coolant temperature use the car’s existing signals. The red lamp lights above 110 °C or below 1 bar of oil pressure with the engine running. These are the game’s warning thresholds.
- The white gauge shows absolute pressure. With no boost it reads 1 bar. The game’s normalized boost signal maps to 1–3 bar. The simulation does not supply manifold vacuum.
- The fuel gauges accept explicit readings. In the absence of a fuel simulation they display three-quarters full and 3 bar while running, with pressure dropping to zero when stopped. The fuel-pressure scale and these fallback readings are estimates.
- The red displays show distance in kilometres and speed in km/h. The lower display shows elapsed seconds. The switch and keypad models are visual details.

The photographs establish the layout and finishes. Dimensions, concealed cage joints, cable routes and some small markings are estimates. The eight Group B cars retain their Build 228 tuning.

## Verification

The game checks covered all six needles, the combined warning lamp, the trip displays and moving controls at both detail settings. The road mesh passed 32 headings in each of four configurations, within the 2,500–4,600 triangle budget. The upper shell retained 3,088 paired edges, including 252 shared seams, with no detached edges.

| Detail | Lighting | Visible road triangles |
|---|---|---:|
| High | Day | 3,708–4,504 |
| High | Night | 3,647–4,499 |
| Very low | Day | 3,543–4,539 |
| Very low | Night | 3,509–4,488 |
