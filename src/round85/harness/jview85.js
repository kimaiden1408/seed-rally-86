// Round 85: pictures of a course's junctions with the buildings taken away - from straight above (top), from above and
// behind (obl), or along the road at a driver's height (eye) - each at a share of the way round, optionally with the
// camera's height: f[:view[:height]].
// usage: node harness/jview85.js PAGE OUTDIR NAME f1:top:150,f2:obl,...   (env DIR: another folder holding real/NAME.json;
// env KEEP=1 keeps the buildings; env HUD=1 keeps the game's panels)
const L = require('./lib46'), fs = require('fs'), path = require('path'), zlib = require('zlib');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, OUT, NAME, spots] = process.argv.slice(2), DIR = process.env.DIR || path.join(path.dirname(PAGE), 'real');
  fs.mkdirSync(OUT, { recursive: true });
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(1500);
  const raw = fs.readFileSync(path.join(DIR, NAME + '.json')), txt = (raw[0] === 0x1f && raw[1] === 0x8b ? zlib.gunzipSync(raw) : raw).toString('utf8');
  if (!process.env.KEEP) await page.evaluate(() => { window.rwBuildings59 = () => 0; window.rw84Sky = () => {}; }); // (the buildings left out: the roads show)
  await page.evaluate((txt, TIME) => { Gfx.pref = 'high'; Gfx.level = 'high'; if (G.state !== 'menu') toMenu(); COND.time = TIME; COND.wx = 'clear'; const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo') || CARS[0]); startRun();
    const r0 = renderer.render.bind(renderer); renderer.render = (sc, c) => { const o = window.__co; if (o && c === camera) { c.position.set(o.p[0], o.p[1], o.p[2]); if (o.up) c.up.set(o.up[0], o.up[1], o.up[2]); c.lookAt(o.l[0], o.l[1], o.l[2]); c.far = Math.max(c.far, 4000); c.updateProjectionMatrix(); c.updateMatrixWorld(); } r0(sc, c); }; }, txt, process.env.TIME || 'midday');
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 600000 }); await sleep(1500);
  if (!process.env.HUD) await page.addStyleTag({ content: 'body > *:not(canvas):not(#game):not(#wrap) { visibility: hidden !important; } #hud, .hud, #mini, #toast, #notes, #pace, #tip, .panel { display: none !important; }' });
  for (const sp of spots.split(',')) { const [f, view, hh] = sp.split(':'), v = view || 'top';
    const r = await page.evaluate(async (f, v, hh) => { const P = G.T.pts, i = Math.max(0, Math.min(P.length - 2, Math.round(P.length * f))); placeCar(i); G.camMode = 0; G.car.u = 0; window.__co = null;
      const p = P[i], fx = Math.sin(p.h), fz = Math.cos(p.h), lx = Math.cos(p.h), lz = -Math.sin(p.h);
      if (v === 'top') { const h = hh || 160; window.__co = { p: [p.x, p.y + h, p.z], l: [p.x, p.y, p.z], up: [fx, 0, fz] }; }
      else if (v === 'obl') { const h = hh || 70; window.__co = { p: [p.x - fx * h * 1.3 + lx * h * 0.5, p.y + h, p.z - fz * h * 1.3 + lz * h * 0.5], l: [p.x + fx * 30, p.y, p.z + fz * 30], up: [0, 1, 0] }; }
      else if (v === 'eye') { const q2 = P[Math.min(P.length - 1, i + 45)]; window.__co = { p: [p.x + fx * 3, p.y + 1.5, p.z + fz * 3], l: [q2.x, q2.y + 3.0, q2.z], up: [0, 1, 0] }; }
      else if (v === 'low') { const h = hh || 8; window.__co = { p: [p.x + lx * 40, p.y + h, p.z + lz * 40], l: [p.x, p.y, p.z], up: [0, 1, 0] }; }
      await new Promise(z => setTimeout(z, 2400)); return { i, y: Math.round(p.y * 10) / 10, br: !!(p.wall), tu: !!p.rwtu }; }, +f, v, hh ? +hh : 0);
    const file = path.join(OUT, NAME + '_' + Math.round(+f * 10000) + '_' + v + (hh ? hh : '') + '.png'); await page.screenshot({ path: file }); console.log(sp, JSON.stringify(r), file);
    if (process.env.PICK) console.log('pick', JSON.stringify(await page.evaluate(pk => pk.split(';').map(s => { const [px, py] = s.split('/').map(Number), W = innerWidth, Hh = innerHeight, rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(px / W * 2 - 1, -(py / Hh) * 2 + 1), camera);
      const arr = []; scene.traverse(o => { if ((o.isMesh || o.isInstancedMesh) && o.visible !== false) { try { o.raycast(rc, arr); } catch (e) {} } }); arr.sort((a, b) => a.distance - b.distance); const hits = arr.slice(0, 3); return { px, py, hits: hits.map(h => { const o = h.object, m = Array.isArray(o.material) ? o.material[0] : o.material; return { d: Math.round(h.distance), p: [Math.round(h.point.x), +h.point.y.toFixed(1), Math.round(h.point.z)], type: o.type, ud: o.userData, mat: m && m.type, col: m && m.color ? '#' + m.color.getHexString() : null, op: m && m.opacity, attrs: o.geometry ? Object.keys(o.geometry.attributes).join('/') : '', inStage: (() => { let q = o; while (q && q !== stageGroup) q = q.parent; return !!q; })() }; }) }; }), process.env.PICK))); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
