# Round 62: the Ballista V10, an open-wheeled single-seater of our own design among the special vehicles.
#  - The car as built (r62_fm.js): drawn to the published sizes of a 1996 Formula One car and to that year's rules -
#    tub and raised nose, open cockpit and driver, sidepods, engine cover and airbox, wings, stepped floor and diffuser,
#    wheels on slicks, and running gear (wishbones, push-rods, track rods, driveshafts, uprights, discs) that follows
#    the wheels; its own livery and name.
#  - Its figures among the special vehicles (CARS_SP): a 3.0-litre V10 of about 700 hp at 15,400 rpm, 600 kg with its
#    driver, six-speed paddle-shifted gearbox, plate limited slip, the year's slicks (as round 61's tyre designs: each
#    axle its own size), wings' drag and downforce; no handbrake, no lamps but a rain light; its engine's voice.
#  - Not offered as a body in the Workshop (its builder is its own, not the car kit's).
#  - Its driver the crew's own model, as every car's (crew.js): built for a driver alone (o.solo), with the car's own
#    feet (o.feet) and no handbrake (o.hb.kind 'none'); the crew of every other car built and moved as before.
#  - The lens from the driver's seat and the bonnet: a driver's own field of view, 120 degrees across, is the default now
#    (View: 'driver'); life-size (Auto, Life-size) and Your own stay in the View tab.
#  - Race Friends version 16 (a page without the car cannot draw it).
# Applied to the round 61 builds (work/site61, work/art61). Each replacement must match exactly once.
import sys, os
HERE = os.path.dirname(os.path.abspath(__file__))

def mk(s, path):
    st = {'s': s, 'n': 0}
    def rep(old, new, n=1):
        c = st['s'].count(old)
        if c != n: raise SystemExit(f'{path}: expected {n} of {old[:110]!r}, found {c}')
        st['s'] = st['s'].replace(old, new); st['n'] += 1
    return st, rep

SPEC = """  // (round 62) an open-wheeled single-seater of our own design, built to the 1996 Formula One rules and to the published
  // sizes of a car of that year: wheelbase 2.95 m, tracks 1.70 m and 1.618 m, 4.45 m long, 2.0 m wide, 0.95 m tall; 600
  // kg with its driver (the rules' least); a 3.0-litre 72-degree V10 carried as part of the chassis, about 700 hp at
  // 15,400 rpm and 345 Nm at 12,500 (the year's engines made 650-750 hp at 14,000-16,500 rpm; this one's curve est.);
  // six-speed semi-automatic gearbox shifted by paddles (about 30 ms a shift), ratios est. for a top speed near 320 km/h;
  // plate limited slip; slicks, 25.5 x 11.5-13 front and 26.0 x 15.0-13 rear (set up as round 61's designs: see ROUND
  // 62); drag area 1.12 m2 and downforce 3.4 m2 at a medium wing setting, 40% of it on the front axle (est. from the
  // period's published lift-to-drag ratios, about 2.5-3); centre of gravity 0.28 m up (est.); no handbrake (hbT 1 Nm);
  // its friction (fricL: the friction curve, made for engines turning a third as fast, scaled to give about 5.5 bar at
  // 16,000 rpm and a little over 1 bar at 6,000, as racing engines of the period were measured at: est.; its rake as set up
  // (rh0: 12 mm over the drawn car's heights at the front and 30 at the rear: about 0.35 degrees of rake, the plank 47 mm up
  // at the front and 65 at the rear at rest, so that it touches only at its top speed: est.); its tyres out of their
  // warmers at 80 C, as the year's teams ran them (blanket))
  { id: 'ballista_v10', name: 'Ballista V10', num: 54, formula: true, fuel: 'petrol', drive: 'Rear-wheel drive, plate limited slip, six-speed semi-automatic', motor: '3.0-litre V10, mid-mounted, about 700 hp',
    engine: 'Mid-mounted 72-degree V10 carried as part of the chassis, four valves a cylinder, pneumatic valve springs, naturally aspirated', litres: 2.998,
    mass: 600, wf: 0.44, wb: 2.95, track: [1.70, 1.618], yawK: 0.8, lock: 0.3, idle: 4000, redline: 16000, cyl: 10, boost: 'na', na: 1, fs: 0, lever: 'paddle', shiftUp: 0.03, shiftDown: 0.04, fricL: 1.3, rh0: [12, 30], blanket: 80,
    tq: [[3500, 150], [5000, 200], [6500, 240], [8000, 278], [9500, 310], [11000, 333], [12500, 345], [13500, 343], [14500, 336], [15400, 323], [16000, 306], [16400, 210], [16700, 60]],
    gears: [4.2, 3.15, 2.52, 2.1, 1.8, 1.577], final: 3.9, len: 4.45, width: 2.0, tyres: [292, 381], tyreSize: ['25.5 x 11.5-13', '26.0 x 15.0-13'], rollR: 0.326, aero: [1.12, 3.4, 0.4], sideA: 1.9, sideZ: -0.25,
    wheel: { R: 0.327, I: 1.2, mu: 40, kt: 260000, ct: 520, sx: 0.12, sy: 0.18, Fz0: 3000, ca: 0.9 }, tyreSet: { all: 'tS' }, hbT: 1, brkC: 2.6,
    diff: { r: { type: 'plate', pre: 60, ramp: 0.45, coast: 0.3 } }, diffType: { r: 'Plate limited slip' },
    crewEra: { era: 'modern', turns: 1.6, wheel: { r: 0.13, t: 0.019, dish: 0.02, style: 'modern', flat: true }, hub: 0.4, tilt: 0.15, helmet: ['full', 'full'], mic: [false, false], hans: false,
      seat: 'race', colors: { rim: '#1c1c1e', spoke: '#2b2c2f', wpad: '#232427', knob: '#1b1b1d', seatM: '#1d2a36', seatB: '#14171a', seatS: '#2a2b2e', belt: '#ff7a1f' } },
    susp: { fF: 5.0, fR: 5.3, travel: 0.04, droop: 0.03, arbF: 0.3, arbR: 0.15, rcF: 0.03, rcR: 0.06, camF: -3.0, camR: -1.5, gainF: -22, gainR: -18, caster: 5, kpi: 7, toeR: 0.2, ack: 0.2,
      antiDive: 0.25, antiSquat: 0.3, hcg: 0.28, bias: 0.57, brake: 4.5, Ie: 0.06, gyP: 1.1, gyR: 0.42, zB: 0.35, zR: 0.55 },
    note: 'An open-wheeled racing car of the mid-1990s: a 700 hp V10 behind the driver in a car of 600 kg, slick tyres, and wings that press it into the road the harder the faster it goes. On a smooth circuit nothing else here comes near it; on a rally stage its floor scrapes, its slicks slide on gravel, rain and snow, and it has no handbrake. Warm its tyres and brakes before you lean on them, brake hard in a straight line, and be gentle with the throttle out of slow corners, where the wings give little grip.' }"""

DESIGN = """  // (round 62) the single-seater: drawn by its own builder (fm62BuildRig: see ROUND 62), not the car kit's loft; its
  // livery, wheels (six spokes, dark: WheelViz draws them so on one's own car) and plan for what it strikes (hullBox:
  // from the middle of the wheelbase; the nose's tip to the rear wing's trailing edge, the tyres' width, the plank's
  // underside, the cockpit's sides, the roll hoop, the airbox and helmet between them)
  ballista_v10: {
    name: 'Ballista V10', layout: 'Open-wheeled single-seater, mid-mounted V10, built to the 1996 Formula One rules', formula: true, track: [1.70, 1.618], rim: ['spokes', 6, '#2a2d31'], rimR: 0.175, hubR: 0.05, tyreHalf: [0.146, 0.1905], mech: true,
    livery: { base: '#0e6b67', band: '#f2eee4', pin: '#ff7a1f', roof: '#0e6b67', hood: '#0e6b67' }, crewLivery: { base: '#0e6b67', band: '#f2eee4', pin: '#ff7a1f' },
    hullBox: { zf: 2.46, zr: -1.975, hw: 0.99, floor: 0.035, belt: 0.62, roof: 0.95, rw: 0.12, rzf: 0.015, rzr: -1.125 }
  },
"""

ENG_CFG = """  // (round 62) the single-seater's 72-degree V10: its banks firing alternately, evenly every 72 degrees (split pins);
  // ten equal-length primaries into a collector each side and a short open tailpipe, no silencer; a throttle per
  // cylinder under the airbox; gear-driven camshafts, pneumatic valves; dry sump; straight-cut gears whining
  ballista_v10: { cyl: 10, fire: [0, 144, 288, 432, 576, 72, 216, 360, 504, 648], prim: [0.42, 0.44, 0.45, 0.44, 0.42, 0.42, 0.44, 0.45, 0.44, 0.42], bank: [0, 0, 0, 0, 0, 1, 1, 1, 1, 1], sec: [0.22, 0.22],
    bias: [0.01, -0.01, 0.008, -0.008, 0.01, -0.01, 0.01, -0.008, 0.008, -0.01], cov: 0.02, lope: 0.6, rise: 2.2, decay: 16, flow: 0.2, turbo: 0, main: 0.3, mainLoss: 0.3, sil: [9000, 0.6], silMix: 0.95, emph: 0.72, steep: 0.35, als: 0, pop: 0.35,
    intake: { L: 0.16, itb: true }, mech: { vt: 'bucket', lash: 0.15, valve: 0.05, blk: 'alloy', knock: 0.06, comp: 1.3, cam: ['gear', 21, 0.004], fp: [500, 0.001], ds: 0.007, cm: 21, teeth: [12, 15, 18, 21, 24, 27], pinion: 9, whine: 1.6 }, pos: 'mid', exit: 'rear', trim: [1.15, 6.00, 2.90, 1.90] },
"""

ENG_SND = """  // (round 62) the single-seater's V10: a high, hard scream, short open pipes, its airbox's roar
  ballista_v10: { k0: 10, rough: 0.08, low: 0.22, bright: 1.35, drive: 2.2, pipe: 520, pipeQ: 2.2, rasp: [5200, 0.1], boom: 0.03, whoosh: 0, whistle: 0, sc: 0, chatter: 0, idle: 0.04, bank: 0.5, induction: 0.22, bang: [2000, 0.45, 0.15] },
"""

# The crew's model for a driver alone (the single-seater's: crewBuild's o.solo, no co-driver built, moved or filmed) and
# a car's own feet (o.feet: its pedals, the left foot's rest, the ankles' height and reach, the knees' least bend, no
# clutch pedal) and no handbrake (o.hb.kind 'none'). Every other car's crew is built and moved exactly as before (the
# defaults are the old figures; the co-driver's code runs as it did whenever there is one).
CREW = [
  ("if (o.roofY) { let dy = 0; for (const [x, k] of [[o.xd, 1], [o.xc, o.kc || 1]]) {",
   "if (o.roofY) { let dy = 0; for (const [x, k] of o.solo ? [[o.xd, 1]] : [[o.xd, 1], [o.xc, o.kc || 1]]) {"),
  ("  const ankY = o.floorY + 0.125, dyA = seat.Hy - ankY, zMax = Math.max(seat.Hz + 0.45, o.zFA - 0.3);",
   "  // (round 62: a car's own feet, o.feet - its pedals across from the driver's middle (pedX: clutch, brake, throttle), the\n"
   "  // left foot's rest (restX), the ankles' height (ankY), how far forward they may reach (zMax), the knees' least bend\n"
   "  // (knee, degrees), no clutch pedal (noClutch); o.solo: a driver alone, no co-driver)\n"
   "  const FT = o.feet || {}, PX = FT.pedX || [0.085, -0.028, -0.13], RX = FT.restX != null ? FT.restX : 0.2, K0 = FT.knee || 122;\n"
   "  const ankY = FT.ankY != null ? FT.ankY : o.floorY + 0.125, dyA = seat.Hy - ankY, zMax = FT.zMax != null ? FT.zMax : Math.max(seat.Hz + 0.45, o.zFA - 0.3);"),
  ("  let ankZ = seat.Hz + Math.sqrt(Math.max(0.05, Math.pow(legReach(122), 2) - dyA * dyA));\n  for (let deg = 122; deg < 162; deg += 4) {",
   "  let ankZ = seat.Hz + Math.sqrt(Math.max(0.05, Math.pow(legReach(K0), 2) - dyA * dyA));\n  for (let deg = K0; deg < 162; deg += 4) {"),
  ("    if (ankZ >= zMax || Math.min(clear(1, o.xd + 0.2), clear(-1, o.xd - 0.13)) > 0) break; }",
   "    if (ankZ >= zMax || Math.min(clear(1, o.xd + RX), clear(-1, o.xd + PX[2])) > 0) break; }"),
  ("  const pedals = [o.xd + 0.085, o.xd - 0.028, o.xd - 0.13].map(x => {",
   "  const pedals = PX.map(d => o.xd + d).map(x => {"),
  ("  const rests = [{ c: cv3.add(padOf(o.xd + 0.2), [0, -0.02, 0.01]), Y: footZ, N: footY, w: 0.045 }, { c: cv3.add(padOf(o.xc), [0, -0.02, 0.01]), Y: footZ, N: footY, w: 0.17 }];",
   "  const rests = [{ c: cv3.add(padOf(o.xd + RX), [0, -0.02, 0.01]), Y: footZ, N: footY, w: 0.045 }, { c: cv3.add(padOf(o.xc), [0, -0.02, 0.01]), Y: footZ, N: footY, w: 0.17 }].slice(0, o.solo ? 1 : 2);"),
  ("  for (const [id, x, k] of [['D', o.xd, 1], ['C', o.xc, o.kc || 1]]) {",
   "  for (const [id, x, k] of o.solo ? [['D', o.xd, 1]] : [['D', o.xd, 1], ['C', o.xc, o.kc || 1]]) {"),
  ("      const ax = id === 'D' ? (sd > 0 ? o.xd + 0.2 : o.xd - 0.13) : x + sd * 0.1, an = [ax, ankY, ankZ];",
   "      const ax = id === 'D' ? (sd > 0 ? o.xd + RX : o.xd + PX[2]) : x + sd * 0.1, an = [ax, ankY, ankZ];"),
  ("  for (const P of ['D', 'C']) { const J = people[P];\n    add(P + 'Hips', null, J.H);",
   "  for (const P of o.solo ? ['D'] : ['D', 'C']) { const J = people[P];\n    add(P + 'Hips', null, J.H);"),
  ("    for (const P of ['D', 'C']) { const J = people[P], L = Object.assign({}, Lk, Lk[P]);",
   "    for (const P of o.solo ? ['D'] : ['D', 'C']) { const J = people[P], L = Object.assign({}, Lk, Lk[P]);"),
  ("  return { geo: g, geoLow: gl, bones, bi, seat, J: people, pedals, rests, ankZ, ankY, look: Lk };",
   "  return { geo: g, geoLow: gl, bones, bi, seat, J: people, pedals, rests, ankZ, ankY, look: Lk, solo: !!o.solo, noClutch: !!FT.noClutch };"),
  ("  { const hb = o.hb, hbB = [[bi.HB, 1]], d = cv3.norm(cv3.sub(hb.top, hb.base)),",
   "  if (o.hb.kind !== 'none') { const hb = o.hb, hbB = [[bi.HB, 1]], d = cv3.norm(cv3.sub(hb.top, hb.base)),"),
  ("  o.pedals.forEach((pd, i) => { const pb = [[bi['Pedal' + i], 1]], arm0 = pd.hinge,",
   "  o.pedals.forEach((pd, i) => { if (i === 0 && o.feet && o.feet.noClutch) return; const pb = [[bi['Pedal' + i], 1]], arm0 = pd.hinge,"),
  ("    this.P = { D: this.newPerson('D'), C: this.newPerson('C') };",
   "    this.P = { D: this.newPerson('D'), C: this.newPerson('C') }; this.solo = !!this.R.solo; this.who = this.solo ? ['D'] : ['D', 'C'];"),
  ("    const J = this.R.J[P], k = J.k, C = this.frameOf(this.b(P + 'Chest')), c0 = this.rest[P + 'Chest'], seat = this.R.seatG && this.R.seatG[P];",
   "    const J = this.R.J[P], k = J.k, C = this.frameOf(this.b(P + 'Chest')), c0 = this.rest[P + 'Chest'], seat = this.R.seatG && this.R.seatG[P], WL = P === 'D' && this.R.walls;"),
  ("        if (seat) d += crewWing(seat, p, r);",
   "        if (seat) d += crewWing(seat, p, r);\n"
   "        // (round 62: a cockpit's own walls, R.walls(z, y): its half-width there from the car's middle - the single-seater's)\n"
   "        if (WL) d += Math.max(0, Math.abs(p[0]) + r - WL(p[2], p[1]));"),
  ("      if (R.hb.kind !== 'knob') caps.push([on('HB', R.hb.base, R.hb.base), on('HB', R.hb.base, R.hb.top), 0.019]); }",
   "      if (R.hb.kind !== 'knob' && R.hb.kind !== 'none') caps.push([on('HB', R.hb.base, R.hb.base), on('HB', R.hb.base, R.hb.top), 0.019]); }"),
  ("  hbQ(out) { if (this.R.hb.kind === 'knob') return out.identity();",
   "  hbQ(out) { if (this.R.hb.kind === 'knob' || this.R.hb.kind === 'none') return out.identity();"),
  ("    if (knob) { this.knobJob(dt, s); s = Object.assign({}, s, { hb: false }); }",
   "    if (knob) { this.knobJob(dt, s); s = Object.assign({}, s, { hb: false }); } else if (this.R.hb.kind === 'none' && s.hb) s = Object.assign({}, s, { hb: false });"),
  ("|| (s.speed < 0.6 && (s.mode === 'grid' || s.mode === 'show') && s.gear !== 0) ? 1 : 0;",
   "|| (s.speed < 0.6 && (s.mode === 'grid' || s.mode === 'show') && s.gear !== 0 && !this.R.noClutch) ? 1 : 0;"),
  ("    for (const P of ['D', 'C']) { const p = this.P[P], co = P === 'C';",
   "    for (const P of this.who) { const p = this.P[P], co = P === 'C';"),
  ("    for (const P of ['D', 'C']) { const p = this.P[P], F = p.faceT, co = P === 'C';",
   "    for (const P of this.who) { const p = this.P[P], F = p.faceT, co = P === 'C';"),
  ("    for (const P of ['D', 'C']) { const p = this.P[P], h0 = L0[P + 'Hips'], ph = p.ph, t = this.t;",
   "    for (const P of this.who) { const p = this.P[P], h0 = L0[P + 'Hips'], ph = p.ph, t = this.t;"),
  ("    const away = k => { const h = this.coHand[k]; return h.mode === 'act' || (h.mode === 'move' && h.mv && h.mv.then === 'act'); };",
   "    if (!this.solo) { const away = k => { const h = this.coHand[k]; return h.mode === 'act' || (h.mode === 'move' && h.mv && h.mv.then === 'act'); };"),
  ("      const X0 = R.J.C.book.X; b('CPage').quaternion.setFromAxisAngle(_cv1.set(X0[0], X0[1], X0[2]), -this.book.page); }",
   "      const X0 = R.J.C.book.X; b('CPage').quaternion.setFromAxisAngle(_cv1.set(X0[0], X0[1], X0[2]), -this.book.page); } }"),
  ("    for (const k of ['L', 'R']) { const J = R.J.C, sd = k === 'L' ? 1 : -1; this.leg('C', k, J['an' + k], J['foot' + k], [sd * 0.18, 0.8, 0.3]); }",
   "    if (!this.solo) for (const k of ['L', 'R']) { const J = R.J.C, sd = k === 'L' ? 1 : -1; this.leg('C', k, J['an' + k], J['foot' + k], [sd * 0.18, 0.8, 0.3]); }"),
  ("    for (const P of ['D', 'C']) { const p = this.P[P], g = p.eye, co = P === 'C', ac = this.act[P];",
   "    for (const P of this.who) { const p = this.P[P], g = p.eye, co = P === 'C', ac = this.act[P];"),
  ("  startAct(P, a) {\n    const old = this.act[P];",
   "  startAct(P, a) {\n    if (P === 'C' && this.solo) return;\n    const old = this.act[P];"),
  ("  mid() { const J = this.R.J; return [(J.D.H[0] + J.C.H[0]) / 2, (J.D.eye[1] + J.C.eye[1]) / 2 - 0.12, J.D.H[2] + 0.42]; },",
   "  mid() { const J = this.R.J, C = J.C || J.D; return [(J.D.H[0] + C.H[0]) / 2, (J.D.eye[1] + C.eye[1]) / 2 - 0.12, J.D.H[2] + 0.42]; },"),
  ("  const B = A.book, up = A.up[1], J = A.R.J, xd = J.D.H[0], xc = J.C.H[0];",
   "  const B = A.book, up = A.up[1], J = A.R.J, xd = J.D.H[0], xc = (J.C || J.D).H[0];"),
  ("  const c = m && m.cab; if (!m || !m.crewRig || !c) return false;",
   "  const c = m && m.cab; if (!m || !m.crewRig || !c || m.crewRig.R.solo) return false;"),
  ("    else if ((k === 'crew' || k === 'onboard') && !(m.crewRig || m.eye)) return null;",
   "    else if ((k === 'crew' || k === 'onboard') && !(m.crewRig || m.eye)) return null;\n"
   "    // (round 62: a driver alone in a single-seater has no dash before him for the camera facing the crew)\n"
   "    else if (k === 'crew' && m.crewRig && m.crewRig.R.solo) return null;"),
  ("    const m = this.rig, c = this.car, J = m.crewRig && m.crewRig.R.J; m.root.updateMatrixWorld(true);",
   "    const m = this.rig, c = this.car, J0 = m.crewRig && m.crewRig.R.J, J = J0 && !J0.C ? { D: J0.D, C: J0.D } : J0; m.root.updateMatrixWorld(true);"),
]

# The default lens from the driver's seat and the bonnet: a driver's own field of view (round 62), in place of life-size.
VIEW = [
  ("const VIEW_DEF = { v: 1, fov: 'auto', man: 40, scr: 'auto', diag: 0, ppmm: 0, dist: 0, tri: 0, side: 60, bezel: 12, tilt: 0, head: 'natural', hd: null, seat: {} };",
   "// (round 62) the driver's own field of view, the default: as much as a driver takes in at once, 120 degrees across -\n"
   "// the field both eyes see together, and the least a driver must have to hold a licence in Europe (EU Directive\n"
   "// 2006/126/EC, annex III: at least 120 degrees across, 50 to either side and 20 up and down) - shown whole on the screen\n"
   "// as a flat picture, at most 90 degrees up and down (a window nearly square or taller shows less across). It is never\n"
   "// narrower than life-size: three screens round the player that already take it in stay life-size. View.s.v 2: 'auto'\n"
   "// kept from before (the default then) is taken as the new default; Auto, Life-size and Your own chosen since are kept\n"
   "const VIEW_DRV = { h: 120, vMax: 90 };\n"
   "const VIEW_DEF = { v: 2, fov: 'driver', man: 40, scr: 'auto', diag: 0, ppmm: 0, dist: 0, tri: 0, side: 60, bezel: 12, tilt: 0, head: 'natural', hd: null, seat: {} };"),
  ("      if (['auto', 'life', 'manual'].includes(o.fov)) d.fov = o.fov;",
   "      if (['driver', 'auto', 'life', 'manual'].includes(o.fov) && !(o.fov === 'auto' && !(o.v >= 2))) d.fov = o.fov;"),
  ("  // the lens in the driver's seat and on the bonnet: life-size where the screen allows (auto), always (life), or the\n  // player's own (manual)\n"
   "  near() { const s = this.s, L = this.lifeV(); return Math.round((s.fov === 'manual' ? s.man : s.fov === 'life' ? clamp(L, 5, 110) : clamp(Math.max(L, this.minV()), 5, 110)) * 100) / 100; },",
   "  // the lens in the driver's seat and on the bonnet: a driver's own field of view (driver, the default), life-size where\n  // the screen allows (auto), always (life), or the player's own (manual)\n"
   "  near() { const s = this.s, L = this.lifeV(); return Math.round((s.fov === 'manual' ? s.man : s.fov === 'life' ? clamp(L, 5, 110) : s.fov === 'driver' ? this.driverV() : clamp(Math.max(L, this.minV()), 5, 110)) * 100) / 100; },\n"
   "  // the driver's own field (VIEW_DRV) across the window, or across all three screens with three, never narrower than\n"
   "  // life-size (degrees up and down)\n"
   "  driverV() { const L = this.lifeV();\n"
   "    if (this.trio()) { if (this.span3(L) >= VIEW_DRV.h) return clamp(L, 5, 110); let lo = L, hi = Math.max(L, VIEW_DRV.vMax); for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (this.span3(m) < VIEW_DRV.h) lo = m; else hi = m; } return clamp(hi, 5, 110); }\n"
   "    return clamp(Math.max(L, Math.min(VIEW_DRV.vMax, 2 * Math.atan(Math.tan(VIEW_DRV.h * D2R / 2) / this.aspect()) * VIEW_R2D)), 5, 110); },\n"
   "  // three screens: how far round they reach, from the left one's outer edge to the right one's (degrees), with the lens v\n"
   "  span3(v) { const V = this.views3(v).views, l = V[0], r = V[V.length - 1]; return (l.yaw - Math.atan(l.l) - r.yaw + Math.atan(r.r)) * VIEW_R2D; },"),
  ("  // the view: the lens (life-size from the screen, the narrowest that still shows the road where the screen is too small\n",
   "  // the view: the lens (a driver's own field of view, or life-size from the screen, the narrowest that still shows the\n  // road where the screen is too small\n"),
  ("    body.append(el('p', { class: 'cnote', text: 'The view from the driver’s seat and the bonnet. With the right field of view the world on the screen is life-size from where you sit: bends, braking points and other cars look as far off as they are, and the speed looks what it is.' }));",
   "    body.append(el('p', { class: 'cnote', text: 'The view from the driver’s seat and the bonnet. Unless you choose otherwise it is a driver’s own field of view: 120° across, as much as a driver takes in at once. Life-size instead shows the world as big as it is from where you sit: bends, braking points and other cars look as far off as they are, and the speed looks what it is.' }));"),
  ("    const hint = { auto: 'Life-size wherever",
   "    const hint = { driver: 'What a driver takes in at once: 120° across, the field both eyes see together, fitted to the screen. On most screens the world looks smaller than life.', auto: 'Life-size wherever"),
  ("this.seg([['auto', 'Auto'], ['life', 'Life-size'], ['manual', 'Your own']], () => V.fov,",
   "this.seg([['driver', 'Driver’s view'], ['auto', 'Auto'], ['life', 'Life-size'], ['manual', 'Your own']], () => V.fov,"),
  ("text: sc < 1 ? `The world looks ${Math.round(sc * 100)}% of its size: a bigger screen, or sitting nearer, brings it to life-size.` :",
   "text: sc < 1 ? (V.fov === 'driver' ? `The world looks ${Math.round(sc * 100)}% of its size: a driver’s whole field of view fitted to the screen.` : `The world looks ${Math.round(sc * 100)}% of its size: a bigger screen, or sitting nearer, brings it to life-size.`) :"),
]

def page(st, rep, i18n):
    mod = open(os.path.join(HERE, 'r62_fm.js'), encoding='utf-8').read()
    # ---- the car's figures, its suspension's kind, its engine's place, its design ----
    rep("keep the tail in check with the throttle.' }\n];\n// ---- end cars ----", "keep the tail in check with the throttle.' },\n" + SPEC + "\n];\n// ---- end cars ----")
    rep("for (const S of CARS_SP) { S.cls = 'SP'; S.fuel = 'diesel'; CARS.push(S); }", "for (const S of CARS_SP) { S.cls = 'SP'; S.fuel = S.fuel || 'diesel'; CARS.push(S); }")
    rep("  caisson_6x6: ['leaf', 'leaf'], limber_4x4: ['wishbone', 'wishbone'], palanquin_25d: ['strut', 'leaf']\n};",
        "  caisson_6x6: ['leaf', 'leaf'], limber_4x4: ['wishbone', 'wishbone'], palanquin_25d: ['strut', 'leaf'], ballista_v10: ['wishbone', 'wishbone']\n};")
    rep("  caisson_6x6: { cr: 17, lift: 0.75, inlet: ['roof', 2.04]",
        "  // (round 62: the single-seater's V10 behind the driver, its air from the airbox over his head, its pipes low at the back;\n  // its radiators in the sidepods sized for a car flat out half a lap at a time, in the air of 200-300 km/h)\n  ballista_v10: { pos: 'mid', ign: 0.1, cr: 13.5, inlet: ['roof', 0.85], exhY: 0.31, radK: 1.6 },\n  caisson_6x6: { cr: 17, lift: 0.75, inlet: ['roof', 2.04]")
    rep("const SP_CARS = {\n", "const SP_CARS = {\n" + DESIGN)
    rep("// ==== END SPECIAL VEHICLES FACTORY ====", "// ==== END SPECIAL VEHICLES FACTORY ====\n" + mod)
    rep("  caisson_6x6: { k0: 6, rough: 0.5, low: 1.0,", ENG_SND + "  caisson_6x6: { k0: 6, rough: 0.5, low: 1.0,")
    rep("  palanquin_25d: { cyl: 4, fire: I4, prim:", ENG_CFG + "  palanquin_25d: { cyl: 4, fire: I4, prim:")
    rep("palanquin_25d: ['red', 195, 16.5, 'efi']", "palanquin_25d: ['red', 195, 16.5, 'efi'], ballista_v10: ['race', 260, 13.5, 'efi']")
    # ---- not a Workshop body ----
    rep("const L = CU_STOCK.filter(T => T.cls === c);", "const L = CU_STOCK.filter(T => T.cls === c && !T.formula);")
    rep("function cuBody(id) { return CU_STOCK.find(S => S.id === id) || null; }", "function cuBody(id) { return CU_STOCK.find(S => S.id === id && !S.formula) || null; }")
    rep("const S0 = cuBody(o.body) || (G.spec && !G.spec.cu ? G.spec : CU_STOCK[0]);", "const S0 = cuBody(o.body) || (G.spec && !G.spec.cu && !G.spec.formula ? G.spec : CU_STOCK[0]);")
    # ---- its wheels at each axle's own size as drawn; its lamps (a rain light, nothing else) ----
    rep("const sj = P.tyRAx ? P.tyRAx[j] / (m.wheelR || WHEEL.R) : s;", "const sj = P.tyRAx ? P.tyRAx[j] / ((m.wheelRAx && m.wheelRAx[j]) || m.wheelR || WHEEL.R) : s;")
    rep("tyreMeshFit(m, S); const P = ty61MeshOf(S), R = m.wheelR || WHEEL.R, W = m.wheels;", "tyreMeshFit(m, S); if (m.wheelRAx) return; const P = ty61MeshOf(S), R = m.wheelR || WHEEL.R, W = m.wheels;")
    rep("o[k] = L.length ? L.filter(l => !l.broken).length / L.length : k === 'fog' ? 0 : 1;", "o[k] = L.length ? L.filter(l => !l.broken).length / L.length : k === 'fog' || rig.formula ? 0 : 1;")
    rep("one('Handbrake', S.cls === 'SP' ?", "one('Handbrake', S.formula ? 'There is none: a racing single-seater has no handbrake.' : S.cls === 'SP' ?")
    # ---- Race Friends: version 16 (a page without the single-seater cannot draw it) ----
    # ---- its own setup on every surface (it is set up for a circuit already); the points it meets the ground and walls with ----
    rep("const b = setupBase(S), su = JSON.parse(JSON.stringify(b)), f = env.surface;", "const b = setupBase(S), su = JSON.parse(JSON.stringify(b)), f = S.formula ? 'own' : env.surface;")
    rep("c.tyre = [0, 1, 2, 3].map(i => ({ T: t0, w: wear ? wear[i] || 0 : 0, P: 0, p: pc ? hotP(pc[i], t0, S.pSet) : 2 }));",
        "const tB = S && S.blanket ? Math.max(t0, S.blanket) : t0; c.tyre = [0, 1, 2, 3].map(i => ({ T: tB, w: wear ? wear[i] || 0 : 0, P: 0, p: pc ? hotP(pc[i], tB, S.pSet) : 2 }));")
    rep("return { dv: 2, c: null, pF: 1.8, pR: 1.8, rhF: 0, rhR: 0, kF:", "return { dv: 2, c: null, pF: 1.8, pR: 1.8, rhF: S.rh0 ? S.rh0[0] : 0, rhR: S.rh0 ? S.rh0[1] : 0, kF:")
    rep("  if (env.safari && f === 'gravel') { su.rhF = 35;", "  if (env.safari && f === 'gravel' && !S.formula) { su.rhF = 35;")
    rep("  const boxes =[[-H.hw, y0 + H.floor, H.zr, H.hw, y0 + H.belt, H.zf],", "  if (S.formula) { pts.length = 0; fm62Shell(S, K, y0, pts); }\n  const boxes =[[-H.hw, y0 + H.floor, H.zr, H.hw, y0 + H.belt, H.zf],")
    # ---- the driver's helmet put away from the driver's own seat (a car with no animated crew) ----
    rep("const MP_V = 15,", "const MP_V = 16,")
    for a, b in CREW: rep(a, b)
    for a, b in VIEW: rep(a, b)
    MERGE = "for (const l in I18N_MORE) if (l !== 'k' && typeof I18N_DATA !== 'undefined' && I18N_DATA[l]) I18N_MORE.k.forEach((k, i) => { I18N_DATA[l][k] = I18N_MORE[l][i]; });"
    if i18n: rep(MERGE, i18n + MERGE)

def main():
    path, which, old, new = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    s = open(path, encoding='utf-8').read()
    st, rep = mk(s, path)
    i18n = ''
    ip = os.path.join(HERE, 'r62_i18n.js')
    if os.path.exists(ip): i18n = open(ip, encoding='utf-8').read()
    page(st, rep, i18n)
    rep(f"const SR86_BUILD = '{old}';", f"const SR86_BUILD = '{new}';")
    open(path, 'w', encoding='utf-8').write(st['s'])
    print(f'{path}: {st["n"]} replacements, build {new}')

main()
