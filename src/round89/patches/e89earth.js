// ==== ROUND 89: THE EARTH ====
// Free roam over the whole Earth at 1:1, as BeamNG.Earth drives it: pick any place on the world's map (or find it by
// name) and drive from the nearest road, untimed, anywhere, the land streamed round the car as it goes - no stage to
// load, no loading screens after the first. The data are the open world's (each credited on the Earth's map and in the
// game's credits): Overture Maps' roads, buildings, water and land cover (ODbL, from OpenStreetMap and others), the land's
// heights from Mapterhorn (lidar where a country has it) and AWS Terrain Tiles, its colour from space from Sentinel-2
// cloudless 2016 by EOX (CC BY 4.0). The fetching and building is done by the Earth's worker (sr86earthw: see e89w.js);
// here the pieces are placed, drawn, driven on and dropped.
//
// The frame: x east, z south, y up, in metres. A place of the Web Mercator grid (MX, MY: the grid's metres) is at
// x = X0 + (MX - AX) k, z = Z0 + (AY - MY) k, k the cosine of the anchor's latitude (AX, AY), so distances near the
// anchor are true. As the car goes on the anchor is set again under it (every 2.5 km): the car stays where it is and
// everything else is scaled about it by the new k (a part in a few thousand), so the frame is 1:1 wherever the car is.
// Each piece is built in its own frame (its tile's north-west corner, the build's k) and placed by its mesh's position
// and scale; the physics looks into each piece's own frame the same way.
const E89 = { RE: 6378137, ZD: 14, ZN: 17, budget: 4, near: { high: 1500, medium: 1200, low: 900, vlow: 700 }, split: { high: 1.8, medium: 1.55, low: 1.3, vlow: 1.15 }, rebase: 2500, far: { high: 32000, medium: 22000, low: 14000, vlow: 9000 } };
E89.HALF = Math.PI * E89.RE; E89.CIRC = 2 * E89.HALF;
const e89Tsz = z => E89.CIRC / Math.pow(2, z);
const e89Lat = my => (2 * Math.atan(Math.exp(my / E89.RE)) - Math.PI / 2) / D2R;
const e89Merc = (lat, lon) => [lon * D2R * E89.RE, E89.RE * Math.log(Math.tan(Math.PI / 4 + clamp(lat, -85, 85) * D2R / 2))];
const e89NKey = (z, x, y) => (z * 262144 + x) * 262144 + y;
// (the places the Earth's map offers, to start from; and in the artifact - which cannot reach the map's servers - the
// places packed with the game, the only ones it can drive)
const E89_PLACES = [
  { id: 'tokyo', name: 'Tokyo: Sangenjaya, under the Shuto', lat: 35.6436, lon: 139.6703, pack: 'tokyo' },
  { id: 'alps', name: 'Swiss Alps: Gletsch, the Grimsel and the Furka', lat: 46.5627, lon: 8.3604, pack: 'alps' },
  { id: 'turini', name: 'Col de Turini, Monte Carlo rally', lat: 43.9778, lon: 7.3906, pack: 'turini' },
  { id: 'nurb', name: 'Nürburg and the Eifel', lat: 50.3352, lon: 6.9475 },
  { id: 'sf', name: 'San Francisco', lat: 37.7952, lon: -122.4028 },
  { id: 'seoul', name: 'Seoul: Namsan', lat: 37.5512, lon: 126.9882 }
];
const EARTH = {
  on: false, T: null, A: null, root: null, W: [], jobs: new Map(), jobN: 0, done: [], nodes: new Map(), tiles: new Map(), imgs: new Map(), mats: null, qT: 0, until: 0,
  spot: null, ready: false, wantAt: null, lastN: null, lastT: null, place: null, err: null, rebaseN: 0, packs: null, stats: { nodes: 0, tiles: 0, built: 0, ms: 0 },
  // ---- the workers: from the page's own copy of e89w.js (see sr86earthw) ----
  workers() {
    if (this.W.length) return this.W;
    const tag = document.getElementById('sr86earthw'); if (!tag || typeof Worker === 'undefined') throw new Error('noworker');
    const url = URL.createObjectURL(new Blob([tag.textContent], { type: 'text/javascript' })), n = clamp((navigator.hardwareConcurrency || 2) - 1, 1, 2);
    for (let k = 0; k < n; k++) { const w = new Worker(url); w.busy = 0; w.onmessage = e => this.msg(w, e.data); w.onerror = e => { if (e.preventDefault) e.preventDefault(); console.warn('earth worker', e.message); }; w.postMessage({ k: 'init', cfg: { pack: this.packed() ? 1 : 0 } }); this.W.push(w); }
    return this.W;
  },
  // (the artifact's page: no map servers within reach, only the packed places)
  packed() { return typeof rwOffline === 'function' && rwOffline(); },
  send(msg, cb, route) { const W = this.workers(), id = ++this.jobN, w = W[Math.abs(route | 0) % W.length]; msg.id = id; w.busy++; this.jobs.set(id, { w, cb, t0: performance.now() }); w.postMessage(msg); return id; },
  cancel(id) { const J = this.jobs.get(id); if (!J) return; this.jobs.delete(id); J.w.busy--; J.w.postMessage({ k: 'cancel', id }); },
  msg(w, m) {
    if (!m) return;
    if (m.k === 'decode') { this.decode(w, m); return; }
    if (m.k === 'pack') { this.packGet(w, m); return; }
    const J = this.jobs.get(m.id); if (!J) return; this.jobs.delete(m.id); w.busy--;
    if (m.k === 'err') { try { J.cb(null, m.msg); } catch (e) { console.warn(e); } return; }
    if (m.k === 'spot') { J.cb(m); return; } // (an answer, not a piece to build: at once)
    this.done.push([J.cb, m]);
  },
  // (a picture the worker cannot decode itself: decoded here, its pixels handed back)
  async decode(w, m) {
    try { const bmp = await createImageBitmap(new Blob([m.buf], { type: m.type }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height; const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(bmp, 0, 0); const d = g.getImageData(0, 0, cv.width, cv.height); w.postMessage({ k: 'decoded', id: m.id, w: d.width, h: d.height, data: d.data }, [d.data.buffer]); }
    catch (e) { w.postMessage({ k: 'decoded', id: m.id, err: String(e) }); }
  },
  // ---- the frame ----
  anchor(MX, MY, X0, Z0) { this.A = { AX: MX, AY: MY, X0: X0 || 0, Z0: Z0 || 0, k: Math.cos(e89Lat(MY) * D2R) }; },
  w2m(x, z) { const A = this.A; return [A.AX + (x - A.X0) / A.k, A.AY - (z - A.Z0) / A.k]; },
  m2w(MX, MY) { const A = this.A; return [A.X0 + (MX - A.AX) * A.k, A.Z0 + (A.AY - MY) * A.k]; },
  latLon(x, z) { const [MX, MY] = this.w2m(x, z); return [e89Lat(MY), MX / E89.RE / D2R]; },
  // (a piece put in place: its frame's corner where the anchor has it, scaled from the build's k to the anchor's)
  put(o) { const [x, z] = this.m2w(o.MX0, o.MY0), s = this.A.k / o.kB; o.px = x; o.pz = z; o.isc = 1 / s; if (o.g) { o.g.position.set(x, 0, z); o.g.scale.set(s, 1, s); o.g.updateMatrix(); o.g.updateMatrixWorld(true); } },
  // the anchor set again under the car (the car where it is, the rest scaled about it a part in a few thousand)
  rebase(c) {
    const [MX, MY] = this.w2m(c.x, c.z); this.anchor(MX, MY, c.x, c.z); this.rebaseN++;
    for (const n of this.nodes.values()) if (n.st === 2) this.put(n); for (const t of this.tiles.values()) if (t.st === 2 || t.g) this.put(t);
    this.lastN = null; this.lastT = null;
  },
  // ---- the stage: a host stage of the game's (its course, far from nothing the car will meet, never drawn) made the
  // Earth's: its own land, roads and things none - the Earth's instead (see the hooks in r89.py) ----
  host() {
    if (!this.hostT) { const T = generateStage('earth-89', { type: 'fast' }); this.hostT = T; }
    return this.hostT;
  },
  makeStage(lat, lon, name) {
    const H = this.host(), T = Object.assign(Object.create(Object.getPrototypeOf(H)), H);
    Object.assign(T, { earth: { lat, lon, name: name || '' }, seed: 'Earth', label: name || 'The Earth', real: null, terrain: null, side: null, props: [], colliders: [], colAt: [], boxes: [], boxAt: null, feats: [], wcs: [], spurs: [], marks: [], notes: [], iceN: 0, rwTun: null, landmarks: null, pitL: null, sss: null, loop: false, rwLoopM: 0, ali: null, rwShare: null, _bars: null, _barQs: null, _rings: [], _ringsN: 0, xs: null, stones: [], decor: {} });
    T.land = Object.assign({}, H.land || {}, { sea: null }); T.grid = { query() { } }; T.surface = 'tarmac'; T.cond0 = null; T.rallyCond = null;
    // (the place's own sun, clock and season: its region's, at its latitude and longitude - see rwRegion)
    try { const look = rw70Look({ o: [lat, lon], ways: [], r: { x: [], z: [], w: [], a: 0, b: 0 } }, false); const B = REGIONS[look] || REGIONS.lanes; T.rwRg = Object.assign({}, B, { lat, lon, alt: B.alt, tz: rwClockOff(lat, lon, B.day) - lon / 15, real: 1, month: B.month }); T.look0 = look;
      for (const sf in STAGE_TYPES) { const t = STAGE_TYPES[sf].find(q => q.id === look); if (t) { T.type = { id: t.id, name: t.name }; T.bio = t; break; } } } catch (e) { }
    return T;
  },
  // (buildStage for the Earth's stage: the stage's own things none; its look, its light; the Earth's root in the scene)
  buildStage(T) {
    if (W86.on) W86.drop(); Duel.drop(); gameState().rxScreen = null; if (stageGroup) { scene.remove(stageGroup); disposeGroup(stageGroup); }
    for (const s of CarShade.L) { s.T = null; s.info = null; s.hint = null; s.q = { wi: {}, x: 0, z: 0 }; s.sc = { a: -1, b: 0, c: 0, S: null }; }
    for (const P of stagePools) InstPool.dispose(P); stageGroup = new THREE.Group(); scene.add(stageGroup); stageChunks = []; stagePools = [];
    const E = T.look = lookOf(T); stageLook(E); terrainFn = (x, z) => ({ h: this.top(x, z), np: 1, nd: 0 }); try { Env.stage(T, E, null); } catch (e) { }
    gameState().road = null; T.decor = {}; T.landmarks = { built: 0 }; try { Props.build(stageGroup, T, []); } catch (e) { } try { buildCrowd(gameState(), [], T); } catch (e) { } try { Tape.set(T, [], null); } catch (e) { }
    if (!this.root || this.root.parent !== scene) { this.root = new THREE.Group(); this.root.name = 'earth'; scene.add(this.root); }
    drawMapCache(T);
  },
  // ---- starting: the place's nearest road found, the land and the roads round it built, then the run ----
  async start(lat, lon, name, prog, opt) {
    this.drop(); this.err = null; this.noRebase = !!(opt && opt.mp); /* (round 90: in a race with friends the frame stays the start's on every page, so each page's cars are where the others' are) */ this.place = { lat, lon, name: name || '' }; const [MX, MY] = e89Merc(lat, lon); this.anchor(MX, MY, 0, 0);
    this.workers(); const T = this.makeStage(lat, lon, name); this.T = T; this.on = true; G.T = T; this.buildStage(T); G.fly = 0; if (Skids.geo) Skids.clear(); setConditions();
    // (the road to start on)
    prog && prog(0.05, 'Finding a road');
    const sp = await new Promise(res => this.send({ k: 'spot', mx: MX, my: MY, kB: this.A.k }, (r, err) => res(r || { ok: false, err }), 0));
    if (!sp || !sp.ok) { this.err = sp && sp.err ? 'net' : 'noroad'; throw new Error(this.err); }
    const [sx, sz] = this.m2w(sp.mx, sp.my); this.spot = { x: sx, z: sz, y: sp.h, h: Math.atan2(sp.dx, sp.dz), name: sp.name || '' };
    // (the land and roads round it, built before the start: the car's own squares, the land to the horizon in its first
    // coarse pieces)
    const t0 = performance.now(); this.wantAt = { x: sx, z: sz, y: sp.h + 2 }; this.ready = false;
    while (performance.now() - t0 < 120000) { this.pump(this.wantAt, 1 / 30, true); const f = this.readiness(this.wantAt); prog && prog(0.1 + 0.88 * f, f < 0.5 ? 'Fetching the land and the roads' : 'Building the roads and buildings'); if (f >= 1) break; await new Promise(r => setTimeout(r, 30)); }
    this.ready = true; prog && prog(1, 'Ready');
    return this.spot;
  },
  // (how far the start's surroundings are built: its square and its neighbours, the land under it finely, the coarse land)
  readiness(p) {
    const S = e89Tsz(E89.ZD), [MX, MY] = this.w2m(p.x, p.z), tx = Math.floor((MX + E89.HALF) / S), ty = Math.floor((E89.HALF - MY) / S); let need = 0, have = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const ox = -E89.HALF + (tx + a) * S, oy = E89.HALF - (ty + b) * S, d = Math.hypot(Math.max(ox - MX, 0, MX - (ox + S)), Math.max(MY - oy, 0, (oy - S) - MY)) * this.A.k; if (d > 450) continue; const t = this.tiles.get(tx + a + ',' + (ty + b)); need++; if (t && t.st >= 2) have++; } // (the squares within 450 m)
    const z = E89.ZN, S2 = e89Tsz(z), nx = Math.floor((MX + E89.HALF) / S2), ny = Math.floor((E89.HALF - MY) / S2);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const n = this.nodes.get(e89NKey(z, nx + a, ny + b)); need++; if (n && n.st >= 2) have++; }
    let roots = 0, rr = 0; for (const n of this.nodes.values()) if (n.z === this.Z0) { roots++; if (n.st >= 2) rr++; } need += 2; have += roots ? 2 * rr / roots : 0;
    return have / need;
  },
  // the run begun: the car on the road found, facing along it; untimed
  atStart() {
    const c = G.car, sp = this.spot; if (!c || !sp) return;
    // (round 90: a race with friends - its car on its grid, its countdown the race's; timed along a race's route, a
    // cruise untimed)
    if (MP.phase === 'race' && MP.slot >= 0 && G.T && G.T.route) { G.void86 = G.T.route.kind !== 'race'; this.lastRebase = { x: c.x, z: c.z }; this.odo = 0; this.lastOdo = null; return; }
    G.void86 = true;
    Object.assign(c, { x: sp.x, z: sp.z, psi: sp.h, u: 0, v: 0, r: 0 }); try { settleCar(c, G.phys, G.T); } catch (e) { } G.camYaw = c.psi; try { snapCamera(); } catch (e) { }
    G.state = 'run'; G.cd = 0; $('#count').textContent = ''; this.lastRebase = { x: c.x, z: c.z }; this.odo = 0; this.lastOdo = null;
    flash(sp.name ? `${sp.name}: drive anywhere. The Earth is built round you as you go.` : 'Drive anywhere: the Earth is built round you as you go.');
  },
  drop() {
    for (const id of [...this.jobs.keys()]) this.cancel(id); this.done.length = 0;
    if (this.courseDrop) this.courseDrop(); // (round 90: a course's gates and line)
    for (const n of this.nodes.values()) this.dropNode(n); this.nodes.clear(); for (const t of this.tiles.values()) this.dropTile(t); this.tiles.clear();
    for (const [k, I] of this.imgs) { if (I.tex) I.tex.dispose(); if (I.mat) I.mat.dispose(); } this.imgs.clear();
    if (this.root && this.root.parent) this.root.parent.remove(this.root); this.root = null; this.on = false; this.T = null; this.spot = null; this.ready = false; this.lastN = null; this.lastT = null; this.wantAt = null; this.edgeN = 0; this.edgeSaid = 0;
  },
  // ---- every frame: the pieces wanted round the camera and the car, built ones put in, far ones dropped ----
  tick(dt) {
    if (!this.on || !G.T || G.T !== this.T) return; const c = G.car; if (!c) return;
    if (this.lastRebase && !this.noRebase && Math.hypot(c.x - this.lastRebase.x, c.z - this.lastRebase.z) > E89.rebase) { this.rebase(c); this.lastRebase = { x: c.x, z: c.z }; }
    this.pump({ x: camera.position.x, y: camera.position.y, z: camera.position.z, cx: c.x, cz: c.z, vx: c.V ? c.V[0] : 0, vz: c.V ? c.V[2] : 0 }, dt, false);
    this.night(); if (this.packed()) this.edgeTick(dt); if (this.T.route && this.courseTick) this.courseTick(dt); // (round 90: a course's gates and line)
  },
  pump(p, dt, warm) {
    this.qT -= dt; if (this.qT <= 0 || warm) { this.qT = 0.25; this.want(p); }
    this.until = performance.now() + (warm ? 40 : E89.budget); let n = 0;
    while (this.done.length && (performance.now() < this.until || n === 0)) { const [cb, m] = this.done.shift(); try { cb(m); } catch (e) { console.warn('earth piece', e); } n++; }
  },
  // the quadtree of the land: each root (zoom Z0) split where the camera is near, down to zoom 17 round the car; the
  // squares of roads and buildings round the car (and a little ahead of it)
  // (each zoom's split: a node split where the camera is nearer it than K times its size - K the level's, a fifth less
  // below zoom 14, but never so little that a node can be shown beside one two zooms coarser: K(z) at least half
  // K(z + 1) and 0.72 - the land's morph meets only the next zoom's)
  kz(lv) { if (this._kz && this._kzL === lv) return this._kz; const K = E89.split[lv] || 1.75, T = []; T[E89.ZN] = K; for (let z = E89.ZN - 1; z >= 0; z--) T[z] = Math.max(z >= 14 ? K : K * 0.8, 0.5 * T[z + 1] + 0.72); this._kz = T; this._kzL = lv; return T; },
  want(p) {
    const lv = Gfx.level || 'high', KZ = this.kz(lv), far = E89.far[lv] || 20000, [MX, MY] = this.w2m(p.x, p.z), now = performance.now(), A = this.A;
    const cx = p.cx != null ? p.cx : p.x, cz = p.cz != null ? p.cz : p.z, [CMX, CMY] = this.w2m(cx, cz);
    const Z0 = this.Z0 = 8, S0 = e89Tsz(Z0), r0 = Math.ceil(far / (S0 * A.k)) + 1, X = Math.floor((MX + E89.HALF) / S0), Y = Math.floor((E89.HALF - MY) / S0), want = [], seen = new Set();
    const ground = this.wantAt ? this.wantAt.y : (G.car ? G.car.yb || 0 : 0), camH = Math.max(0, p.y - ground);
    // (how near a node is: from the camera to its square, and over it)
    const dist = n => { const S = e89Tsz(n.z), x0 = -E89.HALF + n.x * S, y1 = E89.HALF - n.y * S, dx = Math.max(x0 - MX, 0, MX - (x0 + S)) * A.k, dy = Math.max(MY - y1, 0, (y1 - S) - MY) * A.k, dh = n.hmax != null ? Math.max(0, p.y - n.hmax, n.hmin - p.y) : camH; return Math.hypot(dx, dy, dh * 0.6); };
    const carIn = (z, x, y) => { const S = e89Tsz(z); return CMX >= -E89.HALF + x * S - 260 / A.k && CMX <= -E89.HALF + (x + 1) * S + 260 / A.k && CMY <= E89.HALF - y * S + 260 / A.k && CMY >= E89.HALF - (y + 1) * S - 260 / A.k; };
    const visit = (z, x, y) => {
      const key = e89NKey(z, x, y); let n = this.nodes.get(key); if (!n) { n = { z, x, y, key, st: 0, used: now }; this.nodes.set(key, n); } n.used = now; seen.add(key);
      const d = dist(n), size = e89Tsz(z) * A.k, split = z < E89.ZN && (d < size * KZ[z] || (z >= 14 && carIn(z, x, y)));
      // (built in the order of their distance over their size - as near as each looks: the coarse land round the camera
      // whole before the finer, and never a node long beside one much coarser)
      if (n.st === 0 || (n.redo && n.st === 2 && !n.job2)) want.push([d / size, n]);
      if (split) { let all = true; const kids = [];
        for (let q = 0; q < 4; q++) { const cxk = x * 2 + (q & 1), cyk = y * 2 + (q >> 1), ck = e89NKey(z + 1, cxk, cyk); let ch = this.nodes.get(ck); if (!ch) { ch = { z: z + 1, x: cxk, y: cyk, key: ck, st: 0, used: now }; this.nodes.set(ck, ch); } ch.used = now; kids.push(ch); if (ch.st < 2) { all = false; seen.add(ck); if (ch.st === 0) want.push([dist(ch) / (size / 2), ch]); } }
        if (all) { this.show(n, false); for (const ch of kids) visit(ch.z, ch.x, ch.y); return; } }
      this.show(n, true); this.hideBelow(n);
    };
    for (let a = -r0; a <= r0; a++) for (let b = -r0; b <= r0; b++) { const x = ((X + a) % (1 << Z0) + (1 << Z0)) % (1 << Z0), y = Y + b; if (y < 0 || y >= (1 << Z0)) continue; const S = S0, x0 = -E89.HALF + (X + a) * S, y1 = E89.HALF - y * S, dx = Math.max(x0 - MX, 0, MX - (x0 + S)) * A.k, dy = Math.max(MY - y1, 0, (y1 - S) - MY) * A.k; if (Math.hypot(dx, dy) > far) continue; visit(Z0, x, y); }
    // (the finest nodes - the physics' land - round the car and where it will be in 3 s, asked for at once, whatever the
    // tree above them has built)
    { const S17 = e89Tsz(E89.ZN), r17 = 260 / A.k; for (const [qx, qz] of [[cx, cz], [cx + (p.vx || 0) * 3, cz + (p.vz || 0) * 3]]) { const [qMX, qMY] = this.w2m(qx, qz);
        for (let x = Math.floor((qMX - r17 + E89.HALF) / S17); x <= Math.floor((qMX + r17 + E89.HALF) / S17); x++) for (let y = Math.floor((E89.HALF - qMY - r17) / S17); y <= Math.floor((E89.HALF - qMY + r17) / S17); y++) { const key = e89NKey(E89.ZN, x, y); let n = this.nodes.get(key); if (!n) { n = { z: E89.ZN, x, y, key, st: 0, used: now }; this.nodes.set(key, n); } n.used = now; seen.add(key); if (n.st === 0) { const S = S17, ox = -E89.HALF + x * S, oy = E89.HALF - y * S, d = Math.hypot(Math.max(ox - qMX, 0, qMX - (ox + S)), Math.max(qMY - oy, 0, (oy - S) - qMY)) * A.k; want.push([d / (S * A.k) * 0.25, n]); } } } }
    // (the squares of roads and buildings: within reach of the car, and of where it will be in 3 s)
    const R = E89.near[lv] || 1500, S14 = e89Tsz(E89.ZD), tw = [], ahead = [cx + (p.vx || 0) * 3, cz + (p.vz || 0) * 3];
    for (const [qx, qz] of [[cx, cz], ahead]) { const [qMX, qMY] = this.w2m(qx, qz), x0 = Math.floor((qMX - R / A.k + E89.HALF) / S14), x1 = Math.floor((qMX + R / A.k + E89.HALF) / S14), y0 = Math.floor((E89.HALF - qMY - R / A.k) / S14), y1 = Math.floor((E89.HALF - qMY + R / A.k) / S14);
      for (let tx = x0; tx <= x1; tx++) for (let ty = y0; ty <= y1; ty++) { const k = tx + ',' + ty; let t = this.tiles.get(k); const ox = -E89.HALF + tx * S14, oy = E89.HALF - ty * S14, dx = Math.max(ox - qMX, 0, qMX - (ox + S14)) * A.k, dy = Math.max(qMY - oy, 0, (oy - S14) - qMY) * A.k, d = Math.hypot(dx, dy); if (d > R) continue;
        if (!t) { t = { tx, ty, key: k, st: 0, used: now }; this.tiles.set(k, t); } t.used = now; if (t.st === 0) tw.push([d / (S14 * A.k) * 0.5, t]); } }
    // (the builds asked for, nearest first, a few at a time; those no longer wanted let go)
    const inflight = [...this.nodes.values()].filter(n => n.st === 1).length + [...this.tiles.values()].filter(t => t.st === 1).length, cap = 8;
    const all = want.concat(tw).sort((a, b) => a[0] - b[0]); for (let q = 0; q < all.length && q < cap - inflight; q++) { const o = all[q][1]; if (o.tx != null) this.buildTile(o); else this.buildNode(o); }
    for (const [k, n] of this.nodes) { if (now - n.used > 1500 && n.st === 1) { this.cancel(n.job); const old = this.rebuild && this.rebuild.get(k); if (old) { this.rebuild.delete(k); Object.assign(n, { g: old.g, mesh: old.mesh, st: 2 }); } else n.st = 0; } if (now - n.used > 12000 && n.st !== 1) { this.dropNode(n); this.nodes.delete(k); } else if (!seen.has(k) && n.g) n.g.visible = false; }
    for (const [k, t] of this.tiles) { const ox = -E89.HALF + t.tx * S14, oy = E89.HALF - t.ty * S14, dx = Math.max(ox - CMX, 0, CMX - (ox + S14)) * A.k, dy = Math.max(CMY - oy, 0, (oy - S14) - CMY) * A.k; if (Math.hypot(dx, dy) > R + 1200) { if (t.st === 1) this.cancel(t.job); this.dropTile(t); this.tiles.delete(k); } }
    // (each square's chunks: its buildings shown within reach of the camera, its shadows cast near the car)
    const tR = { high: 650, medium: 450, low: 250, vlow: 0 }[lv] || 450, bR = { high: 1500, medium: 1100, low: 750, vlow: 500 }[lv] || 1100, sR = { high: 420, medium: 300, low: 220, vlow: 0 }[lv] || 300, q4 = S14 / 4;
    for (const t of this.tiles.values()) { if (t.st !== 2 || !t.ch) continue; for (const C of t.ch) { const ci = C.ci % 4, cj = Math.floor(C.ci / 4), ox = -E89.HALF + t.tx * S14 + (ci + 0.5) * q4, oy = E89.HALF - t.ty * S14 - (cj + 0.5) * q4, dc = Math.max(0, Math.hypot((ox - MX) * A.k, (oy - MY) * A.k) - q4 * A.k * 0.7), dv = Math.max(0, Math.hypot((ox - CMX) * A.k, (oy - CMY) * A.k) - q4 * A.k * 0.7);
        const vb = dc < bR; for (const me of C.bld) me.visible = vb; const cs = dv < sR; for (const me of C.cast) me.castShadow = cs; }
      if (t.tch) for (const C of t.tch) { const ci = C.ci % 4, cj = Math.floor(C.ci / 4), ox = -E89.HALF + t.tx * S14 + (ci + 0.5) * q4, oy = E89.HALF - t.ty * S14 - (cj + 0.5) * q4, dc = Math.max(0, Math.hypot((ox - MX) * A.k, (oy - MY) * A.k) - q4 * A.k * 0.7), dv = Math.max(0, Math.hypot((ox - CMX) * A.k, (oy - CMY) * A.k) - q4 * A.k * 0.7); for (const im of C.m) { im.visible = dc < tR; im.castShadow = dv < sR * 0.6; } } }
    this.stats.nodes = this.nodes.size; this.stats.tiles = this.tiles.size;
  },
  show(n, v) { if (n.g) n.g.visible = v && n.st === 2; },
  hideBelow(n) { if (n.z >= E89.ZN) return; for (let q = 0; q < 4; q++) { const ch = this.nodes.get(e89NKey(n.z + 1, n.x * 2 + (q & 1), n.y * 2 + (q >> 1))); if (ch) { if (ch.g) ch.g.visible = false; this.hideBelow(ch); } } },
  // ---- a node of the land: asked of a worker, made a mesh with its picture from space ----
  buildNode(n) {
    if (n.st === 2 && n.redo) { n.redo = false; const old = { g: n.g, mesh: n.mesh, img: n.img }; this.rebuild = this.rebuild || new Map(); this.rebuild.set(n.key, old); n.st = 1; n.g = null; n.mesh = null; } // (built again: the old one shown until the new one is in)
    n.st = 1; const kB = this.A.k, route = n.z >= 14 ? (n.x >> (n.z - 14)) * 7 + (n.y >> (n.z - 14)) : n.x * 7 + n.y, grade = n.z >= 15 && this.tiles.has((n.x >> (n.z - 14)) + ',' + (n.y >> (n.z - 14))); n.graded = grade; // (graded to the roads only where the roads are drawn: their square wanted)
    const D = n.z > this.Z0 ? e89Tsz(n.z - 1) * kB * this.kz(Gfx.level || 'high')[n.z - 1] : 0; // (where its parent would be shown instead - see want: its last fifth, the morph)
    n.job = this.send({ k: 'node', z: n.z, x: n.x, y: n.y, n: n.z >= E89.ZN ? 64 : 32, kB, grade, D }, (m, err) => {
      if (!m) { n.st = 0; n.fail = (n.fail || 0) + 1; if (n.fail > 3) n.st = 3; return; } if (this.nodes.get(n.key) !== n) return;
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(m.pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(m.nrm, 3, true)); geo.setAttribute('uv', new THREE.BufferAttribute(m.uv, 2)); if (m.mph) geo.setAttribute('aM', new THREE.BufferAttribute(m.mph, 2)); geo.setIndex(new THREE.BufferAttribute(m.idx, 1));
      geo.computeBoundingSphere(); if (geo.boundingSphere && m.mph) geo.boundingSphere.radius += Math.max(0, (m.hmax - m.hmin) * 0.5); /* (morphed, a little beyond its own heights) */ const mesh = new THREE.Mesh(geo, this.landMat(m.img, mm => { mesh.material = mm; })); mesh.receiveShadow = true; mesh.castShadow = false; mesh.matrixAutoUpdate = false;
      const g = new THREE.Group(); g.add(mesh); g.visible = false; this.root.add(g); const old = this.rebuild && this.rebuild.get(n.key); if (old) { this.rebuild.delete(n.key); g.visible = old.g.visible; if (old.g.parent) old.g.parent.remove(old.g); old.mesh.geometry.dispose(); this.imgDrop(old.img); } Object.assign(n, { g, mesh, st: 2, kB: m.kB, MX0: m.MX0, MY0: m.MY0, nn: m.n, cg: e89Tsz(n.z) / m.n, hmin: m.hmin, hmax: m.hmax, ph: m.ph, img: m.img }); this.put(n);
      // (its heights kept for the physics where nothing finer is built)
      if (!n.ph) { const N1 = m.n + 1, h = new Float32Array(N1 * N1); for (let v = 0; v < N1 * N1; v++) h[v] = m.pos[v * 3 + 1]; n.hg = h; } else n.hg = n.ph;
      this.stats.built++; this.gen = (this.gen || 0) + 1;
    }, route);
  },
  dropNode(n) { if (n.st === 1 && n.job) this.cancel(n.job); const old = this.rebuild && this.rebuild.get(n.key); if (old) { this.rebuild.delete(n.key); if (old.g.parent) old.g.parent.remove(old.g); old.mesh.geometry.dispose(); this.imgDrop(old.img); } if (n.g) { if (n.g.parent) n.g.parent.remove(n.g); n.mesh.geometry.dispose(); this.imgDrop(n.img); } n.g = null; n.mesh = null; n.st = 0; n.hg = null; n.ph = null; if (this.lastN === n) this.lastN = null; },
  // (the picture from space for a node: its square at zoom 14 or coarser, one texture and material for every node on it)
  landMat(img, cb) {
    const key = img.join('/'); let I = this.imgs.get(key);
    if (!I) { I = { n: 0, mat: null, tex: null, wait: [] }; this.imgs.set(key, I); const [z, x, y] = img;
      const done = tex => { I.tex = tex; if (tex) { tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4); tex.generateMipmaps = true; } I.mat = this.morph(new THREE.MeshLambertMaterial({ map: tex || null, color: tex ? this.tint() : new THREE.Color('#7a8a62'), polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })); const W = I.wait; I.wait = null; for (const f of W) f(I.mat); };
      this.image(z, x, y).then(done, () => done(null)); }
    I.n++; if (I.mat) return I.mat; I.wait.push(cb); return this.blank || (this.blank = this.morph(new THREE.MeshLambertMaterial({ color: '#7a8a62', polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 })));
  },
  // (the land's morph: each vertex, as the camera is from it, eased from its own height to its parent node's surface
  // there (aM: that height, and D, the distance where the parent takes over) - over D's last fifth; the land's seams,
  // where a node meets a coarser one, so one surface - not a step the skirts would show)
  morph(mat) {
    mat.onBeforeCompile = sh => { sh.vertexShader = 'attribute vec2 aM;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  if (aM.y > 0.0) { vec4 wq = modelMatrix * vec4(transformed, 1.0); float dd = length(vec3(wq.x - cameraPosition.x, (cameraPosition.y - wq.y) * 0.6, wq.z - cameraPosition.z)); transformed.y = mix(transformed.y, aM.x, clamp((dd - 0.8 * aM.y) / (0.18 * aM.y), 0.0, 1.0)); }'); };
    mat.customProgramCacheKey = () => 'e89land'; return mat;
  },
  tint() { return new THREE.Color('#c4c2ba'); },
  imgDrop(img) { if (!img) return; const key = img.join('/'), I = this.imgs.get(key); if (!I || --I.n > 0) return; if (I.tex) I.tex.dispose(); if (I.mat) I.mat.dispose(); this.imgs.delete(key); },
  // (Sentinel-2 cloudless 2016 by EOX, Web Mercator tiles; packed in the artifact for its places)
  image(z, x, y) {
    return new Promise((res, rej) => { const url = `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z}/${y}/${x}.jpg`;
      const load = (src, fx) => { const L = this.texLoader || (this.texLoader = new THREE.TextureLoader()); L.setCrossOrigin('anonymous'); L.load(src, t => { if (fx) fx(t); res(t); }, undefined, () => rej()); };
      if (!this.packed()) return load(url);
      // (in the artifact: a square not packed - the land a little past the place's own, as the car goes on - its part of
      // the finest packed square over it, stretched)
      for (let s = 0; s <= 5 && z - s >= 0; s++) { const b = this.packBytes(s ? `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/${z - s}/${y >> s}/${x >> s}.jpg` : url); if (!b || !b.length) continue;
        const f = 1 << s, qx = x - ((x >> s) << s), qy = y - ((y >> s) << s), u = URL.createObjectURL(new Blob([b], { type: 'image/jpeg' })); setTimeout(() => URL.revokeObjectURL(u), 20000);
        return load(u, s ? t => { t.repeat.set(1 / f, 1 / f); t.offset.set(qx / f, (f - 1 - qy) / f); } : null); }
      rej(); });
  },
  // ---- a square of roads, buildings, water and trees ----
  buildTile(t) {
    t.st = 1; const lv = Gfx.level || 'high', opt = { lamps: lv !== 'vlow', trees: lv === 'high' || lv === 'medium', win: lv !== 'vlow', maxB: lv === 'high' ? 60000 : lv === 'medium' ? 30000 : 15000 };
    t.job = this.send({ k: 'tile', x: t.tx, y: t.ty, kB: this.A.k, opt }, (m, err) => {
      if (!m) { t.st = 0; t.fail = (t.fail || 0) + 1; if (t.fail > 3) t.st = 3; return; } if (this.tiles.get(t.key) !== t) return;
      const M = this.materials(), g = new THREE.Group(); g.matrixAutoUpdate = false;
      const ch = new Map(), mk = (o, mat, opt2) => { if (!o) return null; if (Array.isArray(o)) { for (const q of o) mk(q, mat, opt2); return null; } const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(o.pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(o.nrm, 3, true)); if (o.uv) geo.setAttribute('uv', new THREE.BufferAttribute(o.uv, 2)); if (o.col) geo.setAttribute('color', new THREE.BufferAttribute(o.col, 3, true)); if (o.wn) geo.setAttribute('aWn', new THREE.BufferAttribute(o.wn, 3));
        geo.setIndex(new THREE.BufferAttribute(o.idx, 1)); geo.computeBoundingSphere(); const me = new THREE.Mesh(geo, mat); me.matrixAutoUpdate = false; me.receiveShadow = true; me.castShadow = false;
        // (each chunk's meshes kept together: shown by its distance from the camera, casting shadows near the car)
        if (o.ci != null) { let C = ch.get(o.ci); if (!C) ch.set(o.ci, C = { ci: o.ci, all: [], bld: [], cast: [] }); C.all.push(me); if (opt2 && opt2.bld) C.bld.push(me); if (opt2 && opt2.cast) C.cast.push(me); } g.add(me); return me; };
      mk(m.road, M.road); mk(m.jun, M.jun); mk(m.mark, M.paint); mk(m.st, M.struct, { cast: true }); mk(m.tun, M.tun); mk(m.bld, M.bldW, { cast: true, bld: true }); mk(m.roof, M.roof, { cast: true, bld: true }); mk(m.water, M.water);
      if (m.trees) { t.W = m.frame.W; g.add(this.trees(m.trees, t)); } if (m.lamps || m.glow) this.lamps(t, g, m.lamps, m.glow);
      this.root.add(g); Object.assign(t, { g, ch: [...ch.values()], st: 2, kB: m.kB, MX0: m.frame.MX0, MY0: m.frame.MY0, W: m.frame.W, fm: m.frame.m, ph: { tri: m.ptri, info: m.pinfo, grid: m.pgrid, walls: m.walls, wk: m.wkind, wgrid: m.wgridW, wtri: m.wtri, wgr: m.wgrid }, roads: m.roads, names: m.names, nb: m.nb, ms: m.ms }); this.put(t);
      this.stats.ms += m.ms;
      for (const n of this.nodes.values()) if (n.z >= 15 && !n.graded && n.st === 2 && (n.x >> (n.z - 14)) === t.tx && (n.y >> (n.z - 14)) === t.ty) { n.redo = true; } // (its land built before it, ungraded: built again - see want)
    }, t.tx * 7 + t.ty);
  },
  dropTile(t) { if (t.st === 1 && t.job) this.cancel(t.job); if (t.g) { if (t.g.parent) t.g.parent.remove(t.g); t.g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); } t.g = null; t.ph = null; t.st = 0; if (this.lastT === t) this.lastT = null; },
  // (the materials: the course's asphalt and paint, as the Shuto network's (see W86.materials); concrete; a tunnel's
  // panels; the buildings with their windows lit after dark; the water)
  materials() {
    const E = (this.T && this.T.look) || {}, key = Gfx.level + ':' + (E.tarmac ? E.tarmac[0] : ''); if (this.mats && this.mats.key === key) return this.mats;
    const road = new THREE.MeshPhongMaterial({ map: roadTex('tarmac', E, true), specular: 0x000000, shininess: 10, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }); road.onBeforeCompile = roadLampShader;
    const jun = road.clone(); jun.polygonOffsetFactor = -2; jun.polygonOffsetUnits = -4; jun.onBeforeCompile = roadLampShader;
    const paint = new THREE.MeshPhongMaterial({ color: 0xe6e6e0, specular: 0x000000, shininess: 8, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }); paint.onBeforeCompile = roadLampShader;
    const struct = new THREE.MeshLambertMaterial({ vertexColors: true, map: w86ConcTex(), side: THREE.DoubleSide });
    const tun = new THREE.MeshLambertMaterial({ vertexColors: true, map: w86TunTex(), side: THREE.DoubleSide, emissive: new THREE.Color(0, 0, 0) });
    const bld = new THREE.MeshLambertMaterial({ vertexColors: true }), bldW = rwWinMat(new THREE.MeshLambertMaterial({ vertexColors: true })), roof = new THREE.MeshLambertMaterial({ vertexColors: true });
    const water = new THREE.MeshPhongMaterial({ color: new THREE.Color(E.sea || '#2f5d6e'), specular: 0x5f6f78, shininess: 70, transparent: true, opacity: 0.92, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    const glow = new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xffd9a8, size: 9, sizeAttenuation: false, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    const tglow = new THREE.PointsMaterial({ map: lmGlowTex(), color: 0xfff0d0, size: 7, sizeAttenuation: false, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: true });
    const pool = new THREE.MeshBasicMaterial({ map: w86PoolTex(), color: 0xfff0dc, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8, toneMapped: false });
    const pole = new THREE.MeshLambertMaterial({ color: 0x8a8c8e }), lens = new THREE.MeshBasicMaterial({ color: 0x777777, toneMapped: false });
    const leaf = [new THREE.MeshLambertMaterial({ color: 0x4d6a34 }), new THREE.MeshLambertMaterial({ color: 0x2f4a33 })], trunk = new THREE.MeshLambertMaterial({ color: 0x5a4632 });
    gameState().roadMats = [road, jun]; return this.mats = { key, road, jun, paint, struct, tun, bld, bldW, roof, water, glow, tglow, pool, pole, lens, leaf, trunk };
  },
  // (trees: two kinds, each instanced - a broadleaf's crown on its trunk, a conifer's cone - at the land's own places;
  // in the square's four by four chunks, each shown within reach of the camera on its own (see want))
  trees(A, t) {
    const M = this.materials(), n = A.length / 6, g = new THREE.Group(); if (!this.treeGeo) { const b = new THREE.IcosahedronGeometry(1, 0); b.scale(2.7, 2.5, 2.7); b.translate(0, 5.6, 0); const tr = new THREE.CylinderGeometry(0.17, 0.25, 4.4, 4, 1, true); tr.translate(0, 1.6, 0); const c = new THREE.ConeGeometry(2.3, 8.5, 6, 1, true); c.translate(0, 6.3, 0); this.treeGeo = [joinGeos([b, tr]), joinGeos([c, tr])]; }
    const W = t.W || 2000, q4 = W / 4, by = new Map(); for (let i = 0; i < n; i++) { const ci = clamp(Math.floor(A[i * 6] / q4), 0, 3) + 4 * clamp(Math.floor(A[i * 6 + 2] / q4), 0, 3); let L = by.get(ci); if (!L) by.set(ci, L = []); L.push(i); }
    const o = new THREE.Object3D(), col = new THREE.Color(); t.tch = [];
    for (const [ci, L] of by) { const cnt = [0, 0]; for (const i of L) cnt[A[i * 6 + 4] ? 1 : 0]++; const C = { ci, m: [] };
      for (const k of [0, 1]) { if (!cnt[k]) continue; const im = new THREE.InstancedMesh(this.treeGeo[k], M.leaf[k], cnt[k]); let f = 0;
        for (const i of L) { if ((A[i * 6 + 4] ? 1 : 0) !== k) continue; const s2 = A[i * 6 + 3], h = A[i * 6 + 5]; o.position.set(A[i * 6], A[i * 6 + 1] - 0.6, A[i * 6 + 2]); o.rotation.set(0, h * 6.283, 0); o.scale.set(s2, s2 * (0.85 + 0.3 * h), s2); o.updateMatrix(); im.setMatrixAt(f, o.matrix); col.setHSL(k ? 0.33 : 0.24 + 0.07 * h, 0.32, 0.8 + 0.3 * h); im.setColorAt(f, col); f++; }
        if (im.instanceColor) im.instanceColor.needsUpdate = true; im.castShadow = false; im.receiveShadow = true; im.frustumCulled = false; /* (its geometry's bounds are one tree's: the chunk's reach decides instead) */ g.add(im); C.m.push(im); }
      t.tch.push(C); }
    g.userData.trees = A; return g;
  },
  // (street lamps: a pole and its arm, its lens glowing after dark and its pool of light on the road; a tunnel's lamps)
  lamps(t, g, L, Gl) {
    const M = this.materials(); if (L && L.length) { const n = L.length / 4; if (!this.poleGeo) { const p = new THREE.CylinderGeometry(0.09, 0.12, 9, 6); p.translate(0, 4.5, 0); const a = new THREE.BoxGeometry(0.1, 0.1, 1.8); a.translate(0, 8.95, 0.85); const h = new THREE.BoxGeometry(0.34, 0.12, 0.6); h.translate(0, 8.9, 1.7); this.poleGeo = joinGeos([p, a, h]); }
      const poles = new THREE.InstancedMesh(this.poleGeo, M.pole, n), o = new THREE.Object3D(), gp = [], pp = [], pi = [], pu = [];
      for (let i = 0; i < n; i++) { const x = L[i * 4], y = L[i * 4 + 1], z = L[i * 4 + 2], h = L[i * 4 + 3]; o.position.set(x, y - 0.2, z); o.rotation.set(0, h, 0); o.scale.set(1, 1, 1); o.updateMatrix(); poles.setMatrixAt(i, o.matrix); const lx = x + Math.sin(h) * 1.7, lz = z + Math.cos(h) * 1.7; gp.push(lx, y + 8.75, lz);
        const r = 7.5, b = pp.length / 3; for (const [dx, dz, u, v] of [[-r, -r, 0, 0], [r, -r, 1, 0], [r, r, 1, 1], [-r, r, 0, 1]]) { pp.push(lx + dx, y + 0.07, lz + dz); pu.push(u, v); } pi.push(b, b + 2, b + 1, b, b + 3, b + 2); }
      poles.castShadow = false; poles.frustumCulled = false; g.add(poles); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3)); pg.computeBoundingSphere(); const pts = new THREE.Points(pg, M.glow); pts.visible = false; g.add(pts); t.glowP = pts;
      const qg = new THREE.BufferGeometry(); qg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); qg.setAttribute('uv', new THREE.Float32BufferAttribute(pu, 2)); qg.setIndex(pi); qg.computeBoundingSphere(); const pool = new THREE.Mesh(qg, M.pool); pool.visible = false; g.add(pool); t.pool = pool; }
    if (Gl && Gl.length) { const p = []; for (let i = 0; i < Gl.length; i += 4) p.push(Gl[i], Gl[i + 1], Gl[i + 2]); const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); pg.computeBoundingSphere(); g.add(new THREE.Points(pg, M.tglow)); }
  },
  // (after dark: the lamps' glow and pools, the windows - see rwWinMat - and the tunnels' panels lit)
  night() {
    const M = this.mats; if (!M) return; const on = smooth(0.15, 0.45, Atmos.dark || 0), vis = on > 0.02; M.glow.opacity = on * 0.9; M.pool.opacity = on * 0.34; RW88N.value = Math.max(RW88N.value, smooth(0.12, 0.5, Atmos.dark || 0));
    M.tun.emissive.setScalar(0.18 + 0.2 * on);
    if (vis !== this.glowOn) { this.glowOn = vis; for (const t of this.tiles.values()) { if (t.glowP) t.glowP.visible = vis; if (t.pool) t.pool.visible = vis; } }
  },
  // ---- the physics: the surfaces under a point, the land's height, the walls, the water ----
  tileAt(x, z) {
    const L = this.lastT; if (L && L.ph) { const lx = (x - L.px) * L.isc, lz = (z - L.pz) * L.isc; if (lx >= 0 && lz >= 0 && lx < L.W && lz < L.W) return L; }
    const [MX, MY] = this.w2m(x, z), S = e89Tsz(E89.ZD), t = this.tiles.get(Math.floor((MX + E89.HALF) / S) + ',' + Math.floor((E89.HALF - MY) / S));
    if (t && t.st === 2 && t.ph) { this.lastT = t; return t; } return null;
  },
  // (the land's height: the finest node built over the point, its triangles split as they are drawn)
  ground(x, z) {
    let n = this.lastN, MX, MY;
    if (n && n.hg && (n.z === E89.ZN || n.gen === this.gen)) { /* (the node last used, if nothing finer has been built since) */ const A = this.A; MX = A.AX + (x - A.X0) / A.k; MY = A.AY - (z - A.Z0) / A.k; const fi = (MX - n.MX0) / n.cg, fj = (n.MY0 - MY) / n.cg; if (fi >= 0 && fj >= 0 && fi < n.nn && fj < n.nn) { this.gz = n.z; return this.gridY(n, fi, fj); } }
    [MX, MY] = this.w2m(x, z);
    for (let z0 = E89.ZN; z0 >= 6; z0--) { const S = e89Tsz(z0), q = this.nodes.get(e89NKey(z0, Math.floor((MX + E89.HALF) / S), Math.floor((E89.HALF - MY) / S))); if (q && q.hg) { this.lastN = q; q.gen = this.gen; this.gz = q.z; return this.gridY(q, (MX - q.MX0) / q.cg, (q.MY0 - MY) / q.cg); } }
    this.gz = 0; return this.spot ? this.spot.y : 0;
  },
  gridY(n, fi, fj) { const N = n.nn, N1 = N + 1, i = clamp(Math.floor(fi), 0, N - 1), j = clamp(Math.floor(fj), 0, N - 1), u = fi - i, v = fj - j, H = n.hg, a = H[j * N1 + i], b = H[j * N1 + i + 1], c = H[(j + 1) * N1 + i], d = H[(j + 1) * N1 + i + 1];
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v); },
  // (the road surfaces of a square over a point: each triangle's height there, the best one under lim)
  roadAt(t, x, z, lim) {
    const P = t.ph, G = P.grid, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, a = Math.floor((lx + G.off) / G.CS), b = Math.floor((lz + G.off) / G.CS); this.rk = -1; if (a < 0 || b < 0 || a >= G.NC || b >= G.NC) return -1e9;
    const c = b * G.NC + a, T = P.tri; let best = -1e9;
    for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], o = i * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue;
      const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2; if (w1 < -1e-4 || w2 < -1e-4 || w3 < -1e-4) continue;
      const h = w1 * T[o + 1] + w2 * T[o + 4] + w3 * T[o + 7]; if (h <= lim && h > best) { best = h; this.rk = i; } }
    return best;
  },
  // the surface at (x, z) for something at height y (as surfaceY): the highest road there no more than 0.7 m over it, or
  // the land - unless the land is over that (in a tunnel, under the hill); no height: the top. this.sf: its surface's name
  surf(x, z, y) {
    const lim = y === undefined ? 1e9 : y + 0.7, t = this.tileAt(x, z); let r = -1e9, info = 0;
    if (t) { r = this.roadAt(t, x, z, lim); if (this.rk >= 0) info = t.ph.info[this.rk]; }
    const g = this.ground(x, z);
    if (r > -1e9 && !(g <= lim && g > r + 0.15 && this.gz >= E89.ZN)) { /* (a road found; the land over it only where the land is the finest, graded to it) */ this.sf = E89_SURF[(info >> 2) & 3]; this.sk = 1 + (info & 3); this.sri = info >> 4; this.st = t; return r; }
    this.sf = 'grass'; this.sk = 0; this.st = null; return g;
  },
  // (the top of what is at (x, z) on the land: the roads at grade and the land, not a bridge's deck over them)
  top(x, z) { const g = this.ground(x, z); return Math.max(g, this.surf(x, z, g + 0.6)); },
  info(x, z) { const I = this._info || (this._info = { i: 0, ri: 0, s: 0, t: 0, h: 0, lat: 1e4, lx: 1, lz: 0, y: 0, w: 7, grade: 0, dist: 0, rd: 0, wall: false, nb: false, rail: false, surf: 'tarmac', fi: 0, L: 0 }); I.y = 0; return I; },
  // (whether the car is on a road, and its surface's name, for the car's sounds and its water)
  under(x, z, y) { this.surf(x, z, y); return { on: this.sk > 0, sf: this.sf }; },
  wsurf(x, z, y) { this.surf(x, z, y); return this.sf; },
  inTun(c) { if (!this.on || !c) return false; this.surf(c.x, c.z, (c.yb || 0) + 0.6); return this.sk === 3; },
  // the wall a point (a tyre: within rad of it) is in, out the way the car's middle (cx, cz) lies: a building's, a
  // parapet, a tunnel's wall, a pier
  wall(x, z, y, rad, cx, cz) {
    const E = this.edgeN ? this.edgeWall(x, z, rad) : null, t = this.tileAt(x, z); if (!t) return E; const P = t.ph, G = P.wgrid, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, a = Math.floor((lx + G.off) / G.CS), b = Math.floor((lz + G.off) / G.CS); if (a < 0 || b < 0 || a >= G.NC || b >= G.NC) return E;
    const c = b * G.NC + a, Wl = P.walls, isc = t.isc, lcx = cx != null ? (cx - t.px) * isc : lx, lcz = cz != null ? (cz - t.pz) * isc : lz; let best = null;
    for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const i = G.items[q], o = i * 6; if (y + rad < Wl[o + 4] || y - rad > Wl[o + 5]) continue; const ax = Wl[o], az = Wl[o + 1], bx = Wl[o + 2], bz = Wl[o + 3], ex = bx - ax, ez = bz - az, L = Math.hypot(ex, ez); if (L < 1e-4) continue;
      const tt = ((lx - ax) * ex + (lz - az) * ez) / (L * L); if (tt < -0.02 || tt > 1.02) continue; const nx = ez / L, nz = -ex / L, dp = (lx - ax) * nx + (lz - az) * nz, dc = (lcx - ax) * nx + (lcz - az) * nz, sd = dc >= 0 ? 1 : -1, pen = rad - dp * sd;
      if (pen <= 0 || pen > rad + 3) continue; if (!best || pen > best.pen) best = { pen: pen / isc, n: [nx * sd, 0, nz * sd], kind: 'wall', e: 0.2, mu: 0.5, snd78: 'conc' }; }
    // (a tree's trunk)
    const Tr = t.g && t.trees !== undefined ? t.trees : (t.trees = this.treeIndex(t)); if (Tr) { const k = Math.floor(lx / 8) * 4096 + Math.floor(lz / 8), L = Tr.get(k); if (L) for (const o of L) { const d = Math.hypot(lx - o[0], lz - o[2]), r = 0.3 * o[3]; if (y - rad > o[1] + 9 || y + rad < o[1] - 1) continue; const pen = r + rad - d; if (pen > 0 && (!best || pen > best.pen)) best = { pen: pen / isc, n: [(lx - o[0]) / (d || 1), 0, (lz - o[2]) / (d || 1)], kind: 'wall', e: 0.12, mu: 0.6, snd78: null }; } }
    return E && (!best || E.pen > best.pen) ? E : best;
  },
  // ---- in the artifact: a packed place's edge - its squares past the pack failed (nothing there to build); a wall along
  // it, a curtain of light on it, and word of where the rest of the Earth is ----
  beyond(t) { return !!t && t.st === 3; },
  // (the edge a point is within rad of, inside the pack; or, past it, the side it crossed - the nearest with a packed
  // square over it; pushed back over it)
  edgeWall(x, z, rad, deep) {
    const A = this.A, S = e89Tsz(E89.ZD), [MX, MY] = this.w2m(x, z), gx = (MX + E89.HALF) / S, gy = (E89.HALF - MY) / S, tx = Math.floor(gx), ty = Math.floor(gy), W = S * A.k, fx = (gx - tx) * W, fy = (gy - ty) * W;
    const inB = this.beyond(this.tiles.get(tx + ',' + ty)); let bd = Infinity, bn = null;
    for (const [dx, dy, d] of [[-1, 0, fx], [1, 0, W - fx], [0, -1, fy], [0, 1, W - fy]]) { const nb = this.tiles.get((tx + dx) + ',' + (ty + dy)); if (inB ? !(nb && nb.st === 2) : !this.beyond(nb)) continue; if (d < bd) { bd = d; bn = inB ? [dx, 0, dy] : [-dx, 0, -dy]; } }
    if (!bn) return inB && deep ? { d: -1e9 } : null; const pen = inB ? rad + bd : rad - bd; if (pen <= 0 || (inB && bd > 8 && !deep)) return null;
    return { pen, n: bn, kind: 'wall', e: 0.1, mu: 0.3, snd78: null, edge: true, d: inB ? -bd : bd };
  },
  edgeTick(dt) {
    this.edgeT = (this.edgeT || 0) - dt; if (this.edgeT > 0) return; this.edgeT = 0.5; const c = G.car; if (!c) return; let n = 0;
    const [CMX, CMY] = this.w2m(c.x, c.z), S = e89Tsz(E89.ZD);
    for (const t of this.tiles.values()) { if (t.st !== 3) continue; n++; let sides = ''; for (const [dx, dy, k] of [[-1, 0, 'w'], [1, 0, 'e'], [0, -1, 'n'], [0, 1, 's']]) { const nb = this.tiles.get((t.tx + dx) + ',' + (t.ty + dy)); if (nb && nb.st === 2) sides += k; }
      const ox = -E89.HALF + t.tx * S, oy = E89.HALF - t.ty * S, dCar = Math.hypot(Math.max(ox - CMX, 0, CMX - (ox + S)), Math.max(CMY - oy, 0, (oy - S) - CMY)) * this.A.k;
      // (drawn when its packed neighbours are in; drawn again on the land as it is built finer, near the car)
      if (sides && (t.edgeSides !== sides || (dCar < 1200 && t.edgeGen !== this.gen && performance.now() - t.edgeAt > 2000))) this.curtain(t, sides); }
    this.edgeN = n; if (!n) return;
    // (word of it, as the car nears it; past it somehow - a jump off a hill's edge: back on a road)
    const e = this.edgeWall(c.x, c.z, 160, true), now = performance.now();
    if (e && e.d < -8.5) { try { resetCar(); } catch (er) { } this.edgeSaid = now; flash('The edge of this place as packed with the game'); return; }
    if (e && (!this.edgeSaid || now - this.edgeSaid > 30000)) { this.edgeSaid = now; flash('Near the edge of this place as packed with the game: the whole Earth is on the game’s website'); }
  },
  curtain(t, sides) {
    const S = e89Tsz(E89.ZD), kB = this.A.k, MX0 = -E89.HALF + t.tx * S, MY0 = E89.HALF - t.ty * S, W = S * kB, steps = Math.max(8, Math.ceil(W / 24)), pos = [], uv = [], idx = [];
    for (const k of sides) { const [ax, ay, bx, by] = k === 'w' ? [0, 0, 0, 1] : k === 'e' ? [1, 0, 1, 1] : k === 'n' ? [0, 0, 1, 0] : [0, 1, 1, 1], b0 = pos.length / 3;
      for (let i = 0; i <= steps; i++) { const f = i / steps, u = ax + (bx - ax) * f, v = ay + (by - ay) * f, [wx, wz] = this.m2w(MX0 + u * S, MY0 - v * S), y = this.ground(wx, wz); pos.push(u * W, y - 30, v * W, u * W, y + 24, v * W); uv.push(f * W / 100, 0, f * W / 100, 1); if (i) { const a = b0 + (i - 1) * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } } }
    if (!this.curtainMat) { const cv = document.createElement('canvas'); cv.width = 64; cv.height = 128; const x = cv.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, 'rgba(110,190,255,0)'); gr.addColorStop(0.3, 'rgba(110,190,255,0.22)'); gr.addColorStop(0.44, 'rgba(110,190,255,0.5)'); gr.addColorStop(1, 'rgba(110,190,255,0.6)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 128); x.fillStyle = 'rgba(225,245,255,0.55)'; x.fillRect(0, 0, 2, 128); x.fillRect(32, 0, 2, 128);
      const tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping; this.curtainMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true }); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeBoundingSphere();
    if (!t.g) { t.g = new THREE.Group(); t.g.matrixAutoUpdate = false; this.root.add(t.g); }
    for (const o of [...t.g.children]) { t.g.remove(o); if (o.geometry) o.geometry.dispose(); }
    const me = new THREE.Mesh(geo, this.curtainMat); me.matrixAutoUpdate = false; me.renderOrder = 2; t.g.add(me); Object.assign(t, { MX0, MY0, kB, edgeSides: sides, edgeGen: this.gen, edgeAt: performance.now() }); this.put(t);
  },
  treeIndex(t) { let A = null; if (t.g) t.g.traverse(o => { if (o.userData.trees) A = o.userData.trees; }); if (!A) return null; const M = new Map(); for (let i = 0; i < A.length; i += 6) { const k = Math.floor(A[i] / 8) * 4096 + Math.floor(A[i + 2] / 8); let L = M.get(k); if (!L) M.set(k, L = []); L.push([A[i], A[i + 1], A[i + 2], A[i + 3]]); } for (const [k, L] of [...M]) { const a = Math.floor(k / 4096), b = k % 4096; for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k2 = (a + da) * 4096 + b + db; const L2 = M.get(k2); if (!L2) M.set(k2, L.slice()); else for (const o of L) if (!L2.includes(o)) L2.push(o); } } return M; },
  // (the water's face over a point: a lake, the sea, a river; null where there is none)
  water(x, z) {
    const t = this.tileAt(x, z); if (!t || !t.ph.wtri || !t.ph.wgr) return null; const G = t.ph.wgr, T = t.ph.wtri, lx = (x - t.px) * t.isc, lz = (z - t.pz) * t.isc, a = Math.floor((lx + G.off) / G.CS), b = Math.floor((lz + G.off) / G.CS); if (a < 0 || b < 0 || a >= G.NC || b >= G.NC) return null;
    const c = b * G.NC + a; for (let q = G.start[c], e = G.start[c + 1]; q < e; q++) { const o = G.items[q] * 9, ax = T[o], az = T[o + 2], bx = T[o + 3], bz = T[o + 5], cx = T[o + 6], cz = T[o + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-9) continue; const w1 = ((bz - cz) * (lx - cx) + (cx - bx) * (lz - cz)) / d, w2 = ((cz - az) * (lx - cx) + (ax - cx) * (lz - cz)) / d, w3 = 1 - w1 - w2; if (w1 >= 0 && w2 >= 0 && w3 >= 0) return w1 * T[o + 1] + w2 * T[o + 4] + w3 * T[o + 7]; }
    return null;
  },
  // (a car to put back: the nearest point of a road at grade round it, facing along it)
  spotNear(x, z) {
    let best = null; for (const t of this.tiles.values()) { if (t.st !== 2 || !t.roads) continue; const isc = t.isc, lx = (x - t.px) * isc, lz = (z - t.pz) * isc;
      for (const R of t.roads) { if (R.hw < 1.6) continue; for (let k = 0; k + 1 < R.x.length; k++) { if (R.kd[k]) continue; const ax = R.x[k], az = R.z[k], ex = R.x[k + 1] - ax, ez = R.z[k + 1] - az, L2 = ex * ex + ez * ez || 1e-9, tt = clamp(((lx - ax) * ex + (lz - az) * ez) / L2, 0, 1), px = ax + ex * tt, pz = az + ez * tt, d = Math.hypot(px - lx, pz - lz); if (best && d >= best.d) continue; if (px < 0 || pz < 0 || px > t.W || pz > t.W) continue; best = { d, x: t.px + px / isc, z: t.pz + pz / isc, h: Math.atan2(ex, ez) }; } } }
    return best;
  },
  // (the camera's ground: the highest surface no more than 3 m over its eye's line - under a bridge, the road under it)
  camGround(x, z, ay) { return this.surf(x, z, ay + 2.5); },
  // (the name of the road the car is on, for the HUD's zone line)
  roadName() { const c = G.car; if (!c) return ''; this.surf(c.x, c.z, (c.yb || 0) + 0.6); const t = this.st; return t && t.names && this.sri < 4095 ? t.names[this.sri] || '' : ''; },
  // (the HUD's zone line under the clock: the road's name, else the place's, and how far the car has come)
  zoneHud() {
    let el = document.getElementById('czTag'); if (!el) { const fb = document.getElementById('fbTag'); if (!fb) return; el = document.createElement('div'); el.id = 'czTag'; el.className = 'cztag'; fb.after(el); }
    const c = G.car; if (c && this.lastOdo) this.odo = (this.odo || 0) + Math.min(50, Math.hypot(c.x - this.lastOdo[0], c.z - this.lastOdo[1])); this.lastOdo = c ? [c.x, c.z] : null;
    this.hudT = (this.hudT || 0) - 1; if (this.hudT > 0 && el._t) return; this.hudT = 15; const nm = this.roadName() || (this.place && this.place.name) || 'The Earth', left = G.T && G.T.route && G.T.route.kind === 'race' && !G.void86 && this.raceLeft ? this.raceLeft() : null, s = nm + ' · ' + (left != null ? (left / 1000).toFixed(1) + ' km to the finish' : ((this.odo || 0) / 1000).toFixed(1) + ' km');
    if (el._t !== s) { el._t = s; el.textContent = s; } if (el.hidden) el.hidden = false;
  },
  // ---- the HUD's map: the roads round the car, north up ----
  drawMap(cv) {
    const dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth || 200, H = cv.clientHeight || 160; if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = cv.getContext('2d'), c = G.car; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); if (!c) return; const sc = Math.min(W, H) / 900, ox = W / 2, oy = H / 2;
    g.lineCap = 'round'; g.lineJoin = 'round';
    for (const pass of [0, 1]) for (const t of this.tiles.values()) { if (t.st !== 2 || !t.roads) continue; const s = 1 / t.isc;
      for (const R of t.roads) { if (pass === 0 ? R.rank > 4 : R.rank <= 4) continue; g.strokeStyle = R.rank <= 2 ? 'rgba(240,190,70,.95)' : R.rank <= 4 ? 'rgba(235,235,230,.9)' : 'rgba(200,200,200,.55)'; g.lineWidth = R.rank <= 2 ? 3 : R.rank <= 4 ? 2.2 : 1.2; g.beginPath();
        for (let k = 0; k < R.x.length; k++) { const x = ox + ((t.px + R.x[k] * s) - c.x) * sc, y = oy + ((t.pz + R.z[k] * s) - c.z) * sc; if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); } }
    if (G.T && G.T.route && this.routeMap) this.routeMap(g, c, sc, ox, oy); // (round 90: a race's route and its gates)
    g.save(); g.translate(ox, oy); g.rotate(-c.psi + Math.PI); g.fillStyle = '#e0a400'; g.strokeStyle = '#111'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -7); g.lineTo(5, 6); g.lineTo(0, 3); g.lineTo(-5, 6); g.closePath(); g.fill(); g.stroke(); g.restore();
    g.fillStyle = 'rgba(255,255,255,.85)'; g.font = 'bold 10px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText('N', W - 12, 14);
  },
  // ---- the artifact's places, packed: each a file of the answers the map's servers gave for it ----
  async packLoad(id) {
    this.packs = this.packs || new Map(); if (this.packs.has(id)) return this.packs.get(id);
    const P = (async () => { const r = await fetch('real/e89/' + id + '.json'); if (!r.ok) throw new Error('nopack'); const J = JSON.parse(await rwGunzip(await r.arrayBuffer())), M = new Map(); for (const k in J.e) M.set(k, J.e[k]); for (let i = 1; i < (J.parts || 1); i++) { const r2 = await fetch('real/e89/' + id + '_' + i + '.json'); if (r2.ok) { const J2 = JSON.parse(await rwGunzip(await r2.arrayBuffer())); for (const k in J2.e) M.set(k, J2.e[k]); } } return M; })(); /* (round 90: gzipped, as the courses' packs are - see rwGunzip - or plain) */
    this.packs.set(id, P); P.then(M => { P.done = M; }, () => this.packs.delete(id)); return P;
  },
  packBytes(url, range) { if (!this.packs) return null; const key = url + (range ? '|' + range[0] + '-' + range[1] : ''); for (const P of this.packs.values()) { const M = P.done; if (M && M.has(key)) { const s = atob(M.get(key)), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; } } return null; },
  packGet(w, m) { let s = null; if (this.packs) { const key = m.url + (m.range ? '|' + m.range[0] + '-' + m.range[1] : ''); for (const P of this.packs.values()) { const M = P.done; if (M && M.has(key)) { s = M.get(key) || ''; break; } } } w.postMessage({ k: 'packed', id: m.id, b64: s }); } // (the text as packed: the worker decodes it, off the page's thread; null: not packed, past the place's edge; '': not there)
};
const E89_SURF = ['tarmac', 'gravel', 'dirt', 'stone'];
// ---- the Earth's map: the world to pick a place on (or a place found by name, or one of the game's), then drive ----
const E89UI = {
  el: null, cv: null, g: null, z: 3, cx: 0, cy: 0, T: new Map(), pin: null, ptr: new Map(), drag: null, busy: false,
  px(lat, lon, z) { const [x, y] = rwTileXY(z, lat, lon); return [x * 256, y * 256]; },
  ll(x, y, z) { return rwTileLL(z, x / 256, y / 256); },
  build() {
    if (this.el) return; const d = document.createElement('div'); d.id = 'earthMap'; d.hidden = true; const packed = EARTH.packed();
    d.innerHTML = `<div class="rmTop"><input id="emFind" type="search" placeholder="Find a place on Earth" enterkeyhint="search" autocomplete="off" spellcheck="false"><button id="emGo" class="ghostbtn" type="button">Find</button><button id="emClose" class="ghostbtn" type="button">Close</button></div>
<div id="emHits" class="rmHits" hidden></div><canvas id="emCv"></canvas><div class="rmZoom" id="emZoom"><button id="emIn" type="button" aria-label="Zoom in">+</button><button id="emOut" type="button" aria-label="Zoom out">−</button></div>
<div class="rmBar"><p class="emHead"><b>The Earth</b> · drive anywhere at 1:1, untimed: the roads, bridges, tunnels, buildings, water and land are built round you as you go.</p>
<div class="row emPlaces" id="emPlaces"></div><p id="emSay" class="small"></p>
<div class="row"><button id="emDrive" class="go" type="button" disabled>Drive here</button></div>
<div id="emProg" class="rmProg" hidden><i></i></div>
<p class="rmAttr">Roads, buildings, water and land cover: <a href="https://overturemaps.org" target="_blank" rel="noopener">Overture Maps Foundation</a> (ODbL; © OpenStreetMap contributors and others). Heights: <a href="https://mapterhorn.com" target="_blank" rel="noopener">Mapterhorn</a>, AWS Terrain Tiles. From space: <a href="https://s2maps.eu" target="_blank" rel="noopener">Sentinel-2 cloudless - https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2016 &amp; 2017)</a>. Map: © OpenStreetMap contributors.</p></div>`;
    document.body.appendChild(d); this.el = d; this.cv = d.querySelector('#emCv'); this.g = this.cv.getContext('2d');
    const on = (id, f) => d.querySelector(id).addEventListener('click', f);
    on('#emClose', () => this.close()); on('#emIn', () => this.zoomBy(1)); on('#emOut', () => this.zoomBy(-1)); on('#emGo', () => this.find()); on('#emDrive', () => { if (this.pin) this.go(this.pin[0], this.pin[1], this.pin[2] || ''); });
    d.querySelector('#emFind').addEventListener('keydown', e => { if (e.key === 'Enter') this.find(); });
    const cv = this.cv; cv.addEventListener('pointerdown', e => this.down(e)); cv.addEventListener('pointermove', e => this.move(e)); cv.addEventListener('pointerup', e => this.up(e)); cv.addEventListener('pointercancel', e => this.up(e, true));
    cv.addEventListener('wheel', e => { e.preventDefault(); const r = cv.getBoundingClientRect(); this.zoomAt(e.deltaY < 0 ? 1 : -1, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    window.addEventListener('resize', () => { if (!this.el.hidden) this.draw(); });
    const st = document.createElement('style'); st.textContent = `#earthMap{position:fixed;inset:0;z-index:60;background:#0d0f12;display:flex;flex-direction:column;color:#eee}#earthMap[hidden]{display:none}#emCv{flex:1;min-height:0;width:100%;touch-action:none;cursor:crosshair;display:block}#earthMap.packed #emCv,#earthMap.packed #emZoom,#earthMap.packed .rmTop input,#earthMap.packed #emGo{display:none}#earthMap.packed .rmBar{flex:1}
#earthMap button{color:#eee;background:#20242a;border:1px solid #4a4f57;border-radius:8px;padding:8px 12px;font:inherit;flex:0 0 auto;width:auto;min-width:0;cursor:pointer}#earthMap button:disabled{opacity:.5}#earthMap button.go{background:#e0a400;color:#111;border-color:#e0a400;font-weight:600}#earthMap button[aria-pressed="true"]{background:#e0a400;color:#111;border-color:#e0a400}
.emPlaces{display:flex;gap:6px;flex-wrap:wrap}.emHead{margin:4px 0 8px}#earthMap .rmBar a{color:inherit}#earthMap .rmBar a.ghostbtn{display:inline-block;padding:8px 12px;border:1px solid #4a4f57;border-radius:8px;text-decoration:none}`;
    document.head.appendChild(st);
    const box = d.querySelector('#emPlaces'); for (const p of E89_PLACES) { if (packed && !p.pack) continue; const b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.addEventListener('click', () => { this.pin = [p.lat, p.lon, p.name, p]; if (!packed) { this.z = 14; const [x, y] = this.px(p.lat, p.lon, 14); this.cx = x; this.cy = y; this.draw(); } this.mark(); }); box.appendChild(b); }
    if (packed) { d.classList.add('packed'); const a = document.createElement('p'); a.className = 'small'; a.innerHTML = 'Inside Claude the game cannot reach the map’s servers, so here the Earth is the places packed with the game, each some kilometres round. The whole Earth is on the game’s website: <a class="ghostbtn" href="https://kimaiden1408.github.io/seed-rally-86/#earth" target="_blank" rel="noopener">Drive the whole Earth (opens the game’s website)</a>'; box.after(a); }
  },
  open() { this.build(); this.el.hidden = false; if (!this.cx) { this.z = 3; const [x, y] = this.px(30, 20, 3); this.cx = x; this.cy = y; } this.mark(); this.draw(); this.say(EARTH.packed() ? 'Pick a place to drive.' : 'Tap the map where you want to start (zoom in to pick a road), find a place by name, or pick one below.'); },
  close() { if (this.el) this.el.hidden = true; },
  say(t) { const e = this.el && this.el.querySelector('#emSay'); if (e) e.textContent = t; },
  prog(f) { const e = this.el.querySelector('#emProg'); e.hidden = f == null; if (f != null) e.firstChild.style.width = Math.round(f * 100) + '%'; },
  mark() { const b = this.el.querySelector('#emDrive'); b.disabled = !this.pin || this.busy; for (const x of this.el.querySelectorAll('#emPlaces button')) x.setAttribute('aria-pressed', this.pin && this.pin[2] === x.textContent ? 'true' : 'false');
    if (this.pin) this.say(`${this.pin[2] ? this.pin[2] + ': ' : ''}${this.pin[0].toFixed(4)}, ${this.pin[1].toFixed(4)}. The car starts on the nearest road.`); },
  zoomBy(d) { this.zoomAt(d, this.cv.clientWidth / 2, this.cv.clientHeight / 2); },
  zoomAt(d, sx, sy) { const z2 = clamp(this.z + d, 2, 18); if (z2 === this.z) return; const W = this.cv.clientWidth, H = this.cv.clientHeight, wx = this.cx + sx - W / 2, wy = this.cy + sy - H / 2, f = 2 ** (z2 - this.z); this.cx = wx * f - (sx - W / 2); this.cy = wy * f - (sy - H / 2); this.z = z2; this.draw(); },
  down(e) { const r = this.cv.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; this.cv.setPointerCapture(e.pointerId); this.ptr.set(e.pointerId, [sx, sy]); if (this.ptr.size === 2) { const [a, b] = [...this.ptr.values()]; this.pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), z: this.z }; this.drag = null; return; } this.drag = { sx, sy, cx: this.cx, cy: this.cy, moved: false }; },
  move(e) { if (!this.ptr.has(e.pointerId)) return; const r = this.cv.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top; this.ptr.set(e.pointerId, [sx, sy]);
    if (this.pinch && this.ptr.size === 2) { const [a, b] = [...this.ptr.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), want = Math.round(this.pinch.z + Math.log2(d / this.pinch.d)); if (want !== this.z) this.zoomAt(want - this.z, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); return; }
    const D = this.drag; if (!D) return; if (Math.hypot(sx - D.sx, sy - D.sy) > 5) D.moved = true; if (D.moved) { this.cx = D.cx - (sx - D.sx); this.cy = D.cy - (sy - D.sy); this.draw(); } },
  up(e, cancel) { this.ptr.delete(e.pointerId); if (this.ptr.size < 2) this.pinch = null; const D = this.drag; this.drag = null; if (!D || cancel || D.moved) return; const W = this.cv.clientWidth, H = this.cv.clientHeight, [la, lo] = this.ll(this.cx - W / 2 + D.sx, this.cy - H / 2 + D.sy, this.z);
    this.pin = [la, lo, '']; if (this.z < 12) this.zoomAt(Math.min(4, 14 - this.z), D.sx, D.sy); this.mark(); this.draw(); },
  async find() { const q = this.el.querySelector('#emFind').value.trim(), box = this.el.querySelector('#emHits'); if (!q) return; box.hidden = false; box.textContent = 'Searching…';
    try { const L = await RWNet.search(q, I18N && I18N.lang); box.textContent = ''; if (!L.length) { box.textContent = 'Nothing found by that name.'; return; }
      for (const p of L) { const b = document.createElement('button'); b.type = 'button'; b.textContent = p.name; b.addEventListener('click', () => { box.hidden = true; this.z = 15; const [x, y] = this.px(p.lat, p.lon, 15); this.cx = x; this.cy = y; this.pin = [p.lat, p.lon, p.name.split(',')[0]]; this.mark(); this.draw(); }); box.appendChild(b); } }
    catch (e) { box.textContent = 'The search could not be reached just now.'; } },
  draw() { if (EARTH.packed()) return; const cv = this.cv, dpr = Math.min(2, window.devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return; if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    const g = this.g; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#1a1d21'; g.fillRect(0, 0, W, H); const z = this.z, n = 2 ** z, x0 = this.cx - W / 2, y0 = this.cy - H / 2;
    for (let ty = Math.floor(y0 / 256); ty <= Math.floor((y0 + H) / 256); ty++) for (let tx = Math.floor(x0 / 256); tx <= Math.floor((x0 + W) / 256); tx++) { if (ty < 0 || ty >= n) continue; const wx = ((tx % n) + n) % n, key = z + '/' + wx + '/' + ty; let im = this.T.get(key);
      if (!im) { im = new Image(); im.referrerPolicy = 'strict-origin-when-cross-origin'; im.onload = () => this.draw(); im.src = `https://tile.openstreetmap.org/${key}.png`; this.T.set(key, im); if (this.T.size > 400) this.T.delete(this.T.keys().next().value); }
      if (im.complete && im.naturalWidth) g.drawImage(im, tx * 256 - x0, ty * 256 - y0, 256, 256); }
    if (this.pin) { const [x, y] = this.px(this.pin[0], this.pin[1], z), sx = x - x0, sy = y - y0; g.fillStyle = '#e0a400'; g.strokeStyle = '#111'; g.lineWidth = 2; g.beginPath(); g.arc(sx, sy - 14, 9, Math.PI * 0.85, Math.PI * 2.15); g.lineTo(sx, sy); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc(sx, sy - 14, 3.2, 0, 7); g.fill(); } },
  // (the place made the stage: the packed place's answers loaded first in the artifact; the land and roads round the
  // start built; then the run)
  async go(lat, lon, name) {
    if (this.busy) return; this.busy = true; this.mark(); const P = this.pin && this.pin[3];
    try { if (EARTH.packed()) { if (!P || !P.pack) throw new Error('nopack'); this.say('Opening the place…'); this.prog(0.02); await EARTH.packLoad(P.pack); }
      await EARTH.start(lat, lon, name, (f, t) => { this.prog(f); this.say(`${t}… ${Math.round(f * 100)}%`); });
      this.prog(null); this.close(); lsSet('sr86.earthLast', { lat, lon, name: name || '' }); startRun();
    } catch (e) { this.prog(null); const m = e && e.message; this.say(m === 'noroad' ? 'No road to drive near there: pick a place nearer a road.' : m === 'nopack' ? 'That place is not packed with the game here.' : m === 'noworker' ? 'This browser cannot build the Earth (no web workers).' : 'The map’s servers could not be reached just now. Try again in a moment.'); EARTH.drop(); }
    finally { this.busy = false; this.mark(); } }
};
