// (round 99) views along kerbs: four streets near the start (wide enough for sidewalks), the eye on the sidewalk 0.9 m
// past the road's edge, 1.7 m up, looking 16 m on at the gutter; the car hidden
await new Promise(r => setTimeout(r, 12000));
const c = G.car, cand = [];
for (const t of EARTH.tiles.values()) if (t.st === 2 && t.ph) for (const R0 of t.roads || []) { const sc = t.isc || 1, n = R0.x.length, hw = R0.hw / sc; if (n < 4 || hw < 3 || hw > 9 || R0.kd.some(k => k)) continue;
  for (let k = 1; k < n - 2; k++) { const x = t.px + R0.x[k] / sc, z = t.pz + R0.z[k] / sc, d = Math.hypot(x - c.x, z - c.z); if (d < 20 || d > 260) continue;
    const x2 = t.px + R0.x[k + 1] / sc, z2 = t.pz + R0.z[k + 1] / sc, L = Math.hypot(x2 - x, z2 - z); if (L < 3) continue; const dx = (x2 - x) / L, dz = (z2 - z) / L;
    // (a straight-ish run of 20 m on)
    let ok = true, acc = 0; for (let j = k + 1; j < n - 1 && acc < 20; j++) { const ax = R0.x[j + 1] - R0.x[j], az = R0.z[j + 1] - R0.z[j], l2 = Math.hypot(ax, az) || 1; if ((ax * dx + az * dz) / l2 < 0.97) { ok = false; break; } acc += l2 / sc; } if (!ok || acc < 18) continue;
    cand.push({ x, z, dx, dz, hw, d, key: t.key + ':' + R0.i }); break; } }
cand.sort((p, q) => p.d - q.d); const pick = []; for (const p of cand) { if (pick.some(q => Math.hypot(q.x - p.x, q.z - p.z) < 60)) continue; pick.push(p); if (pick.length >= 4) break; }
window._views = pick.map(p => { const nx = -p.dz, nz = p.dx, o = p.hw + 0.9; return [p.x + nx * o, p.z + nz * o, 1.7, p.x + nx * (p.hw - 0.6) + p.dx * 16, p.z + nz * (p.hw - 0.6) + p.dz * 16, 0, 'kerb of ' + p.key]; });
window._w = 760; window._h = 430; if (G.mesh && G.mesh.root) G.mesh.root.visible = false;
