// (round 99) the tightest banked bends near the start: for each road point within 350 m, its bend radius and the bank
// measured across it (as bank.js); the best two (radius 25-120 m, bank over 5 %) as views: along the road 28 m before
// the apex at a driver's eye, and from the bend's outside, 14 m off, low
await new Promise(r => setTimeout(r, 15000));
const c = G.car, cand = [];
for (const t of EARTH.tiles.values()) if (t.st === 2 && t.ph) for (const R0 of t.roads || []) { const sc = t.isc || 1, n = R0.x.length; if (n < 9) continue;
  const X = Array.from(R0.x, v => t.px + v / sc), Z = Array.from(R0.z, v => t.pz + v / sc), H = Array.from(R0.h);
  for (let k = 4; k < n - 4; k++) { if (R0.kd[k] || R0.kd[k - 1]) continue; const bx = X[k], bz = Z[k]; if (Math.hypot(bx - c.x, bz - c.z) > 350) continue;
    const ax = X[k - 3], az = Z[k - 3], cx = X[k + 3], cz = Z[k + 3], la = Math.hypot(bx - ax, bz - az), lb = Math.hypot(cx - bx, cz - bz), lc = Math.hypot(cx - ax, cz - az); if (la < 3 || lb < 3) continue;
    const cr = (bx - ax) * (cz - bz) - (bz - az) * (cx - bx), rad = la * lb * lc / (2 * Math.abs(cr) + 1e-9); if (rad < 25 || rad > 120) continue;
    let dx = X[k + 1] - X[k - 1], dz = Z[k + 1] - Z[k - 1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const nx = -dz, nz = dx, hw = (R0.hwp ? R0.hwp[k] : R0.hw) / sc, w = hw - 0.4; if (w < 2) continue;
    const yl = EARTH.surf(bx + nx * w, bz + nz * w, H[k] + 1.5), kl = EARTH.sk, yr = EARTH.surf(bx - nx * w, bz - nz * w, H[k] + 1.5), kr = EARTH.sk; if (kl !== 1 || kr !== 1) continue;
    const bank = -(yl - yr) / (2 * w) * Math.sign(cr); if (bank < 0.05) continue;
    // (back along the road 28 m: walk the points)
    let j = k, acc = 0; while (j > 0 && acc < 28) { acc += Math.hypot(X[j] - X[j - 1], Z[j] - Z[j - 1]); j--; }
    cand.push({ bank, rad, x: bx, z: bz, nx: nx * Math.sign(cr), nz: nz * Math.sign(cr), bx: X[j], bz: Z[j], name: R0.name || '', key: t.key + ':' + R0.i }); } }
cand.sort((p, q) => (q.bank - p.bank) || (p.rad - q.rad)); const pick = []; for (const p of cand) { if (pick.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 80)) continue; pick.push(p); if (pick.length >= 2) break; }
window._views = []; for (const p of pick) { // (nx, nz: toward the bend's inside)
  window._views.push([p.bx, p.bz, 1.3, p.x, p.z, 0.6, (p.name || 'bend') + ' r' + Math.round(p.rad) + ' m, bank ' + (p.bank * 100).toFixed(1) + ' %']);
  window._views.push([p.x - p.nx * 16, p.z - p.nz * 16, 1.0, p.x + p.nx * 2, p.z + p.nz * 2, 0.2, 'from its outside']); }
window._picked = pick.map(p => [Math.round(p.x), Math.round(p.z), Math.round(p.rad), +p.bank.toFixed(3), p.name]);
