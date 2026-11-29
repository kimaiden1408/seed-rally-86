// Round 53: the road found behind a real circuit's start. A place walked back along the road as drawn, from the start
// line to SPAN m behind it, at the road's middle and 4 m either side; at each, the road found as the car's physics finds
// it (locate, from the last place's run point, as a car's own search goes on step by step) and its surface there,
// against the road as drawn (the same place found from its own canonical point: the drawn road is made from them). Then the same walk forward from the start, as a
// check. usage: PAGE=... COURSES=Inje,Monaco SPAN=300 node back53.js OUT.json
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site52/index.html', { offline: true, w: 900, h: 600 }), page = H.page, out = {};
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 1 })); });
  await page.click('#mode_real'); await sleep(1500);
  for (const course of (process.env.COURSES || 'Inje').split(',')) {
    await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
    await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n) && !$('#busySay').offsetParent, { timeout: 300000 }, course); await sleep(2500);
    out[course] = await page.evaluate(span => {
      const T = G.T, rc = new THREE.Raycaster(), dn = new THREE.Vector3(0, -1, 0), o = new THREE.Vector3(), mats = new Set(G.roadMats || []), roads = [];
      stageGroup.traverse(m => { if (m.isMesh && (Array.isArray(m.material) ? m.material.some(x => mats.has(x)) : mats.has(m.material))) roads.push(m); });
      const roadY = (x, z) => { o.set(x, 3000, z); rc.set(o, dn); rc.far = 6000; const h = rc.intersectObjects(roads, false); return h.length ? h[0].point.y : null; };
      const M = T.rwLoopM, C = T.cN, s0 = T.startIdx, c0 = s0 % M; // (the start line's canonical point)
      // (a place along the drawn road: canonical point c, f of the way to the next, lat across)
      const at = (c, f, lat) => { const A = T.pts[((c % M) + M) % M], B = T.pts[(((c + 1) % M) + M) % M], x = A.x + (B.x - A.x) * f, z = A.z + (B.z - A.z) * f, h = A.h + wrapAngle(B.h - A.h) * f; return [x + Math.cos(h) * lat, z - Math.sin(h) * lat]; };
      const walk = (dir, lat) => { let hint = s0, worst = { d: 0 }, n = 0, off = 0, miss = 0; const rows = [];
        for (let k = 0; k <= span / 0.5; k++) { const sAlong = dir * k * 0.5, cc = c0 + Math.floor(sAlong / STEP), f = (sAlong / STEP) - Math.floor(sAlong / STEP), [x, z] = at(cc, f, lat);
          const I = locate(T, x, z, hint); hint = I.ri; const y = surfaceY(T, I, x, z), cc0 = ((cc % M) + M) % M, IR = locate(T, x, z, cc0), ry = surfaceY(T, IR, x, z); n++; // (the road as drawn: the same place found from its own canonical point)
          if (ry == null) { miss++; continue; } const d = y - ry; if (Math.abs(I.lat) > I.w / 2) off++;
          if (Math.abs(d) > Math.abs(worst.d)) worst = { d: Math.round(d * 100) / 100, m: Math.round(sAlong), ri: I.ri, i: I.i, lat: Math.round(I.lat * 10) / 10, w: I.w };
          if (k % 20 === 0) rows.push([Math.round(sAlong), I.ri, I.i, Math.round(I.lat * 10) / 10, Math.round(d * 100) / 100]); }
        return { n, miss, off, worst, rows }; };
      const r = { M, s0, n: T.pts.length };
      for (const lat of [0, -4, 4]) { r['back' + lat] = walk(-1, lat); r['fwd' + lat] = walk(1, lat); }
      return r; }, +(process.env.SPAN || 300));
    const r = out[course]; console.log(course, 'M', r.M, 'start', r.s0, 'run', r.n);
    for (const k of ['back0', 'back-4', 'back4', 'fwd0', 'fwd-4', 'fwd4']) console.log('  ' + k, JSON.stringify({ n: r[k].n, miss: r[k].miss, off: r[k].off, worst: r[k].worst }));
    console.log('  back0 rows', JSON.stringify(r.back0.rows.slice(0, 16)));
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5); console.log('errors', JSON.stringify(out.errors));
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1)); await H.close();
})();
