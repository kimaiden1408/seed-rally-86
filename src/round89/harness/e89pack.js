// Round 89: a place packed for the artifact (which cannot reach the map's servers): the Earth started there and the
// camera and the car taken over a grid of points round it (env R m, every env STEP m), every piece wanted at each built;
// every answer the map's servers gave the page on the way written down (work/r89/pack/<ID>.served.json) for tools/e89pack.py
// usage: ID=tokyo LAT=.. LON=.. R=1800 STEP=900 node harness/e89pack.js work/art89t/index.html
const L = require('./lib89'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { w: 640, h: 360, net: true, offline: false }), page = H.page;
  await page.waitForFunction(() => typeof EARTH === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(600);
  await page.evaluate(k => { window.SR86_ARTIFACT = false; Gfx.pref = 'high'; Gfx.level = 'high'; window.__KMAX = k; }, +(process.env.KMAX || 600));
  L.served = [];
  const lat = +process.env.LAT, lon = +process.env.LON, R = +(process.env.R || 1800), STEP = +(process.env.STEP || 900);
  const st = await page.evaluate(async (lat, lon) => { try { const sp = await EARTH.start(lat, lon, 'pack', null); return { ok: true, sp }; } catch (e) { return { ok: false, e: String(e) }; } }, lat, lon);
  console.log('start', JSON.stringify(st), 'served', L.served.length);
  const pts = []; for (let x = -R; x <= R; x += STEP) for (let z = -R; z <= R; z += STEP) pts.push([x, z]); pts.sort((a, b) => Math.hypot(a[0], a[1]) - Math.hypot(b[0], b[1]));
  for (const [x, z] of pts) {
    const r = await page.evaluate(async (x, z) => { const y0 = EARTH.spot ? EARTH.spot.y : 0; let k = 0; for (; k < (window.__KMAX || 600); k++) { const g = EARTH.ground(x, z); EARTH.pump({ x, y: g + 3, z, cx: x, cz: z }, 1 / 30, true); if (k > 15 && !EARTH.jobs.size && !EARTH.done.length) break; await new Promise(r => setTimeout(r, 40)); } return [k, EARTH.nodes.size, EARTH.tiles.size]; }, x, z);
    console.log('pt', x, z, JSON.stringify(r), 'served', L.served.length);
  }
  fs.mkdirSync('work/r89/pack', { recursive: true }); fs.writeFileSync(`work/r89/pack/${process.env.ID}.served.json`, JSON.stringify({ id: process.env.ID, lat, lon, R, served: L.served }));
  console.log('written', L.served.length, 'answers; errors', JSON.stringify(H.errors.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
