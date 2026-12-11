// Round 87: held stretches (f bit 1: hidden, held under another road's deck to a nose) that no drivable surface covers -
// holes in the network a car would fall through. usage: node tools/holes87.js [file] [--list N]
const fs = require('fs'), path = require('path');
const file = process.argv[2] || path.join(__dirname, '..', 'work/r87/world/shuto_net.json'), LIST = process.argv.includes('--list') ? +process.argv[process.argv.indexOf('--list') + 1] : 0;
const N = JSON.parse(fs.readFileSync(file, 'utf8')); const dd = (A, q) => { const o = []; let p = 0; for (const v of A) { p += v; o.push(p / q); } return o; }, un = (A, n, q) => { const o = []; for (let j = 0; j + 1 < A.length; j += 2) for (let c = 0; c < A[j + 1] && o.length < n; c++) o.push(A[j] / q); return o; };
const WS = N.ways.map(w => { const x = dd(w.x, 100), z = dd(w.z, 100), y = dd(w.y, 100), n = x.length; return { id: w.id, ref: w.ref, x, z, y, n, el: un(w.el, n, 100), er: un(w.er, n, 100), f: [...w.f].map(Number) }; });
const C = 16, cells = new Map(), key = (a, b) => a * 131072 + b;
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (R.f[k] & 1) continue; const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 0.5; for (let a = Math.floor((Math.min(R.x[k], R.x[k + 1]) - r) / C); a <= Math.floor((Math.max(R.x[k], R.x[k + 1]) + r) / C); a++) for (let b = Math.floor((Math.min(R.z[k], R.z[k + 1]) - r) / C); b <= Math.floor((Math.max(R.z[k], R.z[k + 1]) + r) / C); b++) { const kk = key(a, b); let A = cells.get(kk); if (!A) cells.set(kk, A = []); A.push([R, k]); } }
const covered = (x, z, y) => { const A = cells.get(key(Math.floor(x / C), Math.floor(z / C))) || []; for (const [R, k] of A) { const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue; const t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < -0.02 || t > 1.02) continue; const tc = Math.min(1, Math.max(0, t)), L = Math.sqrt(L2), lat = ((x - ax) * ez - (z - az) * ex) / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc; if (lat > el || -lat > er) continue; const ys = R.y[k] + (R.y[k + 1] - R.y[k]) * tc; if (Math.abs(ys - y) < 1.5) return true; } return false; };
let nH = 0, lenH = 0, nU = 0, lenU = 0; const out = [];
for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!(R.f[k] & 1)) continue; const L = Math.hypot(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); nH++; lenH += L; let unc = 0;
  for (const t of [0.25, 0.5, 0.75]) { const x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, y = R.y[k] + (R.y[k + 1] - R.y[k]) * t; if (!covered(x, z, y)) unc++; }
  if (unc >= 2) { nU++; lenU += L; out.push([R.id, R.ref, k, Math.round(R.x[k]), Math.round(R.z[k]), +L.toFixed(1)]); } }
console.log(JSON.stringify({ held: nH, heldKm: +(lenH / 1000).toFixed(2), uncovered: nU, uncoveredM: Math.round(lenU) }));
if (LIST) for (const r of out.slice(0, LIST)) console.log(r.join(' '));
