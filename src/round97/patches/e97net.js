// ======== round 97: the Earth made more as it is (claude/earth-more-real-2026-12.md) ========
// ---- trees as the map has them: their kind from their own leaves, genus and height; else from where they grow ----
// (a tree's kind, as the page draws it: 0 a broadleaf (a round crown), 1 a spruce or fir (a cone), 2 a pine (a tall bare
// trunk, a flat crown high up), 3 a column (a cypress, a Lombardy poplar), 4 a palm. Before, every tree was a
// broadleaf or a cone by latitude alone - 40 % cones from 42 degrees: Paris's quays planted with spruces among its plane
// trees, no palm in Dubai, Los Angeles or Rio, every tree's trunk green)
function n97Tags(p) { const t = p && p.source_tags; if (!t) return null; if (typeof t === 'object') return t; try { return JSON.parse(t); } catch (e) { return null; } }
const N97PALM = /^(phoenix|washingtonia|cocos|roystonea|archontophoenix|trachycarpus|syagrus|livistona|sabal|butia|chamaerops|dypsis|areca|elaeis|caryota|ravenea|bismarckia|wodyetia|veitchia|howea|rhapis|arecaceae)/;
const N97PINE = /^(pinus)/, N97COL = /^(cupressus|juniperus|thuja|chamaecyparis|calocedrus|platycladus|populus nigra|populus italica)/;
const N97CONE = /^(picea|abies|larix|tsuga|pseudotsuga|cedrus|sequoia|sequoiadendron|metasequoia|cryptomeria|taxus|araucaria|cunninghamia|taxodium|chamaecyparis obtusa)/;
// (where it grows: shares by the square's latitude and longitude - palms where frost is rare, pines round the
// Mediterranean and the dry subtropics, spruce and fir in the north and high up - and the tree's own setting: a street's
// or a park's single trees are broadleaves more than the woods round them are)
function n97TreeCtx(M) {
  const lat = M.F.lat, alat = Math.abs(lat), lon = M.F.MX0 / RE / D2R;
  const eAsia = lat > 0 && lon > 95 && lon < 150, wCoast = (lon > -125 && lon < -110 && lat > 0) || (lon > -10 && lon < 45 && lat > 0) || (lat < 0 && ((lon > 110 && lon < 155) || (lon > -76 && lon < -55) || (lon > 15 && lon < 35)));
  const arid = lat > 12 && lat < 32 && lon > -18 && lon < 62; // (the Sahara's and Arabia's edges and the Gulf: date palms)
  const palm = arid ? 0.45 : alat < 23.5 ? (eAsia ? 0.1 : 0.3) : alat < 30 ? (eAsia ? 0.05 : 0.25) : alat < 36 ? (wCoast && !eAsia ? 0.14 : 0) : 0;
  const needle = alat > 60 ? 0.85 : alat > 52 ? 0.6 : alat > 44 ? 0.35 : alat > 34 ? 0.3 : alat > 23.5 ? 0.15 : 0.06;
  const med = alat > 30 && alat <= 45 && wCoast && !eAsia; // (the Mediterranean's and California's: pines and cypresses)
  return { alat, palm, needle, med, eAsia };
}
// (a needle tree's kind: spruces and firs in the north and high up, pines and cypresses by the Mediterranean, pines with
// planted stands of larch, cedar and cypress in East Asia, pines in the tropics)
function n97Needle(T, h, elev) { if (T.alat > 50 || elev > 1300) return h < 0.75 ? 1 : 2; if (T.med) return h < 0.7 ? 2 : h < 0.85 ? 3 : 1; if (T.eAsia && T.alat > 30) return h < 0.65 ? 2 : 1; return T.alat < 30 ? 2 : h < 0.6 ? 1 : 2; }
// (cx: 'forest', 'scrub', 'tree' (single), 'row', 'street'; h in 0..1, its own; elev the land's height there)
function n97Kind(T, st, cx, h, elev) {
  if (st) { const g = String(st.genus || st.species || st.taxon || st['genus:en'] || st['species:en'] || '').toLowerCase().replace(/[^a-z ]/g, ' ').trim();
    if (g) { if (N97PALM.test(g) || /\bpalm\b/.test(g)) return 4; if (N97PINE.test(g)) return 2; if (N97COL.test(g)) return 3; if (N97CONE.test(g)) return 1; return 0; }
    const lt = String(st.leaf_type || '').toLowerCase();
    if (/^needle/.test(lt)) return n97Needle(T, h, elev); if (/^broad/.test(lt)) return T.palm > 0.2 && cx !== 'forest' && h < T.palm * 0.5 ? 4 : 0; if (lt === 'mixed') return h < 0.5 ? n97Needle(T, h * 2, elev) : 0; }
  const up = Math.max(0, Math.min(1, (elev - 800) / 1200)), N = T.needle + up * (0.9 - T.needle);
  const share = cx === 'forest' || cx === 'scrub' ? N : T.alat > 55 ? N * 0.5 : N * 0.15, palm = cx === 'forest' ? T.palm * 0.25 : cx === 'scrub' ? 0 : T.palm;
  if (h < palm) return 4; const h2 = (h - palm) / Math.max(1e-6, 1 - palm);
  if (h2 < share) return n97Needle(T, h2 / Math.max(1e-6, share), elev);
  if (cx === 'row' && T.alat > 40 && T.alat < 55 && h2 > 0.92) return 3; // (a Lombardy poplar now and then in a row)
  return 0; }
// (its size where the map gives its height: the page's trees stand some 8 m at size 1)
function n97Size(st, s) { const H = st && parseFloat(st.height); return H > 1.5 && H < 120 ? Math.max(0.3, Math.min(3.2, H / 8.5)) : s; } // (no more than 27 m: the trunk grows with it)
// ---- a gore: the paving between two roads that part (or meet) at a shallow angle, from where their kerbs meet to where
// they lie 1.8 m apart, its hatching painted ----
// (before, a junction's area ended at a fillet 0.4 m round where the kerbs met, and beyond it the two roads parted with
// nothing between them: the land, or on a deck a slot open to the ground. Yan'an Elevated Road's split in Shanghai opened
// so, and a wheel astride it dropped. Now the junction's area takes in the wedge between the two kerbs out to the arms' cuts
// (n97Wedge, for n91Outline), and beyond the cuts a strip joins the two roads' own edge points (n97Gores), so there is no
// step. The strip runs until the edges lie N97NOSE apart, where a deck's parapets begin (structMesh leaves none where
// another road runs on within 1.8 m). It stops sooner where their heights part by more than a kerb's worth - and from
// there, while they run within 1.8 m of each other, each has its parapet on that side (n97Wall: before, two decks at
// different heights 0.5 m apart had none between them, the slot open) - and after 300 m at most)
const N97NOSE = 1.8;
function n97Wedge(c, ca, cb) { if (!c || !c.gore || !ca || !cb || c.px == null) return null;
  const beh = cu => (c.px - cu.x.x) * cu.a.d[0] + (c.pz - cu.x.z) * cu.a.d[1] < -0.05; if (!beh(ca) || !beh(cb)) return null;
  return [[c.px, c.pz], [ca.p1[0], ca.p1[1]], [cb.p0[0], cb.p0[1]]]; }
// (a chain of a ribbon's edge points from its cut at the junction outward: side +1 the arm's left (+n), -1 its right)
function n97Chain(V, e, end, side) { const R = e.rows, n = R.length, nc = R[0].row.length, col = side > 0 ? (end ? 0 : nc - 1) : (end ? nc - 1 : 0), out = []; let d = 0, px = 0, pz = 0;
  for (let k = 0; k < n; k++) { const r = R[end ? n - 1 - k : k], v = r.row[col], x = V[v * 6], z = V[v * 6 + 2]; if (k) d += Math.hypot(x - px, z - pz); out.push({ v, cv: r.row[(nc - 1) >> 1], d, kd: r.kd, s: r.s }); px = x; pz = z; } return out; }
// (the s along its road of a chain's point d along it)
function n97S(ch, d) { const n = ch.length; let k = 0; while (k + 2 < n && ch[k + 1].d < d) k++; const a = ch[k], b = ch[Math.min(k + 1, n - 1)], L = b.d - a.d, t = L > 1e-9 ? Math.max(0, Math.min(1, (d - a.d) / L)) : 0; return a.s + (b.s - a.s) * t; }
// (a road's parapet on side sg (+1 its left, -1 its right) kept along its stretch k to k + 1: a gore's two decks apart in
// height - see n97Gores)
function n97Wall(R, k, sg) { const W = R.n97w; if (!W) return false; const sa = Math.min(R.s[k], R.s[k + 1]), sb = Math.max(R.s[k], R.s[k + 1]); for (const [s0, s1, side] of W) if (side === sg && sb > s0 && sa < s1) return true; return false; }
// (a chain's point d along it: [x, y, z, u, v] and the segment it is on)
function n97At(V, ch, d) { const n = ch.length; let k = 0; while (k + 2 < n && ch[k + 1].d < d) k++; const a = ch[k], b = ch[Math.min(k + 1, n - 1)], L = b.d - a.d, t = L > 1e-9 ? Math.max(0, Math.min(1, (d - a.d) / L)) : 0, o = [];
  for (let q = 0; q < 5; q++) o.push(V[a.v * 6 + q] + (V[b.v * 6 + q] - V[a.v * 6 + q]) * t); o.k = k; return o; }
function n97Gores(M, V, vert, tri) { const net = M.net, m = M.F.m, NOSE = N97NOSE * m, sw = R => R.p90 && R.p90.sw && !R.kd.some(q => q !== 0);
  for (const C of net.J) { const A = C.arms; if (!A || A.length < 2 || !C.out) continue;
    for (const a of A) { const c = a.cn && a.cn[1]; if (!c || !(c.dl < 25 * D2R) || A.length < 2) continue; const b = c.b, ea = a.e, eb = b.e; if (ea === eb || !ea.rows || !eb.rows || ea.rows.length < 2 || eb.rows.length < 2 || sw(ea.R) || sw(eb.R)) continue;
      const ca = n97Chain(V, ea, a.end, 1), cb = n97Chain(V, eb, b.end, -1), Lc = Math.min(ca[ca.length - 1].d, cb[cb.length - 1].d), Lmax = Math.min(Lc, 300 * m);
      // (how far the two kerbs lie apart d along them - less than nought where they still overlap - and how much their
      // heights differ there)
      const sgap = d => { const p = n97At(V, ca, d), q = n97At(V, cb, d), k = Math.min(p.k, ca.length - 2), c0 = ca[k].cv, c1 = ca[k + 1].cv, t = (d - ca[k].d) / Math.max(1e-6, ca[k + 1].d - ca[k].d), cx = V[c0 * 6] + (V[c1 * 6] - V[c0 * 6]) * t, cz = V[c0 * 6 + 2] + (V[c1 * 6 + 2] - V[c0 * 6 + 2]) * t;
        let ux = p[0] - cx, uz = p[2] - cz; const ul = Math.hypot(ux, uz) || 1; ux /= ul; uz /= ul; const g = Math.hypot(p[0] - q[0], p[2] - q[2]); return { g: (q[0] - p[0]) * ux + (q[2] - p[2]) * uz >= -0.02 * m ? g : -g, dy: Math.abs(p[1] - q[1]) }; };
      const bad = d => { const G = sgap(d); return G.g >= NOSE || G.dy > 0.2 + 0.1 * Math.max(0, G.g); };
      // (where they part: at the cuts, or - the kerbs meeting beyond them, a long taper - where they cross, within 60 m)
      let d0 = 0; if (sgap(0).g < 0) { d0 = null; for (let d = 0.5 * m; d <= Math.min(Lmax, 60 * m); d += 0.5 * m) if (sgap(d).g >= 0) { let lo = d - 0.5 * m, hi = d; for (let it = 0; it < 10; it++) { const mid = (lo + hi) / 2; if (sgap(mid).g >= 0) hi = mid; else lo = mid; } d0 = hi; break; } }
      if (d0 === null || bad(d0)) continue; let dN = Lmax;
      for (let d = d0 + 0.5 * m; d <= Lmax; d += 0.5 * m) if (bad(d)) { let lo = d - 0.5 * m, hi = d; for (let it = 0; it < 10; it++) { const mid = (lo + hi) / 2; if (bad(mid)) hi = mid; else lo = mid; } dN = lo; break; }
      // (parted in height while still within 1.8 m of each other: their parapets on those sides as far as they stay so)
      if (dN < Lmax && sgap(dN + 0.25 * m).g < NOSE) { let dW = Lc; for (let d = dN + 0.5 * m; d <= Lc; d += 0.5 * m) if (sgap(d).g >= NOSE) { dW = d; break; }
        const sA = a.end ? -1 : 1, sB = b.end ? 1 : -1, mark = (e, ch, sg) => { const s0 = n97S(ch, dN), s1 = n97S(ch, dW); (e.R.n97w || (e.R.n97w = [])).push([Math.min(s0, s1), Math.max(s0, s1), sg]); };
        mark(ea, ca, sA); mark(eb, cb, sB); }
      if (dN - d0 < 0.3 * m) continue;
      // (the two chains from d0 to dN, each begun and ended there by a point on its segment)
      const pt = (ch, d) => { const hit = ch.find(p => Math.abs(p.d - d) <= 0.05 * m); if (hit) return hit; const P = n97At(V, ch, d), q = ch[Math.min(P.k, ch.length - 1)]; return { v: vert(null, P[0], P[1], P[2], P[3], P[4]), cv: q.cv, d, kd: q.kd }; };
      const cut = ch => { const o = [pt(ch, d0)]; for (const p of ch) if (p.d > d0 + 0.05 * m && p.d < dN - 0.05 * m) o.push(p); o.push(pt(ch, dN)); return o; };
      const pa = cut(ca), pb = cut(cb), surf = ea.R.surf || 0; let i = 0, j = 0;
      const kd = (p, q) => p.kd === q.kd ? p.kd : (p.kd === 1 || q.kd === 1 ? 1 : 0);
      while (i < pa.length - 1 || j < pb.length - 1) { if (j >= pb.length - 1 || (i < pa.length - 1 && pa[i + 1].d <= pb[j + 1].d)) { tri(pa[i].v, pa[i + 1].v, pb[j].v, kd(pa[i], pb[j]), surf, 4095); i++; } else { tri(pa[i].v, pb[j + 1].v, pb[j].v, kd(pa[i], pb[j]), surf, 4095); j++; } }
      // (for its paint: both kerbs from where they meet (in the junction's area, if they meet before the cuts), as points
      // [x, y, z], how far along, the way out across its road there and how far in from it the road's edge line runs - the
      // gore's V - with that line's width and colour)
      const P3 = v => [V[v * 6], V[v * 6 + 1], V[v * 6 + 2]], inJ = d0 === 0 && c.px != null && !c.straight, X = inJ ? [c.px, C.y ? C.y(c.px, c.pz) : V[pa[0].v * 6 + 1], c.pz] : P3(pa[0].v);
      const eline = (R, sg) => { let E = null; for (const L of (R.p90 && R.p90.lines) || []) if (L.k === 'e' && Math.sign(L.o) === sg) E = L; return E; };
      const line = (ch, E) => { const o = [], p0 = P3(ch[0].v), dx0 = Math.hypot(p0[0] - X[0], p0[2] - X[2]) - ch[0].d;
        for (const q of ch) { const p = P3(q.v), cc = P3(q.cv); let ux = p[0] - cc[0], uz = p[2] - cc[2]; const l = Math.hypot(ux, uz) || 1; ux /= l; uz /= l; o.push({ p, d: dx0 + q.d, ux, uz, ins: E ? Math.max(0.1 * m, Math.min(l - 0.1 * m, l - Math.abs(E.o))) : Math.min(0.3 * m, 0.5 * l) }); }
        if (inJ) o.unshift({ p: X, d: 0, ux: o[0].ux, uz: o[0].uz, ins: o[0].ins }); return o; };
      const EA = eline(ea.R, a.end ? -1 : 1), EB = eline(eb.R, b.end ? 1 : -1);
      (C.gores || (C.gores = [])).push({ L: line(pa, EA), R: line(pb, EB), EA, EB, inJ, kd: kd(pa[0], pb[0]) }); } } }
// (a gore's paint: its V - each road's edge line from where the two meet to the road's cut, where the road's own line
// goes on - and chevrons within it 3 m apart, their points upstream, each bar 0.3 m wide, 0.15 m clear of the V)
function n97GorePaint(M, mark, mky, inSq) { const net = M.net, m = M.F.m; if (!net || !net.J) return;
  const at = (L, d) => { let k = 0; while (k + 2 < L.length && L[k + 1].d < d) k++; const a = L[k], b = L[Math.min(k + 1, L.length - 1)], l = b.d - a.d, t = l > 1e-9 ? Math.max(0, Math.min(1, (d - a.d) / l)) : 0, f = (u, v) => u + (v - u) * t;
    const ux = f(a.ux, b.ux), uz = f(a.uz, b.uz), ul = Math.hypot(ux, uz) || 1, ins = f(a.ins, b.ins); return [f(a.p[0], b.p[0]) - ux / ul * ins, f(a.p[1], b.p[1]), f(a.p[2], b.p[2]) - uz / ul * ins]; };
  const Y = (x, z, y) => { const h = n91Y(M, x, z, y + 0.6); return (h !== null && h > y - 0.6 ? h : y) + 0.015; };
  const bar = (cm, a, b, hw) => { let ux = b[0] - a[0], uz = b[2] - a[2]; const ul = Math.hypot(ux, uz); if (ul < 0.05 * m) return; ux /= ul; uz /= ul; const px = -uz * hw, pz = ux * hw; if (!inSq((a[0] + b[0]) / 2, (a[2] + b[2]) / 2, 0)) return;
    r90Quad(cm, [[a[0] - px, Y(a[0] - px, a[2] - pz, a[1]), a[2] - pz], [a[0] + px, Y(a[0] + px, a[2] + pz, a[1]), a[2] + pz], [b[0] - px, Y(b[0] - px, b[2] - pz, b[1]), b[2] - pz], [b[0] + px, Y(b[0] + px, b[2] + pz, b[1]), b[2] + pz]]); };
  for (const C of net.J) for (const G of C.gores || []) { const end = Math.min(G.L[G.L.length - 1].d, G.R[G.R.length - 1].d);
    // (the V's point: where the two edge lines have parted)
    let d0 = null; for (let d = 0; d <= end; d += 0.25 * m) { const l = at(G.L, d), r = at(G.R, d), q = G.L[Math.min(1, G.L.length - 1)]; if ((r[0] - l[0]) * q.ux + (r[2] - l[2]) * q.uz > 0.1 * m) { d0 = d; break; } }
    if (d0 === null) continue;
    if (G.inJ) for (const [S, E] of [[G.L, G.EA], [G.R, G.EB]]) { if (!E) continue; const dc = S[1] ? S[1].d : 0; for (let d = d0; d < dc - 0.01; d += 2 * m) bar(E.col ? mky : mark, at(S, d), at(S, Math.min(dc, d + 2 * m)), (E.w || 0.15) * m / 2); }
    for (let d = d0 + 1 * m; d < end; d += 3 * m) { const l = at(G.L, d), r = at(G.R, d), mid = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2, (l[2] + r[2]) / 2], w = Math.hypot(l[0] - r[0], l[2] - r[2]) / 2 - 0.15 * m; if (w < 0.25 * m) continue;
      for (const [S, O] of [[G.L, G.R], [G.R, G.L]]) { const d2 = Math.min(end, d + w), s2 = at(S, d2), o2 = at(O, d2), gw = Math.hypot(s2[0] - o2[0], s2[2] - o2[2]) || 1, f = 0.15 * m / gw;
        bar(mark, mid, [s2[0] + (o2[0] - s2[0]) * f, s2[1] + (o2[1] - s2[1]) * f, s2[2] + (o2[2] - s2[2]) * f], 0.15 * m); } } } }
// ---- a deck's sides where the surface beside it is at another height ----
// (structMesh leaves a deck's parapet out where another road runs on from its edge within 2.5 m of its height, so two
// decks side by side a step apart - a ramp climbing beside the road it leaves - had none between them; and it laid a
// deck's sides at the road's own width though the surface may be narrower there (n93Apart), so Yan'an's parapets stood
// 2 m into the lanes beside them. Its sides are now at the surface's width (r97.py, the square's cross-sections), and a
// parapet is kept where 1.2 m beyond the edge there is a surface 0.35 to 4.5 m above or below the deck's own - not where
// that surface runs on under or over the deck's edge itself, nor within 12 m of a junction, where roads meet at heights
// their planes are still easing together: a parapet there would stand in another road's lanes)
function n97Drop(M, p, q, ox, oz) { if (!M.net || !M.net.ix) return false; const m = M.F.m, ex = (p[0] + q[0]) / 2, ez = (p[2] + q[2]) / 2, y0 = n91Y(M, ex - ox * 0.2 * m, ez - oz * 0.2 * m, (p[1] + q[1]) / 2 + 1.5); if (y0 === null) return false;
  for (const P of [p, q, [ex, 0, ez]]) { const J = junAt(M, P[0], P[2]); if (J && J.d < 12 * m) return false; }
  const cx = ex + ox * 1.2 * m, cz = ez + oz * 1.2 * m, near = n91Y(M, cx, cz, y0 + 0.35); if (near !== null && near > y0 - 0.35) return false;
  const y = n91Y(M, cx, cz, y0 + 4.5); if (!(y !== null && y > y0 - 4.5 && Math.abs(y - y0) >= 0.35)) return false;
  const ix = ex - ox * 0.4 * m, iz = ez - oz * 0.4 * m, lo = n91Y(M, ix, iz, y0 - 0.35), hi = n91Y(M, ix, iz, y0 + 4.5); // (another surface under or over its edge)
  return !(lo !== null && lo > y0 - 4.5) && !(hi !== null && hi > y0 + 0.35); }
