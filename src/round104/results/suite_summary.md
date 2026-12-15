| mode | setting | pixels | fps | own work ms (p50 / p90) | graphics card ms (p50) | draw calls | triangles | heap MB |
|---|---|---|---|---|---|---|---|---|
| earth_Ouninpohja_61_78_25_03 | high | 960x540 | 2.6 | 14.7 / 25.1 | 365.1 | 250 | 1,348,631 | 301 |
| earth_Ouninpohja_61_78_25_03 | vlow (30 fps) | 672x378 | 10.5 | 9.5 / 16.1 | 76.9 | 128 | 275,811 | 172 |
| earth_Paris_48_8566_2_3522 | high | 960x540 | 2.6 | 16.5 / 27.0 | 360.4 | 336 | 1,488,226 | 409 |
| earth_Paris_48_8566_2_3522 | vlow (30 fps) | 672x378 | 8.8 | 9.5 / 20.1 | 91.6 | 185 | 450,042 | 200 |
| pack_monaco | high | 960x540 | 4.0 | 11.8 / 15.8 | 238.2 | 200 | 494,345 | 217 |
| pack_monaco | vlow (30 fps) | 672x378 | 10.6 | 10.3 / 17.3 | 78.5 | 145 | 279,774 | 198 |
| pack_ouninpohja | high | 960x540 | 4.7 | 10.5 / 15.5 | 197.4 | 96 | 319,727 | 524 |
| pack_ouninpohja | vlow (30 fps) | 672x378 | 14.1 | 8.6 / 13.5 | 58.5 | 73 | 132,434 | 448 |
| pack_shuto_c1_in | high | 960x540 | 4.3 | 10.8 / 15.5 | 218.8 | 106 | 602,928 | 503 |
| pack_shuto_c1_in | vlow (30 fps) | 672x378 | 12.8 | 8.0 / 12.5 | 65.9 | 83 | 337,715 | 473 |
| seed_202 | high | 960x540 | 3.9 | 10.9 / 16.3 | 241.2 | 97 | 375,622 | 222 |
| seed_202 | vlow (30 fps) | 672x378 | 11.9 | 8.4 / 13.8 | 70.7 | 72 | 167,738 | 203 |

### earth_Ouninpohja_61_78_25_03, high
Own work by kind (ms a frame): drawing 7.50, culling 3.59, game loop 1.43, your car 1.37, interface 0.77, world 0.55, sound 0.42, effects 0.26, simulation 0.21, benchmark driver 0.13.
Largest parts: draw world 7.06, culling pools 3.58, run update (its own) 1.31, car physics 0.98, earth streaming 0.51, sim hud 0.43, sound 0.41, draw shadows 0.38.
Cost of each kind (graphics card ms saved when left out; with everything 376.4 ms; spread 8%): plants 121.7, (half the pixels) 121.5, trees far 98.5, land 88.9, car (yours) 46.3, earth roof 33.0, (the shadows’ pass) 27.6, earth road 22.4.
Driven 0.02 km; loaded in 98.6 s; long tasks 0.

### earth_Ouninpohja_61_78_25_03, vlow
Own work by kind (ms a frame): drawing 3.91, your car 2.62, game loop 1.45, culling 0.67, sound 0.47, effects 0.47, interface 0.46, simulation 0.35, world 0.17, benchmark driver 0.09.
Largest parts: draw world 3.83, car physics 2.35, run update (its own) 1.21, culling pools 0.65, sound 0.47, physics step (its own) 0.35, windscreen 0.29, hud 0.26.
Cost of each kind (graphics card ms saved when left out; with everything 75.8 ms; spread 20%): land 35.8, (half the pixels) 22.5, plants 14.7, car (yours) 8.5, trees far 4.9, earth bld 0.1, earth road -1.2, earth jun -1.3.
Driven 0.09 km; loaded in 23.1 s; long tasks 177.

### earth_Paris_48_8566_2_3522, high
Own work by kind (ms a frame): drawing 7.43, your car 2.96, interface 1.72, game loop 1.43, world 1.02, culling 0.93, benchmark driver 0.67, sound 0.49, simulation 0.39, effects 0.26.
Largest parts: draw world 6.54, car physics 2.67, run update (its own) 1.23, hud 1.23, earth streaming 0.98, culling pools 0.91, draw shadows 0.85, benchmark driver 0.67.
Cost of each kind (graphics card ms saved when left out; with everything 353.2 ms; spread 23%): (half the pixels) 111.5, earth bldW 57.0, land 49.8, car (yours) 42.2, earth paint 40.5, earth roof 32.7, earth pole 29.2, plants 10.4.
Driven 0.05 km; loaded in 51.3 s; long tasks 0.

### earth_Paris_48_8566_2_3522, vlow
Own work by kind (ms a frame): drawing 3.77, your car 3.07, game loop 1.53, interface 1.08, world 0.58, sound 0.53, culling 0.37, effects 0.27, simulation 0.25, benchmark driver 0.17.
Largest parts: draw world 3.71, car physics 2.70, run update (its own) 1.33, hud 0.81, earth streaming 0.55, sound 0.52, culling pools 0.36, physics step (its own) 0.24.
Cost of each kind (graphics card ms saved when left out; with everything 88.3 ms; spread 17%): (half the pixels) 24.9, land 17.7, plants 13.7, earth bld 12.9, earth road 12.5, car (yours) 8.5, earth jun 6.3, earth struct 2.4.
Driven 0.28 km; loaded in 33 s; long tasks 251.

### pack_monaco, high
Own work by kind (ms a frame): drawing 4.80, your car 3.01, game loop 1.30, world 1.07, interface 0.75, sound 0.59, culling 0.37, simulation 0.28, effects 0.18, benchmark driver 0.15.
Largest parts: draw world 4.08, car physics 2.66, crowd 1.07, run update (its own) 0.97, sound 0.58, draw shadows 0.47, sim hud 0.30, physics step (its own) 0.27.
Cost of each kind (graphics card ms saved when left out; with everything 235.4 ms; spread 7%): stage ground and road 125.9, (half the pixels) 91.9, car (yours) 28.4, (the shadows’ pass) 15.2, stage: batchStatic:24170 ← buildStage:24114 14.8, stage: buildStage:23721 ← rwBuild:58842 10.6, stage: inst:23271 ← flush:22941 8.0, trees far 4.5.
Driven 0.09 km; loaded in 41.7 s; long tasks 0.

### pack_monaco, vlow
Own work by kind (ms a frame): your car 3.38, drawing 3.02, game loop 1.60, world 1.21, interface 0.72, sound 0.69, culling 0.31, simulation 0.29, effects 0.28, benchmark driver 0.14.
Largest parts: car physics 3.02, draw world 2.66, run update (its own) 1.23, crowd 1.21, sound 0.69, physics step (its own) 0.28, hud 0.27, draw sky 0.26.
Cost of each kind (graphics card ms saved when left out; with everything 80.8 ms; spread 17%): stage ground and road 39.7, (half the pixels) 28.3, car (yours) 12.6, stage: SlotMesh:45123 ← buildCrowd:45332 6.6, plants 4.7, stage: buildStage:23721 ← rwBuild:58842 4.3, stage: mesh:59043 ← rwSurfaces:59059 3.1, stage: inst:23271 ← flush:22941 1.4.
Driven 0.32 km; loaded in 21.2 s; long tasks 248.

### pack_ouninpohja, high
Own work by kind (ms a frame): drawing 3.90, your car 3.00, game loop 1.39, culling 0.91, interface 0.67, sound 0.45, effects 0.41, simulation 0.28, world 0.28, benchmark driver 0.11.
Largest parts: draw world 3.12, car physics 2.60, run update (its own) 1.03, culling pools 0.71, sound 0.44, draw shadows 0.42, crowd 0.28, physics step (its own) 0.27.
Cost of each kind (graphics card ms saved when left out; with everything 203.3 ms; spread 15%): (half the pixels) 88.0, stage ground and road 72.7, plants 42.6, car (yours) 40.8, stage: build:22726 ← buildStage:24079 14.8, stage: inst:23271 ← buildStage:23906 11.2, trees far 9.3, (the shadows’ pass) 9.2.
Driven 0.1 km; loaded in 45.7 s; long tasks 0.

### pack_ouninpohja, vlow
Own work by kind (ms a frame): your car 2.79, drawing 2.54, game loop 1.49, culling 0.66, interface 0.60, sound 0.53, effects 0.35, simulation 0.33, world 0.20, benchmark driver 0.12.
Largest parts: car physics 2.46, draw world 2.17, run update (its own) 1.13, sound 0.53, culling pools 0.51, physics step (its own) 0.32, hud 0.26, draw sky 0.24.
Cost of each kind (graphics card ms saved when left out; with everything 66.1 ms; spread 20%): (half the pixels) 26.1, car (yours) 14.1, plants 13.3, stage ground and road 8.5, stage: buildStage:23727 ← rwBuild:58842 1.4, trees far 1.2, stage: build:22680 ← buildStage:23871 -0.2, stage: rwSurfaces:59035 ← rwProps:59316 -1.0.
Driven 0.38 km; loaded in 28.4 s; long tasks 240.

### pack_shuto_c1_in, high
Own work by kind (ms a frame): drawing 4.37, your car 3.31, game loop 1.20, interface 0.76, culling 0.46, sound 0.40, simulation 0.36, effects 0.20, benchmark driver 0.19, world 0.00.
Largest parts: draw world 3.64, car physics 2.99, run update (its own) 1.04, draw shadows 0.42, sound 0.40, physics step (its own) 0.35, hud 0.28, sim hud 0.26.
Cost of each kind (graphics card ms saved when left out; with everything 231.3 ms; spread 47%): stage ground and road 105.5, (half the pixels) 76.7, stage: mesh:59043 ← rwSurfaces:59059 61.8, trees far 55.5, (the shadows’ pass) 45.0, car (yours) 42.6, plants 38.1, stage: bridgeSpan:23792 ← buildStage:23830 18.6.
Driven 0.1 km; loaded in 42.5 s; long tasks 0.

### pack_shuto_c1_in, vlow
Own work by kind (ms a frame): your car 3.13, drawing 2.47, game loop 1.31, interface 0.65, sound 0.52, culling 0.32, simulation 0.23, effects 0.20, benchmark driver 0.11, world 0.01.
Largest parts: car physics 2.84, draw world 2.13, run update (its own) 1.08, sound 0.51, hud 0.28, draw sky 0.23, physics step (its own) 0.22, racing line 0.17.
Cost of each kind (graphics card ms saved when left out; with everything 74.9 ms; spread 20%): stage ground and road 32.3, (half the pixels) 23.7, car (yours) 10.6, stage: mesh:59043 ← rwSurfaces:59059 5.6, stage: mesh:59270 ← rwTunnels:59271 3.6, stage: rwPaint:8817 ← buildStage:23178 2.8, stage: rwSurfaces:59035 ← rwProps:59316 1.3, stage: batchStatic:24170 ← buildStage:24114 0.7.
Driven 0.41 km; loaded in 21.2 s; long tasks 237.

### seed_202, high
Own work by kind (ms a frame): drawing 3.48, your car 3.20, game loop 1.37, interface 0.74, culling 0.72, simulation 0.43, sound 0.42, world 0.39, effects 0.34, benchmark driver 0.26.
Largest parts: draw world 2.89, car physics 2.87, run update (its own) 1.16, culling pools 0.59, physics step (its own) 0.41, sound 0.41, crowd 0.39, draw shadows 0.29.
Cost of each kind (graphics card ms saved when left out; with everything 203.1 ms; spread 8%): (half the pixels) 93.5, stage ground and road 75.6, car (yours) 36.7, plants 36.1, (the shadows’ pass) 14.0, stage: batchStatic:24170 ← buildStage:24114 7.0, trees far 5.6, stage: inst:23271 ← flush:22941 4.6.
Driven 0.06 km; loaded in 39.6 s; long tasks 0.

### seed_202, vlow
Own work by kind (ms a frame): your car 3.11, drawing 2.35, game loop 1.50, interface 0.63, sound 0.43, world 0.42, culling 0.41, effects 0.35, simulation 0.23, benchmark driver 0.17.
Largest parts: car physics 2.82, draw world 1.94, run update (its own) 1.21, sound 0.43, crowd 0.42, culling pools 0.36, hud 0.28, draw sky 0.27.
Cost of each kind (graphics card ms saved when left out; with everything 70.4 ms; spread 20%): stage ground and road 33.3, (half the pixels) 27.0, car (yours) 13.0, plants 8.6, stage: buildStage:23182 ← setSeed:38513 -0.5, stage: batchStatic:24170 ← buildStage:24114 -1.2, stage: SlotMesh:45123 ← buildCrowd:45332 -1.8, other basic -1.9.
Driven 0.23 km; loaded in 19 s; long tasks 244.

