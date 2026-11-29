// The key figures of a ftreal.js result, the ring against the measured tyre, one line each (node harness/ftcmp.js file...)
const fs = require('fs');
const deg = Math.PI / 180;
function key(X) {
  const R = X.ring, M = X.mf, o = {};
  const at = (tab, Fz, a) => { const r = tab[Fz].find(x => x[0] === a); return r; };
  for (const src of ['ring', 'mf']) { const T = src === 'ring' ? R : M, k = {};
    k.Cy = [2000, 4000, 6000, 8000].map(Fz => +(at(T.lat, Fz, 1)[1] / Math.tan(deg) / 1000).toFixed(1)); // kN/rad from 1 deg
    k.muy = [2000, 4000, 6000, 8000].map(Fz => { let b = 0, a0 = 0; for (const r of T.lat[Fz]) if (r[1] > b) { b = r[1]; a0 = r[0]; } return +(b / Fz).toFixed(3) + '@' + a0; });
    k.trail1 = [2000, 4000, 6000, 8000].map(Fz => +(1000 * at(T.lat, Fz, 1)[2] / at(T.lat, Fz, 1)[1]).toFixed(1)); // mm
    k.MzPk = [2000, 4000, 6000, 8000].map(Fz => { let b = -1e9, a0 = 0; for (const r of T.lat[Fz]) if (r[2] > b) { b = r[2]; a0 = r[0]; } return Math.round(b) + '@' + a0; });
    k.Mz0x = [4000].map(Fz => { const L = T.lat[Fz]; for (let i = 1; i < L.length; i++) if (L[i - 1][2] > 0 && L[i][2] <= 0) return +(L[i - 1][0] + (L[i][0] - L[i - 1][0]) * L[i - 1][2] / (L[i - 1][2] - L[i][2])).toFixed(1); return null; })[0];
    k.cam = +(((T.cam[3][1] - T.cam[0][1]) / 8)).toFixed(1); // N/deg, towards the lean positive (4 deg each way)
    k.Kx = [2000, 4000, 6000, 8000].map(Fz => { const r = T.lon[Fz][0]; return +((r[1] - r[2]) / 0.02 / 1000).toFixed(1); }); // kN per unit slip (1% each way)
    k.mux = [2000, 4000, 6000, 8000].map(Fz => { let d = 0, b = 0; for (const r of T.lon[Fz]) { d = Math.max(d, r[1]); b = Math.max(b, -r[2]); } return +(d / Fz).toFixed(3) + '/' + +(b / Fz).toFixed(3); });
    const rr = T.rr, c = (V, Fz, p) => { const r = rr.find(x => Math.abs(x.V - V) < 0.05 && x.Fz === Fz && (p == null ? !x.p || Math.abs(x.p - 2.2) < 1e-9 : Math.abs((x.p || 2.2) - p) < 1e-9)); return r ? r.crr : null; };
    k.crr = { v5: c(5, 4000), v16: c(16.7, 4000), v30: c(30, 4000), v55: c(55.6, 4000), f2k: c(16.7, 2000), f8k: c(16.7, 8000), p18: c(16.7, 4000, 1.8), p26: c(16.7, 4000, 2.6) };
    k.crr.loadExp = +(Math.log((k.crr.f8k * 8000) / (k.crr.f2k * 2000)) / Math.log(4)).toFixed(2);
    k.patch = T.patch.map(p => p.len + 'x' + p.width).join(' ');
    k.stand = T.stand.map(s => Math.round(s.cy / 1000) + '/' + Math.round(s.cx / 1000) + (s.cpsi ? '/' + s.cpsi : '')).join(' ');
    k.pres = T.pres.map(p => p.Fy05 + ',' + Math.round(p.Kx / 1000) + ',' + p.Mz1 + ',' + (p.pk.mu.toFixed ? p.pk.mu.toFixed(3) : p.pk.mu)).join(' | ');
    o[src] = k; }
  o.modes = [R.modes, M.modes]; o.relax = [R.relax && R.relax.d63, M.relax.sigma_from_stiffness];
  return o;
}
for (const f of process.argv.slice(2)) { const X = JSON.parse(fs.readFileSync(f, 'utf8')), k = key(X); console.log('==', f, X.spec.variant ? JSON.stringify(X.spec.variant) : '', 'fitted', JSON.stringify(X.ring.fitted));
  for (const n of Object.keys(k.ring)) console.log('  ', n.padEnd(7), 'ring', JSON.stringify(k.ring[n]), '\n          real', JSON.stringify(k.mf[n]));
  console.log('   modes', JSON.stringify(k.modes), 'relax', JSON.stringify(k.relax)); }
module.exports = { key };
