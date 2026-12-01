# Round 63: the single-seater's module made over so that it is built from parts (r63_fm.js, from round 62's r62_fm.js).
# What changes: the car's builder reads what a build's parts make of it (S.fm, see fm63Apply in r63_ws.js; the car as first
# built where a spec has none) - its wings by kind and angle, its floor, barge boards, sidepods and engine cover (an engine
# and a roll hoop drawn where the cover is low or off), its wheelbase (the car behind the tub's back drawn shorter or
# longer) and tracks, each axle's wheels and tyres at their design's size, the running gear by its kind (push-rods,
# outboard coil-overs, a beam on trailing arms with swing axles), its brakes (carbon or iron discs, drums), its gear
# lever (the crew's), and the dash: the display drawn live on a canvas (a bar of revs under a printed scale, five shift
# lights, the gear, the speed and the water) or dials.
# python3 patches/t63/mk63_fm.py  (reads patches/r62_fm.js, writes patches/r63_fm.js)
import os, re
HERE = os.path.dirname(os.path.abspath(__file__)); P = os.path.dirname(HERE)
s = open(os.path.join(P, 'r62_fm.js'), encoding='utf8').read()

def rep(old, new, n=1):
    global s
    c = s.count(old)
    if c != n: raise SystemExit('expected %d of %r, found %d' % (n, old[:100], c))
    s = s.replace(old, new)

def between(a, b, new):
    # replace from the start of a to the start of b
    global s
    i = s.index(a); j = s.index(b, i)
    if s.count(a) != 1: raise SystemExit('anchor not unique: %r' % a[:80])
    s = s[:i] + new + s[j:]

# ---- what the car is built from ----
rep("function fm62BuildRig(kit, id, o = {}) {", r'''// ==== ROUND 63: the car built from parts ====
// What a build's parts make of the car, for its builder (S.fm: see fm63Apply), and the car as first built where a spec
// has none: its wings' kinds (fw, rw) and angles (fwa, rwa: steps from the middle setting), floor (step: the stepped
// floor, plank and diffuser; flat: a flat floor and diffuser; plain: a flat floor alone), barge boards, sidepods, engine
// cover (airbox, low, none), wheelbase and tracks (m), running gear (pushrod, outboard, beam), brakes (carbon, iron,
// drum), dash (lcd, dials), gear lever (paddle, seq, H), each axle's tyre (D, W: its diameter and width; rw: its rim's
// width; rimR: the bead seat's radius; whl: how the wheel is made), the engine for where it shows (layout, cyl, len, air:
// air-cooled, tails: tailpipes) and its red line (for the dash's scale)
const FM63_STOCK = { fw: 'gp', fwa: 0, fws: 1.40, rw: 'gp', rwa: 0, rws: 1.0, rwh: 0.845, name: 'BALLISTA', drive: 'RWD', floor: 'step', barge: 1, pods: 'full', cover: 'airbox', wb: 2.95, trF: 1.70, trR: 1.618, susp: 'pushrod', brk: 'carbon', dash: 'lcd', lever: 'paddle',
  tyF: { D: 0.648, W: 0.292, rw: 0.2794, rimR: 0.1651, whl: 'forgedmg' }, tyR: { D: 0.660, W: 0.381, rw: 0.348, rimR: 0.1651, whl: 'forgedmg' }, eng: { layout: 'vee', cyl: 10, len: 0.62, air: false, tails: 2 }, red: 16000 };
const fm63P = S => (S && S.fm) || FM63_STOCK;
// The wheelbase: the car is drawn in the first car's own places (u: metres ahead of the front axle, the rear axle at
// -2.95), and a place behind the tub's back (u -2.08: the engine, its cover, the sidepods' tails, the floor) is moved
// for another wheelbase - between the tub and the rear axle in proportion, behind the axle (the gearbox, the diffuser,
// the rear wing) with it
const fm63M = wb => { const uB = -2.08, w0 = 2.95, k = (wb + uB) / (w0 + uB), d = w0 - wb; return u => u >= uB ? u : u >= -w0 ? uB + (u - uB) * k : u + d; };
// the wings by kind: the front wing's main plane's and flap's chords, how far in the flap starts, its endplates'
// height; the rear wing's main plane's and flap's chords and whether it has a beam wing under them. Their spans (fws,
// rws) and the rear wing's height (rwh) are the build's own
const FM63_FW = { gp: { c: 0.315, fc: 0.165, fin: 0.205, ep: 0.272 }, f3000: { c: 0.28, fc: 0.14, fin: 0.16, ep: 0.225 }, f3: { c: 0.24, fc: 0.11, fin: 0.14, ep: 0.19 } };
const FM63_RW = { gp: { mc: 0.235, fc: 0.142, beam: true }, f3000: { mc: 0.215, fc: 0.125, beam: true }, f3: { mc: 0.19, fc: 0.105, beam: false } };
// ---- the dash ----
// The display on the front bulkhead, drawn on a canvas as the car's readings change (rig.sync's screen: see dashScreen).
// The canvas's top strip is the shift lights (shown on the bulkhead's top edge, over the wheel's rim from the driver's
// eye), the rest the window (shown lower, where he sees it through the upper half of the wheel):
// lcd - as the first car's: a dark window in a carbon bezel, a scale of the revs in thousands printed across its top (7
// to 17 for a red line of 16,000: from 0.42 of the red line to a thousand past it) with a bar under it that fills as
// the revs rise, five shift lights over it (lit in turn over the last revs, all flashing at the shift point), and on
// the glass under the bar the gear, the road speed and the water's temperature; dark but for the printed scale with the
// ignition off. dials - a rev counter to a thousand past the red line, with oil pressure and water temperature beside
// it. Drawn at most fifteen times a second, and only when a reading has changed.
function fm63Dash(kind, red, air) {
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 160; const g = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; tex.encoding = THREE.LinearEncoding; // (drawn as it is, outside the light: the canvas's colours straight to the screen, as the game's other screens)
  const hi = Math.ceil(red / 1000) + 1, lo = kind === 'lcd' ? Math.max(0, Math.round(red * 0.42 / 1000)) : 0, st = { key: '', t: 0 };
  const amber = '#ffb52e', dim = '#3a2c12';
  const draw = (q, force) => {
    const on = !q || q.power !== false, rpm = q ? q.rpm || 0 : 0, gear = q ? q.gear | 0 : 0, n = q ? Math.round((q.leds || 0) * 5) : 0;
    const key = [on, Math.round(rpm / 100), gear, n, q ? Math.round(q.speed || 0) : 0, q ? Math.round(q.water || 0) : 0, q && q.shift ? 1 : 0, q ? Math.round((q.oilP || 0) * 4) : 0].join(','), now = typeof performance !== 'undefined' ? performance.now() : 0;
    if (!force && (key === st.key || (st.n > 1 && now - st.t < 66))) return; st.key = key; st.t = now; st.n = (st.n || 0) + 1;
    g.fillStyle = '#0d0e10'; g.fillRect(0, 0, 384, 160);
    if (kind === 'lcd') {
      // (the shift lights: three amber, two red)
      for (let i = 0; i < 5; i++) { const lit = on && i < n; g.beginPath(); g.arc(128 + i * 32, 14, 8, 0, 7); g.fillStyle = lit ? (i < 3 ? '#ffc21a' : '#ff2a1a') : '#2a1d12'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#050505'; g.stroke(); }
      // (the window, the printed scale along its top over a thin line, the bar under it)
      g.fillStyle = on ? '#1b1d1c' : '#141615'; g.beginPath(); g.moveTo(40, 30); g.lineTo(344, 30); g.lineTo(372, 150); g.lineTo(12, 150); g.closePath(); g.fill();
      const x0 = 46, x1 = 338, xa = v => x0 + (x1 - x0) * (v - lo) / (hi - lo);
      g.strokeStyle = '#c8421e'; g.lineWidth = 2; g.beginPath(); g.moveTo(x0 - 6, 62); g.lineTo(x1 + 6, 62); g.stroke();
      g.fillStyle = amber; g.font = 'bold 19px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; for (let v = lo; v <= hi; v++) g.fillText(String(v), xa(v), 56);
      const nb = (hi - lo) * 4; for (let i = 0; i < nb; i++) { const v = lo + (i + 0.5) / 4, lit = on && rpm / 1000 >= lo + i / 4 + 0.05; g.fillStyle = lit ? (v * 1000 >= red - 400 ? '#ff3a1e' : amber) : dim; g.fillRect(xa(lo + i / 4) + 1, 67, (x1 - x0) / nb - 2, 16); }
      if (on) { g.fillStyle = q && q.shift ? '#ff3a1e' : amber; g.font = 'bold 54px sans-serif'; g.fillText(gear < 0 ? 'R' : gear === 0 ? 'N' : String(gear), 192, 142);
        g.fillStyle = amber; g.font = 'bold 26px sans-serif'; g.textAlign = 'left'; g.fillText(String(Math.round(q ? q.speed || 0 : 0)), 52, 130); g.font = '13px sans-serif'; g.fillText('km/h', 52, 146);
        g.textAlign = 'right'; g.font = 'bold 26px sans-serif'; g.fillText(String(Math.round(q ? q.water || 0 : 0)), 332, 130); g.font = '13px sans-serif'; g.fillText(air ? 'OIL °C' : 'H2O °C', 332, 146); }
    } else {
      // (dials: white on black; the rev counter's needle from the left round over the top)
      const dial = (cx, cy, R, v0, v1, v, step, label, redAt) => { g.fillStyle = '#060606'; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); g.strokeStyle = '#8d9196'; g.lineWidth = 3; g.stroke();
        const ang = x => Math.PI * 0.75 + (x - v0) / (v1 - v0) * Math.PI * 1.5; g.fillStyle = '#e9e9e4'; g.strokeStyle = '#e9e9e4'; g.font = `bold ${Math.round(R * 0.26)}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        for (let x = v0; x <= v1 + 1e-6; x += step) { const a = ang(x), c = Math.cos(a), sn = Math.sin(a); g.lineWidth = 2; g.strokeStyle = redAt != null && x >= redAt ? '#ff3a1e' : '#e9e9e4'; g.beginPath(); g.moveTo(cx + c * R * 0.84, cy + sn * R * 0.84); g.lineTo(cx + c * R * 0.96, cy + sn * R * 0.96); g.stroke(); g.fillText(String(Math.round(x * 10) / 10), cx + c * R * 0.64, cy + sn * R * 0.64); }
        g.font = `${Math.round(R * 0.2)}px sans-serif`; g.fillStyle = '#9a9a94'; g.fillText(label, cx, cy + R * 0.42);
        const a = ang(clamp(v, v0, v1)); g.strokeStyle = '#ff5a1e'; g.lineWidth = 3; g.beginPath(); g.moveTo(cx - Math.cos(a) * R * 0.15, cy - Math.sin(a) * R * 0.15); g.lineTo(cx + Math.cos(a) * R * 0.86, cy + Math.sin(a) * R * 0.86); g.stroke(); g.fillStyle = '#222'; g.beginPath(); g.arc(cx, cy, R * 0.09, 0, 7); g.fill(); };
      dial(192, 95, 62, 0, hi, on ? rpm / 1000 : 0, hi > 9 ? 2 : 1, 'x1000', red / 1000);
      dial(62, 100, 44, 0, 8, on && q ? q.oilP || 0 : 0, 2, 'OIL bar'); dial(322, 100, 44, 40, 120, on && q ? q.water || 40 : 40, 20, air ? 'OIL °C' : 'H2O °C');
    }
    tex.needsUpdate = true; };
  draw(null, true);
  return { tex, draw, scale: hi * 1000 };
}
// ---- the engine where no cover hides it, and the roll hoop behind the driver's head where no airbox makes one ----
// The engine between the tub's back and the gearbox, as long as its layout and cylinders make it (as long as there is
// room): an inline engine's block, head and cam cover, its inlet trumpets on the right and its exhaust's pipes on the
// left; a vee's two banks with the trumpets between them; a flat engine's crankcase, barrels and heads, an air-cooled
// one's fan housing over it
function fm63Engine(s, Z, P, C) {
  const E = P.eng, zF = Z(-2.11), zB = Z(-2.83), L = Math.max(0.2, Math.min(zF - zB, E.len)), zc = zF - L / 2, n2 = E.layout === 'inline' ? E.cyl : Math.max(1, Math.round(E.cyl / 2));
  const bx = (x, y, z, hx, hy, hz, k) => ckBox(s, [x, y, z], [hx * 2, hy * 2, hz * 2], k), zi = i => zF - L * (i + 0.5) / n2;
  if (E.layout === 'inline') { bx(0, 0.33, zc, 0.085, 0.13, L / 2, C.gear); bx(0, 0.5, zc, 0.08, 0.045, L / 2, C.metal); bx(0, 0.556, zc, 0.068, 0.012, L / 2 - 0.012, C.red);
    for (let i = 0; i < n2; i++) { ckCyl(s, [-0.08, 0.5, zi(i)], [-0.2, 0.535, zi(i)], 0.024, C.metal, 8, false); ckCyl(s, [0.08, 0.48, zi(i)], [0.19, 0.37, zB + 0.06], 0.016, C.metal, 6, false); } }
  else if (E.layout === 'flat') { bx(0, 0.3, zc, 0.1, 0.09, L / 2, C.gear);
    for (const sd of [1, -1]) { bx(sd * 0.21, 0.3, zc, 0.095, 0.07, L / 2 - 0.02, C.carbon2); bx(sd * 0.33, 0.3, zc, 0.03, 0.08, L / 2 - 0.02, C.metal); ckCyl(s, [sd * 0.33, 0.24, zc], [sd * 0.2, 0.22, zB + 0.04], 0.016, C.metal, 6, false); }
    if (E.air) ckCyl(s, [0, 0.47, zc + 0.12], [0, 0.47, zc - 0.06], 0.15, C.black, 14, true);
    ckCyl(s, [0, 0.42, zc - 0.14], [0, 0.6, zc - 0.14], 0.04, C.metal, 8, true); }
  else { bx(0, 0.27, zc, 0.1, 0.09, L / 2, C.gear);
    for (const sd of [1, -1]) { bx(sd * 0.14, 0.40, zc, 0.075, 0.07, L / 2, C.metal); bx(sd * 0.165, 0.476, zc, 0.058, 0.012, L / 2 - 0.012, C.red);
      for (let i = 0; i < n2; i++) { ckCyl(s, [sd * 0.05, 0.42, zi(i)], [sd * 0.055, 0.545, zi(i)], 0.022, C.metal, 8, false); ckCyl(s, [sd * 0.21, 0.38, zi(i)], [sd * 0.24, 0.30, zB + 0.05], 0.014, C.metal, 6, false); } } }
  // (the bellhousing between it and the gearbox)
  ckCyl(s, [0, 0.3, zc - L / 2], [0, 0.29, zB - 0.03], 0.12, C.gear, 10, false);
}
function fm63Hoop(s, Z, C) {
  const pts = [[0.215, 0.70, -1.86], [0.2, 0.84, -1.87], [0.12, 0.93, -1.88], [0, 0.95, -1.88], [-0.12, 0.93, -1.88], [-0.2, 0.84, -1.87], [-0.215, 0.70, -1.86]].map(p => [p[0], p[1], Z(p[2])]);
  for (let i = 0; i < pts.length - 1; i++) ckCyl(s, pts[i], pts[i + 1], 0.019, C.metal, 8, false);
  for (const sd of [1, -1]) ckCyl(s, [sd * 0.17, 0.89, Z(-1.875)], [sd * 0.2, 0.6, Z(-2.07)], 0.014, C.metal, 6, false);
}
function fm62BuildRig(kit, id, o = {}) {''')

rep("  const aF = S.wb * (1 - S.wf), Z = u => u + aF; // (the body frame's z: from the centre of gravity)",
    "  const P = fm63P(S), M = fm63M(P.wb);\n  const aF = S.wb * (1 - S.wf), Z = u => M(u) + aF; // (the body frame's z, from the centre of gravity, of a place u)\n"
    "  // (a box between two places along the car, each moved as the wheelbase moves it)\n"
    "  const bxU = (s, x, y, u0, u1, hx, hy, k) => ckBox(s, [x, y, (Z(u0) + Z(u1)) / 2], [hx * 2, hy * 2, Math.abs(Z(u0) - Z(u1))], k);")

# ---- sidepods: only where fitted; radiators beside the engine where there are none ----
rep("  for (const sd of [1, -1]) {\n    const rows = K.pod.map(", "  if (P.pods === 'full') for (const sd of [1, -1]) {\n    const rows = K.pod.map(")
rep("  // ---- the engine cover and airbox: the livery's colour,",
    "  // (no sidepods: a water-cooled engine's radiators stand in the open beside it)\n"
    "  if (P.pods !== 'full' && !P.eng.air) for (const sd of [1, -1]) { ckBox(body, [sd * 0.43, 0.34, Z(-2.3)], [0.05, 0.3, 0.36], C.carbon2, [0, sd * 0.4, 0]); ckBox(body, [sd * 0.44, 0.34, Z(-2.29)], [0.012, 0.26, 0.32], C.metal, [0, sd * 0.4, 0]); }\n"
    "  // ---- the engine cover and airbox: the livery's colour,")

# ---- the engine cover by kind ----
rep("  { const rows = K.cover.map(q => ({ z: Z(q[0]), pts: fm62CoverLoop(q), u: q[0] })), n = rows[0].pts.length;",
    "  // (round 63: low - no airbox, the cover's top brought down behind the roll hoop; none - the engine in the open)\n"
    "  if (P.cover !== 'none') { const low = P.cover === 'low', CV = low ? K.cover.map(q => { const yl = 0.70 - 0.2 * clamp((-1.95 - q[0]) / 1.1, 0, 1); return [q[0], Math.min(q[1], yl), Math.min(q[4], Math.max(q[2], 0.15)), Math.min(q[3], yl - 0.04), q[4]]; }) : K.cover;\n"
    "    const rows = CV.map(q => ({ z: Z(q[0]), pts: fm62CoverLoop(q), u: q[0] })), n = rows[0].pts.length;")
rep("    // (the mouth: a dark rounded opening on the airbox's face, the roll hoop's rim round it)\n", "    if (!low) {\n    // (the mouth: a dark rounded opening on the airbox's face, the roll hoop's rim round it)\n")
rep("[sd * 0.95, 0.3, 0], h, C.band); }\n  }\n", "[sd * 0.95, 0.3, 0], h, C.band); }\n    }\n  }\n  else fm63Engine(body, Z, P, C);\n  if (P.cover !== 'airbox') fm63Hoop(body, Z, C);\n")
rep("    trim.tag = 'antenna'; ckCyl(trim,", "    if (P.cover === 'airbox') { trim.tag = 'antenna'; ckCyl(trim,")
rep("0.004, C.black, 4, false); trim.tag = ''; }", "0.004, C.black, 4, false); trim.tag = ''; } }")

# ---- the floor by kind ----
between("  { const out = [[-0.42, 0.40],", "  // ---- the gearbox, the rear crash structure and its rain light ----", r'''  // (round 63: flat - one flat floor at the reference plane, no plank, the diffuser kept; plain - a flat floor alone, as
  // far out as the tub where there are no sidepods to cover)
  { const step = P.floor === 'step', wide = P.pods === 'full' ? 9 : 0.44;
    // (tunnel: a ground-effect floor - skirts along its edges down to the road, sealing the tunnels under the sidepods)
    if (P.floor === 'tunnel') for (const sd of [1, -1]) { const x = sd * Math.min(0.70, wide); fm62Plate(body, Z, [[-1.12, 0.012], [-1.12, K.refY + 0.012], [-2.62, K.refY + 0.012], [-2.62, 0.012]], x - 0.006, x, C.black); }
    const out = [[-0.42, 0.40], [-0.62, 0.52], [-0.95, 0.66], [-1.15, 0.70], [-2.30, 0.70], [-2.52, 0.62], [-2.66, 0.575], [-2.95, 0.555]].map(q => [q[0], Math.min(q[1], wide)]);
    const yB = step ? K.stepY : K.refY, yT = yB + 0.006;
    body.begin('shell', null, true, true);
    for (let j = 0; j < out.length - 1; j++) { const A = out[j], B = out[j + 1];
      for (const sd of [1, -1]) { const a = [sd * 0.15, yT, Z(A[0])], b = [sd * A[1], yT, Z(A[0])], c = [sd * B[1], yT, Z(B[0])], d = [sd * 0.15, yT, Z(B[0])];
        if (sd > 0) { body.quad(a, d, c, b, C.carbon); body.quad([a[0], yB, a[2]], [b[0], yB, b[2]], [c[0], yB, c[2]], [d[0], yB, d[2]], C.carbon); }
        else { body.quad(a, b, c, d, C.carbon); body.quad([a[0], yB, a[2]], [d[0], yB, d[2]], [c[0], yB, c[2]], [b[0], yB, b[2]], C.carbon); }
        const e = [sd * A[1], yB, Z(A[0])], f = [sd * B[1], yB, Z(B[0])]; if (sd > 0) body.quad(b, c, f, e, C.carbon); else body.quad(b, e, f, c, C.carbon); } }
    body.end();
    // (the middle 300 mm: down to the reference plane, the plank under it; a flat floor's middle at its own height)
    if (step) { bxU(body, 0, (K.refY + K.stepY) / 2 + 0.003, -0.45, -2.95, 0.15, (K.stepY - K.refY) / 2 + 0.003, C.carbon); bxU(body, 0, K.refY - K.plank / 2, -0.52, -2.92, 0.15, K.plank / 2, C.plank); }
    else bxU(body, 0, (K.refY + K.stepY) / 2 + 0.003, -0.45, -2.95, 0.15, (K.stepY - K.refY) / 2 + 0.003, C.carbon);
    // the diffuser: its floor rising from the rear axle to the back, its sides, and three strakes each side of the middle
    if (P.floor !== 'plain') { const u0 = -2.95, u1 = -3.40, y1 = 0.285, hw = 0.50, ramp = u => K.refY + (y1 - K.refY) * Math.pow(clamp((u0 - u) / (u0 - u1), 0, 1), 1.4);
    body.begin('shell', null, true, true);
    for (let k = 0; k < 6; k++) { const ua = u0 + (u1 - u0) * k / 6, ub = u0 + (u1 - u0) * (k + 1) / 6;
      body.quad([hw, ramp(ua), Z(ua)], [-hw, ramp(ua), Z(ua)], [-hw, ramp(ub), Z(ub)], [hw, ramp(ub), Z(ub)], C.carbon);
      body.quad([hw, ramp(ua) + 0.006, Z(ua)], [hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ua) + 0.006, Z(ua)], C.carbon); }
    body.end();
    for (const x of [hw, 0.33, 0.15, -0.15, -0.33, -hw]) { const side = Math.abs(x) === hw, top = u => side ? 0.33 : ramp(u) + 0.006;
      const poly = [[u0 + 0.05, K.refY + (side ? 0 : 0.0)], [u1, side ? K.refY + 0.01 : ramp(u1) - 0.095], [u1, top(u1)], [u0 + 0.05, top(u0 + 0.05) + (side ? 0 : 0.02)]];
      fm62Plate(body, Z, poly.map(p => [p[0], Math.min(p[1], side ? 0.33 : ramp(p[0]) + 0.006)]), x - 0.004, x + 0.004, C.carbon); } }
  }
''')

# ---- the front wing by kind and angle ----
between("  const fw = K.fw;\n  body.tag = 'chinLip';", "  // ---- the rear wing: endplates,", r'''  // (round 63: by kind - the first car's, a Formula 3000 car's two planes with lower endplates, a Formula 3 car's smaller
  // one - as wide as the build makes it; its flap's angle by the setting; or none)
  const FWK = FM63_FW[P.fw], fw = FWK ? Object.assign({}, K.fw, FWK, { hs: P.fws / 2 - 0.012 }) : null; if (fw) fw.fin = Math.min(fw.fin, fw.hs * 0.4);
  if (fw) { body.tag = 'chinLip'; const main = fm62Foil([fw.u0, fw.y + 0.012], fw.c, 0.07, 0.085, 0.045), flap = fm62Foil([fw.u0 - fw.c + 0.075, fw.y + 0.062], fw.fc, 0.42 + 0.03 * (P.fwa || 0), 0.075, 0.05);
    fm62Plate(body, Z, main, -fw.hs, fw.hs, C.carbon, null, 'wing');
    for (const sd of [1, -1]) fm62Plate(body, Z, flap, sd * fw.fin, sd * (fw.hs - 0.006), C.carbon, null, 'wing');
    const ek = (fw.ep - 0.042) / (0.272 - 0.042);
    for (const sd of [1, -1]) { const ep = [[0.895, 0.07], [0.895, 0.17], [0.845, 0.262], [0.66, 0.272], [0.50, 0.265], [0.48, 0.20], [0.50, 0.042], [0.86, 0.042]].map(q => [q[0], 0.042 + (q[1] - 0.042) * ek]);
      fm62Plate(body, Z, ep, sd * fw.hs, sd * (fw.hs + 0.012), C.base, null, 'wing');
      // (the number on its outer face)
      if (ek > 0.9) { const h = 0.06, W = num.length * 6 * h / 7 - h / 7, u0 = 0.70; spText(body, num, (a, v) => sd > 0 ? [fw.hs + 0.010, 0.13 + v, Z(u0 + W / 2 - a)] : [-(fw.hs + 0.010), 0.13 + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); } } // (painted on: within the wing's 1.4 m)
    for (const sd of [1, -1]) fm62Plate(body, Z, [[0.81, 0.085], [0.80, 0.252], [0.60, 0.246], [0.58, 0.085]], sd * 0.07 - 0.005, sd * 0.07 + 0.005, C.carbon);
    body.tag = ''; }
''')
# ---- the rear wing by kind and angle ----
between("  const rw = K.rw;\n  body.tag = 'lmWing';", "  // ---- barge boards between", r'''  // (round 63: by kind - the first car's three planes, a Formula 3000 car's, a Formula 3 car's with no beam wing - as wide
  // and as high as the build makes it; its flap's angle by the setting; or none)
  const rw = FM63_RW[P.rw] ? Object.assign({}, K.rw, FM63_RW[P.rw], { hs: P.rws / 2, top: P.rwh }) : null; if (rw && rw.top < 0.62) rw.beam = false;
  if (rw) { body.tag = 'lmWing'; const T = rw.top, eb = Math.max(0.33, Math.min(T - 0.5, 0.62)), ep = [[-3.080, eb], [-3.080, T - 0.145], [-3.120, T], [-3.450, T], [-3.450, eb + 0.09], [-3.330, eb - 0.03]];
    for (const sd of [1, -1]) { fm62Plate(body, Z, ep, sd * rw.hs, sd * (rw.hs - 0.012), C.base, null, 'wing');
      const h = 0.07, W = num.length * 6 * h / 7 - h / 7, u0 = -3.27, yn = (eb + T) / 2 - 0.09; spText(body, num, (a, v) => sd > 0 ? [rw.hs - 0.002, yn + v, Z(u0 + W / 2 - a)] : [-(rw.hs - 0.002), yn + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); } // (painted on: within its 1.0 m)
    const main = fm62Foil([-3.118, T - 0.137], rw.mc, 0.18, 0.11, 0.05), flap = fm62Foil([-3.118 - rw.mc * 0.775, T - 0.079], rw.fc, 0.52 + 0.03 * (P.rwa || 0), 0.09, 0.05), beam = fm62Foil([-3.105, 0.392], 0.175, 0.12, 0.11, 0.04);
    for (const f of rw.beam ? [main, flap, beam] : [main, flap]) fm62Plate(body, Z, f, -(rw.hs - 0.012), rw.hs - 0.012, C.carbon, null, 'wing');
    fm62Plate(body, Z, [[-3.16, 0.37], [-3.16, T - 0.129], [-3.30, T - 0.115], [-3.34, 0.37]], -0.006, 0.006, C.carbon, null, 'wing');
    body.tag = ''; }
''')
rep("  for (const sd of [1, -1]) fm62Plate(body, Z, [[-0.52, 0.098],", "  if (P.barge) for (const sd of [1, -1]) fm62Plate(body, Z, [[-0.52, 0.098],")

# ---- the exhausts: as many tailpipes as the engine's exhaust has ----
rep("  for (const sd of [1, -1]) { body.tag = 'exhaust'; const a = [sd * 0.235,", "  for (const sd of P.eng.tails === 2 ? [1, -1] : [1]) { body.tag = 'exhaust'; const a = [sd * 0.235,")

# ---- the wheels: each axle's at its own design's size ----
rep("  const wheelPos = [[K.trF / 2, 0, K.tyF], [-K.trF / 2, 0, K.tyF], [K.trR / 2, -S.wb, K.tyR], [-K.trR / 2, -S.wb, K.tyR]];",
    "  const wheelPos = [[P.trF / 2, 0, P.tyF], [-P.trF / 2, 0, P.tyF], [P.trR / 2, -2.95, P.tyR], [-P.trR / 2, -2.95, P.tyR]]; // (the rear axle's place as the first car's: Z moves it)")
rep("R = T.D / 2, W = T.W, hw = T.rw / 2, c = [x, R, Z(u)], rb = K.rimR;", "R = T.D / 2, W = T.W, hw = T.rw / 2, c = [x, R, Z(u)], rb = T.rimR, sw = R - rb;")
rep("    const prof = [[-hw - 0.004, rb + 0.016], [-W / 2 + 0.004, rb + 0.05], [-W / 2, rb + 0.1], [-W / 2 + 0.004, R - 0.032], [-W / 2 + 0.015, R - 0.008], [-W / 2 + 0.03, R], [0, R],\n"
    "      [W / 2 - 0.03, R], [W / 2 - 0.015, R - 0.008], [W / 2 - 0.004, R - 0.032], [W / 2, rb + 0.1], [W / 2 - 0.004, rb + 0.05], [hw + 0.004, rb + 0.016]];",
    "    // (round 63: the sidewall's shape in shares of its height, the tread's shoulders no further in than a fifth of its width)\n"
    "    const sx = Math.min(0.03, W * 0.2), prof = [[-hw - 0.004, rb + 0.016], [-W / 2 + 0.004, rb + 0.315 * sw], [-W / 2, rb + 0.63 * sw], [-W / 2 + 0.004, R - 0.2 * sw], [-W / 2 + sx / 2, R - 0.05 * sw], [-W / 2 + sx, R], [0, R],\n"
    "      [W / 2 - sx, R], [W / 2 - sx / 2, R - 0.05 * sw], [W / 2 - 0.004, R - 0.2 * sw], [W / 2, rb + 0.63 * sw], [W / 2 - 0.004, rb + 0.315 * sw], [hw + 0.004, rb + 0.016]];")
rep("    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i * 0.3,",
    "    // (round 63: a pressed steel wheel's dished disc in place of spokes)\n"
    "    if (T.whl === 'steel') fm62Lathe(body, c, sd, [[hw - 0.07, 0.05], [hw - 0.04, rb * 0.5], [hw - 0.06, rb - 0.012]], 20, () => C.rimL, 'rim');\n"
    "    else for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i * 0.3,")
rep("    ckCyl(body, [x + sd * (hw - 0.07), R, Z(u)], [x + sd * (hw - 0.02), R, Z(u)], 0.05, C.rimL, 12, true);", "    ckCyl(body, [x + sd * Math.max(0, hw - 0.07), R, Z(u)], [x + sd * (hw - 0.02), R, Z(u)], 0.05, C.rimL, 12, true);")

# ---- the driver: his gear lever where the gearbox has one, a clutch pedal then ----
rep("    const CR = crewBuild({ era: CE, drv: CDR, lever: 'paddle', solo: true,", "    // (round 63: a gearbox shifted by a lever has it by his right hand, beside the wheel, and a clutch pedal)\n"
    "    const LV = P.lever === 'H' || P.lever === 'seq' || P.lever === 'auto' ? P.lever : 'paddle', lvB = LV === 'paddle' ? null : [-0.2, 0.37, Z(-1.07)], lvT = LV === 'paddle' ? null : [-0.2, LV === 'H' ? 0.5 : 0.53, Z(-1.105)];\n"
    "    const CR = crewBuild({ era: CE, drv: CDR, lever: LV, solo: true,")
rep("style: CE.wheel.style, flat: !!CE.wheel.flat }, leverBase: null, leverTop: null, hb,", "style: CE.wheel.style, flat: !!CE.wheel.flat }, leverBase: lvB, leverTop: lvT, hb,")
rep("knee: FT.knee, noClutch: FT.noClutch },", "knee: FT.knee, noClutch: LV === 'paddle' || LV === 'auto' },")
rep("    crewR = Object.assign(CR, { era: CE, drv: CDR, lever: 'paddle', leverBase: [0, 0, 0], leverTop: [0, 0, 0.1], hb,", "    crewR = Object.assign(CR, { era: CE, drv: CDR, lever: LV, leverBase: lvB || [0, 0, 0], leverTop: lvT || [0, 0, 0.1], hb,")

# ---- the dash: the bulkhead, the display's bezel, the neutral button and switches beside it ----
rep("  fm62Box(cab, Z, [0, 0.60, -1.03], [0.2, 0.03, 0.035], C.carbon2);",
    "  // (round 63: the display's panel on the bulkhead's face, leaned back to face the driver; the red neutral button and\n"
    "  // three switches on its right, a button on its left)\n"
    "  fm62Box(cab, Z, [0, 0.595, -1.03], [0.215, 0.06, 0.035], C.carbon2); if (P.dash === 'lcd') fm62Box(cab, Z, [0, 0.668, -1.03], [0.066, 0.02, 0.035], C.carbon2); // (the shift lights' own pod on its top edge)\n"
    "  ckCyl(cab, [-0.128, 0.565, Z(-1.064)], [-0.128, 0.568, Z(-1.076)], 0.011, C.red, 10, true);\n"
    "  for (let i = 0; i < 3; i++) ckCyl(cab, [-0.16 - i * 0.017, 0.60, Z(-1.064)], [-0.16 - i * 0.017, 0.608, Z(-1.082)], 0.0035, C.metal, 6, true);\n"
    "  ckCyl(cab, [0.132, 0.545, Z(-1.064)], [0.132, 0.547, Z(-1.072)], 0.007, C.black, 8, true);")

# ---- assembly: the wheels' places, the display's mesh, the rig's figures ----
rep("    cabMesh = new THREE.SkinnedMesh(geo(cab, true, true), kit.mats.interior); cabMesh.name = 'InteriorMesh'; cabMesh.receiveShadow = true; bodyG.add(cabMesh);",
    "    cabMesh = new THREE.SkinnedMesh(geo(cab, true, true), kit.mats.interior); cabMesh.name = 'InteriorMesh'; cabMesh.receiveShadow = true; bodyG.add(cabMesh);\n"
    "    // (round 63: the display, a lit picture on the bulkhead's panel: see fm63Dash)\n"
    "    dash = fm63Dash(P.dash, P.red || S.redline || 16000, !!(P.eng && P.eng.air)); { const mat = new THREE.MeshBasicMaterial({ map: dash.tex, toneMapped: false }), part = (w, h, y, u0, u1, v0, v1, name) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;\n"
    "        uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); const m = new THREE.Mesh(g, mat); m.name = name; m.position.set(0, y, Z(-1.0665)); m.rotation.y = Math.PI; bodyG.add(m); return m; };\n"
    "      dash.mesh = part(0.176, 0.0606, 0.576, 0, 1, 0, 1 - 28 / 160, 'DashScreen'); dash.leds = part(0.11, 0.0169, 0.672, 104 / 384, 280 / 384, 1 - 27 / 160, 1, 'DashLights'); dash.leds.visible = P.dash === 'lcd'; }")
rep("let cabMesh = null, crewMesh = null, crewLow = null, crewBones = null;", "let cabMesh = null, crewMesh = null, crewLow = null, crewBones = null, dash = null;")
rep("id, root, tilt, body: bodyG, wheels, wheelR: (K.tyF.D + K.tyR.D) / 4, wheelRAx: [K.tyF.D / 2, K.tyR.D / 2], flame, I, eye, hood, tail,", "id, root, tilt, body: bodyG, wheels, wheelR: (P.tyF.D + P.tyR.D) / 4, wheelRAx: [P.tyF.D / 2, P.tyR.D / 2], flame, I, eye, hood, tail,")
rep("cab: { axles: [Z(0), Z(-S.wb)],", "cab: { axles: [Z(0), Z(-2.95)],")
rep("speedo: 0, design: D, lkHead: null, shift35: null, display: null, formula: true,", "speedo: 0, design: D, lkHead: null, shift35: null, display: dash ? { kind: 'lcd', scale: dash.scale } : null, formula: true,")
rep("      if (t.backfire != null) flame.visible = !!t.backfire;\n", "      if (t.backfire != null) flame.visible = !!t.backfire;\n      if (t.screen && dash) dash.draw(t.screen);\n")
rep("  if (!ghost) rig.mech = fm62Mech(rig, S, Z);", "  if (!ghost) rig.mech = fm62Mech(rig, S, Z, P);")

# ---- the running gear by kind ----
rep("function fm62Mech(rig, S, Z) {", "function fm62Mech(rig, S, Z, P) {")
rep("  const obox = (f, c, u, v, h, k) => parts.push({ t: 'obox', f, c, u, v, h, k });\n",
    "  const obox = (f, c, u, v, h, k) => parts.push({ t: 'obox', f, c, u, v, h, k });\n"
    "  const coil = (a, b, Rc, r, turns, k) => parts.push({ t: 'coil', a, b, R: Rc, r, turns, k });\n"
    "  // (round 63: the running gear by its kind and the brakes by theirs)\n"
    "  const beam = P.susp === 'beam', outb = P.susp === 'outboard', Ci = col('#6d7175'), Csp = col('#b3261e'), Cst = col('#8a8f94'), hx = (P.trF / 2);\n"
    "  // (a beam axle's two tubes across the nose, ahead of the front wheels)\n"
    "  if (beam) for (const dy of [0.062, -0.062]) tube(B(hx - 0.13, rig.wheels[0].piv.position.y + dy, 0.16), B(-(hx - 0.13), rig.wheels[0].piv.position.y + dy, 0.16), 0.021, Cst, { n: 8, cap: true });\n")
between("    const UO = Wp(i, -sd * xo, yU, 0), LO = Wp(i, -sd * (xo + 0.004), yL, 0);", "    // the upright: a casting inside the wheel", r'''    const UO = Wp(i, -sd * xo, yU, 0), LO = Wp(i, -sd * (xo + 0.004), yL, 0);
    if (beam && fr) {
      // a trailing arm from each of the beam's tubes back to the stub axle; a damper from the upper arm up to the tub
      for (const dy of [0.062, -0.062]) tube(B(sd * (P.trF / 2 - 0.13), R + dy, 0.16), Wp(i, -sd * 0.115, dy, 0), 0.016, Cst, { n: 6 });
      tube(Wp(i, -sd * 0.13, 0.062, 0.02), B(sd * 0.14, 0.5, 0.06), 0.016, Cs, { n: 6 });
    } else if (beam) {
      // a swing axle: the axle's tube from the gearbox out to the hub, a radius arm forward to the frame, a coil-over
      // from the hub up to the frame
      tube(B(sd * 0.11, 0.3, -2.95), Wp(i, -sd * 0.1, 0, 0), 0.03, Cst, { n: 8 });
      tube(B(sd * 0.3, 0.2, -2.45), Wp(i, -sd * 0.12, -0.05, 0.02), 0.014, Cw, { n: 6 });
      coil(Wp(i, -sd * 0.14, 0.03, -0.03), B(sd * 0.2, 0.58, -2.99), 0.032, 0.006, 7, Csp); tube(Wp(i, -sd * 0.14, 0.03, -0.03), B(sd * 0.2, 0.58, -2.99), 0.014, Cs, { n: 6 });
    } else {
    // wishbones: two legs each to the tub (front) or the gearbox (rear), faired
    const inU = fr ? [[0.150, 0.455, 0.17], [0.162, 0.468, -0.17]] : [[0.17, 0.43, -2.76], [0.155, 0.44, -3.07]];
    const inL = fr ? [[0.120, 0.250, 0.21], [0.134, 0.232, -0.22]] : [[0.18, 0.175, -2.74], [0.14, 0.185, -3.10]];
    for (const p of inU) tube(B(sd * p[0], p[1], p[2]), UO, 0.0115, Cw, { n: 6 });
    for (const p of inL) tube(B(sd * p[0], p[1], p[2]), LO, 0.0125, Cw, { n: 6 });
    // push-rod: from the lower wishbone's outer end to its rocker; or (outboard) a coil spring over a damper from the
    // lower wishbone up to the tub's or the gearbox's top, in the airstream
    if (outb) { const a = Wp(i, -sd * (xo + 0.05), yL + 0.02, 0), b = fr ? B(sd * 0.165, 0.5, 0.0) : B(sd * 0.175, 0.47, -2.93); coil(a, b, 0.03, 0.006, 8, Csp); tube(a, b, 0.013, Cs, { n: 6 }); }
    else tube(Wp(i, -sd * (xo + 0.03), yL + 0.012, 0), fr ? B(sd * 0.095, 0.545, -0.02) : B(sd * 0.105, 0.43, -2.98), 0.0105, Cs, { n: 6 });
    }
    // track rod (front, from the rack) or toe link (rear)
    if (fr) { const a = [-sd * (xo + 0.01), 0.06, 0.1]; arm.push(a); tube(Rk(sd * 0.135, 0.4, 0.12), Wp(i, a[0], a[1], a[2]), 0.0095, Cw, { n: 6 }); }
    else if (!beam) tube(B(sd * 0.16, 0.27, -3.12), Wp(i, -sd * (xo + 0.006), -0.06, -0.11), 0.0095, Cw, { n: 6 });
''')
between("    // the disc (carbon, 278 mm), its bell, the caliper behind the axle, the duct facing the airflow", "    // the rear driveshafts: from the gearbox's outputs", r'''    // the brake: a carbon disc (278 mm), or an iron one, its caliper behind the axle and its duct facing the airflow; or
    // a drum; none of them wider than the wheel has room for
    const xd = -sd * (fr ? 0.055 : 0.07), rD = Math.min(0.139, (fr ? P.tyF : P.tyR).rimR - 0.022);
    if (P.brk === 'drum') ring('s' + i, xd - 0.03, xd + 0.03, 0.03, Math.min(0.118, rD), Ci, Cdk, Ci);
    else { ring('s' + i, xd - (P.brk === 'iron' ? 0.011 : 0.016), xd + (P.brk === 'iron' ? 0.011 : 0.016), rD * 0.61, rD, P.brk === 'iron' ? Ci : Cd, Cdk, Cdk);
      obox('w' + i, [xd, 0.0, -(rD - 0.014)], [0, 1, 0], [0, 0, 1], [0.03, rD * 0.5, 0.022], Cc);
      if (P.brk === 'carbon') obox('w' + i, [-sd * (xo - 0.005), -0.02, 0.1], [0, 1, 0], [0, 0, 1], [0.035, 0.05, 0.06], Cw); }
''')
rep("    if (!fr) { const g = B(sd * 0.13, 0.31, -2.95),", "    if (fr && P.drive !== 'RWD') { const g = B(sd * 0.09, R, 0), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.015, Cb, { n: 6, spin: 's' + i }); }\n    if (!fr && !beam && P.drive !== 'FWD') { const g = B(sd * 0.13, 0.31, -2.95),")
rep("  P0.getCarPhysicsConfig = function (id) { const P = g0.call(this, id), D = this.designs[id]; if (P && D && D.formula) P.drivetrain.gearbox.type = `${P.sim.gears.length}-speed sequential, semi-automatic, shifted by paddles behind the wheel`; return P; }; }",
    "  P0.getCarPhysicsConfig = function (id) { const P = g0.call(this, id), D = this.designs[id], S = this.specOf(id), lv = S && S.lever;\n"
    "    if (P && D && D.formula) P.drivetrain.gearbox.type = lv === 'H' ? `${P.sim.gears.length}-speed, shifted by a lever through a gate` : lv === 'sequential' ? `${P.sim.gears.length}-speed sequential, shifted by a lever` : `${P.sim.gears.length}-speed sequential, semi-automatic, shifted by paddles behind the wheel`; return P; }; }")

# ---- what it meets the ground and walls with: by its parts, at its wheelbase ----
between("function fm62Shell(S, K, y0, pts) {", "\n}\n", r'''function fm62Shell(S, K, y0, pts) {
  // (the body raised by the setup's ride heights: its centre of gravity by their mean, dcg, as the hull's floor is - the
  // rake they give it, the rear higher than the front, is the body's own pitch as the car stands)
  // (round 63: the points of the parts it has - no plank's under a flat floor, no diffuser's without one, no wings'
  // without them, no sidepods' without them - each at its place for the car's wheelbase)
  const Q = fm63P(S), M = fm63M(Q.wb), step = Q.floor === 'step', fy = step ? 0.095 : 0.045, pods = Q.pods === 'full', hw = pods ? 0.66 : 0.42, FW = FM63_FW[Q.fw], RW = FM63_RW[Q.rw] ? { hs: Q.rws / 2, top: Q.rwh } : null, fhs = FW ? Q.fws / 2 - 0.012 : 0;
  const aF = S.wb * (1 - S.wf), dcg = (K.sp.rhF || 0) * S.wf + (K.sp.rhR || 0) * (1 - S.wf), P = (x, y, u, o) => pts.push(Object.assign({ v: [x, y0 + y + dcg, M(u) + aF] }, o || {}));
  const py = step ? 0.035 : 0.045;
  for (const u of [-0.55, -1.7, -2.9]) P(0, py, u, { floor: true }); for (const s of [1, -1]) P(s * 0.14, py, -1.2, { floor: true });
  for (const s of [1, -1]) { P(s * hw, fy, -1.3, { floor: true }); P(s * Math.min(0.6, hw), fy, -2.45, { floor: true }); P(s * 0.4, fy, -0.45, { floor: true });
    if (FW) { P(s * fhs, 0.042, 0.88, { floor: true }); P(s * fhs, 0.042, 0.52, { floor: true }); }
    if (Q.floor !== 'plain') { P(s * 0.48, 0.05, -3.0, { floor: true }); P(s * 0.45, 0.11, -3.38, { floor: true }); } }
  if (FW) P(0, 0.075, 0.75, { floor: true });
  P(0, 0.29, 0.99); P(0, 0.31, -3.45); P(0, 0.95, -1.85); if (Q.cover === 'airbox') P(0, 0.95, -2.02); P(0, 0.91, -1.575); if (Q.cover !== 'none') P(0, Q.cover === 'airbox' ? 0.65 : 0.52, -2.85);
  for (const s of [1, -1]) { if (RW) { P(s * RW.hs, RW.top, -3.12); P(s * RW.hs, RW.top, -3.45); P(s * RW.hs, 0.6, -3.3, { side: true }); }
    P(s * 0.39, 0.70, -1.3); P(s * 0.38, 0.76, -1.75);
    if (pods) { P(s * 0.70, 0.55, -1.5); P(s * 0.6, 0.45, -2.4); P(s * 0.70, 0.3, -1.3, { side: true }); P(s * 0.69, 0.3, -2.0, { side: true }); } else { P(s * 0.39, 0.4, -1.4, { side: true }); P(s * 0.34, 0.4, -2.0, { side: true }); }
    if (FW) { P(s * fhs, 0.15, 0.7, { side: true }); P(s * fhs, 0.042 + (FW.ep - 0.042) * 0.98, 0.88, { side: true }); }
    P(s * 0.12, 0.33, 0.85, { side: true }); }''')

# ---- the name on the sidepods: the build's own, in the font's letters (all of them now), as big as fits ----
rep("      const name = 'BALLISTA', h = 0.075, W = name.length * 6 * h / 7 - h / 7, u0 = -1.40, y0 = mid(P[2]) + 0.05, xo = 0.697;",
    "      const name = String(FMP.name || 'BALLISTA').toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 14) || 'BALLISTA', h = Math.min(0.075, 0.6 * 7 / (name.length * 6)), W = name.length * 6 * h / 7 - h / 7, u0 = -1.40, y0 = mid(P[2]) + 0.05, xo = 0.697;")
rep("  const P = fm63P(S), M = fm63M(P.wb);\n", "  const P = fm63P(S), M = fm63M(P.wb), FMP = P;\n")
rep("Object.assign(SP_FONT, {", "Object.assign(SP_FONT, { D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'], F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'], G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],\n"
    "  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'], J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'], K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],\n"
    "  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'], Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],\n"
    "  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'], W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],\n"
    "  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'], Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'], Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],")
open(os.path.join(P, 'r63_fm.js'), 'w', encoding='utf8').write(s)
print('r63_fm.js', len(s))
