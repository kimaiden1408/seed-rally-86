// ======== round 96: the Earth's faults round 95 left (claude/earth-fixes-2026-12.md, round 96 part) ========
// ---- a road's drawing slips: hooks and spikes ----
// (a road's first or last leg under 14 units (8 m at the equator, 7 m at 35 degrees) turning back on the next by more
// than 100 degrees - a hook - or any point turning back by more than 150 degrees on a leg that short - a spike: a slip of
// the drawing. Its point is dropped unless a connector stands on it. Left in, the road's ribbon folded over itself there
// and the junction at its end lost the road's floor: Rio's tunnel r666 under Avenida Presidente Antonio Carlos began
// with a 3 m hook back from its portal, a hole in its floor)
function n96Unhook(l, cpos) { const P = []; for (let i = 0; i + 1 < l.length; i += 2) P.push([l[i], l[i + 1]]); if (P.length < 3) return l;
  const onCon = p => cpos.some(c => Math.abs(c[0] - p[0]) < 0.75 && Math.abs(c[1] - p[1]) < 0.75); let cut = 0;
  for (let pass = 0, ch = true; ch && pass < 12 && P.length > 2; pass++) { ch = false;
    for (let k = 1; k + 1 < P.length; k++) { const a = P[k - 1], b = P[k], c = P[k + 1], ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1], la = Math.hypot(ux, uz), lb = Math.hypot(vx, vz); if (!la || !lb) continue;
      const cs = (ux * vx + uz * vz) / (la * lb), endLeg = k === 1 ? la : k === P.length - 2 ? lb : 1e9;
      if (((endLeg < 14 && cs < -0.17) || (Math.min(la, lb) < 14 && cs < -0.866)) && !onCon(b)) { P.splice(k, 1); ch = true; cut++; break; } } }
  if (!cut) return l; const o = new l.constructor(P.length * 2); for (let k = 0; k < P.length; k++) { o[k * 2] = P[k][0]; o[k * 2 + 1] = P[k][1]; } return o; }
// ---- a tunnel's ramps and its lid ----
// (how fast a tunnel may fall from its portal: 6 % on a motorway or a trunk road, 8 % down to a tertiary road, 10 % on
// residential streets, 14 % on lanes and service roads - a garage's ramp; all were held to 6 %, so a short shallow tunnel
// - Rio's service tunnel under Avenida Presidente Antonio Carlos, 2.5 m under the avenue 20 m in - stayed too shallow
// for its roof)
function n96TunG(R) { const r = R.rank; return r <= 1.5 ? 0.06 : r <= 4.5 ? 0.08 : r <= 6.5 ? 0.10 : 0.14; }
// (a tunnel's wall or roof top at (x, z) over its floor y: H over it, but no higher than 0.3 m under the land there or
// under a road over it, and never under 2.4 m: its walls had stood 3 m out of the avenue over Rio's shallow tunnel)
function n96Lid(M, x, z, y, H) { let a = M.Raw(x, z); const s = n91Y(M, x, z, y + H + 3); if (s !== null && s > y + 1.5) a = Math.min(a, s);
  return Math.max(y + Math.min(H, 2.4), Math.min(y + H, a - 0.3)); }
// ---- a crossing no deck could clear: at grade ----
// (a bridge over a road at grade so near its end - held there, at a junction - that at 6 % from that end, with the road
// under it let down as far as its own junctions allow (4.5 m at most), it could not stand 2.6 m over it: no car could
// pass under it. The crossing is at grade - the bridge's tag runs on past where it comes down, or the road under it
// meets it there - and its run from that crossing to that end is laid at grade. Mumbai's A H Wadia Marg came down to
// its junction 16 m past the Santa Cruz-Chembur Link Road's westbound way, which it had "crossed" 1.2 m over; its other
// end was raised 3 m on the way in to clear it. Returns whether a run was cut so)
function n96AtGrade(M, R, a, b, ends, cr) { const m = M.F.m; let best = null;
  for (const c of cr) { let deck = Infinity, held = null;
    for (const E of ends) { const ch = E.ch, rmax = !ch ? 0 : ch.end === 'junction' ? Math.max(0, 0.08 * ((ch.d || 0) - 1)) : 7, v = E.h + rmax + 0.06 * Math.abs(c.sb - R.s[E.p] / m); if (v < deck) { deck = v; held = E; } }
    if (!held) continue;
    const L = c.L, Ca = n92Chain(M, L, c.j, -1, 300, R), Cb = n92Chain(M, L, c.j + 1, 1, 300, R), da = c.sl - L.s[c.j] / m, db = L.s[c.j + 1] / m - c.sl;
    let bot = c.hl - 4.5; for (const [C, d1] of [[Ca, da], [Cb, db]]) if (C.end === 'junction') { const room = C.d + d1 - c.flat; bot = room <= 1 ? c.hl : Math.max(bot, C.h - 0.08 * room); }
    if (deck - bot >= 2.6) continue;
    const dE = Math.abs(c.sb - R.s[held.p] / m); if (!best || dE < best.dE) best = { c, E: held, dE }; }
  if (!best) return false;
  const { c, E } = best; let q = a; while (q + 1 < b && R.s[q + 1] / m < c.sb) q++; // (the stretch the crossing is on)
  if (E.p === b) for (let k = q; k < b; k++) R.kd[k] = 0; else for (let k = a; k <= q; k++) R.kd[k] = 0;
  return true; }
// ---- a road split in two at a shallow angle: each branch from its own side of it ----
// (a map draws both branches of a split from the one point on the middle of the road they leave - and so they leave it
// side by side over its middle only, a lane's width or two narrower than it: its outer lanes ended at the split. Yan'an
// Elevated Road in Shanghai, 8.6 m wide, splits into two ways 3.8 m wide 6 degrees apart - a car in its outer lane drove
// off the deck there, 10 m down. Where three arms meet, two of them within 25 degrees of each other and the third within
// 25 degrees of straight on from them, and the third wider than either: each branch's line moved across, at the split,
// so its outer edge lies on the third's (or, if the two together are narrower than it, so they meet in its middle), back
// to its own line over as far as the two take to part by as much, 8 to 60 m (no more than 45 % of the way to its next
// junction). A branch that is the same road as the one it leaves is not moved (its line goes on through the split))
function n96Ysplit(M, J, ptE, hwE) { const m = M.F.m, cos25 = Math.cos(25 * D2R);
  const dir = (e, end) => { const d = Math.min(9 * m, e.L * 0.5), p0 = ptE(e, end, 0), p1 = ptE(e, end, d), L = Math.hypot(p1.x - p0.x, p1.z - p0.z) || 1; return [(p1.x - p0.x) / L, (p1.z - p0.z) / L]; };
  for (const C of J) { const A = C.arms; if (A.length !== 3 || C.nodes.length !== 1 || C.inner.length) continue;
    const D3 = A.map(a => dir(a.e, a.end)), H = A.map(a => hwE(a.e, a.end, 0)); let best = null;
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 2, 0]]) { const cs = D3[i][0] * D3[j][0] + D3[i][1] * D3[j][1]; if (!best || cs > best.cs) best = { i, j, k, cs }; }
    if (best.cs < cos25) continue; const { i, j, k } = best, bx = D3[i][0] + D3[j][0], bz = D3[i][1] + D3[j][1], bl = Math.hypot(bx, bz) || 1;
    if (-(D3[k][0] * bx + D3[k][1] * bz) / bl < cos25) continue;
    const ha = H[k], hb = H[i], hc = H[j]; if (ha < Math.max(hb, hc) + 0.25 * m) continue;
    const nxa = D3[k][1], nza = -D3[k][0], si = D3[i][0] * nxa + D3[i][1] * nza, sj = D3[j][0] * nxa + D3[j][1] * nza; if (Math.abs(si - sj) < 1e-6) continue;
    const li = si > sj ? 1 : -1, Rk = A[k].e.R; let yi, yj; if (hb + hc >= ha) { yi = li * (ha - hb); yj = -li * (ha - hc); } else { yi = li * hb; yj = -li * hc; }
    if (A[i].e.R === Rk) yi = 0; if (A[j].e.R === Rk) yj = 0; if (A[i].e.R === A[j].e.R) continue;
    const sinT = Math.sqrt(Math.max(0, 1 - best.cs * best.cs));
    for (const [q, y] of [[i, yi], [j, yj]]) { if (Math.abs(y) < 0.1 * m) continue; const a = A[q], e = a.e, R = e.R, sN = a.end ? e.sb : e.sa;
      const Dl = Math.min(60 * m, 0.45 * e.L, Math.max(8 * m, (Math.abs(yi) + Math.abs(yj) || Math.abs(y)) / Math.max(sinT, 0.02)));
      for (let p = 0; p < R.np; p++) { const d = a.end ? sN - R.s[p] : R.s[p] - sN; if (d < -1e-6 || d >= Dl) continue; const t = Math.max(0, d) / Dl, w = 1 - t * t * (3 - 2 * t); R.x[p] += nxa * y * w; R.z[p] += nza * y * w; } } } }
