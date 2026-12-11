// ==== Round 89: the Earth, streamed (its worker) ====
// The whole Earth at 1:1, fetched and built here off the page's thread, a piece at a time as the car goes: the land's
// heights (Mapterhorn's terrain tiles, lidar where a country has it; AWS Terrain Tiles where those fail), its roads,
// buildings and water (Overture Maps' PMTiles: one HTTP range for each square's data), its colour seen from space
// (Sentinel-2 cloudless 2016 by EOX, on the page). Every place is a tile of the Web Mercator grid: the land in squares
// of zoom 8 down to 17 (a quadtree, finer near the camera), the roads and buildings in squares of zoom 14 (2.4 km of the
// grid, about 2 km on the ground at 35 degrees). What is built goes back to the page as typed arrays (transferred, not
// copied): each piece in its own frame, x east and z south of its tile's north-west corner in the grid's metres times
// the frame's scale kB (cos of the latitude the page's frame is set at), heights in metres over the sea.
'use strict';
const RE = 6378137, HALF = Math.PI * RE, CIRC = 2 * HALF, D2R = Math.PI / 180;
let CFG = { ov: 'https://tiles.overturemaps.org/2026-11-18.0/', dem: 'https://tiles.mapterhorn.com/', aws: 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/', demMax: 16, near: 17 };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const tsz = z => CIRC / Math.pow(2, z); // (a tile's side at zoom z, in the grid's metres)
const latOfMY = my => (2 * Math.atan(Math.exp(my / RE)) - Math.PI / 2) / D2R;
function hashU(a, b, c) { let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 1013904223)) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
// (whether the triangle a, b, c - each x, z - faces up as wound: y up, x east, z south)
const faceUp = (ax, az, bx, bz, cx, cz) => (bz - az) * (cx - ax) - (bx - ax) * (cz - az) > 0;

// ---- fetching: retried, a range when asked for one; null for a tile that is not there (404) ----
// (in the artifact's page the map's servers are out of reach: the answers they gave for its places, packed with the game,
// are asked of the page instead - see EARTH.packBytes - and anything not packed is not there)
let packN = 0; const packWait = new Map();
function askPack(url, range) { const id = ++packN; return new Promise(res => { packWait.set(id, res); postMessage({ k: 'pack', id, url, range: range || null }); }); }
const NOPACK = {}; // (an answer the place's pack does not hold: past its edge - not a tile that is not there)
async function getBuf(url, range, tries) {
  if (CFG.pack) { const b = await askPack(url, range); if (b === NOPACK) throw new Error('nopack'); return b; }
  const n = tries || 3;
  for (let a = 0; a < n; a++) {
    try {
      const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, to = ctl ? setTimeout(() => ctl.abort(), 40000) : 0;
      const r = await fetch(url, { headers: range ? { Range: 'bytes=' + range[0] + '-' + (range[0] + range[1] - 1) } : undefined, signal: ctl ? ctl.signal : undefined, mode: 'cors', credentials: 'omit' });
      if (to) clearTimeout(to);
      if (r.status === 404 || r.status === 204) return null;
      if (!r.ok) throw new Error('HTTP ' + r.status);
      let b = await r.arrayBuffer(); if (range && r.status === 200 && b.byteLength > range[1]) b = b.slice(range[0], range[0] + range[1]);
      return b;
    } catch (e) { if (a === n - 1) throw e; await sleep(400 * (a + 1) + Math.random() * 300); }
  }
  return null;
}
async function gunzip(buf) {
  const u = new Uint8Array(buf); if (u.length < 2 || u[0] !== 0x1f || u[1] !== 0x8b) return buf;
  return await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

// ---- PMTiles v3: its header, its directories (cached), a tile's bytes ----
const PMT = {};
function pbVar(p) { let v = 0, s = 1, b; do { b = p.b[p.i++]; v += (b & 127) * s; s *= 128; } while (b >= 128); return v; }
function pmDir(buf) {
  const p = { b: new Uint8Array(buf), i: 0 }, n = pbVar(p), id = new Float64Array(n), rl = new Float64Array(n), len = new Float64Array(n), off = new Float64Array(n); let last = 0;
  for (let k = 0; k < n; k++) { last += pbVar(p); id[k] = last; }
  for (let k = 0; k < n; k++) rl[k] = pbVar(p);
  for (let k = 0; k < n; k++) len[k] = pbVar(p);
  for (let k = 0; k < n; k++) { const v = pbVar(p); off[k] = v === 0 && k > 0 ? off[k - 1] + len[k - 1] : v - 1; }
  return { n, id, rl, len, off };
}
function pmFind(D, t) {
  let m = 0, n = D.n - 1;
  while (m <= n) { const k = (m + n) >> 1, c = t - D.id[k]; if (c > 0) m = k + 1; else if (c < 0) n = k - 1; else return k; }
  if (n >= 0) { if (D.rl[n] === 0) return n; if (t - D.id[n] < D.rl[n]) return n; }
  return -1;
}
function zxyId(z, x, y) {
  let acc = 0; for (let t = 0; t < z; t++) acc += Math.pow(4, t);
  const n = Math.pow(2, z); let tx = x, ty = y, d = 0;
  for (let s = n / 2; s >= 1; s /= 2) { const rx = (tx & s) > 0 ? 1 : 0, ry = (ty & s) > 0 ? 1 : 0; d += s * s * ((3 * rx) ^ ry);
    if (ry === 0) { if (rx === 1) { tx = s - 1 - tx; ty = s - 1 - ty; } const t = tx; tx = ty; ty = t; } }
  return acc + d;
}
const u64 = (v, o) => v.getUint32(o, true) + v.getUint32(o + 4, true) * 4294967296;
function pmSrc(theme) {
  let s = PMT[theme]; if (s) return s; s = PMT[theme] = { url: CFG.ov + theme + '.pmtiles', hp: null, leaves: new Map() };
  s.hp = (async () => { const b = await getBuf(s.url, [0, 16384]); if (!b) throw new Error('no ' + theme); const v = new DataView(b);
    const h = { rootOff: u64(v, 8), rootLen: u64(v, 16), leafOff: u64(v, 40), dataOff: u64(v, 56), ic: v.getUint8(97), tc: v.getUint8(98), minz: v.getUint8(100), maxz: v.getUint8(101) };
    let rb = h.rootOff + h.rootLen <= b.byteLength ? b.slice(h.rootOff, h.rootOff + h.rootLen) : await getBuf(s.url, [h.rootOff, h.rootLen]); if (h.ic === 2) rb = await gunzip(rb); h.root = pmDir(rb); return h; })();
  s.hp.catch(() => { delete PMT[theme]; });
  return s;
}
async function pmTile(theme, z, x, y) {
  const s = pmSrc(theme), h = await s.hp; if (z < h.minz || z > h.maxz) return null;
  const t = zxyId(z, x, y); let D = h.root;
  for (let depth = 0; depth < 4; depth++) {
    const k = pmFind(D, t); if (k < 0) return null;
    if (D.rl[k] > 0) { const b = await getBuf(s.url, [h.dataOff + D.off[k], D.len[k]]); return b && h.tc === 2 ? await gunzip(b) : b; }
    const key = h.leafOff + D.off[k]; let L = s.leaves.get(key);
    if (!L) { L = (async () => { let b = await getBuf(s.url, [key, D.len[k]]); if (h.ic === 2) b = await gunzip(b); return pmDir(b); })(); s.leaves.set(key, L); L.catch(() => s.leaves.delete(key)); if (s.leaves.size > 400) s.leaves.delete(s.leaves.keys().next().value); }
    D = await L;
  }
  return null;
}

// ---- Mapbox vector tiles: layers, their features' tags and geometry (rings or lines in the tile's 4096 units) ----
const TDEC = new TextDecoder();
function pbSkip(p, wt) { if (wt === 0) pbVar(p); else if (wt === 1) p.i += 8; else if (wt === 2) { const n = pbVar(p); p.i += n; } else if (wt === 5) p.i += 4; else p.i = p.b.length; }
function mvt(buf) {
  const p = { b: new Uint8Array(buf), i: 0, dv: new DataView(buf) }, out = {};
  while (p.i < p.b.length) { const t = pbVar(p), f = t >> 3, wt = t & 7; if (f === 3 && wt === 2) { const n = pbVar(p), e = p.i + n, L = mvtLayer(p, e); out[L.name] = L; p.i = e; } else pbSkip(p, wt); }
  return out;
}
function mvtLayer(p, e) {
  const L = { name: '', ext: 4096, keys: [], vals: [], feats: [] };
  while (p.i < e) { const t = pbVar(p), f = t >> 3, wt = t & 7;
    if (f === 1) { const n = pbVar(p); L.name = TDEC.decode(p.b.subarray(p.i, p.i + n)); p.i += n; }
    else if (f === 2) { const n = pbVar(p), fe = p.i + n; L.feats.push(mvtFeat(p, fe)); p.i = fe; }
    else if (f === 3) { const n = pbVar(p); L.keys.push(TDEC.decode(p.b.subarray(p.i, p.i + n))); p.i += n; }
    else if (f === 4) { const n = pbVar(p), ve = p.i + n; L.vals.push(mvtVal(p, ve)); p.i = ve; }
    else if (f === 5) L.ext = pbVar(p); else pbSkip(p, wt); }
  return L;
}
function mvtFeat(p, e) {
  const F = { type: 0, tags: null, geom: null };
  while (p.i < e) { const t = pbVar(p), f = t >> 3, wt = t & 7;
    if ((f === 2 || f === 4) && wt === 2) { const n = pbVar(p), pe = p.i + n, a = []; while (p.i < pe) a.push(pbVar(p)); if (f === 2) F.tags = a; else F.geom = a; }
    else if (f === 3) F.type = pbVar(p); else pbSkip(p, wt); }
  return F;
}
function mvtVal(p, e) {
  let v = null;
  while (p.i < e) { const t = pbVar(p), f = t >> 3, wt = t & 7;
    if (f === 1) { const n = pbVar(p); v = TDEC.decode(p.b.subarray(p.i, p.i + n)); p.i += n; }
    else if (f === 2) { v = p.dv.getFloat32(p.i, true); p.i += 4; } else if (f === 3) { v = p.dv.getFloat64(p.i, true); p.i += 8; }
    else if (f === 4 || f === 5) v = pbVar(p); else if (f === 6) { const z = pbVar(p); v = z % 2 ? -(z + 1) / 2 : z / 2; } else if (f === 7) v = !!pbVar(p); else pbSkip(p, wt); }
  return v;
}
function props(L, F) { const o = {}, t = F.tags || []; for (let k = 0; k + 1 < t.length; k += 2) o[L.keys[t[k]]] = L.vals[t[k + 1]]; return o; }
const zz = n => (n >>> 1) ^ -(n & 1);
function geom(F) { // (each part a flat array x, y, ...; a ring's area sign marks it outer (> 0) or a hole)
  const g = F.geom || [], out = []; let x = 0, y = 0, i = 0, cur = null;
  while (i < g.length) { const c = g[i++], id = c & 7, n = c >> 3;
    if (id === 1) for (let k = 0; k < n; k++) { x += zz(g[i++]); y += zz(g[i++]); cur = [x, y]; out.push(cur); }
    else if (id === 2) for (let k = 0; k < n; k++) { x += zz(g[i++]); y += zz(g[i++]); if (cur) cur.push(x, y); }
    else if (id === 7) { if (cur) cur.closed = true; } else break; }
  return out;
}
function ringArea(r) { let s = 0; for (let i = 0, n = r.length, j = n - 2; i < n; j = i, i += 2) s += r[j] * r[i + 1] - r[i] * r[j + 1]; return s / 2; }
function polys(F) { const P = [], R = geom(F); for (const r of R) { if (r.length < 6) continue; const a = ringArea(r); if (a > 0) P.push([r]); else if (a < 0 && P.length) P[P.length - 1].push(r); } return P; }

// ---- the land's heights: Terrarium tiles decoded to metres (512 px; AWS's 256 px ones stitched four to a tile) ----
const DEM = new Map(), DEMP = new Map(); let demLast = null, demLastK = -1;
const dkey = (z, x, y) => (z * 262144 + x) * 262144 + y;
let decodeN = 0; const decWait = new Map();
async function decodeImg(buf, type) {
  if (typeof OffscreenCanvas !== 'undefined' && typeof createImageBitmap !== 'undefined') {
    const bmp = await createImageBitmap(new Blob([buf], { type }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
    const cv = new OffscreenCanvas(bmp.width, bmp.height), g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0); const d = g.getImageData(0, 0, bmp.width, bmp.height); if (bmp.close) bmp.close(); return d;
  }
  // (no canvas here: the page decodes it)
  const id = ++decodeN; return await new Promise((res, rej) => { decWait.set(id, { res, rej }); postMessage({ k: 'decode', id, buf, type }, [buf]); });
}
function terrarium(d, out, ox, oy, S) { const p = d.data, w = d.width; for (let j = 0; j < d.height; j++) for (let i = 0; i < w; i++) { const o = (j * w + i) * 4; out[(oy + j) * S + ox + i] = p[o] * 256 + p[o + 1] + p[o + 2] / 256 - 32768; } }
// (a tile packed at half its size - the coarser land's, in the artifact: see tools/e89pack.py - doubled back, each pixel
// between the four nearest)
function dem2x(d) { const q = new Float32Array(256 * 256), h = new Float32Array(512 * 512); terrarium(d, q, 0, 0, 256);
  for (let j = 0; j < 512; j++) { const fy = clamp(j / 2 - 0.25, 0, 255), j0 = Math.min(254, Math.floor(fy)), v = fy - j0; for (let i = 0; i < 512; i++) { const fx = clamp(i / 2 - 0.25, 0, 255), i0 = Math.min(254, Math.floor(fx)), u = fx - i0, o = j0 * 256 + i0;
    h[j * 512 + i] = (q[o] * (1 - u) + q[o + 1] * u) * (1 - v) + (q[o + 256] * (1 - u) + q[o + 257] * u) * v; } } return h; }
function demTile(z, x, y) {
  const k = dkey(z, x, y); if (DEM.has(k)) return Promise.resolve(DEM.get(k)); let P = DEMP.get(k); if (P) return P;
  P = (async () => {
    let h = null;
    try { const b = await getBuf(CFG.dem + z + '/' + x + '/' + y + '.webp', null, 2); if (b) { const d = await decodeImg(b, 'image/webp'); if (d.width === 512) { h = new Float32Array(512 * 512); terrarium(d, h, 0, 0, 512); } else if (d.width === 256) h = dem2x(d); } }
    catch (e) { // (Mapterhorn out of reach: AWS's tiles, one zoom finer, four to this one)
      if (z + 1 <= 15) try { h = new Float32Array(512 * 512); let got = 0; for (let q = 0; q < 4; q++) { const qx = q & 1, qy = q >> 1, b = await getBuf(CFG.aws + (z + 1) + '/' + (x * 2 + qx) + '/' + (y * 2 + qy) + '.png', null, 2); if (!b) continue; const d = await decodeImg(b, 'image/png'); if (d.width === 256) { terrarium(d, h, qx * 256, qy * 256, 512); got++; } } if (got < 4) h = null; } catch (e2) { h = null; } }
    DEM.set(k, h); DEMP.delete(k); if (DEM.size > 170) { let n = 0; for (const kk of DEM.keys()) { if (n++ > 30) break; DEM.delete(kk); } demLastK = -1; } return h;
  })();
  DEMP.set(k, P); return P;
}
// (the tiles at zoom z over a box of the grid; one that is missing - beyond the lidar, or the sea - made from its parent,
// once, so the heights at any zoom are a single lookup)
async function demEnsure(z, mx0, my0, mx1, my1) {
  const n = Math.pow(2, z), S = tsz(z), x0 = clamp(Math.floor((mx0 + HALF) / S), 0, n - 1), x1 = clamp(Math.floor((mx1 + HALF) / S), 0, n - 1), y0 = clamp(Math.floor((HALF - my1) / S), 0, n - 1), y1 = clamp(Math.floor((HALF - my0) / S), 0, n - 1);
  const L = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) L.push(demTile(z, x, y).then(async h => { if (h || z === 0) return; const k = dkey(z, x, y); if (DEM.get(k)) return;
    // (in the artifact, past a packed place's edge: the land from the finest packed tile over it, however coarse - see demPix)
    if (CFG.pack) { for (let za = z - 1; za >= Math.max(0, z - 12); za--) if (await demTile(za, x >> (z - za), y >> (z - za))) break; if (DEM.get(k)) return;
      const a = new Float32Array(512 * 512), g = S / 512; for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) a[j * 512 + i] = demAt(z - 1, -HALF + x * S + (i + 0.5) * g, HALF - y * S - (j + 0.5) * g); a.syn = 1; DEM.set(k, a); return; }
    await demEnsure(z - 1, -HALF + x * S + 1, HALF - (y + 1) * S + 1, -HALF + (x + 1) * S - 1, HALF - y * S - 1); if (DEM.get(k)) return;
    const a = new Float32Array(512 * 512), g = S / 512; for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) a[j * 512 + i] = demAt(z - 1, -HALF + x * S + (i + 0.5) * g, HALF - y * S - (j + 0.5) * g); a.syn = 1; DEM.set(k, a); }));
  await Promise.all(L);
}
function demPix(z, I, J) {
  const N = Math.pow(2, z) * 512; if (I < 0) I += N; else if (I >= N) I -= N; if (J < 0) J = 0; else if (J >= N) J = N - 1;
  const tx = Math.floor(I / 512), ty = Math.floor(J / 512), k = dkey(z, tx, ty); let h;
  if (k === demLastK) h = demLast; else { h = DEM.get(k); if (h !== undefined) { demLast = h; demLastK = k; } }
  if (h) return h[(J - ty * 512) * 512 + (I - tx * 512)];
  if (z === 0) return 0; return demAt(z - 1, (I + 0.5) / N * CIRC - HALF, HALF - (J + 0.5) / N * CIRC);
}
function demAt(z, mx, my) {
  const N = Math.pow(2, z) * 512, px = (mx + HALF) / CIRC * N - 0.5, py = (HALF - my) / CIRC * N - 0.5, I = Math.floor(px), J = Math.floor(py), fx = px - I, fy = py - J;
  const a = demPix(z, I, J), b = demPix(z, I + 1, J), c = demPix(z, I, J + 1), d = demPix(z, I + 1, J + 1);
  return (a + (b - a) * fx) * (1 - fy) + (c + (d - c) * fx) * fy;
}

// ---- growable typed arrays, and a mesh builder (positions, normals, uvs, colours, window coordinates, indices) ----
class FBuf { constructor(n, T) { this.T = T || Float32Array; this.a = new this.T(n || 1024); this.n = 0; } grow(k) { if (this.n + k <= this.a.length) return; let m = this.a.length * 2; while (m < this.n + k) m *= 2; const b = new this.T(m); b.set(this.a.subarray(0, this.n)); this.a = b; }
  push(v) { this.grow(1); this.a[this.n++] = v; } push2(a, b) { this.grow(2); this.a[this.n++] = a; this.a[this.n++] = b; } push3(a, b, c) { this.grow(3); const A = this.a, n = this.n; A[n] = a; A[n + 1] = b; A[n + 2] = c; this.n = n + 3; }
  out() { return this.a.slice(0, this.n); } }
class MB {
  constructor(o) { o = o || {}; this.p = new FBuf(4096); this.nm = new FBuf(4096); this.uv = o.uv ? new FBuf(2048) : null; this.c = o.col ? new FBuf(4096, Uint8Array) : null; this.w = o.wn ? new FBuf(4096) : null; this.i = new FBuf(4096, Uint32Array); this.nv = 0; }
  v(x, y, z, nx, ny, nz, u, v, col, wn) { this.p.push3(x, y, z); this.nm.push3(nx, ny, nz); if (this.uv) this.uv.push2(u || 0, v || 0); if (this.c) { const c = col || [200, 200, 200]; this.c.push3(c[0], c[1], c[2]); } if (this.w) { if (wn) this.w.push3(wn[0], wn[1], wn[2]); else this.w.push3(0, 0, 0); } return this.nv++; }
  t(a, b, c) { this.i.push3(a, b, c); }
  out() { if (!this.nv) return null; const nv = this.nv, P = this.p.out(), N = new Int8Array(nv * 3), Nf = this.nm.a; for (let k = 0; k < nv * 3; k++) N[k] = Math.round(clamp(Nf[k], -1, 1) * 127);
    const I = nv < 65536 ? Uint16Array.from(this.i.a.subarray(0, this.i.n)) : this.i.out(), o = { pos: P, nrm: N, idx: I }; if (this.uv) o.uv = this.uv.out(); if (this.c) o.col = this.c.out(); if (this.w) o.wn = this.w.out(); return o; }
}
const bufsOf = (o, L) => { if (!o) return; if (Array.isArray(o)) { for (const q of o) bufsOf(q, L); return; } for (const k of ['pos', 'nrm', 'idx', 'uv', 'col', 'wn', 'inst']) if (o[k] && o[k].buffer && !L.includes(o[k].buffer)) L.push(o[k].buffer); };
// (a square's meshes in four by four chunks, so each can be left out of view - and out of the shadows - on its own; a
// thing goes whole into the chunk its first point is in)
const NCH = 4;
class CM { constructor(o, W) { this.o = o; this.W = W; this.c = new Map(); } ci(x, z) { const q = this.W / NCH; return clamp(Math.floor(x / q), 0, NCH - 1) + NCH * clamp(Math.floor(z / q), 0, NCH - 1); }
  at(x, z) { const ci = this.ci(x, z); let b = this.c.get(ci); if (!b) { b = new MB(this.o); b.ci = ci; b.cache = new Map(); this.c.set(ci, b); } return b; }
  out() { const L = []; for (const [ci, b] of this.c) { const o = b.out(); if (o) { o.ci = ci; L.push(o); } } return L.length ? L : null; } }

// ---- polygon helpers: earcut (mapbox/earcut, ISC licence), clipping to a box ----
function earcut(data, holeIdx, dim) {
  dim = dim || 2; const hasHoles = holeIdx && holeIdx.length, outerLen = hasHoles ? holeIdx[0] * dim : data.length; let outer = ecList(data, 0, outerLen, dim, true); const tris = [];
  if (!outer || outer.next === outer.prev) return tris; let minX, minY, maxX, maxY, inv = 0;
  if (hasHoles) outer = ecHoles(data, holeIdx, outer, dim);
  if (data.length > 80 * dim) { minX = maxX = data[0]; minY = maxY = data[1]; for (let i = dim; i < outerLen; i += dim) { const x = data[i], y = data[i + 1]; if (x < minX) minX = x; if (y < minY) minY = y; if (x > maxX) maxX = x; if (y > maxY) maxY = y; } inv = Math.max(maxX - minX, maxY - minY); inv = inv !== 0 ? 32767 / inv : 0; }
  ecLinked(outer, tris, dim, minX, minY, inv, 0); return tris;
}
function ecList(data, start, end, dim, cw) { let last; if (cw === (ecSigned(data, start, end, dim) > 0)) { for (let i = start; i < end; i += dim) last = ecIns(i, data[i], data[i + 1], last); } else { for (let i = end - dim; i >= start; i -= dim) last = ecIns(i, data[i], data[i + 1], last); } if (last && ecEq(last, last.next)) { ecRem(last); last = last.next; } return last; }
function ecFilter(start, end) { if (!start) return start; if (!end) end = start; let p = start, again; do { again = false; if (!p.st && (ecEq(p, p.next) || ecArea(p.prev, p, p.next) === 0)) { ecRem(p); p = end = p.prev; if (p === p.next) break; again = true; } else p = p.next; } while (again || p !== end); return end; }
function ecLinked(ear, tris, dim, minX, minY, inv, pass) {
  if (!ear) return; if (!pass && inv) ecIndex(ear, minX, minY, inv); let stop = ear, prev, next;
  while (ear.prev !== ear.next) { prev = ear.prev; next = ear.next;
    if (inv ? ecEarH(ear, minX, minY, inv) : ecEar(ear)) { tris.push(prev.i / dim | 0, ear.i / dim | 0, next.i / dim | 0); ecRem(ear); ear = next.next; stop = next.next; continue; }
    ear = next;
    if (ear === stop) { if (!pass) ecLinked(ecFilter(ear), tris, dim, minX, minY, inv, 1); else if (pass === 1) { ear = ecCure(ecFilter(ear), tris, dim); ecLinked(ear, tris, dim, minX, minY, inv, 2); } else if (pass === 2) ecSplit(ear, tris, dim, minX, minY, inv); break; } }
}
function ecEar(ear) { const a = ear.prev, b = ear, c = ear.next; if (ecArea(a, b, c) >= 0) return false; const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy); let p = c.next; while (p !== a) { if (p.x >= x0 && p.x <= x1 && p.y >= y0 && p.y <= y1 && ecInTri(ax, ay, bx, by, cx, cy, p.x, p.y) && ecArea(p.prev, p, p.next) >= 0) return false; p = p.next; } return true; }
function ecEarH(ear, minX, minY, inv) {
  const a = ear.prev, b = ear, c = ear.next; if (ecArea(a, b, c) >= 0) return false; const ax = a.x, bx = b.x, cx = c.x, ay = a.y, by = b.y, cy = c.y, x0 = Math.min(ax, bx, cx), y0 = Math.min(ay, by, cy), x1 = Math.max(ax, bx, cx), y1 = Math.max(ay, by, cy);
  const minZ = ecZ(x0, y0, minX, minY, inv), maxZ = ecZ(x1, y1, minX, minY, inv); let p = ear.prevZ, n = ear.nextZ;
  const hit = q => q.x >= x0 && q.x <= x1 && q.y >= y0 && q.y <= y1 && q !== a && q !== c && ecInTri(ax, ay, bx, by, cx, cy, q.x, q.y) && ecArea(q.prev, q, q.next) >= 0;
  while (p && p.z >= minZ && n && n.z <= maxZ) { if (hit(p)) return false; p = p.prevZ; if (hit(n)) return false; n = n.nextZ; }
  while (p && p.z >= minZ) { if (hit(p)) return false; p = p.prevZ; }
  while (n && n.z <= maxZ) { if (hit(n)) return false; n = n.nextZ; }
  return true;
}
function ecCure(start, tris, dim) { let p = start; do { const a = p.prev, b = p.next.next; if (!ecEq(a, b) && ecInter(a, p, p.next, b) && ecLocIn(a, b) && ecLocIn(b, a)) { tris.push(a.i / dim | 0, p.i / dim | 0, b.i / dim | 0); ecRem(p); ecRem(p.next); p = start = b; } p = p.next; } while (p !== start); return ecFilter(p); }
function ecSplit(start, tris, dim, minX, minY, inv) { let a = start; do { let b = a.next.next; while (b !== a.prev) { if (a.i !== b.i && ecDiag(a, b)) { let c = ecSplitP(a, b); a = ecFilter(a, a.next); c = ecFilter(c, c.next); ecLinked(a, tris, dim, minX, minY, inv, 0); ecLinked(c, tris, dim, minX, minY, inv, 0); return; } b = b.next; } a = a.next; } while (a !== start); }
function ecHoles(data, holeIdx, outer, dim) { const q = []; for (let i = 0; i < holeIdx.length; i++) { const s = holeIdx[i] * dim, e = i < holeIdx.length - 1 ? holeIdx[i + 1] * dim : data.length, L = ecList(data, s, e, dim, false); if (!L) continue; if (L === L.next) L.st = true; q.push(ecLeft(L)); } q.sort((a, b) => a.x - b.x); for (let i = 0; i < q.length; i++) outer = ecHole(q[i], outer); return outer; }
function ecHole(hole, outer) { const br = ecBridge(hole, outer); if (!br) return outer; const r = ecSplitP(br, hole); ecFilter(r, r.next); return ecFilter(br, br.next); }
function ecBridge(hole, outer) {
  let p = outer, qx = -Infinity, m; const hx = hole.x, hy = hole.y;
  do { if (hy <= p.y && hy >= p.next.y && p.next.y !== p.y) { const x = p.x + (hy - p.y) * (p.next.x - p.x) / (p.next.y - p.y); if (x <= hx && x > qx) { qx = x; m = p.x < p.next.x ? p : p.next; if (x === hx) return m; } } p = p.next; } while (p !== outer);
  if (!m) return null; const stop = m, mx = m.x, my = m.y; let tanMin = Infinity; p = m;
  do { if (hx >= p.x && p.x >= mx && hx !== p.x && ecInTri(hy < my ? hx : qx, hy, mx, my, hy < my ? qx : hx, hy, p.x, p.y)) { const tan = Math.abs(hy - p.y) / (hx - p.x); if (ecLocIn(p, hole) && (tan < tanMin || (tan === tanMin && (p.x > m.x || (p.x === m.x && ecArea(m.prev, m, p.prev) < 0 && ecArea(p.next, m, m.next) < 0))))) { m = p; tanMin = tan; } } p = p.next; } while (p !== stop);
  return m;
}
function ecIndex(start, minX, minY, inv) { let p = start; do { if (p.z === 0) p.z = ecZ(p.x, p.y, minX, minY, inv); p.prevZ = p.prev; p.nextZ = p.next; p = p.next; } while (p !== start); p.prevZ.nextZ = null; p.prevZ = null; ecSort(p); }
function ecSort(list) { let i, p, q, e, tail, nm, ps, qs, ins = 1; do { p = list; list = null; tail = null; nm = 0; while (p) { nm++; q = p; ps = 0; for (i = 0; i < ins; i++) { ps++; q = q.nextZ; if (!q) break; } qs = ins; while (ps > 0 || (qs > 0 && q)) { if (ps !== 0 && (qs === 0 || !q || p.z <= q.z)) { e = p; p = p.nextZ; ps--; } else { e = q; q = q.nextZ; qs--; } if (tail) tail.nextZ = e; else list = e; e.prevZ = tail; tail = e; } p = q; } tail.nextZ = null; ins *= 2; } while (nm > 1); return list; }
function ecZ(x, y, minX, minY, inv) { x = (x - minX) * inv | 0; y = (y - minY) * inv | 0; x = (x | (x << 8)) & 0x00FF00FF; x = (x | (x << 4)) & 0x0F0F0F0F; x = (x | (x << 2)) & 0x33333333; x = (x | (x << 1)) & 0x55555555; y = (y | (y << 8)) & 0x00FF00FF; y = (y | (y << 4)) & 0x0F0F0F0F; y = (y | (y << 2)) & 0x33333333; y = (y | (y << 1)) & 0x55555555; return x | (y << 1); }
function ecLeft(start) { let p = start, l = start; do { if (p.x < l.x || (p.x === l.x && p.y < l.y)) l = p; p = p.next; } while (p !== start); return l; }
function ecInTri(ax, ay, bx, by, cx, cy, px, py) { return (cx - px) * (ay - py) >= (ax - px) * (cy - py) && (ax - px) * (by - py) >= (bx - px) * (ay - py) && (bx - px) * (cy - py) >= (cx - px) * (by - py); }
function ecDiag(a, b) { return a.next.i !== b.i && a.prev.i !== b.i && !ecInterP(a, b) && (ecLocIn(a, b) && ecLocIn(b, a) && ecMid(a, b) && (ecArea(a.prev, a, b.prev) || ecArea(a, b.prev, b)) || ecEq(a, b) && ecArea(a.prev, a, a.next) > 0 && ecArea(b.prev, b, b.next) > 0); }
function ecArea(p, q, r) { return (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y); }
function ecEq(a, b) { return a.x === b.x && a.y === b.y; }
const ecSg = v => v > 0 ? 1 : v < 0 ? -1 : 0, ecOn = (p, q, r) => q.x <= Math.max(p.x, r.x) && q.x >= Math.min(p.x, r.x) && q.y <= Math.max(p.y, r.y) && q.y >= Math.min(p.y, r.y);
function ecInter(p1, q1, p2, q2) { const o1 = ecSg(ecArea(p1, q1, p2)), o2 = ecSg(ecArea(p1, q1, q2)), o3 = ecSg(ecArea(p2, q2, p1)), o4 = ecSg(ecArea(p2, q2, q1)); if (o1 !== o2 && o3 !== o4) return true; if (o1 === 0 && ecOn(p1, p2, q1)) return true; if (o2 === 0 && ecOn(p1, q2, q1)) return true; if (o3 === 0 && ecOn(p2, p1, q2)) return true; if (o4 === 0 && ecOn(p2, q1, q2)) return true; return false; }
function ecInterP(a, b) { let p = a; do { if (p.i !== a.i && p.next.i !== a.i && p.i !== b.i && p.next.i !== b.i && ecInter(p, p.next, a, b)) return true; p = p.next; } while (p !== a); return false; }
function ecLocIn(a, b) { return ecArea(a.prev, a, a.next) < 0 ? ecArea(a, b, a.next) >= 0 && ecArea(a, a.prev, b) >= 0 : ecArea(a, b, a.prev) < 0 || ecArea(a, a.next, b) < 0; }
function ecMid(a, b) { let p = a, inside = false; const px = (a.x + b.x) / 2, py = (a.y + b.y) / 2; do { if (((p.y > py) !== (p.next.y > py)) && p.next.y !== p.y && (px < (p.next.x - p.x) * (py - p.y) / (p.next.y - p.y) + p.x)) inside = !inside; p = p.next; } while (p !== a); return inside; }
function ecSplitP(a, b) { const a2 = new ECN(a.i, a.x, a.y), b2 = new ECN(b.i, b.x, b.y), an = a.next, bp = b.prev; a.next = b; b.prev = a; a2.next = an; an.prev = a2; b2.next = a2; a2.prev = b2; bp.next = b2; b2.prev = bp; return b2; }
function ecIns(i, x, y, last) { const p = new ECN(i, x, y); if (!last) { p.prev = p; p.next = p; } else { p.next = last.next; p.prev = last; last.next.prev = p; last.next = p; } return p; }
function ecRem(p) { p.next.prev = p.prev; p.prev.next = p.next; if (p.prevZ) p.prevZ.nextZ = p.nextZ; if (p.nextZ) p.nextZ.prevZ = p.prevZ; }
function ECN(i, x, y) { this.i = i; this.x = x; this.y = y; this.prev = null; this.next = null; this.z = 0; this.prevZ = null; this.nextZ = null; this.st = false; }
function ecSigned(data, start, end, dim) { let s = 0; for (let i = start, j = end - dim; i < end; i += dim) { s += (data[j] - data[i]) * (data[i + 1] + data[j + 1]); j = i; } return s; }
// (a ring clipped to the box x0..x1, z0..z1 - Sutherland-Hodgman; each output edge that runs along the box's side marked)
function clipRing(r, x0, z0, x1, z1) {
  let P = r; const planes = [[0, x0, 1], [0, x1, -1], [1, z0, 1], [1, z1, -1]];
  for (const [ax, v, sg] of planes) { if (P.length < 6) return []; const Q = [], n = P.length;
    for (let i = 0; i < n; i += 2) { const j = (i + 2) % n, ai = P[i + ax], aj = P[j + ax], ini = (ai - v) * sg >= 0, inj = (aj - v) * sg >= 0;
      if (ini) Q.push(P[i], P[i + 1]); if (ini !== inj) { const t = (v - ai) / (aj - ai); Q.push(P[i] + (P[j] - P[i]) * t, P[i + 1] + (P[j + 1] - P[i + 1]) * t); } }
    P = Q; }
  return P;
}
const onSide = (ax, az, bx, bz, x0, z0, x1, z1) => { const e = 1e-3; return (Math.abs(ax - x0) < e && Math.abs(bx - x0) < e) || (Math.abs(ax - x1) < e && Math.abs(bx - x1) < e) || (Math.abs(az - z0) < e && Math.abs(bz - z0) < e) || (Math.abs(az - z1) < e && Math.abs(bz - z1) < e); };
// (a triangle with its attributes, clipped to the box: the pieces inside, each corner [x, y, z, ...attrs])
function clipTri(A, B, C, x0, z0, x1, z1, out) {
  let P = [A, B, C]; const planes = [[0, x0, 1], [0, x1, -1], [2, z0, 1], [2, z1, -1]];
  for (const [ax, v, sg] of planes) { if (P.length < 3) return; const Q = [], n = P.length;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], ia = (a[ax] - v) * sg >= 0, ib = (b[ax] - v) * sg >= 0; if (ia) Q.push(a);
      if (ia !== ib) { const t = (v - a[ax]) / (b[ax] - a[ax]), q = new Array(a.length); for (let k = 0; k < a.length; k++) q[k] = a[k] + (b[k] - a[k]) * t; Q.push(q); } }
    P = Q; }
  for (let k = 1; k + 1 < P.length; k++) out.push([P[0], P[k], P[k + 1]]);
}
// (a polyline clipped to a box: the runs inside)
function clipLine(L, x0, z0, x1, z1) {
  const runs = []; let cur = null;
  for (let i = 0; i + 2 < L.length; i += 2) { let ax = L[i], az = L[i + 1], bx = L[i + 2], bz = L[i + 3], t0 = 0, t1 = 1; const dx = bx - ax, dz = bz - az;
    const lb = (p, q) => { if (p === 0) return q >= 0; const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; } return true; };
    if (!(lb(-dx, ax - x0) && lb(dx, x1 - ax) && lb(-dz, az - z0) && lb(dz, z1 - az))) { cur = null; continue; }
    const sx = ax + dx * t0, sz = az + dz * t0, ex = ax + dx * t1, ez = az + dz * t1;
    if (!cur || t0 > 0) { cur = [sx, sz]; runs.push(cur); } cur.push(ex, ez); if (t1 < 1) cur = null; }
  return runs.filter(r => r.length >= 4);
}

// ---- the roads: Overture's segments of a square (zoom 14), their heights, their meshes ----
const E14 = 4096, ZD = 14, BUFU = 64; // (the tiles' extent; their buffer beyond each side, in its units)
const DRV = { motorway: [14, 9.6, 0], trunk: [12, 8.6, 1], primary: [9.6, 7.4, 2], secondary: [8.2, 6.6, 3], tertiary: [7, 5.8, 4], unclassified: [5.6, 4.6, 5], residential: [5.6, 4.6, 6], living_street: [4.6, 4.2, 7], service: [4.2, 3.8, 8], pedestrian: [5, 4.5, 8], track: [3.3, 3.2, 9], unknown: [5, 4.4, 7] };
const LINKW = [8, 6.4]; // (a ramp: both ways, one way)
const TT = new Map(), TTP = new Map(); // (the transportation squares decoded, compact)
function transTile(x, y) {
  const k = x * 65536 + y; if (TT.has(k)) return Promise.resolve(TT.get(k)); let P = TTP.get(k); if (P) return P;
  P = (async () => { let D = null; try { const b = await pmTile('transportation', ZD, x, y); if (b) D = compactTrans(mvt(b)); else D = { segs: [], cons: new Map(), rail: [] }; } catch (e) { D = null; }
    TTP.delete(k); if (D) { TT.set(k, D); if (TT.size > 60) TT.delete(TT.keys().next().value); } return D; })();
  TTP.set(k, P); return P;
}
function compactTrans(T) {
  const S = T.segment, C = T.connector, segs = [], cons = new Map(), rail = [];
  if (C) for (const F of C.feats) { const p = props(C, F), g = geom(F); if (g.length && p.id) cons.set(p.id, [g[0][0], g[0][1]]); }
  if (S) for (const F of S.feats) { const p = props(S, F); if (p.subtype === 'rail') { const fl = p.rail_flags || ''; if (/is_abandoned|is_disused/.test(fl) && !/between/.test(fl)) continue; for (const l of geom(F)) if (l.length >= 4) rail.push({ id: p.id, cls: p.class, l, flags: fl, lev: p.level_rules || '' }); continue; }
    if (p.subtype !== 'road' || !DRV[p.class]) continue; const fl = p.road_flags || ''; if (/is_abandoned|is_indoor|is_under_construction/.test(fl) && !/between/.test(fl)) continue;
    const L = geom(F).filter(l => l.length >= 4); if (!L.length) continue;
    segs.push({ id: p.id, cls: p.class, sub: p.subclass || '', flags: fl, lev: p.level_rules || '', wid: p.width_rules || '', surf: p.road_surface || '', acc: p.access_restrictions || '', cons: p.connectors || '', name: p['@name'] || '', lines: L }); }
  return { segs, cons, rail };
}
const jparse = s => { if (!s) return null; try { return JSON.parse(s); } catch (e) { return null; } };
// (the frame of square tx, ty: its north-west corner in the grid, the grid's units to the frame's, metres to the frame's)
function frameOf(tx, ty, kB) { const S = tsz(ZD), MX0 = -HALF + tx * S, MY0 = HALF - ty * S, lat = latOfMY(MY0 - S / 2); return { MX0, MY0, S, u: S * kB / E14, W: S * kB, m: kB / Math.cos(lat * D2R), lat, kB }; }
function onewayOf(acc) { if (!acc) return 0; if (/"denied"[^\]]*"heading":"backward"/.test(acc) && !/"mode"/.test(acc.split('backward')[0].slice(-120))) return 1; if (/"denied"[^\]]*"heading":"forward"/.test(acc)) return -1; return 0; }
function surfOf(cls, sj) {
  const v = (sj && sj.length) ? (sj.find(r => !r.between) || sj[0]).value : '';
  if (/asphalt|concrete|paved$|^paved|chipseal|metal|wood/.test(v)) return 0;
  if (/paving_stones|sett|cobble|brick|unhewn|grass_paver/.test(v)) return 3;
  if (/gravel|fine_gravel|compacted|unpaved|pebble|rock/.test(v)) return 1;
  if (/dirt|ground|earth|mud|grass|sand|soil/.test(v)) return 2;
  return cls === 'track' ? 1 : 0;
}
// the road model of square tx, ty: each drivable segment's centreline (resampled every few metres), its kind along it
// (0 at grade, 1 bridge, 2 tunnel), its heights, half width, surface; the junctions; the squares' smoothed land
const RM = new Map();
function roadModel(tx, ty, kB) {
  const key = tx * 65536 + ty + ':' + kB.toFixed(6); let P = RM.get(key); if (P) return P;
  P = buildRoadModel(tx, ty, kB); RM.set(key, P); if (RM.size > 40) RM.delete(RM.keys().next().value); P.catch(() => RM.delete(key)); return P;
}
// (the smoothed land of a square: the heights at zoom 14's pixel corners, blurred over some 10 m - see Sat)
async function smoothLand(tx, ty) {
  const S = tsz(ZD), MX0 = -HALF + tx * S, MY0 = HALF - ty * S, M = 16, N = 512 + 2 * M, g = S / 512;
  await demEnsure(ZD, MX0 - M * g, MY0 - S - M * g, MX0 + S + M * g, MY0 + M * g);
  const raw = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) raw[j * N + i] = demAt(ZD, MX0 + (i - M) * g, MY0 - (j - M) * g);
  const K = 8, sg = 2.5, w = []; let ws = 0; for (let k = -K; k <= K; k++) { const v = Math.exp(-k * k / (2 * sg * sg)); w.push(v); ws += v; } for (let k = 0; k < w.length; k++) w[k] /= ws;
  const tmp = new Float32Array(N * N), out = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let k = -K; k <= K; k++) s += raw[j * N + clamp(i + k, 0, N - 1)] * w[k + K]; tmp[j * N + i] = s; }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (let k = -K; k <= K; k++) s += tmp[clamp(j + k, 0, N - 1) * N + i] * w[k + K]; out[j * N + i] = s; }
  return { MX0, MY0, g, M, N, raw, h: out };
}
function landAt(L, mx, my, raw) { const fi = (mx - L.MX0) / L.g + L.M, fj = (L.MY0 - my) / L.g + L.M, N = L.N, i = clamp(Math.floor(fi), 0, N - 2), j = clamp(Math.floor(fj), 0, N - 2), u = clamp(fi - i, 0, 1), v = clamp(fj - j, 0, 1), H = raw ? L.raw : L.h, o = j * N + i; return (H[o] + (H[o + 1] - H[o]) * u) * (1 - v) + (H[o + N] + (H[o + N + 1] - H[o + N]) * u) * v; }
async function buildRoadModel(tx, ty, kB) {
  const D = await transTile(tx, ty); if (!D) throw new Error('roads unavailable');
  const F = frameOf(tx, ty, kB), L = await smoothLand(tx, ty), u = F.u, m = F.m;
  const toMerc = (x, z) => [F.MX0 + x / kB, F.MY0 - z / kB];
  const Sat = (x, z) => landAt(L, F.MX0 + x / kB, F.MY0 - z / kB, false), Raw = (x, z) => landAt(L, F.MX0 + x / kB, F.MY0 - z / kB, true);
  const jp = /^(-?\d+(\.\d+)?)/;
  const roads = [], cons = new Map(); // (cons: a connector's place in the frame, and the roads that meet there)
  for (const [id, p] of D.cons) cons.set(id, { x: p[0] * u, z: p[1] * u, n: 0, hw: 0, at: [], grade: 0, struct: 0 });
  const japan = F.lat > 24 && F.lat < 46 && F.MX0 / RE / D2R > 122 && F.MX0 / RE / D2R < 146;
  for (const sg of D.segs) {
    const flags = jparse(sg.flags) || [], levs = jparse(sg.lev) || [], cj = jparse(sg.cons) || [], wj = jparse(sg.wid), sj = jparse(sg.surf);
    const isLink = flags.some(f => f.values && f.values.includes('is_link') && !f.between) || sg.sub === 'link', ow = onewayOf(sg.acc), D0 = DRV[sg.cls];
    let wm = isLink ? LINKW[ow ? 1 : 0] : D0[ow ? 1 : 0]; if (sg.sub === 'driveway' || sg.sub === 'alley') wm = 3.2; else if (sg.sub === 'parking_aisle') wm = 5.2;
    if (japan && D0[2] >= 4) wm *= 0.86; const wr = wj && wj.find(r => !r.between); if (wr && wr.value >= 2.5 && wr.value <= 40) wm = wr.value;
    const hw = wm / 2 * m, surf = surfOf(sg.cls, sj);
    for (const line of sg.lines) {
      const n = line.length / 2, X = new Float64Array(n), Z = new Float64Array(n), S = new Float64Array(n);
      for (let k = 0; k < n; k++) { X[k] = line[k * 2] * u; Z[k] = line[k * 2 + 1] * u; if (k) S[k] = S[k - 1] + Math.hypot(X[k] - X[k - 1], Z[k] - Z[k - 1]); }
      if (S[n - 1] < 0.5) continue;
      // (where along the whole segment its connectors lie: their places on this piece of it give its length and its start)
      const anc = []; for (const c of cj) { const C = cons.get(c.connector_id); if (!C) continue; let bd = 1e9, bs = 0; for (let k = 0; k + 1 < n; k++) { const ex = X[k + 1] - X[k], ez = Z[k + 1] - Z[k], L2 = ex * ex + ez * ez || 1e-9, t = clamp(((C.x - X[k]) * ex + (C.z - Z[k]) * ez) / L2, 0, 1), d = Math.hypot(X[k] + ex * t - C.x, Z[k] + ez * t - C.z); if (d < bd) { bd = d; bs = S[k] + t * Math.sqrt(L2); } } if (bd < 1.5) anc.push([c.at, bs, c.connector_id]); }
      let s0 = null, Lf = null; if (anc.length >= 2) { let sa = 0, sb = 0, saa = 0, sab = 0; for (const [a, s] of anc) { sa += a; sb += s; saa += a * a; sab += a * s; } const k = anc.length, den = k * saa - sa * sa; if (Math.abs(den) > 1e-9) { Lf = (k * sab - sa * sb) / den; s0 = (sb - Lf * sa) / k; } if (!(Lf > 0.5)) { Lf = null; s0 = null; } }
      else if (anc.length === 1 && (anc[0][0] === 0 || anc[0][0] === 1)) { // (one end here: if the other is here too, the piece is the whole of it)
        if (anc[0][0] === 0) { s0 = anc[0][1]; Lf = null; } }
      const fr = s => Lf ? (s - s0) / Lf : null; // (the fraction of the whole segment at s along this piece; null if unknown)
      const rangeOf = (list, test) => { const out = []; for (const r of list) { if (!test(r)) continue; if (!r.between) { out.push([-1e9, 1e9]); continue; } if (!Lf) { if (r.between[0] <= 0.02 && r.between[1] >= 0.98) out.push([-1e9, 1e9]); continue; } out.push([s0 + r.between[0] * Lf, s0 + r.between[1] * Lf]); } return out; };
      const brR = rangeOf(flags, r => r.values && r.values.includes('is_bridge')), tuR = rangeOf(flags, r => r.values && r.values.includes('is_tunnel')), lvR = []; for (const r of levs) if (r.value) for (const q of rangeOf([r], () => true)) lvR.push([q[0], q[1], r.value]);
      const kindAt = s => { for (const q of tuR) if (s >= q[0] && s <= q[1]) return 2; for (const q of brR) if (s >= q[0] && s <= q[1]) return 1; return 0; }, levAt = s => { for (const q of lvR) if (s >= q[0] && s <= q[1]) return q[2]; return 0; };
      // (resampled: each stretch between its points in equal parts of no more than 4.5 m, the ends of its bridges and tunnels kept)
      const cuts = new Set(); for (const q of brR.concat(tuR)) for (const v of [q[0], q[1]]) if (v > 0.2 && v < S[n - 1] - 0.2) cuts.add(v);
      const px = [], pz = [], ps = [];
      for (let k = 0; k + 1 < n; k++) { const Lk = S[k + 1] - S[k]; if (Lk < 1e-6) continue; const parts = Math.max(1, Math.ceil(Lk / 6 / (m || 1))), cs = [...cuts].filter(v => v > S[k] && v < S[k + 1]).sort((a, b) => a - b); let ts = []; for (let q = 0; q < parts; q++) ts.push(q / parts); for (const v of cs) ts.push((v - S[k]) / Lk); ts.sort((a, b) => a - b);
        for (const t of ts) { if (ps.length && S[k] + t * Lk - ps[ps.length - 1] < 0.05) continue; px.push(X[k] + (X[k + 1] - X[k]) * t); pz.push(Z[k] + (Z[k + 1] - Z[k]) * t); ps.push(S[k] + t * Lk); } }
      px.push(X[n - 1]); pz.push(Z[n - 1]); ps.push(S[n - 1]);
      const np = px.length, kd = new Uint8Array(np), lv = new Int8Array(np);
      for (let k = 0; k < np; k++) { const s = ps[k], sm = k + 1 < np ? (ps[k] + ps[k + 1]) / 2 : s; kd[k] = kindAt(sm); lv[k] = levAt(sm); }
      if (np >= 2) { kd[np - 1] = kd[np - 2]; lv[np - 1] = lv[np - 2]; }
      const R = { i: roads.length, id: sg.id, cls: sg.cls, rank: D0[2] + (isLink ? 0.5 : 0), sub: sg.sub, ow, hw, wm, surf, name: sg.name, link: isLink, np, x: Float32Array.from(px), z: Float32Array.from(pz), s: Float32Array.from(ps), kd, lv, h: new Float32Array(np), ends: [null, null], cj, Lf, s0 };
      // (the connectors at its ends, as they lie on this piece)
      for (const [a, s, cid] of anc) { const C = cons.get(cid); if (!C) continue; const end = s < 1.5 ? 0 : s > S[n - 1] - 1.5 ? 1 : -1; C.n += end < 0 ? 2 : 1; C.hw = Math.max(C.hw, hw); C.at.push([R.i, end < 0 ? s : end ? S[n - 1] : 0, end]); if (end >= 0) R.ends[end] = cid; }
      roads.push(R);
    }
  }
  // (each connector's kind: where roads at grade meet - a junction to blend - or where a bridge or tunnel meets the land)
  const jun = []; for (const [cid, C] of cons) { if (C.n < 2) continue; let g = 0, st = 0; for (const [ri, s] of C.at) { const R = roads[ri], k = nearIdx(R, s); if (R.kd[k] || (k > 0 && R.kd[k - 1])) st++; else g++; } C.grade = g; C.struct = st; if (g >= 2 && C.n >= 3) { C.R = C.hw + 1.2; jun.push(C); } }
  // (a spatial index of the stretches, for the land's grading, the junctions' blending and what runs under a bridge: 16 m
  // cells over the square and its buffer)
  const CS = 16 * m, W = F.W, off = BUFU * u + 2 * CS, NC = Math.ceil((W + 2 * off) / CS), grid = new Map();
  for (const R of roads) for (let k = 0; k + 1 < R.np; k++) { const r = R.hw + 30 * m, a0 = Math.floor((Math.min(R.x[k], R.x[k + 1]) - r + off) / CS), a1 = Math.floor((Math.max(R.x[k], R.x[k + 1]) + r + off) / CS), b0 = Math.floor((Math.min(R.z[k], R.z[k + 1]) - r + off) / CS), b1 = Math.floor((Math.max(R.z[k], R.z[k + 1]) + r + off) / CS);
    for (let a = Math.max(0, a0); a <= Math.min(NC - 1, a1); a++) for (let b = Math.max(0, b0); b <= Math.min(NC - 1, b1); b++) { const c = b * NC + a; let A = grid.get(c); if (!A) grid.set(c, A = []); A.push(R.i * 65536 + k); } }
  const jgrid = new Map(); for (const J of jun) { const r = J.R + 14 * m, a0 = Math.floor((J.x - r + off) / CS), a1 = Math.floor((J.x + r + off) / CS), b0 = Math.floor((J.z - r + off) / CS), b1 = Math.floor((J.z + r + off) / CS); for (let a = Math.max(0, a0); a <= Math.min(NC - 1, a1); a++) for (let b = Math.max(0, b0); b <= Math.min(NC - 1, b1); b++) { const c = b * NC + a; let A = jgrid.get(c); if (!A) jgrid.set(c, A = []); A.push(J); } }
  const M = { tx, ty, F, L, roads, cons, jun, grid, jgrid, CS, off, NC, Sat, Raw, toMerc, rail: D.rail };
  // (the land under each point: smoothed for a road at grade; the bridges and tunnels: their own heights, below)
  for (const R of roads) for (let k = 0; k < R.np; k++) R.h[k] = Sat(R.x[k], R.z[k]);
  structHeights(M);
  return M;
}
// (the stretches of roads near (x, z): their entries in the index, road * 65536 + stretch)
function nearRoads(M, x, z) { const CS = M.CS, a = Math.floor((x + M.off) / CS), b = Math.floor((z + M.off) / CS); if (a < 0 || b < 0 || a >= M.NC || b >= M.NC) return null; return M.grid.get(b * M.NC + a) || null; }
const nearIdx = (R, s) => { let lo = 0, hi = R.np - 1; while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (R.s[mid] <= s) lo = mid; else hi = mid; } return s - R.s[lo] < R.s[hi] - s ? lo : hi; };
// The heights of the bridges and tunnels. Each run of a road's points that is bridge (or tunnel), with the runs it meets
// at a connector, is one structure; its ends where it meets a road at grade (an abutment, a portal) are held at that
// road's height. Between its ends a structure runs straight from the nearest end to the next nearest (by the way along
// it), as a bridge over a valley or a tunnel through a hill does; a bridge also stands its level's clearance over what is
// under it (5.8 m over a road at grade, 1.6 m over the land, 6.3 m more for each level above the first), never sagging
// from that more than 1.5 % between; a tunnel lies at least 7.5 m under the land where it can. Neither climbs or falls
// from an end faster than 6 %. Each bound comes from every end of the structure at once: a shortest path over the
// structure's points from all of them, each starting at its own height.
function heapPush(H, d, v, s) { H.push([d, v, s]); let i = H.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; const t = H[p]; H[p] = H[i]; H[i] = t; i = p; } }
function heapPop(H) { const top = H[0], last = H.pop(); if (H.length) { H[0] = last; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < H.length && H[l][0] < H[m][0]) m = l; if (r < H.length && H[r][0] < H[m][0]) m = r; if (m === i) break; const t = H[m]; H[m] = H[i]; H[i] = t; i = m; } } return top; }
function structHeights(M) {
  const roads = M.roads, cons = M.cons, Sat = M.Sat, Raw = M.Raw, m = M.F.m, nodes = [], idx = new Map();
  let any = false; for (const R of roads) { for (let k = 0; k + 1 < R.np; k++) if (R.kd[k]) { any = true; break; } if (any) break; } if (!any) return;
  const nid = (ri, k) => { const key = ri * 65536 + k; let v = idx.get(key); if (v === undefined) { v = nodes.length; idx.set(key, v); const R = roads[ri]; nodes.push({ ri, k, x: R.x[k], z: R.z[k], adj: [], end: false, h0: 0, kind: 0, lev: 0 }); } return v; };
  for (const R of roads) for (let k = 0; k + 1 < R.np; k++) { if (!R.kd[k]) continue; const a = nid(R.i, k), b = nid(R.i, k + 1), d = (R.s[k + 1] - R.s[k]) / m; nodes[a].adj.push([b, d]); nodes[b].adj.push([a, d]); for (const v of [a, b]) { nodes[v].kind = nodes[v].kind || R.kd[k]; nodes[v].lev = Math.max(nodes[v].lev, R.lv[k]); } }
  for (const R of roads) for (let k = 0; k < R.np; k++) { const v = idx.get(R.i * 65536 + k); if (v === undefined) continue; if ((k > 0 && !R.kd[k - 1]) || (k + 1 < R.np && !R.kd[k])) { nodes[v].end = true; nodes[v].h0 = R.h[k]; } }
  const conNode = new Map(); for (const R of roads) for (const e of [0, 1]) { const cid = R.ends[e]; if (!cid) continue; const v = idx.get(R.i * 65536 + (e ? R.np - 1 : 0)); if (v === undefined) continue; let L = conNode.get(cid); if (!L) conNode.set(cid, L = []); L.push(v); }
  for (const [cid, L] of conNode) { for (let a = 1; a < L.length; a++) { nodes[L[0]].adj.push([L[a], 0]); nodes[L[a]].adj.push([L[0], 0]); } const C = cons.get(cid); if (C && C.grade > 0) { const h = Sat(nodes[L[0]].x, nodes[L[0]].z); for (const v of L) { nodes[v].end = true; nodes[v].h0 = h; } } }
  const N = nodes.length, req = new Float64Array(N), out = new Float64Array(N);
  const atGradeUnder = (x, z) => { const A = nearRoads(M, x, z); if (!A) return false; for (const e of A) { const R = roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + 3 * m) return true; } return false; };
  for (let v = 0; v < N; v++) { const q = nodes[v], g = Sat(q.x, q.z), r = Raw(q.x, q.z), lev = Math.max(1, q.lev || 1); if (q.kind === 2) req[v] = Math.min(g, r) - 7.5; else req[v] = Math.max(g, r) + (atGradeUnder(q.x, q.z) ? 5.8 : 1.6) + 6.3 * (lev - 1); }
  // (min over sources of val + grade * distance)
  const dij = (srcVal, grade, only) => { const D = new Float64Array(N).fill(Infinity), H = []; for (let v = 0; v < N; v++) { const s0 = srcVal(v); if (s0 === null || (only && nodes[v].kind !== only)) continue; D[v] = s0; heapPush(H, s0, v); }
    while (H.length) { const [d, v] = heapPop(H); if (d > D[v]) continue; for (const [w, len] of nodes[v].adj) { const nd = d + grade * len; if (nd < D[w]) { D[w] = nd; heapPush(H, nd, w); } } } return D; };
  const hiE = dij(v => nodes[v].end ? nodes[v].h0 : null, 0.06), loE = dij(v => nodes[v].end ? -nodes[v].h0 : null, 0.06);
  const envB = dij(v => nodes[v].kind === 1 ? -req[v] : null, 0.015), envT = dij(v => nodes[v].kind === 2 ? req[v] : null, 0.015);
  // (the two nearest ends of each point, by the way along the structure)
  const d1 = new Float64Array(N).fill(Infinity), d2 = new Float64Array(N).fill(Infinity), s1 = new Int32Array(N).fill(-1), s2 = new Int32Array(N).fill(-1), H = [];
  for (let v = 0; v < N; v++) if (nodes[v].end) { d1[v] = 0; s1[v] = v; heapPush(H, 0, v, v); }
  while (H.length) { const [d, v, src] = heapPop(H); if (!((src === s1[v] && d === d1[v]) || (src === s2[v] && d === d2[v]))) continue;
    for (const [w, len] of nodes[v].adj) { const nd = d + len; if (src === s1[w]) { if (nd < d1[w]) { d1[w] = nd; heapPush(H, nd, w, src); } } else if (src === s2[w]) { if (nd < d2[w]) { d2[w] = nd; if (d2[w] < d1[w]) { const td = d1[w], ts = s1[w]; d1[w] = d2[w]; s1[w] = s2[w]; d2[w] = td; s2[w] = ts; } heapPush(H, nd, w, src); } }
      else if (nd < d1[w]) { d2[w] = d1[w]; s2[w] = s1[w]; d1[w] = nd; s1[w] = src; heapPush(H, nd, w, src); } else if (nd < d2[w]) { d2[w] = nd; s2[w] = src; heapPush(H, nd, w, src); } } }
  for (let v = 0; v < N; v++) { const q = nodes[v]; if (q.end) { out[v] = q.h0; continue; }
    const lin = s1[v] >= 0 && s2[v] >= 0 ? (nodes[s1[v]].h0 * d2[v] + nodes[s2[v]].h0 * d1[v]) / (d1[v] + d2[v]) : s1[v] >= 0 ? nodes[s1[v]].h0 : null, hi = hiE[v], lo = isFinite(loE[v]) ? -loE[v] : -Infinity;
    let h; if (q.kind === 2) { const cover = isFinite(envT[v]) ? envT[v] : req[v]; h = lin === null ? cover : Math.min(lin, Math.max(cover, lo)); }
    else { const need = isFinite(envB[v]) ? -envB[v] : req[v]; h = lin === null ? need : Math.max(lin, need); }
    out[v] = clamp(h, lo, hi); }
  // (eased along the structure, its ends held)
  for (let it = 0; it < 8; it++) { const o = Float64Array.from(out); for (let v = 0; v < N; v++) { const q = nodes[v]; if (q.end || q.adj.length < 2) continue; let s = o[v] * 2, w = 2; for (const [a, len] of q.adj) { const k = 1 / (1 + len / 6); s += o[a] * k; w += k; } const lo = isFinite(loE[v]) ? -loE[v] : -Infinity; out[v] = clamp(s / w, lo, hiE[v]); } }
  for (let v = 0; v < N; v++) { const q = nodes[v]; roads[q.ri].h[q.k] = out[v]; }
}
// the road surface's height at a place beside road R's stretch k (t along it, lat across it): flat across, the road's own
// height there - except near a junction at grade, where it eases into the smoothed land itself, the same for every road
// that meets there
function junAt(M, x, z) { const CS = M.CS, a = Math.floor((x + M.off) / CS), b = Math.floor((z + M.off) / CS), A = M.jgrid.get(b * M.NC + a); if (!A) return null; let best = null, bd = 1e9; for (const J of A) { const d = Math.hypot(x - J.x, z - J.z) - J.R; if (d < bd) { bd = d; best = J; } } return best ? { J: best, d: bd } : null; }
function roadY(M, R, k, t, x, z) {
  const hc = R.h[k] + (R.h[Math.min(k + 1, R.np - 1)] - R.h[k]) * t; if (R.kd[Math.min(k, R.np - 2)]) return hc;
  const J = junAt(M, x, z); if (!J) return hc; const w = smooth(0, 12 * M.F.m, J.d); return w >= 1 ? hc : M.Sat(x, z) * (1 - w) + hc * w;
}

// ---- a square's meshes and the physics' data for it ----
const BLD = new Map(); // (buildings squares decoded)
async function buildTile(tx, ty, kB, opt) {
  const M = await roadModel(tx, ty, kB), F = M.F, u = F.u, m = F.m, W = F.W, t0 = Date.now();
  const road = new CM({ uv: true }, W), jmb = new CM({ uv: true }, W), mark = new CM({}, W), st = new CM({ uv: true, col: true }, W), tun = new CM({ uv: true, col: true }, W), glow = [], lamps = [];
  const ptri = new FBuf(65536), pinfo = new FBuf(8192, Uint16Array), walls = new FBuf(16384), wkind = new FBuf(4096, Uint8Array);
  const physTri = (a, b, c, kind, surf, ri) => { ptri.grow(9); for (const q of [a, b, c]) { ptri.a[ptri.n++] = q[0]; ptri.a[ptri.n++] = q[1]; ptri.a[ptri.n++] = q[2]; } pinfo.push(kind | (surf << 2) | (Math.min(ri, 4095) << 4)); };
  const inside = q => q[0] >= 0 && q[0] <= W && q[2] >= 0 && q[2] <= W;
  // (a road triangle: drawn and driven on; whole, its corners shared with its neighbours' (keys ka, kb, kc), else clipped
  // to the square)
  const keepTri = (A, B, C, kind, surf, ri, ka, kb, kc) => {
    const cm = kind === 3 ? jmb : road;
    if (ka != null && inside(A) && inside(B) && inside(C)) { const mb = cm.at((A[0] + B[0] + C[0]) / 3, (A[2] + B[2] + C[2]) / 3), I = [];
      for (const [P, kk] of [[A, ka], [B, kb], [C, kc]]) { let v = mb.cache.get(kk); if (v === undefined) { v = mb.v(P[0], P[1], P[2], P[3], P[4], P[5], P[6], P[7]); mb.cache.set(kk, v); } I.push(v); }
      mb.t(I[0], I[1], I[2]); physTri(A, B, C, kind, surf, ri); return; }
    const out = []; clipTri(A, B, C, 0, 0, W, W, out);
    for (const [a, b, c] of out) { const mb = cm.at((a[0] + b[0] + c[0]) / 3, (a[2] + b[2] + c[2]) / 3), ia = mb.v(a[0], a[1], a[2], a[3], a[4], a[5], a[6], a[7]), ib = mb.v(b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7]), ic = mb.v(c[0], c[1], c[2], c[3], c[4], c[5], c[6], c[7]); mb.t(ia, ib, ic); physTri(a, b, c, kind, surf, ri); } };
  const wall = (ax, az, bx, bz, y0, y1, kind) => { walls.grow(6); const a = walls.a; let n = walls.n; a[n++] = ax; a[n++] = az; a[n++] = bx; a[n++] = bz; a[n++] = y0; a[n++] = y1; walls.n = n; wkind.push(kind); };
  const inSq = (x, z, pad) => x >= -pad && x <= W + pad && z >= -pad && z <= W + pad;
  const BL = await buildingsOf(M, opt, wall), town = BL.n > 350; // (a town's square: its streets lit)
  // (each road's ribbon: three points across - its edges and its crown - at each of its points, joined mitred)
  for (const R of M.roads) {
    const n = R.np; if (n < 2) continue; let any = false; for (let k = 0; k < n; k++) if (inSq(R.x[k], R.z[k], R.hw + 8)) { any = true; break; } if (!any) continue;
    const nx = new Float32Array(n), nz = new Float32Array(n);
    for (let k = 0; k < n; k++) { const a = Math.max(0, k - 1), b = Math.min(n - 1, k + 1); let dx = R.x[b] - R.x[a], dz = R.z[b] - R.z[a], L = Math.hypot(dx, dz) || 1; dx /= L; dz /= L;
      let mx = -dz, mz = dx; if (k > 0 && k < n - 1) { const ax = R.x[k] - R.x[k - 1], az = R.z[k] - R.z[k - 1], la = Math.hypot(ax, az) || 1, bx = R.x[k + 1] - R.x[k], bz = R.z[k + 1] - R.z[k], lb = Math.hypot(bx, bz) || 1, n1x = -az / la, n1z = ax / la, n2x = -bz / lb, n2z = bx / lb, sx = n1x + n2x, sz = n1z + n2z, sl = Math.hypot(sx, sz); if (sl > 0.2) { mx = sx / sl; mz = sz / sl; const c = mx * n1x + mz * n1z; if (c > 0.5) { mx /= c; mz /= c; } } }
      nx[k] = mx; nz[k] = mz; }
    const crown = R.ow || R.hw < 2.2 * m ? 0 : 0.015 * R.hw, V = [];
    for (let k = 0; k < n; k++) { const row = [];
      for (const f of [1, 0, -1]) { const x = R.x[k] + nx[k] * R.hw * f, z = R.z[k] + nz[k] * R.hw * f, kk = Math.min(k, n - 2), t = k === n - 1 ? 1 : 0; let y = roadY(M, R, kk, t, x, z); if (f === 0 && !R.kd[kk]) { const J = junAt(M, x, z); y += crown * (J ? smooth(0, 10 * m, J.d) : 1); } row.push([x, y + 0.03, z, 0, 1, 0, (f + 1) / 2, R.s[k] / (14 * m)]); }
      V.push(row); }
    // (normals from the ribbon itself)
    for (let k = 0; k < n; k++) for (let c = 0; c < 3; c++) { const P = V[k][c], A = V[Math.max(0, k - 1)][c], B = V[Math.min(n - 1, k + 1)][c], L0 = V[k][0], R0 = V[k][2]; const ex = B[0] - A[0], ey = B[1] - A[1], ez = B[2] - A[2], fx = L0[0] - R0[0], fy = L0[1] - R0[1], fz = L0[2] - R0[2]; let qx = ey * fz - ez * fy, qy = ez * fx - ex * fz, qz = ex * fy - ey * fx; if (qy < 0) { qx = -qx; qy = -qy; qz = -qz; } const ql = Math.hypot(qx, qy, qz) || 1; P[3] = qx / ql; P[4] = qy / ql; P[5] = qz / ql; }
    for (let k = 0; k + 1 < n; k++) { const kind = R.kd[k], A = V[k], B = V[k + 1]; let mid = (R.x[k] + R.x[k + 1]) / 2, midz = (R.z[k] + R.z[k + 1]) / 2; if (!inSq(mid, midz, R.hw + 6)) continue;
      const key = (kk, c) => R.i * 4194304 + kk * 4 + c;
      for (const [p, q, r, kp, kq, kr] of [[A[0], A[1], B[0], key(k, 0), key(k, 1), key(k + 1, 0)], [A[1], B[1], B[0], key(k, 1), key(k + 1, 1), key(k + 1, 0)], [A[1], A[2], B[1], key(k, 1), key(k, 2), key(k + 1, 1)], [A[2], B[2], B[1], key(k, 2), key(k + 1, 2), key(k + 1, 1)]]) { if (faceUp(p[0], p[2], q[0], q[2], r[0], r[2])) keepTri(p, q, r, kind, R.surf, R.i, kp, kq, kr); else keepTri(p, r, q, kind, R.surf, R.i, kp, kr, kq); } }
    // (paint: a broken centre line on a road both ways wide enough; edge lines on the bigger roads)
    if (R.surf === 0 && R.cls !== 'service' && R.cls !== 'track' && R.cls !== 'pedestrian') {
      const lines = []; if (!R.ow && R.wm >= 5.4) lines.push([0, 0.12, 3, 6]); if (R.rank <= 3.5 || R.ow) { lines.push([R.hw - 0.35 * m, 0.15, 0, 0]); lines.push([-R.hw + 0.35 * m, 0.15, 0, 0]); }
      if (R.ow && R.wm >= 6.8) { const nl = Math.max(2, Math.round(R.wm / 3.5)); for (let q = 1; q < nl; q++) lines.push([R.hw - 2 * R.hw * q / nl, 0.12, 4, 8]); }
      for (const [off, wd, dash, gap] of lines) { for (let k = 0; k + 1 < n; k++) { if (R.kd[k] === 2) continue; const sa = R.s[k], sb = R.s[k + 1]; const pieces = dash ? [] : [[0, 1]];
          if (dash) { const P = (dash + gap) * m; let s = Math.ceil(sa / P) * P - P; for (; s < sb; s += P) { const a = Math.max(sa, s), b = Math.min(sb, s + dash * m); if (b > a) pieces.push([(a - sa) / (sb - sa), (b - sa) / (sb - sa)]); } }
          for (const [ta, tb] of pieces) { const pts = [];
            for (const t of [ta, tb]) { const x0 = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z0 = R.z[k] + (R.z[k + 1] - R.z[k]) * t, mx = nx[k] + (nx[k + 1] - nx[k]) * t, mz = nz[k] + (nz[k + 1] - nz[k]) * t;
              const J = junAt(M, x0, z0); if (J && J.d < 2.5 * m) { pts.length = 0; break; } for (const s of [-1, 1]) { const o = off + s * wd * m / 2, x = x0 + mx * o, z = z0 + mz * o; pts.push([x, roadY(M, R, k, t, x, z) + 0.045 + (R.kd[k] ? 0 : crown * (1 - Math.abs(o) / R.hw)), z]); } }
            if (pts.length < 4) continue; if (!inSq((pts[0][0] + pts[3][0]) / 2, (pts[0][2] + pts[3][2]) / 2, 0)) continue;
            const mk = mark.at(pts[0][0], pts[0][2]), a = mk.v(pts[0][0], pts[0][1], pts[0][2], 0, 1, 0), b = mk.v(pts[1][0], pts[1][1], pts[1][2], 0, 1, 0), c = mk.v(pts[2][0], pts[2][1], pts[2][2], 0, 1, 0), d = mk.v(pts[3][0], pts[3][1], pts[3][2], 0, 1, 0);
            if (faceUp(pts[0][0], pts[0][2], pts[1][0], pts[1][2], pts[2][0], pts[2][2])) { mk.t(a, b, c); mk.t(b, d, c); } else { mk.t(a, c, b); mk.t(b, c, d); } } } } }
    // (a bridge's deck, parapets and piers; a tunnel's walls, roof, lights and portals)
    structMesh(M, R, nx, nz, V, st, tun, wall, inSq, glow);
    // (street lamps along a road through a town - see lampsOf)
    if (opt.lamps && (town ? R.rank <= 6.5 : R.rank <= 1) && !R.kd.every(k => k === 2)) { const sp = (R.rank <= 3 ? 34 : 40) * m; let next = sp * hashU(tx, ty, R.i) ; const sd = R.i % 2 ? 1 : -1;
      for (let k = 0; k + 1 < n; k++) { const sa = R.s[k], sb = R.s[k + 1]; while (next < sb) { if (next >= sa && !R.kd[k]) { const t = (next - sa) / (sb - sa || 1), x0 = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z0 = R.z[k] + (R.z[k + 1] - R.z[k]) * t, s2 = ((Math.floor(next / sp) % 2) ? sd : -sd) * (R.ow || R.rank <= 3 ? 1 : 1), o = (R.hw + 0.9 * m) * s2, x = x0 + nx[k] * o, z = z0 + nz[k] * o;
            if (inSq(x, z, 0) && !junAt(M, x, z)) { const y = R.h[k] + (R.h[k + 1] - R.h[k]) * t; lamps.push(x, y, z, Math.atan2(-nx[k] * s2, -nz[k] * s2)); } } next += sp; } } }
  }
  // (the junctions at grade: each a disc over the roads' ends, in the smoothed land's own heights)
  for (const J of M.jun) { if (!inSq(J.x, J.z, J.R + 2)) continue; const r = J.R - 0.6 * m, nS = 18, ctr = [J.x, M.Sat(J.x, J.z) + 0.035, J.z, 0, 1, 0, 0.5, 0.5], ring = [];
    for (let q = 0; q <= nS; q++) { const a = q / nS * Math.PI * 2, x = J.x + Math.cos(a) * r, z = J.z + Math.sin(a) * r; ring.push([x, M.Sat(x, z) + 0.035, z, 0, 1, 0, 0.5 + Math.cos(a) * 0.5, 0.5 + Math.sin(a) * 0.5]); }
    const jk = q => 1e9 + J.x * 1e-3 + J.z * 1e3 + q; // (its corners shared: keys of its own)
    for (let q = 0; q < nS; q++) { const A = ring[q], B = ring[q + 1], ka = jk(1 + q), kb = jk(1 + (q + 1) % nS); if (faceUp(ctr[0], ctr[2], A[0], A[2], B[0], B[2])) keepTri(ctr, A, B, 3, 0, 4095, jk(0), ka, kb); else keepTri(ctr, B, A, 3, 0, 4095, jk(0), kb, ka); } }
  // (the buildings, the water, the trees)
  const WA = await waterP(M), TR = opt.trees ? await treesOf(M, BL) : null;
  // (the physics' index of the road triangles: 8 m cells over the square, each the triangles that reach into it)
  const phys = gridIndex(ptri, 9, 8 * m, W, (a, i) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let q = 0; q < 3; q++) { const x = a[i * 9 + q * 3], z = a[i * 9 + q * 3 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; } return [x0, z0, x1, z1]; });
  const wphys = gridIndex(walls, 6, 8 * m, W, (a, i) => { const o = i * 6; return [Math.min(a[o], a[o + 2]), Math.min(a[o + 1], a[o + 3]), Math.max(a[o], a[o + 2]), Math.max(a[o + 1], a[o + 3])]; }, 1.5 * m);
  const names = M.roads.map(R => R.name || '');
  const out = { k: 'tile', tx, ty, kB, ms: Date.now() - t0, frame: { MX0: F.MX0, MY0: F.MY0, W, m },
    road: road.out(), jun: jmb.out(), mark: mark.out(), st: st.out(), tun: tun.out(), bld: BL.mesh, roof: BL.roof, water: cpMesh(WA.mesh), wtri: WA.tri ? WA.tri.slice() : null, wgrid: WA.grid ? { NC: WA.grid.NC, CS: WA.grid.CS, off: WA.grid.off, start: WA.grid.start.slice(), items: WA.grid.items.slice() } : null,
    trees: TR, lamps: lamps.length ? Float32Array.from(lamps) : null, glow: glow.length ? Float32Array.from(glow) : null,
    ptri: ptri.out(), pinfo: pinfo.out(), pgrid: phys, walls: walls.out(), wkind: wkind.out(), wgridW: wphys, names, nb: BL.n,
    roads: M.roads.filter(R => R.np >= 2).map(R => ({ i: R.i, rank: R.rank, ow: R.ow, hw: R.hw, x: R.x, z: R.z, h: R.h, kd: R.kd, name: R.name })) };
  return out;
}
const cpMesh = o => { if (!o) return null; const c = {}; for (const k in o) c[k] = o[k] && o[k].slice ? o[k].slice() : o[k]; return c; };
// (an index of items into square cells over the square and a margin round it - compressed rows: each cell's first item's
// place in the list, then the list)
function gridIndex(buf, stride, CS, W, box, pad) {
  pad = pad || 0; const off = 40, NC = Math.ceil((W + 2 * off) / CS), cnt = new Uint32Array(NC * NC + 1), n = buf.n / stride, a = buf.a, B = [];
  for (let i = 0; i < n; i++) { const b = box(a, i), a0 = clamp(Math.floor((b[0] - pad + off) / CS), 0, NC - 1), a1 = clamp(Math.floor((b[2] + pad + off) / CS), 0, NC - 1), b0 = clamp(Math.floor((b[1] - pad + off) / CS), 0, NC - 1), b1 = clamp(Math.floor((b[3] + pad + off) / CS), 0, NC - 1); B.push(a0, a1, b0, b1); for (let x = a0; x <= a1; x++) for (let z = b0; z <= b1; z++) cnt[z * NC + x + 1]++; }
  for (let c = 1; c <= NC * NC; c++) cnt[c] += cnt[c - 1]; const fill = cnt.slice(0, NC * NC), items = new Uint32Array(cnt[NC * NC]);
  for (let i = 0; i < n; i++) { const [a0, a1, b0, b1] = [B[i * 4], B[i * 4 + 1], B[i * 4 + 2], B[i * 4 + 3]]; for (let x = a0; x <= a1; x++) for (let z = b0; z <= b1; z++) items[fill[z * NC + x]++] = i; }
  return { NC, CS, off, start: cnt, items };
}

// ---- bridges and tunnels ----
const CONC = [176, 172, 164], CONC2 = [150, 146, 138], RAILC = [205, 207, 205], TUNW = [214, 210, 196], TUNR = [120, 122, 124];
function quad(mb, a, b, c, d, n, col, uv) { const i0 = mb.v(a[0], a[1], a[2], n[0], n[1], n[2], uv ? uv[0] : 0, uv ? uv[1] : 0, col), i1 = mb.v(b[0], b[1], b[2], n[0], n[1], n[2], uv ? uv[2] : 1, uv ? uv[3] : 0, col), i2 = mb.v(c[0], c[1], c[2], n[0], n[1], n[2], uv ? uv[4] : 1, uv ? uv[5] : 1, col), i3 = mb.v(d[0], d[1], d[2], n[0], n[1], n[2], uv ? uv[6] : 0, uv ? uv[7] : 1, col); mb.t(i0, i1, i2); mb.t(i0, i2, i3); }
function nrmOf(a, b, c) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; let x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l]; }
function face(mb, a, b, c, d, col, uvs) { const n = nrmOf(a, b, c); quad(mb, a, b, c, d, n, col, uvs); }
function tri3(mb, a, b, c, col, uv) { const n = nrmOf(a, b, c); const i0 = mb.v(a[0], a[1], a[2], n[0], n[1], n[2], uv ? uv[0] : 0, uv ? uv[1] : 0, col), i1 = mb.v(b[0], b[1], b[2], n[0], n[1], n[2], uv ? uv[2] : 0, uv ? uv[3] : 0, col), i2 = mb.v(c[0], c[1], c[2], n[0], n[1], n[2], uv ? uv[4] : 0, uv ? uv[5] : 0, col); mb.t(i0, i1, i2); }
function structMesh(M, R, nx, nz, V, st, tun, wall, inSq, glow) { // (st, tun: chunked builders; each piece into its chunk)
  const n = R.np, m = M.F.m; let pierNext = -1;
  // (another road of the structure running on from this one's edge at the same height: no parapet across it)
  const otherRoad = (x, z, y, self) => { const A = nearRoads(M, x, z); if (!A) return false; for (const e of A) { const ri = Math.floor(e / 65536), k = e % 65536; if (ri === self) continue; const Q = M.roads[ri]; if (k + 1 >= Q.np) continue; const ax = Q.x[k], az = Q.z[k], ex = Q.x[k + 1] - ax, ez = Q.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * t - x, az + ez * t - z); if (d < Q.hw + 0.6 * m && Math.abs(Q.h[k] + (Q.h[k + 1] - Q.h[k]) * t - y) < 2.5) return true; } return false; };
  const onRoad = (x, z, y) => { const A = nearRoads(M, x, z); if (!A) return false; for (const e of A) { const Q = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= Q.np) continue; const ax = Q.x[k], az = Q.z[k], ex = Q.x[k + 1] - ax, ez = Q.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) < Q.hw + 1.2 * m && Math.abs(Q.h[k] + (Q.h[k + 1] - Q.h[k]) * t - y) < 4) return true; } return false; };
  const stC = st, tunC = tun;
  for (let k = 0; k + 1 < n; k++) { const kind = R.kd[k]; if (!kind) continue; const mx = (R.x[k] + R.x[k + 1]) / 2, mz = (R.z[k] + R.z[k + 1]) / 2; if (!inSq(mx, mz, 0)) continue; st = stC.at(mx, mz); tun = tunC.at(mx, mz);
    const A = V[k], B = V[k + 1], ya = R.h[k], yb = R.h[k + 1], s0 = R.s[k] / (4 * m), s1 = R.s[k + 1] / (4 * m);
    if (kind === 1) {
      // (the deck's fascia 1.4 m deep; a parapet each side 0.95 m over the deck - none where another road of the structure
      // runs on from its edge; the underside)
      const o = 0.32 * m;
      for (const [c, sg] of [[0, 1], [2, -1]]) { const p = A[c], q = B[c], pO = [p[0] + nx[k] * sg * o, 0, p[2] + nz[k] * sg * o], qO = [q[0] + nx[k + 1] * sg * o, 0, q[2] + nz[k + 1] * sg * o];
        const open = otherRoad((p[0] + q[0]) / 2 + nx[k] * sg * 1.2 * m, (p[2] + q[2]) / 2 + nz[k] * sg * 1.2 * m, (ya + yb) / 2, R.i), top = open ? 0.05 : 0.95;
        face(st, [pO[0], ya - 1.4, pO[2]], [qO[0], yb - 1.4, qO[2]], [qO[0], yb + top, qO[2]], [pO[0], ya + top, pO[2]], CONC, [s0, 0, s1, 0, s1, 0.5, s0, 0.5]);
        if (!open) { face(st, [qO[0], yb + top, qO[2]], [q[0], yb + top, q[2]], [p[0], ya + top, p[2]], [pO[0], ya + top, pO[2]], CONC, [s0, 0.5, s1, 0.5, s1, 0.55, s0, 0.55]);
          face(st, [p[0], ya, p[2]], [p[0], ya + top, p[2]], [q[0], yb + top, q[2]], [q[0], yb, q[2]], CONC2, [s0, 0.55, s0, 0.9, s1, 0.9, s1, 0.55]);
          wall(p[0], p[2], q[0], q[2], ya - 1.3, ya + top, 2); } }
      face(st, [A[0][0] + nx[k] * o, ya - 1.4, A[0][2] + nz[k] * o], [A[2][0] - nx[k] * o, ya - 1.4, A[2][2] - nz[k] * o], [B[2][0] - nx[k + 1] * o, yb - 1.4, B[2][2] - nz[k + 1] * o], [B[0][0] + nx[k + 1] * o, yb - 1.4, B[0][2] + nz[k + 1] * o], CONC2, [0, s0, 1, s0, 1, s1, 0, s1]);
      // (piers every 32 m where the land is far enough below, clear of the roads under the bridge)
      const sa = R.s[k], sb = R.s[k + 1]; if (pierNext < sa) pierNext = Math.ceil(sa / (32 * m)) * 32 * m;
      while (pierNext <= sb) { const t = (pierNext - sa) / (sb - sa || 1), x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, y = ya + (yb - ya) * t, g = M.Raw(x, z);
        if (y - 1.4 - g > 2.2 && !onRoad(x, z, g)) { const w = Math.min(R.hw * 0.55, 3.2 * m), d = 0.8 * m, hx = nx[k] * w, hz = nz[k] * w, fx = nz[k] * d, fz = -nx[k] * d, c = [[x - hx - fx, z - hz - fz], [x + hx - fx, z + hz - fz], [x + hx + fx, z + hz + fz], [x - hx + fx, z - hz + fz]], top = y - 1.4, bot = g - 1.5, vv = (top - bot) / 8;
          for (let q = 0; q < 4; q++) { const P = c[q], Q = c[(q + 1) % 4]; face(st, [P[0], bot, P[1]], [Q[0], bot, Q[1]], [Q[0], top, Q[1]], [P[0], top, P[1]], CONC, [0, 0, 1, 0, 1, vv, 0, vv]); wall(P[0], P[1], Q[0], Q[1], bot, top, 4); } }
        pierNext += 32 * m; }
    } else {
      // (a tunnel: its walls 0.8 m beyond the road's edges, 5 m high; its roof; a lamp every 12 m)
      const Hh = 5.0, Rf = 5.6, wO = 0.8 * m;
      for (const [c, sg] of [[0, 1], [2, -1]]) { const p = A[c], q = B[c], pO = [p[0] + nx[k] * sg * wO, p[2] + nz[k] * sg * wO], qO = [q[0] + nx[k + 1] * sg * wO, q[2] + nz[k + 1] * sg * wO];
        face(tun, [pO[0], ya - 0.2, pO[1]], [qO[0], yb - 0.2, qO[1]], [qO[0], yb + Hh, qO[1]], [pO[0], ya + Hh, pO[1]], TUNW, [s0, 0, s1, 0, s1, 1, s0, 1]); wall(pO[0], pO[1], qO[0], qO[1], ya - 0.5, ya + Hh, 3); }
      const L0 = [A[0][0] + nx[k] * wO, ya + Hh, A[0][2] + nz[k] * wO], R0 = [A[2][0] - nx[k] * wO, ya + Hh, A[2][2] - nz[k] * wO], L1 = [B[0][0] + nx[k + 1] * wO, yb + Hh, B[0][2] + nz[k + 1] * wO], R1 = [B[2][0] - nx[k + 1] * wO, yb + Hh, B[2][2] - nz[k + 1] * wO];
      const C0 = [(L0[0] + R0[0]) / 2, ya + Rf, (L0[2] + R0[2]) / 2], C1 = [(L1[0] + R1[0]) / 2, yb + Rf, (L1[2] + R1[2]) / 2];
      face(tun, L0, C0, C1, L1, TUNR, [0, s0, 1, s0, 1, s1, 0, s1]); face(tun, C0, R0, R1, C1, TUNR, [0, s0, 1, s0, 1, s1, 0, s1]);
      const sa = R.s[k], sb = R.s[k + 1]; for (let s = Math.ceil(sa / (12 * m)) * 12 * m; s < sb; s += 12 * m) { const t = (s - sa) / (sb - sa || 1); glow.push(R.x[k] + (R.x[k + 1] - R.x[k]) * t, ya + (yb - ya) * t + Rf - 0.3, R.z[k] + (R.z[k + 1] - R.z[k]) * t, 1); }
      // (a portal where the tunnel meets the land: a face of concrete round its mouth, 2.5 m beyond its walls, 9.5 m high)
      for (const e of [0, 1]) { const kk = e ? k + 1 : k, nb = e ? (k + 1 < n - 1 ? R.kd[k + 1] : -1) : (k > 0 ? R.kd[k - 1] : -1); if (nb !== 0) continue;
        const P = e ? B : A, y = e ? yb : ya, cx = P[1][0], cz = P[1][2], lx = nx[kk], lz = nz[kk], ow = R.hw + wO, wH = ow + 2.5 * m, pt = (a, h) => [cx + lx * a, y + h, cz + lz * a];
        face(tun, pt(wH, -1.5), pt(ow, -1.5), pt(ow, 9.5), pt(wH, 9.5), CONC, [0, 0, 1, 0, 1, 1, 0, 1]); face(tun, pt(-ow, -1.5), pt(-wH, -1.5), pt(-wH, 9.5), pt(-ow, 9.5), CONC, [0, 0, 1, 0, 1, 1, 0, 1]);
        face(tun, pt(ow, Rf), pt(-ow, Rf), pt(-ow, 9.5), pt(ow, 9.5), CONC, [0, 0, 1, 0, 1, 1, 0, 1]);
        tri3(tun, pt(-ow, Hh), pt(-ow, Rf), pt(0, Rf), CONC); tri3(tun, pt(ow, Hh), pt(0, Rf), pt(ow, Rf), CONC); }
    }
  }
}

// ---- buildings: the square's outlines, each clipped to the square, raised to its height; walls with windows ----
const BCOL = { house: [[226, 218, 202], [214, 205, 188], [236, 232, 222], [200, 192, 178], [222, 214, 196]], res: [[214, 208, 196], [198, 194, 186], [226, 222, 212], [186, 180, 170], [206, 196, 182]], com: [[200, 200, 198], [184, 186, 188], [214, 210, 202], [172, 176, 180], [196, 190, 180]], ind: [[188, 190, 188], [170, 174, 176], [200, 196, 186], [164, 160, 150]], old: [[214, 196, 168], [196, 170, 140], [180, 150, 120], [222, 210, 186]], glass: [[120, 140, 152], [104, 122, 136], [136, 150, 158], [150, 160, 166]] };
const RCOL = { house: [[96, 92, 88], [80, 86, 96], [112, 90, 76], [124, 122, 118], [64, 70, 80], [140, 70, 56]], flat: [[150, 150, 146], [132, 132, 128], [164, 162, 156], [120, 120, 118], [176, 174, 168]] };
function bKind(p) { const c = p.class || '', s = p.subtype || ''; if (/house|detached|semidetached|terrace|bungalow|cabin|farm$/.test(c)) return 'house'; if (/apartments|dormitory|residential/.test(c) || s === 'residential') return 'res'; if (/garage|shed|hut|carport|roof|outbuilding|barn|greenhouse|kiosk|toilets|service|storage_tank|silo/.test(c) || s === 'outbuilding') return 'small'; if (/industrial|warehouse|manufacture|factory/.test(c) || s === 'industrial') return 'ind'; if (/church|cathedral|chapel|temple|shrine|mosque|synagogue|religious/.test(c) || s === 'religious') return 'rel'; if (/office/.test(c)) return 'off'; if (/parking/.test(c)) return 'park'; if (/school|university|college|hospital|civic|government|public|train_station|transportation/.test(c) || /civic|education|medical|transportation/.test(s)) return 'civ'; if (/commercial|retail|supermarket|hotel|mall/.test(c) || s === 'commercial') return 'com'; return s === 'residential' ? 'res' : 'gen'; }
const BDEF = { house: 7, res: 11, small: 3.4, ind: 9, rel: 12, off: 22, park: 9, civ: 13, com: 10, gen: 8 };
function bldTile(x, y) { const k = x * 65536 + y; let P = BLD.get(k); if (P) return P; P = (async () => { try { const b = await pmTile('buildings', ZD, x, y); return b ? mvt(b) : {}; } catch (e) { return null; } })(); BLD.set(k, P); if (BLD.size > 24) BLD.delete(BLD.keys().next().value); P.then(v => { if (!v) BLD.delete(k); }); return P; }
async function buildingsOf(M, opt, wall) {
  const T = await bldTile(M.tx, M.ty); const F = M.F, u = F.u, m = F.m, W = F.W, mbC = new CM({ col: true, wn: !!opt.win }, W), rfC = new CM({ col: true }, W); let nb = 0, mb = null, rf = null;
  if (!T) return { mesh: null, roof: null, n: 0 };
  const Bl = T.building, Pt = T.building_part, parts = new Map();
  if (Pt) for (const Fp of Pt.feats) { const p = props(Pt, Fp); if (!p.building_id) continue; let L = parts.get(p.building_id); if (!L) parts.set(p.building_id, L = []); L.push([p, Fp, Pt]); }
  const list = []; if (Bl) for (const Fb of Bl.feats) { const p = props(Bl, Fb); if (p.is_underground) continue; const P = p.has_parts && parts.has(p.id) ? parts.get(p.id) : null; if (P) for (const q of P) list.push([q[0], q[1], q[2], p]); else list.push([p, Fb, Bl, null]); }
  const lim = opt.maxB || 60000;
  for (const [p, Fe, Ly, par] of list) {
    if (nb >= lim) break; const pp = par || p, kind = bKind(pp); let H = p.height || (p.num_floors ? p.num_floors * 3.1 + 1.2 : 0) || (par && (par.height || 0)) || BDEF[kind]; H = clamp(H, 2.4, 640); const H0 = p.min_height || (p.min_floor ? p.min_floor * 3.1 : 0); if (H0 >= H - 0.5) continue;
    const roofOnly = /roof|carport/.test(pp.class || '') && !p.num_floors;
    for (const poly of polys(Fe)) {
      const rings = []; for (const r of poly) { const loc = []; for (let i = 0; i < r.length; i += 2) loc.push(r[i] * u, r[i + 1] * u); const c = clipRing(loc, 0, 0, W, W); if (c.length >= 6) rings.push(c); } if (!rings.length || Math.abs(ringArea(rings[0])) < 4 * m * m) continue;
      mb = mbC.at(rings[0][0], rings[0][1]); rf = rfC.at(rings[0][0], rings[0][1]);
      // (its ground: the land under its corners; its walls from under the lowest, its roof at its height over the mean)
      let gmin = 1e9, gs = 0, gn = 0; for (let i = 0; i < rings[0].length; i += 2) { const g = M.Raw(rings[0][i], rings[0][i + 1]); gmin = Math.min(gmin, g); gs += g; gn++; } const gm = gs / gn, top = gm + H, bot = H0 > 0 ? gm + H0 : gmin - 1.5;
      const h = hashU(Math.round(rings[0][0] * 7), Math.round(rings[0][1] * 7), 89), pal = kind === 'house' ? BCOL.house : kind === 'res' ? BCOL.res : kind === 'ind' || kind === 'park' ? BCOL.ind : kind === 'rel' ? BCOL.old : H > 60 && h < 0.55 ? BCOL.glass : BCOL.com;
      const wc = pal[Math.floor(h * pal.length) % pal.length], sh = 0.92 + 0.14 * hashU(nb, 3, 7), wcol = [wc[0] * sh | 0, wc[1] * sh | 0, wc[2] * sh | 0];
      const sty = kind === 'house' ? 0 : kind === 'com' ? (H < 14 ? 1 : 2) : kind === 'off' ? (H > 50 ? 7 : 2) : kind === 'ind' ? 3 : kind === 'small' ? 4 : kind === 'rel' ? 5 : kind === 'park' ? 6 : kind === 'res' ? 0 : kind === 'civ' ? 2 : H > 60 ? 7 : 0, nl = Math.max(1, Math.round(H / 3.1)), bay = sty === 2 || sty === 7 ? 3.6 : 3.0;
      if (!roofOnly) for (const r of rings) { const n = r.length / 2; let along = 0; for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = r[i * 2], az = r[i * 2 + 1], bx = r[j * 2], bz = r[j * 2 + 1], L = Math.hypot(bx - ax, bz - az); if (L < 0.05 || onSide(ax, az, bx, bz, 0, 0, W, W)) { along += L; continue; }
          const nv = [(bz - az) / L, 0, -(bx - ax) / L]; // (outward: an outer ring winds one way, a courtyard's the other, the building on the same side of both)
          const L1 = along / m, L2 = (along + L) / m, wn = opt.win && sty !== 8 ? [[L1 / bay, 0, nl + 100 * sty], [L2 / bay, 0, nl + 100 * sty]] : null, yb = Math.max(bot, gm + H0 - 0.01) - (H0 > 0 ? 0 : 0), fl = (y) => (y - gm) / 3.1;
          const a = mb.v(ax, bot, az, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[0][0], fl(bot), wn[0][2]] : null), b = mb.v(bx, bot, bz, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[1][0], fl(bot), wn[1][2]] : null), c = mb.v(bx, top, bz, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[1][0], fl(top), wn[1][2]] : null), d = mb.v(ax, top, az, nv[0], 0, nv[2], 0, 0, wcol, wn ? [wn[0][0], fl(top), wn[0][2]] : null);
          mb.t(a, c, b); mb.t(a, d, c); void yb;
          wall(ax, az, bx, bz, bot, top, 1); along += L; } }
      // (the roof: flat, its colour the building's own kind's)
      const flat = [], holes = []; for (const r of rings) { if (flat.length) holes.push(flat.length / 2); for (let i = 0; i < r.length; i++) flat.push(r[i]); }
      const tri = earcut(flat, holes, 2), rp = kind === 'house' || kind === 'small' ? RCOL.house : RCOL.flat, rc = rp[Math.floor(hashU(nb, 11, 5) * rp.length) % rp.length], base = rf.nv;
      for (let i = 0; i < flat.length; i += 2) rf.v(flat[i], top, flat[i + 1], 0, 1, 0, 0, 0, rc);
      for (let i = 0; i < tri.length; i += 3) { const a = tri[i], b = tri[i + 1], c = tri[i + 2]; if (faceUp(flat[a * 2], flat[a * 2 + 1], flat[b * 2], flat[b * 2 + 1], flat[c * 2], flat[c * 2 + 1])) rf.t(base + a, base + b, base + c); else rf.t(base + a, base + c, base + b); }
      if (roofOnly) { /* (a canopy: its roof alone) */ }
      nb++;
    }
  }
  return { mesh: mbC.out(), roof: rfC.out(), n: nb };
}

// ---- water: the base theme's polygons (zoom 13) clipped to the square, at their level ----
const BASE = new Map();
function baseTile(x, y) { const k = x * 65536 + y; let P = BASE.get(k); if (P) return P; P = (async () => { try { const b = await pmTile('base', 13, x, y); return b ? mvt(b) : {}; } catch (e) { return null; } })(); BASE.set(k, P); if (BASE.size > 12) BASE.delete(BASE.keys().next().value); P.then(v => { if (!v) BASE.delete(k); }); return P; }
const WSKIP = /swimming_pool|fountain|wastewater|reflecting_pool/;
function waterP(M) { return M.waterP || (M.waterP = waterOf(M)); }
async function waterOf(M) {
  const F = M.F, B = await baseTile(M.tx >> 1, M.ty >> 1); const mb = new MB(), tri = new FBuf(4096), polysOut = []; if (!B || !B.water) return { mesh: null, tri: null, grid: null, polys: polysOut };
  const L = B.water, u13 = tsz(13) * F.kB / E14, ox = (M.tx & 1) * F.W, oz = (M.ty & 1) * F.W, W = F.W, pad = 40 * F.m;
  for (const Fe of L.feats) { if (Fe.type !== 3) continue; const p = props(L, Fe); if (WSKIP.test(p.class || '')) continue; const ocean = p.subtype === 'ocean' || /^(ocean|bay|sea|strait|sound|fjord|lagoon)$/.test(p.class || '');
    for (const poly of polys(Fe)) { const rings = []; for (const r of poly) { const loc = []; for (let i = 0; i < r.length; i += 2) loc.push(r[i] * u13 - ox, r[i + 1] * u13 - oz); const c = clipRing(loc, -pad, -pad, W + pad, W + pad); if (c.length >= 6) rings.push(c); } if (!rings.length) continue;
      // (its level: the sea's at nought; a lake's or a pond's flat, a little over the low of its shore - the land's model
      // has the water's own face there; a river's the land's own along it)
      const R0 = rings[0], hs = []; for (let i = 0; i < R0.length; i += 2) { if (R0[i] <= -pad + 0.01 || R0[i] >= W + pad - 0.01 || R0[i + 1] <= -pad + 0.01 || R0[i + 1] >= W + pad - 0.01) continue; hs.push(M.Raw(R0[i], R0[i + 1])); } hs.sort((a, b) => a - b);
      const lo = hs.length ? hs[Math.floor(hs.length * 0.1)] : 0, spread = hs.length > 3 ? hs[Math.floor(hs.length * 0.9)] - lo : 0, flat = ocean || spread < 2.5, lev = ocean ? 0 : lo + 0.05;
      polysOut.push({ rings, flat, lev, ocean });
      const fl = [], holes = []; for (const r of rings) { const c = clipRing(r, 0, 0, W, W); if (c.length < 6) continue; if (fl.length) holes.push(fl.length / 2); for (let i = 0; i < c.length; i++) fl.push(c[i]); } if (!fl.length) continue;
      const T = earcut(fl, holes, 2), base = mb.nv, yAt = (x, z) => flat ? lev : M.Raw(x, z) + 0.05; for (let i = 0; i < fl.length; i += 2) mb.v(fl[i], yAt(fl[i], fl[i + 1]), fl[i + 1], 0, 1, 0);
      for (let i = 0; i < T.length; i += 3) { let a = T[i], b = T[i + 1], c = T[i + 2]; if (!faceUp(fl[a * 2], fl[a * 2 + 1], fl[b * 2], fl[b * 2 + 1], fl[c * 2], fl[c * 2 + 1])) { const t = b; b = c; c = t; } mb.t(base + a, base + b, base + c); tri.grow(9); for (const q of [a, b, c]) { tri.a[tri.n++] = fl[q * 2]; tri.a[tri.n++] = yAt(fl[q * 2], fl[q * 2 + 1]); tri.a[tri.n++] = fl[q * 2 + 1]; } } } }
  const grid = gridIndex(tri, 9, 16 * F.m, W, (a, i) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let q = 0; q < 3; q++) { const x = a[i * 9 + q * 3], z = a[i * 9 + q * 3 + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; } return [x0, z0, x1, z1]; });
  return { mesh: mb.out(), tri: tri.out(), grid, polys: polysOut };
}

// ---- trees: where the map has single trees, rows of them, woods and forests ----
async function treesOf(M, BL) {
  const F = M.F, B = await baseTile(M.tx >> 1, M.ty >> 1); if (!B) return null; const u13 = tsz(13) * F.kB / E14, ox = (M.tx & 1) * F.W, oz = (M.ty & 1) * F.W, W = F.W, m = F.m, out = new FBuf(8192);
  const conifer = Math.abs(F.lat) > 50 ? 0.75 : Math.abs(F.lat) > 42 ? 0.4 : 0.12;
  const clearOfRoad = (x, z) => { const CS = M.CS, a = Math.floor((x + M.off) / CS), b = Math.floor((z + M.off) / CS), A = M.grid.get(b * M.NC + a); if (!A) return true; for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1); if (Math.hypot(ax + ex * t - x, az + ez * t - z) < R.hw + 5 * m) return false; } return true; };
  const put = (x, z, s, seed) => { if (x < 0 || z < 0 || x > W || z > W || !clearOfRoad(x, z)) return; const h = hashU(Math.round(x * 3), Math.round(z * 3), seed); out.grow(6); const a = out.a; a[out.n++] = x; a[out.n++] = M.Raw(x, z); a[out.n++] = z; a[out.n++] = s * (0.75 + 0.5 * h); a[out.n++] = h < conifer ? 1 : 0; a[out.n++] = hashU(seed, Math.round(x), Math.round(z)); };
  const cap = 14000; const lists = [B.land, B.land_cover].filter(Boolean);
  for (const L of lists) for (const Fe of L.feats) { if (out.n / 6 > cap) break; const p = props(L, Fe), cls = p.class || p.subtype || '';
    if (Fe.type === 1 && cls === 'tree') { for (const g of geom(Fe)) put(g[0] * u13 - ox, g[1] * u13 - oz, 1, 5); continue; }
    if (Fe.type === 2 && cls === 'tree_row') { for (const l of geom(Fe)) { for (let i = 0; i + 2 < l.length; i += 2) { const ax = l[i] * u13 - ox, az = l[i + 1] * u13 - oz, bx = l[i + 2] * u13 - ox, bz = l[i + 3] * u13 - oz, Ld = Math.hypot(bx - ax, bz - az); for (let s = 0; s < Ld; s += 8 * m) put(ax + (bx - ax) * s / Ld, az + (bz - az) * s / Ld, 0.9, 7); } } continue; }
    const forest = Fe.type === 3 && (/forest|wood/.test(cls) || (L === B.land_cover && p.subtype === 'forest')), scrub = Fe.type === 3 && /scrub|shrub|heath/.test(cls);
    if (!forest && !scrub) continue; const sp = (forest ? (L === B.land_cover ? 14 : 11) : 17) * m;
    for (const poly of polys(Fe)) { const rings = []; for (const r of poly) { const loc = []; for (let i = 0; i < r.length; i += 2) loc.push(r[i] * u13 - ox, r[i + 1] * u13 - oz); const c = clipRing(loc, 0, 0, W, W); if (c.length >= 6) rings.push(c); } if (!rings.length) continue;
      let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < rings[0].length; i += 2) { x0 = Math.min(x0, rings[0][i]); x1 = Math.max(x1, rings[0][i]); z0 = Math.min(z0, rings[0][i + 1]); z1 = Math.max(z1, rings[0][i + 1]); }
      // (rows across the wood: each run inside it from the crossings of its rings, a tree every sp or so, jittered)
      for (let z = Math.ceil(z0 / sp) * sp; z <= z1; z += sp) { const xs = []; for (const r of rings) { const n = r.length / 2; for (let i = 0; i < n; i++) { const j = (i + 1) % n, az = r[i * 2 + 1], bz = r[j * 2 + 1]; if ((az <= z) !== (bz <= z)) xs.push(r[i * 2] + (z - az) / (bz - az) * (r[j * 2] - r[i * 2])); } } xs.sort((a, b) => a - b);
        for (let q = 0; q + 1 < xs.length; q += 2) for (let x = Math.ceil(xs[q] / sp) * sp; x <= xs[q + 1]; x += sp) { if (out.n / 6 > cap) break; const j1 = hashU(Math.round(x), Math.round(z), 13), j2 = hashU(Math.round(z), Math.round(x), 17); put(x + (j1 - 0.5) * sp * 0.9, z + (j2 - 0.5) * sp * 0.9, forest ? 1.15 : 0.55, 11); } } } }
  return out.n ? out.out() : null;
}

// ---- the land: a node of the quadtree, a grid of heights (64 or 32 cells), graded to the roads near the car ----
// (its heights: the grid with a ring of points round it, from the land's model at zoom z - 3; graded; the water's beds.
// Kept a while: a node's are its four children's morph target - see buildNode)
const NH = new Map();
async function nodeHeights(z, x, y, n, kB, grade) {
  const key = z + '/' + x + '/' + y + '/' + n + '/' + (grade ? 1 : 0); let P = NH.get(key); if (P) { NH.delete(key); NH.set(key, P); return P; }
  P = nodeHeights0(z, x, y, n, kB, grade); NH.set(key, P); if (NH.size > 48) NH.delete(NH.keys().next().value); P.catch(() => NH.delete(key)); return P;
}
async function nodeHeights0(z, x, y, n, kB, grade) {
  const S = tsz(z), MX0 = -HALF + x * S, MY0 = HALF - y * S, zr = clamp(z - 3, 0, CFG.demMax), g = S / n;
  await demEnsure(zr, MX0 - 2 * g, MY0 - S - 2 * g, MX0 + S + 2 * g, MY0 + 2 * g);
  let M = null; if (grade && z >= 14) { const sh = z - 14, tx = x >> sh, ty = y >> sh; try { M = await roadModel(tx, ty, kB); } catch (e) { M = null; } }
  const N1 = n + 3, H = new Float32Array(N1 * N1); // (with a ring of points round it, for the normals at its edge)
  for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) H[j * N1 + i] = demAt(zr, MX0 + (i - 1) * g, MY0 - (j - 1) * g);
  // (the land graded to the roads and junctions near it: flat to each road's height a little beyond its edge, then
  // never further from it than 1 in 2; under the water, its bed)
  if (M) { const Fm = M.F, sx = Fm.kB, ox = (MX0 - Fm.MX0) * sx, oz = (Fm.MY0 - MY0) * sx, gl = g * sx, flat = Math.max(1.2 * Fm.m, gl * 0.85); let cand = [];
    for (let j = 0; j < N1; j++) for (let i = 0; i < N1; i++) { const lx = ox + (i - 1) * gl, lz = oz + (j - 1) * gl, A = nearRoads(M, lx, lz); let h = H[j * N1 + i];
      if (A) { cand.length = 0; for (const e of A) { const R = M.roads[Math.floor(e / 65536)], k = e % 65536; if (k + 1 >= R.np || R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((lx - ax) * ex + (lz - az) * ez) / L2, 0, 1), px = ax + ex * t, pz = az + ez * t, d = Math.hypot(px - lx, pz - lz); if (d > R.hw + flat + 30 * Fm.m) continue; cand.push([d, R, k, t, px, pz]); }
        // (each road once, by its stretch nearest the point; the nearest road last, so it has its way)
        const best = new Map(); for (const q of cand) { const o = best.get(q[1]); if (!o || q[0] < o[0]) best.set(q[1], q); } cand = [...best.values()].sort((p, q) => q[0] - p[0]);
        for (const [d, R, k, t, px, pz] of cand) { const f = d > 1e-6 ? Math.min(1, R.hw / d) : 0, exx = px + (lx - px) * f, ezz = pz + (lz - pz) * f, hr = roadY(M, R, k, t, exx, ezz), Fz = R.hw + flat; if (d <= Fz) h = hr; else { const dev = (d - Fz) / Fm.m * 0.5; h = clamp(h, hr - dev, hr + dev); } } }
      H[j * N1 + i] = h; }
    // (the water's bed: under a lake or the sea 1.6 m under its face, under a river 1.2 m under the land's model)
    let WA = null; try { WA = await waterP(M); } catch (e) { WA = null; }
    if (WA && WA.polys.length) for (const P of WA.polys) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let q = 0; q < P.rings[0].length; q += 2) { x0 = Math.min(x0, P.rings[0][q]); x1 = Math.max(x1, P.rings[0][q]); z0 = Math.min(z0, P.rings[0][q + 1]); z1 = Math.max(z1, P.rings[0][q + 1]); }
      if (x1 < ox - gl || x0 > ox + (N1 - 2) * gl || z1 < oz - gl || z0 > oz + (N1 - 2) * gl) continue;
      for (let j = 0; j < N1; j++) { const lz = oz + (j - 1) * gl; if (lz < z0 || lz > z1) continue; const xs = []; for (const r of P.rings) { const nn = r.length / 2; for (let q = 0; q < nn; q++) { const w = (q + 1) % nn, az = r[q * 2 + 1], bz = r[w * 2 + 1]; if ((az <= lz) !== (bz <= lz)) xs.push(r[q * 2] + (lz - az) / (bz - az) * (r[w * 2] - r[q * 2])); } } xs.sort((a, b) => a - b);
        for (let q = 0; q + 1 < xs.length; q += 2) { const i0 = Math.max(0, Math.ceil((xs[q] - ox) / gl) + 1), i1 = Math.min(N1 - 1, Math.floor((xs[q + 1] - ox) / gl) + 1); for (let i = i0; i <= i1; i++) { const o = j * N1 + i, bed = P.flat ? P.lev - 1.6 : H[o] - 1.2; if (H[o] > bed) H[o] = bed; } } } } }
  return { S, MX0, MY0, g, M, N1, H };
}
// (the surface of a node's grid at a point, as its triangles have it - each cell split corner (i+1, j) to (i, j+1), as
// the meshes are and EARTH.gridY: the ring's offset of 1 in H)
function surfAt(Q, n, MX, MY) { const fi = (MX - Q.MX0) / Q.g, fj = (Q.MY0 - MY) / Q.g, i = clamp(Math.floor(fi), 0, n - 1), j = clamp(Math.floor(fj), 0, n - 1), u = fi - i, v = fj - j, N1 = Q.N1, H = Q.H, a = H[(j + 1) * N1 + i + 1], b = H[(j + 1) * N1 + i + 2], c = H[(j + 2) * N1 + i + 1], d = H[(j + 2) * N1 + i + 2];
  return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v); }
// a node's mesh. D: how far from the camera its parent takes its place (the page's split, see EARTH.want) - each vertex
// eased onto the parent's surface over the last fifth of that, so where a coarser node meets it the two are one
// surface (the morph: the land's shader, EARTH.landMat)
async function buildNode(z, x, y, n, kB, grade, D) {
  const { S, MX0, MY0, g, M, N1, H } = await nodeHeights(z, x, y, n, kB, grade);
  const PQ = D > 0 && z > 0 ? await nodeHeights(z - 1, x >> 1, y >> 1, 32, kB, grade && z - 1 >= 15) : null;
  // (vertices, normals, the image's place; the holes over a tunnel's mouth left out)
  const nv = (n + 1) * (n + 1), pos = new Float32Array(nv * 3 + (n + 1) * 4 * 3), nrm = new Int8Array(nv * 3 + (n + 1) * 4 * 3), uv = new Float32Array(nv * 2 + (n + 1) * 4 * 2);
  const zi = Math.min(z, 14), Si = tsz(zi), ix = Math.floor((MX0 + HALF + 1e-6) / Si), iy = Math.floor((HALF - MY0 + 1e-6) / Si), IX0 = -HALF + ix * Si, IY0 = HALF - iy * Si;
  let hmin = 1e9, hmax = -1e9; const gw = g * kB;
  const mph = new Float32Array(nv * 2 + (n + 1) * 4 * 2);
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const v = j * (n + 1) + i, h = H[(j + 1) * N1 + i + 1]; pos[v * 3] = i * gw; pos[v * 3 + 1] = h; pos[v * 3 + 2] = j * gw; if (h < hmin) hmin = h; if (h > hmax) hmax = h;
    mph[v * 2] = PQ ? surfAt(PQ, 32, MX0 + i * g, MY0 - j * g) : h; mph[v * 2 + 1] = PQ ? D : 0;
    const dx = (H[(j + 1) * N1 + i + 2] - H[(j + 1) * N1 + i]) / (2 * gw), dz = (H[(j + 2) * N1 + i + 1] - H[j * N1 + i + 1]) / (2 * gw), l = Math.hypot(dx, 1, dz); nrm[v * 3] = Math.round(-dx / l * 127); nrm[v * 3 + 1] = Math.round(1 / l * 127); nrm[v * 3 + 2] = Math.round(-dz / l * 127);
    uv[v * 2] = (MX0 + i * g - IX0) / Si; uv[v * 2 + 1] = 1 - (IY0 - (MY0 - j * g)) / Si; }
  // (a skirt down from each edge, against cracks to the coarser land beside it)
  const skirt = Math.max(1.5, g * kB * 0.35) + (hmax - hmin) * 0.02; let sv = nv; const edge = []; for (let i = 0; i <= n; i++) edge.push([i, 0]); for (let j = 0; j <= n; j++) edge.push([n, j]); for (let i = n; i >= 0; i--) edge.push([i, n]); for (let j = n; j >= 0; j--) edge.push([0, j]);
  const sk = new Map(); for (const [i, j] of edge) { const key = j * (n + 1) + i; if (sk.has(key)) continue; const v = key; pos[sv * 3] = pos[v * 3]; pos[sv * 3 + 1] = pos[v * 3 + 1] - skirt; pos[sv * 3 + 2] = pos[v * 3 + 2]; mph[sv * 2] = mph[v * 2] - skirt; mph[sv * 2 + 1] = mph[v * 2 + 1]; nrm[sv * 3] = nrm[v * 3]; nrm[sv * 3 + 1] = nrm[v * 3 + 1]; nrm[sv * 3 + 2] = nrm[v * 3 + 2]; uv[sv * 2] = uv[v * 2]; uv[sv * 2 + 1] = uv[v * 2 + 1]; sk.set(key, sv++); }
  const holes = M ? tunnelHoles(M, MX0, MY0, g, n, kB) : null, idx = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { if (holes && holes[j * n + i]) continue; const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const sides = [[0, 1, 0], [1, 0, 1], [0, 1, 2], [1, 0, 3]];
  for (let s = 0; s < 4; s++) for (let q = 0; q < n; q++) { let a, b; if (s === 0) { a = q; b = q + 1; } else if (s === 1) { a = q * (n + 1) + n; b = (q + 1) * (n + 1) + n; } else if (s === 2) { a = n * (n + 1) + q + 1; b = n * (n + 1) + q; } else { a = (q + 1) * (n + 1); b = q * (n + 1); } const sa = sk.get(a), sb = sk.get(b); idx.push(a, b, sa, b, sb, sa); } // (each facing out of the node: the edges are walked round it one way)
  void sides;
  const I = sv < 65536 ? Uint16Array.from(idx) : Uint32Array.from(idx);
  // (the grid for the physics: the finest nodes only)
  let ph = null; if (z >= CFG.near) { ph = new Float32Array(nv); for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) ph[j * (n + 1) + i] = H[(j + 1) * N1 + i + 1]; }
  return { k: 'node', z, x, y, n, kB, MX0, MY0, pos: pos.subarray(0, sv * 3).slice(), nrm: nrm.subarray(0, sv * 3).slice(), uv: uv.subarray(0, sv * 2).slice(), mph: mph.subarray(0, sv * 2).slice(), idx: I, ph, hmin, hmax, img: [zi, ix, iy], gw };
}
// (the cells of a node over a tunnel's first 30 m in from a portal - the mouth - and the land's cells over its tube where
// the tube runs within 3 m of the surface)
function tunnelHoles(M, MX0, MY0, g, n, kB) {
  const Fm = M.F, sx = Fm.kB, ox = (MX0 - Fm.MX0) * sx, oz = (Fm.MY0 - MY0) * sx, gl = g * sx; let H = null;
  for (const R of M.roads) { for (let k = 0; k + 1 < R.np; k++) { if (R.kd[k] !== 2) continue; let dP = 1e9; for (let q = k; q >= 0 && R.s[k] - R.s[q] < 40 * Fm.m; q--) if (!R.kd[q]) { dP = R.s[k] - R.s[q + 1]; break; } for (let q = k + 1; q < R.np && R.s[q] - R.s[k] < 40 * Fm.m; q++) if (!R.kd[q] || q === R.np - 1 && !R.kd[q - 1]) { dP = Math.min(dP, R.s[q - 1] - R.s[k]); break; }
      if (dP > 28 * Fm.m) continue; const r = R.hw + 2.2 * Fm.m;
      for (const t of [0, 0.5, 1]) { const x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, i0 = Math.floor((x - r - ox) / gl), i1 = Math.floor((x + r - ox) / gl), j0 = Math.floor((z - r - oz) / gl), j1 = Math.floor((z + r - oz) / gl);
        for (let j = Math.max(0, j0); j <= Math.min(n - 1, j1); j++) for (let i = Math.max(0, i0); i <= Math.min(n - 1, i1); i++) { const cx = ox + (i + 0.5) * gl, cz = oz + (j + 0.5) * gl; if (Math.hypot(cx - x, cz - z) > r + gl * 0.5) continue; if (!H) H = new Uint8Array(n * n); H[j * n + i] = 1; } } } }
  void kB; return H;
}

// ---- the jobs: built as asked, at most a few at once; a job dropped by the page is let go ----
const live = new Set(); let busy = 0; const queue = [];
function run(msg) {
  const id = msg.id; live.add(id);
  const job = msg.k === 'node' ? buildNode(msg.z, msg.x, msg.y, msg.n, msg.kB, msg.grade, msg.D || 0) : msg.k === 'tile' ? buildTile(msg.x, msg.y, msg.kB, msg.opt || {}) : msg.k === 'spot' ? spotOf(msg) : Promise.reject(new Error('?'));
  busy++;
  job.then(r => { busy--; if (!live.has(id)) return pump(); live.delete(id); r.id = id; const L = []; for (const k of ['road', 'jun', 'mark', 'st', 'tun', 'bld', 'roof', 'water']) bufsOf(r[k], L); for (const k of ['pos', 'nrm', 'uv', 'mph', 'idx', 'ph', 'ptri', 'pinfo', 'walls', 'wkind', 'wtri', 'trees', 'lamps', 'glow']) if (r[k] && r[k].buffer && !L.includes(r[k].buffer)) L.push(r[k].buffer);
    for (const g of [r.pgrid, r.wgridW, r.wgrid]) if (g) { L.push(g.start.buffer, g.items.buffer); }
    try { postMessage(r, L); } catch (e) { postMessage({ k: 'err', id, msg: String(e) }); } pump(); })
    .catch(e => { busy--; live.delete(id); postMessage({ k: 'err', id, msg: String(e && e.message || e) }); pump(); });
}
function pump() { while (busy < 3 && queue.length) run(queue.shift()); }
// (the nearest drivable road to a place: for the car to start on, facing along it)
async function spotOf(msg) {
  const z = ZD, S = tsz(z), tx = Math.floor((msg.mx + HALF) / S), ty = Math.floor((HALF - msg.my) / S), best = { d: 1e9 };
  for (const [ax, ay] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { let M; try { M = await roadModel(tx + ax, ty + ay, msg.kB); } catch (e) { continue; } const F = M.F, lx = (msg.mx - F.MX0) * F.kB, lz = (F.MY0 - msg.my) * F.kB;
    for (const R of M.roads) { if (R.cls === 'service' && R.sub !== '') continue; if (R.hw < 1.5 * F.m) continue; const pen = R.rank * 14 * F.m + (R.surf ? 30 : 0) + (R.kd.some(k => k === 2) ? 50 : 0);
      for (let k = 0; k + 1 < R.np; k++) { if (R.kd[k] === 2) continue; const x = (R.x[k] + R.x[k + 1]) / 2, zz2 = (R.z[k] + R.z[k + 1]) / 2; if (x < 0 || zz2 < 0 || x > F.W || zz2 > F.W) continue; const d = Math.hypot(x - lx, zz2 - lz) + pen; if (d < best.d) { best.d = d; best.mx = F.MX0 + x / F.kB; best.my = F.MY0 - zz2 / F.kB; best.h = (R.h[k] + R.h[k + 1]) / 2; best.dx = (R.x[k + 1] - R.x[k]); best.dz = (R.z[k + 1] - R.z[k]); best.name = R.name; best.hw = R.hw / F.m; best.ow = R.ow; } } }
    if (best.d < 400) break; }
  return { k: 'spot', ok: best.d < 1e8, ...best };
}
onmessage = e => {
  const m = e.data; if (!m) return;
  if (m.k === 'init') { Object.assign(CFG, m.cfg || {}); return; }
  if (m.k === 'cancel') { live.delete(m.id); const i = queue.findIndex(q => q.id === m.id); if (i >= 0) queue.splice(i, 1); return; }
  if (m.k === 'packed') { const w = packWait.get(m.id); if (w) { packWait.delete(m.id); let buf = null; if (m.b64 == null) buf = NOPACK; else if (m.b64) { const s = atob(m.b64), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); buf = b.buffer; } w(buf); } return; } // (null: not packed; '': packed, not there)
  if (m.k === 'decoded') { const w = decWait.get(m.id); if (w) { decWait.delete(m.id); if (m.err) w.rej(new Error(m.err)); else w.res({ width: m.w, height: m.h, data: m.data }); } return; }
  queue.push(m); pump();
};
