// ==== ROUND 63: THE SINGLE-SEATER IN THE WORKSHOP ====
// The Ballista as a body the Workshop builds on, with parts of its own (FM63_KEYS): what a build of it weighs and where
// (fm63Parts), what its parts make of its aerodynamics (fm63Aero), tyres, suspension, brakes and size (fm63Apply), how it
// is drawn (S.fm, for fm62BuildRig; fm63Design), the classes it can be made into in one step (FM63_CLS) and its tabs
// in the Workshop (fm63Tab, fm63After). The Workshop's own engine, exhaust, gearbox and tyre-design parts work on it as
// on any body, and so do its drive (rear, front or all four wheels) and gearbox; its panels, cage, body kit, lamps and
// interior are its own and are not offered. Nothing here holds a build to any class's rules: any part goes with any other.
// the first car's own build beyond what cuStockBuild reads from its figures: the parts of a Grand Prix engine of 1996
const FM63_STOCK0 = { tech: '90s', exh: 'open', fly: 'light', itb: 1, feed: 'port', block: 'alloy', crank: 'auto', vang: 72, hdr: 'equal', xover: 'none', tail: 2, cat: 'none', res: 0, muff: 'none', vgear: 'finger', lifter: 'solid',
  valves: 4, camdrv: 'gear', acc: 'race', bal: 0, filter: 'stack', bonnet: 'steel', boot: 'steel', doors: 'steel', cage: 'full', glass: 'plastic', trim: 'stripped', spare: 0, guard: 'full', flaps: 0, bumpF: 1, bumpR: 1, roof: 'base' };
// what a build of it may not change (the Workshop's parts made for closed cars): put back as the first car has them
const FM63_FIXED = ['pos', 'mount', 'susp', 'brakes', 'tyreF', 'tyreR', 'track', 'bonnet', 'bumpF', 'bumpR', 'boot', 'doors', 'cage', 'glass', 'trim', 'spare', 'guard', 'flaps', 'aero', 'roof'];
function fm63Clean(B, D) {
  for (const k of FM63_FIXED) B[k] = D[k];
  Object.assign(B, CU35_DEF, CU36_DEF, CU40_DEF, CU43_DEF); B.look = '';
  if (!ty61Parse(B.tyd)) B.tyd = D.tyd;
  if (B.eng) B.gp = 0; // (a famous engine is built as its maker built it)
}
// a design's tyre for the builder (m), and what a wheel with its tyre weighs (kg): the tyre by its width and height,
// the wheel by how it is made (TY61_WHL: a 15 by 7 inch wheel's weight) and its size
const fm63Dim = d => ({ D: (d.rim * 25.4 + 2 * d.AR / 100 * d.W) / 1000, W: d.W / 1000, rw: d.rw * 0.0254, rimR: d.rim * 0.0127, whl: d.whl });
const fm63WheelKg = d => 2 + 3.7e-5 * d.W * (d.rim * 25.4 + 2 * d.AR / 100 * d.W) + ((TY61_WHL[d.whl] || {}).c || 9) * (d.rim / 15) * Math.pow(d.rw / 7, 0.8);
const fm63Tyd = B => ty61Parse(B.tyd) || ty61Parse(FM62.tyd);
// Its own parts' weights and places (kg; z from the front axle, y up from the road), for cuParts: the wings, the floor
// (a stepped floor with its plank the heaviest), the barge boards, the sidepods with their ducts, the engine cover, the
// frame (against the carbon tub: an aluminium one or a frame of steel tubes heavier; 13 kg for each metre of wheelbase
// more or less), the four wheels and tyres, the brakes, and what the running gear's kind adds or saves (est.)
function fm63Parts(B) {
  const wb = B.fmWb / 100, P = [], add = (k, m, z, y) => { if (m) P.push({ k, m, z, y, own: 0 }); }, D = fm63Tyd(B);
  add('fwing', { gp: 9, f3000: 7.5, f3: 5, none: 0 }[B.fmFW] * B.fmFWs / 140, 0.7, 0.15); add('rwing', { gp: 11, f3000: 9.5, f3: 6.5, none: 0 }[B.fmRW] * (0.5 + 0.5 * B.fmRWs / 100) * (0.6 + 0.4 * B.fmRWh / 845), -wb - 0.32, B.fmRWh / 1000 - 0.2);
  add('floor', { step: 17, flat: 14, plain: 7, tunnel: 19 }[B.fmFloor], -wb * 0.6, 0.07); add('barge', B.fmBarge ? 1.6 : 0, -0.8, 0.2); add('pods', B.fmPods === 'full' ? 15 : 2.5, -1.9, 0.33);
  add('cover', { airbox: 7, low: 4, none: 0 }[B.fmCover], -wb + 0.5, 0.6); add('frame', { carbon: 0, alloy: 12, steel: 24 }[B.fmFrame] + 13 * (wb - 2.95), -1.3, 0.3);
  add('wheelsF', 2 * fm63WheelKg(D[0]), 0, fm63Dim(D[0]).D / 2); add('wheelsR', 2 * fm63WheelKg(D[1]), -wb, fm63Dim(D[1]).D / 2);
  add('brakes', { carbon: 14, iron: 23, drum: 19 }[B.fmBrk], -wb / 2, 0.3); add('gear', { pushrod: 0, outboard: -2, beam: 9 }[B.fmSusp], -wb / 2, 0.3);
  return P;
}
// Its aerodynamics from its parts: [drag area, downforce area, the front axle's share]. The bare tub and driver; the
// four open wheels (most of a single-seater's drag: by their frontal area); sidepods, or radiators in the open; the
// engine under a cover or in the open; coil-overs or a beam axle in the airstream; the floor (a stepped floor with its
// diffuser, a flat one with a diffuser - more downforce: why the step was brought in - or a plain flat floor, which
// makes little; by its length); barge boards helping a floor with a diffuser; each wing by its kind, its flap's angle
// (7% of its downforce a step, the drag that goes with lift rising as its square), its span, the rear wing's height,
// and where it stands along the car; a ground-effect floor's tunnels and skirts, which make more than both wings.
// With every part as the first car's, its own figures (which these add up to).
// A floor works by how close it runs to the road: as built up to 30 mm of ride height over the lowest (mean of front
// and rear), then less - a fifth of it left 80 mm higher; a ground-effect floor, whose skirts no longer reach the road,
// loses it twice as fast (est.)
function fm63Aero(B, S0) {
  const wb = B.fmWb / 100, D = fm63Tyd(B), tF = fm63Dim(D[0]), tR = fm63Dim(D[1]);
  let cd = 0.195 + 0.48 * 2 * (tF.W * tF.D + tR.W * tR.D) / 0.8757, cl = -0.10, fr = -0.05;
  cd += (B.fmPods === 'full' ? 0.06 : 0.02) + { airbox: 0.01, low: 0.02, none: 0.05 }[B.fmCover] + { pushrod: 0, outboard: 0.02, beam: 0.03 }[B.fmSusp];
  const FL = { step: [0.03, 1.05, 0.348], flat: [0.03, 1.25, 0.37], plain: [0.015, 0.25, 0.45], tunnel: [0.045, 2.5, 0.42] }[B.fmFloor], rh = (B.fmRhF + B.fmRhR) / 2, kf = wb / 2.95 * (B.fmFloor === 'tunnel' ? clamp(1 - (rh - 30) / 60, 0.15, 1) : clamp(1 - (rh - 30) / 100, 0.2, 1)); cd += FL[0]; cl += FL[1] * kf; fr += FL[1] * kf * FL[2];
  if (B.fmBarge && B.fmFloor !== 'plain') { cd += 0.005; cl += 0.05; fr += 0.03; }
  const wing = (T, a, u, sz) => { if (!T) return; const k = Math.max(0.2, 1 + 0.07 * a), c = T[0] * k * sz; cl += c; fr += c * (1 + u / wb); cd += T[1] * sz * (0.35 + 0.65 * k * k); };
  // (a wing's lift and drag with its span; a rear wing stood higher works in cleaner air: a quarter more for each metre)
  wing({ gp: [0.95, 0.10], f3000: [0.78, 0.085], f3: [0.55, 0.055] }[B.fmFW], B.fmFWa, 0.69, B.fmFWs / 140);
  wing({ gp: [1.45, 0.24], f3000: [1.15, 0.185], f3: [0.75, 0.125] }[B.fmRW], B.fmRWa, -wb - 0.32, B.fmRWs / 100 * clamp(1 + 0.25 * (B.fmRWh - 845) / 1000, 0.85, 1.15));
  return [cuR3(cd), cuR3(cl), cuR3(Math.abs(cl) > 0.02 ? clamp(fr / cl, -1, 2) : 0.5)];
}
// The build's own parts onto the car the physics drives (cuSpec: once before its gearing is worked out, which needs its
// drag and wheels, and again at the end - late - when the suspension it is given is the build's own): its wheelbase,
// tracks and size; its tyres, each axle's as designed, with wheels' and unsprung weights to match and warmers only for
// rubber that works hot; its aerodynamics; its springs (travel and droop from how far they settle under the car), ride
// heights, the running gear's kind - a beam axle's trailing arms hold the front wheels upright to the body (they lean
// with it) with the roll centre on the ground; swing axles tuck the rear wheels under as they droop and carry the roll
// centre high, at the axles' pivots, so the tail jacks up in a bend - and its brakes: carbon discs, iron discs with a
// third less bite that fade sooner, or drums. A Grand Prix engine's friction as the first car's.
function fm63Apply(S, B, S0, late) {
  const wb = B.fmWb / 100, D = fm63Tyd(B), tF = fm63Dim(D[0]), tR = fm63Dim(D[1]), K0 = cuBare(S0).B, own = (...ks) => ks.every(k => B[k] === K0[k]);
  S.wb = wb; S.track = [B.fmTrF / 1000, B.fmTrR / 1000]; S.width = cuR3(Math.max(S.track[0] + tF.W, S.track[1] + tR.W)); S.len = cuR3((S0.len || 4.45) - (2.95 - wb));
  { const k = ty61Reg(D), X = TYRE_C[k]; S.tyDesign = D; S.tyreSet = { all: k }; delete S.rimD; delete S.rimK;
    const R = X && X.shs ? [X.shs[0].R0, X.shs[1].R0] : [tF.D / 2, tR.D / 2]; S.tyRref = R;
    if (own('tyd')) { S.tyres = S0.tyres.slice(); S.tyreSize = S0.tyreSize.slice(); S.wheel = Object.assign({}, S0.wheel); S.rollR = S0.rollR; }
    else { const mk = (fm63WheelKg(D[0]) + fm63WheelKg(D[1])) / 2, m0 = 19.1, Rm = (R[0] + R[1]) / 2, Wm = (D[0].W + D[1].W) / 2;
      S.tyres = [D[0].W, D[1].W]; S.tyreSize = [ty61Dim(D[0]), ty61Dim(D[1])];
      S.wheel = Object.assign({}, S0.wheel, { R: cuR3(Rm), I: cuR3(S0.wheel.I * mk * Rm * Rm / (m0 * 0.327 * 0.327)), mu: cuR3(S0.wheel.mu - m0 + mk + ({ carbon: 0, iron: 2.2, drum: 1.2 }[B.fmBrk] || 0)), kt: Math.round(S0.wheel.kt * clamp(Wm / 335, 0.45, 1.1)), Fz0: Math.round(5 * S.mass) });
      S.rollR = cuR3(Rm * 0.997); }
    const hot = ((TY61_RUB[D[0].rub] || {}).Topt || 0) >= 80; if (hot) S.blanket = S0.blanket || 80; else delete S.blanket; }
  S.aero = own('fmFW', 'fmFWa', 'fmFWs', 'fmRW', 'fmRWa', 'fmRWs', 'fmRWh', 'fmFloor', 'fmBarge', 'fmPods', 'fmCover', 'fmWb', 'fmSusp', 'fmRhF', 'fmRhR', 'tyd') ? S0.aero.slice() : fm63Aero(B, S0);
  if (B.gp === 1) S.fricL = cuR3(B.litres * 1.3 / 3);
  S.rh0 = [B.fmRhF, B.fmRhR];
  if (late) { const p = S.susp, f = B.fmHz / 10, st = 9.81 / (39.478 * f * f);
    if (!own('fmHz')) { p.fF = f; p.fR = cuR3(f * 1.06); p.travel = cuR3(0.03 + st); p.droop = cuR3(0.02 + st); p.arbF = cuR3((S0.susp.arbF || 0.3) * f / 5); p.arbR = cuR3((S0.susp.arbR || 0.15) * f / 5); }
    p.hcg = cuR3(p.hcg + ((B.fmRhF + B.fmRhR) - (K0.fmRhF + K0.fmRhR)) / 2000);
    if (B.fmSusp === 'beam') { Object.assign(p, { gainF: 0, rcF: 0, rcMigF: 0, antiDive: 0, camF: -0.5, gainR: -60, rcR: 0.3, rcMigR: 2, antiSquat: 0.1, camR: -2.5, toeGainR: 4 }); S.suspT = ['trailing', 'swing']; }
    else S.suspT = ['wishbone', 'wishbone'];
    if (!own('fmBrk')) { const Q = { carbon: [4.5, 2.6], iron: [3.0, 1.4], drum: [1.5, 0.6] }[B.fmBrk]; p.brake = Q[0]; S.brkC = Q[1]; } }
  S.fm = { fw: B.fmFW, fwa: B.fmFWa, fws: B.fmFWs / 100, rw: B.fmRW, rwa: B.fmRWa, rws: B.fmRWs / 100, rwh: B.fmRWh / 1000, name: B.name, drive: B.drive, floor: B.fmFloor, barge: B.fmBarge, pods: B.fmPods, cover: B.fmCover, wb, trF: S.track[0], trR: S.track[1], susp: B.fmSusp, brk: B.fmBrk, dash: B.fmDash,
    lever: B.box === 'H' ? 'H' : B.box === 'seq' ? 'seq' : B.box === 'paddle' ? 'paddle' : 'auto', tyF: tF, tyR: tR, red: S.redline,
    eng: { layout: B.layout === 'w' ? 'vee' : B.layout === 'rotary' ? 'inline' : B.layout, cyl: B.cyl, len: cuEngineMass(B).len, air: B.cool === 'air', tails: B.tail === 2 ? 2 : 1 } };
}
// its look for the factory (cuDesign): the first car's design in the build's colours, with its tracks, tyres' widths
// and the box it strikes things with at its own wheelbase and width
function fm63Design(S, B, S0, D0) {
  const D = JSON.parse(JSON.stringify(D0)), wb = S.wb, M = fm63M(wb), H = D0.hullBox || {};
  D.name = S.name; D.layout = S.engine + ', ' + S.drive.charAt(0).toLowerCase() + S.drive.slice(1); D.track = S.track.slice();
  D.livery = Object.assign({}, D0.livery || {}, { base: B.c1, band: B.c2, pin: B.c3, roof: B.c1, hood: B.c1 });
  D.tyreHalf = [S.fm.tyF.W / 2, S.fm.tyR.W / 2]; D.rimR = +((S.fm.tyF.rimR + S.fm.tyR.rimR) / 2).toFixed(4);
  D.hullBox = Object.assign({}, H, { zf: 0.985 + wb / 2, zr: -wb / 2 - 0.5, hw: S.width / 2, rzf: -1.46 + wb / 2, rzr: M(-2.6) + wb / 2 });
  return D;
}
// ---- the classes it can be made into in one step ----
// Each a set of the build's choices, from published figures where there are any (see the write-up) and est. otherwise.
// (Formula 3's restrictor is 26 mm; the game's engine, choked harder by a restrictor than a real one, makes that
// class's 210 hp or so through 31 mm.)
// The engine's rev limit is set to the class's (red). tyd: its tyres as round 61's designs.
const FM63_ENG0 = { drive: 'RWD', fuel: 'petrol', asp: 'na', tsize: 'medium', tkind: 'single', tseq: 0, boost: 1, als: 0, restr: 0, vvt: 'none', vlift: 'none', vsw: 0, vim: 0, crank: 'auto', vang: 0, bal: 0, cat: 'none', res: 0, lifter: 'solid', eng: '', gp: 0, cool: 'water', xover: 'none' };
const FM63_CLS = [
  ['gp', 'Grand Prix, 1996', 'As first built: a 3-litre V10, wings, a stepped floor, paddles.', null],
  ['f3000', 'Formula 3000', 'A 3-litre V8 held to 9,000 rpm, simpler wings over a flat floor, a five-speed sequential lever, iron brakes.', {
    layout: 'vee', cyl: 8, litres: 2.997, cams: 'twin', tech: '90s', tune: 'race', itb: 1, feed: 'port', block: 'alloy', crank: 'flat', vang: 90, hdr: 'equal', tail: 2, muff: 'none', vgear: 'bucket', valves: 4, camdrv: 'gear', acc: 'race', filter: 'stack', fly: 'light', gp: 2, red: 9000,
    box: 'seq', gears: 5, spread: 'close', gearing: 'medium', rdiff: 'plate', fmFW: 'f3000', fmFWa: 0, fmFWs: 140, fmRW: 'f3000', fmRWa: 0, fmRWs: 100, fmRWh: 800, fmFloor: 'flat', fmBarge: 0, fmPods: 'full', fmCover: 'airbox', fmWb: 280, fmTrF: 1708, fmTrR: 1594,
    fmSusp: 'pushrod', fmHz: 42, fmRhF: 15, fmRhR: 28, fmBrk: 'iron', fmDash: 'lcd', fmFrame: 'carbon', ballast: 0, tyd: '1|race,250,57,13,10,slick,3.5,slkM,forged|race,340,44,13,13,slick,3.5,slkM,forged' }],
  ['f3', 'Formula 3', 'A 2-litre four breathing through an air restrictor, small wings, a flat floor, a five-speed gate.', {
    layout: 'inline', cyl: 4, litres: 1.998, cams: 'twin', tech: '90s', tune: 'race', restr: 31, itb: 0, feed: 'port', block: 'iron', hdr: 'tri', tail: 1, muff: 'straight', vgear: 'bucket', valves: 4, camdrv: 'belt', acc: 'race', filter: 'box', fly: 'light', red: 7000,
    box: 'H', gears: 5, spread: 'close', gearing: 'medium', rdiff: 'plate', fmFW: 'f3', fmFWa: 0, fmFWs: 128, fmRW: 'f3', fmRWa: 0, fmRWs: 90, fmRWh: 740, fmFloor: 'flat', fmBarge: 0, fmPods: 'full', fmCover: 'low', fmWb: 260, fmTrF: 1500, fmTrR: 1430,
    fmSusp: 'pushrod', fmHz: 34, fmRhF: 18, fmRhR: 30, fmBrk: 'iron', fmDash: 'dials', fmFrame: 'carbon', ballast: 0, tyd: '1|race,200,50,13,9,slick,3.5,slkM,forged|race,240,45,13,10.5,slick,3.5,slkM,forged' }],
  ['ff', 'Formula Ford 1600', 'A 1.6-litre pushrod four on a carburettor in a frame of steel tubes: no wings, treaded tyres, a four-speed gate, an open differential.', {
    layout: 'inline', cyl: 4, litres: 1.598, cams: 'pushrod', tech: '70s', tune: 'sport', itb: 0, feed: 'carb', block: 'iron', hdr: 'tri', tail: 1, muff: 'straight', vgear: 'pushrod', valves: 2, camdrv: 'chain', acc: 'basic', filter: 'cone', fly: 'standard', red: 6800,
    box: 'H', gears: 4, spread: 'close', gearing: 'medium', rdiff: 'open', fmFW: 'none', fmFWa: 0, fmRW: 'none', fmRWa: 0, fmFloor: 'plain', fmBarge: 0, fmPods: 'none', fmCover: 'none', fmWb: 255, fmTrF: 1450, fmTrR: 1430,
    fmSusp: 'outboard', fmHz: 24, fmRhF: 40, fmRhR: 50, fmBrk: 'iron', fmDash: 'dials', fmFrame: 'steel', ballast: 0, tyd: '1|xply,150,68,13,5.5,gslick,5,semi,cast|xply,185,62,13,7,gslick,5,semi,cast' }],
  ['vee', 'Formula Vee 1200', 'A 1.2-litre air-cooled flat four with a saloon car’s beam axle, swing axles, drum brakes and narrow 15-inch wheels.', {
    layout: 'flat', cyl: 4, litres: 1.192, cams: 'pushrod', tech: '70s', tune: 'road', itb: 0, feed: 'carb', block: 'alloy', hdr: 'cast', xover: 'y', tail: 1, muff: 'straight', vgear: 'pushrod', valves: 2, camdrv: 'gear', acc: 'basic', filter: 'cone', fly: 'standard', cool: 'air', red: 6500,
    box: 'H', gears: 4, spread: 'medium', gearing: 'medium', rdiff: 'open', fmFW: 'none', fmFWa: 0, fmRW: 'none', fmRWa: 0, fmFloor: 'plain', fmBarge: 0, fmPods: 'none', fmCover: 'none', fmWb: 255, fmTrF: 1384, fmTrR: 1308,
    fmSusp: 'beam', fmHz: 20, fmRhF: 60, fmRhR: 70, fmBrk: 'drum', fmDash: 'dials', fmFrame: 'steel', ballast: 0, tyd: '1|xply,145,90,15,4.5,road,8,race60,steel|xply,145,90,15,4.5,road,8,race60,steel' }]
];
// the build B made a car of class k: every choice of the class's set, the rest (name, number, colours) kept
function fm63Class(B, k) {
  const C = FM63_CLS.find(c => c[0] === k), S0 = cuBody(B.body); if (!C || !S0) return B; const D = cuStockBuild(S0), keep = { name: B.name, num: B.num, c1: B.c1, c2: B.c2, c3: B.c3 };
  if (!C[3]) return cuClean(Object.assign(D, keep)) || B;
  const N = Object.assign({}, D, FM63_ENG0, C[3], keep, { rev: 0 }); delete N.red;
  N.rev = clamp(Math.round((C[3].red - cuEngine(N).red0) / 50) * 50, -2500, 1500);
  return cuClean(N) || B;
}
const fm63Is = (B, k) => { const N = fm63Class(B, k); return !!N && cuCode(N) === cuCode(B); };
// ---- its tabs in the Workshop ----
const FM63_HIDE = new Set(['exhaust', 'parts', 'wheels', 'lights', 'cabin', 'style']);
const FM63_W = { wing: [['gp', 'Grand Prix'], ['f3000', 'F3000'], ['f3', 'F3'], ['none', 'None']], fmFloor: [['step', 'Stepped'], ['flat', 'Flat, diffuser'], ['plain', 'Flat, plain'], ['tunnel', 'Ground effect']], fmPods: [['full', 'Sidepods'], ['none', 'None']],
  fmCover: [['airbox', 'Airbox'], ['low', 'Low'], ['none', 'None']], fmSusp: [['pushrod', 'Push-rods'], ['outboard', 'Outboard springs'], ['beam', 'Beam and swing axles']], fmBrk: [['carbon', 'Carbon discs'], ['iron', 'Iron discs'], ['drum', 'Drums']],
  fmDash: [['lcd', 'Display'], ['dials', 'Dials']], fmFrame: [['carbon', 'Carbon tub'], ['alloy', 'Aluminium tub'], ['steel', 'Steel tubes']] };
// the tabs a single-seater's build has (the rest hidden), the one open moved to Body if it is one of those
function fm63Tabs(W) {
  if (!W.el || W.mode === 'looks') return; const S0 = cuBody(W.B.body), f = !!(S0 && S0.formula);
  for (const b of W.el.querySelectorAll('.wsTabs button')) b.hidden = f && FM63_HIDE.has(b.id.replace('wsTab_', ''));
  if (f && FM63_HIDE.has(W.tab)) { W.tab = 'body'; for (const b of W.el.querySelectorAll('.wsTabs button')) { const on = b.id === 'wsTab_body'; b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; } }
}
// a tab of its own drawn (true: the Workshop draws nothing more), or what comes before the Workshop's own rows
function fm63Tab(W, tab, add, B, S, S0) {
  const X = FM63_W, WW = WS_WORDS, seg = (k, label, opts) => W.seg(k, opts || X[k] || WW[k], label), on = [[1, 'On'], [0, 'Off']];
  if (tab === 'body') {
    add(W.sec('Class'), el('p', { class: 'small', text: 'A place to start: each makes it a car of that class in one step. Then build what you like: no rule holds you to a class, and any part goes with any other.' }),
      el('div', { class: 'wsBodies fm63Cls' }, ...FM63_CLS.map(([k, t, note]) => el('button', { type: 'button', class: 'wsBodyBtn', style: 'display:block', 'aria-pressed': fm63Is(B, k) ? 'true' : 'false', onclick: () => { W.B = fm63Class(W.B, k); W.apply(); W.body(); W.head(); } }, el('b', { text: t, style: 'display:block;white-space:normal' }), el('small', { text: note, style: 'display:block' })))));
    return false; }
  if (tab === 'aero') {
    const flap = v => v === 0 ? 'middle setting' : (v > 0 ? '+' : '−') + Math.abs(v), q = 0.5 * 1.2 * Math.pow(150 / 3.6, 2), dn = S.aero[1] * q / 9.81;
    add(W.sec('Wings'), W.row('Front wing', seg('fmFW', 'Front wing', X.wing), { gp: 'Main plane and flaps between tall endplates', f3000: 'Two planes, lower endplates', f3: 'A smaller, narrower wing', none: 'None: nothing holds the nose down at speed' }[B.fmFW]),
      B.fmFW !== 'none' ? W.row('Front flap', W.slider('fmFWa', -10, 10, 1, flap, 'Front flap angle'), 'Steeper: more grip at the front, and more drag') : null,
      B.fmFW !== 'none' ? W.row('Front wing span', W.slider('fmFWs', 80, 200, 2, v => (v / 100).toFixed(2) + ' m', 'Front wing span')) : null,
      W.row('Rear wing', seg('fmRW', 'Rear wing', X.wing), { gp: 'Three planes between tall endplates', f3000: 'Two planes and a beam wing, a little lower', f3: 'Lower and narrower, no beam wing', none: 'None: the least drag, and the tail goes light at speed' }[B.fmRW]),
      B.fmRW !== 'none' ? W.row('Rear flap', W.slider('fmRWa', -10, 10, 1, flap, 'Rear flap angle'), 'Steeper: more grip at the rear, and more drag') : null,
      B.fmRW !== 'none' ? W.row('Rear wing span', W.slider('fmRWs', 60, 200, 2, v => (v / 100).toFixed(2) + ' m', 'Rear wing span')) : null,
      B.fmRW !== 'none' ? W.row('Rear wing height', W.slider('fmRWh', 500, 1400, 5, v => (v / 1000).toFixed(2) + ' m', 'Rear wing height'), 'Higher: cleaner air and a little more grip') : null,
      W.sec('Bodywork'), W.row('Floor', seg('fmFloor', 'Floor'), { step: 'Stepped 50 mm up either side of a wooden plank, with a diffuser: the 1995 rules', flat: 'Flat from nose to tail with a diffuser: the most downforce', plain: 'A flat tray with no diffuser: next to no downforce', tunnel: 'Tunnels under the sidepods, sealed by skirts that rub the road: more downforce than both wings, for little drag' }[B.fmFloor]),
      B.fmFloor !== 'plain' ? W.row('Barge boards', seg('fmBarge', 'Barge boards', on), 'Turning vanes behind the front wheels: they help the floor a little') : null,
      W.row('Sidepods', seg('fmPods', 'Sidepods'), B.fmPods === 'full' ? 'Radiators in ducts either side of the tub' : 'None: the radiators stand in the open'),
      W.row('Engine cover', seg('fmCover', 'Engine cover'), { airbox: 'Over the engine, rising to the air intake above the driver’s head', low: 'A low cover behind a roll hoop', none: 'None: the engine in the open behind a roll hoop' }[B.fmCover]),
      el('p', { class: 'small', text: dn >= 0 ? `Drag area ${S.aero[0].toFixed(2)} m². At 150 km/h: ${Math.round(Math.abs(dn))} kg of downforce, ${Math.round(clamp(S.aero[2], 0, 1) * 100)}% of it at the front.` : `Drag area ${S.aero[0].toFixed(2)} m². At 150 km/h: ${Math.round(Math.abs(dn))} kg of lift.` }));
    return true; }
  if (tab === 'chassis') {
    add(W.sec('Frame and size'), W.row('Frame', seg('fmFrame', 'Frame'), { carbon: 'A carbon fibre tub: the lightest', alloy: 'A riveted aluminium tub: 12 kg heavier', steel: 'A frame of welded steel tubes: 24 kg heavier' }[B.fmFrame]),
      W.row('Wheelbase', W.slider('fmWb', 240, 340, 5, v => (v / 100).toFixed(2) + ' m', 'Wheelbase'), 'Shorter: it turns in more quickly and is less steady at speed'),
      W.row('Front track', W.slider('fmTrF', 1200, 2000, 2, v => (v / 1000).toFixed(3) + ' m', 'Front track')), W.row('Rear track', W.slider('fmTrR', 1200, 2000, 2, v => (v / 1000).toFixed(3) + ' m', 'Rear track')),
      W.sec('Suspension and brakes'), W.row('Suspension', seg('fmSusp', 'Suspension'), { pushrod: 'Double wishbones; push-rods work springs inside the body, out of the air', outboard: 'Double wishbones; a coil spring over a damper at each corner, in the air', beam: 'A saloon car’s beam axle on trailing arms in front, swing axles behind: the tail jacks up in a bend' }[B.fmSusp]),
      W.row('Springs', W.slider('fmHz', 12, 60, 1, v => (v / 10).toFixed(1) + ' Hz', 'Spring stiffness'), 'How fast the body bounces on its springs: more is stiffer. Wings need stiff springs to hold the car up'),
      W.row('Front ride height', W.slider('fmRhF', 0, 150, 1, v => '+' + v + ' mm', 'Front ride height'), 'Higher: it clears rough ground, and the floor makes less downforce'), W.row('Rear ride height', W.slider('fmRhR', 0, 150, 1, v => '+' + v + ' mm', 'Rear ride height'), 'Over the lowest the car can run'),
      W.row('Brakes', seg('fmBrk', 'Brakes'), { carbon: 'Carbon discs: the hardest bite, and they take the heat', iron: 'Cast iron discs: a third less bite, heavier', drum: 'Drums: a third of the bite, and they fade' }[B.fmBrk]),
      W.sec('Cockpit'), W.row('Dash', seg('fmDash', 'Dash'), B.fmDash === 'lcd' ? 'A display: a bar of revs under a printed scale, shift lights, the gear, speed and water' : 'A rev counter with oil pressure and water temperature beside it'),
      W.sec('Stance and weight'), W.row('Ballast', W.slider('ballast', 0, 200, 5, v => v ? v + ' kg' : 'none', 'Ballast'), 'Bolted to the floor, low down'), B.ballast ? W.row('Ballast at', seg('bpos', 'Ballast position')) : null,
      el('p', { class: 'small', text: `Tracks ${S.track[0].toFixed(2)} and ${S.track[1].toFixed(2)} m; ride ${Math.round((S.susp.travel || 0.13) * 1000)} mm of travel.` }));
    return true; }
  return false;
}
// after the Workshop's own rows on a tab it shares: what does not apply to a single-seater taken out, its own rows added
function fm63After(W, tab, add, B, S, S0, box) {
  const WW = WS_WORDS, drop = ks => { for (const k of ks) for (const e of box.querySelectorAll(`[data-k="${k}"]`)) { const r = e.closest('.wsRow'); if (r) r.remove(); } };
  if (tab === 'engine') { drop(['pos', 'mount']); for (const h of box.querySelectorAll('.wsSec')) if (h.textContent === 'Where it sits' || h.textContent === I18N.text('Where it sits')) h.remove();
    const two = B.layout === 'vee' || B.layout === 'flat' || B.layout === 'w', seg = (k, label, opts) => W.seg(k, opts || WW[k], label);
    add(W.sec('How it is built'), W.row('Built as', seg('gp', 'How the engine is built', [[0, 'Production'], [2, 'Racing'], [1, 'Grand Prix']]), ['From a production engine: its block and head as the factory cast them', 'As a Grand Prix engine of the 1990s: a very short stroke, air-sprung valves, the lightest parts. It revs far higher and weighs least', 'Made only for racing: a quarter lighter'][B.gp]),
      W.sec('Exhaust'), W.row('Headers', seg('hdr', 'Headers', WW.hdr.filter(q => q[0] !== 'unequal' || B.layout === 'flat'))), two ? W.row('Crossover', seg('xover', 'Crossover')) : null, W.row('Tailpipes', seg('tail', 'Tailpipes')), W.row('Silencer', seg('muff', 'Silencer'))); }
  else if (tab === 'tyres') { const r = box.querySelector('.wsRow'); if (r) r.remove(); }
  else if (tab === 'paint') drop(['roof']);
}
