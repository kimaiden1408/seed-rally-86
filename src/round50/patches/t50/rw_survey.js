// ==== ROUND 50: EVERY ROAD AS WIDE AS IT IS ON THE GROUND ====
// The map (OpenStreetMap) gives the width of few roads: none of the game's public-road courses has a width tag on its
// way, and round the world 0-7 % of the road length in a town has one (24 % in the Cambridge sample, 48 % in the
// Ardeche one). Some countries publish their own surveys, free, and readable by any page:
//   France: IGN's BD TOPO, the national topographic database. Each road section's carriageway width, from shoulder to
//     shoulder (kerb to kerb in towns), to the half metre, with its lane count. By IGN's own description (October 2023)
//     the width was "measured or estimated on the ground or on aerial photographs in part of the cases, and worked out
//     from the number of lanes in the rest". A width of exactly the lane count times 3.5 m is taken to be worked out and
//     is not used; the lane count is used wherever the map has none.
//   Wallonia (Belgium): the PICC, the region's 1:1000 survey. The road's edges ("Voirie - Bord"), by photogrammetry to
//     0.3 m.
//   The Netherlands: the BGT, the large-scale base map every municipality keeps. Each carriageway's surface as an area
//     ("rijbaan"), its parking strips ("parkeervlak") beside it.
//   (Japan's GSI Fundamental Geospatial Data has the road's edges too, but not what they bound: checked against the map's
//     lane counts, Tokyo's edges take in the pavements - a two-lane road 10.7 m across - and Sapporo's do not, 7.5 m;
//     the survey does not say which, so it is not used.)
//   Anywhere: the map's own outline of a road's surface (area:highway), where a mapper has drawn one.
// Each road the course runs on, and each of the other roads near it, is read every RW_SVD metres along its own line:
// where a line across the road there meets the road's edges on either side (or leaves its surface), or the survey's
// width for the section it lies on. A reading is kept only where it agrees with its neighbours and with a road of its
// kind (no narrower than 0.4 of what its class and lanes would give, no wider than 2.6 times and 3 m more); short gaps
// are bridged and short runs dropped. Each road keeps its readings in its pack (sv: the width every RW_SVD m, and how far
// the real middle lies from the map's line), and is laid as wide as they say.
const RW_SVD = 4, RW_SVM = 120; // (metres between readings; how far beside the course the edges and outlines are fetched)
const rwSvSleep = ms => new Promise(r => setTimeout(r, ms));
// (a survey's answer, kept on the page for a month as the map's are; null where it has nothing there)
async function rwSvGet(url, ms) {
  const key = 'sv|' + url; try { const c = await RWDB.get('tile', key); if (c && c.t > Date.now() - 30 * 864e5 && 'j' in c) return c.j; } catch (e) { }
  let err = null;
  for (let k = 0; k < 3; k++) {
    try { const r = await RWNet.get(url, {}, ms || 60000);
      if (r.status === 404) { RWDB.put('tile', key, { t: Date.now(), j: null }); return null; }
      if (r.status === 429 || r.status >= 500) { err = new Error('busy ' + r.status); await rwSvSleep(1500 * (k + 1)); continue; }
      if (!r.ok) throw new Error('answer ' + r.status);
      const j = await r.json(); RWDB.put('tile', key, { t: Date.now(), j }); return j;
    } catch (e) { err = e; if (/answer 4/.test(String(e))) break; await rwSvSleep(700 * (k + 1)); } }
  throw err || new Error('unreachable');
}
const rwSvBox = (b, lonFirst) => (lonFirst ? [b[1], b[0], b[3], b[2]] : b).map(v => v.toFixed(6)).join(',');
// The surveys: kind (attr: a width for each section; edge: the road's edges as lines; area: its surface as areas), what
// the width covers (cw: the carriageway between its shoulders; kk: kerb to kerb, all that is paved), and how a box
// [south, west, north, east] is asked for. Each answers lines ({ L: [[lat, lon]...], ...}) or areas ({ R: rings, f })
const RW_SVS = {
  FR: { id: 'ign', k: 'attr', what: 'cw', deg: 0.03, name: 'IGN BD TOPO',
    async box(b) { const out = [];
      for (let pg = 0; pg < 25; pg++) {
        const u = 'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:troncon_de_route&OUTPUTFORMAT=application/json&COUNT=2000&STARTINDEX=' + pg * 2000 +
          '&PROPERTYNAME=geometrie,largeur_de_chaussee,nombre_de_voies,nature,position_par_rapport_au_sol&BBOX=' + rwSvBox(b) + ',urn:ogc:def:crs:EPSG::4326';
        const j = await rwSvGet(u), F = (j && j.features) || [];
        for (const f of F) { const p = f.properties || {}, g = f.geometry, nat = String(p.nature || ''); if (!g || !/Route|autoroutier|Bretelle|Rond-point/.test(nat)) continue;
          const W = +p.largeur_de_chaussee || 0, n = parseInt(p.nombre_de_voies, 10) || 0, lines = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
          // (a separate carriageway's width takes in its hard shoulder: its line is that carriageway's axis, the
          // hard shoulder included, by IGN's rule - so it is kerb to kerb)
          const two = /2 chauss|autoroutier/.test(nat) ? 1 : 0;
          for (const c of lines) out.push({ id: f.id, L: c.map(q => [q[1], q[0]]), W, n, two, calc: W > 0 && n > 0 && Math.abs(W - 3.5 * n) < 0.01 ? 1 : 0 }); }
        if (F.length < 2000) break; }
      return out; } },
  NL: { id: 'bgt', k: 'area', what: 'kk', deg: 0.006, name: 'BGT (PDOK)',
    async box(b) { const out = []; let u = 'https://api.pdok.nl/lv/bgt/ogc/v1/collections/wegdeel/items?f=json&limit=1000&bbox=' + rwSvBox(b, true);
      for (let pg = 0; u && pg < 40; pg++) { const j = await rwSvGet(u), F = (j && j.features) || [];
        for (const f of F) { const p = f.properties || {}, fn = String(p.functie || ''); if (p.eind_registratie) continue;
          const k = /^(rijbaan|woonerf|overweg|OV-baan)/.test(fn) ? 'cw' : /^parkeervlak/.test(fn) ? 'pk' : null; if (!k) continue;
          const g = f.geometry, polys = !g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
          for (const P of polys) out.push({ id: p.lokaal_id || f.id, R: P.map(r => r.map(q => [q[1], q[0]])), f: k }); }
        const nx = ((j && j.links) || []).find(l => l.rel === 'next'); u = F.length >= 1000 && nx ? nx.href : null; }
      return out; } },
  BE: { id: 'picc', k: 'edge', what: 'kk', deg: 0.008, name: 'PICC (Wallonia)',
    async box(b) { const out = [];
      for (let pg = 0; pg < 20; pg++) { const u = 'https://geoservices.wallonie.be/arcgis/rest/services/TOPOGRAPHIE/PICC_VDIFF/MapServer/20/query?where=NATUR_CODE%3D%27VOB%27&geometry=' + rwSvBox(b, true) +
          '&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&spatialRel=esriSpatialRelIntersects&outFields=OBJECTID&returnGeometry=true&f=geojson&resultRecordCount=2000&resultOffset=' + pg * 2000;
        const j = await rwSvGet(u), F = (j && j.features) || [];
        for (const f of F) { const g = f.geometry; if (!g) continue; const lines = g.type === 'LineString' ? [g.coordinates] : g.type === 'MultiLineString' ? g.coordinates : [];
          for (const c of lines) out.push({ id: (f.properties || {}).OBJECTID || f.id, L: c.map(q => [q[1], q[0]]) }); }
        if (F.length < 2000) break; }
      return out; } }
};
// (the boxes a survey is asked in along the course: stretches of it up to some 600 m, each with mg metres round it)
function rwSvBoxes(X, Z, F, mg, maxL) {
  const out = []; let b = null, run = 0;
  const flush = () => { if (!b) return; const s = F.ll(b[0] - mg, b[3] + mg), n = F.ll(b[2] + mg, b[1] - mg); out.push([s[0], s[1], n[0], n[1]]); b = null; run = 0; };
  for (let k = 0; k < X.length; k++) { const x = X[k], z = Z[k];
    if (!b) b = [x, z, x, z]; else { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], z); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], z); }
    if (k) run += Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]); if (run >= maxL) { flush(); b = [x, z, x, z]; } }
  flush(); return out;
}
// What a survey gives round a course: its lines and areas in the course's frame, indexed in 25 m cells
async function rwSvFetch(src, boxes, F, say) {
  const seen = new Set(), items = [];
  const keep = it => { const id = it.id != null ? String(it.id) + (it.L ? '|' + it.L.length + '|' + it.L[0] : '') : null; if (id && seen.has(id)) return; if (id) seen.add(id); items.push(it); };
  if (src.tiles) { const z = src.tiles, T = new Set();
    for (const b of boxes) { const a = rwTileXY(z, b[2], b[1]).map(Math.floor), c = rwTileXY(z, b[0], b[3]).map(Math.floor); for (let x = a[0]; x <= c[0]; x++) for (let y = a[1]; y <= c[1]; y++) T.add(x + '/' + y); }
    const L = [...T].slice(0, 1200); let done = 0;
    for (let i = 0; i < L.length; i += 6) { await Promise.all(L.slice(i, i + 6).map(async t => { const [x, y] = t.split('/').map(Number); try { for (const it of await src.tile(z, x, y)) keep(it); } catch (e) { } done++; })); say && say(done / L.length); } }
  else { // (each box cut to the survey's most per request)
    const parts = []; for (const b of boxes) { const ns = Math.max(1, Math.ceil((b[2] - b[0]) / src.deg)), ne = Math.max(1, Math.ceil((b[3] - b[1]) / src.deg));
      for (let i = 0; i < ns; i++) for (let j = 0; j < ne; j++) parts.push([b[0] + (b[2] - b[0]) * i / ns, b[1] + (b[3] - b[1]) * j / ne, b[0] + (b[2] - b[0]) * (i + 1) / ns, b[1] + (b[3] - b[1]) * (j + 1) / ne]); }
    let done = 0; for (let i = 0; i < parts.length; i += 3) { await Promise.all(parts.slice(i, i + 3).map(async b => { try { for (const it of await src.box(b)) keep(it); } catch (e) { } done++; })); say && say(done / parts.length); } }
  return rwSvIndex(src, items, F);
}
function rwSvIndex(src, items, F) {
  const IX = { k: src.k, what: src.what, id: src.id, segs: [], polys: [], cells: new Map(), n: items.length }, C = 25;
  const put = (x0, z0, x1, z1, v) => { for (let cx = Math.floor(x0 / C); cx <= Math.floor(x1 / C); cx++) for (let cz = Math.floor(z0 / C); cz <= Math.floor(z1 / C); cz++) { const key = cx * 65536 + cz; let a = IX.cells.get(key); if (!a) IX.cells.set(key, a = []); a.push(v); } };
  for (const it of items) {
    if (it.L) { const P = it.L.map(q => F.xz(q[0], q[1]));
      for (let k = 1; k < P.length; k++) { const a = P[k - 1], b = P[k]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.05) continue; const s = { ax: a[0], az: a[1], bx: b[0], bz: b[1], it }; IX.segs.push(s); put(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1]), s); } }
    else if (it.R) { const rings = it.R.map(r => { const X = new Float64Array(r.length), Z = new Float64Array(r.length); for (let k = 0; k < r.length; k++) { const q = F.xz(r[k][0], r[k][1]); X[k] = q[0]; Z[k] = q[1]; } return { X, Z }; });
      if (!rings.length || rings[0].X.length < 4) continue; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let k = 0; k < rings[0].X.length; k++) { x0 = Math.min(x0, rings[0].X[k]); x1 = Math.max(x1, rings[0].X[k]); z0 = Math.min(z0, rings[0].Z[k]); z1 = Math.max(z1, rings[0].Z[k]); }
      const P = { rings, f: it.f, x0, z0, x1, z1, id: IX.polys.length }; IX.polys.push(P); put(x0, z0, x1, z1, P); } }
  return IX;
}
// (what the index holds within r of a point: each thing once)
function rwSvNear(IX, x, z, r) { const C = 25, out = new Set(); for (let cx = Math.floor((x - r) / C); cx <= Math.floor((x + r) / C); cx++) for (let cz = Math.floor((z - r) / C); cz <= Math.floor((z + r) / C); cz++) { const a = IX.cells.get(cx * 65536 + cz); if (a) for (const v of a) out.add(v); } return out; }
function rwSvInPoly(P, x, z) { if (x < P.x0 || x > P.x1 || z < P.z0 || z > P.z1) return false; let c = false; for (const r of P.rings) { const X = r.X, Z = r.Z; for (let i = 0, j = X.length - 1; i < X.length; j = i++) if ((Z[i] > z) !== (Z[j] > z) && x < (X[j] - X[i]) * (z - Z[i]) / (Z[j] - Z[i]) + X[i]) c = !c; } return c; }
// One road's readings along its line (X, Z in the frame; exp: the width a road of its kind would be). Each reading:
// W (m, 0 none), o (where the real middle is, metres to the left of the map's line as it runs), and for the
// Netherlands the parking strips beside it (pl, pr); for France the survey's lane count (n)
function rwSvRoad(IX, X, Z, exp) {
  const cum = [0]; for (let k = 1; k < X.length; k++) cum.push(cum[k - 1] + Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]));
  const Ltot = cum[cum.length - 1], N = Math.max(1, Math.floor(Ltot / RW_SVD) + 1), W = new Float32Array(N), O = new Float32Array(N), PL = new Float32Array(N), PR = new Float32Array(N), NL = new Int8Array(N);
  let seg = 0; const at = s => { while (seg + 1 < cum.length - 1 && cum[seg + 1] < s) seg++; while (seg > 0 && cum[seg] > s) seg--; const L = cum[seg + 1] - cum[seg] || 1e-9, f = clamp((s - cum[seg]) / L, 0, 1); return [X[seg] + (X[seg + 1] - X[seg]) * f, Z[seg] + (Z[seg + 1] - Z[seg]) * f]; };
  const R = clamp(0.8 * exp + 4, 5, 22), cosE = Math.cos(40 * D2R), cosA = Math.cos(30 * D2R);
  for (let i = 0; i < N; i++) { const s = Math.min(Ltot, i * RW_SVD), p = at(s), a = at(Math.max(0, s - 6)), b = at(Math.min(Ltot, s + 6)); let tx = b[0] - a[0], tz = b[1] - a[1]; const tl = Math.hypot(tx, tz); if (tl < 0.5) continue; tx /= tl; tz /= tl;
    const nx = -tz, nz = tx; // (the left as the line runs)
    if (IX.k === 'attr') { let best = null, bd = 1e9;
      for (const sg of rwSvNear(IX, p[0], p[1], 8)) { const ex = sg.bx - sg.ax, ez = sg.bz - sg.az, L2 = ex * ex + ez * ez, u = clamp(((p[0] - sg.ax) * ex + (p[1] - sg.az) * ez) / L2, 0, 1), d = Math.hypot(p[0] - sg.ax - ex * u, p[1] - sg.az - ez * u), c = Math.abs(ex * tx + ez * tz) / Math.sqrt(L2);
        if (c < cosA || d > 7) continue; const sc = d + 6 * (1 - c); if (sc < bd) { bd = sc; best = sg.it; } }
      if (best) { if (best.W >= 2 && !best.calc) W[i] = best.W; if (best.n > 0) NL[i] = best.n; } continue; }
    if (IX.k === 'edge') { let l = 1e9, r = 1e9;
      for (const sg of rwSvNear(IX, p[0], p[1], R)) { const ex = sg.bx - sg.ax, ez = sg.bz - sg.az, sl = Math.hypot(ex, ez), c = Math.abs(ex * tx + ez * tz) / sl; if (c < cosE) continue;
        const den = nx * ez - nz * ex; if (Math.abs(den) < 1e-9) continue; const t = ((sg.ax - p[0]) * ez - (sg.az - p[1]) * ex) / den, u = ((sg.ax - p[0]) * nz - (sg.az - p[1]) * nx) / den;
        if (u < 0 || u > 1 || Math.abs(t) > R) continue; if (t > 0.3) l = Math.min(l, t); else if (t < -0.3) r = Math.min(r, -t); }
      if (l < 1e8 && r < 1e8) { W[i] = l + r; O[i] = (l - r) / 2; } continue; }
    // (areas: where the line across leaves the carriageway's surface, either side of the point - or of a point a
    // little to one side where the map's line runs just off it)
    const near = [...rwSvNear(IX, p[0], p[1], R)], cw = near.filter(P => P.f === 'cw'), pk = near.filter(P => P.f === 'pk'); if (!cw.length) continue;
    const inCw = (x, z) => { for (const P of cw) if (rwSvInPoly(P, x, z)) return true; return false; }, inPk = (x, z) => { for (const P of pk) if (rwSvInPoly(P, x, z)) return true; return false; };
    let c0 = null; for (const d of [0, 0.6, -0.6, 1.2, -1.2, 1.8, -1.8]) if (inCw(p[0] + nx * d, p[1] + nz * d)) { c0 = d; break; } if (c0 == null) continue;
    // (the crossings of the line across with the surfaces' edges, then walked out from the point)
    const ts = []; for (const P of cw.concat(pk)) for (const r of P.rings) { const Xr = r.X, Zr = r.Z; for (let k = 0, j = Xr.length - 1; k < Xr.length; j = k++) { const ex = Xr[k] - Xr[j], ez = Zr[k] - Zr[j], den = nx * ez - nz * ex; if (Math.abs(den) < 1e-12) continue;
        const t = ((Xr[j] - p[0]) * ez - (Zr[j] - p[1]) * ex) / den, u = ((Xr[j] - p[0]) * nz - (Zr[j] - p[1]) * nx) / den; if (u >= 0 && u <= 1 && Math.abs(t) <= R) ts.push(t); } }
    ts.push(-R, R); ts.sort((a, b) => a - b);
    const walk = (dir, test) => { let e = c0; const T = dir > 0 ? ts.filter(t => t > c0) : ts.filter(t => t < c0).reverse(); let prev = c0;
      for (const t of T) { const m = (prev + t) / 2; if (!test(p[0] + nx * m, p[1] + nz * m)) break; e = t; prev = t; } return e; };
    const eL = walk(1, inCw), eR = walk(-1, inCw); if (eL >= R - 0.01 || eR <= -R + 0.01) continue; W[i] = eL - eR; O[i] = (eL + eR) / 2;
    if (pk.length) { const pkW = (from, dir) => { let e = from, prev = from; const T = dir > 0 ? ts.filter(t => t > from + 1e-6) : ts.filter(t => t < from - 1e-6).reverse(); for (const t of T) { const m = (prev + t) / 2; if (!inPk(p[0] + nx * m, p[1] + nz * m)) break; e = t; prev = t; } return Math.abs(e - from); };
      PL[i] = pkW(eL, 1); PR[i] = pkW(eR, -1); } }
  rwSvClean(W, O, exp, IX.k === 'attr');
  for (let i = 0; i < N; i++) if (!(W[i] > 0)) { O[i] = 0; PL[i] = 0; PR[i] = 0; } else { if (PL[i] > 3.2 || PL[i] < 1.6) PL[i] = 0; if (PR[i] > 3.2 || PR[i] < 1.6) PR[i] = 0; }
  // (the survey's lane count: the commonest along the road)
  let n = 0; { const c = {}; for (let i = 0; i < N; i++) if (NL[i] > 0) c[NL[i]] = (c[NL[i]] || 0) + 1; let bc = 0; for (const k in c) if (c[k] > bc) { bc = c[k]; n = +k; } }
  return { N, W, O, PL, PR, n, len: Ltot };
}
// (readings checked: no narrower than 0.4 of a road of its kind and no wider than 2.6 times and 3 m more; each within
// 0.7 m or 18 % of the middle of its neighbours' over 24 m either way; the kerbs' readings smoothed over five; gaps of
// 28 m or less bridged; runs of fewer than four readings dropped)
function rwSvClean(W, O, exp, attr) {
  const N = W.length, lo = Math.max(2.2, 0.4 * exp), hi = 2.6 * exp + 3;
  for (let i = 0; i < N; i++) if (W[i] > 0 && (W[i] < lo || W[i] > hi)) W[i] = 0;
  const med = (A, i, r) => { const v = []; for (let k = Math.max(0, i - r); k <= Math.min(N - 1, i + r); k++) if (A[k] > 0) v.push(A[k]); if (v.length < 3) return 0; v.sort((a, b) => a - b); return v[v.length >> 1]; };
  if (!attr) { const M = new Float32Array(N); for (let i = 0; i < N; i++) M[i] = W[i] > 0 ? med(W, i, 6) : 0;
    for (let i = 0; i < N; i++) if (W[i] > 0 && (!(M[i] > 0) || Math.abs(W[i] - M[i]) > Math.max(0.7, 0.18 * M[i]))) W[i] = 0;
    const S = new Float32Array(N), SO = new Float32Array(N); for (let i = 0; i < N; i++) { if (!(W[i] > 0)) continue; S[i] = med(W, i, 2) || W[i]; let so = 0, c = 0; for (let k = Math.max(0, i - 2); k <= Math.min(N - 1, i + 2); k++) if (W[k] > 0) { so += O[k]; c++; } SO[i] = so / c; }
    for (let i = 0; i < N; i++) { W[i] = S[i]; O[i] = SO[i]; } }
  for (let i = 0; i < N;) { if (W[i] > 0) { i++; continue; } let j = i; while (j < N && !(W[j] > 0)) j++;
    if (i > 0 && j < N && j - i <= 7) for (let k = i; k < j; k++) { const f = (k - i + 1) / (j - i + 1); W[k] = W[i - 1] + (W[j] - W[i - 1]) * f; O[k] = O[i - 1] + (O[j] - O[i - 1]) * f; }
    i = j; }
  for (let i = 0; i < N;) { if (!(W[i] > 0)) { i++; continue; } let j = i; while (j < N && W[j] > 0) j++; if (j - i < 4) for (let k = i; k < j; k++) W[k] = 0; i = j; }
}
// (readings kept as runs: each value to the decimetre and how many readings in a row have it)
function rwSvEnc(A, N) { const out = []; let last = null, c = 0; for (let i = 0; i < N; i++) { const v = Math.round((A[i] || 0) * 10); if (v === last) c++; else { if (c) out.push(c, last); last = v; c = 1; } } if (c) out.push(c, last); return out; }
function rwSvDec(R, N) { const A = new Float32Array(N); let k = 0; for (let i = 0; i + 1 < (R || []).length; i += 2) for (let c = 0; c < R[i] && k < N; c++) A[k++] = R[i + 1] / 10; return A; }
// a road's surveyed width at s metres along its line (0 where there is no reading)
function rwSvAt(sv, s) { if (!sv) return 0; if (!sv._W) { sv._W = rwSvDec(sv.W, sv.N); sv._O = sv.o ? rwSvDec(sv.o, sv.N) : null; }
  const f = s / (sv.d || RW_SVD), i = Math.floor(f), A = sv._W; if (i < 0 || i >= sv.N) return 0; const a = A[i], b = i + 1 < sv.N ? A[i + 1] : a; if (!(a > 0)) return b > 0 && f - i > 0.5 ? b : 0; if (!(b > 0)) return a; return a + (b - a) * (f - i); }
function rwSvOff(sv, s) { if (!sv || !sv.o) return 0; rwSvAt(sv, 0); const i = clamp(Math.round(s / (sv.d || RW_SVD)), 0, sv.N - 1); return sv._O ? sv._O[i] : 0; }
// The surveys for a pack: every road of the course and of its network read, its readings kept with it (sv), and the
// survey's lane count kept as the way's 'sv:lanes' where the map gives none. Areas the map draws (area:highway) are read
// first, everywhere; then the country's survey where the map's gave nothing. ah: the map's road areas, as lat/lon rings
async function rwSurveyPack(K, F, say, ah) {
  const cc = String(K.cc || rwCountryOf(K) || '').toUpperCase(), src = RW_SVS[cc], stat = { cc, src: src ? src.id : null, ways: 0, net: 0, km: 0, kmW: 0, items: 0, ah: 0 };
  rwUseRules(K); const narrow = RW_NARROW.has(rwLookFor(K.o[0], K.o[1], 0, false));
  const roads = []; for (const W of K.ways || []) { const hw = String((W.t || {}).highway || ''); if (!hw || hw === 'raceway' || !RW_SVCARS.test(hw)) continue; roads.push({ o: W, t: W.t, x: W.x, z: W.z, course: 1 }); }
  for (const L of K.net || []) { if (L.foot || L.own || !RW_SVCARS.test(String(L.hw || ''))) continue; roads.push({ o: L, t: { highway: L.hw, lanes: L.ln ? String(L.ln) : undefined, oneway: L.one ? 'yes' : undefined }, x: L.x, z: L.z, w: L.w, course: 0 }); }
  const IXs = [];
  if (ah && ah.length) { const items = ah.map((R, k) => ({ id: 'ah' + k, R, f: 'cw' })); IXs.push(rwSvIndex({ k: 'area', what: 'kk', id: 'osm' }, items, F)); stat.ah = ah.length; }
  if (src) { const X = K.r.x, Z = K.r.z, boxes = rwSvBoxes(X, Z, F, src.k === 'attr' ? RW_COR : RW_SVM, src.k === 'attr' ? 2500 : 600);
    try { const IX = await rwSvFetch(src, boxes, F, say); stat.items = IX.n; if (IX.n) IXs.push(IX); } catch (e) { stat.err = String(e && e.message || e).slice(0, 80); } }
  if (!IXs.length) return stat;
  for (const rd of roads) { const exp = rd.course ? rwWidthOf(rd.t, narrow) : (rd.w || rwWidthOf(rd.t, narrow)); let got = null, ix = null, lanes = 0;
    for (const IX of IXs) { const r = rwSvRoad(IX, rd.x, rd.z, exp); if (r.n) lanes = lanes || r.n; let c = 0; for (let i = 0; i < r.N; i++) if (r.W[i] > 0) c++; if (c >= 4 && (!got || c > got.c)) { got = { r, c }; ix = IX; } }
    const len = rd.x.length > 1 ? (() => { let s = 0; for (let k = 1; k < rd.x.length; k++) s += Math.hypot(rd.x[k] - rd.x[k - 1], rd.z[k] - rd.z[k - 1]); return s; })() : 0; stat.km += len / 1000;
    if (lanes && !(rd.t.lanes > 0) && rd.o.t) rd.o.t['sv:lanes'] = String(lanes); else if (lanes && !rd.course && !rd.o.ln0) { rd.o.ln0 = rd.o.ln; }
    if (!got) { delete rd.o.sv; continue; } const r = got.r, sv = { d: RW_SVD, N: r.N, W: rwSvEnc(r.W, r.N), s: ix.id, m: ix.id === 'ign' ? 'cw' : 'kk' };
    if (ix.k !== 'attr') sv.o = rwSvEnc(r.O, r.N); if (ix.id === 'bgt') { let any = false; for (let i = 0; i < r.N; i++) if (r.PL[i] || r.PR[i]) { any = true; break; } if (any) { sv.pl = rwSvEnc(r.PL, r.N); sv.pr = rwSvEnc(r.PR, r.N); } }
    if (ix.id === 'ign') { // (a separate carriageway's: kerb to kerb, its hard shoulder in it)
      let two = 0, c = 0; for (const sg of ix.segs) { if (sg.it.two && rwSvNear(ix, rd.x[0], rd.z[0], 10).has(sg)) { two = 1; break; } if (++c > 40000) break; } if (two || /^(motorway|trunk)$/.test(String(rd.t.highway).replace('_link', '')) && rwLaneTags(rd.t).one) sv.m = 'kk'; }
    rd.o.sv = sv; stat.kmW += got.c * RW_SVD / 1000; if (rd.course) stat.ways++; else stat.net++; }
  stat.km = +stat.km.toFixed(1); stat.kmW = +stat.kmW.toFixed(1); return stat;
}
const RW_SVCARS = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|service|road|busway)(_link)?$/;
// The course's surveyed widths, per laid point (rwLayout): each point's way's reading where it lies along that way
// (0 where none), what it covers (cw or kk), and the real middle's place left of the map's line
function rwSvCourse(C, CL) {
  const n = CL.n, R = C.r, out = { W: new Float32Array(n), kk: new Uint8Array(n), any: 0 }, cache = new Map();
  const prep = W => { let c = cache.get(W); if (c) return c; const cum = [0]; for (let k = 1; k < W.x.length; k++) cum.push(cum[k - 1] + Math.hypot(W.x[k] - W.x[k - 1], W.z[k] - W.z[k - 1])); cache.set(W, c = { cum }); return c; };
  for (let m = 0; m < n; m++) { const v = clamp(CL.v[m], 0, R.w.length - 1), W = C.ways[R.w[v]]; if (!W || !W.sv || W.x.length < 2) continue; const P = prep(W), x = CL.x[m], z = CL.z[m]; let bd = 1e18, bs = 0;
    for (let k = 0; k + 1 < W.x.length; k++) { const ax = W.x[k], az = W.z[k], ex = W.x[k + 1] - ax, ez = W.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, u = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = (x - ax - ex * u) ** 2 + (z - az - ez * u) ** 2; if (d < bd) { bd = d; bs = P.cum[k] + Math.sqrt(L2) * u; } }
    if (bd > 64) continue; const w = rwSvAt(W.sv, bs); if (w > 0) { out.W[m] = w; out.kk[m] = W.sv.m === 'kk' ? 1 : 0; out.any++; } }
  return out;
}
// (a road's paved width and painted width from its surveyed one: the carriageway between its shoulders gets its class's
// paved shoulders beside it; kerb to kerb is all of it, its shoulders and parking inside)
function rwSvWidths(t, w, kk) { const C = rwClassOf(t), sh = C.sh || 0; return kk ? { w, wl: Math.max(w * 0.6, w - 2 * sh) } : { w: w + 2 * sh, wl: w }; }
// (a side road's surveyed width just off the course: its first reading 6 to 30 m along it from the junction)
function rwSvSpurW(W, at, dir) { if (!W || !W.sv || W.x.length < 2) return 0; let s0 = 0; for (let k = 1; k <= at && k < W.x.length; k++) s0 += Math.hypot(W.x[k] - W.x[k - 1], W.z[k] - W.z[k - 1]);
  for (let off = 6; off <= 30; off += 4) { const v = rwSvAt(W.sv, s0 + dir * off); if (v > 0) return v; } return 0; }
// The tags of a road's parts a pack keeps of its ways, beside round 46's and 48's: turn lanes, lanes that change, bus and
// cycle lanes, parking, shoulders, sidewalks, where the map's line lies across the road; an older pack brought up to date
// from the map by way id (see harness/enrich50.js)
const RW_TAGS50 = ['turn:lanes', 'turn:lanes:forward', 'turn:lanes:backward', 'turn:lanes:both_ways', 'change:lanes', 'change:lanes:forward', 'change:lanes:backward',
  'lanes:bus', 'lanes:psv', 'lanes:bus:forward', 'lanes:bus:backward', 'lanes:psv:forward', 'lanes:psv:backward', 'bus:lanes', 'psv:lanes', 'bus:lanes:forward', 'bus:lanes:backward', 'psv:lanes:forward', 'psv:lanes:backward',
  'busway', 'busway:left', 'busway:right', 'busway:both', 'cycleway', 'cycleway:left', 'cycleway:right', 'cycleway:both', 'cycleway:width', 'cycleway:left:width', 'cycleway:right:width', 'cycleway:both:width',
  'parking:left', 'parking:right', 'parking:both', 'parking:left:orientation', 'parking:right:orientation', 'parking:both:orientation', 'parking:lane:left', 'parking:lane:right', 'parking:lane:both',
  'shoulder', 'shoulder:left', 'shoulder:right', 'shoulder:both', 'shoulder:width', 'shoulder:left:width', 'shoulder:right:width', 'sidewalk', 'sidewalk:left', 'sidewalk:right', 'sidewalk:both',
  'placement', 'placement:forward', 'placement:backward', 'width:lanes:both_ways', 'maxwidth', 'source:width'];
function rwEnrich50(K, tags) { let n = 0; for (const W of K.ways) { const t = tags[W.id]; if (!t) continue; n++; for (const k of RW_TAGS50) if (t[k] != null) W.t[k] = String(t[k]).slice(0, 60); } return n; }
// (who measured the widths: for the pack's credits)
const RW_SVCRED = { ign: 'widths: IGN BD TOPO (Licence Ouverte 2.0)', bgt: 'widths: BGT, PDOK (CC0)', picc: 'widths: PICC, SPW Wallonie', gsi: 'widths: 国土地理院 基盤地図情報 (GSI)', osm: '' };
