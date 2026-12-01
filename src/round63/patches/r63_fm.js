// ==== ROUND 62: THE FORMULA CAR ====
// The Ballista V10: an open-wheeled single-seater of our own design, drawn to the published sizes of a 1996 Formula
// One car and to the rules such a car was built to (the FIA's 1996 technical regulations): wheelbase 2.95 m, tracks
// 1.70 m front and 1.618 m rear, 4.45 m long over its nose and rear wing, 2.0 m wide over its tyres, 0.95 m to the top
// of its roll hoop; its front wing no wider than 1.4 m and no more than 0.9 m ahead of the front axle, its body between
// the wheels no wider than 1.4 m, its rear wing no wider than 1.0 m, no higher than 0.8 m over the floor's reference
// plane and no more than 0.5 m behind the rear axle; a stepped floor 50 mm over a 300 mm wide plank; 13-inch wheels on
// slicks, 648 mm by 292 mm at the front and 660 mm by 381 mm at the rear. Its shapes, colours and name are its own.
// Built here rather than by the car kit's loft (a closed body round two seats side by side): a tub, a raised nose, the
// cockpit open over one driver, sidepods, an engine cover rising to the airbox over the driver's head, the wings, the
// floor and diffuser, the wheels; its running gear (wishbones, push-rods, track rods, driveshafts, uprights, discs,
// calipers and brake ducts) drawn by MechParts' parts, so that it follows the wheels as they rise, fall and steer.
// Its driver is the crew's own model (crew.js), as every car's: alone in the cockpit, moved by the crew's animation.
// Design frame: u (m) ahead of the front axle, x to the car's left, y up from the road, the car at rest.
const FM62 = {
  wb: 2.95, trF: 1.70, trR: 1.618, len: 4.45, wid: 2.0, hgt: 0.95,
  // the wheels (m): diameter and width of each axle's tyre, and its rim (13 in: the bead seat's radius) and rim width
  tyF: { D: 0.648, W: 0.292, rw: 0.2794 }, tyR: { D: 0.660, W: 0.381, rw: 0.348 }, rimR: 0.1651,
  // the floor: the reference plane (the plank's top, the floor's lowest face) and the step plane 50 mm over it
  refY: 0.045, stepY: 0.095, plank: 0.01,
  // the tub and nose, front to back: u, the outer half-width over the shoulders (w) and at the floor (wb), the floor's
  // height (y0), the top's height on the middle (yt, a closed section) or the cockpit's floor (cy, the cockpit open:
  // down on the tub's floor, the driver sitting on it), the sill's height (ys) and the cockpit's half-width (cw)
  tub: [
    //  u       w      wb     y0     yt     ys     cw     cy
    [0.998, 0.016, 0.010, 0.288, 0.302, 0.296, 0.010, null],
    [0.985, 0.040, 0.026, 0.274, 0.316, 0.302, 0.026, null],
    [0.965, 0.062, 0.042, 0.259, 0.343, 0.322, 0.040, null],
    [0.920, 0.078, 0.053, 0.251, 0.364, 0.340, 0.050, null],
    [0.800, 0.096, 0.064, 0.245, 0.398, 0.372, 0.061, null],
    [0.620, 0.112, 0.076, 0.242, 0.440, 0.412, 0.072, null],
    [0.420, 0.128, 0.088, 0.239, 0.484, 0.454, 0.082, null],
    [0.200, 0.146, 0.101, 0.231, 0.528, 0.496, 0.093, null],
    [-0.040, 0.166, 0.116, 0.212, 0.570, 0.535, 0.105, null],
    [-0.300, 0.198, 0.138, 0.175, 0.608, 0.570, 0.124, null],
    [-0.560, 0.244, 0.166, 0.134, 0.638, 0.598, 0.152, null],
    [-0.800, 0.298, 0.200, 0.104, 0.662, 0.622, 0.192, null],
    [-1.000, 0.340, 0.228, 0.095, 0.680, 0.642, 0.232, null],
    [-1.005, 0.341, 0.229, 0.095, null, 0.643, 0.232, 0.100],
    [-1.120, 0.356, 0.236, 0.095, null, 0.650, 0.243, 0.100],
    [-1.280, 0.372, 0.244, 0.095, null, 0.664, 0.250, 0.100],
    [-1.440, 0.384, 0.249, 0.095, null, 0.698, 0.250, 0.100],
    [-1.590, 0.388, 0.251, 0.095, null, 0.742, 0.246, 0.100],
    [-1.710, 0.385, 0.251, 0.095, null, 0.758, 0.228, 0.100],
    [-1.795, 0.378, 0.250, 0.095, null, 0.760, 0.196, 0.100],
    [-1.800, 0.378, 0.250, 0.095, 0.782, 0.760, 0.196, null],
    [-1.930, 0.362, 0.246, 0.095, 0.772, 0.752, 0.190, null],
    [-2.080, 0.332, 0.236, 0.095, 0.742, 0.722, 0.180, null]
  ],
  // the cockpit: its opening from u -1.005 to -1.80; the driver's eye and the steering wheel's middle. The driver is the
  // crew's model (crew.js), seated as the eye puts him: with his eye 0.74 m up he lies back some 43 degrees, the hips low
  // on a seat moulded to the floor (seat.floor: the floor his cushion is reckoned from), and his helmet's top comes 0.91
  // m up, under the airbox's 0.95 as in the period's photographs. His feet (feet): the pedals across from his middle
  // (clutch: none - a paddle behind the wheel instead; brake; throttle), his left foot's rest, his ankles' height, how far
  // forward they reach (u: the rules' feet behind the front axle) and his knees' least bend (degrees): legs out along
  // the nose, the feet raised
  eye: [0, 0.74, -1.505], swheel: [0, 0.53, -1.165],
  seat: { floor: 0.105 }, feet: { pedX: [0.11, 0.03, -0.065], restX: 0.10, ankY: 0.27, zMax: -0.30, knee: 140, noClutch: true },
  // the sidepods (each side): u, the outer half-width, the top's height, the inner half-width (inside the tub)
  pod: [[-1.150, 0.680, 0.520, 0.20], [-1.230, 0.700, 0.562, 0.20], [-1.480, 0.700, 0.574, 0.20], [-1.800, 0.690, 0.562, 0.20],
    [-2.100, 0.660, 0.522, 0.20], [-2.380, 0.605, 0.462, 0.19], [-2.580, 0.530, 0.402, 0.17], [-2.760, 0.430, 0.338, 0.15]],
  // the engine cover and airbox: u, the top's height, its half-width up there, the height its sides come down to and their
  // half-width there
  cover: [[-1.800, 0.940, 0.100, 0.740, 0.150], [-1.830, 0.950, 0.106, 0.700, 0.180], [-1.950, 0.950, 0.112, 0.600, 0.240],
    [-2.100, 0.932, 0.118, 0.480, 0.300], [-2.350, 0.875, 0.124, 0.390, 0.318], [-2.600, 0.775, 0.126, 0.320, 0.296], [-2.850, 0.650, 0.118, 0.272, 0.252],
    [-3.050, 0.545, 0.102, 0.252, 0.198], [-3.220, 0.455, 0.084, 0.250, 0.140], [-3.300, 0.412, 0.064, 0.262, 0.100]],
  // the wings' places: the front wing's span (half), chord and height; the rear wing's endplates (half-span), top
  fw: { hs: 0.688, u0: 0.885, c: 0.315, y: 0.072, flapIn: 0.205 }, rw: { hs: 0.500, top: 0.845, u1: -3.450 },
  // the hull for what the car strikes (from the middle of the wheelbase)
  livery: { base: '#0e6b67', band: '#f2eee4', pin: '#ff7a1f' }
};
// (the lettering's font, as the special vehicles' - five by seven cells - with the figures and letters the car's needs)
Object.assign(SP_FONT, { D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'], F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'], G: ['01110', '10001', '10000', '10111', '10001', '10001', '01111'],
  H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'], J: ['00111', '00010', '00010', '00010', '00010', '10010', '01100'], K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'], P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'], Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'], V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'], W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
  X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'], Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'], Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'], I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'], S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'], 1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'], 2: ['01110', '10001', '00001', '00010', '00100', '01000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'], 4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'], 5: ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
  6: ['00110', '01000', '10000', '11110', '10001', '10001', '01110'], 7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'], 8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00010', '01100'] });
const fm62C = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// how far the cockpit's walls stand out at the elbows' height beyond its opening (the sides' padding overhangs the room
// inside: at most 5 cm, as the tub's side has room for)
const fm62Eb = (w, cw) => Math.min(0.05, (w - cw) * 0.45);
// the cockpit's half-width at a station (as fm62TubLoop's open section: q its figures from w on) and height y; 9 over
// the sides' tops
function fm62Wall(q, y) { const [w, , , , ys, cw, cy] = q, r = Math.min(0.05, (ys - cy) * 0.3), y1 = cy + r, ym = (cy + r + ys) / 2, eb = fm62Eb(w, cw);
  return y > ys ? 9 : y <= y1 ? cw : y <= ym ? cw + eb * (y - y1) / (ym - y1) : cw + eb * (ys - y) / (ys - ym); }
// a closed section of the tub or nose, or one through the open cockpit, as a loop of [x, y] round it (the same number of
// points every section, so that each is joined to the next): from the top's middle (or the cockpit floor's) out to the
// left (+x) sill, over the shoulder, down the side, under, and back up the right side - clockwise seen from ahead
function fm62TubLoop(q) {
  const half = [], [w, wb, y0, yt, ys, cw, cy] = q;
  if (cy == null) for (const t of [0, 0.3, 0.55, 0.75, 0.88, 0.96, 1]) half.push([cw * t, ys + (yt - ys) * (1 - t * t)]);
  else { const r = Math.min(0.05, (ys - cy) * 0.3); half.push([0, cy], [cw * 0.5, cy], [cw - r, cy], [cw - r * 0.29, cy + r * 0.29], [cw, cy + r], [cw + fm62Eb(w, cw), (cy + r + ys) / 2], [cw, ys]); }
  const H = ys - y0, rs = Math.min(0.05, H * 0.28, (w - cw) * 0.8), rb = Math.min(0.035, H * 0.2, wb * 0.4), ys2 = ys - Math.min(0.03, (w - cw) * 0.15);
  half.push([cw + (w - cw - rs) * 0.5, (ys + ys2) / 2 + 0.004], [w - rs, ys2], [w - rs * 0.29, ys2 - rs * 0.29], [w, ys2 - rs]);
  const sy = ys2 - rs, ey = y0 + rb; half.push([(w + wb) / 2 + 0.006, (sy + ey) / 2]);
  half.push([wb, ey], [wb - rb * 0.29, y0 + rb * 0.29], [wb - rb, y0], [(wb - rb) * 0.5, y0], [0, y0]);
  return half.concat(half.slice(1, -1).reverse().map(p => [-p[0], p[1]]));
}
// a sidepod's section (the left one's): from the top's inner edge out over the rounded top to the side, down it, under
// along the floor and up the inside - clockwise seen from ahead (the right one's its mirror, wound back)
function fm62PodLoop(q, y0) {
  const [, xo, yt, xi] = q, h = yt - y0, r = Math.min(0.12, h * 0.42), rb = 0.02, out = [];
  out.push([xi, yt], [(xi + xo - r) / 2, yt + 0.006], [xo - r, yt]);
  for (const a of [0.25, 0.5, 0.75]) out.push([xo - r + r * Math.sin(a * Math.PI / 2), yt - r + r * Math.cos(a * Math.PI / 2)]);
  out.push([xo, yt - r], [xo - 0.004, (yt - r + y0 + rb) / 2], [xo - 0.01, y0 + rb], [xo - 0.01 - rb * 0.7, y0 + rb * 0.3], [xo - 0.01 - rb, y0], [(xi + xo) / 2, y0], [xi, y0], [xi, (y0 + yt) / 2]);
  return out;
}
// the engine cover's section: a narrow rounded top over the engine, its sides sweeping out and down to meet the sidepods
function fm62CoverLoop(q) {
  const [, yt, wt, yb, wbb] = q, half = [], r = Math.min(wt * 0.9, 0.08);
  half.push([0, yt], [wt * 0.45, yt - 0.003]);
  for (const a of [0.3, 0.6, 0.85]) half.push([wt - r + r * Math.sin(a * Math.PI / 2), yt - r + r * Math.cos(a * Math.PI / 2)]);
  half.push([wt, yt - r]);
  const yA = yt - r, sp = (t, e) => [wt + (wbb - wt) * Math.pow(t, e), yA + (yb - yA) * t];
  for (const t of [0.25, 0.5, 0.75]) half.push(sp(t, 1.6));
  half.push([wbb, yb], [wbb * 0.5, yb], [0, yb]);
  return half.concat(half.slice(1, -1).reverse().map(p => [-p[0], p[1]]));
}
// a loft through sections (rows: { z, pts }, front to back, every loop wound the same and as long), its faces outward;
// col(i, j, c) the colour of the face between points i and i + 1 of rows j and j + 1 (c its middle); its ends closed
function fm62Loft(s, rows, col, capF, capB, kind) {
  s.begin(kind || 'shell', null, true, true);
  const P = (r, i) => { const p = r.pts[i]; return [p[0], p[1], r.z]; }, n = rows[0].pts.length;
  for (let j = 0; j < rows.length - 1; j++) { const A = rows[j], B = rows[j + 1];
    for (let i = 0; i < n; i++) { const i2 = (i + 1) % n, a = P(A, i), b = P(A, i2), c = P(B, i2), d = P(B, i), m = [(a[0] + b[0] + c[0] + d[0]) / 4, (a[1] + b[1] + c[1] + d[1]) / 4, (a[2] + b[2] + c[2] + d[2]) / 4];
      s.quad(a, b, c, d, col(i, j, m)); } }
  const cap = (r, front, k) => { const T = ckEars(r.pts); for (const t of T) { const a = P(r, t[0]), b = P(r, t[1]), c = P(r, t[2]); if (front) s.tri(a, c, b, k); else s.tri(a, b, c, k); } };
  if (capF) cap(rows[0], true, capF); if (capB) cap(rows[rows.length - 1], false, capB);
  s.end();
}
// a flat shape in the side view (poly: [u, y] points, in the design frame) made a plate from x0 to x1 (xAt(u): an
// offset across for a curved one)
function fm62Plate(s, Z, poly, x0, x1, k, xAt, kind) {
  const n = poly.length, T = ckEars(poly), X = (p, x) => [x + (xAt ? xAt(p[0]) : 0), p[1], Z(p[0])];
  let A = 0; for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; A += a[0] * b[1] - b[0] * a[1]; }
  s.begin(kind || 'plate', null, true, true); const lo = Math.min(x0, x1), hi = Math.max(x0, x1), cw = A < 0;
  for (const t of T) { const a = poly[t[0]], b = poly[t[1]], c = poly[t[2]];
    // (the face at hi looks along +x: seen from +x, u to the left... wound so that each face looks out)
    if (cw) { s.tri(X(a, hi), X(c, hi), X(b, hi), k); s.tri(X(a, lo), X(b, lo), X(c, lo), k); } else { s.tri(X(a, hi), X(b, hi), X(c, hi), k); s.tri(X(a, lo), X(c, lo), X(b, lo), k); } }
  for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; if (cw) s.quad(X(a, lo), X(b, lo), X(b, hi), X(a, hi), k); else s.quad(X(a, hi), X(b, hi), X(b, lo), X(a, lo), k); }
  s.end();
}
// a wing's section (in the side view): leading edge at [u, y], chord c along the way back and up at angle a (rad; up
// toward the trailing edge for downforce), its thickness t of the chord and camber m (the lower face the rounder: a
// wing turned over), as a loop
function fm62Foil(le, c, a, t, m, n) {
  n = n || 9; const up = [], lo = [], dir = [-Math.cos(a), Math.sin(a)], nr = [Math.sin(a), Math.cos(a)];
  for (let i = 0; i <= n; i++) { const x = (1 - Math.cos(Math.PI * i / n)) / 2, yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x), yc = -m * 4 * x * (1 - x);
    const pt = h => [le[0] + dir[0] * x * c + nr[0] * h * c, le[1] + dir[1] * x * c + nr[1] * h * c]; up.push(pt(yc + Math.max(yt, 0.002))); lo.push(pt(yc - Math.max(yt, 0.002))); }
  return up.concat(lo.slice(1, -1).reverse());
}
// a ring of a lathe: profile [[a, r], ...] (a along the axle, outward from the car; r from it) round an axle at c, on side
// sd (+1 the left), n segments; col(i, m) each band's colour
function fm62Lathe(s, c, sd, prof, n, col, kind) {
  s.begin(kind || 'tyre', c, true);
  const at = (p, k) => { const th = k / n * Math.PI * 2; return [c[0] + sd * p[0], c[1] + p[1] * Math.cos(th), c[2] + p[1] * Math.sin(th)]; };
  for (let i = 0; i < prof.length - 1; i++) { const k0 = col(i); for (let k = 0; k < n; k++) s.quad(at(prof[i], k), at(prof[i + 1], k), at(prof[i + 1], k + 1), at(prof[i], k + 1), k0); }
  s.end();
}
// a box in the side view's frame: centre [x, y, u], half-sizes [hx, hy, hu], turned by a about x (pitch) and b about y
function fm62Box(s, Z, c, h, k, a, b, kind) { ckBox(s, [c[0], c[1], Z(c[2])], [h[0] * 2, h[1] * 2, h[2] * 2], k, [a || 0, b || 0, 0]); if (kind) s.parts[s.parts.length - 1].kind = kind; }
// an ellipsoid (centre c in the body frame, half-sizes r) as rings and segments; col(p) the colour at a point (in its
// own frame, normalised)
function fm62Blob(s, c, r, nu, nv, col, kind) {
  s.begin(kind || 'shell', c, true);
  const P = (i, j) => { const th = Math.PI * i / nu, ph = 2 * Math.PI * j / nv, q = [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; return { p: [c[0] + r[0] * q[0], c[1] + r[1] * q[1], c[2] + r[2] * q[2]], q }; };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P(i, j), b = P(i, j + 1), cc = P(i + 1, j + 1), d = P(i + 1, j), m = [(a.q[0] + cc.q[0]) / 2, (a.q[1] + cc.q[1]) / 2, (a.q[2] + cc.q[2]) / 2];
    s.quad(a.p, b.p, cc.p, d.p, col(m)); }
  s.end();
}

// the car's rig, as the car kit's (see RallyCarKit.buildRig's end: the same parts, by the same names)
// ==== ROUND 63: the car built from parts ====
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
function fm62BuildRig(kit, id, o = {}) {
  const S = kit.specOf(id), D = kit.designs[id], ghost = !!o.ghost, K = FM62, L = Object.assign({}, K.livery, D.livery || {});
  const P = fm63P(S), M = fm63M(P.wb), FMP = P;
  const aF = S.wb * (1 - S.wf), Z = u => M(u) + aF; // (the body frame's z, from the centre of gravity, of a place u)
  // (a box between two places along the car, each moved as the wheelbase moves it)
  const bxU = (s, x, y, u0, u1, hx, hy, k) => ckBox(s, [x, y, (Z(u0) + Z(u1)) / 2], [hx * 2, hy * 2, Math.abs(Z(u0) - Z(u1))], k);
  const body = ckSink('BodyMesh'), trim = ckSink('TrimMesh'), glass = ckSink('GlassMesh'), cab = ckSink('InteriorMesh');
  const C = { base: fm62C(L.base), band: fm62C(L.band), pin: fm62C(L.pin), carbon: fm62C('#151618'), carbon2: fm62C('#202226'), duct: fm62C('#0b0b0c'), pad: fm62C('#1d2a36'),
    plank: fm62C('#a7865a'), tyre: fm62C('#161616'), tyreS: fm62C('#1d1d1d'), rim: fm62C('#2a2d31'), rimL: fm62C('#3a3e44'), nut: fm62C(L.pin), metal: fm62C('#7d8389'), gear: fm62C('#3c4046'),
    visor: fm62C('#121417'), glove: fm62C('#202024'), red: fm62C('#d01c12'), white: fm62C('#f4f4f2'), black: fm62C('#0d0d0e'), mirror: fm62C('#9aa4ad') };
  const num = String(o.num != null ? o.num : S.num);
  // ---- the tub and nose: the livery's colour above the shoulder, its second colour along the flank, the nose's tip in
  // the third, carbon underneath and in the cockpit (the sill's padding dark) ----
  const tubRows = K.tub.map(q => ({ z: Z(q[0]), pts: fm62TubLoop(q.slice(1)), u: q[0], open: q[4] == null }));
  fm62Loft(body, tubRows, (i, j, m) => { const ii = i < 16 ? i : 31 - i, u = m[2] - aF, open = tubRows[j].open && tubRows[j + 1].open;
    if (ii < 6) return open ? C.pad : u > 0.86 ? C.pin : C.base; // (the cockpit's floor and walls; else the top)
    if (ii < 11) return u > 0.86 ? C.pin : C.base; if (ii < 12) return C.band; return C.carbon; }, C.pin, C.base);
  // the number on the nose's top, read from ahead, and its stripe
  { const u0 = 0.36, topY = u => { const T = K.tub; for (let i = 0; i < T.length - 1; i++) if (T[i][0] >= u && T[i + 1][0] <= u) { const f = (T[i][0] - u) / (T[i][0] - T[i + 1][0]); return T[i][4] + (T[i + 1][4] - T[i][4]) * f; } return 0.5; };
    const h = 0.085, W = num.length * 6 * h / 7 - h / 7, at = (a, v) => { const uu = u0 - v * 0.98; return [-W / 2 + a, topY(uu) + 0.0015, Z(uu)]; }; // (read from ahead of the car)
    spText(body, num, at, [0, 1, 0], h, C.band); }
  // ---- the windscreen: a low curved deflector at the cockpit's front, its top under the driver's eye (he looks over it) ----
  { const g = glass, n = 8, pts = []; for (let i = 0; i <= n; i++) { const t = -1 + 2 * i / n, x = t * 0.2; pts.push([x, 0.672 - 0.012 * t * t, Z(-1.0 + 0.03 * t * t)]); }
    g.begin('glass', null, false, true); for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1]; g.quad(a, b, [b[0] * 0.92, b[1] + 0.034, b[2] - 0.022], [a[0] * 0.92, a[1] + 0.034, a[2] - 0.022], C.white); } g.end(); }
  // ---- the sidepods: the second colour on their flanks, the livery's on top, an inlet in each nose, the name ----
  const podY0 = K.stepY;
  if (P.pods === 'full') for (const sd of [1, -1]) {
    const rows = K.pod.map(q => { let pts = fm62PodLoop(q, podY0); if (sd < 0) pts = pts.map(p => [-p[0], p[1]]).reverse(); return { z: Z(q[0]), pts, u: q[0] }; });
    const n = rows[0].pts.length;
    fm62Loft(body, rows, (i, j) => { const ii = sd > 0 ? i : n - 2 - i; return ii <= 6 ? C.base : ii <= 7 ? C.band : C.carbon; }, null, C.carbon);
    // (the inlet: a rounded mouth in the sidepod's nose, outboard of the tub - the nose's face a ring round it, from the
    // outline to the mouth along rays from the mouth's middle - the duct inside it dark, the radiator at its back)
    { const z0 = rows[0].z, cx = 0.512, cy = 0.316, hx = 0.14, hy = 0.176, rr = 0.07, N = 32, O = rows[0].pts;
      const mouth = th => { const c = Math.cos(th), sn = Math.sin(th); let lo = 0, hi = 1; for (let it = 0; it < 30; it++) { const t = (lo + hi) / 2, x = Math.abs(c * t) , y = Math.abs(sn * t), dx = Math.max(0, x - (hx - rr)), dy = Math.max(0, y - (hy - rr));
          if (Math.hypot(dx, dy) <= rr && x <= hx && y <= hy) lo = t; else hi = t; } return [cx + c * lo, cy + sn * lo]; };
      const outer = th => { const c = Math.cos(th), sn = Math.sin(th); let best = 9; for (let i = 0; i < O.length; i++) { const A = O[i], B = O[(i + 1) % O.length], ax = sd * A[0] - cx, ay = A[1] - cy, bx = sd * B[0] - cx, by = B[1] - cy, ex = bx - ax, ey = by - ay, den = c * ey - sn * ex;
          if (Math.abs(den) < 1e-9) continue; const t = (ax * ey - ay * ex) / den, w = (ax * sn - ay * c) / den; if (t > 0 && w >= -1e-6 && w <= 1 + 1e-6 && t < best) best = t; } return [cx + c * best, cy + sn * best]; };
      const P = (q, z) => [sd * q[0], q[1], z], dk = 0.15;
      body.begin('shell', null, true, true);
      for (let k = 0; k < N; k++) { const t0 = k / N * Math.PI * 2, t1 = (k + 1) / N * Math.PI * 2, o0 = outer(t0), o1 = outer(t1), m0 = mouth(t0), m1 = mouth(t1);
        const q = [P(o0, z0), P(o1, z0), P(m1, z0), P(m0, z0)], e0 = P([cx + (m0[0] - cx) * 0.94, cy + (m0[1] - cy) * 0.94], z0 - dk), e1 = P([cx + (m1[0] - cx) * 0.94, cy + (m1[1] - cy) * 0.94], z0 - dk);
        if (sd > 0) { body.quad(q[0], q[3], q[2], q[1], C.base); body.quad(q[3], e0, e1, q[2], C.duct); body.tri(P([cx, cy], z0 - dk), e1, e0, C.duct); }
        else { body.quad(q[0], q[1], q[2], q[3], C.base); body.quad(q[3], q[2], e1, e0, C.duct); body.tri(P([cx, cy], z0 - dk), e0, e1, C.duct); } }
      body.end(); }
    // a stripe in the third colour where the flank's two colours meet (the side's middle, at each section), and the car's
    // name above it in the second colour
    { const P = K.pod, mid = q => { const r = Math.min(0.12, (q[2] - podY0) * 0.42); return ((q[2] - r) + (podY0 + 0.02)) / 2; }; body.begin('panel', null, false, true);
      for (let j = 0; j < P.length - 1; j++) { const A = P[j], B = P[j + 1], ya = mid(A), yb = mid(B), xa = sd * (A[1] - 0.004 + 0.0025), xb = sd * (B[1] - 0.004 + 0.0025);
        const a = [xa, ya + 0.013, Z(A[0])], b = [xb, yb + 0.013, Z(B[0])], c = [xb, yb - 0.013, Z(B[0])], d = [xa, ya - 0.013, Z(A[0])];
        if (sd > 0) body.quad(a, b, c, d, C.pin); else body.quad(a, d, c, b, C.pin); }
      body.end();
      const name = String(FMP.name || 'BALLISTA').toUpperCase().replace(/[^A-Z0-9 ]/g, '').slice(0, 14) || 'BALLISTA', h = Math.min(0.075, 0.6 * 7 / (name.length * 6)), W = name.length * 6 * h / 7 - h / 7, u0 = -1.40, y0 = mid(P[2]) + 0.05, xo = 0.697;
      spText(body, name, (a, v) => sd > 0 ? [xo, y0 + v, Z(u0 - a)] : [-xo, y0 + v, Z(u0 - W + a)], [sd, 0, 0], h, C.band); }
  }
  // (no sidepods: a water-cooled engine's radiators stand in the open beside it)
  if (P.pods !== 'full' && !P.eng.air) for (const sd of [1, -1]) { ckBox(body, [sd * 0.43, 0.34, Z(-2.3)], [0.05, 0.3, 0.36], C.carbon2, [0, sd * 0.4, 0]); ckBox(body, [sd * 0.44, 0.34, Z(-2.29)], [0.012, 0.26, 0.32], C.metal, [0, sd * 0.4, 0]); }
  // ---- the engine cover and airbox: the livery's colour, its third along the spine; the intake's mouth over the driver's
  // head, the roll hoop over it, the camera pod on top; the number on each side of the airbox ----
  // (round 63: low - no airbox, the cover's top brought down behind the roll hoop; none - the engine in the open)
  if (P.cover !== 'none') { const low = P.cover === 'low', CV = low ? K.cover.map(q => { const yl = 0.70 - 0.2 * clamp((-1.95 - q[0]) / 1.1, 0, 1); return [q[0], Math.min(q[1], yl), Math.min(q[4], Math.max(q[2], 0.15)), Math.min(q[3], yl - 0.04), q[4]]; }) : K.cover;
    const rows = CV.map(q => ({ z: Z(q[0]), pts: fm62CoverLoop(q), u: q[0] })), n = rows[0].pts.length;
    fm62Loft(body, rows, (i, j, m) => { const ii = i < n / 2 ? i : n - 1 - i; return ii < 1 && j > 0 ? C.pin : C.base; }, C.base, C.carbon);
    if (!low) {
    // (the mouth: a dark rounded opening on the airbox's face, the roll hoop's rim round it)
    const q = K.cover[0], uM = q[0] + 0.004, yc = 0.852, hw = 0.072, hh = 0.066, mouth = []; for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; mouth.push([hw * Math.cos(a) * (1 - 0.18 * Math.sin(a)), yc + hh * Math.sin(a)]); }
    body.begin('panel', null, true, true); const T = ckEars(mouth); for (const t of T) body.tri([mouth[t[0]][0], mouth[t[0]][1], Z(uM)], [mouth[t[1]][0], mouth[t[1]][1], Z(uM)], [mouth[t[2]][0], mouth[t[2]][1], Z(uM)], C.duct); body.end();
    body.begin('shell', null, true, true); for (let i = 0; i < 16; i++) { const a = mouth[i], b = mouth[(i + 1) % 16], ex = p => [p[0] * 1.22, yc + (p[1] - yc) * 1.18]; const A2 = ex(a), B2 = ex(b);
      body.quad([A2[0], A2[1], Z(uM - 0.001)], [B2[0], B2[1], Z(uM - 0.001)], [b[0], b[1], Z(uM + 0.0005)], [a[0], a[1], Z(uM + 0.0005)], C.carbon2); } body.end();
    // camera pod on the airbox's top
    fm62Box(body, Z, [0, 0.921, -2.17], [0.042, 0.02, 0.065], C.carbon2, -0.12);
    // the number on the airbox's sides
    for (const sd of [1, -1]) { const h = 0.07, W = num.length * 6 * h / 7 - h / 7, u0 = -2.02, y0 = 0.80, x0 = 0.124;
      spText(body, num, (a, v) => sd > 0 ? [x0 + v * 0.06, y0 + v * 0.95, Z(u0 + W / 2 - a)] : [-(x0 + v * 0.06), y0 + v * 0.95, Z(u0 - W / 2 + a)], [sd * 0.95, 0.3, 0], h, C.band); }
    }
  }
  else fm63Engine(body, Z, P, C);
  if (P.cover !== 'airbox') fm63Hoop(body, Z, C);
  // ---- the refuelling flap on the tank's right side behind the cockpit (the year's cars were refuelled in the race), and
  // the radio's aerial on the engine cover's left ----
  { const u0 = -1.98, y0 = 0.60, r = 0.05, x0 = -0.366, ring = [], n = 16; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2; ring.push([y0 + r * Math.sin(a), u0 + r * Math.cos(a)]); }
    body.begin('panel', null, false, true); for (let k = 0; k < n; k++) { const a = ring[k], b = ring[k + 1]; body.tri([x0 - 0.003, y0, Z(u0)], [x0 - 0.003, b[0], Z(b[1])], [x0 - 0.003, a[0], Z(a[1])], C.carbon2); } body.end();
    if (P.cover === 'airbox') { trim.tag = 'antenna'; ckCyl(trim, [0.10, 0.70, Z(-2.62)], [0.112, 0.94, Z(-2.70)], 0.004, C.black, 4, false); trim.tag = ''; } }
  // ---- the floor: the step plane from behind the front wheels to the rear axle, the plank under its middle, the
  // diffuser behind ----
  // (round 63: flat - one flat floor at the reference plane, no plank, the diffuser kept; plain - a flat floor alone, as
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
  // ---- the gearbox, the rear crash structure and its rain light ----
  fm62Box(body, Z, [0, 0.285, -3.08], [0.125, 0.135, 0.24], C.gear);
  fm62Box(body, Z, [0, 0.335, -3.375], [0.075, 0.065, 0.06], C.carbon);
  const lamps = [];
  { const lp = [0, 0.33, Z(-3.449)]; fm62Box(trim, Z, [0, 0.33, -3.443], [0.05, 0.03, 0.006], C.black); body.begin('lens', null, true, true);
    const a = [0.042, 0.308, Z(-3.4495)], b = [-0.042, 0.308, Z(-3.4495)], c = [-0.042, 0.352, Z(-3.4495)], d = [0.042, 0.352, Z(-3.4495)]; body.quad(a, b, c, d, C.red); body.end();
    lamps.push({ kind: 'rfog', p: lp, n: [0, 0, -1], r: 0.03, w: 0.084, h: 0.044 }); }
  // ---- the front wing: the main plane across its span under the nose, a flap over its outer parts, endplates; hung from
  // the nose on two pylons ----
  // (round 63: by kind - the first car's, a Formula 3000 car's two planes with lower endplates, a Formula 3 car's smaller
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
  // ---- the rear wing: endplates, the main plane and its flap at the top, the lower beam wing, the pillar ----
  // (round 63: by kind - the first car's three planes, a Formula 3000 car's, a Formula 3 car's with no beam wing - as wide
  // and as high as the build makes it; its flap's angle by the setting; or none)
  const rw = FM63_RW[P.rw] ? Object.assign({}, K.rw, FM63_RW[P.rw], { hs: P.rws / 2, top: P.rwh }) : null; if (rw && rw.top < 0.62) rw.beam = false;
  if (rw) { body.tag = 'lmWing'; const T = rw.top, eb = Math.max(0.33, Math.min(T - 0.5, 0.62)), ep = [[-3.080, eb], [-3.080, T - 0.145], [-3.120, T], [-3.450, T], [-3.450, eb + 0.09], [-3.330, eb - 0.03]];
    for (const sd of [1, -1]) { fm62Plate(body, Z, ep, sd * rw.hs, sd * (rw.hs - 0.012), C.base, null, 'wing');
      const h = 0.07, W = num.length * 6 * h / 7 - h / 7, u0 = -3.27, yn = (eb + T) / 2 - 0.09; spText(body, num, (a, v) => sd > 0 ? [rw.hs - 0.002, yn + v, Z(u0 + W / 2 - a)] : [-(rw.hs - 0.002), yn + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); } // (painted on: within its 1.0 m)
    const main = fm62Foil([-3.118, T - 0.137], rw.mc, 0.18, 0.11, 0.05), flap = fm62Foil([-3.118 - rw.mc * 0.775, T - 0.079], rw.fc, 0.52 + 0.03 * (P.rwa || 0), 0.09, 0.05), beam = fm62Foil([-3.105, 0.392], 0.175, 0.12, 0.11, 0.04);
    for (const f of rw.beam ? [main, flap, beam] : [main, flap]) fm62Plate(body, Z, f, -(rw.hs - 0.012), rw.hs - 0.012, C.carbon, null, 'wing');
    fm62Plate(body, Z, [[-3.16, 0.37], [-3.16, T - 0.129], [-3.30, T - 0.115], [-3.34, 0.37]], -0.006, 0.006, C.carbon, null, 'wing');
    body.tag = ''; }
  // ---- barge boards between the front wheels and the sidepods ----
  if (P.barge) for (const sd of [1, -1]) fm62Plate(body, Z, [[-0.52, 0.098], [-0.54, 0.24], [-0.64, 0.33], [-0.88, 0.34], [-1.02, 0.27], [-1.06, 0.098]], sd * 0.455, sd * 0.462, C.carbon, u => sd * 0.05 * (-0.5 - u) * 0.6);
  // ---- the mirrors: each on a stalk from the tub's shoulder beside the cockpit ----
  for (const sd of [1, -1]) { const tag = sd > 0 ? 'mirrorL' : 'mirrorR'; body.tag = tag; glass.tag = tag;
    ckCyl(body, [sd * 0.33, 0.648, Z(-1.12)], [sd * 0.44, 0.712, Z(-1.12)], 0.009, C.carbon, 6, true);
    fm62Box(body, Z, [sd * 0.495, 0.722, -1.115], [0.066, 0.034, 0.022], C.base, 0, 0);
    glass.begin('glass', null, false, true); glass.quad([sd * 0.432, 0.693, Z(-1.138)], [sd * 0.432, 0.751, Z(-1.138)], [sd * 0.558, 0.751, Z(-1.138)], [sd * 0.558, 0.693, Z(-1.138)], C.mirror); glass.end();
    body.tag = ''; glass.tag = ''; }
  // ---- the exhausts: a pipe each side above the diffuser, ending in the open ----
  const exTips = [];
  for (const sd of P.eng.tails === 2 ? [1, -1] : [1]) { body.tag = 'exhaust'; const a = [sd * 0.235, 0.300, Z(-2.86)], b = [sd * 0.232, 0.312, Z(-3.13)]; ckCyl(body, a, b, 0.038, C.metal, 10, false); ckCyl(body, b, [b[0], b[1], b[2] - 0.002], 0.031, C.duct, 10, true); body.tag = ''; exTips.push([b[0], b[1], b[2]]); }
  // ---- the wheels: slicks on 13-inch wheels, six spokes and a centre-lock nut (bones 1-4: FL, FR, RL, RR) ----
  body.group = 'wheel';
  const wheelPos = [[P.trF / 2, 0, P.tyF], [-P.trF / 2, 0, P.tyF], [P.trR / 2, -2.95, P.tyR], [-P.trR / 2, -2.95, P.tyR]]; // (the rear axle's place as the first car's: Z moves it)
  wheelPos.forEach(([x, u, T], i) => { body.bone = i + 1; const sd = x > 0 ? 1 : -1, R = T.D / 2, W = T.W, hw = T.rw / 2, c = [x, R, Z(u)], rb = T.rimR, sw = R - rb;
    // (the tyre: tread, shoulders, sidewalls down to the rim's flanges)
    // (round 63: the sidewall's shape in shares of its height, the tread's shoulders no further in than a fifth of its width)
    const sx = Math.min(0.03, W * 0.2), prof = [[-hw - 0.004, rb + 0.016], [-W / 2 + 0.004, rb + 0.315 * sw], [-W / 2, rb + 0.63 * sw], [-W / 2 + 0.004, R - 0.2 * sw], [-W / 2 + sx / 2, R - 0.05 * sw], [-W / 2 + sx, R], [0, R],
      [W / 2 - sx, R], [W / 2 - sx / 2, R - 0.05 * sw], [W / 2 - 0.004, R - 0.2 * sw], [W / 2, rb + 0.63 * sw], [W / 2 - 0.004, rb + 0.315 * sw], [hw + 0.004, rb + 0.016]];
    fm62Lathe(body, c, sd, prof, 32, k => k === 5 || k === 6 ? C.tyre : C.tyreS, 'tyre');
    // (the rim: its flanges and barrel, the spokes' face set back in it, the hub and nut)
    fm62Lathe(body, c, sd, [[hw + 0.004, rb + 0.016], [hw + 0.004, rb + 0.004], [hw - 0.012, rb - 0.008], [hw - 0.045, rb - 0.012]], 32, k => k < 2 ? C.rimL : C.rim, 'rim');
    fm62Lathe(body, c, sd, [[-hw - 0.004, rb + 0.016], [-hw - 0.004, rb + 0.004], [-hw + 0.01, rb - 0.008], [hw - 0.045, rb - 0.012]], 24, () => C.rim, 'rim');
    // (round 63: a pressed steel wheel's dished disc in place of spokes)
    if (T.whl === 'steel') fm62Lathe(body, c, sd, [[hw - 0.07, 0.05], [hw - 0.04, rb * 0.5], [hw - 0.06, rb - 0.012]], 20, () => C.rimL, 'rim');
    else for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i * 0.3, ca = Math.cos(a), sa = Math.sin(a), ax = sd * (hw - 0.05);
      const p = (r, t) => [x + ax + sd * t, R + r * Math.cos(a) - 0 * sa, Z(u) + r * Math.sin(a)], w = 0.018, q = (r, t, e) => { const P = p(r, t); return [P[0], P[1] - e * sa, P[2] + e * ca]; };
      body.begin('rim', c, true); body.quad(q(0.05, 0.004, -w), q(rb - 0.01, 0.022, -w * 1.3), q(rb - 0.01, 0.022, w * 1.3), q(0.05, 0.004, w), C.rimL); body.quad(q(0.05, -0.012, -w), q(rb - 0.01, 0.006, -w * 1.3), q(rb - 0.01, 0.022, -w * 1.3), q(0.05, 0.004, -w), C.rim);
      body.quad(q(0.05, -0.012, w), q(0.05, 0.004, w), q(rb - 0.01, 0.022, w * 1.3), q(rb - 0.01, 0.006, w * 1.3), C.rim); body.end(); }
    ckCyl(body, [x + sd * Math.max(0, hw - 0.07), R, Z(u)], [x + sd * (hw - 0.02), R, Z(u)], 0.05, C.rimL, 12, true);
    ckCyl(body, [x + sd * (hw - 0.02), R, Z(u)], [x + sd * (hw - 0.001), R, Z(u)], 0.034, C.nut, 6, true); });
  body.bone = 0; body.group = '';
  // ---- the driver: the crew's own model (crew.js), as every car's driver is drawn, alone on the tub's middle line (solo:
  // no co-driver): seated as his eye puts him, his legs out along the nose to two pedals, his feet raised on them, his
  // hands on the wheel - the wheel (its rim, grips, buttons and the paddles behind it) the crew's as well; no handbrake ----
  const CE = crewEra(S), CDR = Object.assign({}, CREW_DRIVE[CE.era], { elbow: 0.05 }), sw = K.swheel, Wp = [sw[0], sw[1], Z(sw[2])], E = K.eye, FT = K.feet;
  let crewR = null;
  if (!ghost) {
    const hb = { kind: 'none', base: [0, 0.2, Z(-1.3)], top: [0, 0.3, Z(-1.3)] };
    // (round 63: a gearbox shifted by a lever has it by his right hand, beside the wheel, and a clutch pedal)
    const LV = P.lever === 'H' || P.lever === 'seq' || P.lever === 'auto' ? P.lever : 'paddle', lvB = LV === 'paddle' ? null : [-0.2, 0.37, Z(-1.07)], lvT = LV === 'paddle' ? null : [-0.2, LV === 'H' ? 0.5 : 0.53, Z(-1.105)];
    const CR = crewBuild({ era: CE, drv: CDR, lever: LV, solo: true, xd: 0, xc: 0, eye: [E[0], E[1], Z(E[2])], floorY: K.seat.floor, zFA: Z(0), roofY: null,
      wheel: { pos: Wp, tilt: CE.tilt, R: CE.wheel.r, t: CE.wheel.t, dish: CE.wheel.dish, style: CE.wheel.style, flat: !!CE.wheel.flat }, leverBase: lvB, leverTop: lvT, hb,
      feet: { pedX: FT.pedX, restX: FT.restX, ankY: FT.ankY, zMax: Z(FT.zMax), knee: FT.knee, noClutch: LV === 'paddle' || LV === 'auto' },
      look: crewLook(S, D.crewLivery ? Object.assign({}, L, D.crewLivery) : L, CE), kc: 1 });
    crewR = Object.assign(CR, { era: CE, drv: CDR, lever: LV, leverBase: lvB || [0, 0, 0], leverTop: lvT || [0, 0, 0.1], hb, xd: 0, xc: 0, wheelR: CE.wheel.r, wheelT: CE.wheel.t });
    // (the cockpit's walls, for his arms to keep inside: its half-width at a place along the car and a height - none over
    // the sides' tops)
    const OP = K.tub.filter(q => q[4] == null);
    crewR.walls = (z, y) => { const u = z - aF; let A = OP[0], B = OP[0], f = 0;
      if (u <= OP[OP.length - 1][0]) A = B = OP[OP.length - 1]; else if (u < OP[0][0]) for (let i = 0; i < OP.length - 1; i++) if (OP[i][0] >= u && OP[i + 1][0] <= u) { A = OP[i]; B = OP[i + 1]; f = (A[0] - u) / (A[0] - B[0]); break; }
      return fm62Wall(A.slice(1).map((v, j) => v + (B[j + 1] - v) * f), y); };
  }
  // ---- the cockpit (InteriorMesh: bone 0 the cabin): the seat moulded round the driver - its back reclined behind his,
  // its cushion under his thighs - the dash across the front bulkhead and the steering column from it to the wheel ----
  cab.bone = 0;
  if (crewR) { const ST = crewR.seat, a = ST.a, U = [0, Math.cos(a), -Math.sin(a)], F = [0, Math.sin(a), Math.cos(a)], y0 = ST.cushion, z0 = ST.back, L1 = (0.72 - y0) / U[1], th = 0.03;
    const mid = [0, y0 + U[1] * L1 / 2 - F[1] * th / 2, z0 + U[2] * L1 / 2 - F[2] * th / 2];
    fm62Box(cab, Z, [mid[0], mid[1], mid[2] - aF], [0.19, L1 / 2, th / 2], C.pad, -a);
    fm62Box(cab, Z, [0, y0 - 0.015, (z0 + ST.front) / 2 - aF], [0.17, 0.015, (ST.front - z0) / 2], C.pad); }
  // (round 63: the display's panel on the bulkhead's face, leaned back to face the driver; the red neutral button and
  // three switches on its right, a button on its left)
  fm62Box(cab, Z, [0, 0.595, -1.03], [0.215, 0.06, 0.035], C.carbon2); if (P.dash === 'lcd') fm62Box(cab, Z, [0, 0.668, -1.03], [0.066, 0.02, 0.035], C.carbon2); // (the shift lights' own pod on its top edge)
  ckCyl(cab, [-0.128, 0.565, Z(-1.064)], [-0.128, 0.568, Z(-1.076)], 0.011, C.red, 10, true);
  for (let i = 0; i < 3; i++) ckCyl(cab, [-0.16 - i * 0.017, 0.60, Z(-1.064)], [-0.16 - i * 0.017, 0.608, Z(-1.082)], 0.0035, C.metal, 6, true);
  ckCyl(cab, [0.132, 0.545, Z(-1.064)], [0.132, 0.547, Z(-1.072)], 0.007, C.black, 8, true);
  { const t = CE.tilt, ax = [0, -Math.sin(t), Math.cos(t)], s0 = 0.03, s1 = (Z(-1.005) - Wp[2]) / ax[2];
    ckCyl(cab, [Wp[0], Wp[1] + ax[1] * s0, Wp[2] + ax[2] * s0], [Wp[0], Wp[1] + ax[1] * s1, Wp[2] + ax[2] * s1], 0.018, C.metal, 8, true); }
  // ---- assembly (as the car kit's: the body, trim, glass and cockpit, the wheels on bones; the crew's mesh) ----
  const geo = (s, skinned, colours) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(s.p, 3));
    if (colours) g.setAttribute('color', new THREE.Float32BufferAttribute(s.c, 3));
    if (skinned) { const n = s.b.length, si = new Uint16Array(n * 4), sw2 = new Float32Array(n * 4); for (let i = 0; i < n; i++) { si[i * 4] = s.b[i]; sw2[i * 4] = 1; } g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw2, 4)); }
    g.userData.gb = { parts: s.parts, pn: Uint8Array.from(s.pn) }; if (s === body || s === trim || s === glass) ckCreasePrep(g); g.computeVertexNormals(); return g; };
  const root = new THREE.Group(), tilt = new THREE.Group(), bodyG = new THREE.Group(); root.name = id; root.rotation.order = 'YXZ'; tilt.name = 'SuspensionPivot'; bodyG.name = 'Body';
  const hc = S.susp.hcg; tilt.position.y = hc; bodyG.position.y = -hc; tilt.add(bodyG); root.add(tilt);
  const bodyBone = new THREE.Bone(); bodyBone.name = 'BodyBone'; bodyG.add(bodyBone);
  const names = ['Wheel_FL', 'Wheel_FR', 'Wheel_RL', 'Wheel_RR'], wheels = [];
  wheelPos.forEach(([x, u, T], i) => { const piv = new THREE.Object3D(); piv.name = names[i]; piv.position.set(x, T.D / 2, Z(u)); root.add(piv);
    const w = new THREE.Bone(); w.name = names[i] + '_Spin'; piv.add(w); wheels.push({ piv, w, front: i < 2 }); });
  const bodyMesh = new THREE.SkinnedMesh(geo(body, true, true), ghost ? kit.mats.ghost : kit.mats.body); bodyMesh.name = 'BodyMesh'; bodyMesh.castShadow = !ghost; bodyMesh.receiveShadow = !ghost; bodyG.add(bodyMesh);
  // (no dials: the needles the game turns ride on bones of their own here that carry nothing; the driver's head is the
  // crew's own, moved by its animation)
  const I = { wheel: null, tach: new THREE.Object3D(), boost: new THREE.Object3D(), head: null, cohead: null, cabBone: null }; let cabMesh = null, crewMesh = null, crewLow = null, crewBones = null, dash = null;
  // (the cockpit's camera at the driver's own eyes)
  const eye = new THREE.Object3D(); eye.name = 'CockpitCamera'; { const e = crewR ? crewR.J.D.eye : [K.eye[0], K.eye[1], Z(K.eye[2])]; eye.position.set(e[0], e[1], e[2]); } bodyG.add(eye);
  const hood = new THREE.Object3D(); hood.name = 'BonnetCamera'; hood.position.set(0, 1.005, Z(-1.97)); bodyG.add(hood);
  const tail = new THREE.Object3D(); tail.name = 'TailCamera'; tail.position.set(0, 0.47, Z(-3.47)); bodyG.add(tail);
  if (!ghost) {
    const trimMesh = new THREE.Mesh(geo(trim, false, false), kit.mats.trim); trimMesh.name = 'TrimMesh'; trimMesh.castShadow = true; trimMesh.receiveShadow = true; bodyG.add(trimMesh);
    const glassMesh = new THREE.Mesh(geo(glass, false, false), kit.mats.glass); glassMesh.name = 'GlassMesh'; glassMesh.renderOrder = 2; bodyG.add(glassMesh);
    const cabBone = new THREE.Bone(); cabBone.name = 'CabinBone'; bodyG.add(cabBone);
    // (the steering column's pivot, as the car kit's: at the wheel's middle, leaned back as it is; the wheel turns about it)
    const col = new THREE.Group(); col.name = 'SteeringColumn'; col.position.set(Wp[0], Wp[1], Wp[2]); col.rotation.set(CE.tilt, 0, 0); bodyG.add(col);
    const wb = new THREE.Bone(); wb.name = 'SteeringColumnBone'; col.add(wb);
    I.wheel = wb; I.cabBone = cabBone;
    cabMesh = new THREE.SkinnedMesh(geo(cab, true, true), kit.mats.interior); cabMesh.name = 'InteriorMesh'; cabMesh.receiveShadow = true; bodyG.add(cabMesh);
    // (round 63: the display, a lit picture on the bulkhead's panel: see fm63Dash)
    dash = fm63Dash(P.dash, P.red || S.redline || 16000, !!(P.eng && P.eng.air)); { const mat = new THREE.MeshBasicMaterial({ map: dash.tex, toneMapped: false }), part = (w, h, y, u0, u1, v0, v1, name) => { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv;
        uv.setXY(0, u0, v1); uv.setXY(1, u1, v1); uv.setXY(2, u0, v0); uv.setXY(3, u1, v0); const m = new THREE.Mesh(g, mat); m.name = name; m.position.set(0, y, Z(-1.0665)); m.rotation.y = Math.PI; bodyG.add(m); return m; };
      dash.mesh = part(0.176, 0.0606, 0.576, 0, 1, 0, 1 - 28 / 160, 'DashScreen'); dash.leds = part(0.11, 0.0169, 0.672, 104 / 384, 280 / 384, 1 - 27 / 160, 1, 'DashLights'); dash.leds.visible = P.dash === 'lcd'; }
    // the crew's mesh on bones of their own under the body (the steering wheel's bone shared with it), drawn in its own
    // materials with this driver's face; and its light copy for further off, on the same skeleton (as the car kit's)
    if (crewR) { const R = crewR, bn = R.bones.map(d => d.parent === 'WHEEL' ? I.wheel : Object.assign(new THREE.Bone(), { name: 'Crew' + d.name }));
      R.bones.forEach((d, i) => { if (d.parent === 'WHEEL') return; const b = bn[i];
        if (d.parent == null) { b.position.set(d.at[0], d.at[1], d.at[2]); bodyG.add(b); }
        else if (d.parent === 'Wheel') { b.position.set(d.at[0], d.at[1], d.at[2]); I.wheel.add(b); }
        else { const q = R.bones[R.bi[d.parent]]; b.position.set(d.at[0] - q.at[0], d.at[1] - q.at[1], d.at[2] - q.at[2]); bn[R.bi[d.parent]].add(b); } });
      const crewMat = crewMaterial(kit.mats.crew, R.look);
      crewMesh = new THREE.SkinnedMesh(R.geo.build(), crewMat); crewMesh.name = 'CrewMesh'; crewMesh.receiveShadow = true; bodyG.add(crewMesh); crewBones = bn; R.geo = null;
      crewLow = new THREE.SkinnedMesh(R.geoLow.build(), crewMat); crewLow.name = 'CrewMeshLow'; crewLow.receiveShadow = true; crewLow.visible = false; bodyG.add(crewLow); R.geoLow = null; }
  }
  root.updateMatrixWorld(true);
  bodyMesh.bind(new THREE.Skeleton([bodyBone].concat(wheels.map(w => w.w))));
  if (cabMesh) cabMesh.bind(new THREE.Skeleton([I.cabBone, I.wheel]));
  if (crewMesh) { const sk = new THREE.Skeleton(crewBones); crewMesh.bind(sk); if (crewLow) crewLow.bind(sk); }
  const flame = ex36Flame(exTips, exTips.map(() => [0, 0.05, -1])); bodyG.add(flame); flame.userData.tip = [0, 1]; flame.userData.mode = 'one'; flame.userData.bank = [0, 1];
  const zf = Z(0.985), zr = Z(K.rw.u1);
  const rig = {
    id, root, tilt, body: bodyG, wheels, wheelR: (P.tyF.D + P.tyR.D) / 4, wheelRAx: [P.tyF.D / 2, P.tyR.D / 2], flame, I, eye, hood, tail,
    // (the cabin's places, for the cameras and the replay's views: the axles, the seat, the roll hoop)
    cab: { axles: [Z(0), Z(-2.95)], seatZ: eye.position.z - 0.09, floorY: K.seat.floor, eyeY: eye.position.y, xd: 0, dTop: 0.63, dashRear: Z(-1.065), roof: null, hoopZ: Z(-1.82) },
    livery: L, lamps, wipers: [], panels: [], bay: null, speedo: 0, design: D, lkHead: null, shift35: null, display: dash ? { kind: 'lcd', scale: dash.scale } : null, formula: true,
    exhaust: { tip: exTips[0], stub: exTips[0], tips: exTips, stubs: exTips.map(t => t.slice()), up: false },
    // (the room the driver needs, as spheres [x, y, z, r]: his head, chest and lap; the crew's mesh, bones and rest pose
    // for its animation)
    crew: (() => { const J = crewR && crewR.J.D; if (!J) return [[0, 0.765, Z(-1.575), 0.15], [0, 0.5, Z(-1.48), 0.2], [0, 0.3, Z(-1.15), 0.2]];
      const ch = [J.H[0] + J.U[0] * 0.3, J.H[1] + J.U[1] * 0.3, J.H[2] + J.U[2] * 0.3]; return [[J.helm[0], J.helm[1], J.helm[2], 0.15], [ch[0], ch[1], ch[2], 0.2], [0, J.H[1] + 0.08, J.H[2] + 0.25, 0.2]]; })(),
    crewRig: crewMesh ? { mesh: crewMesh, low: crewLow, bones: crewBones, R: crewR } : null,
    faces: { zf, zr }, covers: null, windows: null, screen: null, screenIn: null,
    sync(t) {
      if (!t) return rig;
      if (t.pitch != null) tilt.rotation.x = -t.pitch; if (t.roll != null) tilt.rotation.z = t.roll;
      if (t.wheels) for (let i = 0; i < 4 && i < t.wheels.length; i++) { const w = t.wheels[i], Wh = wheels[i]; if (!w) continue; if (w.y != null) Wh.piv.position.y = w.y; Wh.piv.rotation.set(0, w.steer || 0, -(w.camber || 0)); if (w.spin != null) Wh.w.rotation.x = w.spin; }
      if (I.wheel && t.steer != null) I.wheel.rotation.z = -t.steer * (t.steerRatio || 9);
      if (t.backfire != null) flame.visible = !!t.backfire;
      if (t.screen && dash) dash.draw(t.screen);
      return rig;
    }
  };
  if (!ghost) rig.mech = fm62Mech(rig, S, Z, P);
  root.userData.carId = id; root.rig = rig;
  return rig;
}

// the running gear, by MechParts' parts (each frame: b the body, wN a wheel's upright, sN its turning hub, r the steering
// rack): double wishbones at each corner, a push-rod from the lower wishbone's outer end up to a rocker on the tub (the
// gearbox at the back), a track rod from the rack (a toe link at the back), a driveshaft to each rear hub, the upright,
// the carbon disc and its caliper, and the brake duct on the upright's inside
function fm62Mech(rig, S, Z, P) {
  const MP = MechParts, parts = [], col = h => fm62C(h), Cw = col('#16171a'), Cu = col('#55595e'), Cd = col('#2b2c2e'), Cdk = col('#1f2022'), Cc = col('#b3261e'), Cs = col('#3a3d40'), Cb = col('#121213');
  const B = (x, y, u) => ({ f: 'b', p: [x, y, Z(u)] }), Wp = (i, x, y, z) => ({ f: 'w' + i, p: [x, y, z] }), Sp = (i, x, y, z) => ({ f: 's' + i, p: [x, y, z] }), Rk = (x, y, u) => ({ f: 'r', p: [x, y, Z(u)] });
  const tube = (a, b, r, k, o) => parts.push(Object.assign({ t: 'tube', a, b, r, k, n: 6, cap: false }, o || {}));
  const ring = (f, x0, x1, ri, ro, k, k2, k3) => parts.push({ t: 'ring', f, x0, x1, ri, ro, k, k2: k2 || k, k3: k3 || k, n: 16, pat: 'plain' });
  const obox = (f, c, u, v, h, k) => parts.push({ t: 'obox', f, c, u, v, h, k });
  const coil = (a, b, Rc, r, turns, k) => parts.push({ t: 'coil', a, b, R: Rc, r, turns, k });
  // (round 63: the running gear by its kind and the brakes by theirs)
  const beam = P.susp === 'beam', outb = P.susp === 'outboard', Ci = col('#6d7175'), Csp = col('#b3261e'), Cst = col('#8a8f94'), hx = (P.trF / 2);
  // (a beam axle's two tubes across the nose, ahead of the front wheels)
  if (beam) for (const dy of [0.062, -0.062]) tube(B(hx - 0.13, rig.wheels[0].piv.position.y + dy, 0.16), B(-(hx - 0.13), rig.wheels[0].piv.position.y + dy, 0.16), 0.021, Cst, { n: 8, cap: true });
  const arm = [];
  for (let i = 0; i < 4; i++) {
    const fr = i < 2, sd = rig.wheels[i].piv.position.x > 0 ? 1 : -1, R = rig.wheels[i].piv.position.y; // (inboard: -sd in the upright's frame)
    const xo = fr ? 0.112 : 0.138, yU = fr ? 0.135 : 0.13, yL = fr ? -0.128 : -0.128;
    const UO = Wp(i, -sd * xo, yU, 0), LO = Wp(i, -sd * (xo + 0.004), yL, 0);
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
    // the upright: a casting inside the wheel from the lower ball joint to the upper
    obox('w' + i, [-sd * (xo - 0.02), 0, 0], [0, 1, 0], [0, 0, 1], [0.022, 0.13, 0.05], Cu);
    // the brake: a carbon disc (278 mm), or an iron one, its caliper behind the axle and its duct facing the airflow; or
    // a drum; none of them wider than the wheel has room for
    const xd = -sd * (fr ? 0.055 : 0.07), rD = Math.min(0.139, (fr ? P.tyF : P.tyR).rimR - 0.022);
    if (P.brk === 'drum') ring('s' + i, xd - 0.03, xd + 0.03, 0.03, Math.min(0.118, rD), Ci, Cdk, Ci);
    else { ring('s' + i, xd - (P.brk === 'iron' ? 0.011 : 0.016), xd + (P.brk === 'iron' ? 0.011 : 0.016), rD * 0.61, rD, P.brk === 'iron' ? Ci : Cd, Cdk, Cdk);
      obox('w' + i, [xd, 0.0, -(rD - 0.014)], [0, 1, 0], [0, 0, 1], [0.03, rD * 0.5, 0.022], Cc);
      if (P.brk === 'carbon') obox('w' + i, [-sd * (xo - 0.005), -0.02, 0.1], [0, 1, 0], [0, 0, 1], [0.035, 0.05, 0.06], Cw); }
    // the rear driveshafts: from the gearbox's outputs to the hubs, turning with the wheels
    if (fr && P.drive !== 'RWD') { const g = B(sd * 0.09, R, 0), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.015, Cb, { n: 6, spin: 's' + i }); }
    if (!fr && !beam && P.drive !== 'FWD') { const g = B(sd * 0.13, 0.31, -2.95), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.018, Cb, { n: 6, spin: 's' + i }); tube(g, MP.along(g, h, 0.06), 0.034, Cb, { n: 8 }); }
  }
  let nv = 0; for (const p of parts) { p.o = nv; p.nv = MP.count(p); nv += p.nv; }
  const g = new THREE.BufferGeometry(), pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), cl = new Float32Array(nv * 3);
  for (const p of parts) MP.paint(p, cl);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(cl, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.4, 0), 3.4);
  const mat = MP.mat || (MP.mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })), mesh = new THREE.Mesh(g, mat); mesh.name = 'RunningGear'; mesh.castShadow = false; mesh.receiveShadow = true;
  const M = { mesh, P: parts, nv, prop: null, fd: S.final, ver: -1, B: new THREE.Matrix4(), W: [0, 1, 2, 3].map(() => new THREE.Matrix4()), Sp: [0, 1, 2, 3].map(() => new THREE.Matrix4()), r: new THREE.Matrix4(), v: new THREE.Vector3(), cam: new THREE.Vector3(),
    Rk: new THREE.Matrix4(), rack: { arm, x0: [0, 1].map(i => rig.wheels[i].piv.position.x) }, A: [0, 1, 2, 3].map(() => new THREE.Matrix4()), G: [0, 1, 2, 3].map(() => new THREE.Matrix4()), H: [0, 1, 2, 3].map(() => new THREE.Matrix4()) };
  mesh.onBeforeRender = (renderer, scene, camera) => MP.sync(rig, M, camera);
  rig.root.add(mesh); MP.sync(rig, M, null); return M;
}
// the special vehicles' factory draws the single-seater with its own builder (any other special vehicle as before), and
// says what its gearbox is
{ const P0 = SpecialCarFactory.prototype, b0 = P0.buildRig, g0 = P0.getCarPhysicsConfig;
  P0.buildRig = function (id, o = {}) { const D = this.designs[id]; return D && D.formula ? fm62BuildRig(this, id, o) : b0.call(this, id, o); };
  P0.getCarPhysicsConfig = function (id) { const P = g0.call(this, id), D = this.designs[id], S = this.specOf(id), lv = S && S.lever;
    if (P && D && D.formula) P.drivetrain.gearbox.type = lv === 'H' ? `${P.sim.gears.length}-speed, shifted by a lever through a gate` : lv === 'sequential' ? `${P.sim.gears.length}-speed sequential, shifted by a lever` : `${P.sim.gears.length}-speed sequential, semi-automatic, shifted by paddles behind the wheel`; return P; }; }
// its tyres: the year's slicks set up as round 61's designs, each axle its own size and the suspension built round them
// (racing radial construction, slick, 3.5 mm of tread rubber, medium compound, forged magnesium wheels: 25.5 x 11.5-13
// on 11-inch rims at the front, 26.0 x 15.0-13 on 13.75-inch rims at the rear); a throttle per cylinder (manT)
FM62.tyd = '1|race,290,55,13,11,slick,3.5,slkM,forgedmg|race,380,43,13,13.75,slick,3.5,slkM,forgedmg'; // (widths in the designs' 5 mm steps: 649 by 290 mm, 657 by 380 mm)
for (const S of CARS) if (S.formula) { const D = ty61Parse(FM62.tyd); if (!D) continue; S.tyDesign = D; const k = ty61Reg(D), X = TYRE_C[k]; S.tyreSet = { all: k }; if (X && X.shs) S.tyRref = [X.shs[0].R0, X.shs[1].R0]; S.manT = 0.008; delete S._wh; }
// the points it meets the ground and what it strikes with (shellOf, in the body's frame from the centre of gravity: y0
// the road under it at rest): its plank down the middle, the floor's edges, the front wing's endplates and the diffuser's
// sides (the underside: floor), the nose, the crash structure, the rear wing's top, the roll hoop, the helmet and the
// cockpit's and sidepods' shoulders (a roll), the wings' endplates and the sidepods' flanks against walls (side)
function fm62Shell(S, K, y0, pts) {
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
    P(s * 0.12, 0.33, 0.85, { side: true }); }
}
