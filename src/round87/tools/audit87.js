// Round 87: the Shuto network checked as a car would meet it (work/r86/world/shuto_net.json, or the file given).
// Every drivable stretch sampled every 2 m along and 0.5 m across its carriageway, 0.3 m in from its edges:
// - step: another drivable road's surface over the point 0.08-0.7 m above this one's (a wheel climbs onto it: a kerb
//   or a wall to a car);
// - low: another's surface 0.7-4.2 m above (its parapets and girders at a car's height, or just over its roof);
// - wall: a parapet of the network's within 0.25 m of the point at a car's middle height;
// - gap: no surface of its own road under the point (a hole);
// - grade: a stretch steeper than 15 %.
// Spots are counted per 20 m of road; usage: node tools/audit87.js [file] [--list N] [--json out.json]
const fs = require('fs'), path = require('path'), W = p => path.join(__dirname, '..', p);
const args = process.argv.slice(2), file = args.find((a, i) => !a.startsWith('--') && !(i > 0 && args[i - 1].startsWith('--'))) || W('work/r86/world/shuto_net.json');
const LIST = +(args[args.indexOf('--list') + 1] || 0) || 0, JOUT = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const N = JSON.parse(fs.readFileSync(file, 'utf8'));
const dd = (A, q) => { const o = new Float64Array(A.length); let p = 0; for (let k = 0; k < A.length; k++) { p += A[k]; o[k] = p / q; } return o; };
const unrle = (A, n, q) => { const o = new Float64Array(n); let k = 0; for (let j = 0; j + 1 < A.length; j += 2) for (let c = 0; c < A[j + 1] && k < n; c++) o[k++] = A[j] / q; return o; };
const PLAIN = N.v === 'plain'; // (a network as the stage has it: tools' probe work/r87/probe/exportnet.js - plain arrays)
const WS = N.ways.map((w, i) => { const x = PLAIN ? Float64Array.from(w.X) : dd(w.x, 100), z = PLAIN ? Float64Array.from(w.Z) : dd(w.z, 100), y = PLAIN ? Float64Array.from(w.Y) : dd(w.y, 100), cs = PLAIN ? Float64Array.from(w.CS) : dd(w.cs, 1000), n = x.length; const f = []; for (let k = 0; k + 1 < n; k++) f.push(+w.f[k]);
  const s = new Float64Array(n); for (let k = 1; k < n; k++) s[k] = s[k - 1] + Math.hypot(x[k] - x[k - 1], z[k] - z[k - 1]);
  return { i, id: w.id, ref: w.ref || '', nm: w.nm || '', tu: w.tu, br: w.br, n, x, z, y, cs, el: PLAIN ? Float64Array.from(w.EL) : unrle(w.el, n, 100), er: PLAIN ? Float64Array.from(w.ER) : unrle(w.er, n, 100), f, s }; });
const DRV = (R, k) => !(R.f[k] & 1);
// (the stretches in cells of 16 m; the parapets as thin pieces, as the game makes them: see w86WallOf)
const C = 16, cells = new Map(), wcells = new Map(), key = (a, b) => a * 131072 + b;
const addC = (M, x0, x1, z0, z1, v) => { for (let a = Math.floor(x0 / C); a <= Math.floor(x1 / C); a++) for (let b = Math.floor(z0 / C); b <= Math.floor(z1 / C); b++) { const k = key(a, b); let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); } };
const walls = [];
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!DRV(R, k)) continue; const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 0.3;
  addC(cells, Math.min(R.x[k], R.x[k + 1]) - r, Math.max(R.x[k], R.x[k + 1]) + r, Math.min(R.z[k], R.z[k + 1]) - r, Math.max(R.z[k], R.z[k + 1]) + r, [R, k]);
  for (const sd of [1, -1]) { if (!(R.f[k] & (sd > 0 ? 2 : 4))) continue; const ax = R.x[k], az = R.z[k], bx = R.x[k + 1], bz = R.z[k + 1], h = Math.atan2(bx - ax, bz - az), ox = Math.cos(h) * sd, oz = -Math.sin(h) * sd, ea = sd > 0 ? R.el[k] : R.er[k], eb = sd > 0 ? R.el[k + 1] : R.er[k + 1];
    const ya = R.y[k] + R.cs[k] * sd * ea, yb = R.y[k + 1] + R.cs[k + 1] * sd * eb, bit = sd > 0 ? 2 : 4, e0 = k > 0 && (R.f[k - 1] & bit) && !(R.f[k - 1] & 1) ? 0.4 : 0, e1 = k + 2 < R.n && (R.f[k + 1] & bit) && !(R.f[k + 1] & 1) ? 0.4 : 0, ux = Math.sin(h), uz = Math.cos(h), tall = R.tu ? 5.4 : 1.05;
    const wl = { R, k, sd, ax: ax - ux * e0 + ox * ea, az: az - uz * e0 + oz * ea, bx: bx + ux * e1 + ox * eb, bz: bz + uz * e1 + oz * eb, ya, yb, bot: Math.min(ya, yb) - 1.0, top: Math.max(ya, yb) + tall, th: 0.35, ox, oz };
    walls.push(wl); addC(wcells, Math.min(wl.ax, wl.bx) - 1, Math.max(wl.ax, wl.bx) + 1, Math.min(wl.az, wl.bz) - 1, Math.max(wl.az, wl.bz) + 1, wl); } }
// (the drivable surfaces over (x, z): each with its height there)
const surfs = (x, z, out) => { out.length = 0; const A = cells.get(key(Math.floor(x / C), Math.floor(z / C))); if (!A) return out;
  for (const [R, k] of A) { const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue; const t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < -0.02 || t > 1.02) continue;
    const tc = Math.min(1, Math.max(0, t)), L = Math.sqrt(L2), lat = ((x - ax) * ez - (z - az) * ex) / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc; if (lat > el + 0.02 || -lat > er + 0.02) continue;
    out.push({ R, k, y: R.y[k] + (R.y[k + 1] - R.y[k]) * tc + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * tc) * lat }); }
  return out; };
// (a parapet within r of (x, z) at height y: its inner face's line within r, y between its foot and top)
const wallNear = (x, z, y, r) => { const A = wcells.get(key(Math.floor(x / C), Math.floor(z / C))); if (!A) return null;
  for (const wl of A) { if (y < wl.bot || y > wl.top) continue; const ex = wl.bx - wl.ax, ez = wl.bz - wl.az, L2 = ex * ex + ez * ez || 1e-9, t = ((x - wl.ax) * ex + (z - wl.az) * ez) / L2; if (t < 0 || t > 1) continue;
    const px = wl.ax + ex * t, pz = wl.az + ez * t, d = (x - px) * wl.ox + (z - pz) * wl.oz; // (d > 0: outward, into the wall's thickness)
    if (d > -r && d < wl.th + r) return wl; }
  return null; };
const spots = { step: new Map(), low: new Map(), wall: new Map(), wallIn: new Map(), gap: new Map(), grade: new Map() }, tmp = [], DEP = { edge: 0, in: 0, deep: 0 };
const mark = (kind, R, k, x, z, info) => { const sk = R.i * 100000 + Math.floor(R.s[k] / 20); const M = spots[kind]; const e = M.get(sk); if (e) { e.n++; return; } M.set(sk, { n: 1, R, k, x, z, info }); };
let samples = 0; const WCLS = {};
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!DRV(R, k)) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L = Math.hypot(ex, ez); if (L < 0.05) continue; const ux = ex / L, uz = ez / L, lx = uz, lz = -ux;
  const g = Math.abs(R.y[k + 1] - R.y[k]) / Math.max(0.5, L); if (g > 0.15 && L > 0.5) mark('grade', R, k, ax, az, [+g.toFixed(2), +(R.y[k + 1] - R.y[k]).toFixed(2)]);
  for (let u = 0; u < L; u += 2) { const t = u / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * t, er = R.er[k] + (R.er[k + 1] - R.er[k]) * t, y0 = R.y[k] + (R.y[k + 1] - R.y[k]) * t, cs = R.cs[k] + (R.cs[k + 1] - R.cs[k]) * t;
    for (let lat = -er + 0.3; lat <= el - 0.3 + 1e-6; lat += 0.5) { samples++; const x = ax + ux * u + lx * lat, z = az + uz * u + lz * lat, ys = y0 + cs * lat;
      const S = surfs(x, z, tmp); let own = false, worst = null;
      for (const s of S) { if (s.R === R && Math.abs(s.k - k) <= 1) { own = true; continue; } const dy = s.y - ys; if (dy > 0.08 && dy <= 0.7) { if (!worst || worst[0] !== 'step') worst = ['step', dy, s.R]; } else if (dy > 0.7 && dy < 4.2 && !worst) worst = ['low', dy, s.R]; }
      if (!own) mark('gap', R, k, x, z, [+lat.toFixed(1)]);
      if (worst) mark(worst[0], R, k, x, z, [+worst[1].toFixed(2), worst[2].id, worst[2].ref]);
      const wl = wallNear(x, z, ys + 0.55, 0.25); if (wl && !(wl.R === R && Math.abs(wl.k - k) <= 3)) { const hR = Math.atan2(ux, uz), hW = Math.atan2(wl.bx - wl.ax, wl.bz - wl.az), da = Math.abs(Math.atan2(Math.sin(hR - hW), Math.cos(hR - hW))), yw = (wl.ya + wl.yb) / 2, dyw = yw - ys;
          if (process.env.DBGSPOT) { const [di, dx, dz] = process.env.DBGSPOT.split(',').map(Number); if (R.id === di && Math.hypot(x - dx, z - dz) < 12) console.log('DBG sample', R.id, k, x.toFixed(2), z.toFixed(2), 'lat', lat.toFixed(2), 'ys', ys.toFixed(2), '-> wall', wl.R.id, 'k', wl.k, 'sd', wl.sd, 'a', wl.ax.toFixed(2), wl.az.toFixed(2), 'b', wl.bx.toFixed(2), wl.bz.toFixed(2), 'y', wl.ya.toFixed(2), wl.yb.toFixed(2)); }
          const cls = Math.abs(dyw) < 0.5 ? (da < 0.52 ? 'same' : da > 2.62 ? 'opp' : 'cross') : (Math.abs(dyw) < 3 ? 'near' : 'far'); WCLS[cls] = (WCLS[cls] || 0) + 1; const depth = Math.min(lat + er, el - lat); DEP[depth < 0.8 ? 'edge' : depth < 2 ? 'in' : 'deep']++; if (depth >= 0.8) mark('wallIn', R, k, x, z, [wl.R.id, wl.R.ref, wl.sd, cls, +depth.toFixed(1)]); mark('wall', R, k, x, z, [wl.R.id, wl.R.ref, wl.sd, cls]); } } } }
const totalLen = WS.reduce((a, R) => { let s = 0; for (let k = 0; k + 1 < R.n; k++) if (DRV(R, k)) s += R.s[k + 1] - R.s[k]; return a + s; }, 0);
const summary = { file: path.basename(file), km: +(totalLen / 1000).toFixed(1), samples, spots: {} };
for (const kd of Object.keys(spots)) summary.spots[kd] = spots[kd].size;
summary.wallSamples = WCLS; summary.wallDepth = DEP; console.log(JSON.stringify(summary));
if (LIST) for (const kd of Object.keys(spots)) { const L = [...spots[kd].values()].sort((a, b) => b.n - a.n).slice(0, LIST); if (L.length) console.log(kd, L.map(e => [e.R.id, e.R.ref, Math.round(e.x), Math.round(e.z), e.n, ...(e.info || [])].join(' ')).join(' | ')); }
if (JOUT) { const out = {}; for (const kd of Object.keys(spots)) out[kd] = [...spots[kd].values()].map(e => [e.R.id, Math.round(e.x), Math.round(e.z), e.n, ...(e.info || [])]); fs.writeFileSync(JOUT, JSON.stringify({ summary, out })); }
