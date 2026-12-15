// ======== round 101: the road ribbon on a hairpin (claude/earth-more-real-2026-12.md) ========
// ---- a ribbon's inside on a bend tighter than its half width: one point, not a fold ----
// (each road's surface is rows across it at its stations, each row's points its width's fractions out along the
// normal; on a hairpin tighter than the road is wide - Los Caracoles', the Stelvio's, Shimla's - the inside's points
// zig-zagged as the rows' normals swung round the bend's corner: back over the last row's, the ribbon over itself
// there, two layers at different heights (the road climbing round), the higher one's edge a step of 0.3 to 1.3 m
// across the inside lane. Now, on the side the road turns to, a column's points that lie no further along the road
// than the last one's - their nearest place on its line within 12 m moved on less than a fifth of what the rows did -
// are one point, the mean of theirs (a cut end's own where one of them is): the hairpin's inside a fan round it, as a
// hairpin's inside is, steep and whole)
function n101Proj(R, s, x, z, reach) { let lo = 0, hi = R.np - 1; const s0 = s - reach, s1 = s + reach; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (R.s[mid] <= s0) lo = mid; else hi = mid; }
  let best = 1e30, bs = s; for (let k = lo; k + 1 < R.np && R.s[k] <= s1; k++) { const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-12, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), dx = ax + ex * t - x, dz = az + ez * t - z, d = dx * dx + dz * dz; if (d < best) { best = d; bs = R.s[k] + t * (R.s[k + 1] - R.s[k]); } }
  return bs; }
function n101Unfold(rows, cols, m, R) { const n = rows.length; if (n < 3) return 0; let merged = 0;
  // (the way the road turns at each row: + toward its left, the normal's side)
  const turn = rows.map(r => { const a = n91At(R, r.s - 3 * m), b = n91At(R, r.s), c = n91At(R, r.s + 3 * m); return (b.x - a.x) * (c.z - b.z) - (b.z - a.z) * (c.x - b.x); });
  for (let c = 0; c < cols.length; c++) { const f = cols[c]; if (f === 0) continue; const sp = rows.map(r => n101Proj(R, r.s, r.row[c][1], r.row[c][3], 12 * m)); let a = 0;
    while (a < n - 1) { let b = a;
      for (let ii = a + 1; ii < n; ii++) { const ds = rows[ii].s - rows[a].s; if (ds <= 1e-6) { b = ii; continue; } if (turn[ii] * f > 0 && sp[ii] - sp[a] < 0.2 * ds) b = ii; else break; }
      if (b > a) { let pv = null; for (let ii = a; ii <= b; ii++) if (rows[ii].row[c][0] !== null) { pv = rows[ii].row[c]; break; } // (a cut end's point: shared with its junction - it stays)
        if (!pv) { let sx = 0, sy = 0, sz = 0, su = 0, sv = 0; for (let ii = a; ii <= b; ii++) { const P = rows[ii].row[c]; sx += P[1]; sy += P[2]; sz += P[3]; su += P[4]; sv += P[5]; } const k = b - a + 1; pv = [null, sx / k, sy / k, sz / k, su / k, sv / k]; }
        for (let ii = a; ii <= b; ii++) rows[ii].row[c] = pv; merged += b - a; a = b; } else a++; } }
  return merged; }
// ---- the notch a sharp corner leaves on a ribbon's inside, filled ----
// (where the road's line turns sharply at a point - a hairpin's apex in the map is often one point - the rows before and
// after it swing their inside points round it: the inside edge goes in to the corner's row and out again, and the
// wedge between those two edges, inside the hairpin, was no road: the land there, graded to whichever edge was nearest,
// stood 0.4-0.7 m apart on its two sides - a car cutting the hairpin's inside, as drivers do, met a step. Now each such
// wedge on either edge - its row's point inside the chord from the row before to the row after - is a triangle of the
// road's own surface on those three points)
function n101Notches(V, rows, nc, tri, R, m) { let n = 0;
  for (let i = 1; i + 1 < rows.length; i++) { const k = rows[i].kd; if (rows[i - 1].kd !== k || rows[i + 1].kd !== k) continue;
    for (const [c, side] of [[0, -1], [nc - 1, 1]]) { const a = rows[i - 1].row[c], b = rows[i].row[c], d = rows[i + 1].row[c]; if (a === b || b === d || a === d) continue;
      const ax = V[a * 6], az = V[a * 6 + 2], bx = V[b * 6], bz = V[b * 6 + 2], dx = V[d * 6], dz = V[d * 6 + 2], cr = (dx - ax) * (bz - az) - (dz - az) * (bx - ax); // (> 0: b left of the chord a-d)
      if (cr * side >= 0 || Math.abs(cr) < 0.1 * m * m) continue; tri(a, b, d, k, R.surf, R.i); n++; } }
  return n; }
// ---- a hairpin's turn graded as a mountain road's is, its climb carried by its legs ----
// (a road's heights follow the land under it; on a mountainside the land under a hairpin's turn falls as steeply as
// the slope it climbs - 18-25 % round Los Caracoles' turns, and with the bank the inside edge some 50 % - where a
// mountain road's builders level the turn and let its legs climb: now where a road turns more than 100 degrees within
// 30 m (not a motorway, not on a bridge or in a tunnel, no junction near), its 20 m about the turn climb no more than
// 6 %, the rest of the climb shared by the 35 m of each leg before and after, so far as they stay under 18 % - not
// within 40 m of a junction (its plane reaches along its arms), nor within 15 m of the square's edge (its neighbour must
// meet the same road there))
function n101Hairpins(M) { const m = M.F.m, W = M.F.W, mg = 15 * m; let n = 0; const J = new Map(); for (const C of M.jun || []) for (const [ri, s] of C.at || []) { let L = J.get(ri); if (!L) J.set(ri, L = []); L.push(s); }
  for (const R of M.roads) { if (R.np < 5 || /^motorway/.test(R.cls) || R.surf > 2) continue; const S0 = R.s[0], S1 = R.s[R.np - 1], Lw = 45 * m, Lc = 10 * m; if (S1 - S0 < 2 * Lw + 10 * m) continue;
    const hd = s => { const a = n91At(R, s - 2 * m), b = n91At(R, s + 2 * m); return Math.atan2(b.z - a.z, b.x - a.x); }, turn = s => { let d = hd(s + 15 * m) - hd(s - 15 * m); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d); };
    let last = -1e9;
    for (let s = S0 + Lw; s <= S1 - Lw; s += 3 * m) { if (s < last + 2 * Lw) continue; const t0 = turn(s); if (t0 < 100 * D2R) continue;
      let sc = s, best = t0; for (let q = s + 3 * m; q <= Math.min(S1 - Lw, s + 30 * m); q += 3 * m) { const t = turn(q); if (t > best) { best = t; sc = q; } } // (its apex: where it turns most)
      const a = sc - Lw, b = sc + Lw; let ok = true; for (const sj of J.get(R.i) || []) if (sj > a - 40 * m && sj < b + 40 * m) ok = false; // (a junction's plane reaches some 30 m along its arms)
      for (let k = 0; k < R.np && ok; k++) { if (R.s[k] < a || R.s[k] > b) continue; if (R.kd[Math.min(k, R.np - 2)] || R.x[k] < mg || R.z[k] < mg || R.x[k] > W - mg || R.z[k] > W - mg) ok = false; }
      if (!ok) { last = sc; continue; }
      const H0 = n91At(R, a).h, H1 = n91At(R, b).h, hc0 = n91At(R, sc - Lc).h, hc1 = n91At(R, sc + Lc).h, rc0 = hc1 - hc0, cap = 0.06 * 2 * Lc / m; if (Math.abs(rc0) <= cap) { last = sc; continue; }
      const legMax = 0.18 * (Lw - Lc) / m, rc = Math.sign(rc0) * Math.max(cap, Math.abs(H1 - H0) - 2 * legMax), rl = (H1 - H0 - rc) / 2; if (Math.abs(rc) >= Math.abs(rc0) - 0.1) { last = sc; continue; } const prof0 = 0, prof = s2 => s2 <= sc - Lc ? H0 + rl * (s2 - a) / (Lw - Lc) : s2 <= sc + Lc ? H0 + rl + rc * (s2 - (sc - Lc)) / (2 * Lc) : H0 + rl + rc + rl * (s2 - (sc + Lc)) / (Lw - Lc);
      // (the new profile laid in, its corners rounded by a mean over 6 m; the ends left as they were)
      const ks = []; for (let k = 0; k < R.np; k++) if (R.s[k] > a && R.s[k] < b) ks.push(k); const nh = ks.map(k => { let t = 0, c = 0; for (let j = -3; j <= 3; j++) { const s2 = clamp(R.s[k] + j * m, a, b); t += prof(s2); c++; } return t / c; });
      ks.forEach((k, i) => { R.h[k] = nh[i]; }); n++; last = sc; } }
  return n; }
