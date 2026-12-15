// ======== round 99: the roads and their sides as they are (claude/earth-more-real-2026-12.md) ========
// ---- a road banked on its bends (superelevation) ----
// (every Earth road was crowned the same on a straight and on a bend; a road outside the towns is banked on its bends,
// its outer side raised, as its design speed asks - e = 0.6 v^2 / 127 r (r in metres, v in km/h), no more than 7 %
// (6 % on motorways and trunk roads), the bend's curvature its heading's turn over 16 m, its bank eased in and out over
// some 30 m about the bend's ends (see n99BankAt); the crown's two falls blended into the one tilt as the bank grows
// past 2 %. Not on bridges and in tunnels (eased out 18 m before them), not on unpaved roads, not in a town - where the
// map's land use is homes, shops, works, schools, or the land is built up - save motorways, built for their speed in town
// as out of it - not where the road turns less than 1.5-4 degrees over 40 m (the map's line's wobbles), and
// none in a road's first and last 20 m, where it meets another road:
// crowned there as before. Each place's bank from the road's own shape and the land use round that place alone, within
// the squares' shared margin of the map: two squares meeting on a bend bank it alike, no step where they meet)
const N99V = { motorway: 110, trunk: 90, primary: 80, secondary: 70, tertiary: 60, unclassified: 50 }; // (design speeds, km/h; links 60 at most)
const N99URB = /^(residential|developed|education|medical|religious|pedestrian|entertainment|construction)$/;
// (the map's town land in 8 m cells over the square and its margin: base theme land_use, and land_cover's urban - the
// built-up land the satellites see (ESA WorldCover), where no one has mapped the land's use, as in much of Tokyo - see
// n99BankAt)
async function n99Urban(M) { const F = M.F, B = await baseTile(M.tx >> 1, M.ty >> 1); if (!B || !(B.land_use || B.land_cover)) return null; const u13 = tsz(13) * F.kB / E14, ox = (M.tx & 1) * F.W, oz = (M.ty & 1) * F.W, m = F.m;
  const CS = 8 * m, off = BUFU * F.u + 48 * m, NC = Math.ceil((F.W + 2 * off) / CS), g = new Uint8Array(NC * NC); let any = false;
  for (const [L, urb] of [[B.land_use, p => N99URB.test(p.subtype || '')], [B.land_cover, p => p.subtype === 'urban']]) if (L) for (const Fe of L.feats) { if (Fe.type !== 3) continue; const p = props(L, Fe); if (!urb(p)) continue;
    for (const poly of polys(Fe)) { const rings = poly.map(r => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(r[i] * u13 - ox, r[i + 1] * u13 - oz); return o; }); if (!rings.length || rings[0].length < 6) continue;
      let z0 = 1e9, z1 = -1e9; for (let i = 1; i < rings[0].length; i += 2) { z0 = Math.min(z0, rings[0][i]); z1 = Math.max(z1, rings[0][i]); }
      for (let j = Math.max(0, Math.floor((z0 + off) / CS)); j <= Math.min(NC - 1, Math.floor((z1 + off) / CS)); j++) { const zc = (j + 0.5) * CS - off, X = [];
        for (const r of rings) { const n = r.length / 2; for (let i = 0; i < n; i++) { const k = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], bx = r[k * 2], bz = r[k * 2 + 1]; if ((az > zc) !== (bz > zc)) X.push(ax + (zc - az) * (bx - ax) / (bz - az)); } }
        X.sort((p, q) => p - q); for (let q = 0; q + 1 < X.length; q += 2) { const i0 = Math.max(0, Math.ceil((X[q] + off) / CS - 0.5)), i1 = Math.min(NC - 1, Math.floor((X[q + 1] + off) / CS - 0.5)); for (let i = i0; i <= i1; i++) { g[j * NC + i] = 1; any = true; } } } } }
  return any ? { g, CS, off, NC } : null; }
function n99Urb(M, x, z) { const U = M.urb99; if (!U) return 0; const i = Math.floor((x + U.off) / U.CS), j = Math.floor((z + U.off) / U.CS); return i < 0 || j < 0 || i >= U.NC || j >= U.NC ? 0 : U.g[j * U.NC + i]; }
// (an end of a road the square's margin cut - not a real end: no taper there)
function n99Clip(M, x, z) { const B = BUFU * M.F.u, W = M.F.W, e = 0.6 * M.F.m; return x <= -B + e || z <= -B + e || x >= W + B - e || z >= W + B - e; }
function n99Bank(M, R) { if (R.b99 !== undefined) return R.b99; R.b99 = null;
  const cls = R.cls.replace('_link', ''), v0 = N99V[cls]; if (!v0 || R.surf !== 0 || R.np < 3) return null;
  const m = M.F.m, Bm = BUFU * M.F.u, S0 = R.s[0], S1 = R.s[R.np - 1]; if (S1 - S0 < 30 * m) return null;
  const v = R.link ? Math.min(v0, 60) : v0, kc = []; for (let q = 1; q < R.np - 1; q++) if (R.kd[q] !== R.kd[q - 1]) kc.push(R.s[q]); // (where a bridge or a tunnel starts or ends)
  // (its reach - the turn over 2a, averaged over 2sw - within 0.9 of the margin: the squares either side of a seam see the same road there)
  return R.b99 = { mt: cls === 'motorway', vv: v * v / 127, emax: cls === 'motorway' || cls === 'trunk' ? 0.06 : 0.07, a: Math.min(8 * m, 0.36 * Bm), sw: Math.min(12 * m, 0.54 * Bm), e0: !n99Clip(M, R.x[0], R.z[0]), e1: !n99Clip(M, R.x[R.np - 1], R.z[R.np - 1]), kc, S0, S1, ls: NaN, lv: 0 }; }
// (the heading at s: from 2 m back to 2 m on - smooth across the line's corners)
function n99Head(R, s, h) { const p = n91At(R, s - h), q = n91At(R, s + h); return Math.atan2(q.z - p.z, q.x - p.x); }
// (the bank at s: at 7 places over 2sw, each the bank its bend asks for - its heading's turn over 2a - capped, then
// weighted 1 2 3 4 3 2 1: so a tight bend's bank comes in and goes out over some 30 m, not in the few metres the cap
// would leave it, its outer edge rising 1.5 % at most against the middle)
const N99W = [1, 2, 3, 4, 3, 2, 1];
function n99BankAt(M, R, B, s) { if (s === B.ls) return B.lv; const m = M.F.m, h = 2 * m; let e = 0;
  for (let j = -3; j <= 3; j++) { const t = s + j * B.sw / 3; let d = n99Head(R, t + B.a, h) - n99Head(R, t - B.a, h); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const k = d / (2 * B.a), r = Math.abs(k) > 1e-7 ? 1 / Math.abs(k) / m : 1e9, q = n91At(R, t), ev = Math.min(B.emax, 0.6 * B.vv / r) * (B.mt ? 1 : 1 - n99Urb(M, q.x, q.z)); /* (a motorway banked in town as out of it) */ e += N99W[j + 3] * (k > 0 ? ev : -ev); }
  let dd = n99Head(R, s + B.a + B.sw, h) - n99Head(R, s - B.a - B.sw, h); while (dd > Math.PI) dd -= 2 * Math.PI; while (dd < -Math.PI) dd += 2 * Math.PI; /* (a bend of a few degrees - a kink in the map's line - none) */
  let tp = smooth(1.5 * D2R, 4 * D2R, Math.abs(dd)); if (B.e0) tp = Math.min(tp, (s - B.S0 - 20 * m) / (12 * m)); if (B.e1) tp = Math.min(tp, (B.S1 - s - 20 * m) / (12 * m)); for (const sc of B.kc) tp = Math.min(tp, (Math.abs(s - sc) - 2 * m) / (16 * m)); tp = Math.max(0, tp);
  B.ls = s; B.lv = e / 16 * tp; return B.lv; }
// (the cross-section's rise at lat (+ to the road's left): its crown's tent, turned into one tilt as the bank grows -
// the bend's inside, where it turns to (eb > 0: its left), the lower)
function n99Prof(crown, eb, lat) { const w = Math.min(1, Math.abs(eb) / 0.02); return crown * (1 - w) - eb * lat * w; }
function n99Rise(M, R, s, q, crown, lat) { if (q.kd) return crown; const B = n99Bank(M, R); return B ? n99Prof(crown, n99BankAt(M, R, B, s), lat) : crown; }

// ---- what a town street has along its kerbs and in its lanes: gutters, drains, manholes; tactile paving at its crossings ----
// (none of it in the map; laid as streets have them: a gutter 0.3 m wide along each kerb (0.4 m in Europe's setts and
// slabs), a drain's grate in it every 35 m or so (none at a junction or a crossing), a manhole cover near a lane's middle
// every 70 m; at each zebra crossing a strip of tactile paving 0.6 m deep across its width on each sidewalk, by the
// kerb - yellow in East Asia, the Americas and Australia, buff in Britain and Ireland, pale elsewhere. Paint-thin, drawn
// only: the car drives on the road and the sidewalk as before)
function n99Dec(W) { return { k: new CM({}, W, 2), g: new CM({}, W, 2), t: new CM({}, W, 2), c: new CM({}, W, 2), f: new CM({}, W, 2), p: new CM({}, W, 2) }; }
function n99TactCol(o) { if (/^(kr|jp|tw|cn|th|us|latam|au|nz)$/.test(o.g) || /^(HK|SG|MY|ID|VN|PH|IN|CA)$/.test(o.cc || '')) return [214, 176, 38]; if (/^(gb|ie)$/.test(o.g)) return [198, 172, 132]; return [192, 190, 184]; }
function n99DecOut(D, o) { const red = /^(NL|BE|DK|KR)$/.test((o && o.cc) || ''); return [[D.k.out(), [44, 44, 42]], [D.g.out(), [166, 164, 156]], [D.t.out(), n99TactCol(o || {})], [D.c.out(), red ? [150, 72, 60] : [88, 90, 92]], [D.f.out(), [172, 168, 160]], [D.p.out(), [146, 126, 98]]]; }
function n99Decals(M, D, inSq) { if (!M.r90) return; const m = M.F.m, o = M.rg || {}, eu = !/^(us|latam|kr|jp|tw|cn|th|au|nz)$/.test(o.g || ''), gw = (eu ? 0.4 : 0.3) * m;
  const P3 = (R, s, lat, up) => { const q = r90At(R, s), x = q.x + q.nx * lat, z = q.z + q.nz * lat; return [x, r90SurfY(M, R, q.k, q.t, x, z, lat) + (up || 0) + 0.012, z]; };
  const quad = (cm, R, s0, s1, l0, l1, up) => { const a = P3(R, s0, l0, up), b = P3(R, s0, l1, up), c = P3(R, s1, l0, up), d = P3(R, s1, l1, up); if (!inSq((a[0] + d[0]) / 2, (a[2] + d[2]) / 2, 0)) return; r90Quad(cm, [a, b, c, d]); };
  const disc = (cm, R, s, lat, r) => { const C = P3(R, s, lat); if (!inSq(C[0], C[2], 0)) return; const mk = cm.at(C[0], C[2]), q = r90At(R, s), c = mk.v(C[0], C[1], C[2], 0, 1, 0), I = [], X = [];
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, u = Math.cos(a) * r, w = Math.sin(a) * r, x = C[0] + q.dx * u + q.nx * w, z = C[2] + q.dz * u + q.nz * w; X.push([x, z]); I.push(mk.v(x, C[1], z, 0, 1, 0)); }
    const up = faceUp(C[0], C[2], X[0][0], X[0][1], X[1][0], X[1][1]); for (let i = 0; i < 8; i++) { const a = I[i], b = I[(i + 1) % 8]; if (up) mk.t(c, a, b); else mk.t(c, b, a); } };
  for (const R of M.roads) { const P = R.p90; if (!P || R.surf !== 0 || R.np < 2 || R.kd.some(k => k !== 0)) continue; const S0 = R.s[0], S1 = R.s[R.np - 1];
    if (P.sw) for (const f of [1, -1]) {
      for (let s = S0; s < S1 - 0.5 * m; s += 4 * m) { const s2 = Math.min(S1, s + 4 * m), sm = (s + s2) / 2; if (r90SwW(R, sm, f) <= 0.5 * m || r90Cut(R, s, f) || r90Cut(R, s2, f)) continue; const hw = n91Hw(R, sm); quad(D.g, R, s, s2, f * hw, f * (hw - gw)); }
      for (let s = S0 + (8 + 20 * hashU(R.i, f > 0 ? 3 : 5, 99)) * m; s < S1 - 6 * m; s += (30 + 10 * hashU(R.i, Math.round(s), 98)) * m) { if (r90SwW(R, s, f) <= 0.5 * m || r90Busy(R, s, 5 * m)) continue; const hw = n91Hw(R, s); quad(D.k, R, s - 0.45 * m, s + 0.45 * m, f * (hw - 0.04 * m), f * (hw - 0.5 * m)); }
      for (const sx of P.xw || []) { const w = r90SwW(R, sx, f); if (w < 1.2 * m) continue; let low = false; for (const [z0, z1] of P.zs || []) if (sx >= z0 - 0.3 * m && sx <= z1 + 0.3 * m) low = true; const hw = n91Hw(R, sx), hc = low ? 0.02 : 0.15;
        quad(D.t, R, sx - 1.5 * m, sx + 1.5 * m, f * (hw + 0.25 * m), f * (hw + 0.85 * m), hc + 0.012); } }
    if (P.urb && R.hw >= 2.4 * m) for (let s = S0 + (15 + 40 * hashU(R.i, 7, 97)) * m; s < S1 - 10 * m; s += (60 + 25 * hashU(R.i, Math.round(s), 96)) * m) { if (r90Busy(R, s, 4 * m)) continue; const hw = n91Hw(R, s), lane = R.ow ? (hashU(R.i, Math.round(s), 95) - 0.5) * hw : (hashU(R.i, Math.round(s), 94) < 0.5 ? 1 : -1) * hw * 0.5; disc(D.k, R, s, lane, 0.33 * m); } } }
// ---- the map's footpaths, cycle tracks and paths (none of them a road for cars): laid on the land where they run ----
// (Overture has them as segments of their own; the Earth kept only the roads cars drive. Away from a road - a park's
// paths, a cycle track of its own, a path over the fields - each is now laid on the land as wide as its kind is (a
// footway 1.8 m, a cycle track 2.2 m, a bridleway 2 m, steps 1.6 m, a path 1.3 m), in its surface's colour: a cycle
// track's red where the country paves them so (the Netherlands, Belgium, Denmark, Korea), else asphalt; a footway's
// paving; an unpaved path's earth. Not within 2.5 m of a road's edge - a street's own sidewalk is the street's - nor on
// a bridge or in a tunnel. Paint-thin on the land: the car drives the land as before)
const N99PATH = { footway: 1.8, cycleway: 2.2, path: 1.3, bridleway: 2.0, steps: 1.6 };
function n99NearRoad(M, x, z, d) { const A = nearRoads(M, x, z); if (!A) return false; for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + d) return true; } return false; }
function n99Paths(M, D, inSq) { const F = M.F, u = F.u, m = F.m; if (!M.paths || !M.paths.length) return;
  for (const Pa of M.paths) { const w = (N99PATH[Pa.cls] || 1.5) * m / 2, l = Pa.l, n = l.length / 2; if (n < 2) continue;
    const paved = /asphalt|paved|concrete|paving|sett|cobble|brick/.test(Pa.surf), unp = /dirt|earth|ground|grass|gravel|sand|mud|unpaved|compacted|pebble/.test(Pa.surf);
    const cm = Pa.cls === 'cycleway' && !unp ? D.c : (unp || ((Pa.cls === 'path' || Pa.cls === 'bridleway') && !paved)) ? D.p : D.f;
    const pts = []; for (let i = 0; i + 1 < n; i++) { const ax = l[i * 2] * u, az = l[i * 2 + 1] * u, bx = l[i * 2 + 2] * u, bz = l[i * 2 + 3] * u, L = Math.hypot(bx - ax, bz - az), k = Math.max(1, Math.ceil(L / (2 * m))); for (let j = 0; j < k; j++) pts.push([ax + (bx - ax) * j / k, az + (bz - az) * j / k]); }
    pts.push([l[(n - 1) * 2] * u, l[(n - 1) * 2 + 1] * u]); const y = (x, z) => M.Raw(x, z) + 0.07;
    for (let i = 0; i + 1 < pts.length; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], mx = (ax + bx) / 2, mz = (az + bz) / 2; if (!inSq(mx, mz, 0) || n99NearRoad(M, mx, mz, w + 2.5 * m)) continue;
      const dx = bx - ax, dz = bz - az, dl = Math.hypot(dx, dz) || 1, nx = -dz / dl * w, nz = dx / dl * w, ex = dx / dl * 0.15 * m, ez = dz / dl * 0.15 * m; // (each piece 0.15 m longer each way: no gap at a bend)
      r90Quad(cm, [[ax - nx - ex, y(ax - nx - ex, az - nz - ez), az - nz - ez], [ax + nx - ex, y(ax + nx - ex, az + nz - ez), az + nz - ez], [bx - nx + ex, y(bx - nx + ex, bz - nz + ez), bz - nz + ez], [bx + nx + ex, y(bx + nx + ex, bz + nz + ez), bz + nz + ez]]); } } }
