// Round 59: each real course built and started, as a player starts it: how long the stage takes to build and start,
// what the scenery's builders drew (T.rwStats: buildings, the survey's, the street furniture, signs), how many triangles
// and draws a frame at the start costs (renderer.info, one frame rendered at the start line looking down the course),
// and the page's errors. node harness/load59.js OUT.json   env PAGE (default work/site59/index.html), NAMES, GFX (high)
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const PAGE = process.env.PAGE || 'work/site59/index.html', NAMES = (process.env.NAMES || 'turini bollene_rt monaco nordschleife gp n24h spa inje').split(/\s+/), out = {};
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof startRun === 'function', { timeout: 120000 }); await new Promise(r => setTimeout(r, 2000));
  for (const name of NAMES) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', name + '.json'), 'utf8'), e0 = H.errors.length;
    const r = await H.page.evaluate(async (txt, gfx) => {
      Gfx.pref = gfx; Gfx.level = gfx; COND.time = 'midday'; COND.wx = 'clear';
      const t0 = performance.now(), K = rwPackIn(txt), T = rwStageOf(K), t1 = performance.now(); rwUseStage(T); startRun(); const t2 = performance.now();
      await new Promise(r => setTimeout(r, 1500));
      // (one frame at the start line, looking down the course)
      const P = G.T.pts, i = G.T.startIdx, p = P[i], q = P[Math.min(P.length - 1, i + 20)]; camera.position.set(p.x, p.y + 1.3, p.z); camera.lookAt(q.x, q.y + 1.0, q.z); camera.updateMatrixWorld(true); try { cullChunks(); } catch (e) { }
      renderer.info.reset(); renderer.info.autoReset = false; renderer.render(scene, camera); const ri = { calls: renderer.info.render.calls, tris: renderer.info.render.triangles }; renderer.info.autoReset = true;
      // (the whole scene's triangles, instances counted)
      let tris = 0, meshes = 0; scene.traverse(o => { if (!o.isMesh || !o.geometry) return; meshes++; const g = o.geometry, n = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0); tris += n * (o.isInstancedMesh ? o.count : 1); });
      const S = G.T.rwStats || {};
      return { build: Math.round(t1 - t0), start: Math.round(t2 - t1), props: S.ms, frame: ri, scene: { tris: Math.round(tris), meshes }, buildings: S.buildings, bld59: S.bld59, scn: S.scn, signs: G.T.signsN, signs59: S.signs59, lamps: S.lamps, poles: S.poles, trees: S.trees };
    }, txt, process.env.GFX || 'high');
    r.errors = H.errors.slice(e0).filter(e => !/WebSocket/.test(e)).slice(0, 4); out[name] = r; console.log(name.padEnd(13), JSON.stringify(r));
  }
  if (process.argv[2]) fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
  await H.close();
})();
