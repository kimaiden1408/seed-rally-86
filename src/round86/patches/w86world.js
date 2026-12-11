// ==== ROUND 86: THE WHOLE SHUTO NETWORK ====
// A Shuto course driven alone is laid in the whole Shuto Expressway round it: every carriageway and slip road of the
// network (real/shuto_net.json, built from the map and one height solution over all of it - tools/world86.js) is there
// to drive, from Saitama to Yokohama and out over the bay, each junction open as it is built. The course is the road the
// clock runs on: leave it by a slip road or a junction and the run is not timed (the car drives on wherever the
// network goes); come back to the course and cross its start line going its way and a new run is timed from there, a
// rolling start, its times kept apart from the standing starts'.
// - The network's roads are drawn round the car as it goes, in squares of W86C.tile metres (the nearest first, one a
//   frame), and dropped well behind it: decks with their parapets, girders and piers, tunnels with their walls, roof and
//   lamps, roads on the ground with their barriers and their sides down to the land, the paint - edge lines, lane lines,
//   each speed-change lane's line, the gores - each diverge's crash cushion, toll booths, and where the network ends - a
//   slip road at the street, a road where another operator's begins - a row of barriers and a no-entry board.
// - Every road surface, held or drawn, is found under a wheel by its height (stacked decks, a deck over the course: the
//   one under the wheel, not the one over it); every parapet is a wall to strike; where the network's road is open to
//   another the same way and level with it, there is none. Off the course on the network the stage's edge (edgeAt)
//   holds nothing back: the network's own parapets do.
// - The course is the stage as before, its road, its lanes beside it at each junction and its scenery; the network's
//   own copy of the course's carriageway is left out, and the network's other roads are not drawn by the course's
//   scenery (they are the network's): a slip road the course's junction holds to its nose begins there as the course's
//   junction has it (round 85: clip85, hold85), level with the course; roads crossing over or under it are kept clear of
//   it; where the network goes on past a course's end, its heights are eased onto the course's.
// - Races with friends, rallies and rallycross keep the course as round 85 made it: each slip road closed at its nose.
const W86_IDS = new Set(['shuto_c1_out', 'shuto_c1_in', 'shuto_bay', 'shuto_wangan']);
const W86C = { cell: 16, tile: 400, par: 1.05, gird: 1.8, tun: 5.4, pier: 32, budget: 5, near: { high: 1450, medium: 1150, low: 850, vlow: 650 } };
const W86F = { DRV: 1, HID: 2, WL: 4, WR: 8, SUP: 16, PCL: 32 };
function w86Decode(N) {
  const dd = (A, q) => { const o = new Float64Array(A.length); let p = 0; for (let k = 0; k < A.length; k++) { p += A[k]; o[k] = p / q; } return o; };
  const unrle = (A, n, q) => { const o = new Float64Array(n); let k = 0; for (let j = 0; j + 1 < A.length; j += 2) for (let c = 0; c < A[j + 1] && k < n; c++) o[k++] = A[j] / q; return o; };
  for (const w of N.ways) { w.X = dd(w.x, 100); w.Z = dd(w.z, 100); w.Y = dd(w.y, 100); w.G = dd(w.g, 10); w.CS = dd(w.cs, 1000); const n = w.X.length; w.EL = unrle(w.el, n, 100); w.ER = unrle(w.er, n, 100); w.x = w.z = w.y = w.g = w.cs = w.el = w.er = null; }
  return N;
}
const W86 = {
  net: null, loading: null, on: false, T: null, ids: null, opt: null, ways: null, grid: null, wgrid: null, tiles: new Map(), tileSegs: null, root: null, mats: null, ft: null, q: [], qT: 0,
  hitW: 0, offT: 0, lastD: NaN, st: null, boardMats: [], layV: null, gan: null, glowOn: null,
  option() { if (!this.opt) this.opt = lsGet('sr86.w86', { on: 1 }); return this.opt; },
  setOn(v) { this.option().on = v ? 1 : 0; lsSet('sr86.w86', this.opt); },
  async load() {
    if (this.net) return this.net;
    if (!this.loading) this.loading = (async () => { try { const r = await fetch('real/shuto_net.json'); if (!r.ok) return null; this.net = w86Decode(JSON.parse(await rwGunzip(await r.arrayBuffer()))); this.ids = new Set(this.net.ways.map(w => w.id)); return this.net; } catch (e) { console.warn('w86 load', e); this.loading = null; return null; } })();
    return this.loading;
  },
  // (the network with a course: a Shuto course of the game's, driven alone, the option on)
  wanted(K) { return !!this.net && !!K && W86_IDS.has(K.preset) && this.option().on !== 0 && (typeof MP === 'undefined' || MP.phase === 'off') && !(typeof G !== 'undefined' && G.rally); },
  // (from rwStageOf, before the stage is laid: the network's roads are the network's to draw - see rwBridges)
  prep(K) { const on = this.wanted(K); K.w86 = on ? 1 : 0; for (const L of K.net || []) L._w86 = on && this.ids.has(L.id) ? 1 : 0; },
  drop() { this.dropJob(); if (W86S.job) { W86S.job = null; } for (const t of this.tiles.values()) this.dropTile(t); this.tiles.clear(); for (const t of W86S.sq.values()) this.dropTile(t); W86S.sq.clear(); W86S.q = []; if (this.root && this.root.parent) this.root.parent.remove(this.root); this.root = null; this.on = false; this.T = null; this.ways = null; this.grid = null; this.wgrid = null; this.tileSegs = null; this.q = []; },
  // the network laid for a stage (from startRun: once a stage)
  build(T) {
    if (this.T === T && this.on) return; this.drop(); const C = T && T.real; if (!C || !C.w86 || !this.net) return; const t0 = performance.now(), N = this.net;
    const mw = rwMerc(N.o[0], N.o[1]), mc = rwMerc(C.o[0], C.o[1]), cw = Math.cos(N.o[0] * D2R), cc = Math.cos(C.o[0] * D2R), K = cc / cw, OX = (mw[0] - mc[0]) * cc, OZ = -(mw[1] - mc[1]) * cc, Y0 = C.y0 || 0;
    this.fr = { K, OX, OZ, Y0 }; const F = W86F, WS = this.ways = [], byId = new Map(); for (const L of C.net || []) byId.set(L.id, L);
    for (const w of N.ways) { const n = w.X.length; if (n < 2) continue; const x = new Float32Array(n), z = new Float32Array(n), y = new Float32Array(n), g = new Float32Array(n), cs = new Float32Array(n), el = new Float32Array(n), er = new Float32Array(n), s = new Float32Array(n), f = new Uint8Array(n - 1);
      for (let k = 0; k < n; k++) { x[k] = w.X[k] * K + OX; z[k] = w.Z[k] * K + OZ; y[k] = w.Y[k] - Y0; g[k] = w.G[k] - Y0; cs[k] = w.CS[k]; el[k] = w.EL[k]; er[k] = w.ER[k]; if (k) s[k] = s[k - 1] + Math.hypot(x[k] - x[k - 1], z[k] - z[k - 1]); }
      for (let k = 0; k + 1 < n; k++) { const c = w.f.charCodeAt(k) - 48; f[k] = (c & 1 ? F.HID : F.DRV) | (c & 2 ? F.WL : 0) | (c & 4 ? F.WR : 0); }
      WS.push({ i: WS.length, src: w, id: w.id, m: w.m, ln: w.ln, w: w.w, br: w.br, tu: w.tu, n, x, z, y, g, cs, el, er, s, f, n0: w.n0, n1: w.n1, len: s[n - 1] }); }
    { const tun = new Map(); for (const R of WS) if (R.tu) for (const nd of [R.n0, R.n1]) if (nd) tun.set(nd, (tun.get(nd) || 0) + 1); for (const R of WS) if (R.tu) { R.po0 = (tun.get(R.n0) || 0) < 2; R.po1 = (tun.get(R.n1) || 0) < 2; } } // (a tunnel's portal: at an end no other tunnel goes on from)
    const st = this.st = { ways: WS.length, held: 0, clipped: 0, sup: 0, bumps: 0, eased: 0 };
    // (a slip road the course's junction holds: its nose and its heights to there as the course's junction has them)
    const heldEnds = []; // (where a held slip road's heights - the course's at its nose - end apart from its own: eased on into the roads it goes on to, below)
    for (const R of WS) { const L = byId.get(R.id); if (!L || (!L.hold85 && !L.clip85) || L.x.length < 2) continue; const cum = rw85Cum(L), sL = new Float32Array(R.n); let hint = 0; const y0 = R.y.slice();
      for (let k = 0; k < R.n; k++) { const p = w86Proj(L, cum, R.x[k], R.z[k], hint); hint = p.k; sL[k] = p.s; if (L.hold85) R.y[k] = rw85Hold(L, p.s, R.y[k]); }
      if (L.hold85) { st.held++; heldEnds.push([R, R.y[0] - y0[0], R.y[R.n - 1] - y0[R.n - 1]]); }
      if (L.clip85) { const clip = new Uint8Array(R.n - 1); for (let k = 0; k + 1 < R.n; k++) clip[k] = rw85Clipped(L, (sL[k] + sL[k + 1]) / 2) ? 1 : 0;
        // (the network's own hold of it under its main road - the course here - gives way to the course's: the stretch it
        // held, where it touches the course's, drawn from the course's nose with its parapets)
        for (let k = 0; k + 1 < R.n; k++) if (clip[k]) { R.f[k] = (R.f[k] & ~(F.DRV | F.WL | F.WR)) | F.HID | F.PCL; st.clipped++; }
        for (let k = 0; k + 1 < R.n; k++) if (clip[k]) for (const dir of [1, -1]) { let j = k + dir; while (j >= 0 && j + 1 < R.n && !clip[j] && (R.f[j] & F.HID) && !(R.f[j] & F.PCL)) { R.f[j] = (R.f[j] & ~F.HID) | F.DRV | F.WL | F.WR; j += dir; } } } }
    // (the network's copy of the course's own carriageway - and any other road of the network's the map draws on it, the
    // same way and level: left out, the course is it)
    const P = T.pts, nP = P.length, LP = colLP(T);
    const onCourse = (x, z, y, h) => { const pt = rw84Pt(T, x, z); if (!pt) return null; const info = locate(T, x, z, pt.i); if (Math.abs(info.lat) > info.w / 2 + 1.5) return null; /* (on the course's road, or over its edge: a slip road the course's junction does not hold, drawn by the map over it) */ if (Math.abs(wrapAngle(h - info.h)) > 0.5) return null; if (!LP && ((info.s <= 0 && info.t <= 0) || (info.s >= nP - 2 && info.t >= 1))) return null; const yc = roadYAt(T, info.dist); return Math.abs(y - yc) < (Math.abs(info.lat) < info.w / 2 - 0.4 ? 6.0 : 3.2) ? info : null; }; /* (its line on the course's road: the course's own however far the two solutions put them apart - a road over or under it is 6 m or more off it) */
    for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!(R.f[k] & (F.DRV | F.HID))) continue; const xm = (R.x[k] + R.x[k + 1]) / 2, zm = (R.z[k] + R.z[k + 1]) / 2, ym = (R.y[k] + R.y[k + 1]) / 2, h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]);
      if (onCourse(xm, zm, ym, h)) { R.f[k] = (R.f[k] & ~(F.DRV | F.HID | F.WL | F.WR)) | F.SUP; st.sup++; } }
    // (heights eased onto the course's where the network goes on from it - past a course's ends, its own carriageway
    // left out only where the course is - and roads crossing over or under the course kept clear of it)
    const seeds = [];
    for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!(R.f[k] & F.SUP)) continue; for (const [a, b] of [[k, k - 1], [k + 1, k + 1]]) { if (b < 0 || b >= R.n - 1 || (R.f[b] & F.SUP)) continue; const pt = rw84Pt(T, R.x[a], R.z[a]); if (!pt) continue; const info = locate(T, R.x[a], R.z[a], pt.i), yc = roadSurfY(T, info.dist, clamp(info.lat, -info.w / 2, info.w / 2), info.w), d = yc - R.y[a]; if (Math.abs(d) > 0.03) seeds.push({ R, k: a, d, dir: b < k ? -1 : 1 }); } }
    for (const R of WS) { let hint = -1; for (let k = 0; k < R.n; k++) { const fk = R.f[Math.min(k, R.n - 2)]; if (fk & F.SUP) continue; const pt = rw84Pt(T, R.x[k], R.z[k]); if (!pt || pt.d > pt.p.w / 2 + 14) continue;
        const info = locate(T, R.x[k], R.z[k], hint >= 0 ? hint : pt.i); hint = info.ri; const hwR = Math.max(R.el[k], R.er[k]); if (Math.abs(info.lat) > info.w / 2 + hwR + 0.6) continue; const ha = Math.atan2(R.x[Math.min(R.n - 1, k + 1)] - R.x[Math.max(0, k - 1)], R.z[Math.min(R.n - 1, k + 1)] - R.z[Math.max(0, k - 1)]), dh = Math.abs(wrapAngle(ha - info.h)); if (dh < 0.35 || dh > Math.PI - 0.35) continue;
        const yc = roadYAt(T, info.dist), d = R.y[k] - yc, deck = !!(P[clamp(info.i, 0, nP - 1)].wall); let need = 0;
        if (d > 0.5 && d < 6.4) need = 6.4 - d; else if (d < -0.5 && d > -7.0 && (deck || R.tu)) need = -(7.0 + d); if (need) { seeds.push({ R, k, d: need, dir: 0 }); st.bumps++; } } }
    { const ends = new Map(), held = new Set(heldEnds.map(h => h[0])); for (const R of WS) for (const [nd, e] of [[R.n0, 0], [R.n1, 1]]) { if (!nd) continue; let A = ends.get(nd); if (!A) ends.set(nd, A = []); A.push([R, e]); }
      for (const [R, d0, d1] of heldEnds) for (const [nd, d] of [[R.n0, d0], [R.n1, d1]]) { if (!nd || Math.abs(d) < 0.05) continue;
        for (const [R2, e2] of ends.get(nd) || []) { if (R2 === R || held.has(R2)) continue; const k2 = e2 ? R2.n - 1 : 0; if (R2.f[Math.min(k2, R2.n - 2)] & F.SUP) continue; seeds.push({ R: R2, k: k2, d, dir: e2 ? -1 : 1 }); st.heldOn = (st.heldOn || 0) + 1; } } }
    w86Ease(WS, seeds); st.eased = seeds.length;
    // (the course's road kept clear of the network's roads beside it: its own carriageway and its junctions' lanes beside
    // it (x85), and 0.8 m more for a parapet. Each road of the network's running along it - within 35 degrees, either way -
    // at a height where its deck, parapets or tunnel would reach into the course's (from its parapet's or its tunnel's
    // height and a metre under the course to 6 m over it):
    // - along the course's own road the same way: the course's copy (the solution put it off the course's height), left out;
    // - joining the course level with it the same way (a slip road at its nose, the copy beside its line): it keeps its road
    //   (it meets the course's, level) but no parapet stands on the course's road or lanes, and it is set to the course's
    //   height there (eased back along it); a stretch wholly on the course's road and lanes is the course's, left out;
    // - else its edge on the course's side cut back - past its own line if need be - to clear the course; the same way, a
    //   stretch left narrower than a lane is left out (the course's lane is it); the other way (a carriageway beside the
    //   course's the map puts in its lanes) its other edge carried out up to 4 m to keep a lane's width)
    { const cx = this.st.cx = { trim: 0, sup: 0, par: 0, ext: 0, hole: 0, lev: 0 }, MG = 0.8, COSP = Math.cos(0.61);
      const clearPass = () => { const seeds2 = []; // (run twice: the first's eases move some roads, the second catches those)
      const cAt = (x, z, hv) => { const g = rw84Pt(T, x, z); if (!g || g.d > 45) return null; const info = locate(T, x, z, g.i); if (!LP && ((info.s <= 0 && info.t <= 0) || (info.s >= nP - 2 && info.t >= 1))) return null;
        const kap = Math.cos(wrapAngle(hv - info.h)); if (Math.abs(kap) < COSP) return null; const p = P[clamp(info.i, 0, nP - 1)], X = p.x85 || [0, 0];
        const cl = clamp(info.lat, -info.w / 2, info.w / 2); return { c0: info.lat, kap, yc: roadYAt(T, info.dist), ys: roadSurfY(T, info.dist, cl, info.w), ysL: roadSurfY(T, info.dist, clamp(cl + 0.5, -info.w / 2, info.w / 2), info.w), ysR: roadSurfY(T, info.dist, clamp(cl - 0.5, -info.w / 2, info.w / 2), info.w), w2: p.w / 2, fL: p.w / 2 + (X[0] || 0), fR: p.w / 2 + (X[1] || 0) }; };
      for (const R of WS) { const n = R.n; let near = false; for (let v = 0; v < n && !near; v += 3) { const g = rw84Pt(T, R.x[v], R.z[v]); if (g && g.d < 60) near = true; } if (!near) { const g = rw84Pt(T, R.x[n - 1], R.z[n - 1]); if (!g || g.d >= 60) continue; }
        // (each drivable stretch's ends and middle against the course: none - clear of it -, its copy, joining it level, or
        // to cut back; with the network's offsets l from its line - left positive - over the course's road and lanes and
        // the room for a parapet, la to lb)
        const tall = R.tu ? W86C.tun : W86C.par, S = new Array((n - 1) * 3).fill(null), SC = new Array(n - 1).fill(null), vNeed = new Float32Array(n), vN = new Uint8Array(n), noseS = []; // (noseS: where along it a slip road the course's junction holds leaves the course's lane, or joins it)
        for (let k = 1; k + 1 < n; k++) if (!!(R.f[k] & F.PCL) !== !!(R.f[k - 1] & F.PCL)) noseS.push(R.s[k]);
        for (let k = 0; k + 1 < n; k++) { if (!(R.f[k] & F.DRV)) continue; const hv = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]); let cut = 0, join = 0, copy = 0, whole = 1, any = 0;
          for (let ti = 0; ti < 3; ti++) { const t = ti / 2, x = R.x[k] + (R.x[k + 1] - R.x[k]) * t, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t, y = R.y[k] + (R.y[k + 1] - R.y[k]) * t, el = R.el[k] + (R.el[k + 1] - R.el[k]) * t, er = R.er[k] + (R.er[k + 1] - R.er[k]) * t;
            const c = cAt(x, z, hv); if (!c) { whole = 0; continue; } const dy = y - c.yc; if (dy <= -(tall + 1.0) || dy >= 6.0) { whole = 0; continue; }
            const l1 = (-c.fR - MG - c.c0) / c.kap, l2 = (c.fL + MG - c.c0) / c.kap, la = Math.min(l1, l2), lb = Math.max(l1, l2); if (lb <= -er || la >= el) { whole = 0; continue; }
            // (well under the course or over it - a road passing under or over it along it, crossing at a narrow angle - is
            // kept clear of it in height, not cut back: under it, its parapets' or tunnel's top 1.1 m under the course's road;
            // over it, 5 m over it)
            const nearN = noseS.length && noseS.some(sn => Math.abs(R.s[k] + (R.s[k + 1] - R.s[k]) * t - sn) < 40) && c.kap > 0 && Math.abs(dy) < 6; // (a slip road the course's junction holds, within 40 m of its nose, over or by the course's lanes: it comes down to the course's level - joining it - not over it)
            if (!nearN && (dy < -1.5 || dy > 3.4)) { whole = 0; const need = dy < 0 ? -(tall + 1.1) - dy : 5.0 - dy; if (dy < 0 ? need < 0 : need > 0) { const vs = ti === 0 ? [k] : ti === 2 ? [k + 1] : [k, k + 1]; for (const v of vs) if (!vN[v] || Math.abs(need) > Math.abs(vNeed[v])) { vNeed[v] = need; vN[v] = 1; } } continue; }
            const cls = c.kap > 0 && Math.abs(c.c0) < c.w2 && Math.abs(dy) >= 0.35 && !nearN ? 2 : c.kap > 0 && (Math.abs(dy) < 0.35 || nearN) ? 1 : 0; // (2 copy, 1 joining level - a slip road the course's junction holds, by its nose, joins it even where the heights left it off its level -, 0 to cut back)
            const m0 = (-c.fR - c.c0) / c.kap, m1 = (c.fL - c.c0) / c.kap; if (!(Math.min(m0, m1) <= -er + 0.2 && Math.max(m0, m1) >= el - 0.2)) whole = 0;
            S[k * 3 + ti] = { cls, la, lb, el, er, c }; any = 1; if (cls === 0) cut = 1; else if (cls === 1) join = 1; else copy = 1; }
          if (any) SC[k] = { cut, join, copy, whole }; }
        for (let v = 0; v < n; v++) if (vN[v]) { seeds2.push({ R, k: v, d: vNeed[v], dir: 0 }); cx.vert = (cx.vert || 0) + 1; }
        // (the course's copy, and a stretch joining it level wholly on its road and lanes: the course's, left out)
        for (let k = 0; k + 1 < n; k++) { const q = SC[k]; if (q && (q.copy || (q.join && !q.cut && q.whole))) { R.f[k] = (R.f[k] & ~(F.DRV | F.WL | F.WR)) | F.SUP; SC[k] = null; cx.sup++; } }
        // (the cuts on the side the course is on - where it covers the road's middle, the side that keeps more -; a joining
        // stretch's parapets on or by the course's road, none, and its points there set to the course's height; where a
        // stretch comes down onto the course's level, its point joining it cut back too unless the road goes on joining it)
        const elM = new Float32Array(n).fill(1e9), erM = new Float32Array(n).fill(1e9), lev = new Float32Array(n), levN = new Uint8Array(n), csN = new Float32Array(n).fill(NaN), np = new Uint8Array(n - 1);
        const cutAt = (e, v) => { if ((e.la + e.lb) / 2 < (e.el - e.er) / 2) erM[v] = Math.min(erM[v], -e.lb); else elM[v] = Math.min(elM[v], e.la); };
        for (let k = 0; k + 1 < n; k++) { const q = SC[k]; if (!q) continue;
          for (let ti = 0; ti < 3; ti++) { const e = S[k * 3 + ti]; if (!e) continue; const vs = ti === 0 ? [k] : ti === 2 ? [k + 1] : [k, k + 1];
            if (e.cls !== 1) { for (const v of vs) cutAt(e, v); continue; }
            for (const sd of [1, -1]) { const ed = sd > 0 ? e.el : -e.er, cl = e.c.c0 + ed * e.c.kap; if (cl > -e.c.fR - 0.6 && cl < e.c.fL + 0.6) np[k] |= sd > 0 ? 1 : 2; }
            if (ti === 1) continue; const v = vs[0]; lev[v] = e.c.ys - R.y[v]; levN[v] = 1; csN[v] = (Math.abs(e.c.c0) < e.c.w2 - 0.5 ? e.c.ysL - e.c.ysR : 0) * e.c.kap;
            if (q.cut) { const o = ti === 0 ? k - 1 : k + 1, oq = o >= 0 && o < n - 1 ? SC[o] : null; if (!oq || !oq.join) cutAt(e, v); } } }
        for (let k = 0; k + 1 < n; k++) { if (np[k] & 1 && R.f[k] & F.WL) { R.f[k] &= ~F.WL; cx.par++; } if (np[k] & 2 && R.f[k] & F.WR) { R.f[k] &= ~F.WR; cx.par++; } }
        // (a road joining the course level: its points on or by the course's road set to its height and crossfall there, each
        // run's ends eased back along it over 30 m)
        for (let v = 0; v < n; v++) if (levN[v]) { R.y[v] += lev[v]; if (!isNaN(csN[v])) R.cs[v] = csN[v]; (R._lock || (R._lock = new Uint8Array(n)))[v] = 1; cx.lev++; if (v > 0 && !levN[v - 1]) seeds2.push({ R, k: v - 1, d: lev[v], dir: -1, D: 30 }); if (v < n - 1 && !levN[v + 1]) seeds2.push({ R, k: v + 1, d: lev[v], dir: 1, D: 30 }); } // (held at the course's level against the eases - see w86Ease - each run eased back from the next point out)
        // (the cuts made: each point's edges, the other edge carried out to keep a lane - the other way - or, the same way, a
        // stretch narrower than a lane left out)
        const minW = Math.min(R.w, 3.4), w0 = new Float32Array(n); let any = false;
        for (let v = 0; v < n; v++) { w0[v] = R.el[v] + R.er[v]; if (elM[v] > 1e8 && erM[v] > 1e8) continue; any = true; let el = Math.min(R.el[v], elM[v]), er = Math.min(R.er[v], erM[v]);
          if (elM[v] < 1e8 && erM[v] < 1e8) { if (R.el[v] - elM[v] > R.er[v] - erM[v]) el = R.el[v]; else er = R.er[v]; } // (cut on one side only: the smaller cut's)
          R.el[v] = el; R.er[v] = er; cx.trim++; }
        if (!any) continue;
        const same = (() => { let a = 0, b = 0; for (let k = 0; k + 1 < n; k++) { const hv = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), g = rw84Pt(T, R.x[k], R.z[k]); if (!g || g.d > 45) continue; if (Math.cos(wrapAngle(hv - g.p.h)) > 0) a++; else b++; } return a >= b; })();
        for (let v = 0; v < n; v++) { const wv = R.el[v] + R.er[v]; if (wv >= minW - 0.01) continue;
          if (same && wv < 0.5 * w0[v]) { for (const kk of [v - 1, v]) if (kk >= 0 && kk < n - 1 && (R.f[kk] & F.DRV)) { R.f[kk] = (R.f[kk] & ~(F.DRV | F.WL | F.WR)) | F.SUP; cx.sup++; } continue; } // (the same way, mostly on the course's road: the course's lane is it)
          const cutR = erM[v] < 1e8 && R.er[v] <= erM[v] + 1e-4, need = minW - wv;
          if (cutR) R.el[v] += Math.min(need, 4.0); else R.er[v] += Math.min(need, 4.0); cx.ext++;
          if (R.el[v] + R.er[v] < 1.0) { for (const kk of [v - 1, v]) if (kk >= 0 && kk < n - 1 && (R.f[kk] & F.DRV)) { R.f[kk] = (R.f[kk] & ~(F.DRV | F.WL | F.WR)) | F.SUP; cx.hole++; } } } }
      // (a piece of a road left between stretches left out, on the course's road and lanes: the course's, left out too)
      for (const R of WS) { let k = 0; while (k + 1 < R.n) { if (!(R.f[k] & F.DRV)) { k++; continue; } let e = k; while (e + 1 < R.n - 1 && (R.f[e + 1] & F.DRV)) e++; const bL = k > 0 && (R.f[k - 1] & F.SUP), bR = e + 1 < R.n - 1 && (R.f[e + 1] & F.SUP), len = R.s[e + 1] - R.s[k];
          if (bL && bR && len < 16) { let on = 0; for (let v = k; v <= e + 1; v++) { const g = rw84Pt(T, R.x[v], R.z[v]); if (!g || g.d > 30) continue; const info = locate(T, R.x[v], R.z[v], g.i), X = P[clamp(info.i, 0, nP - 1)].x85, ex = X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0; if (Math.abs(info.lat) < info.w / 2 + ex + 1 && Math.abs(R.y[v] - roadYAt(T, info.dist)) < 6) on = 1; }
            if (on) for (let q = k; q <= e; q++) { R.f[q] = (R.f[q] & ~(F.DRV | F.WL | F.WR)) | F.SUP; cx.isl = (cx.isl || 0) + 1; } }
          k = e + 1; } }
      if (seeds2.length) w86Ease(WS, seeds2); };
      clearPass(); clearPass();
      // (last, the roads crossing over the course - over its road or lanes - with 5 m under them at least, and those under a
      // course on a deck or in a tunnel 6.5 m under it: what the eases above left of the clearances made before)
      const seeds3 = [];
      for (const R of WS) { let hint = -1; for (let k = 0; k < R.n; k++) { const fk = R.f[Math.min(k, R.n - 2)]; if (!(fk & F.DRV)) continue; const pt = rw84Pt(T, R.x[k], R.z[k]); if (!pt || pt.d > 40) continue;
          const info = locate(T, R.x[k], R.z[k], hint >= 0 ? hint : pt.i); hint = info.ri; const X = P[clamp(info.i, 0, nP - 1)].x85, foot = info.w / 2 + (X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0), hwR = Math.max(R.el[k], R.er[k]); if (Math.abs(info.lat) > foot + hwR + 0.6) continue;
          const ha = Math.atan2(R.x[Math.min(R.n - 1, k + 1)] - R.x[Math.max(0, k - 1)], R.z[Math.min(R.n - 1, k + 1)] - R.z[Math.max(0, k - 1)]), dh = Math.abs(wrapAngle(ha - info.h)); if (dh < 0.61 || dh > Math.PI - 0.61) continue;
          const d = R.y[k] - roadYAt(T, info.dist), deck = !!(P[clamp(info.i, 0, nP - 1)].wall); let need = 0; if (d > 0.5 && d < 5.0) need = 5.0 - d; else if (d < -0.5 && d > -6.5 && (deck || R.tu)) need = -(6.5 + d); if (need) seeds3.push({ R, k, d: need, dir: 0 }); } }
      if (seeds3.length) { w86Ease(WS, seeds3); cx.bump2 = seeds3.length; } }
    // (the grids: each drivable stretch in the cells its deck covers; each parapet as a thin wall in the cells along it)
    this.grid = new Map(); this.wgrid = new Map(); const S = W86C.cell, add = (M, x0, x1, z0, z1, v) => { for (let a = Math.floor(x0 / S); a <= Math.floor(x1 / S); a++) for (let b = Math.floor(z0 / S); b <= Math.floor(z1 / S); b++) { const key = a * 131072 + b; let A = M.get(key); if (!A) M.set(key, A = []); A.push(v); } };
    for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const fk = R.f[k]; if (!(fk & F.DRV)) continue; const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 0.3;
      add(this.grid, Math.min(R.x[k], R.x[k + 1]) - r, Math.max(R.x[k], R.x[k + 1]) + r, Math.min(R.z[k], R.z[k + 1]) - r, Math.max(R.z[k], R.z[k + 1]) + r, R.i * 65536 + k);
      for (const sd of [1, -1]) { if (!(fk & (sd > 0 ? F.WL : F.WR))) continue; const wl = w86WallOf(R, k, sd); if (!wl) continue; add(this.wgrid, wl.x0, wl.x1, wl.z0, wl.z1, wl); } }
    // (whether a stretch of the network's - its deck from edge to edge - reaches into the course's road and lanes, 0.5 m
    // more, at a height its deck, parapets or tunnel would stand in them)
    const clashC = (R, k) => { const tall = R.tu ? W86C.tun : W86C.par, hv = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), lx = Math.cos(hv), lz = -Math.sin(hv);
      for (const t of [0, 0.5, 1]) { const el = R.el[k] + (R.el[k + 1] - R.el[k]) * t, er = R.er[k] + (R.er[k + 1] - R.er[k]) * t, y = R.y[k] + (R.y[k + 1] - R.y[k]) * t;
        for (const l of [-er, (el - er) / 2, el]) { const x = R.x[k] + (R.x[k + 1] - R.x[k]) * t + lx * l, z = R.z[k] + (R.z[k + 1] - R.z[k]) * t + lz * l, g = rw84Pt(T, x, z); if (!g || g.d > 30) continue;
          const info = locate(T, x, z, g.i); if (!LP && ((info.s <= 0 && info.t <= 0) || (info.s >= nP - 2 && info.t >= 1))) continue; const X = P[clamp(info.i, 0, nP - 1)].x85, ex = X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0, dy = y - roadYAt(T, info.dist);
          if (Math.abs(info.lat) < info.w / 2 + ex + 0.5 && dy > -(tall + 1.0) && dy < 6.0) return true; } }
      return false; };
    // (a stretch the network holds under a main road's widened deck to the nose, where no deck covers it - the main road
    // the course, its junction not built there, or a deck the solution left at another height: open, drawn and driven
    // as its own)
    { const hit = []; let n = 0; for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { const fk = R.f[k]; if (!(fk & F.HID) || (fk & (F.PCL | F.SUP))) continue; const xm = (R.x[k] + R.x[k + 1]) / 2, zm = (R.z[k] + R.z[k + 1]) / 2, ym = (R.y[k] + R.y[k + 1]) / 2;
        const pt = rw84Pt(T, xm, zm); if (!pt || pt.d > pt.p.w / 2 + 30) continue; // (by the course: elsewhere the main road's deck is the network's own)
        if (this.inRoad(xm, zm, 0, hit).some(h => h.R !== R && Math.abs(h.y - ym) < 1.2)) continue;
        if (clashC(R, k)) continue; // (not into the course's road and lanes at a height its deck or parapets would stand in them)
        R.f[k] = (fk & ~F.HID) | F.DRV; n++; const r = Math.max(R.el[k], R.er[k], R.el[k + 1], R.er[k + 1]) + 0.3;
        add(this.grid, Math.min(R.x[k], R.x[k + 1]) - r, Math.max(R.x[k], R.x[k + 1]) + r, Math.min(R.z[k], R.z[k + 1]) - r, Math.max(R.z[k], R.z[k + 1]) + r, R.i * 65536 + k); }
      st.opened = n; }
    // (the features: each diverge's crash cushion, the closures, the toll booths - placed on their roads; the cushions and
    // closures solid)
    this.ft = { cushions: [], close: [], toll: [] };
    for (const c of N.cushions || []) { const x = c[0] * K + OX, z = c[1] * K + OZ, yc = c[3] != null ? c[3] - Y0 : null; let r = null; for (const h of this.inRoad(x, z, 0.5, [])) if (!r || (yc != null ? Math.abs(h.y - yc) < Math.abs(r.y - yc) : h.y > r.y)) r = h; if (!r) continue; /* (at its own junction's level, where roads stack) */ { const g = rw84Pt(T, x, z); if (g && g.d < 40) { const info = locate(T, x, z, g.i), X = P[clamp(info.i, 0, nP - 1)].x85, ex = X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0; if (Math.abs(info.lat) < info.w / 2 + ex + 1.5 && Math.abs(r.y - roadYAt(T, info.dist)) < 3) { st.cushOut = (st.cushOut || 0) + 1; continue; } } } /* (by the course's road: its junctions' own cushions are there) */ this.ft.cushions.push({ x, z, y: r.y, h: c[2] }); for (let j = 0; j < 4; j++) { const fx = Math.sin(c[2]), fz = Math.cos(c[2]), cx = x - fx * (0.45 + j * 0.85), cz = z - fz * (0.45 + j * 0.85); add(this.wgrid, cx - 1, cx + 1, cz - 1, cz + 1, w86Post(cx, cz, r.y, 0.45, 0.9)); } }
    const at = (wi, k) => { const R = WS[wi]; if (!R) return null; const kk = clamp(k, 0, R.n - 2); if (!(R.f[kk] & F.DRV) && !(R.f[Math.max(0, kk - 1)] & F.DRV)) return null; return R; };
    const onCourseRoad = (x, z, y) => { const g = rw84Pt(T, x, z); if (!g || g.d > 40) return false; const info = locate(T, x, z, g.i), X = P[clamp(info.i, 0, nP - 1)].x85, ex = X ? X[info.lat >= 0 ? 0 : 1] || 0 : 0; return Math.abs(info.lat) < info.w / 2 + ex + 0.5 && Math.abs(y - roadYAt(T, info.dist)) < 3; }; // (on the course's road or lanes, at its level)
    // (a closure's row across its road: where a post of it would stand in another road's lane - the closed road still
    // beside the road it left - moved on along the closed road until clear of it, up to 40 m; else none)
    const rowClear = (R, k) => { const k2 = clamp(k + 1, 1, R.n - 1), h = Math.atan2(R.x[k2] - R.x[k2 - 1], R.z[k2] - R.z[k2 - 1]), lx = Math.cos(h), lz = -Math.sin(h), hit = [];
      for (let l = -R.er[k] - 0.6; l <= R.el[k] + 0.61; l += 0.5) { const px = R.x[k] + lx * l, pz = R.z[k] + lz * l; if (this.inRoad(px, pz, 0.6, hit).some(q => q.R !== R && Math.abs(q.y - R.y[k]) < 2.0)) return false; } return true; };
    for (const c0 of N.close || []) { let c = c0; if (at(c[0], c[1])) { const R0 = WS[c[0]]; let kk = clamp(c[1], 0, R0.n - 1), ok = rowClear(R0, kk); const dir = c[3] > 0 ? 1 : -1, s0 = R0.s[kk];
        while (!ok) { kk += dir; if (kk < 0 || kk > R0.n - 1 || Math.abs(R0.s[kk] - s0) > 40 || !at(c[0], kk)) break; ok = rowClear(R0, kk); }
        if (!ok) { st.closeGone = (st.closeGone || 0) + 1; continue; } if (kk !== c[1]) { c = [c[0], kk, c[2], c[3]]; st.closeMoved = (st.closeMoved || 0) + 1; } }
      const R = at(c[0], c[1]); if (!R) continue; const k = clamp(c[1], 0, R.n - 1); { const lx = Math.cos(Math.atan2(R.x[clamp(k + 1, 1, R.n - 1)] - R.x[clamp(k + 1, 1, R.n - 1) - 1], R.z[clamp(k + 1, 1, R.n - 1)] - R.z[clamp(k + 1, 1, R.n - 1) - 1])), lz = -Math.sin(Math.atan2(R.x[clamp(k + 1, 1, R.n - 1)] - R.x[clamp(k + 1, 1, R.n - 1) - 1], R.z[clamp(k + 1, 1, R.n - 1)] - R.z[clamp(k + 1, 1, R.n - 1) - 1])); let on = false; for (let l = -R.er[k]; l <= R.el[k] + 0.01 && !on; l += 0.5) on = onCourseRoad(R.x[k] + lx * l, R.z[k] + lz * l, R.y[k]); if (on) { st.closeOut = (st.closeOut || 0) + 1; continue; } } /* (not across the course's road: a road of the network's ending on it ends into it) */ const k2 = clamp(k + (c[3] > 0 ? 1 : -1), 0, R.n - 1), h = Math.atan2(R.x[k2] - R.x[k], R.z[k2] - R.z[k]) * 1, o = { x: R.x[k], z: R.z[k], y: R.y[k], h: c[3] > 0 ? h : h + Math.PI, el: R.el[k], er: R.er[k], kind: c[2], mid: (R.el[k] - R.er[k]) / 2 * (c[3] > 0 ? 1 : -1) }; this.ft.close.push(o);
      const lx = Math.cos(o.h), lz = -Math.sin(o.h), w2 = (o.el + o.er) / 2, mid = o.mid; for (let l = -w2; l <= w2 + 0.01; l += 1.0) { const px = o.x + lx * (mid + l), pz = o.z + lz * (mid + l); add(this.wgrid, px - 1, px + 1, pz - 1, pz + 1, w86Post(px, pz, o.y, 0.55, 0.85)); } }
    for (const c of N.toll || []) { const R = at(c[0], c[1]); if (!R) continue; const k = clamp(c[1], 0, R.n - 2); this.ft.toll.push({ x: R.x[k], z: R.z[k], y: R.y[k], h: Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), el: R.el[k], er: R.er[k], kind: c[2], ln: R.ln | 0 }); }
    // (round 88: a toll plaza's islands between its lanes, solid; see w86DrawToll)
    for (const o of this.ft.toll) { if (o.kind === 1) continue; const P = w86TollPlan(o), lx = Math.cos(o.h), lz = -Math.sin(o.h), fx = Math.sin(o.h), fz = Math.cos(o.h);
      for (const I of P.isl) { const cx = o.x + lx * I.l, cz = o.z + lz * I.l, q = []; for (const [u, v] of [[-I.w / 2, -I.len / 2], [I.w / 2, -I.len / 2], [I.w / 2, I.len / 2], [-I.w / 2, I.len / 2]]) q.push(cx + lx * u + fx * v, cz + lz * u + fz * v);
        const xs = [q[0], q[2], q[4], q[6]], zs = [q[1], q[3], q[5], q[7]]; add(this.wgrid, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), { q, sl: null, bot: o.y - 0.5, top: o.y + 2.75, t0: null, t1: null }); st.islands = (st.islands || 0) + 1; } }
    this.gan = w86Gantries(this, N); st.gantries = this.gan.length;
    this.gores = []; for (const gr of N.gores || []) this.gores.push({ sd: gr.sd, a: gr.a.map(p => [p[0] * K + OX, p[1] * K + OZ, p[2] * K + OX, p[3] * K + OZ]) });
    // (the squares the network is drawn in: each stretch by its middle's)
    this.tileSegs = new Map(); const TL = W86C.tile; for (const R of WS) for (let k = 0; k + 1 < R.n; k++) { if (!(R.f[k] & F.DRV)) continue; const key = w86TKey(Math.floor((R.x[k] + R.x[k + 1]) / 2 / TL), Math.floor((R.z[k] + R.z[k + 1]) / 2 / TL)); let A = this.tileSegs.get(key); if (!A) this.tileSegs.set(key, A = []); A.push(R.i * 65536 + k); }
    for (const [list, kind] of [[this.ft.cushions, 'c'], [this.ft.close, 'x'], [this.ft.toll, 't']]) for (const o of list) { const key = w86TKey(Math.floor(o.x / TL), Math.floor(o.z / TL)); let A = this.tileSegs.get(key); if (!A) this.tileSegs.set(key, A = []); (A.ft || (A.ft = [])).push([kind, o]); }
    for (const gr of this.gores) { const p = gr.a[gr.a.length >> 1], key = w86TKey(Math.floor(p[0] / TL), Math.floor(p[1] / TL)); let A = this.tileSegs.get(key); if (!A) this.tileSegs.set(key, A = []); (A.ft || (A.ft = [])).push(['g', gr]); }
    for (const o of this.gan) { const key = w86TKey(Math.floor(o.x / TL), Math.floor(o.z / TL)); let A = this.tileSegs.get(key); if (!A) this.tileSegs.set(key, A = []); (A.ft || (A.ft = [])).push(['n', o]); }
    this.root = new THREE.Group(); this.root.name = 'w86'; scene.add(this.root); this.T = T; this.on = true; this.hitW = 0; this.offT = 0; w86LandIndex(); // (the land along it: see w86LandTick)
    w88Warm(this); // (round 88: every program of the network's made now, none in the drive)
    this.clear(T); // (the course's own solids out of the network's roads: see clear)
    st.ms = Math.round(performance.now() - t0); console.log('w86 build', JSON.stringify(st));
  },
  // the network's road surface under (x, z) for something at height y: the highest one not more than 0.7 m over it
  // (a wheel's centre stands that high over its road); null where there is none
  surf(x, z, y, loose) {
    const A = this.grid && this.grid.get(Math.floor(x / W86C.cell) * 131072 + Math.floor(z / W86C.cell)); if (!A) return null; const t0 = loose ? -0.6 : -0.04, t1 = loose ? 1.6 : 1.04;
    const lim = y === undefined ? 1e9 : y + 0.7, WS = this.ways; let by = -1e9, bR = null, bk = 0, bl = 0;
    for (let q = 0; q < A.length; q++) { const e = A[q], R = WS[e >>> 16], k = e & 65535, X = R.x, Z = R.z, ax = X[k], az = Z[k], ex = X[k + 1] - ax, ez = Z[k + 1] - az, L2 = ex * ex + ez * ez;
      if (L2 < 1e-6) continue; const t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < t0 || t > t1) continue; const tc = t < 0 ? 0 : t > 1 ? 1 : t, L = Math.sqrt(L2), lat = ((x - ax) * ez - (z - az) * ex) / L;
      const el = R.el[k] + (R.el[k + 1] - R.el[k]) * tc, er = R.er[k] + (R.er[k + 1] - R.er[k]) * tc; if (lat > el + 0.05 || -lat > er + 0.05) continue;
      const ys = R.y[k] + (R.y[k + 1] - R.y[k]) * tc + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * tc) * lat; if (ys > lim || ys <= by) continue; by = ys; bR = R; bk = k; bl = lat; }
    if (!bR && !loose) return this.surf(x, z, y, true); // (on the outside of a bend, between two stretches' ends: each stretch carried on past its ends)
    if (!bR) return null; this._r.y = by; this._r.R = bR; this._r.k = bk; this._r.lat = bl; return this._r;
  },
  _r: { y: 0, R: null, k: 0, lat: 0 },
  // a parapet, cushion or closure the point (a tyre: within rad of it) is in, out the shallowest way (see barrierAt)
  wall(x, z, y, rad, cx, cz) {
    const A = this.wgrid && this.wgrid.get(Math.floor(x / W86C.cell) * 131072 + Math.floor(z / W86C.cell)); if (!A) return null; let best = null;
    for (let q = 0; q < A.length; q++) { const o = A[q]; if (y - rad > o.top || y + rad < o.bot) continue; const top = slabTop(o, x, z); if (y - rad > top) continue;
      const h = cx != null && o.sl ? slabOnTop(slabHit(o.sl, x, z, rad, cx, cz), top, y - rad) : ptQuad(x, z, o.q, rad); if (h && (!best || h.pen > best.pen)) best = { pen: h.pen, n: [h.nx, h.ny || 0, h.nz], kind: BAR_HIT[7], e: BAR_E[7], mu: BAR_MU[7], snd78: 'conc' }; }
    return best;
  },
  // whether (x, z) is on or by (within pad of) a road of the network's
  near(x, z, pad) {
    const S = W86C.cell, WS = this.ways; if (!this.grid) return false;
    for (let a = Math.floor((x - pad) / S); a <= Math.floor((x + pad) / S); a++) for (let b = Math.floor((z - pad) / S); b <= Math.floor((z + pad) / S); b++) { const A = this.grid.get(a * 131072 + b); if (!A) continue;
      for (const e of A) { const R = WS[e >>> 16], k = e & 65535, ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = Math.hypot(x - ax - ex * t, z - az - ez * t); if (d < Math.max(R.el[k], R.er[k]) + pad) return true; } }
    return false;
  },
  // the drivable stretches whose carriageway a disc round (x, z), r across, reaches more than 0.2 m into: each with its
  // surface's height there (into out)
  inRoad(x, z, r, out) {
    out.length = 0; if (!this.grid) return out; const S = W86C.cell, WS = this.ways, pad = r + 0.3;
    for (let a = Math.floor((x - pad) / S); a <= Math.floor((x + pad) / S); a++) for (let b = Math.floor((z - pad) / S); b <= Math.floor((z + pad) / S); b++) { const A = this.grid.get(a * 131072 + b); if (!A) continue;
      for (let q = 0; q < A.length; q++) { const e = A[q], R = WS[e >>> 16], k = e & 65535, ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez; if (L2 < 1e-6) continue;
        const t = ((x - ax) * ex + (z - az) * ez) / L2; if (t < 0 || t > 1) continue; const L = Math.sqrt(L2), lat = ((x - ax) * ez - (z - az) * ex) / L, el = R.el[k] + (R.el[k + 1] - R.el[k]) * t, er = R.er[k] + (R.er[k + 1] - R.er[k]) * t;
        if (lat - r > el - 0.2 || -lat - r > er - 0.2) continue; out.push({ y: R.y[k] + (R.y[k + 1] - R.y[k]) * t + (R.cs[k] + (R.cs[k + 1] - R.cs[k]) * t) * clamp(lat, -er, el), R }); } }
    return out;
  },
  // The course's own solids where a road of the network's runs - made for the course alone: a house's walls, a pier of a
  // bridge over the course or of its own, a tunnel's portal face beside its mouth, the map's walls, a post, a crowd
  // barrier, a hedge. Level with the road: left out, and not drawn (a house, a wall, a pier: see rwBuildings59, rwBoxes,
  // buildStage; a prop folded away); the road over it: cut down under the road; the road under it, in its tunnel:
  // lifted over it. (Twice: before the stage is drawn, for what layStage made; after, for the props the drawing made.)
  clear(T) {
    if (!this.on || this.T !== T) return; const P = T.pts, nP = P.length, hit = [], st = this.st, C = T.real || {};
    const pt = i => P[clamp(i | 0, 0, nP - 1)];
    // (a solid from foot fy, by course point p, against the roads through (x, z): its top cut under one over it and its
    // foot lifted over one under it - into o; 1 if one is level with it)
    // (and a junction's lane beside the course - round 85's: x85 - where the network's slip road begins: driven too)
    const inLane = (x, z, r, top, bot) => { const g = rw84Pt(T, x, z); if (!g) return false; const info = locate(T, x, z, g.i), X = P[clamp(info.i, 0, nP - 1)].x85; if (!X) return false; const e = X[info.lat >= 0 ? 0 : 1] || 0, al = Math.abs(info.lat); if (e < 0.5 || al - r > info.w / 2 + e - 0.2 || al + r < info.w / 2 + 0.2) return false; const yc = roadYAt(T, info.dist); return bot < yc + 2.0 && top > yc + 0.05; };
    const vs = (x, z, r, p, fy, o) => { let lev = 0; for (const h of this.inRoad(x, z, r, hit)) { if (o.bot >= h.y + 2.0 || o.top <= h.y + 0.05) continue;
        if (h.y > fy + 4.0) o.top = Math.min(o.top, h.y - 0.4); else if ((h.R.tu && !p.rwtu) || h.y < fy - 3.0) o.bot = Math.max(o.bot, h.y + 4.8); else lev = 1; } return lev || (inLane(x, z, r, o.top, o.bot) ? 1 : 0); };
    const quadPts = q => { const out = [], la = Math.hypot(q[2] - q[0], q[3] - q[1]), lb = Math.hypot(q[6] - q[0], q[7] - q[1]), na = Math.max(2, Math.ceil(la / 0.7)), nb = Math.max(2, Math.ceil(lb / 0.7));
      for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) { const u = i / na, v = j / nb, x0 = q[0] + (q[2] - q[0]) * u, z0 = q[1] + (q[3] - q[1]) * u, x1 = q[6] + (q[4] - q[6]) * u, z1 = q[7] + (q[5] - q[7]) * u; out.push(x0 + (x1 - x0) * v, z0 + (z1 - z0) * v); } return out; };
    // (the boxes: a pier - the course's own, or one of a bridge over it - not drawn either, wherever a road meets it)
    const seen = new Set(), gone = new Set(); let cut = 0;
    for (const L of T.boxAt || []) if (L) for (const b of L) { if (seen.has(b) || !b.q) continue; seen.add(b); const p = pt(b.i), fy = b.bot > -1e3 ? b.bot : p.y - 0.3, o = { top: b.top, bot: b.bot }, Q = quadPts(b.q); let lev = 0;
      for (let k = 0; k < Q.length; k += 2) lev |= vs(Q[k], Q[k + 1], 0, p, fy, o);
      const moved = o.top !== b.top || o.bot !== b.bot, pier = b.f86 || b.ov86;
      if (lev || (pier && moved)) { gone.add(b); if (b.src86) b.src86.w86x = 1; if (b.f86) (b.f86.off86 || (b.f86.off86 = new Set())).add(b.i); if (b.ov86) (b.ov86.off86 || (b.ov86.off86 = new Set())).add(Math.round(b.s86 * 4)); }
      else if (moved) { b.top = o.top; b.bot = o.bot; if (b.t0 != null) { b.t0 = Math.min(b.t0, o.top); b.t1 = Math.min(b.t1, o.top); } cut++; } }
    for (const L of T.boxAt || []) if (L) for (const b of L) if (b.src86 && b.src86.w86x) gone.add(b); // (a house or a wall a road runs into: all of it)
    if (gone.size) for (let i = 0; i < T.boxAt.length; i++) { const L = T.boxAt[i]; if (L && L.some(b => gone.has(b))) { const L2 = L.filter(b => !gone.has(b)); T.boxAt[i] = L2.length ? L2 : null; } }
    // (a building's parts, drawn for it, left out with it)
    const inPoly = (x, z, X, Z) => { let c = false; for (let a = 0, b = X.length - 1; a < X.length; b = a++) if ((Z[a] > z) !== (Z[b] > z) && x < (X[b] - X[a]) * (z - Z[a]) / (Z[b] - Z[a] || 1e-9) + X[a]) c = !c; return c; };
    const outB = (C.bld || []).filter(b => b.w86x && b.bp); if (outB.length) for (const q of C.bpart || []) { if (q.w86x || !q.x || !q.x.length) continue; let cx = 0, cz = 0; for (let k = 0; k < q.x.length; k++) { cx += q.x[k]; cz += q.z[k]; } cx /= q.x.length; cz /= q.x.length; if (outB.some(b => inPoly(cx, cz, b.x, b.z))) q.w86x = 1; }
    // (the props: left out and folded away, level with a road - one in a tunnel under the course's ground excepted)
    const gc = new Set();
    for (const L of T.colAt || []) if (L) for (const col of L) { if (!col || col.end || col.hw85 || gc.has(col) || col.w86x) continue; const p = pt(col.i); let lev = 0; // (a junction's own cushion stays)
      for (const s2 of solidsOf(T, col)) { const top = s2.H != null ? s2.g + s2.H : s2.top, bot = s2.bot != null ? s2.bot : s2.H != null ? s2.g : -1e4;
        for (const h of this.inRoad(s2.x, s2.z, s2.R || 0.1, hit)) { if (bot >= h.y + 2.0 || top <= h.y + 0.05 || (h.R.tu && !p.rwtu)) continue; lev = 1; break; } if (!lev && inLane(s2.x, s2.z, s2.R || 0.1, top, bot)) lev = 1; if (lev) break; }
      if (lev) gc.add(col); }
    if (gc.size) { for (let i = 0; i < T.colAt.length; i++) { const L = T.colAt[i]; if (L && L.some(c => gc.has(c))) { const L2 = L.filter(c => !gc.has(c)); T.colAt[i] = L2.length ? L2 : null; } }
      for (const col of gc) { col.w86x = 1; Props.show(col, false); if (col.link) for (const c of col.link) if (c && c.link) c.link = c.link.filter(x => x !== col); } }
    T._barQs = null; st.cleared = (st.cleared || 0) + gone.size; st.cut = (st.cut || 0) + cut; st.props = (st.props || 0) + gc.size;
  },
  // (from rw85ZoneHud: off the course, the road the car is on - its route and name - under the clock in place of the
  // course's interchanges; always handled here while the run is void)
  zoneHud() {
    let el = document.getElementById('czTag'); if (!el) { const fb = document.getElementById('fbTag'); if (!fb) return true; el = document.createElement('div'); el.id = 'czTag'; el.className = 'cztag'; fb.after(el); }
    const c = G.car, r = c ? this.surf(c.x, c.z, (c.yb || 0) + 0.6) : null, w = r && r.R.src, s = w ? ((w.ref ? w.ref + ' · ' : '') + (w.nm || '')).trim() : '';
    if (!s) { if (!el.hidden) el.hidden = true; return true; } if (el._t !== s) { el._t = s; el.textContent = s; } if (el.hidden) el.hidden = false; return true;
  },
  // (from rwTunnels: how far out from the course's line a tunnel's portal face beside its mouth - at road point p, on
  // side sd, from L0 out to L1 - may reach before a road of the network's level with the mouth: to 0.3 m short of it)
  faceReach(T, p, sd, L0, L1, y0) {
    if (!this.on || this.T !== T) return Infinity; const lx = Math.cos(p.h) * sd, lz = -Math.sin(p.h) * sd, hit = [];
    for (let L = L0; L <= L1; L += 0.25) for (const h of this.inRoad(p.x + lx * L, p.z + lz * L, 0, hit)) if (Math.abs(h.y - y0) < 4.5) return Math.max(L0, L - 0.3);
    return Infinity;
  },
  // (from w86DrawSeg: a pier's column at (x, z), r round, under a deck at y: clear of the course's road and of the
  // network's roads under the deck)
  pierFree(x, z, r, y) {
    const T = this.T; if (!T) return true; const pt = rw84Pt(T, x, z);
    if (pt && pt.d < pt.p.w / 2 + r + 3) { const info = locate(T, x, z, pt.i); if (Math.abs(info.lat) < info.w / 2 + r + 0.6 && roadYAt(T, info.dist) < y - 2) return false; }
    for (const h of this.inRoad(x, z, r, [])) if (h.y < y - 2) return false;
    return true;
  },
  // the nearest place on the network's roads to (x, z) to put a car back on: a lane's middle, facing the traffic's way
  spot(x, z, y) {
    let best = null; const WS = this.ways; if (!WS) return null;
    for (const rad of [40, 160, 640]) { const S = W86C.cell; for (let a = Math.floor((x - rad) / S); a <= Math.floor((x + rad) / S); a++) for (let b = Math.floor((z - rad) / S); b <= Math.floor((z + rad) / S); b++) { const A = this.grid.get(a * 131072 + b); if (!A) continue;
        for (const e of A) { const R = WS[e >>> 16], k = e & 65535; if (R.tu && rad > 40) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0.1, 0.9), px = ax + ex * t, pz = az + ez * t, d = Math.hypot(x - px, z - pz) + (y != null ? Math.abs(R.y[k] - y) * 0.5 : 0); if (!best || d < best.d) best = { d, x: px, z: pz, h: Math.atan2(ex, ez), R, k, y: R.y[k] + (R.y[k + 1] - R.y[k]) * t }; } }
      if (best) break; }
    if (!best) return null; const R = best.R, k = best.k, lat = (R.el[k] - R.er[k]) / 2; // (the road's middle: where its edges were cut back past its line, still on it)
    return { x: best.x + Math.cos(best.h) * lat, z: best.z - Math.sin(best.h) * lat, h: best.h, y: best.y };
  },
  // ---- drawing, round the car ----
  tick(dt) {
    if (!this.on || !G.car || G.T !== this.T) return; const c = G.car, TL = W86C.tile, R = (W86C.near[Gfx.level] || 1150), keep = R + TL;
    // (the squares wanted: within reach of the car, the nearest first; those far behind dropped)
    this.qT -= dt; if (this.qT <= 0) { this.qT = 0.5; const a0 = Math.floor((c.x - R) / TL), a1 = Math.floor((c.x + R) / TL), b0 = Math.floor((c.z - R) / TL), b1 = Math.floor((c.z + R) / TL), want = [];
      for (let a = a0; a <= a1; a++) for (let b = b0; b <= b1; b++) { const key = w86TKey(a, b); if (this.tiles.has(key) || (this.job && this.job.key === key) || !this.tileSegs.has(key)) continue; const d = Math.hypot((a + 0.5) * TL - c.x, (b + 0.5) * TL - c.z); if (d < R + TL * 0.71) want.push([d, key]); }
      want.sort((p, q) => p[0] - q[0]); this.q = want.map(w => w[1]);
      for (const [key, t] of this.tiles) { const a = Math.floor(key / 4096) - 2048, b = key % 4096 - 2048, d = Math.hypot((a + 0.5) * TL - c.x, (b + 0.5) * TL - c.z); if (d > keep + TL * 0.71) { this.dropTile(t); this.tiles.delete(key); } }
      if (this.job) { const a = Math.floor(this.job.key / 4096) - 2048, b = this.job.key % 4096 - 2048; if (Math.hypot((a + 0.5) * TL - c.x, (b + 0.5) * TL - c.z) > keep + TL * 0.71) this.dropJob(); }
      // (round 88: each square's detail drawn near the car only, its structure's shadows nearer still - see w86Tier; a land
      // square's small houses near only)
      const nd = (W86D.near[Gfx.level] || 520) + TL * 0.5, sd = W86D.shadow + TL * 0.5; for (const [key, t] of this.tiles) { const a = Math.floor(key / 4096) - 2048, b = key % 4096 - 2048, d = Math.hypot((a + 0.5) * TL - c.x, (b + 0.5) * TL - c.z); w86Tier(t, d < nd, d < sd); }
      if (W86S.idx) { const F = this.fr, LS = W86S.idx.ts; for (const [k, t] of W86S.sq) { if (!t || !t.bld) continue; const [a, b] = k.split(',').map(Number), x = ((a + 0.5) * LS) * F.K + F.OX, z = ((b + 0.5) * LS) * F.K + F.OZ; w86Tier(t, Math.hypot(x - c.x, z - c.z) < nd + 250, false); } } }
    // (round 88: the squares built a piece at a time, W86C.budget ms a frame)
    this.until = performance.now() + W86C.budget;
    while (performance.now() < this.until) { if (!this.job) { let key; do { key = this.q.shift(); } while (key !== undefined && this.tiles.has(key)); if (key === undefined) break; this.job = { key, it: this.tileJob(key) }; }
      const r = this.job.it.next(); if (!r.done) break; this.tiles.set(this.job.key, r.value); this.job = null; }
    if (!this.q.length && !this.job) w86LandTick(this, c, dt); // (the land after the roads)
    // (round 88: the lamps' glow and their lenses after dark; the day's layers on the roads as they change)
    const M = this.mats; if (M) { const on = smooth(0.15, 0.45, Atmos.dark || 0), vis = on > 0.02; M.glow.opacity = on * 0.9; M.lens.color.setScalar(0.55 + 0.45 * on); M.pool.opacity = on * 0.36; M.lampG.opacity = on * 0.85; M.avi.opacity = on * (0.35 + 0.65 * Math.max(0, Math.sin(performance.now() / 1000 * 2.4))); W86U.uTunN.value = on; for (const m of this.boardMats) m.emissive.setScalar(on * 0.45);
      if (vis !== this.glowOn) { this.glowOn = vis; for (const t of this.tiles.values()) { if (t.glow) t.glow.visible = vis; if (t.pool) t.pool.visible = vis; } for (const t of W86S.sq.values()) w86LandNight(t, vis); } }
    const L = this.T.lay; if (L && L.ver !== this.layV) { this.layV = L.ver; for (const t of this.tiles.values()) if (t.road) w86LayAttrs(this, t.road.geometry, t.key); }
  },
  // (the near squares at once, before the start: the start's own view complete)
  dropJob() { if (this.jobT) this.dropTile(this.jobT); this.jobT = null; this.job = null; },
  warm(x, z) { const TL = W86C.tile, R = 600; for (let a = Math.floor((x - R) / TL); a <= Math.floor((x + R) / TL); a++) for (let b = Math.floor((z - R) / TL); b <= Math.floor((z + R) / TL); b++) { const key = w86TKey(a, b); if (!this.tiles.has(key) && this.tileSegs.has(key)) this.tiles.set(key, this.makeTile(key)); } },
  dropTile(t) { if (!t || !t.g) return; if (t.g.parent) t.g.parent.remove(t.g); if (t.photoN) { w88Drop(t.photoN); t.photoN = null; } t.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.userData.own && o.material) { const i = this.boardMats.indexOf(o.material); if (i >= 0) this.boardMats.splice(i, 1); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
    t.g = null; t.road = null; t.glow = null; t.pool = null; },
  // (round 88: the materials, as the course's: its asphalt and paint - see w86DrawRun - the concrete weathered, the
  // steel, a tunnel's panels, the lamps' lenses and glow; the land's ground, buildings, streets; made afresh for another
  // setting or another country's look)
  materials() {
    const T = this.T, E = (T && T.look) || {}, key = Gfx.level + ':' + (E.tarmac ? E.tarmac[0] : '');
    if (this.mats && this.mats.key === key) return this.mats;
    const road = new THREE.MeshPhongMaterial({ map: roadTex('tarmac', E), specular: 0x000000, shininess: 10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    if (Gfx.level === 'high' && road.map.userData && road.map.userData.bump) { road.bumpMap = road.map.userData.bump; road.bumpScale = ROAD_BUMP.tarmac; }
    road.onBeforeCompile = sh => { roadLampShader(sh); roadLayerShader(sh, 1); }; // (as the course's road, a little under it where they meet: the course's drawn over it)
    const paint = new THREE.MeshPhongMaterial({ color: 0xffffff, vertexColors: true, specular: 0x000000, shininess: 8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); paint.onBeforeCompile = roadLampShader;
    const ground = new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }); ground.onBeforeCompile = landDetailShader; ground.extensions = { derivatives: true };
    const street = new THREE.MeshPhongMaterial({ map: roadTex('tarmac', E, true), specular: 0x000000, shininess: 10, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); street.onBeforeCompile = roadLampShader;
    return this.mats = { key, road, paint, street, ground,
      struct: w86StructMat(), lens: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }), tlamp: new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }),
      pool: new THREE.MeshBasicMaterial({ map: w86PoolTex(), color: 0xfff0dc, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false }),
      glow: new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xffd7a0, size: 9, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }),
      lampG: new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xffe2b8, size: 6, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true }),
      avi: new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xff2a14, size: 8, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
      bld: rwWinMat(new THREE.MeshLambertMaterial({ vertexColors: true })), flat: new THREE.MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
      water: new THREE.MeshPhongMaterial({ vertexColors: true, specular: 0x5f6f78, shininess: 60, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }) };
  },
  // (a square of the network's: each road's runs in it - see w86DrawRun - its features, its meshes by material; built a
  // piece at a time, handed on to the next frame when this frame's share of time is spent - see tick)
  *tileJob(key) {
    const t = { key, g: new THREE.Group(), road: null, glow: null, pool: null, det: null, cast: null }, A = this.tileSegs.get(key); if (!A) return t; this.jobT = t; const M = this.materials(), B = w86Baker(), WS = this.ways, X = { W: this, glow: [], boards: [], lo: Gfx.lo() };
    B.ext('road', 2); const byWay = new Map(); for (const e of A) { const i = e >>> 16; let L = byWay.get(i); if (!L) byWay.set(i, L = []); L.push(e & 65535); }
    for (const [i, L] of byWay) { L.sort((a, b) => a - b); for (let a = 0; a < L.length;) { let b = a; while (b + 1 < L.length && L[b + 1] === L[b] + 1) b++; w86DrawRun(B, WS[i], L[a], L[b], X); a = b + 1; if (performance.now() > this.until) yield; } }
    if (A.ft) for (const [kind, o] of A.ft) { B.det = kind === 'c' || kind === 'x'; if (kind === 'c') w86DrawCushion(B, o); else if (kind === 'x') w86DrawClose(B, o); else if (kind === 't') w86DrawToll(B, o); else if (kind === 'g') w86DrawGore(B, o, this); else if (kind === 'n') w86DrawGantry(B, this, o, t, X); B.det = false; if (performance.now() > this.until) yield; } B.det = false;
    if (performance.now() > this.until) yield;
    if (performance.now() > this.until) yield;
    const road = B.mesh('road', M.road, { col: false, x: 'aLL' }); if (road) { w86LayAttrs(this, road.geometry, key); road.receiveShadow = true; road.userData.rw = 'w86'; t.g.add(road); t.road = road; }
    for (const [nm, mat] of [['paint', M.paint], ['struct', M.struct], ['lens', M.lens], ['tlamp', M.tlamp], ['pool', M.pool]]) { if (performance.now() > this.until) yield; const m = B.mesh(nm, mat, nm === 'pool' ? { col: false } : null); if (!m) continue; m.receiveShadow = nm === 'paint' || nm === 'struct'; m.castShadow = false; m.userData.cs = nm === 'struct' ? 1 : 0; m.userData.rw = 'w86'; if (nm === 'pool') { m.visible = M.pool.opacity > 0.01; m.renderOrder = 3; t.pool = m; } t.g.add(m); }
    if (X.glow.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(X.glow, 3)); g.computeBoundingSphere(); const p = new THREE.Points(g, M.glow); p.visible = M.glow.opacity > 0.02; p.userData.rw = 'w86'; t.g.add(p); t.glow = p; }
    if (X.boards.length) { if (performance.now() > this.until) yield; t.g.add(w86BoardAtlas(this, X.boards)); }
    { const c = G.car, a = Math.floor(key / 4096) - 2048, b = key % 4096 - 2048, d = c ? Math.hypot((a + 0.5) * W86C.tile - c.x, (b + 0.5) * W86C.tile - c.z) : 0; w86Tier(t, d < (W86D.near[Gfx.level] || 520) + W86C.tile * 0.5, d < W86D.shadow + W86C.tile * 0.5); }
    this.root.add(t.g); this.jobT = null; return t;
  },
  makeTile(key) { const it = this.tileJob(key), u = this.until; this.until = Infinity; let r; while (!(r = it.next()).done); this.until = u; return r.value; },
  // (the ground under the chase camera's line at (x, z): a road of the network's there - no more than 3 m over the car's
  // eye ay - else the course's ground g)
  camGround(x, z, ay, g) { const r = this.surf(x, z, ay + 2.5); return r ? Math.min(g, r.y) : g; },
  // (whether the car is on a road of the network's in its tunnel)
  inTun(c) { if (!this.on || !c) return false; const r = this.surf(c.x, c.z, (c.yb || 0) + 0.6); return !!(r && r.R.tu); },
  // (the course's road over (x, z) - within pad of its edge - its height there; null where it is not)
  courseAt(x, z, pad) { const T = this.T; if (!T) return null; const g = rw84Pt(T, x, z); if (!g || g.d > g.p.w / 2 + 30) return null; const info = locate(T, x, z, g.i); if (Math.abs(info.lat) > info.w / 2 + (pad || 0)) return null; return roadYAt(T, info.dist); },
  // ---- the run: off the course, untimed; back over its start line, a rolling start ----
  runCheck(c, T, dt) {
    if (!this.on || T !== this.T || G.finished || G.state !== 'run') return; const info = c.info; if (!info) return;
    const hw = info.w / 2, al = Math.abs(info.lat), lane = al > hw + 0.6 && laneHas(T) ? jkAt(T, c.x, c.z, 0.3) : null; // (the course's own lanes beside it at its junctions are the course's)
    const off = al > hw + 1.2 && !lane && (al > 45 || !!this.surf(c.x, c.z, (c.yb || 0) + 0.6));
    // (where the car is against the start line: ahead of it along the course's way, across it)
    const S = T.pts[T.startIdx], fx = Math.sin(S.h), fz = Math.cos(S.h), d = (c.x - S.x) * fx + (c.z - S.z) * fz, lat = (c.x - S.x) * fz - (c.z - S.z) * fx;
    if (!G.void86) { this.offT = off ? this.offT + dt : 0; if (this.offT > 0.35) this.voidRun(); }
    else if (!off && this.lastD < 0 && d >= 0 && d < 8 && Math.abs(lat) <= S.w / 2 + 1.5 && Math.cos(c.psi - S.h) > 0.5 && c.u > 1) this.rollStart(c, T); // (back on the course and over its start line going its way: a new run timed from there)
    this.lastD = Math.abs(lat) < 40 && Math.abs(d) < 60 ? d : NaN;
  },
  voidRun() { G.void86 = true; G.cut = null; this.offT = 0; flash('Off the course: this run is not timed. Drive on where you like; cross the course’s start line going its way to time a new run'); },
  rollStart(c, T) {
    G.void86 = false; G.roll86 = true; G.time = 0; G.penalty = 0; G.finT = 0; G.prog = T.startIdx; G.odo = 0; G.odoAtProg = 0; G.cut = null; G.penCut = 0; G.resetAt = null; G.stopT = 0; G.rec = []; G.recT = 0; G.progT = []; G.splits = []; G.stuckT = 0;
    G.noteK = 0; while (G.noteK < T.notes.length && T.notes[G.noteK].i < T.startIdx) G.noteK++;
    if (typeof RWLap !== 'undefined' && RWLap.on) RWLap.start(T); if (typeof Gaps !== 'undefined') Gaps.clear(); if (typeof Rec !== 'undefined' && Rec.mark) Rec.mark('reset');
    flash('Rolling start: timed from the line');
  },
  // ---- the HUD's map off the course: the network round the car, the course on it, its start, the car ----
  drawMap(cv) {
    const c = G.car, T = this.T; if (!c || !T) return; const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth || 200, H = cv.clientHeight || 160, k = dpr;
    if (cv.width !== Math.round(W * k) || cv.height !== Math.round(H * k)) { cv.width = Math.round(W * k); cv.height = Math.round(H * k); }
    const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H); const R = 1600, sc = Math.min(W, H) / (2 * R), cx = W / 2, cz = H / 2;
    const X = x => cx - (x - c.x) * sc, Z = z => cz - (z - c.z) * sc; // (as the course's map is drawn: see drawMap)
    g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = 'rgba(0,0,0,.5)'; g.lineWidth = 4.5; const draw = () => { g.beginPath(); for (const Rw of this.ways) { if (Rw.x[0] < c.x - R * 1.5 && Rw.x[Rw.n - 1] < c.x - R * 1.5) continue; if (Rw.x[0] > c.x + R * 1.5 && Rw.x[Rw.n - 1] > c.x + R * 1.5) continue; if (Math.abs(Rw.z[0] - c.z) > R * 1.5 && Math.abs(Rw.z[Rw.n - 1] - c.z) > R * 1.5 && Math.abs(Rw.x[0] - c.x) > R * 1.5) continue;
        let pen = false; for (let q = 0; q < Rw.n; q += 2) { const x = Rw.x[q], z = Rw.z[q]; if (Math.abs(x - c.x) > R * 1.2 || Math.abs(z - c.z) > R * 1.2) { pen = false; continue; } if (!pen) { g.moveTo(X(x), Z(z)); pen = true; } else g.lineTo(X(x), Z(z)); } } g.stroke(); };
    draw(); g.strokeStyle = '#c9c4b8'; g.lineWidth = 2; draw();
    const P = T.pts; g.strokeStyle = '#f7f5ef'; g.lineWidth = 3; g.beginPath(); let pen = false; for (let i = T.startIdx; i <= T.finishIdx; i += 2) { const p = P[i]; if (Math.abs(p.x - c.x) > R * 1.2 || Math.abs(p.z - c.z) > R * 1.2) { pen = false; continue; } if (!pen) { g.moveTo(X(p.x), Z(p.z)); pen = true; } else g.lineTo(X(p.x), Z(p.z)); } g.stroke();
    // (the start: on the map, or an arrow at the map's edge toward it)
    const s = P[T.startIdx], sx = X(s.x), sz = Z(s.z), inside = sx > 8 && sx < W - 8 && sz > 8 && sz < H - 8;
    if (inside) { g.fillStyle = '#3f9a4b'; g.beginPath(); g.arc(sx, sz, 5, 0, 7); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 1; g.stroke(); }
    else { const a = Math.atan2(sz - cz, sx - cx), ex = cx + Math.cos(a) * (Math.min(W, H) / 2 - 10), ez = cz + Math.sin(a) * (Math.min(W, H) / 2 - 10); g.save(); g.translate(ex, ez); g.rotate(a); g.fillStyle = '#3f9a4b'; g.beginPath(); g.moveTo(8, 0); g.lineTo(-6, -6); g.lineTo(-6, 6); g.closePath(); g.fill(); g.strokeStyle = '#111'; g.lineWidth = 1; g.stroke(); g.restore();
      const km = Math.hypot(s.x - c.x, s.z - c.z) / 1000; g.font = '600 11px system-ui, sans-serif'; g.fillStyle = '#fff'; g.textAlign = 'center'; g.fillText(km.toFixed(1) + ' km', clamp(ex - Math.cos(a) * 22, 24, W - 24), clamp(ez - Math.sin(a) * 16, 12, H - 6)); }
    { const fx = -Math.sin(c.psi), fz = -Math.cos(c.psi); g.fillStyle = '#c4202f'; g.beginPath(); g.moveTo(cx + fx * 8, cz + fz * 8); g.lineTo(cx - fx * 5 + fz * 5, cz - fz * 5 - fx * 5); g.lineTo(cx - fx * 5 - fz * 5, cz - fz * 5 + fx * 5); g.closePath(); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke(); }
  },
};
function w86TKey(a, b) { return (a + 2048) * 4096 + (b + 2048); }
// (where (x, z) lies along a line L of the course's pack - its points' running distance cum - looked for round point hint)
function w86Proj(L, cum, x, z, hint) { let best = null; const n = L.x.length, a0 = Math.max(0, hint - 30), a1 = Math.min(n - 2, hint + 30);
  const scan = (lo, hi) => { for (let q = lo; q <= hi; q++) { const ex = L.x[q + 1] - L.x[q], ez = L.z[q + 1] - L.z[q], L2 = ex * ex + ez * ez || 1e-9, t = clamp(((x - L.x[q]) * ex + (z - L.z[q]) * ez) / L2, 0, 1), d = (x - L.x[q] - ex * t) ** 2 + (z - L.z[q] - ez * t) ** 2; if (!best || d < best.d) best = { d, k: q, s: cum[q] + t * Math.sqrt(L2) }; } };
  scan(a0, a1); if (best && best.d > 4) { best = null; scan(0, n - 2); } return best || { d: 0, k: 0, s: 0 }; }
// (heights eased onto others: each seed a change d at a road's point k, carried along the road - both ways, or one (dir) -
// smoothly to nothing over a length that keeps its grade within 2.5 %, on into the roads that run on from its ends)
function w86Ease(WS, seeds) {
  const ends = new Map(); for (const R of WS) for (const [nd, e] of [[R.n0, 0], [R.n1, 1]]) { if (!nd) continue; let A = ends.get(nd); if (!A) ends.set(nd, A = []); A.push([R, e]); }
  const add = new Map(), put = (R, k, v, wt) => { let A = add.get(R); if (!A) add.set(R, A = { v: new Float32Array(R.n), w: new Float32Array(R.n) }); if (Math.abs(v) * wt > Math.abs(A.v[k]) * A.w[k] || !A.w[k]) { A.v[k] = v; A.w[k] = wt; } };
  const run = (R, k, d, dir, D, used, depth) => { let rest = 0, kk = k, s0 = R.s[k]; for (kk = k; kk >= 0 && kk < R.n; kk += dir) { const u = Math.abs(R.s[kk] - s0) + used; if (u > D) return; put(R, kk, d * (1 - smooth(0, 1, u / D)), 1); rest = u; }
    if (depth > 6) return; const nd = dir > 0 ? R.n1 : R.n0, A = ends.get(nd) || []; for (const [R2, e] of A) { if (R2 === R) continue; run(R2, e ? R2.n - 1 : 0, d, e ? -1 : 1, D, rest, depth + 1); } };
  for (const sd of seeds) { const D = sd.D || Math.max(60, Math.abs(sd.d) / 0.025); if (sd.dir >= 0) run(sd.R, sd.k, sd.d, 1, D, 0, 0); if (sd.dir <= 0) run(sd.R, sd.k, sd.d, -1, D, 0, 0); }
  for (const [R, A] of add) for (let k = 0; k < R.n; k++) if (A.w[k] && !(R._lock && R._lock[k])) R.y[k] += A.v[k]; // (a point held at a course's level - see build - not moved)
}
// (a parapet of the network's: the thin wall along one edge of a stretch, its top following the deck's)
function w86WallOf(R, k, sd) {
  const ax = R.x[k], az = R.z[k], bx = R.x[k + 1], bz = R.z[k + 1], h = Math.atan2(bx - ax, bz - az), ox = Math.cos(h) * sd, oz = -Math.sin(h) * sd, ea = sd > 0 ? R.el[k] : R.er[k], eb = sd > 0 ? R.el[k + 1] : R.er[k + 1];
  const ya = R.y[k] + R.cs[k] * sd * ea, yb = R.y[k + 1] + R.cs[k + 1] * sd * eb, tall = R.tu ? W86C.tun : W86C.par, th = 0.35;
  const bit = sd > 0 ? W86F.WL : W86F.WR, e0 = k > 0 && (R.f[k - 1] & bit) && (R.f[k - 1] & W86F.DRV) ? 0.4 : 0, e1 = k + 2 < R.n && (R.f[k + 1] & bit) && (R.f[k + 1] & W86F.DRV) ? 0.4 : 0, ux = Math.sin(h), uz = Math.cos(h); // (each piece carried 0.4 m past its ends into the next piece of parapet - on a bend's outside the joints leave no gap - but not past where the parapet ends: an open edge, a road it meets)
  const q = [ax - ux * e0 + ox * ea, az - uz * e0 + oz * ea, bx + ux * e1 + ox * eb, bz + uz * e1 + oz * eb, bx + ux * e1 + ox * (eb + th), bz + uz * e1 + oz * (eb + th), ax - ux * e0 + ox * (ea + th), az - uz * e0 + oz * (ea + th)], sl = slabFrom(q);
  const xs = [q[0], q[2], q[4], q[6]], zs = [q[1], q[3], q[5], q[7]];
  return { R, k, sd, q, sl, bot: Math.min(ya, yb) - 1.0, top: Math.max(ya, yb) + tall, t0: ya + tall, t1: yb + tall, x0: Math.min(...xs) - 0.5, x1: Math.max(...xs) + 0.5, z0: Math.min(...zs) - 0.5, z1: Math.max(...zs) + 0.5 };
}
// (a post of a cushion or a closure's barrier: a little square block, solid)
function w86Post(x, z, y, r, tall) { const q = [x - r, z - r, x + r, z - r, x + r, z + r, x - r, z + r]; return { q, sl: null, bot: y - 0.5, top: y + tall, t0: null, t1: null }; }
// ---- the drawing (round 88: as the course is drawn) ----
// The network's roads are drawn as the course's are, not plainer. The asphalt is the course's own: its texture, its
// relief on the highest setting, and the day's layers on it (wet, puddles) as the course's side roads carry them
// (spurLay). The paint is the course's too. Each road is built as the Shuto builds it:
// - on a viaduct: the concrete parapet's safety shape on each edge over the deck's fascia, the slab's underside and its
//   girders (steel plate girders or a concrete box, by route), on piers every 32 m - a T-headed column, or a portal frame
//   where the deck is wide or a road runs under its middle - the concrete weathered, streaked where the rain runs down
//   it; lamps on the parapet every 40 m with their glow after dark, a delineator on it every 20 m;
// - in a tunnel: the walkways, the walls' panels, the roof, the lamps' unbroken lines, a hydrant every 50 m and an exit
//   sign every 200 m, each portal's head wall round its mouth;
// - on the ground: the walls up out of a cutting or down to the land.
// Before each diverge a gantry carries a board for each way on: the route's number and name, or the exit's name. The
// toll plazas have their canopy, islands (solid) and booths; each gore is hatched; each cushion is a row of drums. Each
// road is drawn in runs whose points are shared, so it is shaded smoothly round a bend.
const W86D = { lamp: 40, deli: 20, gan: 180, slab: 0.35, gI: 1.6, gB: 2.0, hi: 2.2, sc: 4, pier: 32, tun: 5.4,
  par: [[0, 0], [0, 0.1], [0.12, 0.4], [0.17, 1.05], [0.42, 1.05]], near: { high: 700, medium: 520, low: 380, vlow: 260 }, shadow: 300 };
const W86COL = (() => { const c = h => new THREE.Color(h); return { wh: c('#e8e8e2'), yel: c('#e9b827'), ylw: c('#f2c414'), blk: c('#1d1d1d'), red: c('#c8202a'), wht: c('#f2f2ee'), green: c('#1f6b43'),
  parF: c('#cfccc4'), parT: c('#dedbd3'), parB: c('#bcb8b0'), fas: c('#c2beb6'), slab: c('#8d8a84'), boxC: c('#b4b0a8'), wallG: c('#aeaaa1'), cut: c('#b9b5ab'), pier: c('#c0bcb3'), foot: c('#a29e95'),
  stG: c('#93a099'), stGd: c('#7b8781'), galv: c('#a3a8ab'), grey: c('#5f6366'), head: c('#d9d6cc'), lens: c('#fff1d6'), tl: c('#fff4dc'), panel: c('#ebe6d8'), tunU: c('#8a8883'), roof: c('#5e5d59'), kerb: c('#c4c0b6'),
  deliW: c('#f4f4ef'), deliO: c('#f08a1c'), hyd: c('#c42a24'), exitG: c('#38e08a'), booth: c('#d8d6cf'), glass: c('#5e7e8e'), canopy: c('#ecebe6'), island: c('#cdc8be'), etc: c('#7a4fb0') }; })();
// (the concrete's face, a texture of 4 m by 4 m: the pour's mottling, streaks where the rain runs down from the top, the
// formwork's joints faint across it, a fine grain - near white, the colour is the part's own)
function w86ConcTex() {
  if (TEX.w86conc) return TEX.w86conc; const S = 256, [c, g] = cnv(S, S), R = mulberry32(8611);
  g.fillStyle = '#e6e4e0'; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 80; k++) { const x = R() * S, y = R() * S, r = 10 + R() * 54, dk = R() < 0.55;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); gr.addColorStop(0, dk ? 'rgba(70,68,64,0.11)' : 'rgba(255,255,255,0.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
  for (let k = 0; k < 54; k++) { const x0 = R() * S, y0 = R() * S, L = 30 + R() * 140, w = 1 + R() * 3, a0 = 0.05 + R() * 0.1;
    for (let j = 0; j < L; j += 2) { const a = a0 * (1 - j / L), x = x0 + Math.sin((y0 + j) * 0.05 + k) * 1.5; g.fillStyle = 'rgba(58,56,52,' + a.toFixed(3) + ')'; g.fillRect(((x % S) + S) % S, (y0 + j) % S, w, 2); } }
  g.fillStyle = 'rgba(70,68,64,0.10)'; for (const y of [0, 128]) g.fillRect(0, y, S, 2);
  const id = g.getImageData(0, 0, S, S), d = id.data; for (let k = 0; k < d.length; k += 4) { const n = (R() - 0.5) * 20; d[k] = clamp(d[k] + n, 0, 255); d[k + 1] = clamp(d[k + 1] + n, 0, 255); d[k + 2] = clamp(d[k + 2] + n, 0, 255); } g.putImageData(id, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return TEX.w86conc = t;
}
// (a tunnel's walls, a texture 4 m along by the tunnel's 6.4 m height: the panels below 3.2 m, a metre square with their
// joints dark between them; above, bare concrete; near white, the colour is the part's own)
function w86TunTex() {
  if (TEX.w86tun) return TEX.w86tun; const W = 128, H = 256, [c, g] = cnv(W, H), R = mulberry32(7717), py = y => H - y / 6.4 * H;
  g.fillStyle = '#f2f1ee'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 40; k++) { const x = R() * W, y = R() * H * 0.5, r = 6 + R() * 26; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(60,58,54,0.10)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.fillStyle = 'rgba(40,40,40,0.55)'; for (let x = 0; x < W; x += 32) g.fillRect(x, py(3.2), 2, py(0) - py(3.2)); for (let m = 0.2; m <= 3.21; m += 1.0) g.fillRect(0, py(m) - 1, W, 2);
  g.fillStyle = 'rgba(30,30,30,0.18)'; g.fillRect(0, py(0.2), W, py(0) - py(0.2));
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 4; return TEX.w86tun = t;
}
// (an asphalt's grain - its stones, its patches, a crack here and there - near white, tiling, laid by its place on the
// ground: for a road drawn without its own texture's places - the map's other roads by the course, rwSurfaces)
function w88AsphTex() {
  if (TEX.w88asph) return TEX.w88asph; const S = 256, [c, g] = cnv(S, S), R = mulberry32(5521); g.fillStyle = '#d4d4d4'; g.fillRect(0, 0, S, S);
  for (let k = 0; k < 60; k++) { const x = R() * S, y = R() * S, r = 8 + R() * 40, dk = R() < 0.5; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, r); gr.addColorStop(0, dk ? 'rgba(40,40,40,0.16)' : 'rgba(255,255,255,0.14)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x + dx - r, y + dy - r, 2 * r, 2 * r); } }
  for (let k = 0; k < 9000; k++) { const v = (R() < 0.5 ? 60 + R() * 50 : 215 + R() * 40) | 0; g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.5)'; g.fillRect(R() * S, R() * S, 1 + R() * 1.5, 1 + R() * 1.5); }
  g.strokeStyle = 'rgba(30,30,30,0.35)'; g.lineWidth = 1; for (let k = 0; k < 5; k++) { let x = R() * S, y = R() * S; g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 8; j++) { x += (R() - 0.5) * 30; y += (R() - 0.5) * 30; g.lineTo(x, y); } g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return TEX.w88asph = t;
}
function w88Grain(sh) { sh.uniforms.uAsph = { value: w88AsphTex() };
  sh.vertexShader = sh.vertexShader.replace('void main() {', 'varying vec2 vGW;\nvoid main() {').replace('#include <project_vertex>', '#include <project_vertex>\n  vGW = (modelMatrix * vec4(transformed, 1.0)).xz;');
  sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'varying vec2 vGW; uniform sampler2D uAsph;\nvoid main() {').replace('#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.rgb *= 0.62 + 0.5 * texture2D(uAsph, vGW / 7.0).r;'); }
// (round 88: the concrete, the steel and a tunnel's panels in one material - the texture's place tells them apart, see
// w86Baker - a tunnel's panels lit after dark as its lamps light them, uTunN)
const W86U = { uTun: { value: null }, uTunN: { value: 0 } };
function w86StructMat() { W86U.uTun.value = w86TunTex(); const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: w86ConcTex(), side: THREE.DoubleSide });
  m.onBeforeCompile = sh => { sh.uniforms.uTun = W86U.uTun; sh.uniforms.uTunN = W86U.uTunN;
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform sampler2D uTun; uniform float uTunN;\nvoid main() {').replace('#include <map_fragment>', `#ifdef USE_MAP
  vec4 tcC = texture2D(map, vUv), tcT = texture2D(uTun, vec2(vUv.x, vUv.y - 100.0));
  vec4 texelColor = vUv.y > 50.0 ? tcT : (vUv.y > -50.0 ? tcC : vec4(1.0));
  texelColor = mapTexelToLinear(texelColor); diffuseColor *= texelColor;
#endif`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * uTunN * 0.55 * step(50.0, vUv.y);'); };
  m.customProgramCacheKey = () => 'w86struct'; return m; }
// (a lamp's pool of light on the road: bright under it, falling off to nothing at its edge; laid with additive blending)
function w86PoolTex() { if (TEX.w86pool) return TEX.w86pool; const S = 128, [c, g] = cnv(S, S), gr = g.createRadialGradient(64, 64, 0, 64, 64, 63);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.72)'); gr.addColorStop(0.7, 'rgba(255,255,255,0.2)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, S, S);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return TEX.w86pool = t; }
// (a square's tier: its detail - see w86Baker - drawn or not, its structure casting shadows or not)
function w86Tier(t, det, cast) { if (!t || !t.g || (t.det === det && t.cast === cast)) return; t.det = det; t.cast = cast;
  for (const m of t.g.children) { const ud = m.userData; if (ud.nT > ud.nB) m.geometry.setDrawRange(0, det ? Infinity : ud.nB); if (ud.cs) m.castShadow = cast; } }
// (round 88: a land square's aerial photograph - GSI's orthophotos - loaded once, given to cb; none where there is none)
const W88P = { ok: null, loader: null, mos: new Map() };
// (round 88: a roof's colour from the photograph: the air's haze over the photograph taken off - its light and dark drawn
// apart again (c) about the land's own roofs' brightness, a house's (photograph's mean mH to tH) or a block's (mO to tO) -
// and its colour brought back (s))
const W88RC = Object.assign(new THREE.Color(), { c: 1.4, s: 1.4, mH: 0.585, tH: 0.38, mO: 0.63, tO: 0.5, hi: 0.85 });
// The photographs come put together as the land is bundled: a bundle's three by three squares in one picture,
// real/w88/b_A_B.jpg (tools/pack88.py), one texture and one material for its squares - its ground lies on its own part of
// the picture (see w86LandJob) - loaded once, kept while any of its squares is (w88Drop); cb gets the material. Returns
// the bundle's name, to give back to w88Drop.
function w88Photo(a, b, cb) { if (W88P.ok === false || !W86S.has) return null; const name = W86S.has.get(a + ',' + b); if (!name) return null; let M = W88P.mos.get(name);
  if (!M) { M = { n: 0, mat: null, wait: [] }; W88P.mos.set(name, M); if (!W88P.loader) W88P.loader = new THREE.TextureLoader();
    W88P.loader.load('real/w88/b_' + name + '.jpg', tex => { if (W88P.mos.get(name) !== M) { tex.dispose(); return; } W88P.ok = true; tex.anisotropy = 4; M.mat = new THREE.MeshLambertMaterial({ map: tex, color: 0xa4a29c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }); /* (the photograph's own light and shade in it: lit a little less) */
      const W = M.wait; M.wait = null; for (const f of W) f(M.mat); }, undefined, () => { M.wait = null; }); }
  M.n++; if (M.mat) cb(M.mat); else if (M.wait) M.wait.push(cb); return name; }
function w88Drop(name) { const M = name && W88P.mos.get(name); if (!M || --M.n > 0) return; if (M.mat) { M.mat.map.dispose(); M.mat.dispose(); } W88P.mos.delete(name); }
// (round 88: the programs of the network's and the land's materials made when the network comes on - among them those that
// come into sight only later: the night's lights, a square's aerial photograph, a gantry's boards - so none is made in the
// drive, a stall of its own where the driver sees it (most of all where the browser's shaders are compiled for Direct3D).
// Each made on a stand-in of a square metre, never drawn; the stand-ins' own materials kept, so their programs stay)
const W88W = { mats: null };
function w88Warm(W) {
  if (typeof renderer === 'undefined' || !renderer.compile || typeof scene === 'undefined' || typeof camera === 'undefined') return;
  const M = W.materials(), g = new THREE.Group(), geo = new THREE.PlaneGeometry(1, 1), pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
  if (!W88W.mats) { const tex = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); W88W.mats = [new THREE.MeshLambertMaterial({ map: tex, color: 0xa4a29c, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), new THREE.MeshLambertMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0, 0, 0) })]; }
  for (const m of [M.road, M.paint, M.ground, M.street, M.struct, M.lens, M.tlamp, M.pool, M.bld, M.flat, M.water, ...W88W.mats]) if (m) g.add(new THREE.Mesh(geo, m));
  for (const m of [M.glow, M.lampG, M.avi]) if (m) g.add(new THREE.Points(pg, m));
  g.visible = false; scene.add(g); try { renderer.compile(scene, camera); } catch (e) { } scene.remove(g); geo.dispose(); pg.dispose();
}
// (round 88: the night's measure - none by day, 1 in the night - for the windows lit and the pools: see lmAnimate)
const RW88N = { value: 0 };
// (round 88: the pools of light the course's own highway lamps cast on its road after dark - see lmAnimate)
function w88CoursePools(T, G, out) {
  const L = T.rw84Lamps; if (!L || !L.length) return; const P = T.pts, N = P.length, pos = [], uv = [], idx = [];
  for (const l of L) { const g = rw84Pt(T, l.x, l.z); if (!g) continue; const info = locate(T, l.x, l.z, g.i); if (Math.abs(info.lat) > info.w / 2 + 4) continue; const s0 = info.dist, lh = info.lat;
    let prev = -1; for (let ds = -16; ds <= 16.01; ds += 4) { const s = s0 + ds, f = clamp(s / STEP, 0, N - 1.001), i = Math.floor(f), t = f - i, A = P[i], Bp = P[i + 1], h = A.h + wrapAngle(Bp.h - A.h) * t, w = A.w + (Bp.w - A.w) * t, x = A.x + (Bp.x - A.x) * t, z = A.z + (Bp.z - A.z) * t, lx = Math.cos(h), lz = -Math.sin(h), o = pos.length / 3;
      for (const l2 of [-w / 2, w / 2]) { pos.push(x + lx * l2, roadSurfY(T, s, l2, w) + 0.04, z + lz * l2); uv.push(0.5 + (l2 - lh) / 26, 0.5 + ds / 32); }
      if (prev >= 0) idx.push(prev, o, prev + 1, prev + 1, o, o + 1); prev = o; } }
  if (!idx.length) return; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeBoundingSphere();
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: w86PoolTex(), color: 0xfff0dc, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false, side: THREE.DoubleSide }));
  m.visible = false; m.renderOrder = 3; G.add(m); out.pool88 = m;
}
// (a land square's lights after dark: its street lamps' glow and pools, its tall buildings' red lights)
function w86LandNight(t, vis) { if (t && t.night) for (const o of t.night) o.visible = vis; }
const W86Z8 = [0, 0, 0, 0, 0, 0, 0, 0];
function w86Nrm(a, b, c) { const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx]; }
function w86Dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
// The network's baker: faces gathered by material, each corner its place, colour, texture's place and any extra figures
// a material wants (the road's place across it; a building wall's place in its rows of windows).
// The network's baker: faces gathered by material, each corner its place, colour, texture's place and any extra figures
// a material wants (the road's place across it; a building wall's place in its rows of windows). Round 88: the
// concrete, the steel and a tunnel's panels are one material ('struct'), told apart by the texture's place - the
// concrete's as it is, a tunnel's 100 up, the steel's at -100 (none) - and each bucket's faces are kept as its base and
// its detail (B.det while drawn), the detail last, so a square far off draws its base alone (see W86.tiers).
const W86AL = { conc: 'struct', steel: 'struct', tun: 'struct' };
function w86Baker() {
  const P = {}, get = nm => { const k = W86AL[nm] || nm; return P[k] || (P[k] = { p: [], c: [], u: [], i: [], iD: [], x: null, xn: 0 }); };
  return {
    P, det: false,
    ext(nm, n) { const A = get(nm); if (!A.xn) { A.xn = n; A.x = []; } },
    v(nm, p, col, u, v, x) { const A = get(nm), o = A.p.length / 3; A.p.push(p[0], p[1], p[2]); A.c.push(col.r, col.g, col.b); if (nm === 'steel') A.u.push(0, -100); else if (nm === 'tun') A.u.push(u, v + 100); else A.u.push(u, v); if (A.xn) for (let q = 0; q < A.xn; q++) A.x.push(x ? x[q] : 0); return o; },
    I(nm) { const A = get(nm); return this.det ? A.iD : A.i; },
    // (a face of four corners, its front turned toward nrm where one is given)
    quad(nm, a, b, c2, d, col, uv, xs, nrm) { const u = uv || W86Z8; let o = [this.v(nm, a, col, u[0], u[1], xs && xs[0]), this.v(nm, b, col, u[2], u[3], xs && xs[1]), this.v(nm, c2, col, u[4], u[5], xs && xs[2]), this.v(nm, d, col, u[6], u[7], xs && xs[3])];
      if (nrm && w86Dot(w86Nrm(a, b, c2), nrm) < 0) o = [o[0], o[3], o[2], o[1]]; this.I(nm).push(o[0], o[1], o[2], o[0], o[2], o[3]); },
    tri(nm, a, b, c2, col, uv, xs, nrm) { const u = uv || W86Z8; let o = [this.v(nm, a, col, u[0], u[1], xs && xs[0]), this.v(nm, b, col, u[2], u[3], xs && xs[1]), this.v(nm, c2, col, u[4], u[5], xs && xs[2])];
      if (nrm && w86Dot(w86Nrm(a, b, c2), nrm) < 0) o = [o[0], o[2], o[1]]; this.I(nm).push(o[0], o[1], o[2]); },
    // (a band along a run's points q = 0..m-1: its corners A(q) and Bq(q), drawn over each stretch q..q+1 where on(q);
    // the corners shared along it, so it is shaded smoothly round a bend; its front toward up where that is given; its
    // colour col or col(q); its texture's places ua(q), ub(q); any extra figures xa(q), xb(q))
    band(nm, m, A, Bq, col, on, ua, ub, xa, xb, up) {
      const I = this.I(nm), cf = typeof col === 'function'; let pa = -1, pb = -1, prev = false, flip = null, a0 = null;
      for (let q = 0; q + 1 < m; q++) { if (on && !on(q)) { prev = false; continue; }
        if (!prev) { const a = A(q), b = Bq(q), cc = cf ? col(q) : col, u1 = ua ? ua(q) : W86Z8, u2 = ub ? ub(q) : W86Z8; pa = this.v(nm, a, cc, u1[0], u1[1], xa && xa(q)); pb = this.v(nm, b, cc, u2[0], u2[1], xb && xb(q)); a0 = a; }
        const a2 = A(q + 1), b2 = Bq(q + 1), cc = cf ? col(q + 1) : col, u1 = ua ? ua(q + 1) : W86Z8, u2 = ub ? ub(q + 1) : W86Z8, na = this.v(nm, a2, cc, u1[0], u1[1], xa && xa(q + 1)), nb = this.v(nm, b2, cc, u2[0], u2[1], xb && xb(q + 1));
        if (flip === null) flip = up ? w86Dot(w86Nrm(a0, a2, b2), up) < 0 : false;
        if (!flip) I.push(pa, na, nb, pa, nb, pb); else I.push(pa, nb, na, pa, pb, nb);
        pa = na; pb = nb; prev = true; a0 = a2; } },
    // (a box w across and d along, hgt tall from y, turned to heading h; each face turned out, its texture in metres over sc)
    box(nm, x, y, z, w, d, hgt, h, col, top, sc) { this.tbox(nm, x, y, z, w, d, w, d, hgt, h, col, top, sc); },
    // (the same tapering: w0 by d0 at its foot, w1 by d1 at its top)
    tbox(nm, x, y, z, w0, d0, w1, d1, hgt, h, col, top, sc) { const cx = Math.cos(h), sx = Math.sin(h), s = sc || W86D.sc, P8 = [];
      for (const [u, v, yy] of [[-1, -1, 0], [1, -1, 0], [1, 1, 0], [-1, 1, 0], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]) { const lx = u * (yy ? w1 : w0) / 2, lz = v * (yy ? d1 : d0) / 2; P8.push([x + lx * cx + lz * sx, y + yy * hgt, z - lx * sx + lz * cx]); }
      const mid = [x, y + hgt / 2, z];
      for (const [a, b, c2, e, k] of [[4, 5, 6, 7, 0], [0, 3, 2, 1, 0], [0, 1, 5, 4, 1], [1, 2, 6, 5, 2], [2, 3, 7, 6, 1], [3, 0, 4, 7, 2]]) { const pa = P8[a], pb = P8[b], pc = P8[c2], pe = P8[e], fc = [(pa[0] + pc[0]) / 2 - mid[0], (pa[1] + pc[1]) / 2 - mid[1], (pa[2] + pc[2]) / 2 - mid[2]];
        const wu = Math.hypot(pb[0] - pa[0], pb[2] - pa[2]) / s, hv = (k ? Math.hypot(pe[0] - pa[0], pe[1] - pa[1], pe[2] - pa[2]) : Math.hypot(pe[0] - pa[0], pe[2] - pa[2])) / s;
        this.quad(nm, pa, pb, pc, pe, a === 4 && top ? top : col, [0, 0, wu, 0, wu, hv, 0, hv], null, fc); } },
    // (an upright cylinder from y, hgt tall, r round at its foot and r1 at its top; seg sides shaded round; its top closed)
    cyl(nm, x, y, z, r, hgt, seg, col, r1, sc) { const s = sc || W86D.sc, rt = r1 == null ? r : r1, A = get(nm), I = this.I(nm), base = A.p.length / 3, C = 2 * Math.PI * r;
      for (let k = 0; k <= seg; k++) { const a = k / seg * 2 * Math.PI, sa = Math.sin(a), ca = Math.cos(a); this.v(nm, [x + sa * r, y, z + ca * r], col, k / seg * C / s, 0); this.v(nm, [x + sa * rt, y + hgt, z + ca * rt], col, k / seg * C / s, hgt / s); }
      for (let k = 0; k < seg; k++) { const a = base + 2 * k, b = a + 2; I.push(a, b, b + 1, a, b + 1, a + 1); }
      const c0 = this.v(nm, [x, y + hgt, z], col, 0, 0); for (let k = 0; k < seg; k++) { const a = k / seg * 2 * Math.PI, b = (k + 1) / seg * 2 * Math.PI; const p = this.v(nm, [x + Math.sin(a) * rt, y + hgt, z + Math.cos(a) * rt], col, 0, 0), q = this.v(nm, [x + Math.sin(b) * rt, y + hgt, z + Math.cos(b) * rt], col, 0, 0); I.push(c0, p, q); } },
    // (a beam from a to b, r across, square in section)
    beam(nm, a, b, r, col) { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], L = Math.hypot(dx, dy, dz); if (L < 1e-3) return; const ux = dx / L, uy = dy / L, uz = dz / L;
      let px = uz, pz = -ux, pl = Math.hypot(px, pz); if (pl < 1e-4) { px = 1; pz = 0; pl = 1; } px /= pl; pz /= pl; const qx = uy * pz, qy = uz * px - ux * pz, qz = -uy * px, C8 = [], h = r / 2; // (p across it, level; q across it, up)
      for (const e of [a, b]) for (const [s1, s2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) C8.push([e[0] + (px * s1 + qx * s2) * h, e[1] + qy * s2 * h, e[2] + (pz * s1 + qz * s2) * h]);
      const mc = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      for (const [i0, i1, i2, i3] of [[0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]]) { const pa = C8[i0], pc = C8[i2]; this.quad(nm, C8[i0], C8[i1], C8[i2], C8[i3], col, null, null, [(pa[0] + pc[0]) / 2 - mc[0], (pa[1] + pc[1]) / 2 - mc[1], (pa[2] + pc[2]) / 2 - mc[2]]); } },
    // (a bucket's mesh: its base first, its detail after - userData.nB the base's count of indices)
    mesh(nm, mat, o) { const A = P[nm]; if (!A || !(A.i.length + A.iD.length)) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(A.p, 3));
      if (!o || o.col !== false) g.setAttribute('color', new THREE.Float32BufferAttribute(A.c, 3)); if (!o || o.uv !== false) g.setAttribute('uv', new THREE.Float32BufferAttribute(A.u, 2));
      if (A.xn && o && o.x) g.setAttribute(o.x, new THREE.Float32BufferAttribute(A.x, A.xn)); const idx = A.iD.length ? A.i.concat(A.iD) : A.i; g.setIndex(idx); g.computeVertexNormals(); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.userData.nB = A.i.length; m.userData.nT = idx.length; return m; },
  };
}
// (which girders a route's viaducts have: most of the Shuto's are steel plate girders, some a concrete box - one kind to
// a route, as it was built)
function w86Girder(R) { const r = R.src && R.src.ref || ''; return r ? (strHash('g88:' + r) % 100 < 64 ? 0 : 1) : (hash2(R.i, 7, 88) < 0.64 ? 0 : 1); }
// One run of a road's stretches k0..k1 (its points k0..k1+1), drawn into the baker B; X: the square's lists (the lamps'
// glows) and the network (W)
function w86DrawRun(B, R, k0, k1, X) {
  const C = W86COL, F = W86F, D = W86D, W = X.W, tu = !!R.tu, br = !!R.br, j0 = k0, m = k1 - k0 + 2, hw = R.w / 2, sc = D.sc, UP = [0, 1, 0], DN = [0, -1, 0];
  const OX = new Float64Array(m), OZ = new Float64Array(m);
  for (let q = 0; q < m; q++) { const j = j0 + q, a = Math.max(0, j - 1), b = Math.min(R.n - 1, j + 1), h = Math.atan2(R.x[b] - R.x[a], R.z[b] - R.z[a]); OX[q] = Math.cos(h); OZ[q] = -Math.sin(h); }
  const el = q => R.el[j0 + q], er = q => R.er[j0 + q], S = q => R.s[j0 + q], fk = q => R.f[j0 + q], E = (q, sd) => sd > 0 ? R.el[j0 + q] : R.er[j0 + q];
  const P = (q, l, dy) => { const j = j0 + q; return [R.x[j] + OX[q] * l, R.y[j] + R.cs[j] * l + (dy || 0), R.z[j] + OZ[q] * l]; };
  // (o out past the edge on side sd, dy over the edge's own height)
  const PE = (q, sd, o, dy) => { const j = j0 + q, e = sd > 0 ? R.el[j] : R.er[j], ye = R.y[j] + R.cs[j] * sd * e; return [R.x[j] + OX[q] * sd * (e + o), ye + dy, R.z[j] + OZ[q] * sd * (e + o)]; };
  const wallK = (k, sd) => k >= 0 && k < R.n - 1 && (R.f[k] & F.DRV) && (R.f[k] & (sd > 0 ? F.WL : F.WR)), wall = (q, sd) => !!wallK(j0 + q, sd), wallP = (q, sd) => !!(wallK(j0 + q - 1, sd) || wallK(j0 + q, sd));
  const hiP = q => br && R.y[j0 + q] - R.g[j0 + q] > D.hi, hiS = q => hiP(q) || hiP(q + 1), loS = q => !hiP(q) && !hiP(q + 1);
  const uvS = (q, v) => [S(q) / sc, v / sc];
  // the road: the course's asphalt, its texture across it as the course's is (its middle half way), along it every 14 m
  B.band('road', m, q => P(q, -er(q)), q => P(q, el(q)), C.wh, null, q => [(hw + er(q)) / (2 * hw), S(q) / 14], q => [(hw - el(q)) / (2 * hw), S(q) / 14], q => [-er(q)], q => [el(q)], UP);
  // the paint
  w86Paint(B, R, j0, m, P, X);
  if (tu) w86Tunnel(B, R, j0, m, P, PE, wall, wallP, X);
  else for (const sd of [1, -1]) {
    // (the parapet: its safety shape - a toe, a shallow slope, a steep one, its top - and its back down the deck's fascia)
    for (let f = 0; f < 4; f++) { const [o0, y0] = D.par[f], [o1, y1] = D.par[f + 1];
      B.band('conc', m, q => PE(q, sd, o0, y0), q => PE(q, sd, o1, y1), f === 3 ? C.parT : C.parF, q => wall(q, sd), q => uvS(q, f === 3 ? o0 : y0), q => uvS(q, f === 3 ? o1 : y1)); }
    B.band('conc', m, q => PE(q, sd, 0.42, 1.05), q => PE(q, sd, 0.42, hiP(q) ? -D.slab : -0.1), C.parB, q => wall(q, sd), q => uvS(q, 1.05), q => uvS(q, hiP(q) ? -D.slab : -0.1));
    // (its ends closed where it stops)
    for (let q = 0; q < m; q++) { const a = !!wallK(j0 + q, sd), b = !!wallK(j0 + q - 1, sd); if (a === b) continue; const bot = hiP(q) ? -D.slab : -0.1, fw = a ? -1 : 1;
      const pts = D.par.map(([o, y]) => PE(q, sd, o, y)).concat([PE(q, sd, 0.42, bot), PE(q, sd, 0, bot)]);
      for (let k = 1; k + 1 < pts.length; k++) B.tri('conc', pts[0], pts[k], pts[k + 1], C.parB, null, null, [-OZ[q] * fw, 0, OX[q] * fw]); }
    // (an open edge on a deck: the fascia from the road's edge down)
    if (br) B.band('conc', m, q => PE(q, sd, 0, 0), q => PE(q, sd, 0, -D.slab), C.fas, q => !wall(q, sd) && hiS(q), q => uvS(q, 0), q => uvS(q, -D.slab));
    // (on the ground, or a deck low over it: its side down to the land, or a cutting's wall up to it)
    const oo = q => wallP(q, sd) ? 0.42 : 0, gq = q => R.g[j0 + q], ye = q => PE(q, sd, 0, 0)[1];
    B.band('conc', m, q => PE(q, sd, oo(q), oo(q) ? -0.1 : 0), q => { const p = PE(q, sd, oo(q), 0); return [p[0], Math.min(p[1] - 0.1, gq(q)) - 0.4, p[2]]; }, C.wallG, q => loS(q) && (ye(q) - gq(q) > 0.15 || ye(q + 1) - gq(q + 1) > 0.15), q => uvS(q, 0), q => uvS(q, -1));
    B.band('conc', m, q => PE(q, sd, oo(q), wallP(q, sd) ? 1.05 : 0), q => { const p = PE(q, sd, oo(q), 0); return [p[0], Math.max(p[1] + (wallP(q, sd) ? 1.05 : 0), gq(q) + 0.4), p[2]]; }, C.cut, q => loS(q) && (gq(q) - ye(q) > 1.0 || gq(q + 1) - ye(q + 1) > 1.0), q => uvS(q, 0), q => uvS(q, 2));
    // (the delineators on its top, every 20 m: white on the left, orange on the right - not on the lower settings)
    B.det = true; if (!X.lo) for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd)) continue; const s0 = S(q), s1 = S(q + 1); for (let u = Math.ceil((s0 - 10) / D.deli) * D.deli + 10; u < s1; u += D.deli) { const t = (u - s0) / (s1 - s0 || 1), a = PE(q, sd, 0.2, 1.05), b = PE(q + 1, sd, 0.2, 1.05), p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], ox = OX[q] * sd, oz = OZ[q] * sd, fx = -oz, fz = ox;
        B.quad('paint', [p[0] - fx * 0.05, p[1] + 0.02, p[2] - fz * 0.05], [p[0] + fx * 0.05, p[1] + 0.02, p[2] + fz * 0.05], [p[0] + fx * 0.05, p[1] + 0.2, p[2] + fz * 0.05], [p[0] - fx * 0.05, p[1] + 0.2, p[2] - fz * 0.05], sd > 0 ? C.deliW : C.deliO, null, null, [-ox, 0, -oz]); } } B.det = false;
  }
  if (!tu) w86Lamps(B, R, j0, m, P, PE, wall, X);
  // the viaduct under it: the slab's underside, the girders, the piers
  if (br) {
    B.band('conc', m, q => PE(q, -1, wallP(q, -1) ? 0.42 : 0, -D.slab), q => PE(q, 1, wallP(q, 1) ? 0.42 : 0, -D.slab), C.slab, q => hiS(q), q => [S(q) / sc, 0], q => [S(q) / sc, (el(q) + er(q)) / sc], null, null, DN);
    const gt = X.lo ? 1 : w86Girder(R), gd = gt ? D.gB : D.gI; B.det = true;
    for (let qa = 0; qa < m - 1;) { let qb = Math.min(m - 1, qa + 3); while (qb > qa + 1 && !(hiS(qb - 1))) qb--; let ok = true; for (let q = qa; q < qb; q++) if (!hiS(q)) ok = false; if (!ok) { qa = qb; continue; }
      if (gt === 0) { const n = clamp(Math.round((el(qa) + er(qa)) / 2.9), 2, 7), at = (q, i) => -er(q) + 0.9 + i * (el(q) + er(q) - 1.8) / (n - 1);
        for (let i = 0; i < n; i++) { const la = at(qa, i), lb = at(qb, i); B.quad('steel', P(qa, la, -D.slab), P(qb, lb, -D.slab), P(qb, lb, -D.slab - gd), P(qa, la, -D.slab - gd), C.stG);
          B.quad('steel', P(qa, la - 0.28, -D.slab - gd), P(qb, lb - 0.28, -D.slab - gd), P(qb, lb + 0.28, -D.slab - gd), P(qa, la + 0.28, -D.slab - gd), C.stGd, null, null, DN); }
        // (the cross frame between them where the stretch of girder ends)
        B.quad('steel', P(qb, at(qb, 0), -D.slab - 0.2), P(qb, at(qb, n - 1), -D.slab - 0.2), P(qb, at(qb, n - 1), -D.slab - gd + 0.25), P(qb, at(qb, 0), -D.slab - gd + 0.25), C.stGd); }
      else { const c = q => (el(q) - er(q)) / 2, hb = q => Math.max(1.2, (el(q) + er(q)) / 2 - 2.6), ht = q => hb(q) + 0.7;
        for (const sd of [1, -1]) B.quad('conc', P(qa, c(qa) + sd * ht(qa), -D.slab), P(qb, c(qb) + sd * ht(qb), -D.slab), P(qb, c(qb) + sd * hb(qb), -D.slab - gd), P(qa, c(qa) + sd * hb(qa), -D.slab - gd), C.boxC, [S(qa) / sc, 0, S(qb) / sc, 0, S(qb) / sc, gd / sc, S(qa) / sc, gd / sc]);
        B.quad('conc', P(qa, c(qa) - hb(qa), -D.slab - gd), P(qb, c(qb) - hb(qb), -D.slab - gd), P(qb, c(qb) + hb(qb), -D.slab - gd), P(qa, c(qa) + hb(qa), -D.slab - gd), C.boxC, [S(qa) / sc, 0, S(qb) / sc, 0, S(qb) / sc, 1, S(qa) / sc, 1], null, DN); }
      qa = qb; } B.det = false;
    for (let q = 0; q + 1 < m; q++) { if (!hiP(q) || !hiP(q + 1)) continue; const s0 = S(q), s1 = S(q + 1); if (Math.floor(s0 / D.pier) === Math.floor(s1 / D.pier)) continue; const t = (Math.floor(s1 / D.pier) * D.pier - s0) / (s1 - s0 || 1), j = j0 + q, L = (A2, a) => A2[j] + (A2[j + 1] - A2[j]) * a;
      w86Pier(B, W, L(R.x, t), L(R.z, t), L(R.y, t), L(R.g, t), Math.atan2(R.x[j + 1] - R.x[j], R.z[j + 1] - R.z[j]), L(R.el, t), L(R.er, t), gt, gd, R.i * 1000 + q); }
  }
}
// (the paint: the edge lines, each lane's broken line - 8 m in 20, yellow and unbroken in a tunnel - and where a lane is
// added the thick broken line beside it)
function w86Paint(B, R, j0, m, P, X) {
  const C = W86COL, hw = R.w / 2, sh = R.m ? 0.85 : 1.0, e0 = hw - sh, ln = Math.max(1, R.ln | 0), lw = (2 * e0) / ln, lift = 0.012, UP = [0, 1, 0], tu = !!R.tu, F = W86F;
  const at = (q, t, l) => { const a = P(q, l, lift), b = P(q + 1, l, lift); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const stripe = (q, t0, t1, l0, l1, w, col) => { const la = l0 + (l1 - l0) * t0, lb = l0 + (l1 - l0) * t1; B.quad('paint', at(q, t0, la - w / 2), at(q, t1, lb - w / 2), at(q, t1, lb + w / 2), at(q, t0, la + w / 2), col, null, null, UP); };
  const dash = (q, l0, l1, w, col, on, per) => { const s0 = R.s[j0 + q], s1 = R.s[j0 + q + 1], L = s1 - s0 || 1; for (let u = Math.floor(s0 / per) * per; u < s1; u += per) { const a = Math.max(s0, u), b = Math.min(s1, u + on); if (b > a) stripe(q, (a - s0) / L, (b - s0) / L, l0, l1, w, col); } };
  for (let q = 0; q + 1 < m; q++) { const j = j0 + q; if (!(R.f[j] & F.DRV)) continue; const ela = R.el[j], elb = R.el[j + 1], era = R.er[j], erb = R.er[j + 1], wideL = ela > hw + 0.6 || elb > hw + 0.6, wideR = era > hw + 0.6 || erb > hw + 0.6;
    if (wideL) { dash(q, e0 + 0.1, e0 + 0.1, 0.3, C.wh, 6, 12); stripe(q, 0, 1, ela - 0.35, elb - 0.35, 0.15, C.wh); } else stripe(q, 0, 1, Math.min(e0, ela - 0.2), Math.min(e0, elb - 0.2), 0.15, C.wh);
    if (wideR) { dash(q, -e0 - 0.1, -e0 - 0.1, 0.3, C.wh, 6, 12); stripe(q, 0, 1, -era + 0.35, -erb + 0.35, 0.15, C.wh); } else stripe(q, 0, 1, -Math.min(e0, era - 0.2), -Math.min(e0, erb - 0.2), 0.15, C.wh);
    const lo = -Math.min(era, erb) + 0.3, hi = Math.min(ela, elb) - 0.3; // (only on the road there is: an edge cut back past a lane's line)
    for (let i = 1; i < ln; i++) { const l = -e0 + i * lw; if (l <= lo || l >= hi) continue; if (tu) stripe(q, 0, 1, l, l, 0.15, C.yel); else dash(q, l, l, 0.15, C.wh, 8, 20); } }
}
// (a tunnel's inside: on each walled side a walkway's kerb, the panels to 3.2 m, the bare wall and its haunch to the
// roof; the roof; the lamps' unbroken line along each wall under the haunch; a hydrant every 50 m and an exit sign every
// 200 m on the left; the portal's head wall round each mouth)
function w86Tunnel(B, R, j0, m, P, PE, wall, wallP, X) {
  const C = W86COL, D = W86D, top = D.tun, S = q => R.s[j0 + q], UP = [0, 1, 0];
  const uvT = (q, h) => [S(q) / 4, h / 6.4];
  for (const sd of [1, -1]) {
    B.band('conc', m, q => PE(q, sd, 0, 0), q => PE(q, sd, 0, 0.2), C.kerb, q => wall(q, sd), q => [S(q) / 4, 0], q => [S(q) / 4, 0.05]);
    B.band('conc', m, q => PE(q, sd, 0, 0.2), q => PE(q, sd, 0.6, 0.2), C.kerb, q => wall(q, sd), q => [S(q) / 4, 0], q => [S(q) / 4, 0.15], null, null, UP);
    B.band('tun', m, q => PE(q, sd, 0.6, 0.2), q => PE(q, sd, 0.6, 3.2), C.panel, q => wall(q, sd), q => uvT(q, 0.2), q => uvT(q, 3.2));
    B.band('tun', m, q => PE(q, sd, 0.6, 3.2), q => PE(q, sd, 0.6, 4.6), C.tunU, q => wall(q, sd), q => uvT(q, 3.21), q => uvT(q, 4.6));
    B.band('tun', m, q => PE(q, sd, 0.6, 4.6), q => PE(q, sd, 0.25, top), C.tunU, q => wall(q, sd), q => uvT(q, 4.6), q => uvT(q, 5.6));
    // (where the side is open - a merging tube - the roof's edge down to the road's height there)
    B.band('tun', m, q => PE(q, sd, 0, top), q => PE(q, sd, 0, top - 0.6), C.tunU, q => !wall(q, sd), q => uvT(q, 6.0), q => uvT(q, 5.4));
    // (the lamps: a fitting 1.4 m long every 3 m, under the haunch)
    for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd)) continue; const s0 = S(q), s1 = S(q + 1); for (let u = Math.ceil((s0 - 1.5) / 3) * 3 + 1.5; u < s1; u += 3) { const t = (u - s0) / (s1 - s0 || 1);
        const lp = (o, dy, du) => { const a = PE(q, sd, o, dy), b = PE(q + 1, sd, o, dy), tt = clamp(t + du / (s1 - s0 || 1), 0, 1); return [a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt, a[2] + (b[2] - a[2]) * tt]; };
        B.quad('tlamp', lp(0.32, 4.78, -0.7), lp(0.32, 4.78, 0.7), lp(0.58, 4.78, 0.7), lp(0.58, 4.78, -0.7), C.tl, null, null, [0, -1, 0]); } }
  }
  B.band('tun', m, q => PE(q, -1, wall(Math.min(q, m - 2), -1) ? 0.25 : 0, top), q => PE(q, 1, wall(Math.min(q, m - 2), 1) ? 0.25 : 0, top), C.roof, null, q => uvT(q, 6.3), q => uvT(q, 6.3), null, null, [0, -1, 0]);
  // (where the land over it is lower than its roof - by a portal, across a valley - the tube's outside: a concrete box,
  // its roof slab and its walls down to the land)
  const out = q => { const j = j0 + q; return R.g[j] < R.y[j] + top + 0.4; }, outS = q => out(q) || out(q + 1), gq = q => R.g[j0 + q];
  B.band('conc', m, q => PE(q, -1, 0.9, top + 0.7), q => PE(q, 1, 0.9, top + 0.7), C.parT, outS, q => [S(q) / 4, 0], q => [S(q) / 4, (R.el[j0 + q] + R.er[j0 + q]) / 4], null, null, UP);
  for (const sd of [1, -1]) B.band('conc', m, q => PE(q, sd, 0.9, top + 0.7), q => { const p = PE(q, sd, 0.9, 0); return [p[0], Math.min(p[1] - 0.5, gq(q) - 0.3), p[2]]; }, C.wallG, outS, q => [S(q) / 4, 1.5], q => [S(q) / 4, 0]);
  // (its road lit by the lamps day and night: a pool all along it - see W86.tick)
  B.band('pool', m, q => P(q, -R.er[j0 + q], 0.03), q => P(q, R.el[j0 + q], 0.03), C.wh, null, () => [0.5, 0.5], () => [0.5, 0.5], null, null, UP);
  // (a hydrant every 50 m, an exit sign every 200 m, on the left wall)
  B.det = true; for (let q = 0; q + 1 < m; q++) { if (!wall(q, 1)) continue; const s0 = S(q), s1 = S(q + 1), L = s1 - s0 || 1;
    const on = (o, dy, t) => { const a = PE(q, 1, o, dy), b = PE(q + 1, 1, o, dy); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }, inward = (() => { const a = PE(q, 1, 0, 0), b = PE(q, 1, 1, 0); return [a[0] - b[0], 0, a[2] - b[2]]; })();
    for (let u = Math.ceil((s0 - 25) / 50) * 50 + 25; u < s1; u += 50) { const t0 = clamp((u - 0.45 - s0) / L, 0, 1), t1 = clamp((u + 0.45 - s0) / L, 0, 1); B.quad('steel', on(0.57, 0.5, t0), on(0.57, 0.5, t1), on(0.57, 1.6, t1), on(0.57, 1.6, t0), C.hyd, null, null, inward); }
    for (let u = Math.ceil((s0 - 100) / 200) * 200 + 100; u < s1; u += 200) { const t0 = clamp((u - 0.6 - s0) / L, 0, 1), t1 = clamp((u + 0.6 - s0) / L, 0, 1); B.quad('tlamp', on(0.57, 2.5, t0), on(0.57, 2.5, t1), on(0.57, 2.85, t1), on(0.57, 2.85, t0), C.exitG, null, null, inward); } } B.det = false;
  // (the portals: the head wall round the mouth - its two sides and the lintel - up to the land over it)
  for (const [q, po, fw] of [[0, j0 === 0 && R.po0, -1], [m - 1, j0 + m - 1 === R.n - 1 && R.po1, 1]]) { if (!po) continue; const j = j0 + q, h = Math.atan2(-P(q, 0)[0] + P(q, 1)[0], -P(q, 0)[2] + P(q, 1)[2]) + Math.PI / 2, g = R.g[j], up = Math.max(top + 1.6, g - R.y[j] + 0.6), L = R.el[j] + 0.25, Rr = R.er[j] + 0.25;
    const at = l => P(q, l, 0), fx = Math.sin(h) * fw, fz = Math.cos(h) * fw, y0 = R.y[j];
    for (const [l0, l1, b0, b1] of [[L, L + 2.6, -0.8, up], [-Rr - 2.6, -Rr, -0.8, up], [-Rr, L, top, up]]) { const c = at((l0 + l1) / 2); B.box('conc', c[0] + fx * 0.4, y0 + b0, c[2] + fz * 0.4, l1 - l0, 0.8, b1 - b0, h, W86COL.fas); } }
}
// (the lamps along a road in the open: on the left parapet every 40 m, on the right too where the road is three lanes or
// more, 20 m between; a pole of 10 m - lower under a deck over it, none where there is no room - its arm out over the
// road, its head and lens (detail), its glow after dark and the pool of its light on the road under it, 32 m along and
// the road's width across - see W86.tick)
function w86Lamps(B, R, j0, m, P, PE, wall, X) {
  const C = W86COL, D = W86D, S = q => R.s[j0 + q], W = X.W, wide = q => R.el[j0 + q] + R.er[j0 + q] >= 10.5, hit = [], per = X.lo ? D.lamp * 2 : D.lamp, UP = [0, 1, 0];
  // (a point of the road at distance s along the run, l across it - its edges' own where l is null - lifted dy)
  const along = (s, l, dy, sd) => { let q = 0; while (q + 2 < m && S(q + 1) < s) q++; const t = clamp((s - S(q)) / (S(q + 1) - S(q) || 1), 0, 1), j = j0 + q, lq = l !== null ? l : sd > 0 ? R.el[j] + (R.el[j + 1] - R.el[j]) * t : -(R.er[j] + (R.er[j + 1] - R.er[j]) * t), a = P(q, lq, dy), b = P(q + 1, lq, dy); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
  const pool = (sl, lh) => { const sA = Math.max(S(0), sl - 16), sB = Math.min(S(m - 1), sl + 16); if (sB - sA < 2) return; const ss = [sA]; for (let q = 0; q < m; q++) if (S(q) > sA + 0.5 && S(q) < sB - 0.5) ss.push(S(q)); ss.push(sB);
    const I = B.I('pool'); let pr = -1, pl = -1; for (const sv of ss) { const r0 = along(sv, null, 0.035, -1), l0 = along(sv, null, 0.035, 1), wr = Math.hypot(l0[0] - r0[0], l0[2] - r0[2]) || 1, v = (sv - sl) / 32 + 0.5;
      const ur = 0.5 + (-(wr / 2) - lh) / 26, ul = 0.5 + (wr / 2 - lh) / 26, a = B.v('pool', r0, C.wh, ur, v), b = B.v('pool', l0, C.wh, ul, v); if (pr >= 0) I.push(pr, a, b, pr, b, pl); pr = a; pl = b; } };
  for (const sd of [1, -1]) for (let q = 0; q + 1 < m; q++) { if (!wall(q, sd) || (sd < 0 && !wide(q))) continue; const s0 = S(q), s1 = S(q + 1), ph = sd > 0 ? 20 : 0;
    for (let u = Math.ceil((s0 - ph) / per) * per + ph; u < s1; u += per) { const t = (u - s0) / (s1 - s0 || 1), a = PE(q, sd, 0.3, 1.05), b = PE(q + 1, sd, 0.3, 1.05), x = a[0] + (b[0] - a[0]) * t, yb = a[1] + (b[1] - a[1]) * t, z = a[2] + (b[2] - a[2]) * t;
      const c0 = PE(q, sd, -1, 0), ax = c0[0] - a[0], az = c0[2] - a[2], al = Math.hypot(ax, az) || 1, ux = ax / al, uz = az / al;
      // (room over it: a deck over the lamp lowers it, or leaves none)
      let hh = 10; for (const r of W.inRoad(x + ux * 1.2, z + uz * 1.2, 1.5, hit)) if (r.y > yb + 1.5 && r.y < yb + 11.5) hh = Math.min(hh, r.y - yb - 1.6); { const yc = W.courseAt(x + ux * 1.2, z + uz * 1.2, 2.5); if (yc !== null && yc > yb + 1.5 && yc < yb + 11.5) hh = Math.min(hh, yc - yb - 1.6); } if (hh < 5.5) continue;
      const ry = Math.atan2(ux, uz), ex = x + ux * 2.3, ez = z + uz * 2.3, yh = yb + hh;
      B.det = true; B.cyl('steel', x, yb, z, 0.12, hh, 6, C.galv, 0.09);
      B.beam('steel', [x, yh - 0.25, z], [ex, yh - 0.05, ez], 0.11, C.galv);
      B.box('steel', ex, yh - 0.22, ez, 0.34, 0.8, 0.2, ry, C.head);
      B.quad('lens', [ex - uz * 0.13 - ux * 0.34, yh - 0.225, ez + ux * 0.13 - uz * 0.34], [ex + uz * 0.13 - ux * 0.34, yh - 0.225, ez - ux * 0.13 - uz * 0.34], [ex + uz * 0.13 + ux * 0.34, yh - 0.225, ez - ux * 0.13 + uz * 0.34], [ex - uz * 0.13 + ux * 0.34, yh - 0.225, ez + ux * 0.13 + uz * 0.34], C.lens, null, null, [0, -1, 0]); B.det = false;
      X.glow.push(ex, yh - 0.45, ez);
      // (the head's place across the road, from the road's line)
      const jq = j0 + q, lh = (ex - (R.x[jq] + (R.x[jq + 1] - R.x[jq]) * t)) * Math.cos(Math.atan2(R.x[jq + 1] - R.x[jq], R.z[jq + 1] - R.z[jq])) - (ez - (R.z[jq] + (R.z[jq + 1] - R.z[jq]) * t)) * Math.sin(Math.atan2(R.x[jq + 1] - R.x[jq], R.z[jq + 1] - R.z[jq]));
      pool(u, lh); } }
}
// (a pier under a deck at (x, z) - the road's height y, the land's g, the road's heading h and edges el, er - its girders'
// underside gd under the slab: a T-headed column, its head tapering down to it; a portal of two columns and a beam where
// the deck is wide or a road runs under its middle; each column clear of the roads under the deck; steel on some steel
// routes, as the Shuto's are)
function w86Pier(B, W, x, z, y, g, h, el, er, gt, gd, key) {
  const C = W86COL, D = W86D, wd = el + er + 0.84, mid = (el - er) / 2, ox = Math.cos(h), oz = -Math.sin(h), yb = y - D.slab - gd; if (yb - g < 1.4) return;
  const px = x + ox * mid, pz = z + oz * mid, u = hash2(key | 0, 3, 88), st = gt === 0 && u < 0.42, nm = st ? 'steel' : 'conc', col = st ? C.stG : C.pier;
  const column = (cx, cz, cw, round, top) => { if (round) B.cyl('conc', cx, g - 0.5, cz, cw / 2, top - (g - 0.5), 14, C.pier); else B.box(nm, cx, g - 0.5, cz, cw, cw * 0.9, top - (g - 0.5), h, col); B.box('conc', cx, g - 0.62, cz, cw + 2.0, cw + 2.0, 0.78, h, C.foot); };
  if (wd <= 15.5 && W.pierFree(px, pz, 1.3, yb)) { const cw = st ? 1.7 : clamp(wd * 0.13, 1.6, 2.4), capH = clamp(wd * 0.12, 1.1, 1.9);
    B.tbox(nm, px, yb - capH, pz, cw + 0.3, 2.0, wd - 1.2, 2.3, capH, h, col); column(px, pz, cw, !st && u > 0.15 && u < 0.72, yb - capH + 0.05); return; }
  const off = wd / 2 - 1.5; let any = 0; for (const s2 of [-1, 1]) { const cx = px + ox * s2 * off, cz = pz + oz * s2 * off; if (!W.pierFree(cx, cz, 1.0, yb)) continue; any++; column(cx, cz, st ? 1.5 : 1.7, false, yb - 1.75); }
  if (any) B.box(nm, px, yb - 1.8, pz, wd - 0.4, 2.1, 1.8, h, col);
}
// (a diverge's crash cushion: four yellow drums, a black band round each, in a row back from the nose)
function w86DrawCushion(B, o) { const C = W86COL, fx = Math.sin(o.h), fz = Math.cos(o.h);
  for (let j = 0; j < 4; j++) { const x = o.x - fx * (0.45 + j * 0.85), z = o.z - fz * (0.45 + j * 0.85); B.cyl('steel', x, o.y, z, 0.41, 0.6, 10, C.ylw); B.cyl('steel', x, o.y + 0.6, z, 0.42, 0.16, 10, C.blk); B.cyl('steel', x, o.y + 0.76, z, 0.41, 0.17, 10, C.ylw, 0.37); } }
// (a closure: a row of red and white barriers across the road, a no-entry board behind it)
function w86DrawClose(B, o) { const C = W86COL, lx = Math.cos(o.h), lz = -Math.sin(o.h), fx = Math.sin(o.h), fz = Math.cos(o.h), w2 = (o.el + o.er) / 2, mid = o.mid; let b = 0;
  for (let l = -w2 + 0.6; l <= w2 - 0.5; l += 1.2, b++) { const x = o.x + lx * (mid + l), z = o.z + lz * (mid + l); B.tbox('steel', x, o.y, z, 1.15, 0.5, 1.0, 0.32, 0.82, o.h, b % 2 ? C.wht : C.red); }
  const px = o.x - fx * 0.8, pz = o.z - fz * 0.8; B.cyl('steel', px, o.y, pz, 0.045, 1.95, 6, C.galv); B.box('steel', px, o.y + 1.32, pz, 0.62, 0.03, 0.62, o.h, C.red); B.box('steel', px - fx * 0.02, o.y + 1.58, pz - fz * 0.02, 0.44, 0.02, 0.11, o.h, C.wht); }
// (a toll plaza: its canopy with a green band and a purple ETC board over each lane, its columns, and between the lanes
// the islands - solid, see build - each with its yellow noses, its booth and its glass, the canopy's columns on it; a
// toll gantry: a frame over the road with a reader over each lane)
// (a toll plaza's plan: its lanes - the road's own - and its islands: one between each two lanes, 16 m long; a single
// lane's booth on its right, in its shoulder, 10 m long; their places across the road from its line, l)
function w86TollPlan(o) { const Wd = o.el + o.er, mid = (o.el - o.er) / 2, nl = clamp(o.ln || Math.round(Wd / 3.6), 1, Math.max(1, Math.floor(Wd / 2.9))), lw = Wd / nl, isl = [];
  if (nl === 1) isl.push({ l: mid - Wd / 2 + 0.5, w: 0.9, len: 10 }); else for (let i = 1; i < nl; i++) isl.push({ l: mid - Wd / 2 + i * lw, w: 1.1, len: 16 });
  return { Wd, mid, nl, lw, isl }; }
// (a toll plaza: its canopy with a green band and a purple ETC board over each lane, its columns, its islands - solid,
// see build - each with its yellow noses, its booth and its glass, the canopy's columns on it; a toll gantry: a frame
// over the road with a reader over each lane)
function w86DrawToll(B, o) {
  const C = W86COL, h = o.h, lx = Math.cos(h), lz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h), y = o.y, PL = w86TollPlan(o), Wd = PL.Wd, mid = PL.mid, nl = PL.nl, lw = PL.lw, at = l => [o.x + lx * (mid + l), o.z + lz * (mid + l)], atL = l => [o.x + lx * l, o.z + lz * l];
  if (o.kind === 1) { for (const sd of [1, -1]) { const [x, z] = at(sd * (Wd / 2 + 0.6)); B.box('steel', x, y - 0.3, z, 0.36, 0.36, 6.7, h, C.galv); }
    { const [x, z] = at(0); B.box('steel', x, y + 5.9, z, Wd + 1.6, 0.55, 0.55, h, C.galv); } for (let i = 0; i < nl; i++) { const [ax, az] = at(-Wd / 2 + (i + 0.5) * lw); B.box('steel', ax - fx * 0.32, y + 5.42, az - fz * 0.32, 0.62, 0.36, 0.45, h, C.grey); } return; }
  const roofY = y + 5.6; { const [x, z] = at(0); B.box('steel', x, roofY, z, Wd + 3, 14, 0.9, h, C.canopy); B.box('steel', x, roofY + 0.28, z, Wd + 3.1, 14.1, 0.34, h, C.green);
    // (the canopy's lights under it, and the pool of their light on the road - see W86.tick)
    const cr = (l, u, dy) => [x + lx * l + fx * u, dy, z + lz * l + fz * u]; B.quad('lens', cr(-Wd / 2 - 1, -6, roofY - 0.02), cr(Wd / 2 + 1, -6, roofY - 0.02), cr(Wd / 2 + 1, 6, roofY - 0.02), cr(-Wd / 2 - 1, 6, roofY - 0.02), C.lens, null, null, [0, -1, 0]);
    B.quad('pool', cr(-Wd / 2, -9, y + 0.04), cr(Wd / 2, -9, y + 0.04), cr(Wd / 2, 9, y + 0.04), cr(-Wd / 2, 9, y + 0.04), C.wh, [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], null, [0, 1, 0]); }
  for (let i = 0; i < nl; i++) { const [x, z] = at(-Wd / 2 + (i + 0.5) * lw); B.box('steel', x - fx * 7.09, roofY - 0.02, z - fz * 7.09, Math.min(2.0, lw * 0.6), 0.05, 0.52, h, C.etc); }
  for (const sd of [1, -1]) { const [x, z] = at(sd * (Wd / 2 + 1.0)); for (const u of [-5, 5]) B.cyl('conc', x + fx * u, y - 0.3, z + fz * u, 0.3, roofY - y + 0.3, 10, C.pier); }
  for (const I of PL.isl) { const [x, z] = atL(I.l), e = I.len / 2 - 0.28; B.box('conc', x, y, z, I.w, I.len, 0.25, h, C.island); for (const sg of [-1, 1]) B.box('steel', x + fx * sg * e, y, z + fz * sg * e, I.w + 0.02, 0.56, 0.27, h, C.ylw);
    B.box('steel', x, y + 0.25, z, I.w + 0.2, 2.4, 2.5, h, C.booth, C.canopy); B.box('steel', x, y + 1.25, z, I.w + 0.24, 1.7, 1.0, h, C.glass); if (I.len > 12) for (const u of [-5, 5]) B.cyl('conc', x + fx * u, y + 0.25, z + fz * u, 0.22, roofY - y - 0.25, 8, C.pier); }
}
// (a gore: its outline along each side, and hatched - a stripe 0.45 m wide every 3 m, slanting across it)
function w86DrawGore(B, gr, W) { const C = W86COL, A = gr.a, n = A.length, UP = [0, 1, 0]; if (n < 2) return;
  const ys = A.map(p => { const r = W.surf((p[0] + p[2]) / 2, (p[1] + p[3]) / 2, 1e9); return r ? r.y + 0.014 : null; });
  const line = (a, b, w) => { const dx = b[0] - a[0], dz = b[2] - a[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w / 2, nz = dx / L * w / 2; B.quad('paint', [a[0] - nx, a[1], a[2] - nz], [b[0] - nx, b[1], b[2] - nz], [b[0] + nx, b[1], b[2] + nz], [a[0] + nx, a[1], a[2] + nz], C.wh, null, null, UP); };
  for (let j = 0; j + 1 < n; j++) { if (ys[j] === null || ys[j + 1] === null) continue; for (const [ix, iz] of [[0, 1], [2, 3]]) line([A[j][ix], ys[j], A[j][iz]], [A[j + 1][ix], ys[j + 1], A[j + 1][iz]], 0.2); }
  for (let j = 0; j + 2 < n; j += 3) { if (ys[j] === null || ys[j + 2] === null || Math.hypot(A[j][2] - A[j][0], A[j][3] - A[j][1]) < 0.6) continue; line([A[j][0], ys[j], A[j][1]], [A[j + 2][2], ys[j + 2], A[j + 2][3]], 0.45); } }
// (a gantry before a diverge - see w86Gantries: its legs on the parapets, its beam, a board over each way on - none where
// a deck over the road leaves no room; in a tunnel each board hung from the roof. The boards' faces go into the
// square's own atlas - one texture and one draw for all its boards, see W86.tileJob)
function w86DrawGantry(B, W, o, t, X) {
  const C = W86COL, F = W86F, R = o.R, k = o.k, h = Math.atan2(R.x[k + 1] - R.x[k], R.z[k + 1] - R.z[k]), lx = Math.cos(h), lz = -Math.sin(h), fx = Math.sin(h), fz = Math.cos(h), el = R.el[k], er = R.er[k], y = R.y[k], tu = !!R.tu;
  const P = l => [R.x[k] + lx * l, R.z[k] + lz * l], hit = [];
  if (!tu) for (const l of [-er * 0.6, 0, el * 0.6]) { const [x, z] = P(l); for (const r of W.inRoad(x, z, 1.0, hit)) if (r.y > y + 2 && r.y < y + 9) return; const yc = W.courseAt(x, z, 1); if (yc !== null && yc > y + 2 && yc < y + 9) return; }
  const nb = o.boards.length, wr = el + er, bw = Math.min(tu ? 2.2 : 4.6, clamp((wr - 0.6) / nb - 0.3, 2.2, 4.6));
  const Fs = o.boards.map(b => { const opt = Object.assign({}, b, { w: +bw.toFixed(2) }), key = 'rw84b:JP:' + JSON.stringify(opt), had = !!TEX[key], F2 = rw84Board('JP', opt), out = { cv: F2.tex.image, w: F2.w, h: F2.h }; if (!had) { F2.tex.dispose(); delete TEX[key]; } return out; });
  const hm = Math.max(...Fs.map(F2 => F2.h)), yb = tu ? y + W86D.tun - 0.2 - hm : y + 5.6, by = yb + hm * 0.5 - 0.45;
  if (!tu) { for (const sd of [1, -1]) { const e = sd > 0 ? el : er, w = R.f[k] & (sd > 0 ? F.WL : F.WR), ye = y + R.cs[k] * sd * e, [x, z] = P(sd * (e + (w ? 0.3 : 0.7))), base = w ? ye + 1.05 : ye - 0.3; B.box('steel', x, base, z, 0.42, 0.42, by + 1.0 - base, h, C.galv); }
    const [bx, bz] = P((el - er) / 2); B.box('steel', bx, by, bz, wr + 1.2, 0.55, 0.9, h, C.galv); }
  Fs.forEach((F2, i) => { const lat = nb === 1 ? (el - er) / 2 : el - 0.3 - bw / 2 - i * (wr - 0.6 - bw) / (nb - 1), [x, z] = P(lat);
    B.box('steel', x - fx * 0.28, yb, z - fz * 0.28, F2.w, 0.08, F2.h, h, C.grey); if (tu) B.box('steel', x - fx * 0.2, yb + F2.h, z - fz * 0.2, 0.12, 0.12, y + W86D.tun - yb - F2.h, h, C.galv);
    // (the face: its corners as the traffic sees it - its left on the road's left)
    const cx = x - fx * 0.36, cz = z - fz * 0.36, w2 = F2.w / 2, y0 = yb, y1 = yb + F2.h;
    X.boards.push({ cv: F2.cv, q: [[cx + lx * w2, y0, cz + lz * w2], [cx - lx * w2, y0, cz - lz * w2], [cx - lx * w2, y1, cz - lz * w2], [cx + lx * w2, y1, cz + lz * w2]] }); });
}
// (a square's boards in one atlas: their faces stacked in a canvas 512 wide, a power of two tall; one mesh)
function w86BoardAtlas(W, L) {
  let H = 0; for (const b of L) H += b.cv.height; let AH = 256; while (AH < H && AH < 4096) AH *= 2; const [cv, g] = cnv(512, AH); g.fillStyle = '#0a7a46'; g.fillRect(0, 0, 512, AH);
  const pos = [], uv = [], idx = []; let y = 0;
  for (const b of L) { if (y + b.cv.height > AH) break; g.drawImage(b.cv, 0, y); const v1 = 1 - y / AH, v0 = 1 - (y + b.cv.height) / AH, o = pos.length / 3; y += b.cv.height;
    for (const [p, u, v] of [[b.q[0], 0, v0], [b.q[1], 1, v0], [b.q[2], 1, v1], [b.q[3], 0, v1]]) { pos.push(p[0], p[1], p[2]); uv.push(u, v); } idx.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8; const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals(); geo.computeBoundingSphere();
  const mat = new THREE.MeshLambertMaterial({ map: tex, emissiveMap: tex, emissive: new THREE.Color(0, 0, 0) }), m = new THREE.Mesh(geo, mat); m.userData.own = 1; m.userData.rw = 'w86'; W.boardMats.push(mat); return m;
}
// The gantries before the network's diverges: where one road in splits into two or three drawn on, or a slip road
// leaves a road's side, 180 m before the split on the road in (none where that is the course's own: its junctions have
// theirs, rw84HwProps). A board over each way on, left to right as they go: the way straight on (its route's number, an
// arrow up), a junction's way (the number and name of the route it goes to), an exit (its name and 出口, from the map's
// junction names along it).
function w86Gantries(W, N) {
  const WS = W.ways, F = W86F, out = [], ins = new Map(), outs = new Map(), names = new Map(), push = (M, k, v) => { let A = M.get(k); if (!A) M.set(k, A = []); A.push(v); }, st = { split: 0, side: 0, short: 0, course: 0, few: 0 };
  for (const R of WS) { if (R.n1) push(ins, R.n1, R); if (R.n0) push(outs, R.n0, R); }
  for (const [wi, k, nm] of N.names || []) { const R = WS[wi]; if (R) push(names, R, { k, nm }); }
  const short = nm => String(nm || '').replace(/^首都高速(道路)?/, '').replace(/^[A-Z]?\d+号/, '').trim();
  const onTo = (R, d) => { if (R.src.ref) return R; if (d > 5) return null; for (const R2 of outs.get(R.n1) || []) { const r = onTo(R2, d + 1); if (r) return r; } return null; };
  const named = (R, d) => { const A = names.get(R); if (A && A.length) return A.slice().sort((a, b) => a.k - b.k)[0].nm; if (d > 3) return null; for (const R2 of outs.get(R.n1) || []) { const r = named(R2, d + 1); if (r) return r; } return null; };
  // (the map's junction names by place: the one at a diverge's point on its road; the nearest to where an exit ends)
  const NP = []; for (const [wi, k, nm] of N.names || []) { const R = WS[wi]; if (!R) continue; const kk = clamp(k, 0, R.n - 1); NP.push({ R, k: kk, x: R.x[kk], z: R.z[kk], nm }); }
  const nameAt = (R, k) => { for (const o of names.get(R) || []) if (Math.abs(R.s[clamp(o.k, 0, R.n - 1)] - R.s[k]) < 90) return o.nm; return null; };
  const nearName = (x, z, r) => { let best = null, bd = r * r; for (const o of NP) { const d = (o.x - x) ** 2 + (o.z - z) ** 2; if (d < bd) { bd = d; best = o.nm; } } return best; };
  const endOf = (R, d) => { const O = outs.get(R.n1) || []; return O.length && d < 6 ? endOf(O[0], d + 1) : R; };
  const drv = R => { for (let k = 0; k + 1 < R.n && R.s[k] < 250; k++) if (R.f[k] & F.DRV) return true; return false; }; // (a slip road is the main road's widened deck to its nose: drawn from there)
  // (a board for way R leaving at the split: the route it goes to, or the exit's name; null where it has neither)
  const board = (R, arrow, self, hint) => { const to = self ? R : onTo(R, 0); if (to && to.src.ref) { const nm = short(to.src.nm) || to.src.nm; return nm ? { dest: [nm], refs: [to.src.ref], arrow } : { refs: [to.src.ref], arrow }; }
    let nm = named(R, 0) || hint; if (!nm) { const E = endOf(R, 0); nm = nearName(E.x[E.n - 1], E.z[E.n - 1], 700); } if (!nm) return null; const jct = /JCT|ジャンクション/.test(nm); nm = nm.replace(/(出口|入口|ランプ)$/, '').replace(/ジャンクション$/, 'JCT'); return jct ? { dest: [nm], arrow } : { ex: '出口', dest: [nm], arrow }; };
  // (the gantry's place: 180 m back from point kE of road Rin - on the road before it where Rin is too short - on a stretch drawn)
  const place = (Rin, kE) => { let R = Rin, back = W86D.gan; const sE = R.s[kE]; if (sE >= back + 8) { let k = 0; while (k + 2 < R.n && R.s[k + 1] < sE - back) k++; return R.f[k] & F.DRV ? { R, k } : null; }
    if (sE >= 70) { let k = 0; while (k + 2 < R.n && R.s[k + 1] < 8) k++; return R.f[k] & F.DRV ? { R, k } : null; }
    const P = (ins.get(R.n0) || []).filter(Q => Q.f[Q.n - 2] & F.DRV); if (P.length !== 1) return null; R = P[0]; const s2 = R.s[R.n - 1] - (back - sE); if (s2 < 8) return null; let k = 0; while (k + 2 < R.n && R.s[k + 1] < s2) k++; return R.f[k] & F.DRV ? { R, k } : null; };
  const side = (R, x0, z0, fx, fz) => { let k2 = 0; while (k2 + 1 < R.n - 1 && R.s[k2] < 60) k2++; return (R.x[k2] - x0) * fz - (R.z[k2] - z0) * fx; };
  const add = (Rin, kE, list, hint) => { const pl = place(Rin, kE); if (!pl) { st.short++; return; } const a0 = Math.max(0, kE - 3), fl = Math.hypot(Rin.x[kE] - Rin.x[a0], Rin.z[kE] - Rin.z[a0]) || 1, fx = (Rin.x[kE] - Rin.x[a0]) / fl, fz = (Rin.z[kE] - Rin.z[a0]) / fl;
    const BR = list.map(o => Object.assign(o, { lat: side(o.R, Rin.x[kE], Rin.z[kE], fx, fz) })).sort((a, b) => b.lat - a.lat), boards = [];
    for (const o of BR) { const b = board(o.R, o.up ? 'up' : o.lat >= 0 ? 'left' : 'right', o.self, o.self ? null : hint); if (b) boards.push(b); }
    if (boards.length < 2) { st.few++; return; } out.push({ R: pl.R, k: pl.k, boards, x: pl.R.x[pl.k], z: pl.R.z[pl.k] }); };
  // (a road split at a node: the road in ends there, two or three go on)
  for (const [nd, O] of outs) { const I = (ins.get(nd) || []).filter(R => R.f[R.n - 2] & F.DRV); if (I.length !== 1) continue; const Rin = I[0], L = O.filter(drv); if (L.length < 2 || L.length > 3) continue; st.split++;
    const hin = Math.atan2(Rin.x[Rin.n - 1] - Rin.x[Math.max(0, Rin.n - 4)], Rin.z[Rin.n - 1] - Rin.z[Math.max(0, Rin.n - 4)]); let up = null, ut = 9;
    for (const R of L) if (R.src.ref && R.src.ref === Rin.src.ref) { let k2 = 0; while (k2 + 1 < R.n - 1 && R.s[k2] < 60) k2++; const t = Math.abs(wrapAngle(Math.atan2(R.x[k2] - R.x[0], R.z[k2] - R.z[0]) - hin)); if (t < ut) { ut = t; up = R; } }
    add(Rin, Rin.n - 1, L.map(R => ({ R, up: R === up })), nameAt(Rin, Rin.n - 1)); }
  // (a slip road leaving a road's side: it begins where no road ends, at a point of a road going on past it)
  const hit = [];
  for (const R of WS) { if (!drv(R) || (ins.get(R.n0) || []).length) continue; const x = R.x[0], z = R.z[0], y = R.y[0], cs = W86C.cell; let best = null;
    for (let a = Math.floor((x - 2) / cs); a <= Math.floor((x + 2) / cs); a++) for (let b = Math.floor((z - 2) / cs); b <= Math.floor((z + 2) / cs); b++) { const A = W.grid.get(a * 131072 + b); if (!A) continue;
      for (const e of A) { const M = WS[e >>> 16], k = e & 65535; if (M === R) continue; for (const kk of [k, k + 1]) { const d = Math.hypot(M.x[kk] - x, M.z[kk] - z); if (d < 1.5 && Math.abs(M.y[kk] - y) < 1.5 && kk > 0 && kk < M.n - 1 && (!best || d < best.d)) best = { d, M, k: kk }; } } }
    if (!best) continue; const M = best.M, k = best.k; if (!(M.f[Math.max(0, k - 1)] & F.DRV)) { st.course++; continue; } st.side++;
    add(M, k, [{ R: M, up: true, self: true }, { R, up: false }], nameAt(M, k)); void hit; }
  W.st.gan = st; return out;
}
// (the day's layers on a square's roads: the figures the course's road carries off its line, at its point nearest the
// square - as its side roads have them, spurLay - into the road's attributes)
function w86LayAttrs(W, geo, key) {
  const n = geo.attributes.position.count, T = W.T, L = T && T.lay, TL = W86C.tile, a = Math.floor(key / 4096) - 2048, b = key % 4096 - 2048; let v = null;
  if (L && L.A) { const g = rw84Pt(T, (a + 0.5) * TL, (b + 0.5) * TL), i = g ? g.i : (T.startIdx || 0), k = clamp(2 * i, 0, L.NR - 1), c = L.line[k] > 0 ? 1 : LAY_NC - 2, o = (k * LAY_NC + c) * LAY_CH; v = []; for (let j = 0; j < 8; j++) v.push(L.A[o + j] | 0); }
  for (const [nm, o] of [['aLA', 0], ['aTA', 0], ['aLB', 4], ['aTB', 4]]) { let at = geo.attributes[nm]; if (!at) { at = new THREE.BufferAttribute(new Uint8Array(n * 4), 4, true); geo.setAttribute(nm, at); } const A = at.array; if (v) for (let q = 0; q < n; q++) for (let j = 0; j < 4; j++) A[q * 4 + j] = v[o + j]; at.needsUpdate = true; }
}

// ---- the land along the network (round 86) ----
// GSI's vector map's buildings, streets, railways and water along the whole network (real/w86/b_A_B.json: the squares
// of 800 m of the network's frame, three by three to a file; tools/scene86.py), drawn round the car beyond the course's
// own scenery (the course's corridor, RW_COR, is its pack's): each building a prism of its footprint and height on the
// land, the streets and railways laid on the land, the water level in its banks. Nearest squares first, one a frame;
// small houses only near; dropped well behind.
const W86S = { idx: null, loading: null, bund: new Map(), sq: new Map(), q: [], qT: 0, has: null, job: null };
const W86L = { near: { high: 1100, medium: 800, low: 520, vlow: 0 }, small: 420 };
async function w86LandIndex() { if (W86S.idx || W86S.loading) return W86S.idx; W86S.loading = (async () => { try { const r = await fetch('real/w86/index.json'); if (!r.ok) return null; const I = JSON.parse(await rwGunzip(await r.arrayBuffer())); W86S.has = new Map(); for (const [A, B, sq] of I.b) for (const [a, b] of sq) W86S.has.set(a + ',' + b, A + '_' + B); W86S.idx = I; return I; } catch (e) { return null; } })(); return W86S.loading; }
function w86Bundle(name) { let P = W86S.bund.get(name); if (!P) { P = { data: null, p: null }; W86S.bund.set(name, P); P.p = (async () => { try { const r = await fetch('real/w86/b_' + name + '.json'); if (!r.ok) return null; const D = JSON.parse(await rwGunzip(await r.arrayBuffer())); P.data = new Map(); for (const q of D.sq) P.data.set(q.a + ',' + q.b, q); } catch (e) { P.data = new Map(); } })(); } return P; }
function w86LandTick(W, c, dt) {
  const Rn = W86L.near[Gfx.level] || 0; if (!Rn) return; if (!W86S.idx) { w86LandIndex(); return; } const F = W.fr, TS = W86S.idx.ts, xw = (c.x - F.OX) / F.K, zw = (c.z - F.OZ) / F.K;
  W86S.qT -= dt; if (W86S.qT <= 0) { W86S.qT = 0.7; const want = [];
    for (let a = Math.floor((xw - Rn) / TS); a <= Math.floor((xw + Rn) / TS); a++) for (let b = Math.floor((zw - Rn) / TS); b <= Math.floor((zw + Rn) / TS); b++) { const k = a + ',' + b; if (W86S.sq.has(k) || (W86S.job && W86S.job.k === k) || !W86S.has.has(k)) continue; const d = Math.hypot((a + 0.5) * TS - xw, (b + 0.5) * TS - zw); if (d < Rn + TS * 0.71) want.push([d, k, a, b]); }
    want.sort((p, q) => p[0] - q[0]); W86S.q = want;
    for (const [k, t] of W86S.sq) { const [a, b] = k.split(',').map(Number), d = Math.hypot((a + 0.5) * TS - xw, (b + 0.5) * TS - zw); if (d > Rn + TS * 1.3) { W.dropTile(t); W86S.sq.delete(k); } }
    if (W86S.job) { const [a, b] = W86S.job.k.split(',').map(Number); if (Math.hypot((a + 0.5) * TS - xw, (b + 0.5) * TS - zw) > Rn + TS * 1.3) W86S.job = null; } }
  // (round 88: a square built a piece at a time - see W86.tick)
  while (W86S.job) { const r = W86S.job.it.next(); if (r.done) { W86S.sq.set(W86S.job.k, r.value); W86S.job = null; break; } if (performance.now() > W.until) return; } if (performance.now() > W.until) return; // (round 88: pieces until the frame's budget is spent)
  for (let i = 0; i < W86S.q.length; i++) { const [d, k, a, b] = W86S.q[i], B = w86Bundle(W86S.has.get(k)); if (!B.data) continue; W86S.q.splice(i, 1); const q = B.data.get(k); if (!q) { W86S.sq.set(k, { g: null }); return; } W86S.job = { k, it: w86LandJob(W, q, TS) }; const r = W86S.job.it.next(); if (r.done) { W86S.sq.set(k, r.value); W86S.job = null; } return; }
}
const W86LC = (() => { const c = h => new THREE.Color(h); return { house: [c('#d8d2c4'), c('#c9c2b4'), c('#e2ddd2'), c('#b9b2a5'), c('#cfc6b6'), c('#e8e6e0')], roofH: [c('#5d5a57'), c('#4f5560'), c('#6e5a4c'), c('#7b7a76'), c('#3f4650')],
  apt: [c('#e4e0d8'), c('#d6d0c4'), c('#cfc9bd'), c('#e9e5dc'), c('#c4bdb0')], conc: [c('#c8c5be'), c('#b5b3ae'), c('#d4d1c9'), c('#a7a6a3'), c('#cfcac0'), c('#bfc3c6')], roofC: [c('#9a9892'), c('#a9a69f'), c('#8b8a86'), c('#b3b0a8')],
  tall: [c('#93a1ae'), c('#8593a2'), c('#a9b3bd'), c('#7a8a9b'), c('#b7bcc0')], shed: [c('#9a978f'), c('#8f9496'), c('#a7a49b')], unit: c('#c9c7c1'), ground: [c('#9a9790'), c('#928f88'), c('#a09c94'), c('#8c8a84')],
  rail: c('#7e766c'), steel: c('#5b5752'), wa: c('#55707e'), lineW: c('#dcdcd6'), lineY: c('#d9a92e') }; })();
// The land along the network (round 88: as the course's land is drawn): each building's walls carry their rows of
// windows as the course's buildings do (rwWinMat: a house's, a block of flats', an office's band, a tower's glass, a
// shed's strip under its eaves - by the map's kind and its height), a house's roof pitched over its outline, a block's
// flat roof with its plant room on top; the ground the land's own grain (landDetailShader); the streets the course's
// asphalt with their lines; the railways' ballast and rails; the water level in its banks.
function w86LandSquare(W, q, TS) { const it = w86LandJob(W, q, TS), u = W.until; W.until = Infinity; let r; while (!(r = it.next()).done); W.until = u; return r.value; }
function* w86LandJob(W, q, TS) {
  const t = { g: new THREE.Group() }, T = W.T, C = T.real, F = W.fr, x0 = q.a * TS, z0 = q.b * TS, B = w86Baker(), Cc = W86LC, keep = (typeof RW_COR !== 'undefined' ? RW_COR : 330) - 15, UP = [0, 1, 0];
  B.ext('bld', 3);
  const toC = (X, Z) => [X * F.K + F.OX, Z * F.K + F.OZ], ring = (A, o) => { const P = []; let x = 0, z = 0; for (let k = o; k + 1 < A.length; k += 2) { x += A[k]; z += A[k + 1]; P.push(toC(x0 + x / 10, z0 + z / 10)); } return P; };
  // (the ground: GSI's heights every 16 m over the square - none on the water - its cells drawn where all four corners
  // have one, outside the course's corridor; what stands on it stands at its height, the far land's where it has none)
  const gd0 = q.gd, GN = 51, GS = 16, gAt0 = (i, j) => { const v = gd0 ? gd0[j * GN + i] : -32768; return v === -32768 ? null : v / 10 - F.Y0; };
  // (round 88: the land's heights under a road of the network's at its level or in a cutting taken down under it - the
  // map's land over the road would stand in it; a deck's land stays under it)
  const gd = gd0 ? new Float32Array(GN * GN) : null, hitL = []; if (gd) for (let j = 0; j < GN; j++) { for (let i = 0; i < GN; i++) { const g0 = gAt0(i, j); if (g0 === null) { gd[j * GN + i] = NaN; continue; } const [x, z] = toC(x0 + i * GS, z0 + j * GS); let g = g0;
    for (const r of W.inRoad(x, z, 9, hitL)) if (r.y < g0 + 2.5) g = Math.min(g, r.y - 0.8); gd[j * GN + i] = g; } if (performance.now() > W.until) yield; } // (round 88: a row at a time)
  const gAt = (i, j) => { const v = gd ? gd[j * GN + i] : NaN; return v === v ? v : null; };
  const land = (x, z) => { if (gd) { const X = ((x - F.OX) / F.K - x0) / GS, Z = ((z - F.OZ) / F.K - z0) / GS, i = Math.floor(X), j = Math.floor(Z); if (i >= 0 && j >= 0 && i < GN - 1 && j < GN - 1) { const a = gAt0(i, j), b = gAt0(i + 1, j), c2 = gAt0(i, j + 1), d = gAt0(i + 1, j + 1); if (a !== null && b !== null && c2 !== null && d !== null) { const u = X - i, v = Z - j; return (a * (1 - u) + b * u) * (1 - v) + (c2 * (1 - u) + d * u) * v; } } } return rwNat(C, x, z); };
  const inCourse = (x, z) => { const p = rw84Pt(T, x, z); return !!p && p.d < keep; };
  const pN = (W86S.has && W86S.has.get(q.a + ',' + q.b)) || '0_0', pI = q.a - 3 * +pN.split('_')[0], pJ = q.b - 3 * +pN.split('_')[1]; // (round 88: the square's place among its bundle's three by three)
  if (gd) for (let j = 0; j + 1 < GN; j++) { if (performance.now() > W.until) yield; for (let i = 0; i + 1 < GN; i++) { const a = gAt(i, j), b = gAt(i + 1, j), c2 = gAt(i, j + 1), d = gAt(i + 1, j + 1); if (a === null || b === null || c2 === null || d === null) continue;
    const P0 = toC(x0 + i * GS, z0 + j * GS), P1 = toC(x0 + (i + 1) * GS, z0 + (j + 1) * GS); if (inCourse((P0[0] + P1[0]) / 2, (P0[1] + P1[1]) / 2)) continue; const u = hash2(q.a * 64 + i, q.b * 64 + j, 861), col = Cc.ground[Math.floor(u * 4) % 4];
    const u0 = (pI + i / (GN - 1)) / 3, u1 = (pI + (i + 1) / (GN - 1)) / 3, v0 = 1 - (pJ + j / (GN - 1)) / 3, v1 = 1 - (pJ + (j + 1) / (GN - 1)) / 3; // (round 88: its place in its bundle's aerial photograph)
    B.quad('ground', [P0[0], a, P0[1]], [P0[0], c2, P1[1]], [P1[0], d, P1[1]], [P1[0], b, P0[1]], col, [u0, v0, u0, v1, u1, v1, u1, v0], null, UP); } }
  if (performance.now() > W.until) yield;
  const car = G.car, far2 = W86L.small * W86L.small, avi = [], lamps = []; let nb0 = 0;
  // (the buildings: walls from a metre under the land to the eaves, each wall's corners their place in its rows of windows -
  // bays along it, storeys up it, the storeys and the style - and the roof)
  const NW = [0, 0, 0];
  for (const b of q.bld || []) { if (++nb0 % 20 === 0 && performance.now() > W.until) yield; const kind = b[0], h = b[1] / 2; let P = ring(b, 2); if (P.length > 3 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 0.05) P = P.slice(0, -1); if (P.length < 3) continue;
    let cx = 0, cz = 0; for (const p of P) { cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length;
    if (inCourse(cx, cz) || W.near(cx, cz, 0.5)) continue; if (kind === 3101 && h < 9 && car && (cx - car.x) ** 2 + (cz - car.z) ** 2 > far2 * 4) continue;
    const g = land(cx, cz), u = hash2(Math.round(cx), Math.round(cz), 86), u2 = hash2(Math.round(cz), Math.round(cx), 87), y0 = g - 1, y1 = g + h; let wc, rc, sty, bay, sto;
    if (kind === 3101 && h < 9) { wc = Cc.house[Math.floor(u * 6) % 6]; rc = Cc.roofH[Math.floor(u2 * 5) % 5]; sty = 0; bay = 2.6; sto = 2.9; }
    else if (kind === 3101) { wc = Cc.apt[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.3 ? 1 : 0; bay = 3.1; sto = 2.95; }
    else if (kind === 3103 || h > 40) { wc = Cc.tall[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.5 ? 7 : 2; bay = 3.6; sto = 3.8; }
    else if (kind === 3111 || kind === 3112) { wc = Cc.shed[Math.floor(u * 3) % 3]; rc = wc; sty = u2 < 0.5 ? 3 : 8; bay = 5; sto = Math.max(3, h); }
    else { wc = (u2 < 0.4 ? Cc.apt : Cc.conc)[Math.floor(u * 5) % 5]; rc = Cc.roofC[Math.floor(u2 * 4) % 4]; sty = u2 < 0.4 ? 0 : u2 < 0.78 ? 2 : 1; bay = sty === 2 ? 3.6 : 3.1; sto = sty === 2 ? 3.6 : 3.0; }
    // (round 88: its roof's colour the aerial photograph's over it - see tools/roof88.py and W88RC; a tall building leans in
    // the photograph, its roof off its outline, so its own colour kept in part)
    { const pc = q.rc ? q.rc[nb0 - 1] : -1; if (pc >= 0) { const k = h < 15 ? 1 : h < 40 ? 0.65 : 0.35, r0 = ((pc >> 16) & 255) / 255, g0 = ((pc >> 8) & 255) / 255, b0 = (pc & 255) / 255, L = (r0 + g0 + b0) / 3, Z = W88RC, hs = kind === 3101 && h < 9;
      const L2 = (L - (hs ? Z.mH : Z.mO)) * Z.c + (hs ? Z.tH : Z.tO), f = ch => clamp(L2 + (ch - L) * Z.s, 0.03, Z.hi); rc = W88RC.setRGB(f(r0), f(g0), f(b0)).lerp(rc, 1 - k); } }
    const nf = Math.max(1, Math.floor(h / sto + 0.25)), zz = nf + 100 * sty; B.det = kind === 3101 && h < 9; // (round 88: a small house is the square's detail, drawn near the car only)
    if (h >= 60) { avi.push(cx, g + h + 1.2, cz); if (h >= 120) for (const k of [0, Math.floor(P.length / 2)]) avi.push(P[k][0], g + h + 0.8, P[k][1]); } // (round 88: an aviation light on a tall building's roof, at its corners too on the tallest)
    // (the ring turned so its walls face out: counter-clockwise seen from above in the frame - x east, z south)
    let ar = 0; for (let k = 0; k < P.length; k++) { const a = P[k], bb = P[(k + 1) % P.length]; ar += a[0] * bb[1] - bb[0] * a[1]; } if (ar > 0) P.reverse();
    // (a house's pitched roof: over a four-cornered outline, its ridge along the longer way, the gables' walls up to it)
    const pitch = kind === 3101 && h < 9 && P.length === 4 && Math.abs(ar) < 400;
    for (let k = 0; k < P.length; k++) { const a = P[k], bb = P[(k + 1) % P.length], L = Math.hypot(bb[0] - a[0], bb[1] - a[1]), sh = 0.86 + 0.14 * Math.abs(Math.sin(Math.atan2(bb[0] - a[0], bb[1] - a[1]) + 0.6)), col = wc.clone().multiplyScalar(sh);
      const nb = L < 1.4 ? 0 : Math.max(1, Math.round(L / bay)), wz = nb ? zz : 0, ya = (y0 - g) / sto, yt = (y1 - g) / sto;
      B.quad('bld', [a[0], y0, a[1]], [bb[0], y0, bb[1]], [bb[0], y1, bb[1]], [a[0], y1, a[1]], col, null, [[0, ya, wz], [nb, ya, wz], [nb, yt, wz], [0, yt, wz]], [a[1] - bb[1], 0, bb[0] - a[0]]); }
    if (pitch) { const e = k => Math.hypot(P[(k + 1) % 4][0] - P[k][0], P[(k + 1) % 4][1] - P[k][1]), long0 = e(0) + e(2) >= e(1) + e(3), s0 = long0 ? 1 : 0; // (the short sides: s0 and s0 + 2)
      const mid = k => [(P[k][0] + P[(k + 1) % 4][0]) / 2, (P[k][1] + P[(k + 1) % 4][1]) / 2], sw = (e(s0) + e(s0 + 2)) / 2, rh = clamp(sw * 0.3, 0.8, 2.6), M0 = mid(s0), M1 = mid(s0 + 2);
      const A0 = P[s0], A1 = P[(s0 + 1) % 4], A2 = P[(s0 + 2) % 4], A3 = P[(s0 + 3) % 4], yr = y1 + rh, rcol = rc;
      // (the two slopes, over the long sides; the gables, the walls' colour, over the short ones)
      B.quad('bld', [A1[0], y1, A1[1]], [A2[0], y1, A2[1]], [M1[0], yr, M1[1]], [M0[0], yr, M0[1]], rcol, null, null, UP);
      B.quad('bld', [A3[0], y1, A3[1]], [A0[0], y1, A0[1]], [M0[0], yr, M0[1]], [M1[0], yr, M1[1]], rcol, null, null, UP);
      for (const [p, q2, M] of [[A0, A1, M0], [A2, A3, M1]]) B.tri('bld', [p[0], y1, p[1]], [q2[0], y1, q2[1]], [M[0], yr, M[1]], wc, null, null, [p[1] - q2[1], 0, q2[0] - p[0]]); continue; }
    const tri = THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); for (const f of tri) { const A2 = P[f[0]], B2 = P[f[1]], C2 = P[f[2]]; B.tri('bld', [A2[0], y1, A2[1]], [B2[0], y1, B2[1]], [C2[0], y1, C2[1]], rc, null, null, UP); }
    // (a block's plant room or water tank on its flat roof)
    if (h >= 9 && Math.abs(ar) > 500 && u < 0.6) { let inside = false; for (let a = 0, bb = P.length - 1; a < P.length; bb = a++) if ((P[a][1] > cz) !== (P[bb][1] > cz) && cx < (P[bb][0] - P[a][0]) * (cz - P[a][1]) / (P[bb][1] - P[a][1] || 1e-9) + P[a][0]) inside = !inside;
      if (inside) { const s = clamp(Math.sqrt(Math.abs(ar) / 2) * 0.18, 2.5, 6), hh = 2.2 + u2 * 1.2, hd = Math.atan2(P[1][0] - P[0][0], P[1][1] - P[0][1]); B.box('bld', cx, y1, cz, s, s * (0.7 + 0.5 * u2), hh, hd, Cc.unit); } } }
  B.det = false;
  // (the streets: the course's asphalt laid on the land in stretches of 20 m at most, its lines where a street is wide
  // enough; the railways' ballast and rails)
  const strip = (P, w, lift, fn) => { let s = 0; for (let k = 0; k + 1 < P.length; k++) { const a = P[k], bb = P[k + 1], L = Math.hypot(bb[0] - a[0], bb[1] - a[1]); if (L < 0.2) continue; const m = Math.max(1, Math.ceil(L / 20)), nx = -(bb[1] - a[1]) / L, nz = (bb[0] - a[0]) / L;
      for (let j = 0; j < m; j++) { const f0 = j / m, f1 = (j + 1) / m, p0 = [a[0] + (bb[0] - a[0]) * f0, a[1] + (bb[1] - a[1]) * f0], p1 = [a[0] + (bb[0] - a[0]) * f1, a[1] + (bb[1] - a[1]) * f1], sa = s + L * f0, sb = s + L * f1;
        const mx = (p0[0] + p1[0]) / 2, mz = (p0[1] + p1[1]) / 2; if (inCourse(mx, mz)) continue; const ya = land(p0[0], p0[1]) + lift, yb = land(p1[0], p1[1]) + lift; if (Math.abs(yb - ya) > 0.15 * (sb - sa) + 0.3 || W.inRoad(mx, mz, w / 2, hitL).some(r => Math.abs(r.y - (ya + yb) / 2) < 3)) continue; // (round 88: none laid over a road of the network's at its level; none where the map's land leaps - a street on a structure the land's heights know nothing of)
        fn(p0, p1, ya, yb, nx, nz, sa, sb); } s += L; } };
  const lay = (nm, p0, p1, ya, yb, nx, nz, l0, l1, col, uv) => B.quad(nm, [p0[0] + nx * l0, ya, p0[1] + nz * l0], [p1[0] + nx * l0, yb, p1[1] + nz * l0], [p1[0] + nx * l1, yb, p1[1] + nz * l1], [p0[0] + nx * l1, ya, p0[1] + nz * l1], col, uv, null, UP);
  for (const r of q.rd || []) { if (performance.now() > W.until) yield; const w = Math.min(30, r[0] / 10), P = ring(r, 1);
    strip(P, w, 0.06, (p0, p1, ya, yb, nx, nz, sa, sb) => { lay('street', p0, p1, ya, yb, nx, nz, -w / 2, w / 2, Cc.lineW, [1, sa / 14, 1, sb / 14, 0, sb / 14, 0, sa / 14]);
      // (round 88: the street's lamps every 30 m, by turns either side - both sides on a wide one: each one's glow, 7 m up; and
      // the light of them on the street all along it - the street cut where it is as far from one lamp as from the next, each
      // piece lit by its own lamp, brightest under it, its width across from 2 m in from that side's kerb; the pieces lying on
      // the street's own rise and fall - see w86LandNight)
      if (w >= 4) { for (let u = Math.ceil(sa / 30) * 30; u < sb; u += 30) { const f = (u - sa) / (sb - sa || 1), px = p0[0] + (p1[0] - p0[0]) * f, pz = p0[1] + (p1[1] - p0[1]) * f, py = ya + (yb - ya) * f, sides = w >= 12 ? [1, -1] : [(Math.round(u / 30) % 2) ? 1 : -1];
          for (const sd of sides) lamps.push(px + nx * sd * (w / 2 + 0.4), py + 7, pz + nz * sd * (w / 2 + 0.4)); }
        const cuts = [sa]; for (let m2 = Math.ceil((sa - 15) / 30) * 30 + 15; m2 < sb; m2 += 30) if (m2 > sa + 0.05) cuts.push(m2); cuts.push(sb); const hw = Math.min(w / 2 + 2, 9);
        for (let k = 0; k + 1 < cuts.length; k++) { const s0 = cuts[k], s1 = cuts[k + 1], Lp = Math.round((s0 + s1) / 2 / 30) * 30, f0 = (s0 - sa) / (sb - sa || 1), f1 = (s1 - sa) / (sb - sa || 1), y0 = ya + (yb - ya) * f0 + 0.05, y1 = ya + (yb - ya) * f1 + 0.05, u0 = 0.5 + (s0 - Lp) / 32, u1 = 0.5 + (s1 - Lp) / 32;
          for (const sd of (w >= 12 ? [1, -1] : [(Math.round(Lp / 30) % 2) ? 1 : -1])) { const o = sd * (w / 2 - 2), ax = p0[0] + (p1[0] - p0[0]) * f0 + nx * o, az = p0[1] + (p1[1] - p0[1]) * f0 + nz * o, bx = p0[0] + (p1[0] - p0[0]) * f1 + nx * o, bz = p0[1] + (p1[1] - p0[1]) * f1 + nz * o;
            B.quad('pool', [ax - nx * hw, y0, az - nz * hw], [bx - nx * hw, y1, bz - nz * hw], [bx + nx * hw, y1, bz + nz * hw], [ax + nx * hw, y0, az + nz * hw], Cc.lineW, [u0, 0, u1, 0, u1, 1, u0, 1], null, UP); } } }
      if (w >= 5.5) for (const sd of [1, -1]) lay('flat', p0, p1, ya + 0.012, yb + 0.012, nx, nz, sd * (w / 2 - 0.36), sd * (w / 2 - 0.24), Cc.lineW);
      if (w >= 7) { const per = 10, on = 5; for (let u = Math.floor(sa / per) * per; u < sb; u += per) { const a = Math.max(sa, u), b = Math.min(sb, u + on); if (b <= a) continue; const fa = (a - sa) / (sb - sa), fb = (b - sa) / (sb - sa), q0 = [p0[0] + (p1[0] - p0[0]) * fa, p0[1] + (p1[1] - p0[1]) * fa], q1 = [p0[0] + (p1[0] - p0[0]) * fb, p0[1] + (p1[1] - p0[1]) * fb]; lay('flat', q0, q1, ya + (yb - ya) * fa + 0.012, ya + (yb - ya) * fb + 0.012, nx, nz, -0.06, 0.06, w >= 12 ? Cc.lineY : Cc.lineW); } } }); }
  for (const r of q.rl || []) if (!r[0]) { if (performance.now() > W.until) yield; const P = ring(r, 1); strip(P, 3.6, 0.08, (p0, p1, ya, yb, nx, nz) => { lay('flat', p0, p1, ya, yb, nx, nz, -1.8, 1.8, Cc.rail); for (const l of [-0.57, 0.49]) lay('flat', p0, p1, ya + 0.16, yb + 0.16, nx, nz, l, l + 0.08, Cc.steel); }); }
  for (const w of q.wa || []) { if (performance.now() > W.until) yield; const P = ring(w, 0); if (P.length < 3) continue; let lo = 1e9, cx = 0, cz = 0; for (const p of P) { lo = Math.min(lo, land(p[0], p[1])); cx += p[0]; cz += p[1]; } cx /= P.length; cz /= P.length; if (inCourse(cx, cz)) continue; const y = lo + 0.1;
    const tri = THREE.ShapeUtils.triangulateShape(P.map(p => new THREE.Vector2(p[0], p[1])), []); for (const f of tri) { const A2 = P[f[0]], B2 = P[f[1]], C2 = P[f[2]]; B.tri('water', [A2[0], y, A2[1]], [B2[0], y, B2[1]], [C2[0], y, C2[1]], Cc.wa, null, null, UP); } }
  if (performance.now() > W.until) yield;
  const M = W.materials();
  { const m = B.mesh('ground', M.ground); if (m) { const n = m.geometry.attributes.position.count, A = new Uint8Array(n * 4); for (let k = 0; k < n; k++) { A[k * 4 + 1] = 80; A[k * 4 + 2] = 150; } m.geometry.setAttribute('aGK', new THREE.BufferAttribute(A, 4, true)); m.receiveShadow = true; m.userData.rw = 'w86land'; t.g.add(m);
      // (round 88: the square's aerial photograph - GSI's orthophotos, see tools/photo88.py - laid over it once it has come)
      t.ground = m; } }
  if (performance.now() > W.until) yield;
  { const m = B.mesh('bld', M.bld, { x: 'aWn' }); if (m) { m.receiveShadow = true; m.castShadow = false; m.userData.rw = 'w86land'; t.g.add(m); t.bld = m; } }
  if (performance.now() > W.until) yield;
  // (round 88: its lights after dark - the street lamps' glow and their pools, the tall buildings' red lights)
  t.night = []; const vis = W.glowOn === true;
  if (lamps.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(lamps, 3)); g.computeBoundingSphere(); const p = new THREE.Points(g, M.lampG); p.visible = vis; t.g.add(p); t.night.push(p); }
  if (avi.length) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(avi, 3)); g.computeBoundingSphere(); const p = new THREE.Points(g, M.avi); p.visible = vis; t.g.add(p); t.night.push(p); }
  { const m = B.mesh('pool', M.pool, { col: false }); if (m) { m.visible = vis; m.renderOrder = 3; t.g.add(m); t.night.push(m); } }
  if (performance.now() > W.until) yield;
  for (const [nm, mat] of [['street', M.street], ['flat', M.flat], ['water', M.water]]) { const m = B.mesh(nm, mat, nm === 'street' ? { col: false } : null); if (m) { m.receiveShadow = true; m.userData.rw = 'w86land'; t.g.add(m); } }
  if (t.ground) t.photoN = w88Photo(q.a, q.b, mat => { if (t.g) t.ground.material = mat; }); // (round 88: its ground on its bundle's aerial photograph once that has come - asked for last, so a square left unbuilt holds none)
  W.root.add(t.g); return t;
}
