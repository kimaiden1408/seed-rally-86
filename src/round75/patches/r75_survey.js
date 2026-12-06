// ==== ROUND 75: THE ROAD ITSELF, READ FROM THE SURVEY AT ITS OWN RESOLUTION ====
// Until this round a real course's heights were read on the map's line from the zoom-14 tiles (3 to 5 m a pixel) and
// then laid as a road builder lays a grade line, smoothing over 60 to 300 m (rwHeights): at that resolution a height
// read on a narrow road takes in the cut or the bank beside it, so nothing shorter could be trusted, and a road's own
// crests, dips and compressions were lost with the model's noise. Where a country's own survey is in Mapterhorn's tiles
// finer than that (lidar or photogrammetry: zoom 15 some 2 m a pixel, zoom 16 a metre, zoom 17 half a metre), the road
// is now found in the survey and read on its own surface:
//   - every hd = 2 m along the map's line, the heights across it, every half metre out to 8 m either side;
//   - the road is where that section is flattest and most even over the carriageway's width (a straight line fitted
//     across each place the road could be, up to 3 m either side of the map's line: the survey's road is a plane across,
//     the cut and the bank beside it are not), kept steady along the road (the median of the places found over 50 m);
//   - what is kept: hf the height at the road's middle there, xf the fall across it (as xs: the right edge over the
//     left, per metre), ho how far left of the map's line the road was found, hq how sure the height is (m: the
//     section's unevenness about its line; NaN where no road is found - a bridge, a tunnel, no fine tile, a section
//     that is no plane, or a notch where the survey has taken a bridge the map does not have out of the ground).
// rwHeights and rwBankRaw lay the road through these: its heights down to some 14 m of wavelength (R75.vc: the
// wavelength its line smooths over at a sureness of 1 m - 14 m at the survey's 8 cm; how much steeper than its class's
// steepest grade it may be laid, 4 %; its tightest crest and hollow, a radius of 40 m), its crossfall as measured. What is shorter than that is below what an airborne survey can see of a road (its heights are
// good to a few centimetres at best) and stays the generator's own roughness.
const R75 = { on: true, z: 16, lat: 8, st: 0.5, cmax: 3, vc: [48, 0.04, 40], ease: 10, bank: 0.12 };
// the survey's fine tiles: a few kept at a time (a course's line passes through them in order; each is a megabyte)
const R75Dem = {
  T: new Map(), keep: 14, got: 0, miss: new Set(),
  async tile(z, x, y) {
    for (let zz = z; zz >= 15; zz--) { const sh = z - zz, key = zz + '/' + (x >> sh) + '/' + (y >> sh);
      if (this.miss.has(key)) continue;
      if (this.T.has(key)) { const E = this.T.get(key); this.T.delete(key); this.T.set(key, E); return E; }
      const u = RWDem.SRC[0].u(zz, x >> sh, y >> sh);
      try { let blob = await RWDB.get('tile', u); if (!blob) { const r = await RWNet.get(u, {}, 60000); if (r.status === 404 || r.status === 403) { this.miss.add(key); continue; } if (!r.ok) throw new Error('tile ' + r.status); blob = await r.blob(); RWDem.bytes += blob.size; RWDB.put('tile', u, blob); }
        const d = await RWDem.decode(blob), E = { z: zz, x: x >> sh, y: y >> sh, n: d.n, h: d.h }; this.T.set(key, E); this.got++;
        while (this.T.size > this.keep) this.T.delete(this.T.keys().next().value); return E;
      } catch (e) { if (/tile \d/.test(String(e && e.message))) throw e; this.miss.add(key); } }
    return null; },
  // the height at a place from the tile E (bilinear between pixel centres, as RWDem.at), or NaN outside it
  at(E, lat, lon) { const t = rwTileXY(E.z, lat, lon), n = E.n, gx = (t[0] - E.x) * n - 0.5, gy = (t[1] - E.y) * n - 0.5; if (gx < -0.5 || gy < -0.5 || gx > n - 0.5 || gy > n - 0.5) return NaN;
    const i = clamp(Math.floor(gx), 0, n - 2), j = clamp(Math.floor(gy), 0, n - 2), a = clamp(gx - i, 0, 1), b = clamp(gy - j, 0, 1), H = E.h, o = j * n + i;
    return (H[o] * (1 - a) + H[o + 1] * a) * (1 - b) + (H[o + n] * (1 - a) + H[o + n + 1] * a) * b; }
};
// a straight line through the section's heights within a of c (S: the section at station q, NL heights st apart from
// -lat): [the height at c, the rise per metre to the left, the heights' rms about the line, how many], or null
function r75Fit(S, q, NL, c, a, out) {
  const st = R75.st, L = R75.lat; let n = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
  const j0 = Math.max(0, Math.ceil((c - a + L) / st)), j1 = Math.min(NL - 1, Math.floor((c + a + L) / st));
  for (let j = j0; j <= j1; j++) { const y = S[q * NL + j]; if (!(y === y)) continue; const x = j * st - L - c; n++; sx += x; sy += y; sxx += x * x; sxy += x * y; }
  if (n < 4) return null; const den = n * sxx - sx * sx; if (den < 1e-6) return null;
  const b = (n * sxy - sx * sy) / den, y0 = (sy - b * sx) / n; let e = 0;
  for (let j = j0; j <= j1; j++) { const y = S[q * NL + j]; if (!(y === y)) continue; const r = y - y0 - b * (j * st - L - c); e += r * r; }
  out[0] = y0; out[1] = b; out[2] = Math.sqrt(e / n); out[3] = n; return out;
}
// The survey along a course's line. F the frame, RX, RZ the map's line, ways and segW its ways (their tags), o: { z:
// the finest zoom to ask for, prog }. Returns { hf, hq, xf, ho: Float32Array every hd m, hd, hz: the finest zoom met,
// hs: the share of the line read }, or null where the survey has no fine tile along it
async function r75Survey(F, RX, RZ, ways, segW, o) {
  o = o || {}; const hd = 2, zT = o.z || R75.z, L = R75.lat, st = R75.st, NL = Math.round(2 * L / st) + 1;
  const cum = [0]; for (let k = 1; k < RX.length; k++) cum.push(cum[k - 1] + Math.hypot(RX[k] - RX[k - 1], RZ[k] - RZ[k - 1]));
  const len = cum[cum.length - 1], n = Math.floor(len / hd) + 1; if (n < 8) return null;
  const posAt = (d, out) => { let k = out[2] | 0; while (k < RX.length - 2 && cum[k + 1] < d) k++; while (k > 0 && cum[k] > d) k--; const Ls = cum[k + 1] - cum[k] || 1, f = clamp((d - cum[k]) / Ls, 0, 1); out[0] = RX[k] + (RX[k + 1] - RX[k]) * f; out[1] = RZ[k] + (RZ[k + 1] - RZ[k]) * f; out[2] = k; return out; };
  const S = new Float32Array(n * NL).fill(NaN), A = new Float32Array(n), skip = new Uint8Array(n), zs = new Uint8Array(n), race = new Uint8Array(n);
  const pa = [0, 0, 0], pb = [0, 0, 0], pc = [0, 0, 0]; let hz = 0, lastE = null;
  for (let q = 0; q < n; q++) { const d = q * hd; posAt(d, pc); const W = ways[segW[pc[2]]], t = (W && W.t) || {};
    if (rwYes(t.bridge) || rwYes(t.tunnel) || t.covered === 'yes') { skip[q] = 1; continue; }
    { let near = false; for (const dd of [-6, 6]) { posAt(clamp(d + dd, 0, len), pa); const t2 = ((ways[segW[pa[2]]] || {}).t) || {}; if (rwYes(t2.bridge) || rwYes(t2.tunnel)) near = true; } if (near) { skip[q] = 1; continue; } } // (and 6 m past a bridge's or a tunnel's end: the map's ends are not the structure's)
    // (the road's way there: over 3 m either side along the line, so a corner of the map's line does not turn the section)
    posAt(Math.max(0, d - 3), pa); pb[2] = pc[2]; posAt(Math.min(len, d + 3), pb); const hdg = Math.atan2(pb[0] - pa[0], pb[1] - pa[1]), lx = Math.cos(hdg), lz = -Math.sin(hdg);
    const w = t.highway === 'raceway' ? rwRaceW(t) : rwWidthOf(t, false); A[q] = clamp(w / 2 - 1, 1.2, 5.5); race[q] = t.highway === 'raceway' ? 1 : 0;
    let E = lastE; const ll0 = F.ll(pc[0], pc[1]);
    for (let j = 0; j < NL; j++) { const off = j * st - L, ll = F.ll(pc[0] + lx * off, pc[1] + lz * off); let h = E ? R75Dem.at(E, ll[0], ll[1]) : NaN;
      if (!(h === h)) { const tt = rwTileXY(zT, ll[0], ll[1]); E = await R75Dem.tile(zT, Math.floor(tt[0]), Math.floor(tt[1])); if (!E) break; h = R75Dem.at(E, ll[0], ll[1]); }
      S[q * NL + j] = h; }
    if (E) { lastE = E; zs[q] = E.z; hz = Math.max(hz, E.z); } else skip[q] = 2;
    if (o.prog && q % 200 === 0) o.prog(q / n); }
  if (!hz) return null; if (o.why) { o.why.n = n; for (let q = 0; q < n; q++) { if (skip[q] === 1) o.why.bridge++; if (skip[q] === 2) o.why.noTile++; } }
  // where the road lies in each section: the flattest, most even stretch as wide as the carriageway
  const c0 = new Float32Array(n).fill(NaN), fit = [0, 0, 0, 0], cm = R75.cmax;
  for (let q = 0; q < n; q++) { if (skip[q]) continue; let best = 1e9, bc = NaN;
    for (let c = -cm; c <= cm + 1e-6; c += st) { if (!r75Fit(S, q, NL, c, A[q], fit)) continue; const cost = fit[2] + 0.5 * Math.max(0, Math.abs(fit[1]) - 0.12) + 0.012 * Math.abs(c); if (cost < best) { best = cost; bc = c; } }
    c0[q] = bc; }
  // (kept steady along the road: the median of the places found 24 m either side, then their mean over 16 m)
  const c1 = new Float32Array(n).fill(NaN), buf = [];
  for (let q = 0; q < n; q++) { if (!(c0[q] === c0[q])) continue; buf.length = 0; for (let j = Math.max(0, q - 12); j <= Math.min(n - 1, q + 12); j++) if (c0[j] === c0[j]) buf.push(c0[j]); buf.sort((a, b) => a - b); c1[q] = buf[buf.length >> 1]; }
  const hf = new Float32Array(n).fill(NaN), hq = new Float32Array(n).fill(NaN), xf = new Float32Array(n).fill(NaN), ho = new Float32Array(n).fill(NaN);
  for (let q = 0; q < n; q++) { if (!(c1[q] === c1[q])) continue; let s = 0, m = 0; for (let j = Math.max(0, q - 4); j <= Math.min(n - 1, q + 4); j++) if (c1[j] === c1[j]) { s += c1[j]; m++; }
    const c = s / m; if (!r75Fit(S, q, NL, c, A[q], fit)) continue;
    // (no road there: the section is no plane - rough ground - or falls across more than a road does (12 %; a circuit's
    // banking 30 %). On steep land (the ground either side falling 20 % or more) the survey's road is a bench, far
    // flatter than the cut and the bank beside it: where the section falls across more than four tenths as steeply as
    // the land does, there is no bench - the survey is too coarse to show the road, and its heights are the hillside's.
    // On gentler land the height is kept, but a fall across that goes the hillside's way at half its slope or more is
    // taken to be the hillside's, not the road's)
    if (fit[2] > 0.3 || Math.abs(fit[1]) > (race[q] ? 0.3 : 0.12)) { if (o.why) o.why[fit[2] > 0.3 ? 'rough' : 'steepAcross']++; continue; } let xbad = false;
    if (!race[q]) { let so = 0, sg = 0, no = 0; for (let j = 0; j + 1 < NL; j++) { if (Math.abs((j + 0.5) * st - L - c) <= A[q] + 0.5) continue; const y0 = S[q * NL + j], y1 = S[q * NL + j + 1]; if (y0 === y0 && y1 === y1) { so += Math.abs(y1 - y0) / st; sg += (y1 - y0) / st; no++; } }
      const sAbs = no ? so / no : 0, sSg = no ? sg / no : 0; if (sAbs >= 0.2 && Math.abs(fit[1]) > 0.4 * sAbs) { if (o.why) o.why.noBench++; continue; }
      if (sAbs >= 0.08 && fit[1] * sSg > 0 && Math.abs(fit[1]) >= 0.5 * Math.abs(sSg) && Math.abs(fit[1]) > 0.05) xbad = true; }
    hf[q] = fit[0]; xf[q] = xbad ? NaN : -fit[1]; ho[q] = c; hq[q] = clamp(0.05 + 1.6 * fit[2] + (zs[q] < 16 ? 0.06 : 0), 0.05, 0.6); }
  // notches: a step of more than 0.6 m between two stations (a grade of 30 %) is the survey's, not the road's - a
  // bridge the map does not have, taken out of the ground: from a step down to the step up within 60 m, nothing is kept
  // (2 stations either side as well); a step with no partner loses 3 stations either side
  { const stepAt = []; let prev = -1; for (let q = 0; q < n; q++) { if (!(hf[q] === hf[q])) continue; if (prev >= 0 && q - prev <= 2 && Math.abs(hf[q] - hf[prev]) > 0.6 * (q - prev)) stepAt.push([prev, q, Math.sign(hf[q] - hf[prev])]); prev = q; }
    const kill = new Uint8Array(n);
    for (let i = 0; i < stepAt.length; i++) { const a = stepAt[i]; let done = false;
      if (a[2] < 0) for (let j = i + 1; j < stepAt.length && stepAt[j][0] - a[1] <= 30; j++) if (stepAt[j][2] > 0) { for (let q = Math.max(0, a[0] - 2); q <= Math.min(n - 1, stepAt[j][1] + 2); q++) kill[q] = 1; done = true; i = j; break; }
      if (!done) for (let q = Math.max(0, a[0] - 3); q <= Math.min(n - 1, a[1] + 3); q++) kill[q] = 1; }
    for (let q = 0; q < n; q++) if (kill[q]) { if (o.why && hf[q] === hf[q]) o.why.step++; hf[q] = NaN; hq[q] = NaN; xf[q] = NaN; ho[q] = NaN; } }
  // what passes under the road without the map calling the road a bridge there (a tunnel's way, a way a layer below):
  // the survey's ground there is the way's below and the cutting down to it - nothing kept 25 m either side of it
  if (o.net) for (const [d, hw] of r75Under(RX, RZ, cum, ways, segW, o.net)) for (let q = Math.max(0, Math.floor((d - hw) / hd)); q <= Math.min(n - 1, Math.ceil((d + hw) / hd)); q++) { if (o.why && hf[q] === hf[q]) o.why.under++; hf[q] = NaN; hq[q] = NaN; xf[q] = NaN; ho[q] = NaN; }
  // the shoulders of what was left out: the survey's ground falls away towards a bridge's ravine or an underpass's
  // cutting before the map's structure begins, and climbs out of it after. Beside every stretch left out (3 stations
  // or more), the 12 stations next to it are held against the road's own line there - a parabola through the
  // stations 24 to 80 m away on that side, run on towards the gap - and those more than 0.35 m off it are left out too
  { const gaps = []; for (let q = 0; q < n; q++) { if (hf[q] === hf[q]) continue; let e = q; while (e + 1 < n && !(hf[e + 1] === hf[e + 1])) e++; if (e - q >= 2) gaps.push([q, e]); q = e; }
    const kill = new Uint8Array(n), prune = (edge, dir) => { const X = [], Y = []; for (let k = 13; k <= 40; k++) { const q = edge + dir * k; if (q < 0 || q >= n) break; if (hf[q] === hf[q]) { X.push(k); Y.push(hf[q]); } }
      if (X.length < 12) return; let s0 = 0, s1 = 0, s2 = 0, s3 = 0, s4 = 0, t0 = 0, t1 = 0, t2 = 0; for (let i = 0; i < X.length; i++) { const x = X[i] - 26, y = Y[i], x2 = x * x; s0++; s1 += x; s2 += x2; s3 += x2 * x; s4 += x2 * x2; t0 += y; t1 += x * y; t2 += x2 * y; }
      const det = s0 * (s2 * s4 - s3 * s3) - s1 * (s1 * s4 - s3 * s2) + s2 * (s1 * s3 - s2 * s2); if (Math.abs(det) < 1e-6) return;
      const a = (t0 * (s2 * s4 - s3 * s3) - s1 * (t1 * s4 - s3 * t2) + s2 * (t1 * s3 - s2 * t2)) / det, b = (s0 * (t1 * s4 - t2 * s3) - t0 * (s1 * s4 - s3 * s2) + s2 * (s1 * t2 - s2 * t1)) / det, c = (s0 * (s2 * t2 - s3 * t1) - s1 * (s1 * t2 - s2 * t1) + t0 * (s1 * s3 - s2 * s2)) / det;
      for (let k = 1; k <= 12; k++) { const q = edge + dir * k; if (q < 0 || q >= n || !(hf[q] === hf[q])) continue; const x = k - 26; if (Math.abs(hf[q] - (a + b * x + c * x * x)) > 0.35) kill[q] = 1; } };
    for (const [a, b] of gaps) { prune(a, -1); prune(b, 1); }
    for (let q = 0; q < n; q++) if (kill[q]) { if (o.why) o.why.shoulder = (o.why.shoulder || 0) + 1; hf[q] = NaN; hq[q] = NaN; xf[q] = NaN; ho[q] = NaN; } }
  // (a stretch of under 50 m read on its own, nothing either side of it, is a patch of hillside that happened to pass
  // for a road: left out. A hole of one or two stations does not end a stretch)
  { for (let q = 0; q < n; q++) { if (!(hf[q] === hf[q])) continue; let e = q, last = q, cnt = 0; while (e < n && e - last <= 3) { if (hf[e] === hf[e]) { last = e; cnt++; } e++; }
      if (cnt < 25) for (let j = q; j <= last; j++) { if (o.why && hf[j] === hf[j]) o.why.patch = (o.why.patch || 0) + 1; hf[j] = NaN; hq[j] = NaN; xf[j] = NaN; ho[j] = NaN; } q = last; } }
  let ok = 0; for (let q = 0; q < n; q++) if (hf[q] === hf[q]) ok++;
  if (o.keep) o.keep.S = S, o.keep.NL = NL, o.keep.c0 = c0;
  return ok < 8 ? null : { hf, hq, xf, ho, hd, hz, hs: Math.round(ok / n * 100) / 100 };
}
// where the map's other ways (net: the pack's network) cross under the course's line: [how far along it, half the stretch to leave out]
function r75Under(RX, RZ, cum, ways, segW, net) {
  const CELL = 64, G = new Map(), out = [], key = (i, j) => i * 65536 + j;
  for (let k = 0; k + 1 < RX.length; k++) { const i0 = Math.floor(Math.min(RX[k], RX[k + 1]) / CELL), i1 = Math.floor(Math.max(RX[k], RX[k + 1]) / CELL), j0 = Math.floor(Math.min(RZ[k], RZ[k + 1]) / CELL), j1 = Math.floor(Math.max(RZ[k], RZ[k + 1]) / CELL);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const q = key(i + 32768, j + 32768); let a = G.get(q); if (!a) G.set(q, a = []); a.push(k); } }
  for (const W of net) { if (!W || W.own || !W.x || W.br) continue; const ly = W.ly || 0;
    for (let s = 0; s + 1 < W.x.length; s++) { const ax = W.x[s], az = W.z[s], bx = W.x[s + 1], bz = W.z[s + 1], seen = new Set();
      for (let i = Math.floor(Math.min(ax, bx) / CELL); i <= Math.floor(Math.max(ax, bx) / CELL); i++) for (let j = Math.floor(Math.min(az, bz) / CELL); j <= Math.floor(Math.max(az, bz) / CELL); j++) for (const k of G.get(key(i + 32768, j + 32768)) || []) { if (seen.has(k)) continue; seen.add(k);
        const t = ((ways[segW[k]] || {}).t) || {}, lyR = parseInt(t.layer, 10) || 0; if (rwYes(t.bridge) || rwYes(t.tunnel) || !(W.tu || ly < lyR)) continue;
        const cx = RX[k], cz = RZ[k], dx = RX[k + 1] - cx, dz = RZ[k + 1] - cz, ex = bx - ax, ez = bz - az, den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
        const u = ((ax - cx) * ez - (az - cz) * ex) / den, v = ((ax - cx) * dz - (az - cz) * dx) / den; if (u < 0 || u > 1 || v < 0 || v > 1) continue;
        out.push([cum[k] + u * Math.hypot(dx, dz), (W.w || 6) / 2 + 25]); } } }
  return out;
}
// the survey's reading at d along the map's line: [height (as the pack's profile: less y0), how sure, the fall across],
// or null where there is none on either side
function r75HAt(C, d, out) {
  const H = C.hf; if (!H) return null; const f = d / (C.hd || 2), k = Math.floor(f); if (k < 0 || k >= H.length) return null;
  const k1 = Math.min(H.length - 1, k + 1), a = H[k], b = H[k1], t = f - k, ga = a === a, gb = b === b; if (!ga && !gb) return null;
  if (ga && gb) { out[0] = a + (b - a) * t; out[1] = C.hq[k] + (C.hq[k1] - C.hq[k]) * t; const xa = C.xf[k], xb = C.xf[k1]; out[2] = xa === xa && xb === xb ? xa + (xb - xa) * t : xa === xa ? xa : xb; }
  else { const j = ga ? k : k1; out[0] = H[j]; out[1] = C.hq[j] * 1.5; out[2] = C.xf[j]; }
  return out;
}
// How far along the map's line each point of the laid line is. The laid line rounds the map's corners, a long arc
// where two long runs meet; rwHeights' own reckoning takes every point of such an arc to lie on the run after the
// corner, so all the arc before it reads the corner's own height and then steps - nothing, smoothed over 90 m, but a
// step of metres in the survey's reading. Here each point is where it lies nearest the map's line (the runs about its
// own corner), kept with the line (CL._al75) and the course (C._al75, not written out with it)
function r75Al(C, CL) {
  if (CL._al75) return CL._al75; const R = C.r, nR = R.x.length, cum = new Float64Array(nR); for (let k = 1; k < nR; k++) cum[k] = cum[k - 1] + Math.hypot(R.x[k] - R.x[k - 1], R.z[k] - R.z[k - 1]);
  // (and where it follows on from the point before: round a hairpin the other arm can lie nearer than the point's own)
  const n = CL.n, al = new Float64Array(n); let vp = -1;
  for (let m = 0; m < n; m++) { const v0 = Math.min(CL.v[m], nR - 2), pred = m ? al[m - 1] + Math.hypot(CL.x[m] - CL.x[m - 1], CL.z[m] - CL.z[m - 1]) : 0; let bd = 1e18, ba = 0, bv = v0;
    const lo = Math.max(0, Math.min(v0 - 3, vp >= 0 ? vp - 2 : v0)), hi = Math.min(nR - 2, Math.max(v0 + 2, vp >= 0 ? vp + 4 : v0));
    for (let v = lo; v <= hi; v++) { const ex = R.x[v + 1] - R.x[v], ez = R.z[v + 1] - R.z[v], L2 = ex * ex + ez * ez || 1, t = clamp(((CL.x[m] - R.x[v]) * ex + (CL.z[m] - R.z[v]) * ez) / L2, 0, 1), dx = CL.x[m] - R.x[v] - ex * t, dz = CL.z[m] - R.z[v] - ez * t, a = cum[v] + t * Math.sqrt(L2);
      let d = dx * dx + dz * dz; if (m && Math.abs(a - pred) < 400) d += 0.15 * (a - pred) * (a - pred); if (d < bd) { bd = d; ba = a; bv = v; } }
    al[m] = ba; vp = bv; }
  CL._al75 = al; Object.defineProperty(C, '_al75', { value: al, enumerable: false, writable: true, configurable: true }); return al;
}
// Where the survey shows the road only in stretches, the stretches between are still the coarse model's heights on
// the map's line - a metre or two off the road's own, one way or the other, so each end of such a stretch would be a
// step. The coarse heights of a stretch (D: the heights to lay through; P: the coarse model's at every point; F: where
// the survey was read; T0: bridges and tunnels) are tied to the survey's at its two ends: moved by what the survey's
// road stands over the coarse model at the six points before it and the six after, running evenly from one to the other
function r75Tie(D, P, F, T0, n) {
  const G = new Uint8Array(n), offAt = (a, b) => { const v = []; for (let m = Math.max(0, a); m <= Math.min(n - 1, b); m++) if (F[m] && !T0[m]) v.push(D[m] - P[m]); if (v.length < 2) return NaN; v.sort((p, q) => p - q); return v[v.length >> 1]; };
  for (let m = 0; m < n; m++) { if (F[m]) continue; let e = m; while (e + 1 < n && !F[e + 1]) e++;
    const oa = offAt(m - 6, m - 1), ob = offAt(e + 1, e + 6), ga = oa === oa, gb = ob === ob;
    // (a short one, the survey either side of it - a bridge, an underpass the map does not have: spanned from its ends,
    // the coarse heights in it counting for nothing)
    if (m > 4 && e < n - 5 && e - m < 40) for (let q = m; q <= e; q++) G[q] = 1;
    if (ga || gb) for (let q = m; q <= e; q++) { const t = (q - m + 1) / (e - m + 2); D[q] = P[q] + (ga && gb ? oa + (ob - oa) * t : ga ? oa : ob); }
    m = e; }
  return G;
}
// the line's stiffness (lam: see rwWhit) eased along it: where a supple stretch (the survey's) meets a stiff one (the
// coarse model's, a bridge's), all the bending the stiff one refuses would fall on the first points of the supple
// one - a kink. Its logarithm's mean over 5 points either side
function r75Lam(lam, n) { const L = new Float64Array(n + 1); for (let j = 0; j < n; j++) L[j + 1] = L[j] + Math.log(lam[j]); for (let j = 0; j < n; j++) { const a = Math.max(0, j - 5), b = Math.min(n - 1, j + 5); lam[j] = Math.exp((L[b + 1] - L[a]) / (b - a + 1)); } }
