// ---- round 91: the buildings' colours as they are. A roof takes its colour from the aerial photograph of it where a
// country serves one openly (E91SRC: the square's 16 tiles at zoom 16, 1.5-2.4 m a pixel), the middle value of up to 49
// points over its inner part - so a shadow, a chimney or the street at its edge doesn't decide it - unless that's the
// green of a tree over it or a shadow's black; else the colour or the material its data names (Overture's roof_color,
// roof_material: from OpenStreetMap's roof:colour, roof:material); else its kind's own. A wall the same way from its
// facade_color or facade_material; else the colours the buildings of its part of the world are mostly finished in ----
const E91RIMG = new Map();
function e91RoofImg(tx, ty) {
  const k = tx + '/' + ty; let P = E91RIMG.get(k); if (P) return P;
  P = (async () => {
    if (typeof OffscreenCanvas === 'undefined' || typeof createImageBitmap === 'undefined' || typeof fetch === 'undefined') return null;
    const S = e91Srcs(14, tx, ty); if (!S.length) return null;
    for (const s of S) {
      const bms = await Promise.all(Array.from({ length: 16 }, (_, i) => e91TileBm(s, 16, tx * 4 + (i % 4), ty * 4 + (i >> 2))));
      if (bms.filter(Boolean).length < 3) { for (const b of bms) if (b && b.close) b.close(); continue; }
      const c = new OffscreenCanvas(1024, 1024), g = c.getContext('2d', { willReadFrequently: true }), ok = new Uint8Array(16);
      bms.forEach((b, i) => { if (!b) return; g.drawImage(b, (i % 4) * 256, (i >> 2) * 256, 256, 256); ok[i] = 1; if (b.close) b.close(); });
      return { d: g.getImageData(0, 0, 1024, 1024).data, N: 1024, ok, id: s.id };
    }
    return null;
  })().catch(() => null);
  E91RIMG.set(k, P); if (E91RIMG.size > 4) E91RIMG.delete(E91RIMG.keys().next().value);
  return P;
}
function e91TileBm(s, z, x, y) {
  const ac = typeof AbortController !== 'undefined' ? new AbortController() : null, to = setTimeout(() => ac && ac.abort(), 8000);
  return fetch(e91Url(s, z, x, y), ac ? { signal: ac.signal } : {}).then(r => r.ok ? r.blob() : null).then(b => b && b.size >= 2000 ? createImageBitmap(b) : null)
    .then(bm => { clearTimeout(to); if (!bm) return null; if (e91Blank(bm)) { if (bm.close) bm.close(); return null; } return bm; }).catch(() => { clearTimeout(to); return null; });
}
// (waited for no longer than the square's own building would take; a square built before its pictures came has its
// kinds' colours)
function e91RoofWait(tx, ty, ms) { return Promise.race([e91RoofImg(tx, ty), new Promise(r => setTimeout(() => r(null), ms || 6000))]); }
function e91InRing(r, x, z) { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) { const xi = r[i], zi = r[i + 1], xj = r[j], zj = r[j + 1]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; }
function e91Med(a) { a.sort((p, q) => p - q); return a[a.length >> 1]; }
function e91PhotoRoof(I, ring, W, green) {
  if (!I) return null; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < ring.length; i += 2) { x0 = Math.min(x0, ring[i]); x1 = Math.max(x1, ring[i]); z0 = Math.min(z0, ring[i + 1]); z1 = Math.max(z1, ring[i + 1]); }
  const R = [], G = [], B = [], N = I.N;
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) { const x = x0 + (x1 - x0) * (0.2 + 0.1 * i), z = z0 + (z1 - z0) * (0.2 + 0.1 * j); if (!e91InRing(ring, x, z)) continue;
    const fx = x / W, fz = z / W; if (!(fx >= 0 && fx < 1 && fz >= 0 && fz < 1) || !I.ok[(fz * 4 | 0) * 4 + (fx * 4 | 0)]) continue;
    const o = ((fz * N | 0) * N + (fx * N | 0)) * 4; R.push(I.d[o]); G.push(I.d[o + 1]); B.push(I.d[o + 2]); }
  if (R.length < 3) return null; const r = e91Med(R), g = e91Med(G), b = e91Med(B), l = 0.3 * r + 0.59 * g + 0.11 * b;
  if (l < 28 || (!green && g > r + 10 && g > b + 6)) return null; // (a shadow's black, or a tree's green over it)
  const f = 1.08, q = 0.82; return [Math.min(255, (l + (r - l) * q) * f) | 0, Math.min(255, (l + (g - l) * q) * f) | 0, Math.min(255, (l + (b - l) * q) * f) | 0];
}
const E91NAMED = { white: '#f2f0ea', black: '#2a2a2a', grey: '#8c8c8c', gray: '#8c8c8c', darkgrey: '#555555', darkgray: '#555555', lightgrey: '#c8c8c8', lightgray: '#c8c8c8', silver: '#b8b8b8',
  red: '#a8483a', darkred: '#7a2e26', maroon: '#6e2a22', brown: '#7a5038', beige: '#d8c8a8', tan: '#c8a882', cream: '#eee4c8', yellow: '#e0cc78', orange: '#d0844a', pink: '#d8a8a0',
  green: '#5e7a52', darkgreen: '#3e5a3a', blue: '#5a6e8a', teal: '#4a8a86', ivory: '#f0ead8', khaki: '#c8b88a', olive: '#7a7a4a', purple: '#6e5a72' };
function e91Hex(v) { if (typeof v !== 'string') return null; let s = v.trim().toLowerCase(); if (E91NAMED[s]) s = E91NAMED[s]; let m = /^#?([0-9a-f]{6})$/.exec(s);
  if (m) { const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; } m = /^#?([0-9a-f]{3})$/.exec(s); if (m) return [...m[1]].map(c => parseInt(c + c, 16)); return null; }
// (a tagged colour as a surface shows it: a pure tag colour - '#FF0000' for a red roof - is the name of a colour, not the
// colour of the tile or paint it stands for: the plain ones taken as those; any other toned toward a surface's range)
const E91PLAIN = { 'ff0000': [164, 84, 64], '800000': [122, 62, 50], '8b0000': [122, 62, 50], 'a52a2a': [140, 76, 60], '008000': [96, 124, 100], '00ff00': [104, 136, 104],
  '0000ff': [86, 104, 128], '000080': [70, 82, 104], 'ffff00': [216, 194, 124], 'ffa500': [206, 140, 88], '000000': [58, 58, 60], 'ffffff': [232, 230, 224], '808080': [140, 140, 138] };
function e91Tone(c) { const hx = ((c[0] << 16) | (c[1] << 8) | c[2]).toString(16).padStart(6, '0'); if (E91PLAIN[hx]) return E91PLAIN[hx];
  const l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2], q = 0.5, L = 34 + l * 0.8; return [L + (c[0] - l) * q, L + (c[1] - l) * q, L + (c[2] - l) * q].map(v => Math.max(18, Math.min(240, Math.round(v)))); }
const E91MAT = {
  brick: [[150, 78, 58], [168, 92, 68], [132, 70, 54], [176, 110, 84], [120, 64, 50]], glass: [[110, 132, 148], [96, 116, 132], [128, 146, 156], [84, 100, 114]],
  concrete: [[176, 174, 168], [160, 158, 152], [190, 186, 178], [146, 146, 142]], plaster: null, stone: [[206, 192, 166], [190, 178, 154], [216, 206, 184]],
  metal: [[150, 154, 158], [128, 132, 138], [170, 172, 174]], wood: [[132, 96, 66], [112, 82, 58], [150, 116, 82]], panel: [[196, 196, 190], [178, 180, 178]],
  roof_tiles: [[152, 74, 56], [128, 66, 52], [92, 88, 86], [170, 92, 66]], tile: [[152, 74, 56], [92, 88, 86]], slate: [[74, 78, 84], [88, 90, 96]], copper: [[92, 140, 120], [110, 150, 128]],
  tar_paper: [[70, 70, 72]], eternit: [[120, 120, 118]], gravel: [[150, 146, 138], [132, 128, 122]], grass: [[96, 122, 72], [86, 112, 66]], thatch: [[150, 124, 84]], asphalt: [[72, 72, 74]] };
// (where in the world: the colours its towns' walls are mostly finished in, where no data says)
const E91REG = [
  ['jp', [24, 122.9, 45.6, 146], [[232, 230, 222], [210, 208, 202], [198, 188, 170], [178, 170, 158], [150, 144, 136], [222, 216, 202], [122, 120, 118]]],
  ['kr', [33, 124.5, 38.7, 131], [[236, 232, 222], [192, 108, 84], [170, 96, 74], [214, 206, 190], [190, 190, 186], [226, 218, 200], [204, 176, 150]]],
  ['ru', [41, 27, 78, 180], [[228, 212, 172], [236, 232, 224], [196, 196, 192], [214, 190, 164], [172, 112, 92], [206, 200, 188], [224, 200, 180]]],
  ['eu', [35, -11, 71, 40], [[232, 222, 196], [222, 200, 160], [234, 224, 186], [224, 192, 172], [236, 234, 228], [206, 204, 198], [226, 216, 200], [214, 200, 178]]],
  ['cn', [18, 73, 54, 135], [[216, 212, 202], [196, 190, 180], [228, 222, 208], [182, 178, 172], [206, 188, 162], [170, 168, 166]]],
  ['in', [5, 60, 37, 98], [[228, 220, 202], [212, 198, 172], [238, 232, 216], [202, 192, 172], [224, 202, 162], [192, 202, 198], [216, 188, 176]]],
  ['me', [12, -18, 42, 60], [[228, 208, 172], [218, 198, 162], [238, 228, 202], [202, 188, 162], [242, 238, 228]]],
  ['na', [15, -170, 72, -50], [[166, 92, 72], [196, 170, 140], [216, 206, 186], [228, 226, 220], [142, 134, 126], [122, 72, 58], [204, 196, 182]]],
  ['la', [-56, -120, 15, -30], [[236, 232, 222], [222, 206, 172], [212, 172, 132], [196, 196, 190], [230, 202, 162], [182, 202, 192]]],
  ['oc', [-48, 110, -10, 180], [[226, 220, 206], [196, 150, 120], [214, 206, 190], [182, 178, 172], [236, 234, 228]]]];
function e91RegionPal(lat, lon) { for (const [, b, P] of E91REG) if (lat >= b[0] && lat <= b[2] && lon >= b[1] && lon <= b[3]) return P; return null; }
function e91LonOf(tx) { return (tx + 0.5) / 16384 * 360 - 180; }
// (a building's wall colour: its data's, else its material's, else - not a glass tower - its region's; null: the kind's own)
function e91Wall(p, pp, kind, H, h, M) {
  const c = e91Hex(p.facade_color || pp.facade_color); if (c) return e91Tone(c);
  const mt = E91MAT[(p.facade_material || pp.facade_material || '').toLowerCase()]; if (mt) return mt[Math.floor(h * 97) % mt.length];
  if (H > 60 && h < 0.55) return null; if (kind === 'ind' || kind === 'park') return null;
  const P = M.e91pal !== undefined ? M.e91pal : (M.e91pal = e91RegionPal(M.F.lat, e91LonOf(M.tx))); if (!P) return null;
  const c0 = P[Math.floor(h * 131) % P.length], l = 0.3 * c0[0] + 0.59 * c0[1] + 0.11 * c0[2]; return c0.map(v => l + (v - l) * 0.7); // (a palette's colours a little greyed, as weathered walls are)
}
// (a roof's: the photograph's, else its data's colour, else its material's; null: the kind's own)
const E91ST = { ph: 0, tag: 0, mat: 0, none: 0, img: 0, sum: [0, 0, 0] }; // (counts, for the tests)
function e91RoofC(RI, ring, W, p, pp, nb) {
  if (RI) E91ST.img++;
  const mtn = (p.roof_material || pp.roof_material || '').toLowerCase(), ph = e91PhotoRoof(RI, ring, W, mtn === 'grass'); if (ph) { E91ST.ph++; for (let i = 0; i < 3; i++) E91ST.sum[i] += ph[i]; return ph; }
  const c = e91Hex(p.roof_color || pp.roof_color); if (c) { E91ST.tag++; return e91Tone(c); }
  const mt = E91MAT[mtn]; if (mt) { E91ST.mat++; return mt[nb % mt.length]; } E91ST.none++; return null;
}
// (a colour as named - by a photograph, its data or a palette, all as a screen shows them (sRGB) - as the surface's own
// share of the light it reflects, linear, as the renderer works: as named before, every wall and roof reflected some 0.6
// to 0.9 of the light and drew near white; a cream wall now reflects 0.5 to 0.7, brick 0.15, a grey roof 0.25 - as the
// land does, and as they do)
function e91Lin(c) { const f = v => { v = Math.max(0, Math.min(1, v / 255)); return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return [Math.round(255 * f(c[0])), Math.round(255 * f(c[1])), Math.round(255 * f(c[2]))]; }
