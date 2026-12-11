// ==== ROUND 90: A COURSE ON THE EARTH ====
// A race on the Earth with friends (the host picks a start and a finish on the Earth's map; the route between them along
// the real roads planned as BeamNG.Earth plans its routes - OSRM on OpenStreetMap, FOSSGIS's server - and every page
// lays it out) is a course as the game's others are: points every STEP m along the route (x, z, y, h, w), its start
// line E90.STARTM m in with the grid behind it, its finish at the route's end. So the run's clock, its progress, the cut
// rule (a shortcut off the route costs its gain), its splits (the checkpoints), its finish, the grid and the race's order
// work as on any course. A cruise's course is the start road round the start: its grid, nothing timed. locate finds a
// place on it (routeInfo); the gates (start, checkpoints, finish), a line along the road ahead and the route on the map
// show it.
const E90 = { STARTM: 50, W: 14, AHEAD: 900, RIB: 0.9, GATE_H: 5.4, MAXKM: 40, MINKM: 0.3,
  OSRM: 'https://routing.openstreetmap.de/routed-car/route/v1/driving/' };
Object.assign(EARTH, {
  // the course on the Earth's stage T from world points W [[x, z], ...] (the anchor's frame); o: { kind 'race' |
  // 'cruise', start (a cruise's start line: the point index), a, b (the start's and finish's names), L (m by road) }
  setCourse(T, W, o) {
    o = o || {}; const P = []; let carry = 0;
    for (let k = 0; k + 1 < W.length; k++) { const ax = W[k][0], az = W[k][1], bx = W[k + 1][0], bz = W[k + 1][1], L = Math.hypot(bx - ax, bz - az); if (L < 1e-6) continue;
      let s = carry; for (; s < L; s += STEP) { const f = s / L; P.push({ x: ax + (bx - ax) * f, z: az + (bz - az) * f }); } carry = s - L; }
    { const e = W[W.length - 1]; P.push({ x: e[0], z: e[1] }); }
    const N = P.length; if (N < 12) throw new Error('short');
    const race = (o.kind || 'race') === 'race'; let y = this.spot ? this.spot.y : 0;
    for (let i = 0; i < N; i++) { const a = P[Math.max(0, i - 2)], b = P[Math.min(N - 1, i + 2)], p = P[i]; p.h = Math.atan2(b.x - a.x, b.z - a.z); p.w = E90.W; p.surf = 'tarmac'; p.i = i;
      const g = this.surf(p.x, p.z, y + 1.5); if (this.sk > 0 || this.gz > 0) y = g; p.y = y; }
    const st = race ? clamp(Math.round(E90.STARTM / STEP), 4, Math.floor(N / 3)) : clamp(o.start | 0, 2, N - 3), fin = race ? Math.max(st + 4, N - 1 - 10) : N - 1;
    // (the grid's points at the road's own width, so a car two abreast stays on it)
    for (let i = Math.max(0, st - 40); i <= Math.min(N - 1, st + 4); i++) { const hw = this.roadHalf(P[i].x, P[i].z, P[i].y); if (hw) P[i].w = Math.max(3.2, 2 * hw); }
    const route = { kind: race ? 'race' : 'cruise', a: o.a || '', b: o.b || '', L: o.L || (fin - st) * STEP, grid: this.courseGrid(P), cps: [], gates: null, rib: null, ribT: 0, gateT: 0 };
    if (race) { const span = fin - st, n = clamp(Math.round(span * STEP / 2500), 2, 4); for (let k = 1; k <= n; k++) route.cps.push(st + Math.round(span * k / (n + 1))); } // (the checkpoints: the splits startRun makes, at the same points)
    this.courseDrop(); Object.assign(T, { pts: P, startIdx: st, finishIdx: fin, stopIdx: N - 1, length: (fin - st) * STEP, notes: [], loop: false, route });
    try { drawMapCache(T); } catch (e) { }
    return T;
  },
  // (the route's points in cells of 64 m, for finding a place on it from anywhere)
  courseGrid(P) { const M = new Map(); for (let i = 0; i < P.length; i++) { const k = (Math.floor(P[i].x / 64) + 32768) * 65536 + Math.floor(P[i].z / 64) + 32768; let L = M.get(k); if (!L) M.set(k, L = []); L.push(i); } return M; },
  // (half the width of the road under a point at about height y, or 0)
  roadHalf(x, z, y) { this.surf(x, z, y + 1.5); const t = this.st, R = t && t.roads && this.sri < 4095 ? t.roads[this.sri] : null; return R && R.hw ? R.hw : 0; },
  // a place on the course (as locate gives it on any course): the nearest of its points round the hint, or - off it, or
  // with no hint to go by - of its points round the place, not far behind the hint nor too far ahead (a cut's way back)
  routeInfo(x, z, hint) {
    const T = G.T, P = T.pts, N = P.length, h0 = hint | 0; let best = clamp(h0, 0, N - 1), bd = Infinity;
    for (let i = Math.max(0, best - 40), e = Math.min(N - 1, best + 40); i <= e; i++) { const dx = P[i].x - x, dz = P[i].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } }
    const hw = P[best].w / 2 + 1;
    if (bd > hw * hw) { const M = T.route.grid, cx = Math.floor(x / 64), cz = Math.floor(z / 64);
      for (let a = cx - 1; a <= cx + 1; a++) for (let b = cz - 1; b <= cz + 1; b++) { const L = M.get((a + 32768) * 65536 + b + 32768); if (!L) continue;
        for (const i of L) { if (h0 > 0 && (i < h0 - 150 || i > h0 + 700)) continue; const dx = P[i].x - x, dz = P[i].z - z, d = dx * dx + dz * dz; if (d < bd) { bd = d; best = i; } } } }
    let res = null;
    for (const s of [best - 1, best]) { if (s < 0 || s + 1 >= N) continue; const A = P[s], B = P[s + 1], ex = B.x - A.x, ez = B.z - A.z, L2 = ex * ex + ez * ez || 1e-9, t = ((x - A.x) * ex + (z - A.z) * ez) / L2, tc = clamp(t, 0, 1), px = A.x + ex * tc, pz = A.z + ez * tc, key = (t < -1e-7 || t > 1 + 1e-7 ? 1e12 : 0) + Math.hypot(x - px, z - pz);
      if (!res || key < res.key) res = { s, t: tc, px, pz, key }; }
    if (!res) { const s = Math.min(Math.max(0, best), N - 2); res = { s, t: 0, px: P[s].x, pz: P[s].z }; }
    const A = P[res.s], B = P[res.s + 1], h = A.h + wrapAngle(B.h - A.h) * res.t, lx = Math.cos(h), lz = -Math.sin(h), lat = (x - res.px) * lx + (z - res.pz) * lz, dist = (res.s + res.t) * STEP, i = res.t < 0.5 ? res.s : res.s + 1;
    return { i, ri: i, s: res.s, t: res.t, h, lat, lx, lz, y: A.y + (B.y - A.y) * res.t, w: A.w + (B.w - A.w) * res.t, grade: 0, dist, rd: dist, wall: false, nb: false, rail: false, surf: 'tarmac', fi: 0, L: 0 };
  },
  // (m by the route from the car to the finish)
  raceLeft() { const T = G.T, c = G.car; if (!T || !T.route || !c) return null; return Math.max(0, (T.finishIdx - Math.max(G.prog || 0, T.startIdx)) * STEP); },
  // a cruise's course: the start road round the start, followed on along the roads that carry straight on, 160 m each way
  cruiseRoad() {
    const sp = this.spot; if (!sp) return null; const Wp = (t, R, k) => [t.px + R.x[k] / t.isc, t.pz + R.z[k] / t.isc], all = [];
    for (const t of this.tiles.values()) if (t.st === 2 && t.roads) for (const R of t.roads) if (R.hw >= 1.6) all.push([t, R]);
    let best = null;
    for (const [t, R] of all) for (let k = 0; k + 1 < R.x.length; k++) { if (R.kd[k]) continue; const [ax, az] = Wp(t, R, k), [bx, bz] = Wp(t, R, k + 1), ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, f = clamp(((sp.x - ax) * ex + (sp.z - az) * ez) / L2, 0, 1), px = ax + ex * f, pz = az + ez * f, d = Math.hypot(px - sp.x, pz - sp.z);
      if (!best || d < best.d) best = { t, R, k, d, px, pz, h: Math.atan2(ex, ez) }; }
    if (!best || best.d > 12) return null;
    const walk = (k0, dir, len) => { const out = []; let cur = { t: best.t, R: best.R, k: k0, dir }, last = [best.px, best.pz], head = best.h + (dir > 0 ? 0 : Math.PI), acc = 0, guard = 0;
      while (acc < len && guard++ < 3000) {
        if (cur.k < 0 || cur.k >= cur.R.x.length) { const e = cur.dir > 0 ? cur.R.x.length - 1 : 0, [ex, ez] = Wp(cur.t, cur.R, e); let nb = null;
          for (const [t2, Q] of all) { if (Q === cur.R) continue; for (const [q0, d2] of [[0, 1], [Q.x.length - 1, -1]]) { const [qx, qz] = Wp(t2, Q, q0); if (Math.hypot(qx - ex, qz - ez) > 3 || Math.abs(Q.h[q0] - cur.R.h[e]) > 2.5 || Q.kd[d2 > 0 ? q0 : q0 - 1]) continue;
            const [nx, nz] = Wp(t2, Q, q0 + d2), a = Math.abs(wrapAngle(Math.atan2(nx - qx, nz - qz) - head)); if (a > 1.0) continue; if (!nb || a < nb.a) nb = { t: t2, R: Q, k: q0 + d2, dir: d2, a }; } }
          if (!nb) break; cur = nb; continue; }
        const p = Wp(cur.t, cur.R, cur.k), d = Math.hypot(p[0] - last[0], p[1] - last[1]); if (d > 0.05) { head = Math.atan2(p[0] - last[0], p[1] - last[1]); acc += d; out.push(p); last = p; } cur.k += cur.dir; }
      return out; };
    // (forward the way the spot faces)
    const same = Math.abs(wrapAngle(best.h - sp.h)) < Math.PI / 2, fwd = walk(same ? best.k + 1 : best.k, same ? 1 : -1, 160), back = walk(same ? best.k : best.k + 1, same ? -1 : 1, 160).reverse();
    const W = [...back, [best.px, best.pz], ...fwd]; let bl = 0; for (let k = 0; k + 1 < back.length + 1; k++) bl += Math.hypot(W[k + 1][0] - W[k][0], W[k + 1][1] - W[k][1]);
    return { W, start: Math.round(bl / STEP) };
  },
  // ---- the course drawn: its gates (made once, their feet put on the land again as it is built finely round them),
  // the line along the road ahead of the car (a race's), the route on the map ----
  courseDrop() { const T = this.T, R = T && T.route; if (R) { for (const g of [R.gates, R.rib]) if (g) { if (g.parent) g.parent.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } R.gates = null; R.rib = null; } },
  courseTick(dt) {
    const T = this.T, R = T.route, c = G.car; if (!R || !c) return; R.gateT -= dt; R.ribT -= dt;
    if (R.gateT <= 0) { R.gateT = 2; const near = i => Math.hypot(T.pts[i].x - c.x, T.pts[i].z - c.z) < 1600, list = [];
      if (R.kind === 'race') { list.push([T.startIdx, 'START', '#1d9a4a']); R.cps.forEach((i, k) => list.push([i, 'CHECKPOINT ' + (k + 1), '#d99a00'])); list.push([T.finishIdx, 'FINISH', 'chk']); }
      const key = list.filter(e => near(e[0])).map(e => e[0]).join(',') + '|' + (this.gen || 0);
      if (key !== R.gateKey) { R.gateKey = key; if (R.gates) { this.root.remove(R.gates); R.gates.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } const g = new THREE.Group(); for (const e of list) if (near(e[0])) g.add(this.gate(e[0], e[1], e[2])); R.gates = g; this.root.add(g); } }
    if (R.kind === 'race' && R.ribT <= 0) { R.ribT = 0.4; this.ribbon(); }
  },
  gateTex(label, col) {
    const k = label + col; this.gateTx = this.gateTx || new Map(); let tx = this.gateTx.get(k); if (tx) return tx;
    const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64; const g = cv.getContext('2d');
    if (col === 'chk') { for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { g.fillStyle = (i + j) % 2 ? '#111' : '#f2f2f2'; g.fillRect(i * 16, j * 16, 16, 16); } g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(150, 8, 212, 48); }
    else { g.fillStyle = col; g.fillRect(0, 0, 512, 64); g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(0, 0, 512, 4); g.fillRect(0, 60, 512, 4); }
    g.fillStyle = '#fff'; g.font = 'bold 40px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 256, 34);
    tx = new THREE.CanvasTexture(cv); tx.anisotropy = 4; this.gateTx.set(k, tx); return tx;
  },
  // (a gate over the road at point i: two posts outside its edges, a banner across between them facing both ways, a line
  // across the road)
  gate(i, label, col) {
    const P = this.T.pts, p = P[i], hw = this.roadHalf(p.x, p.z, p.y) || 4, span = hw + 1.4, rx = Math.cos(p.h), rz = -Math.sin(p.h), H = E90.GATE_H, y = this.surf(p.x, p.z, p.y + 1.5), g = new THREE.Group();
    const pm = this.gatePost || (this.gatePost = new THREE.MeshLambertMaterial({ color: '#e6e6e6' })), post = new THREE.CylinderGeometry(0.13, 0.17, H, 10);
    for (const sd of [-1, 1]) { const px = p.x + rx * span * sd, pz = p.z + rz * span * sd, py = Math.min(y + 1, this.surf(px, pz, y + 1.5)), m = new THREE.Mesh(post, pm); m.position.set(px, py + H / 2, pz); m.castShadow = true; g.add(m); }
    const tex = this.gateTex(label, col), bm = new THREE.MeshBasicMaterial({ map: tex, side: THREE.FrontSide, fog: true });
    for (const turn of [0, Math.PI]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(span * 2, Math.max(0.9, span * 2 / 8)), bm); b.position.set(p.x, y + H - 0.6, p.z); b.rotation.y = p.h + turn + Math.PI; g.add(b); }
    // (the line across the road: white, a finish's chequered)
    const lc = document.createElement('canvas'); lc.width = 64; lc.height = 8; const lg = lc.getContext('2d'); for (let a = 0; a < 16; a++) for (let b = 0; b < 2; b++) { lg.fillStyle = col === 'chk' ? ((a + b) % 2 ? '#111' : '#f4f4f4') : '#f4f4f4'; lg.fillRect(a * 4, b * 4, 4, 4); }
    const lt = new THREE.CanvasTexture(lc); lt.wrapS = THREE.RepeatWrapping; lt.repeat.set(Math.max(1, Math.round(hw * 2 / 3)), 1);
    const ln = new THREE.Mesh(new THREE.PlaneGeometry(hw * 2, 0.6), new THREE.MeshBasicMaterial({ map: lt, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); ln.rotation.set(-Math.PI / 2, p.h, 0, 'YXZ'); ln.position.set(p.x, y + 0.05, p.z); ln.renderOrder = 3; g.add(ln);
    return g;
  },
  // (the line along the route ahead of the car: chevrons on the road, 0.9 m wide, to 900 m on; its heights the roads'
  // as the car meets them - on a bridge's deck, in a tunnel - found on from the car's own)
  ribbon() {
    const T = this.T, P = T.pts, R = T.route, c = G.car; if (G.finished || G.state === 'menu') { if (R.rib) R.rib.visible = false; return; }
    const i0 = clamp(Math.max(G.prog || 0, (c.hint | 0) - 2), 0, P.length - 2), n = Math.min(P.length - 1 - i0, Math.round(E90.AHEAD / STEP)); if (n < 2) { if (R.rib) R.rib.visible = false; return; }
    const pos = new Float32Array((n + 1) * 6), uv = new Float32Array((n + 1) * 4), idx = []; let y = (c.yb != null ? c.yb : c.y) || P[i0].y;
    for (let k = 0; k <= n; k++) { const p = P[i0 + k], rx = Math.cos(p.h) * E90.RIB / 2, rz = -Math.sin(p.h) * E90.RIB / 2, g = this.surf(p.x, p.z, y + 1.2); if (this.sk > 0 || this.gz > 0) y = g; const yy = y + 0.07;
      pos.set([p.x - rx, yy, p.z - rz, p.x + rx, yy, p.z + rz], k * 6); const v = (i0 + k) * STEP / 4; uv.set([0, v, 1, v], k * 4); if (k) { const a = (k - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    if (!R.rib) { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 64; const g2 = cv.getContext('2d'); g2.strokeStyle = '#ffffff'; g2.lineWidth = 9; g2.lineCap = 'round'; g2.beginPath(); g2.moveTo(10, 46); g2.lineTo(32, 18); g2.lineTo(54, 46); g2.stroke();
      const tx = new THREE.CanvasTexture(cv); tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 4;
      R.rib = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ map: tx, color: '#39d3ff', transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, fog: true })); R.rib.renderOrder = 4; R.rib.frustumCulled = false; this.root.add(R.rib); }
    const geo = R.rib.geometry; geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeBoundingSphere(); R.rib.visible = true;
  },
  // (on the map: the route round the car, ahead of it brighter; its gates as dots)
  routeMap(g, c, sc, ox, oy) {
    const T = G.T, P = T.pts, R = T.route; if (!R || R.kind !== 'race') return; const at = (x, z) => [ox + (x - c.x) * sc, oy + (z - c.z) * sc], i0 = clamp(Math.max(G.prog || 0, (c.hint | 0) - 2), 0, P.length - 1), r = 700;
    g.lineWidth = 4; for (const [a, b, col] of [[0, i0, 'rgba(57,211,255,.35)'], [i0, P.length - 1, 'rgba(57,211,255,.95)']]) { g.strokeStyle = col; g.beginPath(); let on = false;
      for (let i = a; i <= b; i += 3) { const p = P[i]; if (Math.abs(p.x - c.x) > r || Math.abs(p.z - c.z) > r) { on = false; continue; } const [x, y] = at(p.x, p.z); if (on) g.lineTo(x, y); else g.moveTo(x, y); on = true; } g.stroke(); }
    for (const [i, col] of [[T.startIdx, '#1d9a4a'], ...R.cps.map(i => [i, '#d99a00']), [T.finishIdx, '#f2f2f2']]) { const p = P[i]; if (Math.abs(p.x - c.x) > r || Math.abs(p.z - c.z) > r) continue; const [x, y] = at(p.x, p.z); g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 4.5, 0, 7); g.fill(); g.stroke(); }
  }
});

// ---- a route along the real roads between two places (OSRM on OpenStreetMap: FOSSGIS's server, one request, as
// BeamNG.Earth's GPS asks it) - its line simplified to within 1.5 m and its points to a millionth of a degree ----
async function e90Route(a, b) {
  const u = `${E90.OSRM}${a[1].toFixed(6)},${a[0].toFixed(6)};${b[1].toFixed(6)},${b[0].toFixed(6)}?overview=full&geometries=geojson`;
  const r = await fetch(u, { mode: 'cors', credentials: 'omit' }); if (!r.ok) throw new Error('route'); const J = await r.json();
  if (J.code !== 'Ok' || !J.routes || !J.routes[0] || !J.routes[0].geometry) throw new Error('noroute');
  const R = J.routes[0], C = R.geometry.coordinates.map(q => [q[1], q[0]]), la0 = C[0][0], k = Math.cos(la0 * Math.PI / 180) * 111320, M = C.map(([la, lo]) => [lo * k, la * 110540]);
  const keep = new Uint8Array(C.length); keep[0] = keep[C.length - 1] = 1;
  const dp = (i, j) => { let w = -1, wd = 1.5; const [ax, ay] = M[i], [bx, by] = M[j], ex = bx - ax, ey = by - ay, L = Math.hypot(ex, ey) || 1e-9;
    for (let q = i + 1; q < j; q++) { const d = Math.abs((M[q][0] - ax) * ey - (M[q][1] - ay) * ex) / L; if (d > wd) { wd = d; w = q; } } if (w > 0) { keep[w] = 1; dp(i, w); dp(w, j); } };
  if (C.length > 2) dp(0, C.length - 1);
  const ll = C.filter((_, i) => keep[i]).map(([la, lo]) => [Math.round(la * 1e6) / 1e6, Math.round(lo * 1e6) / 1e6]);
  const nm = w => (w && typeof w.name === 'string' ? w.name : '').slice(0, 40);
  return { ll, L: R.distance, a: nm(J.waypoints && J.waypoints[0]), b: nm(J.waypoints && J.waypoints[1]) };
}

// ---- the Earth's map, picking for Race Friends: a start, then (a race) a finish, the route planned between them and
// shown; or (a cruise) the start alone. done(spec) with { mode, a: [lat, lon, name], b, route } ----
Object.assign(E89UI, {
  pickFor(o) {
    this.build(); this.mp = { mode: o.mode === 'race' ? 'race' : 'cruise', done: o.done, a: null, b: null, route: null, at: 'a', busy: false };
    this.pin = null; this.open(); this.mpShow(); },
  mpOff() { this.mp = null; const d = this.el; if (d) { d.classList.remove('mpPick'); const re = d.querySelector('#emRe'); if (re) re.hidden = true; const b = d.querySelector('#emDrive'); if (b) b.textContent = 'Drive here'; const h = d.querySelector('.emHead'); if (h && h.dataset.t) h.innerHTML = h.dataset.t; } },
  mpShow() {
    const M = this.mp, d = this.el; if (!M || !d) return; d.classList.add('mpPick'); const h = d.querySelector('.emHead'); if (!h.dataset.t) h.dataset.t = h.innerHTML;
    h.innerHTML = M.mode === 'race' ? '<b>Race Friends on the Earth</b> · tap the start, then the finish: the route is planned along the real roads (OSRM, © OpenStreetMap contributors), with checkpoints; first across the finish wins.' : '<b>Race Friends on the Earth</b> · tap where everyone starts: a cruise, untimed, anywhere together.';
    let re = d.querySelector('#emRe'); if (!re) { re = document.createElement('button'); re.id = 'emRe'; re.type = 'button'; re.className = 'ghostbtn'; re.textContent = 'Pick the start again'; re.addEventListener('click', () => { const N = this.mp; if (!N || N.busy) return; N.a = N.b = N.route = null; N.at = 'a'; N.err = ''; this.pin = null; this.mpLast = null; this.mpShow(); }); d.querySelector('#emDrive').after(re); }
    re.hidden = !(M.mode === 'race' && M.a);
    const b = d.querySelector('#emDrive'); b.textContent = M.mode === 'race' ? (M.route ? `Race this route (${(M.route.L / 1000).toFixed(1)} km)` : 'Race this route') : 'Cruise from here';
    b.disabled = M.busy || (M.mode === 'race' ? !M.route : !M.a);
    this.say(M.busy ? 'Planning the route along the roads…' : M.mode === 'race' ? (!M.a ? 'Tap the start on the map, find a place, or pick one below.' : !M.b ? 'Now tap the finish.' : M.route ? `${M.route.a || 'Start'} → ${M.route.b || 'Finish'}: ${(M.route.L / 1000).toFixed(1)} km by road. Tap again for another finish.` : M.err || '') : (!M.a ? 'Tap where everyone starts, find a place, or pick one below.' : 'Everyone starts on the road nearest the pin.'));
    this.draw(); },
  // (a place the map or the list gives, as the next one wanted: the start, else the finish)
  async mpPut(la, lo, nm) {
    const M = this.mp; if (!M || M.busy) return;
    if (M.mode === 'cruise' || M.at === 'a') { M.a = [la, lo, nm || '']; M.b = null; M.route = null; M.err = ''; M.at = M.mode === 'race' ? 'b' : 'a'; this.pin = [la, lo, nm || '']; this.mpShow(); return; }
    M.b = [la, lo, nm || '']; M.route = null; M.err = ''; M.busy = true; this.mpShow();
    try { const R = await e90Route(M.a, M.b), km = R.L / 1000; if (km > E90.MAXKM) throw new Error('long'); if (km < E90.MINKM) throw new Error('shortroute'); if (this.mp === M) M.route = R; }
    catch (e) { const m = e && e.message; if (this.mp === M) { M.err = m === 'long' ? `That route is longer than ${E90.MAXKM} km: tap a nearer finish.` : m === 'shortroute' ? 'Start and finish are too close: tap a finish further along the roads.' : m === 'noroute' ? 'No route along the roads between them: tap another finish.' : 'The route could not be planned just now (the routing server out of reach): try again in a moment.'; M.b = null; } }
    finally { if (this.mp === M) { M.busy = false; this.mpShow(); } } },
  mpGo() { const M = this.mp; if (!M) return; const spec = { mode: M.mode, a: M.a, b: M.b, route: M.route }; const done = M.done; this.close(); this.mpOff(); if (done) done(spec); }
});
// (the map's taps, its places and its search results go to the pick while one is open; the button to the pick's end;
// closing ends the pick; the pick's marks and route drawn over the map)
{ const U = E89UI, draw0 = U.draw, go0 = U.go, close0 = U.close, mark0 = U.mark;
  U.mark = function () { if (this.mp) { this.mpShow(); for (const x of this.el.querySelectorAll('#emPlaces button')) x.setAttribute('aria-pressed', 'false'); if (this.pin && this.pin !== this.mpLast) { this.mpLast = this.pin; const M = this.mp, p = this.pin; if (!(M.a && M.a[0] === p[0] && M.a[1] === p[1]) && !(M.b && M.b[0] === p[0] && M.b[1] === p[1])) this.mpPut(p[0], p[1], p[2]); } return; } return mark0.call(this); };
  U.go = function (lat, lon, name) { if (this.mp) return this.mpGo(); return go0.call(this, lat, lon, name); };
  U.close = function () { close0.call(this); if (this.mp && !this.mpClosing) { this.mpOff(); } };
  U.draw = function () { const p0 = this.pin; if (this.mp) this.pin = null; draw0.call(this); this.pin = p0; const M = this.mp; if (!M || !this.cv || EARTH.packed()) return; const g = this.g, W = this.cv.clientWidth, H = this.cv.clientHeight, z = this.z, x0 = this.cx - W / 2, y0 = this.cy - H / 2, at = (la, lo) => { const [x, y] = this.px(la, lo, z); return [x - x0, y - y0]; };
    if (M.route) { g.lineCap = 'round'; g.lineJoin = 'round'; for (const [w, col] of [[7, 'rgba(0,0,0,.55)'], [4, '#39d3ff']]) { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); M.route.ll.forEach(([la, lo], i) => { const [x, y] = at(la, lo); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke(); } }
    for (const [P, lab, col] of [[M.a, 'S', '#1d9a4a'], [M.b, 'F', '#f2f2f2']]) { if (!P) continue; const [x, y] = at(P[0], P[1]); g.fillStyle = col; g.strokeStyle = '#111'; g.lineWidth = 2; g.beginPath(); g.arc(x, y - 16, 11, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.moveTo(x - 5, y - 7); g.lineTo(x, y); g.lineTo(x + 5, y - 7); g.fill(); g.fillStyle = col === '#f2f2f2' ? '#111' : '#fff'; g.font = 'bold 12px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(lab, x, y - 16); } };
}
// (the racing line and its moves are a course's own, from its plan and pace: none on the Earth - its road is the map's)
{ const u0 = RaceLine.update; RaceLine.update = function (c, T) { if (T && T.earth) return this.hide(); return u0.call(this, c, T); };
  const m0 = Moves.update; Moves.update = function (c, T, dt) { if (T && T.earth) return this.stop(); return m0.call(this, c, T, dt); }; }
