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
Object.assign(SP_FONT, { I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'], S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'], T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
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
function fm62BuildRig(kit, id, o = {}) {
  const S = kit.specOf(id), D = kit.designs[id], ghost = !!o.ghost, K = FM62, L = Object.assign({}, K.livery, D.livery || {});
  const aF = S.wb * (1 - S.wf), Z = u => u + aF; // (the body frame's z: from the centre of gravity)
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
  for (const sd of [1, -1]) {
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
      const name = 'BALLISTA', h = 0.075, W = name.length * 6 * h / 7 - h / 7, u0 = -1.40, y0 = mid(P[2]) + 0.05, xo = 0.697;
      spText(body, name, (a, v) => sd > 0 ? [xo, y0 + v, Z(u0 - a)] : [-xo, y0 + v, Z(u0 - W + a)], [sd, 0, 0], h, C.band); }
  }
  // ---- the engine cover and airbox: the livery's colour, its third along the spine; the intake's mouth over the driver's
  // head, the roll hoop over it, the camera pod on top; the number on each side of the airbox ----
  { const rows = K.cover.map(q => ({ z: Z(q[0]), pts: fm62CoverLoop(q), u: q[0] })), n = rows[0].pts.length;
    fm62Loft(body, rows, (i, j, m) => { const ii = i < n / 2 ? i : n - 1 - i; return ii < 1 && j > 0 ? C.pin : C.base; }, C.base, C.carbon);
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
  // ---- the refuelling flap on the tank's right side behind the cockpit (the year's cars were refuelled in the race), and
  // the radio's aerial on the engine cover's left ----
  { const u0 = -1.98, y0 = 0.60, r = 0.05, x0 = -0.366, ring = [], n = 16; for (let k = 0; k <= n; k++) { const a = k / n * Math.PI * 2; ring.push([y0 + r * Math.sin(a), u0 + r * Math.cos(a)]); }
    body.begin('panel', null, false, true); for (let k = 0; k < n; k++) { const a = ring[k], b = ring[k + 1]; body.tri([x0 - 0.003, y0, Z(u0)], [x0 - 0.003, b[0], Z(b[1])], [x0 - 0.003, a[0], Z(a[1])], C.carbon2); } body.end();
    trim.tag = 'antenna'; ckCyl(trim, [0.10, 0.70, Z(-2.62)], [0.112, 0.94, Z(-2.70)], 0.004, C.black, 4, false); trim.tag = ''; }
  // ---- the floor: the step plane from behind the front wheels to the rear axle, the plank under its middle, the
  // diffuser behind ----
  { const out = [[-0.42, 0.40], [-0.62, 0.52], [-0.95, 0.66], [-1.15, 0.70], [-2.30, 0.70], [-2.52, 0.62], [-2.66, 0.575], [-2.95, 0.555]];
    const yT = K.stepY + 0.006, yB = K.stepY;
    body.begin('shell', null, true, true);
    for (let j = 0; j < out.length - 1; j++) { const A = out[j], B = out[j + 1];
      for (const sd of [1, -1]) { const a = [sd * 0.15, yT, Z(A[0])], b = [sd * A[1], yT, Z(A[0])], c = [sd * B[1], yT, Z(B[0])], d = [sd * 0.15, yT, Z(B[0])];
        if (sd > 0) { body.quad(a, d, c, b, C.carbon); body.quad([a[0], yB, a[2]], [b[0], yB, b[2]], [c[0], yB, c[2]], [d[0], yB, d[2]], C.carbon); }
        else { body.quad(a, b, c, d, C.carbon); body.quad([a[0], yB, a[2]], [d[0], yB, d[2]], [c[0], yB, c[2]], [b[0], yB, b[2]], C.carbon); }
        const e = [sd * A[1], yB, Z(A[0])], f = [sd * B[1], yB, Z(B[0])]; if (sd > 0) body.quad(b, c, f, e, C.carbon); else body.quad(b, e, f, c, C.carbon); } }
    body.end();
    // (the middle 300 mm: down to the reference plane, the plank under it)
    fm62Box(body, Z, [0, (K.refY + K.stepY) / 2 + 0.003, -1.70], [0.15, (K.stepY - K.refY) / 2 + 0.003, 1.25], C.carbon);
    fm62Box(body, Z, [0, K.refY - K.plank / 2, -1.72], [0.15, K.plank / 2, 1.20], C.plank);
    // the diffuser: its floor rising from the rear axle to the back, its sides, and three strakes each side of the middle
    const u0 = -2.95, u1 = -3.40, y1 = 0.285, hw = 0.50, ramp = u => K.refY + (y1 - K.refY) * Math.pow(clamp((u0 - u) / (u0 - u1), 0, 1), 1.4);
    body.begin('shell', null, true, true);
    for (let k = 0; k < 6; k++) { const ua = u0 + (u1 - u0) * k / 6, ub = u0 + (u1 - u0) * (k + 1) / 6;
      body.quad([hw, ramp(ua), Z(ua)], [-hw, ramp(ua), Z(ua)], [-hw, ramp(ub), Z(ub)], [hw, ramp(ub), Z(ub)], C.carbon);
      body.quad([hw, ramp(ua) + 0.006, Z(ua)], [hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ub) + 0.006, Z(ub)], [-hw, ramp(ua) + 0.006, Z(ua)], C.carbon); }
    body.end();
    for (const x of [hw, 0.33, 0.15, -0.15, -0.33, -hw]) { const side = Math.abs(x) === hw, top = u => side ? 0.33 : ramp(u) + 0.006;
      const poly = [[u0 + 0.05, K.refY + (side ? 0 : 0.0)], [u1, side ? K.refY + 0.01 : ramp(u1) - 0.095], [u1, top(u1)], [u0 + 0.05, top(u0 + 0.05) + (side ? 0 : 0.02)]];
      fm62Plate(body, Z, poly.map(p => [p[0], Math.min(p[1], side ? 0.33 : ramp(p[0]) + 0.006)]), x - 0.004, x + 0.004, C.carbon); }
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
  const fw = K.fw;
  body.tag = 'chinLip'; { const main = fm62Foil([fw.u0, fw.y + 0.012], fw.c, 0.07, 0.085, 0.045), flap = fm62Foil([fw.u0 - fw.c + 0.075, fw.y + 0.062], 0.165, 0.42, 0.075, 0.05);
    fm62Plate(body, Z, main, -fw.hs, fw.hs, C.carbon, null, 'wing');
    for (const sd of [1, -1]) fm62Plate(body, Z, flap, sd * fw.flapIn, sd * (fw.hs - 0.006), C.carbon, null, 'wing');
    for (const sd of [1, -1]) { const ep = [[0.895, 0.07], [0.895, 0.17], [0.845, 0.262], [0.66, 0.272], [0.50, 0.265], [0.48, 0.20], [0.50, 0.042], [0.86, 0.042]];
      fm62Plate(body, Z, ep, sd * fw.hs, sd * (fw.hs + 0.012), C.base, null, 'wing');
      // (the number on its outer face)
      const h = 0.06, W = num.length * 6 * h / 7 - h / 7, u0 = 0.70; spText(body, num, (a, v) => sd > 0 ? [fw.hs + 0.010, 0.13 + v, Z(u0 + W / 2 - a)] : [-(fw.hs + 0.010), 0.13 + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); } // (painted on: within the wing's 1.4 m)
    for (const sd of [1, -1]) fm62Plate(body, Z, [[0.81, 0.085], [0.80, 0.252], [0.60, 0.246], [0.58, 0.085]], sd * 0.07 - 0.005, sd * 0.07 + 0.005, C.carbon);
  } body.tag = '';
  // ---- the rear wing: endplates, the main plane and its flap at the top, the lower beam wing, the pillar ----
  const rw = K.rw;
  body.tag = 'lmWing'; { const ep = [[-3.080, 0.330], [-3.080, 0.700], [-3.120, rw.top], [-3.450, rw.top], [-3.450, 0.420], [-3.330, 0.300]];
    for (const sd of [1, -1]) { fm62Plate(body, Z, ep, sd * rw.hs, sd * (rw.hs - 0.012), C.base, null, 'wing');
      const h = 0.07, W = num.length * 6 * h / 7 - h / 7, u0 = -3.27; spText(body, num, (a, v) => sd > 0 ? [rw.hs - 0.002, 0.50 + v, Z(u0 + W / 2 - a)] : [-(rw.hs - 0.002), 0.50 + v, Z(u0 - W / 2 + a)], [sd, 0, 0], h, C.band); } // (painted on: within its 1.0 m)
    const main = fm62Foil([-3.118, 0.708], 0.235, 0.18, 0.11, 0.05), flap = fm62Foil([-3.300, 0.766], 0.142, 0.52, 0.09, 0.05), beam = fm62Foil([-3.105, 0.392], 0.175, 0.12, 0.11, 0.04);
    for (const f of [main, flap, beam]) fm62Plate(body, Z, f, -(rw.hs - 0.012), rw.hs - 0.012, C.carbon, null, 'wing');
    fm62Plate(body, Z, [[-3.16, 0.37], [-3.16, 0.716], [-3.30, 0.73], [-3.34, 0.37]], -0.006, 0.006, C.carbon, null, 'wing');
  } body.tag = '';
  // ---- barge boards between the front wheels and the sidepods ----
  for (const sd of [1, -1]) fm62Plate(body, Z, [[-0.52, 0.098], [-0.54, 0.24], [-0.64, 0.33], [-0.88, 0.34], [-1.02, 0.27], [-1.06, 0.098]], sd * 0.455, sd * 0.462, C.carbon, u => sd * 0.05 * (-0.5 - u) * 0.6);
  // ---- the mirrors: each on a stalk from the tub's shoulder beside the cockpit ----
  for (const sd of [1, -1]) { const tag = sd > 0 ? 'mirrorL' : 'mirrorR'; body.tag = tag; glass.tag = tag;
    ckCyl(body, [sd * 0.33, 0.648, Z(-1.12)], [sd * 0.44, 0.712, Z(-1.12)], 0.009, C.carbon, 6, true);
    fm62Box(body, Z, [sd * 0.495, 0.722, -1.115], [0.066, 0.034, 0.022], C.base, 0, 0);
    glass.begin('glass', null, false, true); glass.quad([sd * 0.432, 0.693, Z(-1.138)], [sd * 0.432, 0.751, Z(-1.138)], [sd * 0.558, 0.751, Z(-1.138)], [sd * 0.558, 0.693, Z(-1.138)], C.mirror); glass.end();
    body.tag = ''; glass.tag = ''; }
  // ---- the exhausts: a pipe each side above the diffuser, ending in the open ----
  const exTips = [];
  for (const sd of [1, -1]) { body.tag = 'exhaust'; const a = [sd * 0.235, 0.300, Z(-2.86)], b = [sd * 0.232, 0.312, Z(-3.13)]; ckCyl(body, a, b, 0.038, C.metal, 10, false); ckCyl(body, b, [b[0], b[1], b[2] - 0.002], 0.031, C.duct, 10, true); body.tag = ''; exTips.push([b[0], b[1], b[2]]); }
  // ---- the wheels: slicks on 13-inch wheels, six spokes and a centre-lock nut (bones 1-4: FL, FR, RL, RR) ----
  body.group = 'wheel';
  const wheelPos = [[K.trF / 2, 0, K.tyF], [-K.trF / 2, 0, K.tyF], [K.trR / 2, -S.wb, K.tyR], [-K.trR / 2, -S.wb, K.tyR]];
  wheelPos.forEach(([x, u, T], i) => { body.bone = i + 1; const sd = x > 0 ? 1 : -1, R = T.D / 2, W = T.W, hw = T.rw / 2, c = [x, R, Z(u)], rb = K.rimR;
    // (the tyre: tread, shoulders, sidewalls down to the rim's flanges)
    const prof = [[-hw - 0.004, rb + 0.016], [-W / 2 + 0.004, rb + 0.05], [-W / 2, rb + 0.1], [-W / 2 + 0.004, R - 0.032], [-W / 2 + 0.015, R - 0.008], [-W / 2 + 0.03, R], [0, R],
      [W / 2 - 0.03, R], [W / 2 - 0.015, R - 0.008], [W / 2 - 0.004, R - 0.032], [W / 2, rb + 0.1], [W / 2 - 0.004, rb + 0.05], [hw + 0.004, rb + 0.016]];
    fm62Lathe(body, c, sd, prof, 32, k => k === 5 || k === 6 ? C.tyre : C.tyreS, 'tyre');
    // (the rim: its flanges and barrel, the spokes' face set back in it, the hub and nut)
    fm62Lathe(body, c, sd, [[hw + 0.004, rb + 0.016], [hw + 0.004, rb + 0.004], [hw - 0.012, rb - 0.008], [hw - 0.045, rb - 0.012]], 32, k => k < 2 ? C.rimL : C.rim, 'rim');
    fm62Lathe(body, c, sd, [[-hw - 0.004, rb + 0.016], [-hw - 0.004, rb + 0.004], [-hw + 0.01, rb - 0.008], [hw - 0.045, rb - 0.012]], 24, () => C.rim, 'rim');
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + i * 0.3, ca = Math.cos(a), sa = Math.sin(a), ax = sd * (hw - 0.05);
      const p = (r, t) => [x + ax + sd * t, R + r * Math.cos(a) - 0 * sa, Z(u) + r * Math.sin(a)], w = 0.018, q = (r, t, e) => { const P = p(r, t); return [P[0], P[1] - e * sa, P[2] + e * ca]; };
      body.begin('rim', c, true); body.quad(q(0.05, 0.004, -w), q(rb - 0.01, 0.022, -w * 1.3), q(rb - 0.01, 0.022, w * 1.3), q(0.05, 0.004, w), C.rimL); body.quad(q(0.05, -0.012, -w), q(rb - 0.01, 0.006, -w * 1.3), q(rb - 0.01, 0.022, -w * 1.3), q(0.05, 0.004, -w), C.rim);
      body.quad(q(0.05, -0.012, w), q(0.05, 0.004, w), q(rb - 0.01, 0.022, w * 1.3), q(rb - 0.01, 0.006, w * 1.3), C.rim); body.end(); }
    ckCyl(body, [x + sd * (hw - 0.07), R, Z(u)], [x + sd * (hw - 0.02), R, Z(u)], 0.05, C.rimL, 12, true);
    ckCyl(body, [x + sd * (hw - 0.02), R, Z(u)], [x + sd * (hw - 0.001), R, Z(u)], 0.034, C.nut, 6, true); });
  body.bone = 0; body.group = '';
  // ---- the driver: the crew's own model (crew.js), as every car's driver is drawn, alone on the tub's middle line (solo:
  // no co-driver): seated as his eye puts him, his legs out along the nose to two pedals, his feet raised on them, his
  // hands on the wheel - the wheel (its rim, grips, buttons and the paddles behind it) the crew's as well; no handbrake ----
  const CE = crewEra(S), CDR = Object.assign({}, CREW_DRIVE[CE.era], { elbow: 0.05 }), sw = K.swheel, Wp = [sw[0], sw[1], Z(sw[2])], E = K.eye, FT = K.feet;
  let crewR = null;
  if (!ghost) {
    const hb = { kind: 'none', base: [0, 0.2, Z(-1.3)], top: [0, 0.3, Z(-1.3)] };
    const CR = crewBuild({ era: CE, drv: CDR, lever: 'paddle', solo: true, xd: 0, xc: 0, eye: [E[0], E[1], Z(E[2])], floorY: K.seat.floor, zFA: Z(0), roofY: null,
      wheel: { pos: Wp, tilt: CE.tilt, R: CE.wheel.r, t: CE.wheel.t, dish: CE.wheel.dish, style: CE.wheel.style, flat: !!CE.wheel.flat }, leverBase: null, leverTop: null, hb,
      feet: { pedX: FT.pedX, restX: FT.restX, ankY: FT.ankY, zMax: Z(FT.zMax), knee: FT.knee, noClutch: FT.noClutch },
      look: crewLook(S, D.crewLivery ? Object.assign({}, L, D.crewLivery) : L, CE), kc: 1 });
    crewR = Object.assign(CR, { era: CE, drv: CDR, lever: 'paddle', leverBase: [0, 0, 0], leverTop: [0, 0, 0.1], hb, xd: 0, xc: 0, wheelR: CE.wheel.r, wheelT: CE.wheel.t });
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
  fm62Box(cab, Z, [0, 0.60, -1.03], [0.2, 0.03, 0.035], C.carbon2);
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
  const I = { wheel: null, tach: new THREE.Object3D(), boost: new THREE.Object3D(), head: null, cohead: null, cabBone: null }; let cabMesh = null, crewMesh = null, crewLow = null, crewBones = null;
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
    id, root, tilt, body: bodyG, wheels, wheelR: (K.tyF.D + K.tyR.D) / 4, wheelRAx: [K.tyF.D / 2, K.tyR.D / 2], flame, I, eye, hood, tail,
    // (the cabin's places, for the cameras and the replay's views: the axles, the seat, the roll hoop)
    cab: { axles: [Z(0), Z(-S.wb)], seatZ: eye.position.z - 0.09, floorY: K.seat.floor, eyeY: eye.position.y, xd: 0, dTop: 0.63, dashRear: Z(-1.065), roof: null, hoopZ: Z(-1.82) },
    livery: L, lamps, wipers: [], panels: [], bay: null, speedo: 0, design: D, lkHead: null, shift35: null, display: null, formula: true,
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
      return rig;
    }
  };
  if (!ghost) rig.mech = fm62Mech(rig, S, Z);
  root.userData.carId = id; root.rig = rig;
  return rig;
}

// the running gear, by MechParts' parts (each frame: b the body, wN a wheel's upright, sN its turning hub, r the steering
// rack): double wishbones at each corner, a push-rod from the lower wishbone's outer end up to a rocker on the tub (the
// gearbox at the back), a track rod from the rack (a toe link at the back), a driveshaft to each rear hub, the upright,
// the carbon disc and its caliper, and the brake duct on the upright's inside
function fm62Mech(rig, S, Z) {
  const MP = MechParts, parts = [], col = h => fm62C(h), Cw = col('#16171a'), Cu = col('#55595e'), Cd = col('#2b2c2e'), Cdk = col('#1f2022'), Cc = col('#b3261e'), Cs = col('#3a3d40'), Cb = col('#121213');
  const B = (x, y, u) => ({ f: 'b', p: [x, y, Z(u)] }), Wp = (i, x, y, z) => ({ f: 'w' + i, p: [x, y, z] }), Sp = (i, x, y, z) => ({ f: 's' + i, p: [x, y, z] }), Rk = (x, y, u) => ({ f: 'r', p: [x, y, Z(u)] });
  const tube = (a, b, r, k, o) => parts.push(Object.assign({ t: 'tube', a, b, r, k, n: 6, cap: false }, o || {}));
  const ring = (f, x0, x1, ri, ro, k, k2, k3) => parts.push({ t: 'ring', f, x0, x1, ri, ro, k, k2: k2 || k, k3: k3 || k, n: 16, pat: 'plain' });
  const obox = (f, c, u, v, h, k) => parts.push({ t: 'obox', f, c, u, v, h, k });
  const arm = [];
  for (let i = 0; i < 4; i++) {
    const fr = i < 2, sd = rig.wheels[i].piv.position.x > 0 ? 1 : -1, R = rig.wheels[i].piv.position.y; // (inboard: -sd in the upright's frame)
    const xo = fr ? 0.112 : 0.138, yU = fr ? 0.135 : 0.13, yL = fr ? -0.128 : -0.128;
    const UO = Wp(i, -sd * xo, yU, 0), LO = Wp(i, -sd * (xo + 0.004), yL, 0);
    // wishbones: two legs each to the tub (front) or the gearbox (rear), faired
    const inU = fr ? [[0.150, 0.455, 0.17], [0.162, 0.468, -0.17]] : [[0.17, 0.43, -2.76], [0.155, 0.44, -3.07]];
    const inL = fr ? [[0.120, 0.250, 0.21], [0.134, 0.232, -0.22]] : [[0.18, 0.175, -2.74], [0.14, 0.185, -3.10]];
    for (const p of inU) tube(B(sd * p[0], p[1], p[2]), UO, 0.0115, Cw, { n: 6 });
    for (const p of inL) tube(B(sd * p[0], p[1], p[2]), LO, 0.0125, Cw, { n: 6 });
    // push-rod: from the lower wishbone's outer end to its rocker
    tube(Wp(i, -sd * (xo + 0.03), yL + 0.012, 0), fr ? B(sd * 0.095, 0.545, -0.02) : B(sd * 0.105, 0.43, -2.98), 0.0105, Cs, { n: 6 });
    // track rod (front, from the rack) or toe link (rear)
    if (fr) { const a = [-sd * (xo + 0.01), 0.06, 0.1]; arm.push(a); tube(Rk(sd * 0.135, 0.4, 0.12), Wp(i, a[0], a[1], a[2]), 0.0095, Cw, { n: 6 }); }
    else tube(B(sd * 0.16, 0.27, -3.12), Wp(i, -sd * (xo + 0.006), -0.06, -0.11), 0.0095, Cw, { n: 6 });
    // the upright: a casting inside the wheel from the lower ball joint to the upper
    obox('w' + i, [-sd * (xo - 0.02), 0, 0], [0, 1, 0], [0, 0, 1], [0.022, 0.13, 0.05], Cu);
    // the disc (carbon, 278 mm), its bell, the caliper behind the axle, the duct facing the airflow
    const xd = -sd * (fr ? 0.055 : 0.07); ring('s' + i, xd - 0.016, xd + 0.016, 0.085, 0.139, Cd, Cdk, Cdk);
    obox('w' + i, [xd, 0.0, -0.125], [0, 1, 0], [0, 0, 1], [0.03, 0.07, 0.022], Cc);
    obox('w' + i, [-sd * (xo - 0.005), -0.02, 0.1], [0, 1, 0], [0, 0, 1], [0.035, 0.05, 0.06], Cw);
    // the rear driveshafts: from the gearbox's outputs to the hubs, turning with the wheels
    if (!fr) { const g = B(sd * 0.13, 0.31, -2.95), h = Sp(i, -sd * (xo - 0.01), 0, 0); tube(g, h, 0.018, Cb, { n: 6, spin: 's' + i }); tube(g, MP.along(g, h, 0.06), 0.034, Cb, { n: 8 }); }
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
  P0.getCarPhysicsConfig = function (id) { const P = g0.call(this, id), D = this.designs[id]; if (P && D && D.formula) P.drivetrain.gearbox.type = `${P.sim.gears.length}-speed sequential, semi-automatic, shifted by paddles behind the wheel`; return P; }; }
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
  const aF = S.wb * (1 - S.wf), dcg = (K.sp.rhF || 0) * S.wf + (K.sp.rhR || 0) * (1 - S.wf), P = (x, y, u, o) => pts.push(Object.assign({ v: [x, y0 + y + dcg, u + aF] }, o || {}));
  for (const u of [-0.55, -1.7, -2.9]) P(0, 0.035, u, { floor: true }); for (const s of [1, -1]) P(s * 0.14, 0.035, -1.2, { floor: true });
  for (const s of [1, -1]) { P(s * 0.66, 0.095, -1.3, { floor: true }); P(s * 0.6, 0.095, -2.45, { floor: true }); P(s * 0.4, 0.095, -0.45, { floor: true });
    P(s * 0.69, 0.042, 0.88, { floor: true }); P(s * 0.69, 0.042, 0.52, { floor: true }); P(s * 0.48, 0.05, -3.0, { floor: true }); P(s * 0.45, 0.11, -3.38, { floor: true }); }
  P(0, 0.075, 0.75, { floor: true });
  P(0, 0.29, 0.99); P(0, 0.31, -3.45); P(0, 0.95, -1.85); P(0, 0.95, -2.02); P(0, 0.91, -1.575); P(0, 0.65, -2.85);
  for (const s of [1, -1]) { P(s * 0.5, 0.845, -3.12); P(s * 0.5, 0.845, -3.45); P(s * 0.39, 0.70, -1.3); P(s * 0.38, 0.76, -1.75); P(s * 0.70, 0.55, -1.5); P(s * 0.6, 0.45, -2.4);
    P(s * 0.70, 0.15, 0.7, { side: true }); P(s * 0.70, 0.27, 0.88, { side: true }); P(s * 0.70, 0.3, -1.3, { side: true }); P(s * 0.69, 0.3, -2.0, { side: true }); P(s * 0.5, 0.6, -3.3, { side: true }); P(s * 0.12, 0.33, 0.85, { side: true }); }
}
