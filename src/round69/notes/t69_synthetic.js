// Round 69: the hairpin rule (rw69Hairpin) on a made-up bend - a straight, a 110-degree turn mostly in three short pieces,
// a straight - and the tightest radius left. node notes/t69_synthetic.js
const fs = require('fs');
const wrapAngle = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = (e0, e1, x) => { const t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }, STEP = 2;
eval(fs.readFileSync(require('path').join(__dirname, '../patches/r69_st.js'), 'utf8').replace('const RW69 =', 'var RW69 ='));
// a line: straight, then a sharp 110-degree turn mostly in 3 pieces of tiny radius, then straight
const ds = 1.95, n = 120, X = new Float64Array(n), Z = new Float64Array(n), H = new Float64Array(n), K = new Float32Array(n);
let x = 0, z = 0, h = 0; const kp = m => (m >= 58 && m < 61) ? (110 * Math.PI / 180) / (3 * ds) : (m >= 55 && m < 58) || (m >= 61 && m < 64) ? 0.02 : 0;
for (let m = 0; m < n; m++) { X[m] = x; Z[m] = z; H[m] = wrapAngle(h); const k = kp(m); if (Math.abs(k) < 1e-9) { x += Math.sin(h) * ds; z += Math.cos(h) * ds; } else { x += (Math.cos(h) - Math.cos(h + k * ds)) / k; z += (Math.sin(h + k * ds) - Math.sin(h)) / k; } h += k * ds; }
const CL = { n, ds, x: X, z: Z, h: H, k: K }, X0 = Float64Array.from(X), Z0 = Float64Array.from(Z);
const Ws = new Float32Array(n).fill(6.4);
const r = rw69Hairpin(CL, Ws, false); console.log(JSON.stringify(r));
let worst = 1e9; for (let m = 1; m < n - 1; m++) { const k = wrapAngle(H[m + 1] - H[m - 1]) / (2 * ds); const R = 1 / Math.max(1e-9, Math.abs(k)); if (R < worst) worst = R; }
let segMin = 9, segMax = 0; for (let m = 0; m < n - 1; m++) { const s = Math.hypot(X[m + 1] - X[m], Z[m + 1] - Z[m]); segMin = Math.min(segMin, s); segMax = Math.max(segMax, s); }
// the radius from positions (circumcircle of m-1, m, m+1)
let worstP = 1e9; for (let m = 1; m < n - 1; m++) { const ax = X[m - 1], az = Z[m - 1], bx = X[m], bz = Z[m], cx = X[m + 1], cz = Z[m + 1]; const A = Math.hypot(bx - ax, bz - az), B = Math.hypot(cx - bx, cz - bz), C = Math.hypot(cx - ax, cz - az), cr = Math.abs((bx - ax) * (cz - az) - (bz - az) * (cx - ax)); const R = cr > 1e-12 ? A * B * C / (2 * cr) : 1e9; if (R < worstP) worstP = R; }
console.log('min R by heading', worst.toFixed(2), 'by positions', worstP.toFixed(2), 'seg', segMin.toFixed(3), segMax.toFixed(3), 'end moved', Math.hypot(X[n - 1] - X0[n - 1], Z[n - 1] - Z0[n - 1]).toFixed(4));
