// Round 69: the inspector's in-page part (run by insp69.js on the stage laid behind the menu, G.T): every measure is
// taken from the game's own data and functions. Returns { sum, geo, near, surf, vis, obj, wat } - each a list of places
// (metres from the start line along the run as driven; negative: before it) with what was found there.
window.INSP69 = function (opt) {
  opt = opt || {}; const T = G.T, P = T.pts, N = P.length, K = T.real, loop = K.kind === 'loop', LM = T.rwLoopM || 0;
  const a0 = loop ? T.startIdx : 0, a1 = loop ? T.startIdx + LM : N - 1, S0 = T.startIdx, dOf = r => Math.round((r - S0) * STEP * 10) / 10;
  const r3 = v => Math.round(v * 1000) / 1000, r2 = v => Math.round(v * 100) / 100, out = { sum: {}, geo: [], near: [], surf: [], vis: [], obj: [], wat: [] };
  const fin = loop ? null : T.finishIdx, hidden = r => !!(P[r] && P[r].rwhide);
  const lxOf = h => [Math.cos(h), -Math.sin(h)];
  // (a run point's place on the canonical road: its lap's own point on a circuit)
  // ---- 1. the road's line: bends tighter than its half width, width steps, grades, crests and dips, humps ----
  { const sm = []; for (let r = a0; r <= a1; r++) { let s = 0, n = 0; for (let k = -10; k <= 10; k++) { const q = loop ? a0 + (((r - a0 + k) % LM) + LM) % LM : clamp(r + k, a0, a1); s += P[q].y; n++; } sm.push(s / n); }
    let wMin = 1e9, wMax = 0, gMax = 0, gAt = 0, foldN = 0;
    for (let r = a0 + 1; r < a1; r++) { const p = P[r], A = P[r - 1], B = P[r + 1]; if (hidden(r)) continue;
      const k = wrapAngle(B.h - A.h) / (2 * STEP), R = 1 / Math.max(1e-6, Math.abs(k)), hw = p.w / 2; wMin = Math.min(wMin, p.w); wMax = Math.max(wMax, p.w);
      if (R < hw + 0.3) { foldN++; out.geo.push({ k: 'fold', d: dOf(r), R: r2(R), w: r2(p.w) }); }
      if (Math.abs(B.w - p.w) > 0.5) out.geo.push({ k: 'wstep', d: dOf(r), w0: r2(p.w), w1: r2(B.w) });
      const g = (B.y - p.y) / STEP; if (Math.abs(g) > Math.abs(gMax)) { gMax = g; gAt = dOf(r); } if (Math.abs(g) > 0.22) out.geo.push({ k: 'steep', d: dOf(r), g: r3(g) });
      const kv = (B.y - 2 * p.y + A.y) / (STEP * STEP);
      if (kv < 0 && Math.sqrt(9.81 / -kv) < 25) out.geo.push({ k: 'crest', d: dOf(r), takeoff: Math.round(Math.sqrt(9.81 / -kv) * 3.6), kv: r3(kv) });
      if (kv > 0 && kv * 27.8 * 27.8 / 9.81 > 1.2) out.geo.push({ k: 'sag', d: dOf(r), g100: r2(kv * 27.8 * 27.8 / 9.81) });
      const dev = p.y - sm[r - a0]; if (Math.abs(dev) > 0.6) out.geo.push({ k: 'hump', d: dOf(r), dev: r2(dev) }); }
    Object.assign(out.sum, { pts: a1 - a0, L: Math.round((a1 - a0) * STEP), wMin: r2(wMin), wMax: r2(wMax), gMax: r3(gMax), gAt, folds: foldN }); }
  // ---- 2. other parts of the course near this one (the other arm of a hairpin, a road above or below) ----
  { const C = 12, H = new Map(), key = (x, z) => Math.floor(x / C) + ',' + Math.floor(z / C);
    for (let r = a0; r <= a1; r++) { if (hidden(r)) continue; const k = key(P[r].x, P[r].z); (H.get(k) || H.set(k, []).get(k)).push(r); }
    const sep = (a, b) => { const d = Math.abs(a - b); return (loop ? Math.min(d, LM - d) : d) * STEP; };
    for (let r = a0; r <= a1; r++) { if (hidden(r)) continue; const p = P[r], R = p.w / 2 + 16, cx = Math.floor(p.x / C), cz = Math.floor(p.z / C), n = Math.ceil(R / C); let best = null;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const L = H.get((cx + i) + ',' + (cz + j)); if (!L) continue;
        for (const q of L) { if (sep(q, r) < 60) continue; const Q = P[q], d = Math.hypot(Q.x - p.x, Q.z - p.z), gap = d - (p.w + Q.w) / 2; if (!best || gap < best.gap) best = { gap, q, dy: Q.y - p.y, d }; } }
      if (best && best.gap < 5) out.near.push({ d: dOf(r), other: dOf(best.q), gap: r2(best.gap), dy: r2(best.dy), w: r2(p.w), tu: p.rwtu || 0, nb: p.nb || 0, otu: P[best.q].rwtu || 0, onb: P[best.q].nb || 0 }); } }
  // ---- 3. what the wheels find: the road's surface walked as the physics walks it (one locate, four wheels) ----
  { const KINK = opt.kink || 0.04, FR = [-0.95, -0.5, 0, 0.5, 0.95], WH = [[1.3, 0.8], [1.3, -0.8], [-1.3, 0.8], [-1.3, -0.8]], ST = opt.sub || 4; let ns = 0, nk = 0; const cnt = {};
    for (const fr of FR) { let hint = a0, prevS = -1; const hist = [0, 1, 2, 3].map(() => []);
      for (let r = a0; r < a1; r++) { const A = P[r], B = P[r + 1]; if (hidden(r)) { hist.forEach(h => h.length = 0); continue; }
        for (let q = 0; q < ST; q++) { const t = q / ST, hA = A.h, h = hA + wrapAngle(B.h - hA) * t, lx = Math.cos(h), lz = -Math.sin(h), hw = Math.max(0, (A.w + (B.w - A.w) * t) / 2 - 1), off = fr * hw;
          const x = A.x + (B.x - A.x) * t + lx * off, z = A.z + (B.z - A.z) * t + lz * off, info = locate(T, x, z, hint); hint = info.ri; ns++;
          const jump = prevS >= 0 && Math.abs(info.s - prevS) > 1 && !(loop && Math.abs(info.s - prevS) > LM - 3) ? prevS + '>' + info.s : null; prevS = info.s;
          const c = { x, z, psi: h }, fx = Math.sin(h), fz = Math.cos(h), o = { x: 0, z: 0, wi: {} };
          for (let w = 0; w < 4; w++) { const wx = x + fx * WH[w][0] + lx * WH[w][1], wz = z + fz * WH[w][0] + lz * WH[w][1]; worldInfoTo(info, c, wx, wz, o); const wi = o.wi, y = surfaceY(T, wi, wx, wz), Hh = hist[w];
            Hh.push({ y, s: info.s, jump, on: Math.abs(wi.lat) <= wi.w / 2 }); if (Hh.length > 3) Hh.shift();
            if (Hh.length === 3) { const [p2, p1, p0] = Hh, d2 = (p0.y - p1.y) - (p1.y - p2.y);
              if (Math.abs(d2) > KINK) { nk++; const kind = p0.jump || p1.jump ? 'seg-jump' : !p0.on || !p1.on || !p2.on ? 'off-road' : 'road'; cnt[kind] = (cnt[kind] || 0) + 1;
                if (out.surf.length < 3000) out.surf.push({ kind, d2: r3(d2), d: dOf(r + t), fr, w, jump: p0.jump || p1.jump || undefined }); } } } } } }
    out.surf.sort((p, q) => Math.abs(q.d2) - Math.abs(p.d2)); const pl = []; for (const k of out.surf) { if (pl.some(p => Math.abs(p.d - k.d) < 8)) continue; pl.push(k); } out.surf = pl.slice(0, 80);
    Object.assign(out.sum, { surfSamples: ns, kinks: nk, kinkBy: cnt }); }
  // ---- 4. what is drawn on the road: the land's mesh, a roadside strip, a side road's surface over the asphalt ----
  { let nIn = 0, landOver = 0, landNear = 0, stripOver = 0, spurOver = 0; const add = (k, r, lat, v) => { const d = dOf(r); const L = out.vis; const last = L.length && L[L.length - 1]; if (last && last.k === k && Math.abs(last.d - d) < 6) { last.n++; if (Math.abs(v) > Math.abs(last.v)) { last.v = r3(v); last.lat = r2(lat); } return; } if (L.length < 4000) L.push({ k, d, lat: r2(lat), v: r3(v), n: 1 }); };
    for (let r = a0; r < a1; r++) { if (hidden(r)) continue; const p = P[r], hw = p.w / 2, [lx, lz] = lxOf(p.h), s = (r - (loop ? 0 : 0)) * STEP;
      if (p.rwtu) continue; // (in a tunnel the hill is over the road)
      for (let lat = -hw + 0.15; lat <= hw - 0.15 + 1e-6; lat += Math.max(0.5, (2 * hw - 0.3) / 8)) { const x = p.x + lx * lat, z = p.z + lz * lat; nIn++;
        const info = locate(T, x, z, r), o = { x: 0, z: 0, wi: {} }; worldInfoTo(info, { x, z, psi: p.h }, x, z, o); const yd = roadSurfY(T, o.wi.dist, o.wi.lat, o.wi.w, true);
        const g = groundAt(T, x, z); if (g !== null) { if (g > yd + 0.01) { landOver++; add('land-over', r, lat, g - yd); } else if (g > yd - 0.03) { landNear++; add('land-flush', r, lat, g - yd); } }
        const sy = stripAt(T, x, z); if (sy !== null && sy > yd + 0.015) { stripOver++; add('strip-over', r, lat, sy - yd); }
        if (T.spurs && T.spurs.length) { const sv = spurSurf(T, x, z, null, SPUR_SH); if (sv && !sv.on && sv.ex <= 0 && sv.y > yd + 0.02) { spurOver++; add('spur-over', r, lat, sv.y - yd); } } } }
    out.vis.sort((a, b) => b.n * Math.abs(b.v) - a.n * Math.abs(a.v)); out.vis = out.vis.slice(0, 150);
    Object.assign(out.sum, { visSamples: nIn, landOver, landNear, stripOver, spurOver }); }
  // ---- 5. what stands in the road: the physics' round solids (trees, rocks, posts, bales, islands), its boxes and its
  // barriers' strips, met at the asphalt's own places ----
  { const C = 10, H = new Map(), key = (x, z) => Math.floor(x / C) + ',' + Math.floor(z / C); for (let r = a0; r <= a1; r++) { const k = key(P[r].x, P[r].z); (H.get(k) || H.set(k, []).get(k)).push(r); }
    const near = (x, z) => { const cx = Math.floor(x / C), cz = Math.floor(z / C); let best = null, bd = 1e18; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const L = H.get((cx + i) + ',' + (cz + j)); if (L) for (const r of L) { const d = (P[r].x - x) ** 2 + (P[r].z - z) ** 2; if (d < bd) { bd = d; best = r; } } } return best; };
    const seen = new Set(), sol = []; for (const L of T.colAt || []) if (L) for (const c of L) if (!seen.has(c)) { seen.add(c); sol.push(c); } for (const c of T.colliders || []) if (!seen.has(c)) { seen.add(c); sol.push(c); }
    let nSol = 0, inRoad = 0; const kinds = {};
    // (round 69, second pass: each solid as the physics meets it - its rounds, solidsOf: a rock's row of rounds along its
    // length, a fence span's along its wire - each round against the road at the course point nearest it; the rocks laid
    // in the road on purpose, the stones a cut bend drags out and a second pass's bedrock, left out)
    for (const c of sol) { nSol++; kinds[c.kind] = (kinds[c.kind] || 0) + 1; if (c.kind === 'island' || c.p2 || c.cls === 'loose') continue;
      if (c.x == null && c.i != null && P[c.i]) { const [lx, lz] = lxOf(P[c.i].h); c.x = P[c.i].x + lx * (c.lat || 0); c.z = P[c.i].z + lz * (c.lat || 0); } if (c.x == null) continue;
      let rounds; try { rounds = solidsOf(T, c); } catch (e) { rounds = [{ x: c.x, z: c.z, R: c.r || 0.3 }]; } let worst = null;
      for (const o of rounds) { const r = near(o.x, o.z); if (r == null) continue; const p = P[r], [lx, lz] = lxOf(p.h), lat = (o.x - p.x) * lx + (o.z - p.z) * lz, along = (o.x - p.x) * Math.sin(p.h) + (o.z - p.z) * Math.cos(p.h), pen = p.w / 2 - (Math.abs(lat) - o.R);
        if (Math.abs(along) < STEP * 0.75 && pen > 0.05 && (!worst || pen > worst.pen)) worst = { r, lat, pen, w: p.w }; }
      if (worst) { inRoad++; out.obj.push({ k: 'solid', kind: c.kind, cls: c.cls || undefined, d: dOf(worst.r), lat: r2(worst.lat), pen: r2(worst.pen), r: r2(c.r || 0), H: c.H != null ? r2(c.H) : undefined, w: r2(worst.w), spur: c.spur || 0, mat: c.mat || undefined }); } }
    let bh = 0; const BQ = barrierQuads(T);
    for (let r = a0; r < a1; r++) { if (hidden(r)) continue; const p = P[r], hw = p.w / 2, [lx, lz] = lxOf(p.h);
      for (const lat of [-hw + 0.25, -hw / 2, 0, hw / 2, hw - 0.25]) { const x = p.x + lx * lat, z = p.z + lz * lat, info = locate(T, x, z, r), y = roadYAt(T, info.dist != null ? info.dist : r * STEP);
        const b = barrierAt(T, info, x, z, P[r].y + 0.45, 0.05); if (b) { bh++; const last = out.obj[out.obj.length - 1]; if (last && last.k === 'barrier' && Math.abs(last.d - dOf(r)) < 6) { last.n++; continue; } out.obj.push({ k: 'barrier', kind: b.kind, d: dOf(r), lat: r2(lat), w: r2(p.w), pen: r3(b.pen), n: 1 }); } } }
    Object.assign(out.sum, { solids: nSol, solidKinds: kinds, solidsInRoad: inRoad, barrierHits: bh }); }
  // ---- 6. water over the road ----
  { const rt = K._rt; let nw = 0; if (rt && rt.wl) for (let r = a0; r <= a1; r++) { const p = P[r], hw = p.w / 2, [lx, lz] = lxOf(p.h); if (p.nb) { const wl = rwWaterAt(rt, p.x, p.z); if (wl != null && wl > p.y - 1.0) { nw++; const last = out.wat[out.wat.length - 1]; if (last && last.nb && Math.abs(last.d - dOf(r)) < 6) last.n++; else out.wat.push({ d: dOf(r), lat: 0, wl: r2(wl), y: r2(p.y), n: 1, nb: 1 }); } continue; } /* (round 69, second pass: a bridge's deck with its water less than a metre under it, or over it) */
      for (const lat of [-hw - 1.5, 0, hw + 1.5]) { const x = p.x + lx * lat, z = p.z + lz * lat, wl = rwWaterAt(rt, x, z); if (wl != null && wl > p.y - 0.1) { nw++; const last = out.wat[out.wat.length - 1]; if (last && Math.abs(last.d - dOf(r)) < 6) { last.n++; continue; } out.wat.push({ d: dOf(r), lat: r2(lat), wl: r2(wl), y: r2(p.y), n: 1 }); } } }
    out.sum.water = nw; }
  // ---- what the course is ----
  Object.assign(out.sum, { id: K.preset, kind: K.kind, N, cN: T.cN, start: S0, finish: fin, stop: T.stopIdx, laps: T.rwLaps, tunnels: P.filter(p => p.rwtu).length, bridges: P.filter(p => p.nb).length, hidden: P.filter(p => p.rwhide).length, spurs: (T.spurs || []).length, surface: T.surface });
  return out;
};
