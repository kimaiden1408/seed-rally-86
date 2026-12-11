// ==== ROUND 90: THE ROADS' OWN PARTS, MADE AND PLACED AS BEAMNG.EARTH MAKES AND PLACES THEM ====
// Read from BeamNG.Earth v1.11.3 (github.com/tecnagamer/beamng.earth, server/roads.py, markings.py, junctions.py,
// roadcorners.py, sidewalks.py, furniture.py, citylamps.py, buildings.py; see notes/r90-bne-study.md): a street's
// sidewalks where the land along it is built up, their curbs and the curb returns round each corner; a rural corner's
// asphalt rounded; the lines by the country's own rules (the game's RW_RG, sent in the worker's settings), broken where
// the road ahead cannot be seen far enough to pass; crossings, stop and give-way lines; signals, signs, lamps, poles and
// their wires, delineators, guard rails, walls, fences, hedges and the street's furniture - where the map (Overture's
// base infrastructure) has them, else by the rules BeamNG.Earth places them by; pitched roofs on the small houses.

// (a part that fails leaves its square without it, not without the square: said once)
const R90ERR = new Set(); function r90Err(e) { const k = String(e && e.message || e); if (R90ERR.size < 20 && !R90ERR.has(k)) { R90ERR.add(k); console.warn('r90', k, e && e.stack ? e.stack.split('\n')[1] : ''); } }
function r90Try(f, dflt) { try { return f(); } catch (e) { r90Err(e); return dflt === undefined ? null : dflt; } }
// ---- the country a square is in: Overture's division areas (zoom 7) under it; a packed place's own; else roughly ----
const R90DIV = new Map();
function r90DivTile(x, y) {
  const k = x * 4096 + y; let P = R90DIV.get(k); if (P) return P;
  P = (async () => { let b = null; try { b = await pmTile('divisions', 7, x, y); } catch (e) { return null; } if (!b) return [];
    const T = mvt(b), L = T.division_area; if (!L) return []; const out = [];
    for (const Fe of L.feats) { if (Fe.type !== 3) continue; const p = props(L, Fe); if (!p.country || p.class === 'maritime') continue; for (const poly of polys(Fe)) out.push({ cc: String(p.country).toUpperCase(), poly, ext: L.ext }); }
    return out; })();
  R90DIV.set(k, P); if (R90DIV.size > 16) R90DIV.delete(R90DIV.keys().next().value); return P;
}
function r90InRing(r, x, y) { let c = false; for (let i = 0, n = r.length, j = n - 2; i < n; j = i, i += 2) { const yi = r[i + 1], yj = r[j + 1]; if ((yi > y) !== (yj > y) && x < r[j] + (y - yj) / (yi - yj) * (r[i] - r[j])) c = !c; } return c; }
// (the page's rwCountryOf, its rough boxes: the last resort)
function r90CcBox(la, lo) {
  const In = (a, b, c, d) => la >= a && la <= b && lo >= c && lo <= d;
  if (In(43.72, 43.76, 7.39, 7.45)) return 'MC'; if (In(33, 38.7, 124.5, 129.6)) return 'KR'; if (In(24, 45.6, 128.4, 146)) return 'JP'; if (In(21.8, 25.4, 119.9, 122.1)) return 'TW';
  if (In(51.3, 55.5, -10.7, -5.9) && !(la > 54 && lo > -8.2)) return 'IE'; if (In(49.8, 60.9, -8.7, 1.8)) return 'GB';
  if (In(24.5, 49.4, -125, -66.9) || In(51, 71.5, -170, -130) || In(18.8, 22.4, -160.5, -154.7)) return 'US'; if (In(41.6, 83, -141, -52)) return 'CA'; if (In(14.5, 32.7, -118.5, -86.7)) return 'MX';
  if (In(-56, 13, -82, -34)) return 'BR'; if (In(-44, -10, 112, 154)) return 'AU'; if (In(-47.5, -34, 166, 178.6)) return 'NZ'; if (In(-35, -22, 16.4, 33)) return 'ZA';
  if (In(6, 35.6, 68, 97.4)) return 'IN'; if (In(5.6, 20.5, 97.3, 105.7)) return 'TH'; if (In(18, 53.6, 73.5, 134.8)) return 'CN';
  if (In(41.3, 51.1, -5.2, 9.6)) return 'FR'; if (In(47.2, 55.1, 5.8, 15.1)) return 'DE'; if (In(36.6, 47.1, 6.6, 18.6)) return 'IT'; if (In(57.9, 71.2, 4.5, 31.5)) return lo < 12.5 && la < 69 ? 'NO' : la > 59.8 && lo > 20.5 ? 'FI' : 'SE';
  return '';
}
async function r90Cc(F) {
  const MX = F.MX0 + F.S / 2, MY = F.MY0 - F.S / 2, la = F.lat, lo = MX / RE / D2R, S7 = tsz(7), x7 = Math.floor((MX + HALF) / S7), y7 = Math.floor((HALF - MY) / S7);
  const A = await r90DivTile(x7, y7);
  if (A && A.length) { const gx0 = (MX - (-HALF + x7 * S7)) / S7, gy0 = ((HALF - y7 * S7) - MY) / S7;
    for (const q of A) { const gx = gx0 * q.ext, gy = gy0 * q.ext; if (!r90InRing(q.poly[0], gx, gy)) continue; let hole = false; for (let h = 1; h < q.poly.length; h++) if (r90InRing(q.poly[h], gx, gy)) { hole = true; break; } if (!hole) return q.cc; } }
  for (const h of CFG.cch || []) if (Math.hypot((la - h.la) * 111, (lo - h.lo) * 111 * Math.cos(la * D2R)) < h.r) return h.cc;
  return r90CcBox(la, lo);
}
// (the country's marking rules: the page's rwRules, from the tables it sends - RW_RGD, RW_RG, RW_RGC)
const R90RGD = { side: 'R', cen: 'W', npc: null, med: 'W', edg: 'W', dR: [3, 9], dT: [3, 6], dL: [3, 9], dM: [3, 9], warn: null, both: 's', multi: 's', eR: 's', eM: 's', minC: 5.5, wl: 0.15, gap: 0.12, tun: 0, jp: 0, lw: {} };
function r90Rules(cc) { const RG = CFG.rg || {}, D = RG.D || R90RGD, g0 = (RG.C || {})[cc] || '', g = (RG.G || {})[g0] || {}, o = Object.assign({}, D, g); o.lw = Object.assign({}, D.lw || {}, g.lw || {}); o.g = g0; o.cc = cc;
  o.stopC = /^(us|latam|jp|kr|tw|cn|th)$/.test(g0); // (a minor road's arm at a main road: a stop sign - else a give-way sign, as most of Europe has)
  o.poleT = /^(us|latam|jp|kr|tw|th|au|nz|za)$/.test(g0) || /^(IN|PH|VN|ID|MY)$/.test(cc); // (wooden or concrete poles along the town's streets)
  o.poleR = !/^(de)$/.test(g0) && !/^(NL|BE|DK|SG|HK|MC)$/.test(cc); // (and along the country roads)
  o.hzSig = /^(jp|kr)$/.test(g0); o.redAmb = /^(gb|ie|de|nord|se)$/.test(g0) || /^(NL|PL|CZ|HU|SK)$/.test(cc); return o; }

// ---- what the map has along the roads: Overture's base infrastructure (zoom 13), in the square's frame ----
const R90PT = { traffic_signals: 'sig', stop: 'stop', give_way: 'gw', crossing: 'cross', street_lamp: 'lamp', bus_stop: 'bus', bollard: 'boll', fire_hydrant: 'hyd', bench: 'bench', waste_basket: 'bin', power_pole: 'pole', power_tower: 'tower' };
const R90LN = { guard_rail: 'rail', cable_barrier: 'rail', jersey_barrier: 'jersey', fence: 'fence', wall: 'wall', city_wall: 'wall', retaining_wall: 'rwall', hedge: 'hedge', power_line: 'pline', minor_line: 'mline' };
async function r90Infra(M) {
  const F = M.F, W = F.W, out = { lines: [] }; for (const k of Object.values(R90PT)) out[k] = [];
  let B = null; try { B = await baseTile(M.tx >> 1, M.ty >> 1); } catch (e) { B = null; } const L = B && B.infrastructure; if (!L) return out;
  const u13 = tsz(13) * F.kB / L.ext, ox = (M.tx & 1) * W, oz = (M.ty & 1) * W, pad = 80 * F.m, inb = (x, z) => x > -pad && z > -pad && x < W + pad && z < W + pad;
  for (const Fe of L.feats) { const p = props(L, Fe), c = p.class || '';
    if (Fe.type === 1) { const k = R90PT[c]; if (!k) continue; let st = null; for (const g of geom(Fe)) { const x = g[0] * u13 - ox, z = g[1] * u13 - oz; if (!inb(x, z)) continue; if (st === null) st = jparse(p.source_tags) || {}; out[k].push({ x, z, t: st }); } }
    else if (Fe.type === 2) { const k = R90LN[c]; if (!k) continue; for (const l of geom(Fe)) { const P = []; let any = false; for (let i = 0; i + 1 < l.length; i += 2) { const x = l[i] * u13 - ox, z = l[i + 1] * u13 - oz; P.push(x, z); if (inb(x, z)) any = true; } if (any && P.length >= 4) out.lines.push({ k, P, h: +p.height || 0 }); } } }
  return out;
}

// ---- the buildings' walls in 8 m cells: how far a street's edge is from the houses along it ----
async function r90Bld(M) {
  const F = M.F, u = F.u, W = F.W, m = F.m, CS = 8 * m, off = 90 * m, NC = Math.ceil((W + 2 * off) / CS), g = new Map(), S = new FBuf(16384);
  let T = null; try { T = await bldTile(M.tx, M.ty); } catch (e) { T = null; } const Bl = T && T.building;
  let nb = 0; if (Bl) for (const Fe of Bl.feats) { if (Fe.type !== 3) continue; const p = props(Bl, Fe); if (p.is_underground) continue; nb++;
    for (const poly of polys(Fe)) { const r = poly[0], n = r.length / 2; if (n < 3) continue;
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = r[i * 2] * u, az = r[i * 2 + 1] * u, bx = r[j * 2] * u, bz = r[j * 2 + 1] * u, id = S.n / 4; S.grow(4); S.a[S.n++] = ax; S.a[S.n++] = az; S.a[S.n++] = bx; S.a[S.n++] = bz;
        const a0 = Math.floor((Math.min(ax, bx) + off) / CS), a1 = Math.floor((Math.max(ax, bx) + off) / CS), b0 = Math.floor((Math.min(az, bz) + off) / CS), b1 = Math.floor((Math.max(az, bz) + off) / CS);
        for (let a = Math.max(0, a0); a <= Math.min(NC - 1, a1); a++) for (let b = Math.max(0, b0); b <= Math.min(NC - 1, b1); b++) { const c = b * NC + a; let L = g.get(c); if (!L) g.set(c, L = []); L.push(id); } } } }
  return { g, S: S.a, CS, off, NC, nb };
}
// (along a ray from (x, z), (dx, dz) a unit: the distance to the first building wall it meets, else maxd)
function r90Ray(B, x, z, dx, dz, maxd) {
  let best = maxd; const S = B.S, seen = new Set();
  for (let d = 0; d <= maxd + B.CS; d += B.CS * 0.5) { if (best < d - B.CS) break; const a = Math.floor((x + dx * d + B.off) / B.CS), b = Math.floor((z + dz * d + B.off) / B.CS); if (a < 0 || b < 0 || a >= B.NC || b >= B.NC) break;
    const L = B.g.get(b * B.NC + a); if (!L) continue;
    for (const id of L) { if (seen.has(id)) continue; seen.add(id); const o = id * 4, ex = S[o + 2] - S[o], ez = S[o + 3] - S[o + 1], den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
      const wx = S[o] - x, wz = S[o + 1] - z, t = (wx * ez - wz * ex) / den, s = (wx * dz - wz * dx) / den; if (t >= 0 && s >= 0 && s <= 1 && t < best) best = t; } }
  return best;
}

// ---- a road's place at s along it: its point, the stretch and the share along it, its direction and right-hand normal ----
function r90At(R, s) { const n = R.np; s = clamp(s, R.s[0], R.s[n - 1]); let lo = 0, hi = n - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (R.s[mid] <= s) lo = mid; else hi = mid; }
  const k = Math.min(lo, n - 2), L = R.s[k + 1] - R.s[k] || 1e-9, t = clamp((s - R.s[k]) / L, 0, 1), ex = R.x[k + 1] - R.x[k], ez = R.z[k + 1] - R.z[k], el = Math.hypot(ex, ez) || 1;
  return { k, t, x: R.x[k] + ex * t, z: R.z[k] + ez * t, dx: ex / el, dz: ez / el, nx: -ez / el, nz: ex / el }; }
// (the share of the sidewalk on side f (1 the right-hand, -1 the left) at s: from its samples)
function r90SwW(R, s, f) { const P = R.p90 && R.p90.sw; if (!P) return 0; const S = P.s, w = P.w[f > 0 ? 0 : 1], n = S.length; if (!n) return 0; if (s <= S[0]) return w[0]; if (s >= S[n - 1]) return w[n - 1];
  let lo = 0, hi = n - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid] <= s) lo = mid; else hi = mid; } const t = (s - S[lo]) / (S[hi] - S[lo] || 1); return w[lo] + (w[hi] - w[lo]) * t; }

// (the room from a street's edge to the houses on side f at s, as r90Road measured it)
function r90SwGap(R, s, f) { const P = R.p90 && R.p90.sw; if (!P || !P.g) return 1e9; const S = P.s, g = P.g[f > 0 ? 0 : 1]; let lo = 0, hi = S.length - 1; if (hi < 0) return 1e9; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (S[mid] <= s) lo = mid; else hi = mid; } return Math.abs(S[lo] - s) < Math.abs(S[hi] - s) ? g[lo] : g[hi]; }
// ---- each road's own: built up along it or not, its sidewalks, its lanes and lines ----
const R90SWC = /^(residential|tertiary|secondary|primary|trunk|unclassified|living_street)$/, R90MAJ = /^(motorway|trunk|primary|secondary|tertiary)$/;
const R90SWW = { trunk: 3.5, primary: 3.5, secondary: 3.0, tertiary: 2.8, unclassified: 2.2, residential: 2.2, living_street: 1.8 };
function r90Road(M, R) {
  const F = M.F, m = F.m, n = R.np, o = M.rg, P = R.p90 = { urb: false, sw: null, lines: [], arms: [], xw: [], zs: [], el: false, cen: false };
  if (n < 2) return; const L = R.s[n - 1] - R.s[0], paved = R.surf === 0, atGrade = !R.kd.some(k => k !== 0);
  // (built up: a building within 35 m of its edge, one side or the other, along at least half of it - and its sidewalks,
  // each side as wide as its class has them, narrower where the houses come closer, none where they stand at its edge)
  if (paved && R90SWC.test(R.cls) && !R.link && M.bld) {
    const step = 6 * m, S = [], G = [[], []]; let nb = 0;
    for (let s = R.s[0] + Math.min(step / 2, L / 2); s <= R.s[n - 1]; s += step) { const q = r90At(R, s); S.push(s); let near = false;
      for (const f of [1, -1]) { const ex = q.x + q.nx * R.hw * f, ez = q.z + q.nz * R.hw * f, d = r90Ray(M.bld, ex, ez, q.nx * f, q.nz * f, 40 * m); if (d < 35 * m) near = true;
        // (another road beside it - a divided road's other carriageway, a parallel street: the room between them shared)
        let dr = 1e9; for (let e = 0.5 * m; e <= 9 * m; e += 0.75 * m) if (r90OnRoad(M, ex + q.nx * f * e, ez + q.nz * f * e, R)) { dr = e; break; }
        G[f > 0 ? 0 : 1].push(Math.min(d, dr < 1e9 ? dr / 2 + 0.1 * m : 1e9)); } if (near) nb++; }
    P.urb = S.length > 0 && nb / S.length >= 0.5;
    P.lane = P.urb && /^(jp|kr|tw)$/.test(o.g) && /^(residential|living_street|unclassified)$/.test(R.cls) && R.wm < 6.5; // (a lane of houses as Japan's are: no curbs, a white line along each side)
    if (P.urb && atGrade) { const SW = (P.lane ? 2.2 : R90SWW[R.cls] || 2.2) * m, w = [new Float32Array(S.length), new Float32Array(S.length)]; P.flush = !!P.lane; // (a lane's: paved flush to the houses)
      for (let f = 0; f < 2; f++) { const g = G[f]; for (let i = 0; i < S.length; i++) { const a = g[Math.max(0, i - 1)], b = g[i], c = g[Math.min(S.length - 1, i + 1)], gap = Math.max(Math.min(a, b), Math.min(Math.max(a, b), c)); // (the middle of three)
          w[f][i] = gap >= SW + 2 * m ? SW : gap >= 1.2 * m ? Math.min(SW, gap - 0.2 * m) : 0; } }
      P.sw = { s: Float32Array.from(S), w, g: [Float32Array.from(G[0]), Float32Array.from(G[1])] }; } }
  if (P.lane && paved && R.hw > 1.6 * m) for (const f of [1, -1]) P.lines.push({ o: f * (R.hw - 0.6 * m), w: 0.15, pat: 's', col: 0, k: 'e', f });
  if (!paved || /^(service|track|pedestrian)$/.test(R.cls) && !R.link) return;
  // (its lanes: as many as its width holds at the country's lane width for its class, a little shoulder left)
  const cls = R.cls.replace('_link', ''), lw = ((o.lw && o.lw[cls]) || 3.0) * m, wm = R.wm * m, two = !R.ow, mw = cls === 'motorway', major = R90MAJ.test(cls) || R.link, town = P.urb || M.town;
  const wl = o.wl, ec = o.edg === 'Y' ? 1 : 0, mc = o.med === 'Y' ? 1 : 0, cc = o.cen === 'Y' ? 1 : 0, eW = mw || cls === 'trunk' ? wl * 1.6 : wl;
  const edgesOn = major && (R.ow || R.link || R.rank <= 3 || !/^(us|latam)$/.test(o.g)) && !(P.sw && R.rank >= 2 && !R.link);
  if (two) { const ne = Math.max(1, Math.floor((wm / 2 - 0.25 * m) / lw + 0.3)), lane = Math.min(lw, wm / 2 / ne), eo = Math.min(ne * lane, R.hw - (eW / 2 + 0.12) * m);
    P.nl = ne * 2;
    if (edgesOn && R.hw > 2.2 * m) { P.el = true; for (const f of [1, -1]) P.lines.push({ o: f * eo, w: eW, pat: mw ? o.eM : o.eR, col: ec, k: 'e', f }); }
    if ((major || cls === 'motorway') && R.wm >= o.minC) { P.cen = true; const multi = ne >= 2;
      if (multi) { const pat = town ? o.dT : o.dL; for (let q = 1; q < ne; q++) for (const f of [1, -1]) P.lines.push({ o: f * q * lane, w: wl, pat: o.tun && R.kd.some(k => k) ? 's' : pat, col: 0, k: 'l', f: 0 });
        if (o.multi === 'd') { const d = (o.gap + wl) / 2 * m; P.lines.push({ o: d, w: wl, pat: 's', col: cc, k: 'c', f: 0 }, { o: -d, w: wl, pat: 's', col: cc, k: 'c', f: 0 }); } else P.lines.push({ o: 0, w: wl, pat: 's', col: cc, k: 'c', f: 0 }); }
      else { P.zone = { cc, town }; if (!town) r90Sight(M, R); } } }
  else { const sh = Math.max(0.5 * m, wm - Math.max(1, Math.floor((wm - (mw || cls === 'trunk' ? 1.5 : 0.6) * m) / lw + 0.3)) * lw), nlan = Math.max(1, Math.round((wm - sh) / lw)), lane = (wm - sh) / nlan;
    const right = (o.side === 'L' ? -1 : 1) * R.ow, sR = sh * (mw || cls === 'trunk' ? 0.75 : 0.5), sL = sh - sR, xR = right * (R.hw - sR), xL = -right * (R.hw - sL); P.nl = nlan;
    if (edgesOn || mw) { P.el = true; P.lines.push({ o: xR, w: eW, pat: mw ? o.eM : o.eR, col: ec, k: 'e', f: right }, { o: xL, w: wl, pat: 's', col: mc, k: 'e', f: -right }); }
    for (let q = 1; q < nlan; q++) P.lines.push({ o: xL + (xR - xL) * q / nlan, w: wl, pat: o.tun && R.kd.some(k => k) ? 's' : mw ? o.dM : town ? o.dT : o.dL, col: 0, k: 'l', f: 0 }); }
}
// (where the road ahead can be seen far enough to pass: the passing sight distance for its class's usual speed - MUTCD
// 2009 table 3B-1 - clear of its own bends (a car's width beyond its edge) and crests (eyes and the car ahead 1.08 m up))
function r90Sight(M, R) {
  const n = R.np, m = M.F.m, V = { trunk: 100, primary: 90, secondary: 80, tertiary: 70 }[R.cls] || 70, mph = V / 1.609, T = [[25, 450], [30, 500], [35, 550], [40, 600], [45, 700], [50, 800], [55, 900], [60, 1000], [65, 1100], [70, 1200]];
  let ft = 1200; for (let i = 0; i < T.length; i++) { if (mph <= T[i][0]) { ft = i ? T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (mph - T[i - 1][0]) / 5 : T[0][1]; break; } }
  const psd = ft * 0.3048 * m, lat = R.hw + 1.5 * m, pF = new Uint8Array(n).fill(1), pB = new Uint8Array(n).fill(1);
  const clear = (k, j) => { const ax = R.x[k], az = R.z[k], bx = R.x[j], bz = R.z[j], ex = bx - ax, ez = bz - az, L = Math.hypot(ex, ez) || 1e-6, ya = R.h[k] + 1.08, yb = R.h[j] + 1.08, lo = Math.min(k, j), hi = Math.max(k, j);
    for (let i = lo + 1; i < hi; i++) { const wx = R.x[i] - ax, wz = R.z[i] - az; if (Math.abs(wx * ez - wz * ex) / L > lat) return false; const tt = clamp((wx * ex + wz * ez) / (L * L), 0, 1); if (R.h[i] + 0.1 > ya + (yb - ya) * tt) return false; } return true; };
  for (let k = 0; k < n; k++) { for (let j = k + 1; j < n && R.s[j] - R.s[k] <= psd; j++) if (!clear(k, j)) { pF[k] = 0; break; } for (let j = k - 1; j >= 0 && R.s[k] - R.s[j] <= psd; j--) if (!clear(k, j)) { pB[k] = 0; break; } }
  // (a stretch where passing would be allowed for less than 60 m: not allowed)
  for (const A of [pF, pB]) { let i = 0; while (i < n) { if (!A[i]) { i++; continue; } let j = i; while (j + 1 < n && A[j + 1]) j++; if (R.s[j] - R.s[i] < 60 * m && (i > 0 || j < n - 1)) for (let q = i; q <= j; q++) A[q] = 0; i = j + 1; } }
  R.p90.pF = pF; R.p90.pB = pB;
}

// ---- a junction: its arms (each road leaving it, by angle), the curb returns or rounded corners between them, how its
// traffic is controlled, its crossings and stop lines ----
const R90RAD = { residential: 5.5, living_street: 5, unclassified: 6, service: 3, tertiary: 6.5, secondary: 7, primary: 7.5, trunk: 8, motorway: 8, track: 4, pedestrian: 3, unknown: 5 };
function r90Avail(R, s, dir) { // (how far the road runs from s that way before its end or its next junction)
  let lim = dir > 0 ? R.s[R.np - 1] - s : s - R.s[0]; for (const q of R.p90.js || []) { const d = (q - s) * dir; if (d > 0.5 && d < lim) lim = d; } return lim; }
function r90Junction(M, J) {
  const F = M.F, m = F.m, o = M.rg, arms = [];
  for (const [ri, s, end] of J.at) { const R = M.roads[ri]; if (!R || R.np < 2 || !R.p90) continue;
    for (const dir of end === 0 ? [1] : end === 1 ? [-1] : [1, -1]) { const avail = r90Avail(R, s, dir), L = clamp(avail * 0.5, 2 * m, 10 * m), q = r90At(R, s + dir * L); let dx = q.x - J.x, dz = q.z - J.z; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
      const k0 = nearIdx(R, s), kk = dir > 0 ? Math.min(k0, R.np - 2) : Math.max(0, Math.min(k0, R.np - 1) - 1);
      arms.push({ R, s, dir, dx, dz, th: Math.atan2(dz, dx), hw: R.hw, avail, st: R.kd[kk], cutP: 0, cutN: 0, cl: 0, zeb: null, zebM: null, stop: null, sig: false, inc: R.ow === 0 || R.ow === -dir, grp: 0, J }); } }
  arms.sort((a, b) => a.th - b.th); J.arms = arms; J.corners = []; J.ext = J.R; const n = arms.length; if (n < 2) return;
  { const W = arms.filter(a => !a.st).sort((a, b) => b.R.hw - a.R.hw || a.R.rank - b.R.rank)[0]; if (W) J.uvA = { R: W.R, s: W.s, dir: W.dir, dx: W.dx, dz: W.dz, nx: -W.dir * W.dz, nz: W.dir * W.dx }; }
  const swAt = (A, sideArm) => { const f = sideArm * A.dir; return r90SwW(A.R, A.s + A.dir * Math.min(A.avail, 12 * m), f); };
  for (let i = 0; i < n; i++) { const A = arms[i], B = arms[(i + 1) % n]; let ph = B.th - A.th; if (i === n - 1) ph += 2 * Math.PI; if (n === 2 && i === 1 && ph > Math.PI) continue;
    if (ph < 15 * D2R) { A.cutP = Math.max(A.cutP, J.R); B.cutN = Math.max(B.cutN, J.R); continue; } if (ph > 150 * D2R) continue;
    // (the two edges that face each other: A's right-hand one turned towards B, B's left-hand one; where they meet, P)
    const nAx = -A.dz, nAz = A.dx, nBx = -B.dz, nBz = B.dx, rx = -nBx * B.hw - nAx * A.hw, rz = -nBz * B.hw - nAz * A.hw, det = -(A.dx * B.dz - A.dz * B.dx);
    if (Math.abs(det) < 1e-6) continue; const t = (-rx * B.dz + B.dx * rz) / det, u = (A.dx * rz - A.dz * rx) / det, Px = J.x + nAx * A.hw + A.dx * t, Pz = J.z + nAz * A.hw + A.dz * t;
    const both = A.R.surf === 0 && B.R.surf === 0 && !A.st && !B.st, swA = A.R.p90.urb ? swAt(A, 1) : 0, swB = B.R.p90.urb ? swAt(B, -1) : 0, urb = swA > 0.5 * m && swB > 0.5 * m;
    const minor = c => /^(service|track|pedestrian)$/.test(c), big = A.R.rank <= 4.6 || B.R.rank <= 4.6;
    const town = urb || (A.R.p90.urb && B.R.p90.urb); let r = (town ? Math.max(R90RAD[A.R.cls.replace('_link', '')] || 5, R90RAD[B.R.cls.replace('_link', '')] || 5) * (urb ? 1 : 0.6) : big ? 12 : 6) * m; if (minor(A.R.cls) || minor(B.R.cls)) r = Math.min(r, (urb ? 3 : 4) * m);
    const tn = Math.tan(ph / 2); if (ph < 50 * D2R) r = Math.min(r, Math.max(0, 9 * m - Math.max(t, u)) * tn);
    let C = null;
    if (both && r >= 0.8 * m) for (const fr of [1, 0.5, 0.25]) { const rc = r * fr; if (rc < 0.8 * m) break; const e = rc / tn; if (t + e > A.avail - 1 * m || u + e > B.avail - 1 * m || e > 30 * m || t < -2 * m || u < -2 * m) continue;
      const bx = A.dx + B.dx, bz = A.dz + B.dz, bl = Math.hypot(bx, bz) || 1, Ox = Px + bx / bl * rc / Math.sin(ph / 2), Oz = Pz + bz / bl * rc / Math.sin(ph / 2), TAx = Px + A.dx * e, TAz = Pz + A.dz * e, TBx = Px + B.dx * e, TBz = Pz + B.dz * e;
      const a0 = Math.atan2(TAz - Oz, TAx - Ox); let da = Math.atan2(TBz - Oz, TBx - Ox) - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
      const N = Math.max(3, Math.ceil(Math.abs(da) * rc / (1.6 * m))), arc = []; for (let q = 0; q <= N; q++) { const a = a0 + da * q / N; arc.push([Ox + Math.cos(a) * rc, Oz + Math.sin(a) * rc]); }
      C = { A, B, ph, P: [Px, Pz], TA: [TAx, TAz], TB: [TBx, TBz], O: [Ox, Oz], r: rc, a0, da, arc, urb, sw: urb ? Math.min(swA, swB) : 0, tA: t + e, tB: u + e }; break; }
    if (C) { J.corners.push(C); A.cutP = Math.max(A.cutP, C.tA); B.cutN = Math.max(B.cutN, C.tB); J.ext = Math.max(J.ext, Math.hypot(C.TA[0] - J.x, C.TA[1] - J.z) + C.sw, Math.hypot(C.TB[0] - J.x, C.TB[1] - J.z) + C.sw, Math.hypot(C.P[0] - J.x, C.P[1] - J.z) + C.sw); }
    else { A.cutP = Math.max(A.cutP, Math.max(0, t)); B.cutN = Math.max(B.cutN, Math.max(0, u)); } }
  for (const A of arms) A.cl = Math.max(A.cutP, A.cutN, J.R - 0.3 * m);
  // (its control: signals where the map has one near it - or where three arms or more are main roads, in a town; else a
  // stop or give-way sign on each arm of a lesser road than the junction's main one; none where a motorway meets it)
  const top = Math.min(...arms.map(a => a.R.link ? 4.8 : a.R.rank)), majN = arms.filter(a => !a.R.link && a.R.rank <= 4.6).length, mot = arms.some(a => a.R.cls === 'motorway'), J0 = J;
  J0.urb = arms.some(a => a.R.p90.urb); J0.sig = false; if (mot || n < 3 || arms.every(a => a.st)) return;
  const Rsig = Math.max(...arms.map(a => a.hw)) + 25 * m; let mapped = false; for (const q of M.inf.sig) if (Math.hypot(q.x - J.x, q.z - J.z) < Rsig) { mapped = true; break; }
  J0.sig = mapped || (J0.urb && majN >= 3 && !M.inf.sig.length);
  const inc = arms.filter(a => a.inc && !a.st && !/^(service|track|pedestrian)$/.test(a.R.cls));
  if (J0.sig) { const ax = inc.length ? inc[0].th : 0; for (const a of inc) { a.sig = true; let d = Math.abs(((a.th - ax) % Math.PI + Math.PI) % Math.PI); a.grp = d < Math.PI / 4 || d > 3 * Math.PI / 4 ? 0 : 1; } }
  else { const kind = o.stopC ? 's' : 'g';
    for (const a of inc) { const rk = a.R.link ? 4.8 : a.R.rank; if (rk > top + 0.6) a.stop = { kind }; }
    if (top >= 4.9 && o.stopC) { // (a junction of minor roads: the stem of a T, or every arm of half the crossroads (all-way stops, in America))
      const straight = (a, b) => Math.abs(Math.abs(a.th - b.th) - Math.PI) < 30 * D2R;
      if (n === 3) { for (const a of inc) { const o2 = arms.filter(b => b !== a); if (o2.length === 2 && straight(o2[0], o2[1])) a.stop = { kind: 's' }; } }
      else if (n === 4 && o.g === 'us' && hashU(Math.round(J.x), Math.round(J.z), 90) < 0.5) for (const a of inc) a.stop = { kind: 's' }; } }
  // (the map's own stop and give-way signs: on the arm they stand on)
  for (const [lst, kind] of [[M.inf.stop, 's'], [M.inf.gw, 'g']]) for (const q of lst) { const d = Math.hypot(q.x - J.x, q.z - J.z); if (d > J.R + 30 * m) continue; let best = null, bd = 1e9;
    for (const a of inc) { const px = q.x - J.x, pz = q.z - J.z, al = px * a.dx + pz * a.dz, ac = Math.abs(px * -a.dz + pz * a.dx); if (al < -2 * m || ac > a.hw + 6 * m) continue; if (ac + Math.max(0, -al) < bd) { bd = ac + Math.max(0, -al); best = a; } }
    if (best && !best.sig) best.stop = { kind }; else if (!best && d < J.R + 3 * m) for (const a of inc) if (!a.sig && (a.R.link ? 4.8 : a.R.rank) > top + 0.6) a.stop = { kind }; }
}
// (the crossings: where the map has them, matched to the road they cross; else, in a town, one on each arm of a junction
// with a curb return on both its sides, 0.5 m out beyond them, 3 m wide; the stop line a metre before it, on the half of
// the road coming in)
function r90Crossings(M) {
  const F = M.F, m = F.m, o = M.rg, mappedMode = M.inf.cross.length >= 10, ZW = 3 * m;
  for (const q of M.inf.cross) { const t = q.t || {}; if (t.crossing === 'unmarked' || t.crossing === 'no' || t['crossing:markings'] === 'no' || t.crossing === 'informal') continue;
    const A = nearRoads(M, q.x, q.z); if (!A) continue; let best = null, bd = 1e9;
    for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k] || !R.p90 || R.cls === 'motorway' || R.surf) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, tt = clamp(((q.x - ax) * ex + (q.z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * tt - q.x, az + ez * tt - q.z); if (d < R.hw + 1.5 * m && d < bd) { bd = d; best = [R, R.s[k] + tt * Math.sqrt(L2)]; } }
    if (!best) continue; const [R, s] = best; let arm = null;
    for (const a of R.p90.arms) { const d = (s - a.s) * a.dir; if (d > 0 && d < 30 * m && (!arm || d < (s - arm.s) * arm.dir)) arm = a; }
    if (arm) { const d = (s - arm.s) * arm.dir; if (arm.zebM === null || Math.abs(d - Math.max(arm.cutP, arm.cutN)) < Math.abs(arm.zebM - Math.max(arm.cutP, arm.cutN))) arm.zebM = d; }
    else if (!R.p90.xw.some(v => Math.abs(v - s) < 6 * m)) R.p90.xw.push(s); }
  for (const J of M.jun) for (const a of J.arms || []) { const R = a.R; if (a.st || R.surf || /^(motorway|trunk|service|track|pedestrian)$/.test(R.cls) || R.link || R.hw < 2 * m) { a.zeb = null; continue; }
    const c0 = Math.max(a.cutP, a.cutN) + 0.5 * m; let d0 = null;
    if (mappedMode) { if (a.zebM !== null) d0 = Math.abs(a.zebM - ZW / 2 - c0) < 6 * m ? c0 : Math.max(c0, a.zebM - ZW / 2); }
    else if (J.urb && R.p90.urb && a.cutP > 0 && a.cutN > 0 && J.arms.length >= 3) d0 = c0;
    if (d0 !== null && d0 + ZW < a.avail - 2 * m) a.zeb = [d0, d0 + ZW];
    if (a.inc && (a.sig || a.stop)) { const ds = (a.zeb ? a.zeb[1] + 1.0 * m : Math.max(a.cutP, a.cutN) + 0.6 * m); if (ds < a.avail - 1 * m) { a.ds = ds; a.cl = Math.max(a.cl, ds + 0.25 * m); } }
    if (a.zeb) a.cl = Math.max(a.cl, a.zeb[1] + 0.3 * m);
    if (a.zeb) R.p90.zs.push(a.dir > 0 ? [a.s + a.zeb[0], a.s + a.zeb[1]] : [a.s - a.zeb[1], a.s - a.zeb[0]]); }
  for (const R of M.roads) if (R.p90) for (const s of R.p90.xw) R.p90.zs.push([s - ZW / 2, s + ZW / 2]);
}
// (a junction's asphalt laid as its widest road's runs through it: across that road as its ribbon has it (0 to 1 edge to
// edge), along it by its own distance, 14 m a repeat - the road's texture going on through the junction unbroken)
function r90JUV(M, J, x, z) { const A = J.uvA; if (!A) return null; const dx = x - J.x, dz = z - J.z, m = M.F.m; return [0.5 + (dx * A.nx + dz * A.nz) / (2 * A.R.hw), (A.s + A.dir * (dx * A.dx + dz * A.dz)) / (14 * m)]; }
// (a road's line on side f (1 its right-hand edge's, -1 its left's, 0 its middle's) at s: left out within a junction -
// to the corner's tangent, the crossing, the stop line)
function r90Cut(R, s, f) { for (const A of R.p90.arms) { const d = (s - A.s) * A.dir; if (d < -0.05) continue; const sd = f * A.dir, lim = sd > 0 ? A.cutP : sd < 0 ? A.cutN : A.cl; if (d < lim) return true; } return false; }
// (two roads' ends meeting at a bend: a junction too, so the land between them is laid as at one)
function r90Bend(roads, C) { if (C.n !== 2 || C.at.length !== 2) return false; const dir = (ri, s, e) => { const R = roads[ri]; if (!R || R.np < 2) return null; const k = e === 1 ? R.np - 1 : 0, j = e === 1 ? Math.max(0, R.np - 3) : Math.min(R.np - 1, 2), dx = R.x[j] - R.x[k], dz = R.z[j] - R.z[k], L = Math.hypot(dx, dz) || 1; return [dx / L, dz / L]; };
  const a = dir(...C.at[0]), b = dir(...C.at[1]); if (!a || !b || C.at[0][2] < 0 || C.at[1][2] < 0) return false; return a[0] * b[0] + a[1] * b[1] > -Math.cos(25 * D2R); }

// ---- all of a square's road model's own parts (after its heights): see buildRoadModel ----
async function r90Prep(M) {
  const F = M.F; M.r90 = true; M.cc = await r90Cc(F).catch(() => r90CcBox(F.lat, (F.MX0 + F.S / 2) / RE / D2R)); M.rg = r90Rules(M.cc);
  [M.bld, M.inf] = await Promise.all([r90Bld(M).catch(() => null), r90Infra(M).catch(() => ({ lines: [], sig: [], stop: [], gw: [], cross: [], lamp: [], bus: [], boll: [], hyd: [], bench: [], bin: [], pole: [], tower: [] }))]);
  M.town = !!M.bld && M.bld.nb > 350; // (a town's square, as buildTile has it)
  for (const R of M.roads) R.p90 = null; for (const R of M.roads) r90Road(M, R);
  for (const J of M.jun) for (const [ri, s] of J.at) { const R = M.roads[ri]; if (R && R.p90) (R.p90.js || (R.p90.js = [])).push(s); }
  for (const J of M.jun) { r90Junction(M, J); for (const a of J.arms || []) a.R.p90.arms.push(a); }
  r90Crossings(M);
}

// ---- a square's own parts, drawn: see buildTile ----
const r90Crown = (R, m) => R.ow || R.hw < 2.2 * m ? 0 : 0.015 * R.hw;
// (the road's surface at a place lat across it, as its ribbon has it: flat across a junction, its crown easing in beyond)
function r90SurfY(M, R, k, t, x, z, lat) { const m = M.F.m; let y = roadY(M, R, k, t, x, z) + 0.03; if (R.kd[k]) return y; const cr = r90Crown(R, m); if (!cr) return y; const J = junAt(M, x, z); return y + cr * Math.max(0, 1 - Math.abs(lat) / R.hw) * (J ? smooth(0, 10 * m, J.d) : 1); }
// (a quad of paint: four points [x, y, z], turned up)
function r90Quad(cm, p) { const mk = cm.at(p[0][0], p[0][2]), I = p.map(q => mk.v(q[0], q[1], q[2], 0, 1, 0)); if (faceUp(p[0][0], p[0][2], p[1][0], p[1][2], p[2][0], p[2][2])) { mk.t(I[0], I[1], I[2]); mk.t(I[1], I[3], I[2]); } else { mk.t(I[0], I[2], I[1]); mk.t(I[1], I[2], I[3]); } }
// The lines of a road (in place of buildTile's own): the country's patterns, phased along the road; the middle line by
// where the road ahead can be seen far enough to pass; each left out where a junction's corner, crossing or stop line is
function r90Paint(M, R, nx, nz, mark, mky, inSq) {
  const P = R.p90; if (!P || (!P.lines.length && !P.zone && !P.xw.length)) return; const n = R.np, m = M.F.m, o = M.rg;
  const piece = (cm, k, ta, tb, off, wd) => { const pts = [];
    for (const t of [ta, tb]) { const x0 = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z0 = R.z[k] + (R.z[k + 1] - R.z[k]) * t, mx = nx[k] + (nx[k + 1] - nx[k]) * t, mz = nz[k] + (nz[k + 1] - nz[k]) * t;
      for (const sg of [-1, 1]) { const oo = off + sg * wd * m / 2, x = x0 + mx * oo, z = z0 + mz * oo; pts.push([x, r90SurfY(M, R, k, t, x, z, oo) + 0.015, z]); } }
    if (inSq((pts[0][0] + pts[3][0]) / 2, (pts[0][2] + pts[3][2]) / 2, 0)) r90Quad(cm, pts); };
  const run = (cm, off, wd, pat, f, sel) => { const cm0 = () => cm; for (let k = 0; k + 1 < n; k++) { const sa = R.s[k], sb = R.s[k + 1]; if (sb - sa < 1e-4) continue; if (sel && !sel(k)) continue; const pieces = [];
      if (pat === 's' || !pat) { // (a solid line: the stretch whole where no junction's cut falls in it, else in pieces of a metre)
        const c0 = r90Cut(R, sa + 0.01, f), c1 = r90Cut(R, sb - 0.01, f), cm = r90Cut(R, (sa + sb) / 2, f);
        if (c0 === c1 && c1 === cm) { if (!c0) piece(cm0(k), k, 0, 1, off, wd); continue; }
        if (c0 !== c1) { let lo = 0, hi = 1; for (let it = 0; it < 8; it++) { const mid = (lo + hi) / 2; if (r90Cut(R, sa + (sb - sa) * mid, f) === c0) lo = mid; else hi = mid; } if (!c0) piece(cm0(k), k, 0, lo, off, wd); else piece(cm0(k), k, hi, 1, off, wd); continue; } const nn = Math.max(1, Math.ceil((sb - sa) / m)); for (let q = 0; q < nn; q++) pieces.push([q / nn, (q + 1) / nn]); }
      else { const per = (pat[0] + pat[1]) * m; for (let s = Math.floor(sa / per) * per; s < sb; s += per) { const a = Math.max(sa, s), b = Math.min(sb, s + pat[0] * m); if (b > a + 0.02 * m) pieces.push([(a - sa) / (sb - sa), (b - sa) / (sb - sa)]); } }
      for (const [ta, tb] of pieces) { if (r90Cut(R, sa + (sb - sa) * (ta + tb) / 2, f)) continue; piece(cm, k, ta, tb, off, wd); } } };
  for (const L of P.lines) run(L.col ? mky : mark, L.o, L.w, L.pat, L.k === 'e' ? L.f : 0);
  if (P.zone) { const cc = P.zone.cc, wl = o.wl, d2 = (o.gap + wl) / 2 * m, fw = o.side === 'L' ? -1 : 1, dash = P.zone.town ? o.dT : o.dR, pF = P.pF, pB = P.pB, C = cc ? mky : mark;
    const ok = (A, k) => !A || A[k] === 1, both = k => ok(pF, k) && ok(pB, k), none = k => !ok(pF, k) && !ok(pB, k), onlyB = k => !ok(pF, k) && ok(pB, k), onlyF = k => ok(pF, k) && !ok(pB, k);
    // (within 100 m before a stretch where passing is not allowed, either way: the country's warning line)
    const near = new Uint8Array(n); if (o.warn && pF) for (let k = 0; k < n; k++) { for (let j = k + 1; j < n && R.s[j] - R.s[k] <= 100 * m; j++) if (!pF[j]) { near[k] = 1; break; } if (!near[k]) for (let j = k - 1; j >= 0 && R.s[k] - R.s[j] <= 100 * m; j--) if (!pB[j]) { near[k] = 1; break; } }
    if (o.jp) { run(mark, 0, wl, R.wm >= 6 ? 's' : dash, 0, both); run(mky, 0, wl, 's', 0, k => !both(k)); } // (Japan: white, solid where its lanes are 3 m or more; yellow where passing is not allowed)
    else if (o.npc) { run(mark, 0, wl, dash, 0); run(mky, fw * 2 * d2, wl, 's', 0, k => !ok(pF, k)); run(mky, -fw * 2 * d2, wl, 's', 0, k => !ok(pB, k)); } // (New Zealand: a yellow no-passing line beside the white)
    else { run(C, 0, wl, dash, 0, k => both(k) && !near[k]); if (o.warn) run(C, 0, wl, o.warn, 0, k => both(k) && near[k]);
      if (o.both === 'd') { run(C, d2, wl, 's', 0, none); run(C, -d2, wl, 's', 0, none); } else run(C, 0, wl, 's', 0, none);
      run(C, fw * d2, wl, 's', 0, onlyB); run(C, -fw * d2, wl, dash, 0, onlyB); run(C, -fw * d2, wl, 's', 0, onlyF); run(C, fw * d2, wl, dash, 0, onlyF); } }
  for (const s of P.xw) r90Zebra(M, R, s, mark, inSq);
}
// (a zebra crossing centred s along R: bars half a metre wide, half a metre apart, 3 m long)
function r90Zebra(M, R, s, mark, inSq) {
  const m = M.F.m, q = r90At(R, s); if (R.kd[q.k] || !inSq(q.x, q.z, 0)) return; const half = R.hw - 0.3 * m, nb = Math.max(1, Math.floor((2 * half + 0.5 * m) / m)), l0 = -(nb - 1) * m / 2;
  for (let b = 0; b < nb; b++) { const lc = l0 + b * m, p = []; for (const al of [-1.5, 1.5]) for (const ac of [-0.25, 0.25]) { const l = lc + ac * m, x = q.x + q.dx * al * m + q.nx * l, z = q.z + q.dz * al * m + q.nz * l, Q = r90At(R, s + al * m); p.push([x, r90SurfY(M, R, Q.k, Q.t, x, z, l) + 0.015, z]); } r90Quad(mark, p); }
}
// (a stop line - or a give-way line, broken - across the half of an arm coming in, a.ds from the junction)
function r90StopLine(M, a, o, mark, inSq) {
  const R = a.R, m = M.F.m, s0 = a.s + a.dir * a.ds, q = r90At(R, s0 + a.dir * 0.22 * m); if (!inSq(q.x, q.z, 0)) return;
  const fin = (o.side === 'L' ? 1 : -1) * a.dir, l0 = R.ow ? -(R.hw - 0.25 * m) : (fin > 0 ? 0.1 * m : -(R.hw - 0.25 * m)), l1 = R.ow ? R.hw - 0.25 * m : (fin > 0 ? R.hw - 0.25 * m : -0.1 * m), gw = a.stop && a.stop.kind === 'g', dep = (gw ? 0.3 : 0.45) * m;
  const bar = (la, lb) => { const p = []; for (const al of [0, 1]) for (const l of [la, lb]) { const ss = s0 + a.dir * al * dep, Q = r90At(R, ss), x = Q.x + Q.nx * l, z = Q.z + Q.nz * l; p.push([x, r90SurfY(M, R, Q.k, Q.t, x, z, l) + 0.015, z]); } r90Quad(mark, p); };
  if (!gw) bar(l0, l1); else for (let l = l0; l < l1 - 0.2 * m; l += 0.75 * m) bar(l, Math.min(l1, l + 0.5 * m));
}
// The junctions: the rounded corners' asphalt, their edge lines along the arc; in a town the curb returns - a corner of
// sidewalk round each arc - the crossings and stop lines on their arms
function r90Junctions(M, keepTri, mark, mky, st, physTri, inSq) {
  const m = M.F.m, o = M.rg;
  for (const J of M.jun) { if (!J.arms || !inSq(J.x, J.z, J.ext + 6 * m)) continue; const yJ = (x, z) => M.Sat(x, z) + 0.03, uvR = 2 * J.R, V = (x, z, dy) => { const uv = r90JUV(M, J, x, z) || [0.5 + (x - J.x) / uvR, 0.5 + (z - J.z) / uvR]; return [x, yJ(x, z) + (dy || 0), z, 0, 1, 0, uv[0], uv[1]]; };
    for (const C of J.corners) { const Pv = V(C.P[0], C.P[1]), key = q => 3e9 + Math.round(C.P[0] * 8) * 4096 + Math.round(C.P[1] * 8) * 64 + q;
      for (let q = 0; q + 1 < C.arc.length; q++) { const A = V(C.arc[q][0], C.arc[q][1]), B = V(C.arc[q + 1][0], C.arc[q + 1][1]); if (faceUp(Pv[0], Pv[2], A[0], A[2], B[0], B[2])) keepTri(Pv, A, B, 3, 0, 4095, key(0), key(q + 1), key(q + 2)); else keepTri(Pv, B, A, 3, 0, 4095, key(0), key(q + 2), key(q + 1)); }
      // (the edge line round the arc, where both roads have one on these sides)
      const eA = C.A.R.p90.lines.find(L => L.k === 'e' && L.f === C.A.dir), eB = C.B.R.p90.lines.find(L => L.k === 'e' && L.f === -C.B.dir);
      if (eA && eB && !C.urb) { const sh = ((C.A.hw - Math.abs(eA.o)) + (C.B.hw - Math.abs(eB.o))) / 2, rl = C.r + sh, wd = eA.w * m, N = C.arc.length - 1, cm = eA.col ? mky : mark;
        for (let q = 0; q < N; q++) { const p = []; for (const a of [C.a0 + C.da * q / N, C.a0 + C.da * (q + 1) / N]) for (const r of [rl - wd / 2, rl + wd / 2]) { const x = C.O[0] + Math.cos(a) * r, z = C.O[1] + Math.sin(a) * r; p.push([x, yJ(x, z) + 0.015, z]); } if (inSq(p[0][0], p[0][2], 0)) r90Quad(cm, p); } }
      if (C.urb) r90CornerWalk(M, C, yJ, st, physTri, inSq); }
    for (const a of J.arms) { if (a.zeb) r90Zebra(M, a.R, a.s + a.dir * (a.zeb[0] + a.zeb[1]) / 2, mark, inSq); if (a.ds && !a.st) r90StopLine(M, a, o, mark, inSq); } }
}
const R90CURB = [198, 196, 190], R90BACK = [150, 146, 138];
// (a curb return's own sidewalk: its curb along the arc, the slab back to the arc a sidewalk's width further in - or to the
// corner where the two sidewalks' backs meet, if the arc is tighter than that)
function r90CornerWalk(M, C, yJ, st, physTri, inSq) {
  const m = M.F.m, N = C.arc.length - 1, O = C.O, r = C.r, sw = C.sw, conc = r - sw > 0.3 * m, bx = C.A.dx + C.B.dx, bz = C.A.dz + C.B.dz, bl = Math.hypot(bx, bz) || 1, qd = sw / Math.sin(C.ph / 2), Q = [C.P[0] + bx / bl * qd, C.P[1] + bz / bl * qd];
  if (!inSq(C.P[0], C.P[1], 4 * m)) return; const mb = st.at(C.P[0], C.P[1]), sh = 0.92 + 0.12 * hashU(Math.round(O[0]), Math.round(O[1]), 91), col = [168 * sh | 0, 165 * sh | 0, 158 * sh | 0];
  const at = (q, rr) => { const a = C.a0 + C.da * q / N; return [O[0] + Math.cos(a) * rr, O[1] + Math.sin(a) * rr]; };
  for (let q = 0; q < N; q++) { const a0 = at(q, r), a1 = at(q + 1, r), b0 = at(q, r - 0.17 * m), b1 = at(q + 1, r - 0.17 * m), y = p => yJ(p[0], p[1]);
    // (the curb's face, its top)
    const nxf = Math.cos(C.a0 + C.da * (q + 0.5) / N), nzf = Math.sin(C.a0 + C.da * (q + 0.5) / N), f0 = mb.v(a0[0], y(a0) - 0.01, a0[1], nxf, 0, nzf, 0, 0, R90CURB), f1 = mb.v(a1[0], y(a1) - 0.01, a1[1], nxf, 0, nzf, 0.5, 0, R90CURB), f2 = mb.v(a1[0], y(a1) + 0.15, a1[1], nxf, 0, nzf, 0.5, 0.1, R90CURB), f3 = mb.v(a0[0], y(a0) + 0.15, a0[1], nxf, 0, nzf, 0, 0.1, R90CURB); mb.t(f0, f1, f2); mb.t(f0, f2, f3);
    const T = [[a0[0], y(a0) + 0.15, a0[1]], [a1[0], y(a1) + 0.15, a1[1]], [b1[0], y(b1) + 0.15, b1[1]], [b0[0], y(b0) + 0.15, b0[1]]];
    const top = (A, B, Cc, cl) => { const i = [A, B, Cc].map(p => mb.v(p[0], p[1], p[2], 0, 1, 0, p[0] / (2 * m), p[2] / (2 * m), cl)); if (faceUp(A[0], A[2], B[0], B[2], Cc[0], Cc[2])) { mb.t(i[0], i[1], i[2]); physTri(A, B, Cc, 0, 0, C.A.R.i); } else { mb.t(i[0], i[2], i[1]); physTri(A, Cc, B, 0, 0, C.A.R.i); } };
    top(T[0], T[1], T[2], R90CURB); top(T[0], T[2], T[3], R90CURB);
    { const c0 = at(q, r + 0.3 * m), c1 = at(q + 1, r + 0.3 * m), A0 = [c0[0], y(c0), c0[1]], A1 = [c1[0], y(c1), c1[1]]; if (faceUp(A0[0], A0[2], A1[0], A1[2], T[1][0], T[1][2])) { physTri(A0, A1, T[1], 0, 0, C.A.R.i); physTri(A0, T[1], T[0], 0, 0, C.A.R.i); } else { physTri(A0, T[1], A1, 0, 0, C.A.R.i); physTri(A0, T[0], T[1], 0, 0, C.A.R.i); } } // (the physics' ramp up the curb)
    // (the slab)
    const o0 = conc ? at(q, r - sw) : Q, o1 = conc ? at(q + 1, r - sw) : Q, S0 = [o0[0], y(o0) + 0.15 + 0.015 * sw, o0[1]], S1 = [o1[0], y(o1) + 0.15 + 0.015 * sw, o1[1]];
    top(T[3], T[2], S1, col); if (conc) top(T[3], S1, S0, col); }
}
// A street's sidewalk each side, as wide as r90Road found room for: curb (0.15 m, its face battered 2 cm, a 0.15 m top),
// the slab rising 1.5 % away from the road, its back falling to the land 1 in 2; cut at the junctions' corners and where it
// would be on a bridge or in a tunnel; let down to the road at each crossing (flared 0.6 m); its ends closed
function r90Walks(M, R, nx, nz, st, physTri, inSq, jmb) {
  const P = R.p90; if (!P || !P.sw) return; const m = M.F.m, n = R.np, L0 = R.s[0], L1 = R.s[n - 1];
  for (const f of [1, -1]) { let rs = [[L0, L1]];
    const cut = (a, b) => { const o = []; for (const [p, q] of rs) { if (b <= p || a >= q) { o.push([p, q]); continue; } if (a > p) o.push([p, a]); if (b < q) o.push([b, q]); } rs = o; };
    for (const a of P.arms) { const side = f * a.dir, c = side > 0 ? a.cutP : a.cutN; if (c > 0) cut(Math.min(a.s, a.s + a.dir * c), Math.max(a.s, a.s + a.dir * c)); }
    for (let k = 0; k + 1 < n; k++) if (R.kd[k]) cut(R.s[k] - 0.5 * m, R.s[k + 1] + 0.5 * m);
    // (where too narrow: out)
    const S = P.sw.s, Wf = P.sw.w[f > 0 ? 0 : 1]; for (let i = 0; i < S.length; i++) if (Wf[i] < 0.9 * m) cut(i ? (S[i - 1] + S[i]) / 2 : L0, i + 1 < S.length ? (S[i] + S[i + 1]) / 2 : L1);
    for (const [a, b] of rs) { if (b - a < 3 * m) continue; const ss = [a]; for (let k = 0; k < n; k++) if (R.s[k] > a + 0.05 * m && R.s[k] < b - 0.05 * m) ss.push(R.s[k]);
      for (const [z0, z1] of P.zs) for (const v of [z0 - 0.6 * m, z0, z1, z1 + 0.6 * m]) if (v > a + 0.05 * m && v < b - 0.05 * m) ss.push(v); ss.push(b); ss.sort((p, q) => p - q);
      const rows = [];
      for (const s of ss) { const q = r90At(R, s), k = q.k, t = q.t, mx = (nx[k] + (nx[k + 1] - nx[k]) * t) * f, mz = (nz[k] + (nz[k + 1] - nz[k]) * t) * f, w = Math.max(0.9 * m, r90SwW(R, s, f));
        let hc = 0.15; for (const [z0, z1] of P.zs) { if (s >= z0 && s <= z1) hc = 0.02; else if (s > z0 - 0.6 * m && s < z0) hc = Math.min(hc, 0.02 + 0.13 * (z0 - s) / (0.6 * m)); else if (s > z1 && s < z1 + 0.6 * m) hc = Math.min(hc, 0.02 + 0.13 * (s - z1) / (0.6 * m)); }
        const ex = q.x + mx * R.hw, ez = q.z + mz * R.hw, yr = roadY(M, R, k, t, ex, ez) + 0.03, lat = [R.hw - 0.01 * m, R.hw + 0.02 * m, R.hw + 0.17 * m, R.hw + w, R.hw + w + 2 * (hc + 0.015 * w / m + 0.05) * m], ys = [yr - 0.012, yr + hc, yr + hc, yr + hc + 0.015 * (w / m - 0.17), yr - 0.06];
        const rl = R.hw - 0.3 * m, ry = roadY(M, R, k, t, q.x + mx * rl, q.z + mz * rl) + 0.03 + (R.kd[k] ? 0 : r90Crown(R, m) * 0.3 * m / R.hw); // (the physics' ramp up the curb: from 0.28 m inside the road's edge)
        rows.push({ s, p: lat.map((l, i) => [q.x + mx * l, ys[i], q.z + mz * l]), ramp: [q.x + mx * rl, ry, q.z + mz * rl], dx: q.dx, dz: q.dz, mx, mz }); }
      if (!inSq(rows[0].p[0][0], rows[0].p[0][2], 4 * m) && !inSq(rows[rows.length - 1].p[0][0], rows[rows.length - 1].p[0][2], 4 * m)) continue;
      // (a lane paved to its houses: the asphalt on, level with its edge, the road's texture folded on across (r90JUV's))
      if (P.flush && jmb) { const mb = jmb.at(rows[0].p[0][0], rows[0].p[0][2]), vs = rows.map(A => { const y0 = A.p[0][1] + 0.012, w = A.p[3], wx = w[0], wz = w[2], lat = Math.hypot(wx - A.p[0][0], wz - A.p[0][2]) + R.hw; return [mb.v(A.p[0][0], y0, A.p[0][2], 0, 1, 0, 0.5 + f * 0.5, A.s / (14 * m)), mb.v(wx, y0 - 0.004, wz, 0, 1, 0, 0.5 + f * lat / (2 * R.hw), A.s / (14 * m))]; });
        for (let i = 0; i + 1 < rows.length; i++) { const A = rows[i], B = rows[i + 1], a0 = [A.p[0][0], A.p[0][1] + 0.012, A.p[0][2]], a1 = [A.p[3][0], A.p[0][1] + 0.008, A.p[3][2]], b0 = [B.p[0][0], B.p[0][1] + 0.012, B.p[0][2]], b1 = [B.p[3][0], B.p[0][1] + 0.008, B.p[3][2]], I = vs[i], J = vs[i + 1];
          if (faceUp(a0[0], a0[2], a1[0], a1[2], b1[0], b1[2])) { mb.t(I[0], I[1], J[1]); mb.t(I[0], J[1], J[0]); if (inSq((a0[0] + b1[0]) / 2, (a0[2] + b1[2]) / 2, 0)) { physTri(a0, a1, b1, 0, 0, R.i); physTri(a0, b1, b0, 0, 0, R.i); } }
          else { mb.t(I[0], J[1], I[1]); mb.t(I[0], J[0], J[1]); if (inSq((a0[0] + b1[0]) / 2, (a0[2] + b1[2]) / 2, 0)) { physTri(a0, b1, a1, 0, 0, R.i); physTri(a0, b0, b1, 0, 0, R.i); } } }
        continue; }
      // (fewer rows where it runs straight and even: a row kept where it turns, its curb changes, its heights would part
      // from the road's by more than 2 cm, or 30 m on)
      const keep = [rows[0]]; for (let i = 1; i < rows.length - 1; i++) { const A = keep[keep.length - 1], B = rows[i + 1], C = rows[i], turn = Math.abs(A.dx * B.dz - A.dz * B.dx) > 0.035, curb = Math.abs(C.p[1][1] - C.p[0][1] - (A.p[1][1] - A.p[0][1])) > 0.005 || Math.abs(B.p[1][1] - B.p[0][1] - (C.p[1][1] - C.p[0][1])) > 0.005;
        let dev = 0; const L = B.s - A.s || 1; for (let j = rows.indexOf(A) + 1; j <= i + 1 && j < rows.length; j++) { const t = (rows[j].s - A.s) / L; dev = Math.max(dev, Math.abs(rows[j].p[0][1] - (A.p[0][1] + (B.p[0][1] - A.p[0][1]) * t))); }
        if (turn || curb || dev > 0.02 || B.s - A.s > 30 * m) keep.push(C); }
      keep.push(rows[rows.length - 1]);
      const mb = st.at(rows[0].p[0][0], rows[0].p[0][2]), sh = 0.92 + 0.12 * hashU(R.i, f, 92), col = [168 * sh | 0, 165 * sh | 0, 158 * sh | 0];
      // (each row: the curb's face (two points, facing the road), the top - curb and slab - (three, up), the back (two))
      const vs = keep.map(A => { const p = A.p, u = A.s / (2 * m), fn = [-A.mx, 0, -A.mz], bn = [A.mx * 0.45, 0.9, A.mz * 0.45];
        return [mb.v(p[0][0], p[0][1], p[0][2], fn[0], 0, fn[2], u, 0, R90CURB), mb.v(p[1][0], p[1][1], p[1][2], fn[0], 0, fn[2], u, 0.06, R90CURB), mb.v(p[1][0], p[1][1], p[1][2], 0, 1, 0, u, 0.1, R90CURB), mb.v(p[2][0], p[2][1], p[2][2], 0, 1, 0, u, 0.16, col), mb.v(p[3][0], p[3][1], p[3][2], 0, 1, 0, u, 1.1, col), mb.v(p[3][0], p[3][1], p[3][2], bn[0], bn[1], bn[2], u, 1.1, R90BACK), mb.v(p[4][0], p[4][1], p[4][2], bn[0], bn[1], bn[2], u, 1.3, R90BACK)]; });
      for (let i = 0; i + 1 < keep.length; i++) { const A = keep[i], B = keep[i + 1], I = vs[i], J = vs[i + 1], up = faceUp(A.p[1][0], A.p[1][2], A.p[3][0], A.p[3][2], B.p[3][0], B.p[3][2]);
        const gi = r90SwGap(R, (A.s + B.s) / 2, f), back = !(gi - r90SwW(R, (A.s + B.s) / 2, f) < 0.6 * m);
        for (const [a, b] of back ? [[0, 1], [2, 3], [3, 4], [5, 6]] : [[0, 1], [2, 3], [3, 4]]) { if (up) { mb.t(I[a], I[b], J[b]); mb.t(I[a], J[b], J[a]); } else { mb.t(I[a], J[b], I[b]); mb.t(I[a], J[a], J[b]); } }
        for (const [a, b] of [[-1, 1], [1, 2], [2, 3]]) { const a0 = a < 0 ? A.ramp : A.p[a], a1 = A.p[b], b0 = a < 0 ? B.ramp : B.p[a], b1 = B.p[b]; if (!inSq((a0[0] + b1[0]) / 2, (a0[2] + b1[2]) / 2, 0)) continue; if (up) { physTri(a0, a1, b1, 0, 0, R.i); physTri(a0, b1, b0, 0, 0, R.i); } else { physTri(a0, b1, a1, 0, 0, R.i); physTri(a0, b0, b1, 0, 0, R.i); } } }
      // (its ends: the profile closed down to the road)
      for (const [E, sg] of [[keep[0], -1], [keep[keep.length - 1], 1]]) { const p = E.p, base = [p[3][0], p[0][1], p[3][2]], nn = [E.dx * sg, 0, E.dz * sg], I = [p[0], p[1], p[2], p[3], base].map(q => mb.v(q[0], q[1], q[2], nn[0], nn[1], nn[2], 0, 0, R90CURB)); mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); mb.t(I[0], I[3], I[4]); } } }
}

// ---- the props: boxes, posts and plates into one mesh per chunk (the page's atlas for the signs' faces - r90Atlas:
// 0 white, 1 STOP, 2 give way, 3 Japan's stop, 4 bus stop, 5 a delineator's face, 6 a wooden fence, 7 a railing, 9-11 the signs' backs), the signals'
// lamps (their phases in the page's shader), the wires as lines ----
function r90UV(cell, fu, fv) { const c = cell % 4, r = Math.floor(cell / 4); return [(c + 0.03 + 0.94 * fu) / 4, 1 - (r + 0.03 + 0.94 * (1 - fv)) / 4]; }
const R90WH = r90UV(0, 0.5, 0.5);
// (a box: its base's middle at (x, y, z), w across, h up, d deep along (fx, fz); faces' cells, if any: [front, back])
function r90Box(cm, x, y, z, fx, fz, w, h, d, col, cells, noTop) {
  const mb = cm.at(x, z), bx = -fz, bz = fx, hw = w / 2, hd = d / 2, P = (a, b, c) => [x + bx * a + fx * c, y + b, z + bz * a + fz * c];
  const face = (p, nrm, cell, flip) => { const uv = cell != null ? [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => r90UV(cell, flip ? 1 - q[0] : q[0], q[1])) : [R90WH, R90WH, R90WH, R90WH], cl = cell != null ? [255, 255, 255] : col, I = p.map((q, i) => mb.v(q[0], q[1], q[2], nrm[0], nrm[1], nrm[2], uv[i][0], uv[i][1], cl)); mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); };
  face([P(-hw, 0, hd), P(hw, 0, hd), P(hw, h, hd), P(-hw, h, hd)], [fx, 0, fz], cells && cells[0]); face([P(hw, 0, -hd), P(-hw, 0, -hd), P(-hw, h, -hd), P(hw, h, -hd)], [-fx, 0, -fz], cells && cells[1]);
  face([P(hw, 0, hd), P(hw, 0, -hd), P(hw, h, -hd), P(hw, h, hd)], [bx, 0, bz]); face([P(-hw, 0, -hd), P(-hw, 0, hd), P(-hw, h, hd), P(-hw, h, -hd)], [-bx, 0, -bz]);
  if (!noTop) face([P(-hw, h, hd), P(hw, h, hd), P(hw, h, -hd), P(-hw, h, -hd)], [0, 1, 0]);
}
// (a post: a tapering cylinder, sides 6, its top closed)
function r90Cyl(cm, x, y, z, r0, r1, h, col, sides) {
  const mb = cm.at(x, z), n = sides || 6, b = mb.nv; for (let q = 0; q <= n; q++) { const a = q / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); mb.v(x + c * r0, y, z + s * r0, c, 0, s, R90WH[0], R90WH[1], col); mb.v(x + c * r1, y + h, z + s * r1, c, 0, s, R90WH[0], R90WH[1], col); }
  for (let q = 0; q < n; q++) { const i = b + q * 2; mb.t(i, i + 3, i + 2); mb.t(i, i + 1, i + 3); } const ct = mb.v(x, y + h, z, 0, 1, 0, R90WH[0], R90WH[1], col); for (let q = 0; q < n; q++) mb.t(ct, b + q * 2 + 3, b + q * 2 + 1);
}
// (a sign's plate: its face (cell) towards (fx, fz), its back (cell bk) grey; w by h, its middle at (x, y, z))
function r90Plate(cm, x, y, z, fx, fz, w, h, cell, bk) { const mb = cm.at(x, z), bx = -fz, bz = fx, hw = w / 2, hh = h / 2;
  for (const [sg, c, cl] of [[1, cell, [255, 255, 255]], [-1, bk, [150, 150, 148]]]) { const P = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(([a, b]) => [x - bx * a * sg + fx * 0.006 * sg, y + b, z - bz * a * sg + fz * 0.006 * sg]), uv = [[0, 0], [1, 0], [1, 1], [0, 1]].map(q => r90UV(c, q[0], q[1])), /* (left to right as one facing it sees it) */ I = P.map((p, i) => mb.v(p[0], p[1], p[2], fx * sg, 0, fz * sg, uv[i][0], uv[i][1], cl)); mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); } }
// (a post's collision: a small square of walls)
function r90Post(wall, x, z, y0, y1, r) { wall(x - r, z - r, x + r, z - r, y0, y1, 3); wall(x + r, z - r, x + r, z + r, y0, y1, 3); wall(x + r, z + r, x - r, z + r, y0, y1, 3); wall(x - r, z + r, x - r, z - r, y0, y1, 3); }
// (the ground at a place as the land is laid there: a road's surface, a sidewalk's top, the land graded to the roads)
function r90Ground(M, x, z) {
  const m = M.F.m, A = nearRoads(M, x, z); let h = M.Raw(x, z), best = null;
  if (A) for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), px = ax + ex * t, pz = az + ez * t, d = Math.hypot(px - x, pz - z); if (!best || d - R.hw < best.d - best.R.hw) best = { d, R, k, t, px, pz, f: (x - px) * -ez + (z - pz) * ex >= 0 ? 1 : -1 }; }
  if (!best) return h; const { d, R, k, t, px, pz, f } = best, hr = roadY(M, R, k, t, px, pz) + 0.03, sw = r90SwW(R, R.s[k] + t * (R.s[k + 1] - R.s[k]), f);
  if (d <= R.hw) return hr; if (sw > 0 && d <= R.hw + sw) return hr + 0.15 + 0.015 * (d - R.hw) / m; const Fz = R.hw + sw + 1.2 * m; if (d <= Fz) return hr - 0.03; const dev = (d - Fz) / m * 0.5; return clamp(h, hr - dev, hr + dev);
}
// (a road's point lat across it at s, on the ground there)
const r90Side = (M, R, s, lat) => { const q = r90At(R, s), x = q.x + q.nx * lat, z = q.z + q.nz * lat; return { x, z, y: r90Ground(M, x, z), q }; };
// (whether s along R is near a junction's corner, crossing or stop line - room kept there - or on a bridge or in a tunnel)
function r90Busy(R, s, pad) { const P = R.p90; for (const a of P.arms) { const d = (s - a.s) * a.dir; if (d > -pad && d < Math.max(a.cutP, a.cutN, a.cl, a.zeb ? a.zeb[1] : 0, a.ds || 0) + pad) return true; } for (const [z0, z1] of P.zs) if (s > z0 - pad && s < z1 + pad) return true; const q = r90At(R, s); return !!R.kd[q.k]; }

// The props of a square: see buildTile
function r90Props(M, ctx) {
  const F = M.F, m = F.m, W = F.W, o = M.rg, { pr, sgl, wires, lamps, wall, inSq, opt } = ctx, inT = (x, z) => x >= 0 && z >= 0 && x < W && z < W, JP = /^(jp|kr|tw)$/.test(o.g);
  // (a wire from a to b sagging 1.2 % of its span at its middle, in 8 pieces)
  const wire = (ax, ay, az, bx, by, bz, sag) => { const L = Math.hypot(bx - ax, bz - az), dn = (sag == null ? 0.012 : sag) * L; let px = ax, py = ay, pz = az; for (let q = 1; q <= 8; q++) { const t = q / 8, x = ax + (bx - ax) * t, z = az + (bz - az) * t, y = ay + (by - ay) * t - 4 * dn * t * (1 - t); wires.grow(6); const A = wires.a; let n = wires.n; A[n++] = px; A[n++] = py; A[n++] = pz; A[n++] = x; A[n++] = y; A[n++] = z; wires.n = n; px = x; py = y; pz = z; } };
  const roadsIn = M.roads.filter(R => R.p90 && R.np >= 2);
  // ---- the junctions: signals, stop and give-way signs ----
  for (const J of M.jun) { if (!J.arms || !inT(J.x, J.z)) continue; const off = hashU(Math.round(J.x * 3), Math.round(J.z * 3), 93);
    for (const a of J.arms) { if (!(a.sig || a.stop) || a.st) continue; const R = a.R, fin = (o.side === 'L' ? 1 : -1) * a.dir, sw = r90SwW(R, a.s + a.dir * (a.ds || a.cl), fin), d = (a.ds || a.cl) + 0.4 * m;
      const lat = fin * (R.hw + (sw > 0 ? 0.45 : 0.7) * m), P = r90Side(M, R, a.s + a.dir * d, lat), fx = a.dx, fz = a.dz;
      if (a.sig) { const mast = (R.rank <= 3.5 || JP || o.g === 'us') && R.hw >= 2.8 * m, H = mast ? 6.2 : 4.0, poleC = JP ? [176, 176, 170] : [92, 96, 100];
        r90Cyl(pr, P.x, P.y, P.z, 0.11, 0.08, H, poleC); r90Post(wall, P.x, P.z, P.y, P.y + 3, 0.12);
        const head = (x, y, z, hz) => { // (a head: its housing and back plate; its three lamps, each lit by its phase)
          const w = hz ? 1.05 : 0.36, h = hz ? 0.36 : 1.05; r90Box(pr, x, y - h / 2 - 0.1, z, fx, fz, w + 0.2, h + 0.2, 0.03, [26, 26, 26]); r90Box(pr, x + fx * 0.12, y - h / 2, z + fz * 0.12, fx, fz, w, h, 0.22, JP ? [120, 122, 118] : [40, 42, 40]);
          for (let q = 0; q < 3; q++) { const li = q, u = hz ? (q - 1) * 0.33 : 0, /* (across: red on the driver's right, green on the left - Japan's order) */ v = hz ? 0 : (1 - q) * 0.33, cx = x + fx * 0.235 + (-fz) * u, cz = z + fz * 0.235 + fx * u, cy = y + v, mb = sgl.at(cx, cz), ws = [li, a.grp + (o.redAmb ? 2 : 0), off], c0 = mb.v(cx, cy, cz, fx, 0, fz, 0, 0, null, ws), rr = hz ? 0.13 : 0.12, ring = [];
            for (let e = 0; e < 8; e++) { const an = e / 8 * Math.PI * 2; ring.push(mb.v(cx + (-fz) * Math.cos(an) * rr, cy + Math.sin(an) * rr, cz + fx * Math.cos(an) * rr, fx, 0, fz, 0, 0, null, ws)); } for (let e = 0; e < 8; e++) mb.t(c0, ring[(e + 1) % 8], ring[e]); } };
        if (mast) { const reach = Math.min(R.hw * (R.ow ? 1.0 : 0.55) + Math.abs(lat) - R.hw, 8 * m), sx = -Math.sign(lat) * P.q.nx, sz = -Math.sign(lat) * P.q.nz, ex = P.x + sx * reach, ez = P.z + sz * reach;
          r90Box(pr, P.x + sx * reach / 2, P.y + H - 0.5, P.z + sz * reach / 2, sx, sz, 0.12, 0.14, reach + 0.1, poleC);
          head(ex, P.y + H - 0.6, ez, o.hzSig); if (!o.hzSig) head(P.x + fx * 0.05, P.y + 3.1, P.z + fz * 0.05, false); }
        else head(P.x + fx * 0.05, P.y + 3.4, P.z + fz * 0.05, o.hzSig); }
      else if (a.stop) { const k = a.stop.kind, jp = o.g === 'jp' && k === 's'; r90Cyl(pr, P.x, P.y, P.z, 0.035, 0.035, 2.75, [150, 150, 150]); r90Post(wall, P.x, P.z, P.y, P.y + 2, 0.06);
        if (jp) r90Plate(pr, P.x + fx * 0.04, P.y + 2.35, P.z + fz * 0.04, fx, fz, 0.8, 0.8, 3, 10); else if (k === 's') r90Plate(pr, P.x + fx * 0.04, P.y + 2.35, P.z + fz * 0.04, fx, fz, 0.75, 0.75, 1, 9); else r90Plate(pr, P.x + fx * 0.04, P.y + 2.3, P.z + fz * 0.04, fx, fz, 0.9, 0.9, 2, 10); } } }
  // ---- the street lamps: the map's, else BeamNG.Earth's spacing by class (Europe's; North America's sparser), on the
  // sidewalk half a metre from the curb (else 0.9 m off the edge), the arm over the road ----
  const LSP = { motorway: 45, trunk: 60, primary: 60, secondary: 30, tertiary: 30, residential: 28, unclassified: 32, living_street: 25, service: 35 }, na = /^(us)$/.test(o.g);
  if (opt.lamps) {
    const mine = new Map(); for (const q of M.inf.lamp) { const g = r90Near(M, q.x, q.z, 16 * m); if (!g) continue; let L = mine.get(g.R); if (!L) mine.set(g.R, L = []); L.push([q, g]); }
    for (const [R, L] of mine) { if (L.length < 2) continue; R.p90.ml = 1; for (const [q, g] of L) { if (!inT(q.x, q.z)) continue; const y = r90Ground(M, q.x, q.z); lamps.push(q.x, y, q.z, Math.atan2(-g.f * g.nx, -g.f * g.nz)); } }
    for (const R of roadsIn) { const P = R.p90; if (P.ml || !(P.urb || (M.town && R.rank <= 6.5) || (M.town && R.rank <= 1))) continue; if (R.rank > 6.5 || R.surf || R.kd.every(k => k === 2) || (o.poleT && JP && P.urb && R.rank >= 4)) continue;
      const cls = R.cls.replace('_link', ''), sp = (LSP[cls] || 32) * (na ? 2.6 : 1) * m, two = (cls === 'trunk' || cls === 'primary') && !na, sd0 = hashU(R.i, 3, 94) < 0.5 ? 1 : -1, ph = hashU(R.i, 5, 94) * sp;
      for (let s = R.s[0] + ph; s < R.s[R.np - 1]; s += two ? sp / 2 : sp) { const k = Math.round((s - R.s[0] - ph) / (two ? sp / 2 : sp)), f = two ? (k % 2 ? 1 : -1) : sd0; if (r90Busy(R, s, 4 * m)) continue; const sw = r90SwW(R, s, f), Q = r90Side(M, R, s, f * (R.hw + (sw > 0 ? 0.5 : 0.9) * m)); if (!inT(Q.x, Q.z)) continue;
        lamps.push(Q.x, Q.y, Q.z, Math.atan2(-Q.q.nx * f, -Q.q.nz * f)); r90Post(wall, Q.x, Q.z, Q.y, Q.y + 3, 0.12); } } }
  // ---- the poles and their wires: the map's poles, strung along the road they stand by; else wooden (concrete in Japan,
  // Korea, Taiwan) poles every 45 m 2.4 m off a country road's edge, every 35 m along a town's street where the country
  // has them - three wires sagging 1.2 % (Japan's: a cable under them, a transformer on every fourth, a lamp on every other) ----
  const poleC = JP ? [168, 168, 162] : [112, 86, 62], PH = JP ? 11.5 : na ? 11 : 9.5;
  const pole = (x, y, z, ax, az, idx) => { r90Cyl(pr, x, y, z, 0.15, 0.11, PH, poleC); r90Post(wall, x, z, y, y + 3, 0.16); r90Box(pr, x, y + PH - 0.75, z, ax, az, 0.1, 0.1, 2.0, JP ? [120, 120, 116] : [96, 76, 56]);
    if (JP && idx % 4 === 1) r90Cyl(pr, x - az * 0.35, y + PH - 3.6, z + ax * 0.35, 0.28, 0.28, 1.0, [150, 154, 150], 8); };
  const chains = []; // ([[x, y, z, ax, az], ...] in order: strung together)
  const mp = new Map(); for (const q of M.inf.pole) { const g = r90Near(M, q.x, q.z, 14 * m); const y = r90Ground(M, q.x, q.z); if (!g) { if (inT(q.x, q.z)) pole(q.x, y, q.z, 1, 0, 0); continue; } const key = g.R.i * 2 + (g.f > 0 ? 0 : 1); let L = mp.get(key); if (!L) mp.set(key, L = []); L.push([g.s, q.x, y, q.z, g.nx, g.nz, -g.f]); g.R.p90.mp = 1; }
  for (const L of mp.values()) { L.sort((a, b) => a[0] - b[0]); let cur = []; for (const p of L) { if (cur.length && p[0] - cur[cur.length - 1][5] > 75 * m) { chains.push(cur); cur = []; } cur.push([p[1], p[2], p[3], p[4], p[5], p[0], p[6]]); } if (cur.length) chains.push(cur); }
  if (M.inf.pole.length < 30) for (const R of roadsIn) { const P = R.p90; if (P.mp || R.surf || R.kd.some(k => k) || R.link) continue; const town = P.urb && o.poleT && R.rank >= 3 && R.rank <= 6.5, rural = !P.urb && o.poleR && R.rank >= 2.5 && R.rank <= 5.5 && hashU(R.i, 7, 95) < 0.55; if (!town && !rural) continue;
    const sp = (town ? 35 : 45) * m, f = hashU(R.i, 9, 95) < 0.5 ? 1 : -1, ph = hashU(R.i, 11, 95) * sp; let cur = [];
    for (let s = R.s[0] + ph; s < R.s[R.np - 1] - 2 * m; s += sp) { if (r90Busy(R, s, 3 * m)) { if (cur.length) chains.push(cur); cur = []; continue; } const sw = r90SwW(R, s, f), Q = r90Side(M, R, s, f * (R.hw + (town ? (sw > 0 ? 0.35 : 0.6) : 2.4) * m)); cur.push([Q.x, Q.y, Q.z, Q.q.nx, Q.q.nz, s, -f]); }
    if (cur.length) chains.push(cur); }
  for (const C of chains) for (let i = 0; i < C.length; i++) { const [x, y, z, nx, nz] = C[i]; if (inT(x, z)) { pole(x, y, z, nx, nz, i); const tw = C[i][6]; if (JP && i % 2 === 0 && opt.lamps) lamps.push(x, y - 0.5, z, Math.atan2(nx * tw, nz * tw)); }
    if (i + 1 < C.length) { const [bx, by, bz, bnx, bnz] = C[i + 1]; if (!inT((x + bx) / 2, (z + bz) / 2) || Math.hypot(bx - x, bz - z) > 80 * m) continue; for (const a of [-0.9, 0, 0.9]) wire(x + nx * a, y + PH - (a ? 0.7 : 0.05), z + nz * a, bx + bnx * a, by + PH - (a ? 0.7 : 0.05), bz + bnz * a); if (JP) { wire(x, y + PH - 4.2, z, bx, by + PH - 4.2, bz, 0.02); wire(x, y + PH - 4.6, z, bx, by + PH - 4.6, bz, 0.025); } } }
  // ---- the delineators: a country road's posts each side, 50 m apart, 25 m round a bend tighter than 300 m, 10 m
  // tighter than 100 m (America: on the bends only); the guard rails where the land falls away beside it ----
  for (const R of roadsIn) { const P = R.p90; if (P.urb || R.surf || R.rank < 1.5 || R.rank > 5.5 || R.link || !R90MAJ.test(R.cls) && R.cls !== 'unclassified') continue;
    const rad = s => { const a = r90At(R, s - 15 * m), b = r90At(R, s + 15 * m); let d = Math.atan2(b.dz, b.dx) - Math.atan2(a.dz, a.dx); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return Math.abs(d) < 1e-4 ? 1e9 : 30 * m / Math.abs(d); };
    for (let s = R.s[0] + 5 * m; s < R.s[R.np - 1] - 5 * m;) { const r = rad(s), sp = (r < 100 * m ? 10 : r < 300 * m ? 25 : 50) * m; if ((na || o.g === 'latam') && r >= 300 * m) { s += sp; continue; }
      if (!r90Busy(R, s, 5 * m)) for (const f of [1, -1]) { const Q = r90Side(M, R, s, f * (R.hw + 0.55 * m)); if (!inT(Q.x, Q.z)) continue; r90Box(pr, Q.x, Q.y - 0.05, Q.z, Q.q.dx, Q.q.dz, 0.12, 1.05, 0.1, [236, 236, 230], [5, 5]); }
      s += sp; } }
  // (guard rails: the map's, and BeamNG.Earth's rule where it has none - a country road whose land falls more than 2.5 m
  // within 6 m of its edge, for 16 m or more)
  const rail = (pts, col) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay, az] = pts[i], [bx, by, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.05 || !inT((ax + bx) / 2, (az + bz) / 2)) continue; const fx = (bx - ax) / L, fz = (bz - az) / L, mb = pr.at(ax, az);
      for (const sg of [1, -1]) { const nx = -fz * sg, nz = fx * sg, I = [[ax, ay + 0.45, az], [bx, by + 0.45, bz], [bx, by + 0.76, bz], [ax, ay + 0.76, az]].map(p => mb.v(p[0] + nx * 0.02, p[1], p[2] + nz * 0.02, nx, 0, nz, R90WH[0], R90WH[1], col)); if (sg > 0) { mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); } else { mb.t(I[0], I[2], I[1]); mb.t(I[0], I[3], I[2]); } }
      for (let s = 0; s < L; s += 3 * m) r90Box(pr, ax + fx * s, ay + (by - ay) * s / L - 0.2, az + fz * s, fx, fz, 0.1, 0.96, 0.14, [128, 130, 128], null, true); // (its posts: BeamNG.Earth's 3 m modules)
      wall(ax, az, bx, bz, Math.min(ay, by) - 0.2, Math.max(ay, by) + 0.8, 2); } };
  const railC = JP ? [234, 234, 228] : [190, 194, 192], mRails = [];
  for (const Ln of M.inf.lines) { if (Ln.k !== 'rail' && Ln.k !== 'jersey') continue; const pts = []; for (let i = 0; i < Ln.P.length; i += 2) pts.push([Ln.P[i], r90Ground(M, Ln.P[i], Ln.P[i + 1]), Ln.P[i + 1]]); mRails.push(pts);
    if (Ln.k === 'rail') rail(pts, railC); else for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay, az] = pts[i], [bx, by, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.1 || !inT((ax + bx) / 2, (az + bz) / 2)) continue; r90Box(pr, (ax + bx) / 2, Math.min(ay, by) - 0.1, (az + bz) / 2, (bx - ax) / L, (bz - az) / L, 0.55, 0.92, L, [182, 180, 172]); wall(ax, az, bx, bz, Math.min(ay, by) - 0.2, Math.max(ay, by) + 0.85, 2); } }
  const nearM = (x, z) => mRails.some(P => P.some(p => Math.hypot(p[0] - x, p[2] - z) < 6 * m));
  for (const R of roadsIn) { const P = R.p90; if (P.urb || R.surf > 1 || R.rank > 6.5 || R.kd.every(k => k)) continue;
    for (const f of [1, -1]) { let run = []; const flush = () => { if (run.length >= 5) rail(run, railC); run = []; };
      for (let s = R.s[0]; s <= R.s[R.np - 1]; s += 4 * m) { const q = r90At(R, s); if (R.kd[q.k] || r90Busy(R, s, 2 * m)) { flush(); continue; } const ex = q.x + q.nx * f * (R.hw + 0.6 * m), ez = q.z + q.nz * f * (R.hw + 0.6 * m), yr = roadY(M, R, q.k, q.t, ex, ez) + 0.03, fall = yr - M.Raw(q.x + q.nx * f * (R.hw + 6.5 * m), q.z + q.nz * f * (R.hw + 6.5 * m));
        if (fall > 2.5 && !nearM(ex, ez)) run.push([ex, yr, ez]); else flush(); } flush(); } }
  // ---- the map's walls, fences, hedges, retaining walls; its power lines and their towers ----
  const pylon = (x, y, z, dx, dz, TH) => { const c = [150, 154, 156]; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) r90Box(pr, x + (-dz * u + dx * v) * 2.4, y - 0.3, z + (dx * u + dz * v) * 2.4, dx, dz, 0.3, TH * 0.5, 0.3, c);
    r90Box(pr, x, y + TH * 0.45, z, dx, dz, 1.4, TH * 0.55, 1.4, c); r90Box(pr, x, y + TH * 0.76, z, dx, dz, 15, 0.45, 0.45, c); r90Box(pr, x, y + TH * 0.6, z, dx, dz, 11, 0.45, 0.45, c); r90Post(wall, x, z, y, y + 6, 2.7); };
  for (const Ln of M.inf.lines) { const k = Ln.k; if (k === 'rail' || k === 'jersey') continue; const P = Ln.P, n = P.length / 2, seed = Math.round(P[0] * 7 + P[1] * 3);
    if (k === 'pline' || k === 'mline') { const big = k === 'pline', TH = big ? 32 : 10, G = []; for (let i = 0; i < n; i++) G.push(r90Ground(M, P[i * 2], P[i * 2 + 1]));
      for (let i = 0; i < n; i++) { const x = P[i * 2], z = P[i * 2 + 1], a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1); let dx = P[b * 2] - P[a * 2], dz = P[b * 2 + 1] - P[a * 2 + 1]; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl; if (!inT(x, z)) continue; const y = G[i];
        if (big) pylon(x, y, z, dx, dz, TH);
        else { r90Cyl(pr, x, y, z, 0.15, 0.11, TH, poleC); r90Box(pr, x, y + TH - 0.6, z, -dz, dx, 0.1, 0.1, 1.8, [96, 76, 56]); r90Post(wall, x, z, y, y + 3, 0.16); } }
      for (let i = 0; i + 1 < n; i++) { const ax = P[i * 2], az = P[i * 2 + 1], bx = P[i * 2 + 2], bz = P[i * 2 + 3]; if (!inT((ax + bx) / 2, (az + bz) / 2)) continue; const dx = bx - ax, dz = bz - az, dl = Math.hypot(dx, dz) || 1, nx = -dz / dl, nz = dx / dl;
        for (const [u, h] of big ? [[-7, 0.78], [0, 0.78], [7, 0.78], [-5, 0.62], [0, 0.62], [5, 0.62]] : [[-0.85, 0.94], [0, 1.0], [0.85, 0.94]]) wire(ax + nx * u, G[i] + TH * h - 0.3, az + nz * u, bx + nx * u, G[i + 1] + TH * h - 0.3, bz + nz * u, big ? 0.03 : 0.015); }
      continue; }
    const kind = k === 'fence' ? (hashU(seed, 1, 96) < 0.5 ? 'wood' : 'metal') : k, H = kind === 'wall' ? (Ln.h > 0 && Ln.h < 12 ? Ln.h : 1.6) : kind === 'hedge' ? 1.4 : kind === 'rwall' ? (Ln.h > 0 && Ln.h < 8 ? Ln.h : 1.5) : 1.2, T = kind === 'wall' ? 0.3 : kind === 'hedge' ? 0.9 : kind === 'rwall' ? 0.35 : 0.06;
    const col = kind === 'wall' ? [172, 162, 142] : kind === 'hedge' ? [58 + (seed & 15), 90 + (seed & 15), 46] : kind === 'rwall' ? [160, 158, 150] : kind === 'wood' || kind === 'metal' ? [255, 255, 255] : [120, 126, 124];
    for (let i = 0; i + 1 < n; i++) { const ax = P[i * 2], az = P[i * 2 + 1], bx = P[i * 2 + 2], bz = P[i * 2 + 3], L = Math.hypot(bx - ax, bz - az); if (L < 0.2 || !inT((ax + bx) / 2, (az + bz) / 2)) continue; const fx = (bx - ax) / L, fz = (bz - az) / L, ya = r90Ground(M, ax, az), yb = r90Ground(M, bx, bz);
      if (r90OnRoad(M, (ax + bx) / 2, (az + bz) / 2)) continue;
      if (kind === 'wood' || kind === 'metal') { const np = Math.max(1, Math.round(L / (2.5 * m))), mb = pr.at(ax, az), cell = kind === 'wood' ? 6 : 7, nx = -fz, nz = fx;
        for (let q = 0; q < np; q++) { const t0 = q / np, t1 = (q + 1) / np, P0 = [ax + (bx - ax) * t0, ya + (yb - ya) * t0, az + (bz - az) * t0], P1 = [ax + (bx - ax) * t1, ya + (yb - ya) * t1, az + (bz - az) * t1], uv = [[0, 0], [1, 0], [1, 1], [0, 1]].map(c => r90UV(cell, c[0], c[1])), I = [[P0, 0], [P1, 0], [P1, H], [P0, H]].map(([p, h], i) => mb.v(p[0], p[1] + h - (h ? 0 : 0.08), p[2], nx, 0, nz, uv[i][0], uv[i][1], col)); mb.t(I[0], I[1], I[2]); mb.t(I[0], I[2], I[3]); } }
      else { const segs = Math.max(1, Math.ceil(L / (6 * m))); for (let q = 0; q < segs; q++) { const t = (q + 0.5) / segs; r90Box(pr, ax + (bx - ax) * t, ya + (yb - ya) * t - 0.3, az + (bz - az) * t, fx, fz, T, H + 0.3, L / segs + 0.02, col); } }
      wall(ax, az, bx, bz, Math.min(ya, yb) - 0.3, Math.max(ya, yb) + H, 2); } }
  for (const q of M.inf.tower) { if (!inT(q.x, q.z)) continue; if (M.inf.lines.some(L => L.k === 'pline' && L.P.some((v, i) => i % 2 === 0 && Math.hypot(v - q.x, L.P[i + 1] - q.z) < 3 * m))) continue; pylon(q.x, r90Ground(M, q.x, q.z), q.z, 1, 0, 32); }
  // ---- the street's furniture: the map's bus stops, hydrants, benches, bins and bollards; in a town where the map has
  // few of them, BeamNG.Earth's - a hydrant every 120 m, a bench every 140, a bin every 90 along its sidewalks ----
  for (const q of M.inf.bus) { if (!inT(q.x, q.z)) continue; const g = r90Near(M, q.x, q.z, 18 * m); if (!g) continue; const sw = r90SwW(g.R, g.s, g.f), Q = r90Side(M, g.R, g.s, g.f * (g.R.hw + (sw > 0 ? 0.45 : 0.8) * m));
    r90Cyl(pr, Q.x, Q.y, Q.z, 0.04, 0.04, 2.7, [150, 150, 150]); r90Plate(pr, Q.x, Q.y + 2.45, Q.z, Q.q.dx, Q.q.dz, 0.5, 0.5, 4, 11); r90Post(wall, Q.x, Q.z, Q.y, Q.y + 2, 0.06);
    if (sw >= 2.2 * m) { const S = r90Side(M, g.R, g.s + 3 * m, g.f * (g.R.hw + sw - 0.8 * m)), fx = -S.q.nx * g.f, fz = -S.q.nz * g.f; r90Box(pr, S.x - fx * 0.7, S.y, S.z - fz * 0.7, fx, fz, 3.2, 2.3, 0.05, [168, 188, 196]); r90Box(pr, S.x, S.y + 2.3, S.z, fx, fz, 3.4, 0.1, 1.6, [70, 72, 74]);
      for (const u of [-1.6, 1.6]) r90Box(pr, S.x + (-fz) * u, S.y, S.z + fx * u, fx, fz, 0.05, 2.3, 1.4, [168, 188, 196]); r90Box(pr, S.x - fx * 0.45, S.y + 0.45, S.z - fz * 0.45, fx, fz, 1.8, 0.06, 0.4, [80, 82, 84]);
      wall(S.x - fx * 0.7 + fz * 1.6, S.z - fz * 0.7 - fx * 1.6, S.x - fx * 0.7 - fz * 1.6, S.z - fz * 0.7 + fx * 1.6, S.y, S.y + 2.3, 2); } }
  const furn = (kind, x, y, z, fx, fz) => { if (kind === 'hyd') { r90Cyl(pr, x, y, z, 0.13, 0.11, 0.62, na ? [214, 180, 40] : [176, 36, 28], 8); r90Cyl(pr, x, y + 0.62, z, 0.11, 0.04, 0.14, na ? [214, 180, 40] : [176, 36, 28], 8); r90Post(wall, x, z, y, y + 0.7, 0.12); }
    else if (kind === 'bench') { r90Box(pr, x, y + 0.42, z, fx, fz, 1.7, 0.05, 0.42, [134, 100, 66]); r90Box(pr, x - fx * 0.22, y + 0.5, z - fz * 0.22, fx, fz, 1.7, 0.4, 0.05, [134, 100, 66]); r90Box(pr, x, y, z, fx, fz, 1.3, 0.42, 0.06, [60, 62, 64]); }
    else if (kind === 'bin') { r90Cyl(pr, x, y, z, 0.22, 0.24, 0.85, [58, 72, 62], 8); r90Post(wall, x, z, y, y + 0.85, 0.22); }
    else if (kind === 'boll') { r90Cyl(pr, x, y, z, 0.09, 0.08, 0.9, [64, 66, 68], 8); r90Box(pr, x, y + 0.7, z, 1, 0, 0.17, 0.08, 0.17, [230, 230, 226]); r90Post(wall, x, z, y, y + 0.9, 0.09); } };
  const counts = {}; for (const kind of ['hyd', 'bench', 'bin', 'boll']) { counts[kind] = M.inf[kind].length; for (const q of M.inf[kind]) { if (!inT(q.x, q.z)) continue; const g = r90Near(M, q.x, q.z, 20 * m), y = r90Ground(M, q.x, q.z); furn(kind, q.x, y, q.z, g ? -g.f * g.nx : 1, g ? -g.f * g.nz : 0); } }
  for (const R of roadsIn) { const P = R.p90; if (!P.sw) continue;
    for (const [kind, sp, latF] of [['hyd', 120, 0.5], ['bin', 90, 0.45], ['bench', 140, -0.55]]) { if (counts[kind] >= 15) continue; const S = sp * m;
      for (let s = R.s[0] + hashU(R.i, sp, 97) * S; s < R.s[R.np - 1]; s += S) { const f = hashU(R.i, Math.round(s), 98) < 0.5 ? 1 : -1, sw = r90SwW(R, s, f); if (sw < (kind === 'bench' ? 2.2 : 1.4) * m || r90Busy(R, s, 6 * m)) continue; const lat = latF > 0 ? R.hw + latF * m : R.hw + sw + latF * m, Q = r90Side(M, R, s, f * lat); if (!inT(Q.x, Q.z)) continue; furn(kind, Q.x, Q.y, Q.z, -Q.q.nx * f, -Q.q.nz * f); } } }
}
// (the road nearest a place within lim of its edge: which, how far along, which side, its normal there)
function r90Near(M, x, z, lim) { const A = nearRoads(M, x, z); if (!A) return null; let best = null;
  for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || !R.p90 || R.kd[k] === 2) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), px = ax + ex * t, pz = az + ez * t, d = Math.hypot(px - x, pz - z) - R.hw; if (d > lim || (best && d >= best.d)) continue; const L = Math.sqrt(L2); best = { R, d, s: R.s[k] + t * (R.s[k + 1] - R.s[k]), f: (x - px) * -ez + (z - pz) * ex >= 0 ? 1 : -1, nx: -ez / L, nz: ex / L }; }
  return best; }
function r90OnRoad(M, x, z, not) { const A = nearRoads(M, x, z); if (!A) return false; for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (R === not || k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + 0.3 * M.F.m) return true; } return false; }

// ---- the land laid to these parts: a sidewalk's width more of it flat beside a street (see nodeHeights0); the ground
// under a junction's corners at the junction's own height ----
function r90SwSide(R, k, t, x, z, m) { if (!R.p90 || !R.p90.sw) return 0; const ex = R.x[k + 1] - R.x[k], ez = R.z[k + 1] - R.z[k], px = R.x[k] + ex * t, pz = R.z[k] + ez * t, f = (x - px) * -ez + (z - pz) * ex >= 0 ? 1 : -1, w = r90SwW(R, R.s[k] + t * (R.s[k + 1] - R.s[k]), f); return w > 0 ? w + 0.45 * m : 0; }
function r90GradeJ(M, x, z, h) {
  const J0 = junAt(M, x, z); if (!J0) return h; const J = J0.J; if (!J.corners || !J.corners.length || Math.hypot(x - J.x, z - J.z) > J.ext + 2 * M.F.m) return h;
  for (const C of J.corners) { const px = x - C.P[0], pz = z - C.P[1], lim = C.r / Math.tan(C.ph / 2) + 1.5 * M.F.m; // (in the wedge beyond both roads' edges, within the tangents)
    if (px * -C.A.dz + pz * C.A.dx < -0.3 * M.F.m || px * C.B.dz - pz * C.B.dx < -0.3 * M.F.m) continue; if (px * C.A.dx + pz * C.A.dz > lim || px * C.B.dx + pz * C.B.dz > lim) continue;
    if (Math.hypot(x - C.O[0], z - C.O[1]) >= C.r - (C.urb ? C.sw + 0.6 * M.F.m : 0) - 0.3 * M.F.m) return M.Sat(x, z); }
  return h;
}

// ---- a small house's pitched roof: Overture's roof shape where the map has one; else gabled (32 degrees) or hipped (26)
// on a detached house or a shed whose oriented box its footprint fills to 80 % or more; the eaves 0.35 m out; its walls
// by its storeys, 3 m each, where the map gives no height ----
function r90RoofPlan(p, pp, kind, rings, H, gm, nb, m) {
  const shape = String(p.roof_shape || pp.roof_shape || '').toLowerCase(); if (shape === 'flat' || /dome|onion|round|cone/.test(shape)) return null;
  let sh = /gabled|saltbox|gambrel/.test(shape) ? 'g' : /hipped|mansard/.test(shape) ? 'h' : /pyramidal/.test(shape) ? 'p' : /skillion|lean_to/.test(shape) ? 's' : null;
  const r = rings[0], n = r.length / 2; if (n < 3) return null; const area = Math.abs(ringArea(r)) / (m * m);
  let best = null; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ex = r[j * 2] - r[i * 2], ez = r[j * 2 + 1] - r[i * 2 + 1], L = Math.hypot(ex, ez); if (L < 0.5 * m) continue; const ux = ex / L, uz = ez / L; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    for (let q = 0; q < n; q++) { const x = r[q * 2], z = r[q * 2 + 1], a = x * ux + z * uz, b = -x * uz + z * ux; if (a < a0) a0 = a; if (a > a1) a1 = a; if (b < b0) b0 = b; if (b > b1) b1 = b; }
    const A = (a1 - a0) * (b1 - b0); if (!best || A < best.A) best = { A, ux, uz, a0, a1, b0, b1 }; }
  if (!best || best.A < 1e-6) return null; const fill = Math.abs(ringArea(r)) / best.A;
  if (!sh) { const small = (kind === 'house' || kind === 'small' || (kind === 'res' && area < 220 && H < 13)) && area >= 12 && area < 350 && !/roof|carport|greenhouse|silo|storage_tank/.test(pp.class || ''); if (!small || fill < 0.8) return null; sh = hashU(nb, 17, 99) < 0.35 ? 'h' : 'g'; }
  if (rings.length > 1 && sh !== 's') return null; // (a courtyard: flat)
  const { ux, uz, a0, a1, b0, b1 } = best, alongA = a1 - a0 >= b1 - b0, half = (alongA ? b1 - b0 : a1 - a0) / 2, pitch = (sh === 'h' || sh === 'p' ? 26 : sh === 's' ? 12 : 32) * D2R, rh = Math.min(8, (sh === 's' ? 2 * half : half) / m * Math.tan(pitch));
  const storeys = p.num_floors || (kind === 'small' ? 1 : kind === 'house' ? (hashU(nb, 19, 99) < 0.55 ? 2 : 1) : Math.max(1, Math.round((H - 1.2) / 3.1)));
  const eave = p.height ? gm + Math.max(2.4, H - rh) : gm + storeys * 3.0 + 0.4;
  return { sh, ux, uz, a0, a1, b0, b1, alongA, half, eave, rh, tp: Math.tan(pitch), ov: 0.35 * m, m };
}
function r90RoofMesh(rf, mb, Q, rc, wcol) {
  const { ux, uz, ov, m } = Q, W = (a, b) => [a * ux - b * uz, a * uz + b * ux]; // (box coordinates to the square's)
  // (along l, across c: the ridge runs along l)
  const L0 = Q.alongA ? Q.a0 : Q.b0, L1 = Q.alongA ? Q.a1 : Q.b1, C0 = Q.alongA ? Q.b0 : Q.a0, C1 = Q.alongA ? Q.b1 : Q.a1, P = (l, c, y) => { const [x, z] = Q.alongA ? W(l, c) : W(c, l); return [x, y, z]; };
  const cm = (C0 + C1) / 2, ye = Q.eave, yr = ye + Q.rh, dy = ov / m * Q.tp;
  // (a face: the roof's turned to look up; a wall's (B: the walls' builder) both ways)
  const face = (pts, col, B) => { const T = B || rf, a = pts[0], b = pts[1], c = pts[2], ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2], fx = c[0] - a[0], fy = c[1] - a[1], fz = c[2] - a[2]; let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
    if (!B && ny < 0) { pts = pts.slice().reverse(); nx = -nx; ny = -ny; nz = -nz; } const I = pts.map(p => T.v(p[0], p[1], p[2], nx, ny, nz, 0, 0, col)); for (let q = 1; q + 1 < I.length; q++) { T.t(I[0], I[q], I[q + 1]); if (B) T.t(I[0], I[q + 1], I[q]); } };
  if (Q.sh === 's') { const yl = ye - dy, yh = ye + Q.rh + dy; face([P(L0 - ov, C0 - ov, yl), P(L1 + ov, C0 - ov, yl), P(L1 + ov, C1 + ov, yh), P(L0 - ov, C1 + ov, yh)], rc);
    for (const l of [L0, L1]) face([P(l, C0, ye), P(l, C1, ye), P(l, C1, ye + Q.rh)], wcol, mb); face([P(L0, C1, ye), P(L1, C1, ye), P(L1, C1, ye + Q.rh), P(L0, C1, ye + Q.rh)], wcol, mb); return; }
  if (Q.sh === 'g') { const yo = ye - dy; for (const [cA, cB] of [[C0 - ov, cm], [C1 + ov, cm]]) face([P(L0 - ov, cA, yo), P(L1 + ov, cA, yo), P(L1 + ov, cB, yr), P(L0 - ov, cB, yr)], rc);
    for (const l of [L0, L1]) face([P(l, C0, ye), P(l, C1, ye), P(l, cm, yr)], wcol, mb); return; }
  // (hipped or pyramidal: the ridge shortened by the half width at each end, so every side slopes alike)
  const hl = (C1 - C0) / 2, lA = Math.min((L0 + L1) / 2, L0 + hl), lB = Math.max((L0 + L1) / 2, L1 - hl), yo = ye - dy, l0 = L0 - ov, l1 = L1 + ov, c0 = C0 - ov, c1 = C1 + ov, ra = Q.sh === 'p' ? (L0 + L1) / 2 : lA, rb = Q.sh === 'p' ? (L0 + L1) / 2 : lB;
  face([P(l0, c0, yo), P(l1, c0, yo), P(rb, cm, yr), P(ra, cm, yr)], rc); face([P(l1, c1, yo), P(l0, c1, yo), P(ra, cm, yr), P(rb, cm, yr)], rc);
  face([P(l0, c1, yo), P(l0, c0, yo), P(ra, cm, yr)], rc); face([P(l1, c0, yo), P(l1, c1, yo), P(rb, cm, yr)], rc);
}

// ---- street trees: on half the town's streets with a sidewalk room for them, every 11 m, 0.9 m in from the curb ----
function r90StreetTrees(M, out, cap) {
  if (!M.r90) return; const m = M.F.m, W = M.F.W;
  for (const R of M.roads) { const P = R.p90; if (!P || !P.sw || R.rank < 2 || R.rank > 6.5 || hashU(R.i, 21, 99) >= 0.5) continue;
    for (const f of [1, -1]) for (let s = R.s[0] + 5 * m; s < R.s[R.np - 1] - 5 * m; s += 11 * m) { if (out.n / 6 > cap) return; const sw = r90SwW(R, s, f); if (sw < 2.4 * m || r90Busy(R, s, 7 * m)) continue;
      const Q = r90Side(M, R, s, f * (R.hw + 0.9 * m)); if (Q.x < 0 || Q.z < 0 || Q.x > W || Q.z > W) continue; const h = hashU(Math.round(Q.x * 3), Math.round(Q.z * 3), 23); out.grow(6); const a = out.a; a[out.n++] = Q.x; a[out.n++] = Q.y; a[out.n++] = Q.z; a[out.n++] = 0.62 + 0.25 * h; a[out.n++] = 0; a[out.n++] = h; } }
}
// (what a square's model has of them, for the page's own checks)
function r90Stats(M) { if (!M.r90) return null; let co = 0, cu = 0, sig = 0, st = 0, gw = 0, zb = 0, sw = 0, urb = 0, zone = 0, nz = 0;
  for (const J of M.jun) { co += (J.corners || []).length; cu += (J.corners || []).filter(c => c.urb).length; for (const a of J.arms || []) { if (a.sig) sig++; if (a.stop) { if (a.stop.kind === 's') st++; else gw++; } if (a.zeb) zb++; } }
  for (const R of M.roads) { const P = R.p90; if (!P) continue; if (P.sw) sw++; if (P.urb) urb++; if (P.zone) zone++; if (P.pF) for (let k = 0; k < R.np; k++) if (!P.pF[k] || !P.pB[k]) { nz++; break; } }
  const inT = J => J.x >= 0 && J.z >= 0 && J.x < M.F.W && J.z < M.F.W, pick = f => M.jun.filter(J => inT(J) && f(J)).slice(0, 8).map(J => { const A = (J.arms || []).slice().sort((a, b) => ((b.sig || b.stop) && b.ds ? 100 : 0) + b.R.hw - ((a.sig || a.stop) && a.ds ? 100 : 0) - a.R.hw)[0]; return [Math.round(J.x * 10) / 10, Math.round(J.z * 10) / 10, (J.arms || []).length, A ? +A.dx.toFixed(3) : 1, A ? +A.dz.toFixed(3) : 0, A ? Math.round(A.avail) : 30]; });
  return { js: pick(J => J.sig), jc: pick(J => (J.corners || []).some(c => c.urb)), jr: pick(J => (J.corners || []).length && !(J.corners || []).some(c => c.urb)), jg: pick(J => (J.arms || []).some(a => a.stop)), cc: M.cc, g: M.rg.g, town: M.town, jun: M.jun.length, corners: co, curb: cu, sig, stop: st, gw, zebra: zb, swRoads: sw, urban: urb, zoned: zone, noPass: nz, inf: Object.fromEntries(Object.entries(M.inf).map(([k, v]) => [k, v.length])) }; }
