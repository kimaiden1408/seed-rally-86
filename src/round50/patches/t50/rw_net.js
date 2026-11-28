function rwNetRibbon(gY, L, w, lift, skip, step, mk) {
  const X = L.x, Z = L.z, pos = [], idx = [], st = []; let s = 0;
  for (let k = 0; k + 1 < X.length; k++) { const dx = X[k + 1] - X[k], dz = Z[k + 1] - Z[k], Ls = Math.hypot(dx, dz); if (Ls < 1e-6) continue; const h = Math.atan2(dx, dz), m = Math.max(1, Math.ceil(Ls / step));
    for (let q = 0; q < m; q++) { const f = q / m; st.push({ x: X[k] + dx * f, z: Z[k] + dz * f, h, s: s + Ls * f }); } s += Ls; }
  if (X.length > 1) { const k = X.length - 1; st.push({ x: X[k], z: Z[k], h: Math.atan2(X[k] - X[k - 1], Z[k] - Z[k - 1]), s }); }
  if (st.length < 2) return { pos, idx };
  // (round 50: as wide as its survey or the map's outline measures it, reading by reading; else as its kind is - see rw_survey)
  const sw = L.sv && !L.foot ? rwSvNetW(L) : null;
  for (const p of st) { const v = sw ? sw(p.s) : 0; p.hw = (v > 0 ? Math.max(1.2, v) : w) / 2; }
  const samp = (x, z, lx, lz, hw) => [gY(x - lx * hw, z - lz * hw), gY(x - lx * hw / 2, z - lz * hw / 2), gY(x, z), gY(x + lx * hw / 2, z + lz * hw / 2), gY(x + lx * hw, z + lz * hw)];
  for (const p of st) { p.lx = Math.cos(p.h); p.lz = -Math.sin(p.h); p.keep = !skip(p.x, p.z); }
  const G0 = st.map(p => p.keep ? samp(p.x, p.z, p.lx, p.lz, p.hw) : null), GM = st.map((p, i) => i + 1 < st.length && p.keep && st[i + 1].keep ? samp((p.x + st[i + 1].x) / 2, (p.z + st[i + 1].z) / 2, p.lx, p.lz, (p.hw + st[i + 1].hw) / 2) : null);
  for (let i = 0; i < st.length; i++) { const p = st[i]; if (!p.keep) continue; const mx = j => Math.max(G0[i][j], GM[i] ? GM[i][j] : -1e9, i > 0 && GM[i - 1] ? GM[i - 1][j] : -1e9);
    p.gR = G0[i][0]; p.gL = G0[i][4]; p.hR = mx(0) + lift; p.hC = mx(2) + lift; p.hL = mx(4) + lift;
    // (the land half way out from the middle under the line between the middle and the edge: both raised to clear it)
    for (const [q, e] of [[1, 'hR'], [3, 'hL']]) { const d = mx(q) + lift - (p.hC + p[e]) / 2; if (d > 0) { p.hC += d; p[e] += d; } } }
  let prev = -1, pp = null;
  for (const p of st) { if (!p.keep) { prev = -1; pp = null; continue; } const v = pos.length / 3, hw = p.hw, sk = hw + 0.3;
    pos.push(p.x - p.lx * sk, Math.min(p.hR, p.gR) - 0.3, p.z - p.lz * sk, p.x - p.lx * hw, p.hR, p.z - p.lz * hw, p.x, p.hC, p.z, p.x + p.lx * hw, p.hL, p.z + p.lz * hw, p.x + p.lx * sk, Math.min(p.hL, p.gL) - 0.3, p.z + p.lz * sk);
    if (prev >= 0) { for (let c = 1; c < 3; c++) idx.push(prev + c, v + c, prev + c + 1, prev + c + 1, v + c, v + c + 1);
      if (p.hR - p.gR > 0.12 || pp.hR - pp.gR > 0.12) idx.push(prev, v, prev + 1, prev + 1, v, v + 1); // (a skirt only where an edge stands clear of the land)
      if (p.hL - p.gL > 0.12 || pp.hL - pp.gL > 0.12) idx.push(prev + 3, v + 3, prev + 4, prev + 4, v + 3, v + 4); }
    prev = v; pp = p; }
  if (mk && !L.foot && L.s === 'tarmac' && L.one != null) rwNetLines(st, L, w, mk);
  return { pos, idx };
}
// (a network road's paved width at s metres along it from its survey, as rwSvWidths makes it: 0 where none)
function rwSvNetW(L) { const t = { highway: L.hw, oneway: L.one ? 'yes' : 'no', lanes: L.ln ? String(L.ln) : undefined }, kk = L.sv.m === 'kk'; return s => { const v = rwSvAt(L.sv, s); return v > 0 ? rwSvWidths(t, v, kk).w : 0; }; }
// Its lines, each placed across it as a share of its half width there and a fixed offset (so a road the survey
// measures wider or narrower along it keeps its lanes evenly across it): [share, offset, pattern, colour]
function rwNetLines(st, L, w, mk) {
  const Rg = mk.Rg, hw0 = String(L.hw || '').replace('_link', ''), n = L.ln | 0, two = !L.one, main = /^(motorway|trunk|primary|secondary|tertiary)$/.test(hw0), town = /^(residential|living_street|unclassified)$/.test(hw0) || mk.town(st[0].x, st[0].z);
  const ws = st.map(p => 2 * p.hw).sort((a, b) => a - b), wm = ws[ws.length >> 1] || w; // (its usual width along it, for which lines it has)
  const lines = [];
  if (two && main && wm >= Rg.minC && n !== 1) { const multi = n >= 4, d = (Rg.gap + Rg.wl) / 2, cc = Rg.cen === 'Y' ? 1 : 0;
    if (multi) { if (Rg.multi === 'd') lines.push([0, -d, 's', cc], [0, d, 's', cc]); else lines.push([0, 0, 's', cc]);
      for (let k = 1; k < n / 2; k++) { const f = 1 - 2 * k / n; lines.push([-f, 0, town ? Rg.dT : Rg.dL, 0], [f, 0, town ? Rg.dT : Rg.dL, 0]); } }
    else lines.push([0, 0, Rg.jp && wm >= 6 ? 's' : town ? Rg.dT : Rg.dR, cc]); }
  else if (!two && n >= 2) { const mw = hw0 === 'motorway'; for (let k = 1; k < n; k++) lines.push([-1 + 2 * k / n, 0, mw ? Rg.dM : town ? Rg.dT : Rg.dL, 0]); }
  if (hw0 === 'raceway' && w > 2 * RW_VB + 3) { const e = RW_VB + 0.065; lines.push([-1, e, 's', 0], [1, -e, 's', 0]); } // (another circuit's track: its white lines)
  if (!lines.length) return;
  const at = s => { let k = 0, lo = 0, hi = st.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (st[m].s <= s) lo = m; else hi = m; } k = lo; const A = st[k], B = st[Math.min(st.length - 1, k + 1)], t = B.s > A.s ? clamp((s - A.s) / (B.s - A.s), 0, 1) : 0; return { A, B, t }; };
  const O = mk.NL;
  const lay = (fr, off, s0, s1, ci, lw) => { const ss = [s0]; for (let s = Math.ceil(s0 + 0.05); s < s1 - 0.05; s += 1.5) ss.push(s); ss.push(s1); let prev = -1;
    for (const s of ss) { const { A, B, t } = at(s); if (!A.keep || !B.keep || A.hC == null || B.hC == null) { prev = -1; continue; } const x = A.x + (B.x - A.x) * t, z = A.z + (B.z - A.z) * t, lx = A.lx, lz = A.lz, hw = A.hw + (B.hw - A.hw) * t, lat = fr * hw + off;
      const hAt = (P, l) => l <= 0 ? P.hC + (P.hR - P.hC) * Math.min(1, -l / P.hw) : P.hC + (P.hL - P.hC) * Math.min(1, l / P.hw), v = O.pos.length / 3, C3 = ci ? mk.cy : mk.cw;
      for (const dl of [-lw / 2, lw / 2]) { const l = clamp(lat + dl, -hw, hw), y = hAt(A, l) + (hAt(B, l) - hAt(A, l)) * t + 0.012; O.pos.push(x + lx * l, y, z + lz * l); O.col.push(C3[0], C3[1], C3[2]); }
      if (prev >= 0) O.idx.push(prev, v, prev + 1, prev + 1, v, v + 1); prev = v; } };
  const S = st[st.length - 1].s;
  for (const [fr, off, pat, ci] of lines) { if (pat === 's') { lay(fr, off, 0.5, S - 0.5, ci, Rg.wl); continue; } const per = pat[0] + pat[1]; for (let s = 1; s < S - 0.5; s += per) lay(fr, off, s, Math.min(S - 0.5, s + pat[0]), ci, Rg.wl); }
}
