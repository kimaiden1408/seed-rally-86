const T = await LAY75('turini'), C = T.real, R = C.r, P = T.pts, cum = (p => C._al75 ? C._al75[Math.min(C._al75.length - 1, p.rwm)] : NaN), out = []; const a = T.startIdx + 3585, b = T.startIdx + 3640;
for (let i = a; i <= b; i += 3) { const p = P[i], v = p.rwv, ex = R.x[v + 1] - R.x[v], ez = R.z[v + 1] - R.z[v], L = Math.hypot(ex, ez), t = ((p.x - R.x[v]) * ex + (p.z - R.z[v]) * ez) / (L * L), dx = p.x - (R.x[v] + ex * clamp(t, 0, 1)), dz = p.z - (R.z[v] + ez * clamp(t, 0, 1));
  out.push(`${(i - T.startIdx) * 2}m v${v} m${p.rwm} segL ${L.toFixed(1)} t ${t.toFixed(2)} off ${Math.hypot(dx, dz).toFixed(1)} along ${cum(p).toFixed(0)} hf ${(r75HAt(C, cum(p), [0,0,0]) || [NaN])[0].toFixed(2)} y ${p.y.toFixed(2)}`); }
return out.join('\n');
