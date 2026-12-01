// ==== ROUND 63: THE SINGLE-SEATER'S OWN PARTS (the build's keys) ====
// A build on the single-seater's body carries these besides the Workshop's own (only such a build does: any other
// body's builds, and their codes, are as they were). Its wings by kind (gp: the first car's; f3000; f3; none), their
// flaps' angles (steps either side of the middle setting), their spans (cm) and how high the rear one stands (mm); its
// floor (step: the stepped floor with its plank and diffuser; flat: a flat floor with a diffuser; plain: a flat floor
// alone; tunnel: a ground-effect floor, tunnels under the sidepods sealed by skirts), barge boards, sidepods and engine cover; its
// wheelbase (cm) and tracks (mm); its running gear (pushrod: double wishbones with push-rods to springs inside the body;
// outboard: the same wishbones with a coil spring over a damper at each corner, in the airstream; beam: a beam axle on
// trailing arms at the front and swing axles at the back, as a Formula Vee car's), its springs (the body's bounce on
// them, tenths of a hertz, at the front; the rear's a little quicker), its ride heights (mm over the lowest setting),
// its brakes (carbon discs, iron discs, drums), its dash (lcd: the display; dials), its frame (a carbon tub, an
// aluminium one, a frame of steel tubes) and gp, how its engine is built: 0 - from a production engine, as the Workshop's
// engines are; 2 - made only for racing, a quarter lighter; 1 - as a Grand Prix engine of the 1990s is: a very short
// stroke, pneumatic valve springs, the lightest parts, revving far past what any other engine here may.
const FM63_KEYS = [['fmFW', ['gp', 'f3000', 'f3', 'none']], ['fmFWa', [-10, 10, 1]], ['fmRW', ['gp', 'f3000', 'f3', 'none']], ['fmRWa', [-10, 10, 1]], ['fmFloor', ['step', 'flat', 'plain', 'tunnel']], ['fmBarge', [0, 1, 1]],
  ['fmPods', ['full', 'none']], ['fmCover', ['airbox', 'low', 'none']], ['fmWb', [240, 340, 5]], ['fmTrF', [1200, 2000, 2]], ['fmTrR', [1200, 2000, 2]], ['fmSusp', ['pushrod', 'outboard', 'beam']], ['fmHz', [12, 60, 1]],
  ['fmRhF', [0, 150, 1]], ['fmRhR', [0, 150, 1]], ['fmBrk', ['carbon', 'iron', 'drum']], ['fmDash', ['lcd', 'dials']], ['fmFrame', ['carbon', 'alloy', 'steel']], ['gp', [0, 2, 1]], ['fmFWs', [80, 200, 2]], ['fmRWs', [60, 200, 2]], ['fmRWh', [500, 1400, 5]]];
const FM63_DEF = { fmFW: 'gp', fmFWa: 0, fmRW: 'gp', fmRWa: 0, fmFloor: 'step', fmBarge: 1, fmPods: 'full', fmCover: 'airbox', fmWb: 295, fmTrF: 1700, fmTrR: 1618, fmSusp: 'pushrod', fmHz: 50, fmRhF: 12, fmRhR: 30,
  fmBrk: 'carbon', fmDash: 'lcd', fmFrame: 'carbon', gp: 1, fmFWs: 140, fmRWs: 100, fmRWh: 845 };
CU_KEYS.push(...FM63_KEYS);
// a Grand Prix engine's build (see CU_TUNE for what each figure is): the bore twice the stroke, its pistons as fast as a
// race engine's, its torque peaking at 78% of a red line near 17,000 rpm for a 3-litre V10 and most of it still there
// at the top; a little less pressure on its pistons than a slower race engine makes (the price of its revs)
const CU_TUNE_GP = { k: 0.93, pk: 0.78, pkT: 0.6, up: 24.5, upD: 13.6, beta: 2.0, lo: 0.6, fr: 0.9, idle: 3500, lope: 0.6, rot: 9400 };
