// Round 79: what lies over a course's own road, at grade - anything of the stage's drawing that stands 5 cm or more over
// the road's surface but less than 2.5 m over it (a deck, a bridge, a gantry, a tunnel's roof stand higher), looked for
// straight down at seven places across the road every `step` m along a lap. The stage's triangles near the road are put
// in a 2 m grid once (the meshes', in world terms; instanced plants left out), then each place is looked up in it.
// node harness/ovl79.js PAGE id[,id...] [step]   -> one line of JSON per course: samples, covered, and the worst places
const L = require('./lib46');
(async () => {
  const [PAGE, ids, stepA] = process.argv.slice(2), step = +(stepA || 2);
  const H = await L.open(PAGE, { w: 640, h: 360 });
  await H.page.waitForFunction(() => typeof RealUI === 'object' && typeof startRun === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2000));
  for (const id of ids.split(',')) {
    const t0 = Date.now();
    const ok = await H.page.evaluate(async id => { if (G.state !== 'menu') toMenu(); Gfx.pref = 'high'; Gfx.level = 'high'; COND.time = 'midday'; COND.wx = 'clear'; Rally.setMode('real'); RealUI.busy = false;
      const p = RW_PRESETS.find(q => q.id === id); if (!p) return false; await RealUI.preset(p); for (let k = 0; k < 1200 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(z => setTimeout(z, 50)); if (!(G.T && G.T.real && G.T.real.preset === id)) return false; startRun(); return true; }, id);
    if (!ok) { console.log(JSON.stringify({ id, error: 'not opened' })); continue; }
    await new Promise(z => setTimeout(z, 3000));
    if (process.env.DET) await H.page.evaluate(() => { window.__det = 1; });
    const R = await H.page.evaluate(step => {
      const T = G.T, P = T.pts, lapM = (T.rwLoopM ? T.rwLoopM : T.cN || P.length) * STEP, i0 = T.startIdx || 0, C = 2, key = (a, b) => a * 1000003 + b;
      // (the road's cells: 2 m squares within its half width + 1 m of a lap's points)
      const near = new Set(); for (let d = 0; d < lapM; d += 1) { const i = i0 + Math.round(d / STEP); if (i >= P.length) break; const p = P[i], r = p.w / 2 + 1; for (let a = Math.floor((p.x - r) / C); a <= Math.floor((p.x + r) / C); a++) for (let b = Math.floor((p.z - r) / C); b <= Math.floor((p.z + r) / C); b++) near.add(key(a, b)); }
      stageGroup.updateMatrixWorld(true); const cells = new Map(), v = new THREE.Vector3(); let tris = 0, meshes = 0;
      stageGroup.traverse(m => { if (!m.isMesh || m.isInstancedMesh || !m.geometry || !m.geometry.attributes || !m.geometry.attributes.position) return; meshes++;
        const g = m.geometry, A = g.attributes.position, I = g.index ? g.index.array : null, nT = Math.floor((I ? I.length : A.count) / 3), W = new Float32Array(A.count * 3), mw = m.matrixWorld, e = mw.elements, id0 = e[0] === 1 && e[5] === 1 && e[10] === 1 && !e[12] && !e[13] && !e[14];
        for (let k = 0; k < A.count; k++) { v.fromBufferAttribute(A, k); if (!id0) v.applyMatrix4(mw); W[k * 3] = v.x; W[k * 3 + 1] = v.y; W[k * 3 + 2] = v.z; }
        const mat = Array.isArray(m.material) ? m.material : null, grp = g.groups || [];
        for (let t = 0; t < nT; t++) { const a = I ? I[t * 3] : t * 3, b = I ? I[t * 3 + 1] : t * 3 + 1, c = I ? I[t * 3 + 2] : t * 3 + 2;
          const x0 = Math.min(W[a * 3], W[b * 3], W[c * 3]), x1 = Math.max(W[a * 3], W[b * 3], W[c * 3]), z0 = Math.min(W[a * 3 + 2], W[b * 3 + 2], W[c * 3 + 2]), z1 = Math.max(W[a * 3 + 2], W[b * 3 + 2], W[c * 3 + 2]);
          if (!(x1 - x0 < 400 && z1 - z0 < 400)) continue; let tag = null;
          for (let p = Math.floor(x0 / C); p <= Math.floor(x1 / C); p++) for (let q = Math.floor(z0 / C); q <= Math.floor(z1 / C); q++) { const K = key(p, q); if (!near.has(K)) continue;
            if (!tag) { let mm = m.material; if (mat) { let gi = 0; for (const G2 of grp) if (t * 3 >= G2.start && t * 3 < G2.start + G2.count) { gi = G2.materialIndex; break; } mm = mat[gi]; } tag = { W, a, b, c, col: mm && mm.color ? '#' + mm.color.getHexString() : '?', m }; tris++; }
            let L2 = cells.get(K); if (!L2) cells.set(K, L2 = []); L2.push(tag); } } });
      // (the surfaces straight over (x, z): the height of each triangle there)
      const at = (x, z) => { const L2 = cells.get(key(Math.floor(x / C), Math.floor(z / C))); const out = []; if (!L2) return out;
        for (const t of L2) { const W = t.W, ax = W[t.a * 3], az = W[t.a * 3 + 2], bx = W[t.b * 3], bz = W[t.b * 3 + 2], cx = W[t.c * 3], cz = W[t.c * 3 + 2], den = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(den) < 1e-12) continue;
          const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / den, l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / den, l3 = 1 - l1 - l2; if (l1 < -1e-6 || l2 < -1e-6 || l3 < -1e-6) continue;
          out.push({ y: l1 * W[t.a * 3 + 1] + l2 * W[t.b * 3 + 1] + l3 * W[t.c * 3 + 1], col: t.col, t }); } return out; };
      const F = [-0.9, -0.6, -0.3, 0, 0.3, 0.6, 0.9]; let n = 0, bad = 0; const worst = [], kinds = {};
      for (let d = 0; d < lapM; d += step) { const i = i0 + Math.round(d / STEP); if (i + 1 >= P.length) break; const p = P[i], lx = Math.cos(p.h), lz = -Math.sin(p.h); let hit = 0, top = 0, what = '';
        for (const f of F) { const lat = f * p.w / 2, x = p.x + lx * lat, z = p.z + lz * lat, y = roadSurfY(T, i * STEP, lat, p.w, true); n++; let best = null;
          for (const h of at(x, z)) { const dy = h.y - y; if (dy > 0.05 && dy < 2.5 && (!best || dy > best.dy)) best = { dy, col: h.col, t: h.t, f, x, z, y }; }
          if (best) { hit++; if (best.dy > top) { top = best.dy; what = best.col; if (window.__det) { const t = best.t, W = t.W, g = t.m.geometry, ca = g.attributes.color; what += ' f' + best.f + ' mesh:' + (t.m.name || '') + ' nv' + g.attributes.position.count + ' tri ' + [t.a, t.b, t.c].map(q => '(' + W[q * 3].toFixed(1) + ',' + W[q * 3 + 1].toFixed(2) + ',' + W[q * 3 + 2].toFixed(1) + (ca ? ' c' + ca.getX(q).toFixed(2) + '/' + ca.getY(q).toFixed(2) + '/' + ca.getZ(q).toFixed(2) : '') + ')').join(' ') + ' at (' + best.x.toFixed(1) + ',' + best.y.toFixed(2) + ',' + best.z.toFixed(1) + ')'; } } kinds[best.col] = (kinds[best.col] || 0) + 1; } }
        if (hit) { bad += hit; worst.push({ d: Math.round(d), hit, top: +top.toFixed(2), what }); } }
      worst.sort((a, b) => b.hit - a.hit || b.top - a.top);
      return { meshes, tris, n, bad, kinds, places: worst.slice(0, 16).sort((a, b) => a.d - b.d) };
    }, step);
    console.log(JSON.stringify(Object.assign({ id, s: Math.round((Date.now() - t0) / 1000) }, R)));
  }
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
