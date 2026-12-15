// ==== ROUND 104: THE GAME'S OWN PERFORMANCE ANALYSER (claude/performance-analyser-2026-12.md) ====
// Where each frame's time goes, in every mode and on every setting, and what is drawn. Each part of the game's work is
// timed as it runs: its own time, and with what it calls (the physics within the run's update, the culling within the
// drawing). The drawing is counted (draw calls and triangles; the sky's, the world's and the car's apart), with the
// graphics card's own time where the browser gives it (WebGL2's timer queries). On demand: what is drawn by kind (land,
// roads, buildings, plants, props, cars...), what is held (buffers, textures, the heap), and what each kind costs on
// this device, found by leaving it out for a moment and timing the frames without it. Shown live in a small panel
// (Settings > Performance analyser, Shift+F8, or ?perf in the address). Its benchmark drives the car for half a minute
// (the stages' own driver, or on the Earth along its roads) and writes a report to copy. Nothing is timed while it is
// off: the timing wrappers are put round the game's functions when it starts and taken off when it stops.
const PERF_SKIP = new Set(['who', 'perfTag', 'perfW', 'add', 'make', 'set', 'apply', 'call', 'forEach', 'map', 'Error', 'hookAdd']);
const PERF_CAT = { game: 'Game loop', sim: 'Simulation', car: 'Your car', world: 'World', cull: 'Culling', draw: 'Drawing', fx: 'Effects', sound: 'Sound', ui: 'Interface', bench: 'Benchmark driver' };
const Perf = {
  on: false, W: [], L: [], ix: new Map(), cat: [], isLoad: [], NL: 128, S: null, dp: 0, sI: new Int32Array(64), sT: new Float64Array(64), sC: new Float64Array(64),
  F: [], fN: 900, cur: null, rec: null, fnow: 0, pnow: 0, skip: 0, hudEl: null, hudT: 0, gl: null, tq: null, tqs: [], gq: [], fq: null, qOn: null,
  auto: null, loads: [], longs: [], lo: null, last: null, r0: null, ph0: null, add0: null, sh0: null, busy: false,
  // (the parts timed: what, its label and its kind. A part's label is what the report calls it; where it is called from
  // does not matter - its own time is what it takes less what the parts it calls take)
  parts() { const o = (v, k, l, c) => [v, k, l, c], w = window;
    return [o(w, 'frame', 'frame', 'game'), o(w, 'pollInput', 'input', 'game'), o(MP, 'tick', 'network', 'game'), o(w, 'updateFlyover', 'menu scene', 'world'), o(w, 'runDemo', 'menu demo car', 'game'),
      o(Replay, 'update', 'replay playback', 'game'), o(w, 'updateRun', 'run update (its own)', 'game'), o(w, 'physics', 'physics step (its own)', 'sim'), o(w, 'stepCar', 'car physics', 'car'),
      o(MP, 'stepRivals', 'rival cars', 'sim'), o(RX, 'frame', 'rallycross', 'sim'), o(MP, 'frame', 'race', 'sim'), o(RaceEvents, 'frame', 'race events', 'sim'), o(Duel, 'update', 'duel', 'sim'),
      o(w, 'processEvents', 'events', 'sim'), o(Damage, 'tick', 'damage', 'car'), o(CarDmg, 'update', 'body damage', 'car'), o(w, 'wvTick', 'detailed wheels', 'car'), o(Wipers, 'update', 'wipers', 'car'),
      o(CarLights, 'update', 'car lights', 'car'), o(CarShade, 'frame', 'car shadows', 'car'),
      o(EARTH, 'tick', 'earth (its own)', 'world'), o(EARTH, 'pump', 'earth streaming', 'world'), o(w, 'e103Step', 'earth plants', 'world'), o(W86, 'tick', 'shuto network', 'world'), o(w, 'updateCrowd', 'crowd', 'world'),
      o(Env, 'update', 'environment', 'world'), o(w, 'updateCamera', 'camera', 'game'), o(w, 'updateHud', 'hud', 'ui'), o(SimHud, 'frame', 'sim hud', 'ui'), o(CoDriver, 'feel', 'co-driver', 'ui'),
      o(SSFlags, 'update', 'flags', 'ui'), o(Coach, 'step', 'coach', 'ui'), o(Moves, 'update', 'moves', 'ui'), o(RaceLine, 'update', 'racing line', 'ui'), o(RivalGhosts, 'update', 'ghosts', 'ui'),
      o(Rec, 'tick', 'replay recording', 'game'), o(Snd, 'update', 'sound', 'sound'), o(w, 'engineFx', 'engine sound', 'sound'), o(Particles, 'update', 'particles', 'fx'), o(Debris, 'update', 'debris', 'fx'),
      o(Stones, 'update', 'stones', 'fx'), o(ScreenFx, 'update', 'windscreen', 'fx'), o(Atmos, 'update', 'atmosphere', 'fx'), o(Precip, 'update', 'rain and snow', 'fx'),
      o(w, 'render', 'render (its own)', 'draw'), o(w, 'cullChunks', 'culling (its own)', 'cull'), o(w, 'cullInstances', 'culling chunks', 'cull'), o(w, 'cullPools', 'culling pools', 'cull'),
      o(ScreenFx, 'prepare', 'windscreen maps', 'draw'), o(ScreenFx, 'draw', 'windscreen draw', 'draw'),
      // (the loading: timed when it happens, kept apart from the frames)
      o(w, 'startRun', 'load: run start', 'game'), o(w, 'generateStage', 'load: stage generated', 'world'), o(w, 'layStage', 'load: stage laid', 'world'), o(w, 'buildGround', 'load: ground', 'world'),
      o(w, 'buildStage', 'load: stage built', 'world'), o(EARTH, 'buildStage', 'load: earth stage', 'world'), o(w, 'buildProps', 'load: props', 'world'), o(w, 'buildCrowd', 'load: crowd', 'world'),
      o(w, 'flushPlants', 'load: plants', 'world'), o(w, 'buildCarMesh', 'load: car model', 'car'), o(w, 'rwStageOf', 'load: real course', 'world')]; },
  // (a label's number, its kind, whether it is a loading step)
  id(l, c) { let i = this.ix.get(l); if (i !== undefined) return i; i = this.L.length; if (i >= this.NL) return this.NL - 1; this.ix.set(l, i); this.L.push(l); this.cat.push(c || 'game'); this.isLoad.push(/^load:/.test(l)); return i; },
  wrap(o, k, l, c) { const f = o && o[k]; if (typeof f !== 'function' || f.__perf) return; const P = this, i = this.id(l, c);
    const perfW = function () { if (!P.on) return f.apply(this, arguments); if (i === 0) P.fnow = arguments[0]; const d = P.enter(i); try { return f.apply(this, arguments); } finally { P.exit(d); } };
    perfW.__perf = f; try { o[k] = perfW; if (o[k] === perfW) this.W.push([o, k, f]); } catch (e) { } },
  enter(i) { const d = this.dp++; if (d >= 64) { this.dp = 64; return 63; } this.sI[d] = i; this.sC[d] = 0; this.sT[d] = performance.now(); return d; },
  exit(d) { const t = performance.now() - this.sT[d], i = this.sI[d]; this.dp = d; if (d > 0) this.sC[d - 1] += t;
    if (this.isLoad[i]) { this.loads.push({ l: this.L[i], ms: +t.toFixed(1), self: +(t - this.sC[d]).toFixed(1), at: Math.round(performance.now()) }); if (this.loads.length > 80) this.loads.shift(); return; }
    let k = i; if (d === 0 && i !== 0) { const l = '(between frames) ' + this.L[i]; k = this.ix.get(l); if (k === undefined) k = this.id(l, this.cat[i]); }
    const S = this.S, b = k * 3; S[b] += t - this.sC[d]; S[b + 1] += t; S[b + 2]++; if (i === 0 && d === 0) this.frameEnd(t); },
  start() { if (this.on) return; this.S = new Float64Array(this.NL * 3); this.dp = 0; this.id('frame', 'game');
    for (const [o, k, l, c] of this.parts()) this.wrap(o, k, l, c); this.wrapCar(); this.wrapRender(); this.wrapShadows(); this.hookAdd(); this.gpuInit(); this.F.length = 0; this.skip = 0; this.pnow = 0; this.on = true;
    try { if (!this.lo && typeof PerformanceObserver !== 'undefined' && (PerformanceObserver.supportedEntryTypes || []).includes('longtask')) { this.lo = new PerformanceObserver(L => { for (const e of L.getEntries()) { this.longs.push([Math.round(e.startTime), Math.round(e.duration)]); if (this.longs.length > 3000) this.longs.splice(0, 1000); } }); this.lo.observe({ type: 'longtask', buffered: false }); } } catch (e) { this.lo = null; } },
  stop() { this.autoOff(); this.on = false; for (const [o, k, f] of this.W.reverse()) { try { o[k] = f; } catch (e) { } } this.W.length = 0; if (this.r0) { renderer.render = this.r0; this.r0 = null; } if (this.sh0) { renderer.shadowMap.render = this.sh0; this.sh0 = null; } if (this.add0) { THREE.Object3D.prototype.add = this.add0; this.add0 = null; }
    this.dp = 0; if (this.lo) { try { this.lo.disconnect(); } catch (e) { } this.lo = null; } for (const g of this.gq) for (const q of g.qs) try { this.gl.deleteQuery(q); } catch (e) { } this.gq.length = 0; this.fq = null; },
  // (the drawing: each render call timed and counted - the sky's, the world's, the car's apart - and the graphics card's
  // time for it asked for)
  wrapRender() { if (this.r0) return; const r0 = this.r0 = renderer.render, P = this, iS = this.id('draw sky', 'draw'), iW = this.id('draw world', 'draw'), iC = this.id('draw car', 'draw'), iO = this.id('draw other', 'draw');
    renderer.render = function (sc, cam) { if (!P.on) return r0.call(this, sc, cam); const i = sc === scene ? iW : sc === carScene ? iC : typeof bgScene !== 'undefined' && sc === bgScene ? iS : iO, inf = renderer.info.render, auto = renderer.info.autoReset, c0 = inf.calls, t0 = inf.triangles;
      P.gpuBegin(); const d = P.enter(i); try { return r0.call(this, sc, cam); } finally { P.exit(d); P.gpuEnd(); const f = P.cur || (P.cur = { calls: 0, tris: 0, wc: 0, wt: 0 }), dc = auto ? inf.calls : inf.calls - c0, dt = auto ? inf.triangles : inf.triangles - t0; f.calls += dc; f.tris += dt; if (i === iW) { f.wc += dc; f.wt += dt; } } }; },
  // (your car's model brought up to the physics each frame: a method of the car's own)
  wrapCar() { if (G.mesh && typeof G.mesh.sync === 'function' && !G.mesh.sync.__perf) this.wrap(G.mesh, 'sync', 'car model update', 'car'); },
  // (the shadows' pass - the scene drawn again into the shadow map, within the world's drawing - timed apart, and the
  // graphics card's time for it too)
  wrapShadows() { const sm = renderer.shadowMap; if (this.sh0 || !sm || typeof sm.render !== 'function') return; const s0 = this.sh0 = sm.render, P = this, i = this.id('draw shadows', 'draw');
    sm.render = function () { if (!P.on) return s0.apply(this, arguments); const g = !!P.qOn; if (g) P.gpuEnd(); P.gpuBegin('sh'); const d = P.enter(i); try { return s0.apply(this, arguments); } finally { P.exit(d); P.gpuEnd(); if (g) P.gpuBegin(); } }; },
  // (what made each mesh put into the scene while the analyser is on: the two functions nearest the call, the second
  // with its line in the page - so a kind reads as the code that builds it)
  hookAdd() { if (this.add0) return; const a0 = this.add0 = THREE.Object3D.prototype.add, P = this;
    THREE.Object3D.prototype.add = function () { if (P.on) for (let j = 0; j < arguments.length; j++) { const o = arguments[j]; if (o && (o.isMesh || o.isPoints || o.isLine) && !o.userData.pk) o.userData.pk = P.who(); } return a0.apply(this, arguments); }; },
  who() { const out = []; try { const L = String(new Error().stack || '').split('\n'); for (const l of L) { const m = /at (?:new )?(?:[\w$]+\.)*([\w$<>]+) \((?:.*?):(\d+):\d+\)/.exec(l); if (!m || PERF_SKIP.has(m[1])) continue; out.push(m[1] + ':' + m[2]); if (out.length === 2) break; } } catch (e) { }
    return out.length ? out.join(' ← ') : 'unknown'; },
  // (the graphics card's own time, where the browser has WebGL2's timer queries: each render call's, read a few
  // frames late as the card finishes, summed for its frame)
  gpuInit() { if (this.tq !== null) return; this.tq = false; try { const gl = this.gl = renderer.getContext(); if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) this.tq = gl.getExtension('EXT_disjoint_timer_query_webgl2') || false; } catch (e) { this.tq = false; } },
  gpuBegin(tag) { if (!this.tq || this.qOn) return; const gl = this.gl, q = this.tqs.pop() || gl.createQuery(); try { gl.beginQuery(this.tq.TIME_ELAPSED_EXT, q); this.qOn = q; this.qTag = tag || ''; } catch (e) { this.tqs.push(q); } },
  gpuEnd() { const q = this.qOn; if (!q) return; this.qOn = null; try { this.gl.endQuery(this.tq.TIME_ELAPSED_EXT); (this.fq || (this.fq = [])).push(q); q.__t = this.qTag; } catch (e) { this.tqs.push(q); } },
  gpuRead() { if (!this.tq || !this.gq.length) return; const gl = this.gl; let dis = false; try { dis = gl.getParameter(this.tq.GPU_DISJOINT_EXT); } catch (e) { }
    while (this.gq.length) { const g = this.gq[0]; if (!g.qs.every(q => gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE))) { if (this.gq.length > 12) { this.gq.shift(); for (const q of g.qs) this.tqs.push(q); continue; } break; }
      this.gq.shift(); let ns = 0, sh = 0; for (const q of g.qs) { const v = gl.getQueryParameter(q, gl.QUERY_RESULT); ns += v; if (q.__t === 'sh') sh += v; this.tqs.push(q); } if (!dis) { g.rec.gpu = ns / 1e6; g.rec.gpuSh = sh / 1e6; } } },
  // (a frame done: its parts' times, its drawing and its gap from the last kept - the last fN frames, and a recording's)
  frameEnd(ms) { const S = this.S, f = this.cur || { calls: 0, tris: 0, wc: 0, wt: 0 }; this.cur = null;
    if (!f.calls && ms < 0.5) { this.skip++; S[0] = S[1] = S[2] = 0; return; } // (a frame the game left out: the lowest setting's steady 30)
    const now = this.fnow || performance.now(), iv = this.pnow ? now - this.pnow : null; this.pnow = now;
    const m = renderer.info.memory, rec = { t: performance.now(), ms, iv, calls: f.calls, tris: f.tris, wc: f.wc, wt: f.wt, gpu: null, gpuSh: null, prog: renderer.info.programs ? renderer.info.programs.length : 0, tex: m.textures, geo: m.geometries, s: S.slice(0, this.L.length * 3) };
    S.fill(0); if (this.fq) { this.gq.push({ rec, qs: this.fq }); this.fq = null; } this.gpuRead();
    this.F.push(rec); if (this.F.length > this.fN) this.F.shift(); if (this.rec) this.rec.F.push(rec);
    if (this.hudEl && rec.t - this.hudT > 250) { this.hudT = rec.t; try { this.hudDraw(); } catch (e) { } } },
  // ---- what the world draws, by kind ----
  // (each mesh's kind: the plants, the far trees, the land; the Earth's and the Shuto network's materials by their
  // names; the stage's ground and road chunks; a pool by what made it; the cars; then by where it hangs and what it is)
  kinds() { const N = new Map(), add = (M, pre) => { if (!M) return; for (const k in M) { const v = M[k]; if (Array.isArray(v)) v.forEach((q, j) => { if (q && q.isMaterial) N.set(q, pre + k + (v.length > 1 ? j : '')); }); else if (v && v.isMaterial) N.set(v, pre + k); } };
    if (EARTH.on) add(EARTH.mats, 'earth '); if (W86.on) add(W86.mats, 'shuto '); const ch = new Set(); for (const c of stageChunks) if (c && c.m) ch.add(c.m);
    const own = G.mesh && G.mesh.root, roots = new Map([[stageGroup, 'stage'], [EARTH.root, 'earth'], [Atmos.dome, 'sky']]); return { N, ch, own, roots }; },
  kindOf(o, K) { const mat = Array.isArray(o.material) ? o.material[0] : o.material, ck = mat && mat.customProgramCacheKey ? String(mat.customProgramCacheKey()) : '';
    if (/sr86-plant/.test(ck)) return 'plants'; if (mat && mat.userData && mat.userData.far) return 'trees far'; if (/e91land/.test(ck)) return 'land'; const nm = mat && K.N.get(mat); if (nm) return nm;
    if (K.ch.has(o)) return 'stage ground and road';
    let p = o, top = ''; while (p) { if (p === K.own) return 'car (yours)'; if (p.userData && p.userData.carRoot) return 'cars (others)'; if (p === carScene) return 'car (yours)'; const r = K.roots.get(p); if (r && !top) top = r; p = p.parent; }
    if (o.userData && o.userData.pk) return (top || 'other') + ': ' + o.userData.pk;
    if (o.isPoints) return (top || 'other') + ' glows and particles'; if (o.isLine || o.isLineSegments) return (top || 'other') + ' lines'; if (o.isSprite) return (top || 'other') + ' sprites';
    return (top || 'other') + (o.isInstancedMesh ? ' instanced ' : ' ') + (mat ? mat.type.replace(/Mesh|Material/g, '').toLowerCase() : '?') + (o.name ? ' ' + o.name : ''); },
  // (what is in view now, by kind: triangles - times the instances - draw calls, instances; all: in view or not)
  scene(all) { const out = new Map(), K = this.kinds(), fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)), sp = new THREE.Sphere();
    const take = (root, inView) => root.traverseVisible(o => { if (!(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.geometry) return; const g = o.geometry;
      if (inView && o.frustumCulled !== false) { if (!g.boundingSphere) g.computeBoundingSphere(); if (g.boundingSphere) { sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld); if (!fr.intersectsSphere(sp)) return; } }
      const n = o.isInstancedMesh ? o.count : 1; if (!n) return; const dr = g.drawRange, cnt = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0, per = Math.min(cnt, dr && isFinite(dr.count) ? dr.count : cnt) / (o.isPoints ? 1 : o.isLine ? 2 : 3);
      const k = this.kindOf(o, K), e = out.get(k) || { tri: 0, calls: 0, inst: 0, meshes: 0, objs: [] }; e.tri += per * n; e.calls += Array.isArray(o.material) && g.groups && g.groups.length ? g.groups.length : 1; e.inst += n; e.meshes++; e.objs.push(o); out.set(k, e); });
    take(scene, !all); take(carScene, false);
    return [...out.entries()].sort((a, b) => b[1].tri - a[1].tri).map(([k, e]) => ({ k, tri: Math.round(e.tri), calls: e.calls, inst: e.inst, meshes: e.meshes, objs: e.objs })); },
  sceneOut(L) { return L.map(e => ({ k: e.k, tri: e.tri, calls: e.calls, inst: e.inst, meshes: e.meshes })); },
  // (what is held: the renderer's counts, the buffers in the scene (each geometry once) and the instance pools', the
  // heap where the browser gives it, and each world's own counts)
  memory() { const seen = new Set(), bufs = new Set(); let geo = 0, gb = 0; const buf = a => { const arr = a && (a.isInterleavedBufferAttribute ? a.data && a.data.array : a.array); if (arr && arr.buffer && !bufs.has(arr.buffer)) { bufs.add(arr.buffer); gb += arr.buffer.byteLength; } };
    const add = g => { if (!g || seen.has(g)) return; seen.add(g); geo++; for (const k in g.attributes) buf(g.attributes[k]); if (g.index) buf(g.index); };
    scene.traverse(o => add(o.geometry)); carScene.traverse(o => add(o.geometry)); let pi = 0, pb = 0; for (const P of stagePools) { pi += P.n; pb += P.n * ((P.C ? 12 : 0) + 64) * (P.lo ? 2 : 1); }
    const m = renderer.info.memory, pm = performance.memory, E = EARTH.on ? { tiles: EARTH.tiles.size, nodes: EARTH.nodes.size, jobs: EARTH.jobs.size, plantJobs: (EARTH.e103Q || []).length, built: EARTH.stats.built, buildMs: Math.round(EARTH.stats.ms) } : null;
    return { geometries: m.geometries, textures: m.textures, programs: renderer.info.programs ? renderer.info.programs.length : null, sceneGeos: geo, sceneBufMB: +(gb / 1048576).toFixed(1), pools: stagePools.length, poolInstances: pi, poolGpuMB: +(pb / 1048576).toFixed(1),
      chunks: stageChunks.length, heapMB: pm ? Math.round(pm.usedJSHeapSize / 1048576) : null, heapLimitMB: pm ? Math.round(pm.jsHeapSizeLimit / 1048576) : null, earth: E }; },
  memSample() { const pm = performance.memory, m = renderer.info.memory; return [Math.round(performance.now()), pm ? +(pm.usedJSHeapSize / 1048576).toFixed(1) : null, m.geometries, m.textures, EARTH.on ? EARTH.tiles.size : 0, stagePools.length]; },
  // ---- a report from frames (the ones kept, or a recording's) ----
  report(F, extra) { F = F || this.F; const n = F.length; if (!n) return Object.assign({ frames: 0 }, extra || {});
    const q = (a, p) => { if (!a.length) return 0; const b = Float64Array.from(a).sort(); return b[Math.min(b.length - 1, Math.floor(b.length * p))]; }, r2 = v => +(+v).toFixed(2), NL = this.L.length;
    const ms = F.map(f => f.ms), ivs = F.map(f => f.iv).filter(v => v != null), span = (F[n - 1].t - F[0].t) / 1000, parts = [], cats = {};
    for (let i = 0; i < NL; i++) { if (this.isLoad[i]) continue; let sS = 0, sI = 0, nc = 0; const inc = new Float64Array(n); for (let j = 0; j < n; j++) { const s = F[j].s; if (s.length <= i * 3) continue; sS += s[i * 3]; inc[j] = s[i * 3 + 1]; sI += inc[j]; nc += s[i * 3 + 2]; }
      if (!nc) continue; const p = { part: this.L[i], cat: this.cat[i], self: r2(sS / n), incl: r2(sI / n), p90: r2(q(inc, 0.9)), p99: r2(q(inc, 0.99)), max: r2(Math.max(...inc)), calls: +(nc / n).toFixed(1) }; parts.push(p); cats[p.cat] = (cats[p.cat] || 0) + sS / n; }
    parts.sort((a, b) => b.self - a.self); for (const k in cats) cats[k] = r2(cats[k]);
    const gp = F.map(f => f.gpu).filter(v => v != null), med = q(ms, 0.5), worst = F.map((f, j) => [f.ms, j]).sort((a, b) => b[0] - a[0]).slice(0, 8).map(([v, j]) => { const f = F[j], top = []; for (let i = 1; i < Math.min(NL, f.s.length / 3); i++) if (f.s[i * 3] > 0.05) top.push([this.L[i], r2(f.s[i * 3])]); top.sort((a, b) => b[1] - a[1]); return { ms: r2(v), calls: f.calls, tris: f.tris, compiles: j > 0 && f.prog > F[j - 1].prog ? f.prog - F[j - 1].prog : 0, top: top.slice(0, 5) }; });
    let cN = 0, cMs = 0, uN = 0; for (let j = 1; j < n; j++) { if (F[j].prog > F[j - 1].prog) { cN += F[j].prog - F[j - 1].prog; cMs += F[j].ms; } if (F[j].tex > F[j - 1].tex || F[j].geo > F[j - 1].geo) uN++; }
    return Object.assign({ frames: n, secs: r2(span), fps: span > 0 ? r2((n - 1) / span) : null, skipped: this.skip,
      cpu: { mean: r2(ms.reduce((s, v) => s + v, 0) / n), p50: r2(med), p90: r2(q(ms, 0.9)), p99: r2(q(ms, 0.99)), max: r2(Math.max(...ms)), over2x: F.filter(f => f.ms > 2 * med).length },
      interval: ivs.length ? { p50: r2(q(ivs, 0.5)), p90: r2(q(ivs, 0.9)), p99: r2(q(ivs, 0.99)), max: r2(Math.max(...ivs)), over50: ivs.filter(v => v > 50).length } : null,
      gpu: gp.length ? { p50: r2(q(gp, 0.5)), p90: r2(q(gp, 0.9)), max: r2(Math.max(...gp)), frames: gp.length, shadows: (() => { const v = F.map(f => f.gpuSh).filter(x => x != null); return v.length ? r2(q(v, 0.5)) : null; })() } : null,
      draw: { calls: Math.round(q(F.map(f => f.calls), 0.5)), tris: Math.round(q(F.map(f => f.tris), 0.5)), worldCalls: Math.round(q(F.map(f => f.wc), 0.5)), worldTris: Math.round(q(F.map(f => f.wt), 0.5)), maxCalls: Math.max(...F.map(f => f.calls)), maxTris: Math.max(...F.map(f => f.tris)) },
      compiles: { programs: cN, frameMs: r2(cMs) }, uploads: uN, cats, parts, worst }, extra || {}); },
  // (where the game is, and on what: the mode, the place, the setting, the drawing's size, the graphics chip)
  env() { const T = G.T, gl = renderer.getContext(); let gpu = Gfx.gpu || ''; if (!gpu) try { const x = gl.getExtension('WEBGL_debug_renderer_info'); gpu = String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)); } catch (e) { }
    const mode = !T ? 'menu' : T.earth ? 'earth' : W86.on ? 'shuto' : RX.on ? 'rallycross' : MP.game ? 'race' : T.real ? 'real course' : 'stage', cv = renderer.domElement;
    return { mode, state: G.state, stage: T ? String(T.name || T.title || T.seed || '').slice(0, 60) : '', level: Gfx.level, pref: Gfx.pref, fps30: !!Gfx.fps30, scale: Gfx.scale, px: [cv.width, cv.height], dpr: window.devicePixelRatio || 1, fog: scene.fog ? Math.round(scene.fog.far) : null,
      shadows: renderer.shadowMap.enabled ? (sun.shadow && sun.shadow.mapSize ? sun.shadow.mapSize.x : 1) : 0, webgl2: typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext, gpuTimer: !!this.tq, gpu, cores: navigator.hardwareConcurrency || null, memGB: navigator.deviceMemory || null, ua: navigator.userAgent, build: typeof SR86_BUILD !== 'undefined' ? SR86_BUILD : '' }; },
  // ---- the benchmark: the car driven (o.secs, 30), every frame kept, what is drawn looked at twice; then on request
  // (o.ablate) what each kind costs; the report ----
  async bench(o) { o = Object.assign({ secs: 30, drive: true, ablate: false }, o || {}); if (!G.car || !G.T || (G.state !== 'run' && G.state !== 'countdown')) throw new Error('no run');
    const was = this.on; this.start(); this.wrapCar(); const env = this.env(), mem = [this.memSample()], snaps = [], t0 = performance.now(), lt0 = performance.now(), E0 = EARTH.on ? Object.assign({}, EARTH.stats) : null; if (o.drive) this.autoOn({});
    this.rec = { F: [] }; let next = 1; const sleep = ms => new Promise(r => setTimeout(r, ms));
    while (performance.now() - t0 < o.secs * 1000) { await sleep(250); const e = (performance.now() - t0) / 1000; if (e >= next) { next++; mem.push(this.memSample()); } if (snaps.length < 2 && e >= o.secs * (snaps.length + 1) / 3) snaps.push(this.sceneOut(this.scene()).slice(0, 40)); if (o.onTick) try { o.onTick(e); } catch (x) { } }
    const F = this.rec.F; this.rec = null; const drove = this.autoOff(), longs = this.longs.filter(l => l[0] >= lt0 - 1);
    const ab = o.ablate ? await this.ablate(o) : null; const m0 = mem[0], m1 = mem[mem.length - 1], dm = (m1[0] - m0[0]) / 60000 || 1;
    const rep = this.report(F, { env, drove, scene: snaps, memory: this.memory(), memTrend: { perMin: { heapMB: m0[1] != null ? +((m1[1] - m0[1]) / dm).toFixed(1) : null, geometries: Math.round((m1[2] - m0[2]) / dm), textures: Math.round((m1[3] - m0[3]) / dm) }, samples: mem },
      longTasks: { n: longs.length, ms: longs.reduce((s, l) => s + l[1], 0), max: longs.reduce((s, l) => Math.max(s, l[1]), 0) }, loads: this.loads.slice(-30), ablation: ab,
      earthBuilt: E0 && EARTH.on ? { pieces: EARTH.stats.built - E0.built, workerMs: Math.round(EARTH.stats.ms - E0.ms), queued: EARTH.jobs.size } : null });
    if (!was && !o.keep) this.stop(); this.last = rep; return rep; },
  // ---- what each kind of thing drawn costs here: the car held still, the frames timed with everything (twice: before
  // and after, to see how steady the timing is), then with each of the kinds that draw the most left out in turn (o.top,
  // 10). A kind is left out by its layers, which the culling never touches, and put back as it was ----
  async ablate(o) { o = o || {}; const top = o.top || 10, warm = o.warm || 500, len = o.ms || 1600, sleep = ms => new Promise(r => setTimeout(r, ms)), was = this.on; this.start();
    const held = !this.auto && this.autoOn({ hold: true }); await sleep(900);
    const med = a => { const b = a.filter(v => v != null).sort((x, y) => x - y); return b.length ? +b[b.length >> 1].toFixed(2) : null; };
    // (a timing: a few frames let go by first, then at least len ms and 12 frames - no more than 10 s)
    const time = async () => { this.rec = { F: [] }; const w0 = performance.now(); while ((this.rec.F.length < 3 || performance.now() - w0 < warm) && performance.now() - w0 < 8000) await sleep(40);
      this.rec.F = []; const t0 = performance.now(); while ((performance.now() - t0 < len || this.rec.F.length < 12) && performance.now() - t0 < 10000) await sleep(40);
      const F = this.rec.F; this.rec = null; return { iv: med(F.map(f => f.iv)), cpu: med(F.map(f => f.ms)), gpu: med(F.map(f => f.gpu)), draw: med(F.map(f => f.calls)), n: F.length }; };
    // (each kind's frames against the frames with everything timed just before and just after it - two kinds between each
    // pair of those - so a world still settling, or a busy machine, shifts both alike)
    const avg = (x, y, k) => x[k] != null && y[k] != null ? (x[k] + y[k]) / 2 : x[k] != null ? x[k] : y[k], d2 = (a, b) => a != null && b != null ? +(a - b).toFixed(2) : null;
    const all = this.scene(false), pick = all.slice().sort((a, b) => (b.tri / 4e4 + b.calls / 5) - (a.tri / 4e4 + a.calls / 5)).slice(0, top), sm = renderer.shadowMap, items = [];
    for (const e of pick) items.push({ k: e.k, tri: e.tri, calls: e.calls, off: () => { const keep = e.objs.map(x => [x, x.layers.mask]); for (const [x] of keep) x.layers.mask = 0; return () => { for (const [x, k] of keep) x.layers.mask = k; }; } });
    // (the shadows' pass held - the map as it was, not drawn again - and half the pixels: how much the picture's size costs)
    if (sm.enabled) items.push({ k: '(the shadows’ pass)', off: () => { const au = sm.autoUpdate; sm.autoUpdate = false; sm.needsUpdate = false; return () => { sm.autoUpdate = au; }; } });
    items.push({ k: '(half the pixels)', off: () => { const pr = renderer.getPixelRatio(); renderer.setPixelRatio(pr * 0.5); resize(); return () => { renderer.setPixelRatio(pr); resize(); }; } });
    const bases = [await time()], rows = [];
    for (let j = 0; j < items.length; j += 2) { const got = [];
      for (const it of items.slice(j, j + 2)) { const back = it.off(); let m = null; try { m = await time(); } finally { back(); } got.push([it, m]); }
      const b0 = bases[bases.length - 1], b1 = await time(); bases.push(b1); const ref = { iv: avg(b0, b1, 'iv'), cpu: avg(b0, b1, 'cpu'), gpu: avg(b0, b1, 'gpu') };
      for (const [it, m] of got) rows.push({ k: it.k, tri: it.tri != null ? it.tri : null, calls: it.calls != null ? it.calls : null, without: m, ref, saves: { iv: d2(ref.iv, m.iv), cpu: d2(ref.cpu, m.cpu), gpu: d2(ref.gpu, m.gpu) } }); }
    const B = bases.map(b => b.iv).filter(v => v != null), spread = B.length > 1 ? +((Math.max(...B) - Math.min(...B)) / Math.max(1e-6, B[0]) * 100).toFixed(0) : 0;
    if (held) this.autoOff(); if (!was) this.stop(); return { base: bases[0], base2: bases[bases.length - 1], bases: bases.map(b => [b.iv, b.cpu, b.gpu]), spread, rows }; },
  // ---- the benchmark's driver: the stages' own (StageAI) on a stage or a real course; on the Earth, along its roads.
  // Steered at the physics' own steps, as the other crews' cars are; held still (o.hold) to time a still view ----
  autoOn(o) { if (this.auto || !G.car || !G.T) return false; const c = G.car, T = G.T, A = this.auto = { t: 0, d: 0, x: c.x, z: c.z, earth: !!T.earth, hold: !!o.hold, a: null, err: null, th: 0, st: 0, roads: 0, stuck: 0 };
    if (!A.earth && !A.hold) { try { const a = StageAI.make(T, G.phys || G.spec, { pace: 0.8, aggr: 0.3, err: 0 }, 'real', mulberry32(104)); a.c = c; a.ev = []; a.pace = 0.8; A.a = a; } catch (e) { A.err = 'driver: ' + e.message; } }
    const ph = this.ph0 = window.physics, P = this, i = this.id('benchmark driver', 'bench');
    window.physics = function (dt) { if (P.auto) { const d = P.enter(i); try { P.autoStep(dt); } finally { P.exit(d); } } return ph.apply(this, arguments); }; return true; },
  autoOff() { const A = this.auto; this.auto = null; if (this.ph0) { window.physics = this.ph0; this.ph0 = null; } inp.throttle = 0; inp.brake = 0; inp.handbrake = false; inp.steer = 0; inp.req = 0;
    return A ? { secs: +A.t.toFixed(1), km: +(A.d / 1000).toFixed(2), kph: A.t > 0 ? Math.round(A.d / A.t * 3.6) : 0, roads: A.roads, err: A.err } : null; },
  autoStep(dt) { const A = this.auto, c = G.car; if (!A || !c) return; A.t += dt; A.d += Math.hypot(c.x - A.x, c.z - A.z); A.x = c.x; A.z = c.z; let I = null;
    if (A.hold) I = { steer: 0, throttle: 0, brake: 0, handbrake: true }; // (the handbrake alone: the brake held at a standstill would put it in reverse)
    else if (A.a) { const a = A.a; a.t += dt; if ((A.th -= dt) <= 0) { A.th = 0.1; try { StageAI.think(a, 0.1); } catch (e) { } } try { I = StageAI.drive(a, dt); } catch (e) { A.err = 'driver: ' + e.message; A.a = null; } }
    else if (A.earth) { try { I = this.earthStep(A, c); } catch (e) { A.err = 'earth driver: ' + e.message; A.earth = false; } }
    if (!I) return; inp.sp = null; inp.steer = inp.req = clamp(I.steer, -1, 1); inp.throttle = clamp(I.throttle, 0, 1); inp.brake = clamp(I.brake, 0, 1); inp.handbrake = !!I.handbrake; inp.auto = true; },
  // (on the Earth: the road under the car followed, at its end the one on nearest straight ahead; a point some way along
  // it steered for, and the speed by how sharply the way turns there - up to 70 km/h, a third more on a main road)
  earthRoads() { const L = []; for (const t of EARTH.tiles.values()) { if (t.st !== 2 || !t.roads) continue; const s = 1 / t.isc; for (const R of t.roads) if (R.hw >= 1.6 && !(R.kd && Array.prototype.some.call(R.kd, k => k === 2))) L.push([t, R, s]); } return L; },
  earthStep(A, c) { const W = (C, k) => [C.t.px + C.R.x[k] * C.s, C.t.pz + C.R.z[k] * C.s], yb = (c.yb || 0) - 0.45, vmax = 70 / 3.6;
    const pick = (x, z, psi) => { let best = null; for (const [t, R, s] of this.earthRoads()) for (let k = 0; k + 1 < R.x.length; k++) { const ax = t.px + R.x[k] * s, az = t.pz + R.z[k] * s, bx = t.px + R.x[k + 1] * s, bz = t.pz + R.z[k + 1] * s, ex = bx - ax, ez = bz - az, L2 = ex * ex + ez * ez || 1e-9, tt = clamp(((x - ax) * ex + (z - az) * ez) / L2, 0, 1), d = Math.hypot(ax + ex * tt - x, az + ez * tt - z); if (d > 6) continue;
        if (R.h && Math.abs(R.h[k] + (R.h[k + 1] - R.h[k]) * tt - yb) > 3) continue; const h = Math.atan2(ex, ez), a1 = Math.abs(wrapAngle(h - psi)), a2 = Math.abs(wrapAngle(h + Math.PI - psi)), dir = a1 <= a2 ? 1 : -1, sc = d + Math.min(a1, a2) * 8 - R.hw; if (!best || sc < best.sc) best = { t, R, s, k: dir > 0 ? k : k + 1, dir, sc }; } return best; };
    const next = C => { if (C.nx !== undefined) return C.nx; const R = C.R, e = C.dir > 0 ? R.x.length - 1 : 0, [ex, ez] = W(C, e), e2 = C.dir > 0 ? Math.max(0, e - 1) : Math.min(R.x.length - 1, 1), [px, pz] = W(C, e2), psi = Math.atan2(ex - px, ez - pz); let best = null;
      for (const [t, Q, s] of this.earthRoads()) { if (Q === R) continue; for (const [k0, dir] of [[0, 1], [Q.x.length - 1, -1]]) { const qx = t.px + Q.x[k0] * s, qz = t.pz + Q.z[k0] * s; if (Math.hypot(qx - ex, qz - ez) > 4 || (Q.h && R.h && Math.abs(Q.h[k0] - R.h[e]) > 2.5)) continue;
        const k1 = k0 + dir, h = Math.atan2(t.px + Q.x[k1] * s - qx, t.pz + Q.z[k1] * s - qz), a = Math.abs(wrapAngle(h - psi)) - Q.hw * 0.05; if (a > 2.2) continue; if (!best || a < best.a) best = { t, R: Q, s, k: k0, dir, a }; } }
      return (C.nx = best); };
    if (!A.cur || A.cur.t.st !== 2 || !A.cur.t.roads) { A.cur = pick(c.x, c.z, c.psi); A.roads++; if (!A.cur) return { steer: 0, throttle: 0, brake: 1 }; }
    const sp = Math.hypot(c.u, c.v), la = Math.max(7, sp * 0.6); let C = A.cur, k = C.k, [tx, tz] = W(C, k), g = 0;
    while (g++ < 50) { const dx = tx - c.x, dz = tz - c.z, dd = Math.hypot(dx, dz); if (!(dd < 2.5 || (dd < 12 && dx * Math.sin(c.psi) + dz * Math.cos(c.psi) < 0))) break; const k2 = k + C.dir;
      if (k2 < 0 || k2 >= C.R.x.length) { const N = next(C); if (!N) break; A.cur = C = N; A.roads++; k = N.k; } else { k = k2; C.k = k; } [tx, tz] = W(C, k); }
    let ax = tx, az = tz, kk = k, rem = la, CC = C; for (let q = 0; q < 80 && rem > 0; q++) { const k2 = kk + CC.dir; if (k2 < 0 || k2 >= CC.R.x.length) { const N = next(CC); if (!N) break; CC = N; kk = N.k; continue; } const [bx, bz] = W(CC, k2), d = Math.hypot(bx - ax, bz - az); if (d >= rem) { ax += (bx - ax) * rem / d; az += (bz - az) * rem / d; rem = 0; break; } rem -= d; ax = bx; az = bz; kk = k2; }
    const d = wrapAngle(Math.atan2(ax - c.x, az - c.z) - c.psi); A.st += (clamp(d * 2.4, -1, 1) - A.st) * 0.5; const vt = Math.min(vmax * 1.3, (CC.R.rank <= 3 ? 1.3 : 1) * vmax * (1 - clamp(Math.abs(d) * 1.4, 0, 0.7)));
    if (sp < 0.5 && A.t > 5) { A.stuck += 1 / 240; if (A.stuck > 6) { A.stuck = 0; A.cur = null; } } else A.stuck = 0;
    return { steer: A.st, throttle: sp < vt ? clamp((vt - sp) * 0.5, 0, 1) : 0, brake: sp > vt + 1.5 ? clamp((sp - vt) * 0.25, 0, 1) : 0, handbrake: false }; },
  // ---- the live panel ----
  hud(show) { if (show === undefined) show = !this.hudEl; if (!show) { if (this.hudEl) { this.hudEl.remove(); this.hudEl = null; } if (!this.busy) this.stop(); this.pref(false); this.btns(); return; }
    this.start(); this.pref(true); if (this.hudEl) { this.btns(); return; } const d = document.createElement('div'); d.id = 'perf104';
    d.style.cssText = 'position:fixed;right:max(6px,env(safe-area-inset-right));top:max(6px,env(safe-area-inset-top));z-index:99999;font:11px/1.35 ui-monospace,Menlo,Consolas,monospace;color:#e8eef2;background:rgba(10,14,18,.84);border:1px solid rgba(255,255,255,.2);border-radius:6px;padding:6px 8px;width:300px;max-width:calc(100vw - 24px);pointer-events:auto';
    d.innerHTML = '<div style="font-weight:600;margin-bottom:2px">Performance</div><div id="pf_body" translate="no"></div><canvas id="pf_graph" width="284" height="44" style="display:block;width:100%;height:44px;margin-top:4px"></canvas>'
      + '<div style="margin-top:5px;display:flex;gap:4px;flex-wrap:wrap"><button type="button" id="pf_bench">Benchmark 30 s</button><button type="button" id="pf_copy">Copy report</button><button type="button" id="pf_close">Close</button></div><div id="pf_msg" style="margin-top:4px;opacity:.9"></div>';
    for (const b of d.querySelectorAll('button')) b.style.cssText = 'font:inherit;color:inherit;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.25);border-radius:4px;padding:3px 7px;min-height:26px';
    document.body.appendChild(d); this.hudEl = d; this.btns(); const msg = d.querySelector('#pf_msg');
    d.querySelector('#pf_close').addEventListener('click', () => this.hud(false));
    d.querySelector('#pf_bench').addEventListener('click', async () => { if (this.busy) return; if (!G.car || (G.state !== 'run' && G.state !== 'countdown')) { msg.textContent = 'Start a stage (or the Earth) first: the benchmark drives the car.'; return; }
      this.busy = true; msg.textContent = 'Driving for 30 s, then timing what each kind of thing drawn costs…'; try { const r = await this.bench({ secs: 30, ablate: true, keep: true }); msg.textContent = `Done: ${r.cpu.p50} ms a frame (median), ${r.fps} frames a second. Copy the report to keep it.`; } catch (e) { msg.textContent = String(e.message || e); } this.busy = false; });
    d.querySelector('#pf_copy').addEventListener('click', () => { const r = this.last || this.report(this.F, { env: this.env(), scene: [this.sceneOut(this.scene()).slice(0, 40)], memory: this.memory(), loads: this.loads.slice(-30) }), txt = this.text(r) + '\n\n' + JSON.stringify(r);
      const show = () => { let ta = d.querySelector('textarea'); if (!ta) { ta = document.createElement('textarea'); ta.readOnly = true; ta.style.cssText = 'width:100%;height:150px;font:10px ui-monospace,monospace;margin-top:4px;color:#111'; d.appendChild(ta); } ta.value = txt; ta.focus(); ta.select(); msg.textContent = 'Select the text and copy it.'; };
      try { navigator.clipboard.writeText(txt).then(() => { msg.textContent = 'Report copied.'; }, show); } catch (e) { show(); } });
    this.hudDraw(); },
  hudDraw() { const d = this.hudEl; if (!d) return; const b = d.querySelector('#pf_body'), F = this.F.slice(-120); if (!F.length) { b.textContent = '…'; return; }
    const r = this.report(F.slice(-60)), env = this.env(), top = r.parts.filter(p => p.part !== 'frame').slice(0, 9), mx = Math.max(0.5, ...top.map(p => p.self)), esc = s => String(s).replace(/[&<>]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[ch]);
    b.innerHTML = `${esc(env.mode)} · ${esc(env.level)}${env.fps30 ? ' (30)' : ''} · ${env.px[0]}×${env.px[1]}<br>${r.fps || '-'} fps · CPU ${r.cpu.p50} ms (p90 ${r.cpu.p90})${r.gpu ? ' · GPU ' + r.gpu.p50 + ' ms' : ''}<br>${r.draw.calls} draws · ${(r.draw.tris / 1000).toFixed(0)}k triangles<div style="margin-top:3px">`
      + top.map(p => `<div style="display:flex;gap:6px;align-items:center"><span style="flex:0 0 128px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(p.part)}</span><span style="flex:1;height:6px;background:rgba(255,255,255,.12)"><span style="display:block;height:6px;width:${(100 * p.self / mx).toFixed(0)}%;background:#6fb3e0"></span></span><span style="flex:0 0 40px;text-align:right">${p.self.toFixed(2)}</span></div>`).join('') + '</div>';
    // (the last 120 frames: each one's own work as a bar, the time between frames as a line; 16.7 and 33.3 ms marked)
    const cv = d.querySelector('#pf_graph'), x = cv && cv.getContext('2d'); if (!x) return; const hi = Math.max(...F.map(f => Math.max(f.ms, f.iv || 0))), cap = hi < 50 ? 50 : hi < 100 ? 100 : hi < 250 ? 250 : 500;
    const W = cv.width, H = cv.height, sy = v => H - Math.min(H, v / cap * H); x.clearRect(0, 0, W, H); x.fillStyle = 'rgba(255,255,255,.07)'; x.fillRect(0, 0, W, H);
    x.strokeStyle = 'rgba(255,255,255,.25)'; x.beginPath(); for (const v of [16.7, 33.3, 100]) if (v < cap) { x.moveTo(0, sy(v)); x.lineTo(W, sy(v)); } x.stroke(); x.fillStyle = 'rgba(255,255,255,.6)'; x.font = '9px monospace'; x.fillText(cap + ' ms', 2, 9); const bw = W / 120;
    F.forEach((f, i) => { x.fillStyle = f.ms > 33.3 ? '#e0736f' : f.ms > 16.7 ? '#e0c46f' : '#6fb3e0'; const y = sy(f.ms); x.fillRect(i * bw, y, Math.max(1, bw - 0.5), H - y); });
    x.strokeStyle = '#f2f2f2'; x.beginPath(); F.forEach((f, i) => { if (f.iv == null) return; const y = sy(f.iv); if (i) x.lineTo(i * bw + bw / 2, y); else x.moveTo(bw / 2, y); }); x.stroke(); },
  // (a report as text, to read or paste)
  text(r) { const L = [], e = r.env || this.env(), pad = (s, n) => String(s).padStart(n); L.push('Seed Rally 86 performance report · build ' + e.build + ' · ' + new Date().toISOString());
    L.push(`${e.mode}${e.stage ? ' (' + e.stage + ')' : ''} · setting ${e.level} (${e.pref}${e.fps30 ? ', 30 fps' : ''}) · drawing ${e.px.join('x')} at dpr ${e.dpr} · fog ${e.fog} m · shadows ${e.shadows || 'off'} · WebGL${e.webgl2 ? 2 : 1} · ${e.gpu} · ${e.cores} cores · ${e.memGB || '?'} GB`);
    if (!r.frames) return L.join('\n') + '\nno frames';
    L.push(`${r.frames} frames in ${r.secs} s: ${r.fps} fps. Own work a frame: median ${r.cpu.p50} ms, p90 ${r.cpu.p90}, p99 ${r.cpu.p99}, max ${r.cpu.max} (${r.cpu.over2x} frames over twice the median).` + (r.interval ? ` Between frames: median ${r.interval.p50} ms, p99 ${r.interval.p99}, ${r.interval.over50} gaps over 50 ms.` : '') + (r.gpu ? ` Graphics card: median ${r.gpu.p50} ms, p90 ${r.gpu.p90}.` : ' (no graphics card timing here)'));
    L.push(`Drawn a frame (median): ${r.draw.calls} draw calls, ${r.draw.tris} triangles; the world ${r.draw.worldCalls} calls, ${r.draw.worldTris} triangles (most ${r.draw.maxCalls} calls, ${r.draw.maxTris} triangles).` + (r.compiles && r.compiles.programs ? ` Shaders compiled while running: ${r.compiles.programs}.` : '') + (r.drove ? ` Driven ${r.drove.km} km at ${r.drove.kph} km/h${r.drove.err ? ' (' + r.drove.err + ')' : ''}.` : ''));
    if (r.longTasks) L.push(`Long tasks (over 50 ms) on the page's thread: ${r.longTasks.n}, ${r.longTasks.ms} ms in all, the longest ${r.longTasks.max} ms.`);
    if (r.earthBuilt) L.push(`The Earth's pieces built meanwhile: ${r.earthBuilt.pieces}, ${r.earthBuilt.workerMs} ms of the workers' time; ${r.earthBuilt.queued} waiting at the end.`);
    L.push(`Against 60 frames a second (16.7 ms): the page's own work takes ${Math.round(r.cpu.p50 / 16.7 * 100)}% of a frame` + (r.gpu ? `, the graphics card ${Math.round(r.gpu.p50 / 16.7 * 100)}%` + (r.gpu.shadows ? ` (the shadows' pass ${r.gpu.shadows} ms)` : '') : '') + '.');
    L.push('', 'by kind of work (ms a frame, own time):  ' + Object.entries(r.cats).sort((a, b) => b[1] - a[1]).map(([k, v]) => (PERF_CAT[k] || k) + ' ' + v).join(' · '));
    L.push('', 'part                         own ms  with calls   p90    p99    max  calls'); for (const p of r.parts) L.push(p.part.slice(0, 28).padEnd(28) + pad(p.self.toFixed(2), 8) + pad(p.incl.toFixed(2), 10) + pad(p.p90.toFixed(1), 7) + pad(p.p99.toFixed(1), 7) + pad(p.max.toFixed(1), 7) + pad(p.calls, 7));
    if (r.worst && r.worst.length) { L.push('', 'slowest frames: ms - what took most of each (own ms)'); for (const w of r.worst) L.push(pad(w.ms.toFixed(1), 7) + '  ' + w.top.map(([l, v]) => l + ' ' + v).join(', ') + (w.compiles ? ` · ${w.compiles} shader(s) compiled` : '')); }
    const sc = r.scene && r.scene[r.scene.length - 1]; if (sc) { L.push('', 'in view, by kind                     triangles   calls  instances'); for (const s of sc.slice(0, 30)) L.push(s.k.slice(0, 34).padEnd(34) + pad(s.tri, 12) + pad(s.calls, 8) + pad(s.inst, 11)); }
    if (r.ablation) { const A = r.ablation; L.push('', `cost of each kind here (the car held still; with everything: ${A.base.iv} ms between frames, ${A.base.cpu} ms own work${A.base.gpu != null ? ', ' + A.base.gpu + ' ms graphics card' : ''}; at the end: ${A.base2.iv}, ${A.base2.cpu}; the timings with everything spread ${A.spread}%${A.spread > 15 ? ' - unsteady, read the savings loosely' : ''})`);
      L.push('left out                                  triangles  calls   saves ms: between frames  own work  graphics card'); const f2 = v => v != null ? v.toFixed(2) : '-';
      for (const w of A.rows) L.push(w.k.slice(0, 40).padEnd(40) + pad(w.tri != null ? w.tri : '', 11) + pad(w.calls != null ? w.calls : '', 7) + pad(f2(w.saves.iv), 25) + pad(f2(w.saves.cpu), 10) + pad(f2(w.saves.gpu), 15)); }
    if (r.loads && r.loads.length) { L.push('', 'loading steps timed (ms)'); for (const l of r.loads) L.push('  ' + l.l + ': ' + l.ms + (l.self !== l.ms ? ' (own ' + l.self + ')' : '')); }
    if (r.memory) L.push('', 'held: ' + JSON.stringify(r.memory)); if (r.memTrend) L.push('growth a minute: ' + JSON.stringify(r.memTrend.perMin)); return L.join('\n'); },
  pref(v) { try { if (v === undefined) return localStorage.getItem('sr86.perf') === '1'; localStorage.setItem('sr86.perf', v ? '1' : '0'); } catch (e) { } return false; },
  btns() { const on = !!this.hudEl; for (const [id, v] of [['#pf_on', true], ['#pf_off', false]]) { const b = $(id); if (b) b.setAttribute('aria-pressed', on === v ? 'true' : 'false'); }
    const n = $('#pfNote'); if (n) n.textContent = on ? 'A panel at the top right shows where each frame’s time goes and what is drawn. Its benchmark drives the car for 30 seconds, times what each kind of thing drawn costs, and makes a report to copy. Shift+F8 shows or hides it.' : 'Nothing is timed. Shift+F8 shows the panel at any time, and ?perf at the end of the page’s address opens it from the start.'; },
  init() { addEventListener('keydown', e => { if (e.key === 'F8' && e.shiftKey) { e.preventDefault(); this.hud(); } });
    for (const [id, v] of [['#pf_on', true], ['#pf_off', false]]) { const b = $(id); if (b) b.addEventListener('click', () => this.hud(v)); } this.btns();
    let q = false; try { q = /[?&]perf\b/.test(location.search); } catch (e) { } if (q || this.pref()) this.hud(true); }
};
// (each pool of instances marked with what made it - the plants, the rocks, the props... - for the analyser's kinds;
// only while it is on, a stack being read for it)
function perfTag(P) { const by = Perf.on ? Perf.who() : 'pool'; for (const S of [P.hi, P.lo]) if (S && S.m) S.m.userData.pk = by; }
