# 150 · Mesh and rendering checks

[Latest progress](https://github.com/kimaiden1408/seed-rally-86/tree/models/progress) · [Previous round · 149](https://github.com/kimaiden1408/seed-rally-86/tree/models/competition-149/src/round149) · [Website source](https://github.com/kimaiden1408/seed-rally-86/tree/models/mesh-150)

[Download build 150 Solo](https://github.com/kimaiden1408/seed-rally-86/raw/refs/heads/models/mesh-150/src/round150/Seed-Rally-86-150-Mesh-Solo.html) and open the HTML file in your browser.

[Inspect the 256 checks by car, quality and lighting](mesh-audit.csv)

The shell checks found **zero open edges, non-manifold edges or winding conflicts**. All 32 cars passed at High, Medium, Low and Very Low in daylight and at night. Each configuration was measured from 32 headings, for 8,192 road samples.

| Class | Cars | Checks | Fewest road triangles | Peak road triangles | Largest car budget | Peak road draw calls |
|---|---:|---:|---:|---:|---:|---:|
| Group B | 8 | 64 | 3,303 | 4,741 | 5,100 | 4 |
| Group A | 8 | 64 | 4,031 | 5,300 | 5,300 | 4 |
| F2 | 8 | 64 | 4,144 | 5,600 | 5,600 | 4 |
| WRC | 8 | 64 | 5,041 | 6,193 | 6,200 | 4 |

Each car has its own road limit. The table shows the largest limit in each class. The CSV lists each car’s actual limit and peak together. The separate near view retains the cockpit, crew and exterior detail, so its triangle count can exceed the road limit.

[Review the setup changes from build 149](../round149/README.md)
