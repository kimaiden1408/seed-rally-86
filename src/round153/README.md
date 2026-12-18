# 153 · Avocet 16T

[Build history](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round · Siskin 16T](https://github.com/kimaiden1408/seed-rally-86/tree/models/siskin-152/src/round152) · [First Avocet pass](https://github.com/kimaiden1408/seed-rally-86/tree/models/avocet-151/src/round151)

**Rally2 · Car 33** &nbsp; [Download Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/avocet-153/src/round153/Seed-Rally-86-153-Avocet-Solo.html) · [Download 16 comparison views](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/avocet-153/src/round153/Seed-Rally-86-153-Avocet-Views.html) · [Test results](#checks)

Open either HTML file in a browser. Select **Rally2 → Avocet 16T** if a saved choice loads another car. In the gallery, press **B** to swap builds at the same angle. The left and right arrow keys change the view.

![Avocet 16T with revised front wings, headlamps and grille](studio-three.png)

## Comparison

The headlight housings previously followed a different curve from the front panel. The painted panels, seals and working lamp faces now share one set of cross sections. Each front light has four reflector compartments above the running light.

| Build 152 | Build 153 |
|---|---|
| ![Headlamps before](before-light.png) | ![Headlamps revised](studio-light.png) |
| ![Front corner and brake duct before](before-corner.png) | ![Front corner and brake duct revised](studio-corner.png) |
| ![Side profile before](before-flank.png) | ![Side profile revised](studio-flank.png) |
| ![Rear quarters before](before-aft.png) | ![Rear quarters revised](studio-aft.png) |
| ![Hatch and valance before](before-hatch.png) | ![Hatch and valance revised](studio-hatch.png) |

The wider fender shoulders flatten above the wheel openings and turn inward behind them. The side crease, bumper corners and lower cutaways follow the green launch car. The revised hatch has a higher plate, new latches and a deeper edge around the recess. The rear bumper has tapered reflectors and a right-of-centre exhaust.

### Instruments

The upper display puts speed on the left and gear on the right. The lower panel uses separate telemetry columns around a central gear readout. These views use sample data and hide both crew members to expose the controls.

| Build 152 | Build 153 |
|---|---|
| ![Dashboard and levers before](before-office.png) | ![Dashboard and levers revised](studio-office.png) |
| ![Driver display before](before-wheel.png) | ![Driver display revised](studio-wheel.png) |
| ![Centre display before](before-instruments.png) | ![Centre display revised](studio-instruments.png) |

| Console between the seats | Rear wing and glass |
|---|---|
| ![Console with two volume strips](studio-switches.png) | ![Rear spoiler](studio-wing.png) |
| **Dipped beams** | **Braking** |
| ![Headlamps illuminated](studio-night.png) | ![Rear lamps under braking](studio-stop.png) |
| **Front elevation** | **Plan view** |
| ![Front](studio-nose.png) | ![Plan](studio-plan.png) |

![Gravel setup](studio-gravel.png)

## Checks

- [Lamp fit](lamp-depth.csv) covers 6,300 samples on the two headlights and two rear clusters at High and Very Low settings. At each point the code measures the longitudinal distance to the nearest underlying body panel. All returned 4.0 mm to one decimal place. This gap keeps the surfaces distinct in the renderer. It is a modelling choice.
- [Avocet mesh audit](mesh-audit.csv) covers four graphics levels, five wheel configurations, day and night lighting, and 32 viewing angles per configuration. The 1,280 samples used 5,205–5,969 road triangles and four draw calls. All 40 configurations passed the shell boundary, manifold and winding checks.
- [Fleet regression](regression.csv) covers 34 cars. All 136 checks passed. Both the standalone and web builds entered a stage and accelerated in cockpit view. The standalone test verified the live gear and trip distance. All 67 existing automated tests passed.

## Škoda references

The Avocet retains its original badges, number, driving physics and published dimensions of 4,108 mm length, 1,820 mm width and 2,569 mm wheelbase. The panel profiles and instrument positions are estimates based on Škoda’s illustrations and photographs. The displays use the available game telemetry. Switch markings and settings graphics are visual approximations.

- [Factory specifications](https://www.skoda-motorsport.com/en/skoda-fabia-rs-rally2/) · [Design and aero](https://www.skoda-storyboard.com/en/press-kits/skoda-fabia-rs-rally2-press-kit/design-and-aerodynamics-production-model-offers-the-perfect-basis/)
- [Front bodywork · PDF](https://cdn.skoda-storyboard.com/2022/06/FABIA_RS_Rally2_Exterior_I.pdf) · [Rear bodywork · PDF](https://cdn.skoda-storyboard.com/2022/06/FABIA_RS_Rally2_Exterior_II.pdf)
- [Front view](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/04_FabiaRS_Rally2_STUDIO-34FRONT_L-1024x724.jpg) · [Side elevation](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/03_FabiaRS_Rally2_STUDIO-SIDE-scaled.jpg) · [Rear view](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/02_FabiaRS_Rally2_STUDIO-REAR-1024x724.jpg) · [Rear quarter](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/07_FabiaRS_Rally2_STUDIO-34REAR_L-1024x724.jpg)
- [Cockpit](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/Rally2_dashboard.jpg) · [Driver display](https://skoda-motorsport.s3.amazonaws.com/com/2024/10/Rally2_steering_wheel.jpg)
