// (round 99) the roads' cross-slopes against their bends: for every road of the loaded squares, at each inner point
// away from bridges and tunnels, its bend's radius (from the points 3 back and 3 on) and the surface's tilt across it
// (EARTH.surf 0.4 m in from each edge): the bank - the outer side's rise over the width, + when the inside is lower
await new Promise(r => setTimeout(r, +(window._wait || 15000)));
const seen = new Set(), B = { tight: [], mid: [], wide: [], straight: [] }, worst = [];
for (const t of EARTH.tiles.values()) if (t.st === 2) for (const R0 of t.roads || []) { const key = t.key + ':' + R0.i; if (seen.has(key)) continue; seen.add(key); const n = R0.x.length; if (n < 7) continue; const sc = t.isc || 1;
  const R = { i: R0.i, name: R0.name, kd: R0.kd, hw: R0.hw / sc, hwp: R0.hwp ? Array.from(R0.hwp, v => v / sc) : null, x: Array.from(R0.x, v => t.px + v / sc), z: Array.from(R0.z, v => t.pz + v / sc), h: Array.from(R0.h) };
  for (let k = 3; k < n - 3; k += 1) { if (R.kd[k] || R.kd[k - 1] || R.kd[k - 3] || R.kd[k + 2]) continue;
    const ax = R.x[k - 3], az = R.z[k - 3], bx = R.x[k], bz = R.z[k], cx = R.x[k + 3], cz = R.z[k + 3];
    const la = Math.hypot(bx - ax, bz - az), lb = Math.hypot(cx - bx, cz - bz), lc = Math.hypot(cx - ax, cz - az); if (la < 2 || lb < 2) continue;
    const cr = (bx - ax) * (cz - bz) - (bz - az) * (cx - bx), rad = Math.abs(cr) > 1e-6 ? la * lb * lc / (2 * Math.abs(cr)) : 1e9;
    let dx = R.x[k + 1] - R.x[k - 1], dz = R.z[k + 1] - R.z[k - 1]; const l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, hw = R.hwp ? R.hwp[k] : R.hw, w = hw - 0.4; if (w < 1.5) continue;
    const yl = EARTH.surf(bx + nx * w, bz + nz * w, R.h[k] + 1.5), kl = EARTH.sk, yr = EARTH.surf(bx - nx * w, bz - nz * w, R.h[k] + 1.5), kr = EARTH.sk;
    if (!(yl > -1e3) || !(yr > -1e3) || kl !== 1 || kr !== 1) continue; const slope = (yl - yr) / (2 * w), bank = rad < 1e8 ? -slope * Math.sign(cr) : Math.abs(slope);
    const g = rad < 100 ? 'tight' : rad < 300 ? 'mid' : rad < 1000 ? 'wide' : 'straight'; B[g].push(bank);
    if (Math.abs(slope) > 0.09) worst.push([R.i, R.name || '', Math.round(bx), Math.round(bz), +slope.toFixed(3), Math.round(rad)]); } }
const st = a => { if (!a.length) return null; const s = a.slice().sort((p, q) => p - q), q = f => +s[Math.min(s.length - 1, Math.floor(f * s.length))].toFixed(3); return { n: a.length, p10: q(0.1), p50: q(0.5), p90: q(0.9), max: +s[s.length - 1].toFixed(3), over2: +(a.filter(v => v > 0.02).length / a.length).toFixed(2), neg2: +(a.filter(v => v < -0.02).length / a.length).toFixed(2) }; };
return JSON.stringify({ tight: st(B.tight), mid: st(B.mid), wide: st(B.wide), straight: st(B.straight), worst: worst.slice(0, 12), nworst: worst.length });
