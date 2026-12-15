// ==== ROUND 94: THE EARTH EVERYWHERE, ITS FAULTS FIXED (claude/earth-fixes-2026-12.md) ====
// ---- how steep a road and a junction may be: as steep as the land they lie on ----
// (a stretch k of road R: its land's slope along it over 40 m each side, plus 5 %, between the road's own limit and 37 % -
// the slope taken from each half of that span and the lesser of the two, and none where the halves disagree: a hillside
// is steep the whole way, while one building's, cutting's or trench's edge in the land's model - Chicago's, Gangnam's -
// is steep over one half only and leaves a flat street at its old limit, as does land no steeper than that limit (a
// margin's freedom there only let the profile follow the model's noise: Gangnam's junctions). Within 10 m of a junction
// the old limit, the new one reached 40 m out: a junction's plane is flatter than its hillside, and an arm let down from
// it as steep as its land fell from the plane's edge as a cliff - Chongqing's)
function n94Jn(M) { if (M.n94J) return M.n94J; const J = new Map();
  for (const C of M.cons.values()) { const at = C.at; if (at.length < 2) continue; let mid = false; for (const [ri, s] of at) { const R = M.roads[ri]; if (R && R.np >= 2 && s > R.s[0] + 1e-3 && s < R.s[R.np - 1] - 1e-3) mid = true; }
    if (at.length < 3 && !mid) continue; for (const [ri, s] of at) { let a = J.get(ri); if (!a) J.set(ri, a = []); a.push(s); } }
  return (M.n94J = J); }
function n94G(M, R, k, g) { const m = M.F.m, s0 = Math.max(R.s[0], R.s[k] - 40 * m), s1 = Math.min(R.s[R.np - 1], R.s[k + 1] + 40 * m), L = (s1 - s0) / m;
  if (L < 30) return g; const Js = n94Jn(M).get(R.i); let dj = 1e9; if (Js) for (const s of Js) dj = Math.min(dj, s < R.s[k] ? R.s[k] - s : s > R.s[k + 1] ? s - R.s[k + 1] : 0);
  const w = clamp((dj / m - 10) / 30, 0, 1); if (w <= 0) return g;
  const a = n91At(R, s0), c = n91At(R, (s0 + s1) / 2), b = n91At(R, s1), ha = M.Sat(a.x, a.z), hc = M.Sat(c.x, c.z), hb = M.Sat(b.x, b.z), g1 = (hc - ha) / (L / 2), g2 = (hb - hc) / (L / 2);
  if (g1 * g2 <= 0) return g; const gl = Math.min(Math.abs(g1), Math.abs(g2)); if (gl <= g) return g; return g + (Math.min(0.37, gl + 0.05) - g) * w; }
// (a junction's plane: as steep as its steepest arm over its first 10 m, plus 3 %, between 12 % and 37 % - where its land
// is steep: the land's slope round it 40 m each way, each way's the lesser of its two halves' as for a road (n94G); on
// land no steeper than 12 % the old 12 %, the arms' own steepness there being the land's model's noise - Gangnam's)
function n94Cap(M, A, cx, cz) { const m = M.F.m; let g = 0;
  for (const a of A) { const e = a.e, x = e.xs && e.xs[a.end]; if (!x) continue; const s1 = a.end ? Math.max(e.sa, x.s - 10 * m) : Math.min(e.sb, x.s + 10 * m), L = Math.abs(s1 - x.s) / m; if (L < 2) continue; g = Math.max(g, Math.abs(n91At(e.R, s1).h - x.h) / L); }
  const r = 40 * m, h0 = M.Sat(cx, cz), sl = (p, q) => { const g1 = (h0 - p) / 40, g2 = (q - h0) / 40; return g1 * g2 > 0 ? Math.min(Math.abs(g1), Math.abs(g2)) : 0; };
  const gl = Math.hypot(sl(M.Sat(cx - r, cz), M.Sat(cx + r, cz)), sl(M.Sat(cx, cz - r), M.Sat(cx, cz + r)));
  if (gl <= N91.slope) return N91.slope; return clamp(Math.min(g, gl + 0.05) + 0.03, N91.slope, 0.37); }
