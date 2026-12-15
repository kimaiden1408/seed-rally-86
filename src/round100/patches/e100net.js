// ======== round 100: the buildings as they are built (claude/earth-more-real-2026-12.md) ========
// ---- a building's storeys: as tall as the map's height over its floors makes them ----
// (every Earth building's windows were drawn on storeys of 3.1 m, an office tower's and a cottage's alike; where the map
// gives both its height and its floors (Overture height, num_floors) a storey is the one over the other, its roof's
// part left out; where it gives only its height, the storey its kind's buildings have - homes 3.0 m, shops 3.8,
// offices 3.7, public buildings 4.0, works 5; the windows' rows on those storeys)
const N100FH = { house: 2.9, res: 3.0, com: 3.8, off: 3.7, civ: 4.0, rel: 5.0, ind: 5.0, park: 3.0, small: 3.0, gen: 3.2 };
function n100FH(p, pp, kind, H, wallH) { const nf = +(p.num_floors || (pp && pp.num_floors) || 0);
  if (nf >= 1 && (p.height || (pp && pp.height))) return clamp(wallH / nf, 2.5, 6.5);
  if (nf >= 1) return clamp(wallH / nf, 2.5, 6.5);
  return N100FH[kind] || 3.1; }
// ---- what a facade is made of: the map's facade_material, else what that kind of building is mostly built of there ----
// (codes for the wall shader - see N100_MAT_GLSL: 1 brick, 2 stone, 3 concrete panels, 4 boards, 5 metal sheeting;
// 0 plain render. Without the map's word: a works' shed sheeted; houses of brick in Britain, Ireland and the Low
// Countries, of boards in Scandinavia and North America, by chance as there; Paris's and old Europe's town blocks of
// stone; the panel blocks of Russia, its neighbours, Korea and China of concrete)
const N100FM = { brick: 1, clay: 1, stone: 2, concrete: 3, cement_block: 3, wood: 4, timber_framing: 4, metal: 5 };
function n100Mat(M, p, pp, kind, H, h) {
  const fm = String(p.facade_material || (pp && pp.facade_material) || '').toLowerCase(); if (N100FM[fm]) return N100FM[fm]; if (fm) return 0;
  const cc = M.cc || '', g = (M.rg && M.rg.g) || '', r = hashU(Math.round(h * 9973), 7, 100);
  if (kind === 'ind' || kind === 'park') return kind === 'ind' ? (r < 0.65 ? 5 : 3) : 3;
  if (kind === 'house' || kind === 'small') { if (/^(GB|IE|NL|BE|DK)$/.test(cc)) return r < 0.8 ? 1 : 0; if (/^(NO|SE|FI|IS)$/.test(cc)) return r < 0.6 ? 4 : 0; if (/^(US|CA)$/.test(cc)) return r < 0.4 ? 4 : r < 0.65 ? 1 : 0; if (/^(DE|PL|CZ)$/.test(cc)) return r < 0.25 ? 1 : 0; return 0; }
  if (kind === 'res' || kind === 'gen' || kind === 'com') {
    if (/^(GB|IE|NL|BE|DK)$/.test(cc) && H < 30) return r < 0.6 ? 1 : 0;
    if (cc === 'FR' && M.town && H >= 10 && H < 40) return r < 0.7 ? 2 : 0;
    if (/^(RU|UA|BY|KZ|UZ|KG|GE|AM|AZ|MD|LT|LV|EE|BG|RO|RS|KP|MN)$/.test(cc) && H >= 14) return r < 0.7 ? 3 : 0;
    if (/^(KR|CN)$/.test(cc) && kind === 'res' && H >= 20) return r < 0.6 ? 3 : 0;
    if (/^(US)$/.test(cc) && H < 40) return r < 0.35 ? 1 : 0;
    if (/^(IT|ES|PT|GR|HR|AT|CH|DE|CZ|PL|HU)$/.test(cc) && M.town && H < 30) return r < 0.2 ? 2 : 0; }
  if (kind === 'off' || kind === 'civ') return r < 0.3 ? 3 : r < 0.42 ? 2 : 0;
  return 0; }
// ---- shops on the ground floor of a town's street fronts ----
// (a wall facing a town street - a road with buildings along it - within 16 m, on a building that town centres put
// shops under: every shop and mixed building, most offices, apartment blocks by the country's habit - Europe's town
// blocks more often than not, East Asia's low ones, America's less; never a house, a works, a church. Its ground storey
// glazed as a shop front (window style 1 - or 9 under an office's bands of glass); its other walls as they were)
function n100ShopP(M, kind, H) { if (H < 5.5) return 0; const g = (M.rg && M.rg.g) || '', cc = M.cc || '', eu = !/^(us|latam|jp|kr|tw|cn|th|au|nz|za)$/.test(g);
  if (kind === 'com') return 1; if (kind === 'off') return 0.6; if (kind === 'gen') return H <= 40 ? 0.55 : 0.2;
  if (kind === 'res') return /^(jp|kr|tw|cn|th)$/.test(g) || /^(HK|SG|VN|MY|ID|PH)$/.test(cc) ? (H <= 25 ? 0.45 : 0.1) : eu ? (H <= 32 ? 0.6 : 0.2) : 0.25;
  if (kind === 'civ') return 0.15; return 0; }
function n100Street(M, x, z) { const A = nearRoads(M, x, z); if (!A) return false;
  for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || !R.p90 || !R.p90.urb || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1);
    if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + 0.5 * M.F.m) return true; } return false; }
function n100Faces(M, ax, az, bx, bz, nv, L) { const m = M.F.m; if (L < 3 * m) return false; const mx = (ax + bx) / 2, mz = (az + bz) / 2;
  for (const d of [3, 6.5, 10, 13.5]) if (n100Street(M, mx + nv[0] * d * m, mz + nv[2] * d * m)) return true; return false; }

// ---- roofs the map names that were drawn flat: domes, onions, cones, vaults; mansards ----
// (Overture roof_shape dome, onion, conical (cone), round (a barrel vault) were flat; a mansard was a plain hip; a
// pyramid on a tower's part a low hip or flat. Now a
// dome stands on its building's inscribed circle over the flat of its roof - a church's, a mosque's, a capitol's; an
// onion bulges out and draws to a point (Russia's churches); a cone rises from the outline itself to a point over its
// middle (a tower's spire roof); a vault runs along the outline's long box. Each as high as the map's roof_height,
// else as its shape is (a dome its radius, an onion 1.7 times, a cone 1.5 times; a vault half its width). A mansard
// rises steep (some 70 degrees) 2.6 m to an inset of 1.1 m all round - its courtyards' sides too - then flat: the map's
// mansards, and in France's towns the apartment blocks of 12 to 38 m the map gives no roof, as Paris's are, in zinc
// grey where no photograph gives their colour)
function n100Ring(M, rings) { const r = rings[0], n = r.length / 2; let A = 0, cx = 0, cz = 0;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, x0 = r[i * 2], z0 = r[i * 2 + 1], x1 = r[j * 2], z1 = r[j * 2 + 1], c = x0 * z1 - x1 * z0; A += c; cx += (x0 + x1) * c; cz += (z0 + z1) * c; }
  if (Math.abs(A) < 1e-9) return null; cx /= 3 * A; cz /= 3 * A; let rin = 1e9;
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], ex = r[j * 2] - ax, ez = r[j * 2 + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((cx - ax) * ex + (cz - az) * ez) / L2, 0, 1); rin = Math.min(rin, Math.hypot(ax + ex * t - cx, az + ez * t - cz)); }
  return { cx, cz, rin, A: Math.abs(A) / 2, sg: A > 0 ? 1 : -1 }; }
function n100Roof(M, p, pp, kind, rings, H, gm, nb, opt, H0) { H0 = H0 > 0 ? H0 : 0; const e0 = H0 > 0 ? H0 : 2.4; /* (a part over another (min_height H0): its shape from its own foot - a dome on its drum, a minaret's cone) */ const m = M.F.m, shape = String(p.roof_shape || '').toLowerCase(), rhD = +(p.roof_height || 0); // (a part's own shape only: a church's dome is its drum's part's, not every part's)
  let sh = /onion/.test(shape) ? 'onion' : /dome/.test(shape) ? 'dome' : /cone|conical/.test(shape) ? 'cone' : /^round/.test(shape) ? 'round' : /mansard/.test(shape) ? 'mansard' : null;
  if (shape === 'pyramidal' && (H0 > 0 || rhD > 0)) sh = 'cone'; // (a tower's tent roof, a minaret's cap: a pyramid over its own outline, as high as the map says - not a house's low hip)
  if (!sh && !shape && M.cc === 'FR' && M.town && /^(res|gen|com)$/.test(kind) && H >= 12 && H <= 38) { const a = Math.abs(ringArea(rings[0])) / (m * m); if (a >= 60 && a <= 6000) sh = 'mansard'; }
  if (!sh) return null; const G = n100Ring(M, rings); if (!G) return null;
  if (sh === 'mansard' && !(opt.bdet >= 1)) return null; // (none on the low settings: two triangles an edge, on thousands of a town's blocks)
  if (sh === 'mansard') { const h1 = Math.min(2.6, 0.25 * (H - H0)), d = Math.min(1.1 * m, 0.22 * G.rin); if (d < 0.4 * m || H - H0 < 7) return null; const IN = rings.map(r => n100Inset(r, d, G.sg)); if (IN.some(r => !r)) return null;
    return { sh, eave: gm + H - h1, h1, IN, G, ring: rings }; }
  if (sh === 'round') { const PR = r90Try(() => r90RoofPlan(Object.assign({}, p, { roof_shape: 'gabled' }), pp, kind, rings, H, gm, nb, m)); if (!PR || rings.length > 1) return null; const rh = rhD > 0 ? Math.min(rhD, 0.6 * H) : PR.half / m, ev = Math.max(e0, H - rh); return { sh, eave: gm + ev, rh: H - ev, PR, ring: rings }; }
  const rin = G.rin / m; if (rin < 0.5) return null; // (a minaret's cap, a lantern's onion: a metre round)
  const rh0 = sh === 'dome' ? rin : sh === 'onion' ? 1.7 * rin : shape === 'pyramidal' ? 1.6 * rin : 1.5 * Math.sqrt(G.A) / m * 0.56, rh = rhD > 0 ? Math.min(rhD, 0.85 * H) : Math.min(rh0, 0.7 * H + 6), ev = Math.max(e0, H - rh);
  if (H - ev < 0.5) return null; return { sh, eave: gm + ev, rh: H - ev, G, ring: rings }; }
// (a ring set in by d all round - its corners mitred, toward its building's solid (sg: the outer ring's winding) - or null
// where it would fold over itself)
function n100Inset(r, d, sg) { const n = r.length / 2, out = []; if (n < 3) return null;
  for (let i = 0; i < n; i++) { const a = (i + n - 1) % n, b = (i + 1) % n, x = r[i * 2], z = r[i * 2 + 1];
    let e1x = x - r[a * 2], e1z = z - r[a * 2 + 1], e2x = r[b * 2] - x, e2z = r[b * 2 + 1] - z; const l1 = Math.hypot(e1x, e1z) || 1e-9, l2 = Math.hypot(e2x, e2z) || 1e-9; e1x /= l1; e1z /= l1; e2x /= l2; e2z /= l2;
    const n1x = -e1z * sg, n1z = e1x * sg, n2x = -e2z * sg, n2z = e2x * sg, dn = 1 + n1x * n2x + n1z * n2z; if (dn < 0.25) return null; const k = d / dn;
    out.push(x + (n1x + n2x) * k, z + (n1z + n2z) * k); }
  const a0 = ringArea(r), a1 = ringArea(out); if (Math.sign(a0) !== Math.sign(a1) || Math.abs(a1) < 0.2 * Math.abs(a0)) return null;
  // (an inset edge turned back against its own: the ring folded)
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; if ((r[j * 2] - r[i * 2]) * (out[j * 2] - out[i * 2]) + (r[j * 2 + 1] - r[i * 2 + 1]) * (out[j * 2 + 1] - out[i * 2 + 1]) < 0) return null; }
  return out; }
// (the roof's mesh: rf the roofs', mb the walls' (a vault's ends, a drum), rc its colour, wcol the walls')
function n100RoofMesh(M, rf, mb, X, top, rc, wcol, opt) { const m = M.F.m, det = opt.bdet || 0;
  const face = (P, col, B) => { const T = B || rf, a = P[0], b = P[1], c = P[2], ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], fx = c[0] - a[0], fy = c[1] - a[1], fz = c[2] - a[2]; let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    if (!B && ny < 0) { P = P.slice().reverse(); nx = -nx; ny = -ny; nz = -nz; } const I = P.map(q => T.v(q[0], q[1], q[2], nx, ny, nz, 0, 0, col)); for (let q = 1; q + 1 < I.length; q++) { T.t(I[0], I[q], I[q + 1]); if (B) T.t(I[0], I[q + 1], I[q]); } }; // (a wall's face (B) both ways)
  if (X.sh === 'mansard') { const yt = X.eave + X.h1, flat = [], holes = [];
    for (let k = 0; k < X.IN.length; k++) { const r = X.ring[k], s = X.IN[k], n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n; face([[r[i * 2], X.eave, r[i * 2 + 1]], [r[j * 2], X.eave, r[j * 2 + 1]], [s[j * 2], yt, s[j * 2 + 1]], [s[i * 2], yt, s[i * 2 + 1]]], rc); }
      if (flat.length) holes.push(flat.length / 2); for (let i = 0; i < s.length; i++) flat.push(s[i]); }
    const T = earcut(flat, holes, 2), base = rf.nv; for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], yt, flat[i + 1], 0, 1, 0, 0, 0, rc);
    for (let i = 0; i < T.length; i += 3) { const a = T[i], b = T[i + 1], c = T[i + 2]; if (faceUp(flat[a * 2], flat[a * 2 + 1], flat[b * 2], flat[b * 2 + 1], flat[c * 2], flat[c * 2 + 1])) rf.t(base + a, base + b, base + c); else rf.t(base + a, base + c, base + b); } return; }
  if (X.sh === 'round') { const Q = X.PR, ux = Q.ux, uz = Q.uz, W2 = (a, b) => [a * ux - b * uz, a * uz + b * ux], L0 = Q.alongA ? Q.a0 : Q.b0, L1 = Q.alongA ? Q.a1 : Q.b1, C0 = Q.alongA ? Q.b0 : Q.a0, C1 = Q.alongA ? Q.b1 : Q.a1, cm = (C0 + C1) / 2, hc = (C1 - C0) / 2;
    const P = (l, c, y) => { const [x, z] = Q.alongA ? W2(l, c) : W2(c, l); return [x, y, z]; }, ns = det ? 8 : 5, arc = []; for (let i = 0; i <= ns; i++) { const a = Math.PI * i / ns; arc.push([cm - Math.cos(a) * hc, top + Math.sin(a) * X.rh]); }
    for (let i = 0; i < ns; i++) face([P(L0, arc[i][0], arc[i][1]), P(L1, arc[i][0], arc[i][1]), P(L1, arc[i + 1][0], arc[i + 1][1]), P(L0, arc[i + 1][0], arc[i + 1][1])], rc);
    for (const l of [L0, L1]) for (let i = 0; i < ns; i++) face([P(l, cm, top), P(l, arc[i][0], arc[i][1]), P(l, arc[i + 1][0], arc[i + 1][1])], wcol, mb); return; }
  const G = X.G, cx = G.cx, cz = G.cz;
  if (X.sh === 'cone') { const r = X.ring[0], n = r.length / 2, ap = [cx, top + X.rh, cz]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; face([[r[i * 2], top, r[i * 2 + 1]], [r[j * 2], top, r[j * 2 + 1]], ap], rc); } return; }
  // (a dome or an onion: rings of its profile round its axis, a drum under it where it stands above the eave)
  const R = G.rin * 0.96, ns = det >= 2 ? 20 : det ? 14 : 10, prof = X.sh === 'dome' ? [[0, 1], [0.26, 0.966], [0.5, 0.866], [0.71, 0.707], [0.87, 0.5], [0.97, 0.259], [1, 0]]
    : [[0, 0.82], [0.12, 1.0], [0.28, 1.08], [0.44, 0.98], [0.58, 0.72], [0.72, 0.42], [0.86, 0.16], [0.95, 0.05], [1, 0]];
  const ring = (y, rr) => { const L = []; for (let i = 0; i < ns; i++) { const a = i / ns * Math.PI * 2; L.push([cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr]); } return L; };
  let prev = ring(top, R * prof[0][1]);
  for (let k = 1; k < prof.length; k++) { const y = top + X.rh * prof[k][0], cur = prof[k][1] > 0.001 ? ring(y, R * prof[k][1]) : null;
    for (let i = 0; i < ns; i++) { const j = (i + 1) % ns; if (cur) face([prev[i], prev[j], cur[j], cur[i]], rc); else face([prev[i], prev[j], [cx, y, cz]], rc); }
    if (!cur) break; prev = cur; } }

// ---- a flat roof's parapet, and what stands on a flat roof ----
// (a flat-roofed block's walls rise past its roof in a parapet, 0.9 m (a works' 0.5) - its walls' own faces raised, no
// triangle more; on the high setting, on the roofs of blocks of more than 12 m and 250 m2, their plant: boxes of air
// handling and cooling (one for each 2000 m2, two at most), a lift's and stair's housing on six storeys or more and
// 250 m2 in the walls' colour; on New
// York's blocks of 6 to 20 storeys a timber water tower on its legs a third of the time; on Korea's and China's lower blocks
// water tanks; on the Mediterranean's, the Middle East's and China's homes solar water heaters - all drawn only, none
// a wall for the car, none on the low settings)
function n100ParaH(kind, sty, H, X, PR) { if (PR || X || H < 6 || sty === 5 || sty === 7 || sty === 8 || /^(house|small|rel)$/.test(kind)) return 0; return kind === 'ind' || kind === 'park' ? 0.5 : 0.9; }
function n100InRings(rings, x, z) { let c = false; for (const r of rings) { const n = r.length / 2; for (let i = 0, j = n - 1; i < n; j = i++) { const xi = r[i * 2], zi = r[i * 2 + 1], xj = r[j * 2], zj = r[j * 2 + 1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } } return c; }
function n100EdgeD(rings, x, z) { let d = 1e9; for (const r of rings) { const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], ex = r[j * 2] - ax, ez = r[j * 2 + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); d = Math.min(d, Math.hypot(ax + ex * t - x, az + ez * t - z)); } } return d; }
function n100Units(M, cm, rings, top, kind, H, FH, nb, wcol) { const m = M.F.m, A = Math.abs(ringArea(rings[0])) / (m * m); if (A < 250 || H < 12) return;
  const cc = M.cc || '', F = M.F, lon = (F.MX0 + F.S / 2) / RE / D2R, nyc = cc === 'US' && F.lat > 40.5 && F.lat < 40.95 && lon > -74.3 && lon < -73.7, floors = Math.round(H / FH);
  // (the places it can stand: a grid 3.5 m apart over the roof, 2 m in from its edges; in the hash's order)
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const r0 = rings[0]; for (let i = 0; i < r0.length; i += 2) { x0 = Math.min(x0, r0[i]); x1 = Math.max(x1, r0[i]); z0 = Math.min(z0, r0[i + 1]); z1 = Math.max(z1, r0[i + 1]); }
  const sp = 3.5 * m, C = []; for (let x = x0 + sp / 2; x < x1 && C.length < 400; x += sp) for (let z = z0 + sp / 2; z < z1 && C.length < 400; z += sp) C.push([x, z, hashU(Math.round(x * 3), Math.round(z * 3), 101)]);
  C.sort((a, b) => a[2] - b[2]); const used = [];
  const place = (rad) => { for (const c of C) { if (c[3]) continue; if (!n100InRings(rings, c[0], c[1]) || n100EdgeD(rings, c[0], c[1]) < rad + 1.2 * m || used.some(u => Math.hypot(u[0] - c[0], u[1] - c[1]) < u[2] + rad + 0.6 * m)) continue; c[3] = 1; used.push([c[0], c[1], rad]); return c; } return null; };
  const grey = [176, 178, 180], dir = hashU(nb, 3, 101) * Math.PI, fx = Math.cos(dir), fz = Math.sin(dir);
  if (floors >= 6 && A >= 250) { const c = place(2.4 * m); if (c) r90Box(cm, c[0], top, c[1], fx, fz, 3.2 * m, 3.0, 3.4 * m, wcol); }
  if (nyc && floors >= 6 && floors <= 20 && hashU(nb, 5, 101) < 0.35) { const c = place(3 * m); if (c) { const wd = [112, 80, 56]; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) r90Box(cm, c[0] + u * 1.6 * m, top, c[1] + v * 1.6 * m, 1, 0, 0.25 * m, 3.2, 0.25 * m, [70, 66, 62], null, true);
    r90Cyl(cm, c[0], top + 3.2, c[1], 2.3 * m, 2.3 * m, 4.4, wd, 7); r90Cyl(cm, c[0], top + 7.6, c[1], 2.45 * m, 0.2 * m, 1.6, [62, 58, 54], 7); } }
  if (/^(KR|CN|TW)$/.test(cc) && floors <= 8 && /^(res|gen|com)$/.test(kind) && hashU(nb, 7, 101) < 0.6) { const n = 1 + Math.floor(hashU(nb, 9, 101) * 2); for (let q = 0; q < n; q++) { const c = place(1.3 * m); if (c) r90Cyl(cm, c[0], top, c[1], 1.05 * m, 1.05 * m, 2.1, q ? [200, 204, 208] : [64, 112, 168], 7); } }
  if ((/^(CN|TR|IL|PS|GR|CY|JO|LB|SY|EG|MA|TN|DZ|LY|IR|IQ|SA|AE|OM|YE|ZA)$/.test(cc)) && floors <= 10 && /^(res|gen|house)$/.test(kind) && hashU(nb, 11, 101) < 0.55) { const n = 1 + Math.floor(hashU(nb, 13, 101) * 3);
    for (let q = 0; q < n; q++) { const c = place(1.4 * m); if (!c) break; r90Box(cm, c[0], top, c[1], fx, fz, 2.0 * m, 0.9, 1.3 * m, [52, 64, 84]); r90Box(cm, c[0] - fz * 0.75 * m, top + 0.9, c[1] + fx * 0.75 * m, fx, fz, 2.0 * m, 0.45, 0.45 * m, [214, 216, 218]); } }
  const nu = Math.min(2, 1 + Math.floor(A / 2000)); for (let q = 0; q < nu; q++) { const w = (1.4 + 1.2 * hashU(nb, 20 + q, 101)) * m, d = (1.0 + 0.6 * hashU(nb, 30 + q, 101)) * m, h = 1.0 + 0.6 * hashU(nb, 40 + q, 101), c = place(Math.hypot(w, d) / 2); if (!c) break; r90Box(cm, c[0], top, c[1], fx, fz, w, h, d, grey); } }
// (a shaped roof's colour where neither a photograph nor the map gives one: a dome lead, copper or tiles (a mosque's or a
// church's mostly lead); an onion gilt, green, blue or tin; a cone slate; a vault grey; a mansard zinc)
function n100RoofCol(X, nb, kind) { const r = hashU(nb, 23, 100);
  if (X.sh === 'dome') return kind === 'rel' ? (r < 0.8 ? [124, 128, 132] : r < 0.95 ? [92, 138, 118] : [196, 156, 70]) : r < 0.5 ? [128, 132, 136] : r < 0.85 ? [92, 138, 118] : [160, 92, 64];
  if (X.sh === 'onion') return r < 0.35 ? [196, 156, 70] : r < 0.6 ? [70, 120, 90] : r < 0.8 ? [70, 100, 150] : [150, 154, 158];
  if (X.sh === 'cone') return r < 0.6 ? [70, 74, 80] : [150, 86, 60];
  if (X.sh === 'mansard') return [108, 118, 126]; return [140, 140, 136]; }
// (a column, an obelisk, a chimney, a tower that is no office: tall and slender, or the map says so - no windows. The
// Vendome column stood in its square as a 44 m block of flats)
function n100Plain(p, pp, rings, H, m) { const c = String((pp && pp.class) || p.class || ''); if (/monument|column|obelisk|chimney|silo|storage_tank|water_tower|transformer_tower|bunker|bridge/.test(c)) return true;
  const A = Math.abs(ringArea(rings[0])) / (m * m); return A < 120 && H > 4 * Math.sqrt(A) && !/office|apartments|residential|hotel|commercial/.test(c); }
