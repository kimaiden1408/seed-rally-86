# Fleet impact physics · Round 289

[Compare impacts](impact-study.html) · [Drive offline](Seed-Rally-86-289-Fleet-Solo.html) · [Inspect 108 test cases](impact-audit.csv) · [Previous round](../round288/README.md)

This build continues the 54 vehicles in Round 288. Download the study and open it locally to compare four controlled loads. Drag the divider to inspect a bumper, door or roof, then choose **Frame** to see which members yielded.

![Esker KR under a front corner load](front-corner.jpg)

## Impact model

Each vehicle gets a frame based on its own front and rear axles, bulkheads, floor, body width, roof rails and engine position. The frame solves distance constraints with compliance, permanent deformation and tensile failure. The main rails and safety cell resist deformation more than the diagonal braces. The game rebuilds the equilibrium from recorded impact loads, which keeps the save format compact. The solver runs when loads change.

In realistic damage mode, the positions of contact probes and the extents used for collision checks follow the deformed structure. Steering rack and suspension pickups move with their body mounts. The wheel ends retain their suspension travel. A damaged latch reacts to the relative displacement of the hinge and striker. The exterior shell, opening panels, cockpit, retained glass and exposed powertrain follow the same displacement field with different local stiffness.

The bumper supports sample the load across their span to keep a straight beam behind the crushed cover during offset hits. Plates, borders and character strokes move as an assembly. A windscreen keeps its original triangles until a puncture. The renderer then cuts only the intersected faces and projects new vertices from their original triangle weights.

These are controlled game simulations. The material limits are engineering estimates. The damage model approximates equilibrium after an impact and does not reproduce a certified crash test. Dense decoration, moving assemblies and the four special vehicles still need separate surface and attachment reviews.

## Verification

- The standalone simulation tests cover all 54 cars, both ends of a crossmember, lateral and roof loads, permanent deformation, a restored save, independent instances, unmodified handling with damage off and repair.
- The browser run covers high detail by day and very low detail by night. It checks a moved dent, overlapping punctures on glazed cars, detachments, hinge movement, running gear, replay restoration and repair. A zero glass count is correct for the open single-seater.
- The CSV records the cumulative test sequence. The study isolates a single load per view. Node travel is the maximum simulated displacement, in millimetres. The memory column counts typed arrays, excluding browser and object overhead. The repair measurement covers surviving vertices after removing the dents. Replacing lost parts requires the normal bodywork service.
- The standalone game started and entered the cockpit with external requests disabled. The impact study passed all 32 combinations of load case, view mode and desktop or mobile layout in Chromium.

Run `npm run verify` to rebuild the compressed game and run the project tests. With Playwright and Chromium available, `node tools/impact.cjs` runs the browser checks. Pass vehicle IDs after the command to limit the run. Set `CHROMIUM_PATH` to select a local Chromium binary.
