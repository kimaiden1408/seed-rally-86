// Round 89: the Earth's start watched from outside (env LAT, LON): its state every few seconds
const L = require('./lib89');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.argv[2], { w: 640, h: 360, net: true, offline: !!process.env.OFF }), page = H.page;
  page.on('console', m => { const t = m.text(); if (/earth|Earth|EARTH/.test(t)) console.log('console:', t.slice(0, 300)); });
  await page.waitForFunction(() => typeof EARTH === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(600);
  if (!process.env.PACKED) await page.evaluate(() => { window.SR86_ARTIFACT = false; }); console.log(await page.evaluate(() => JSON.stringify({ art: !!window.SR86_ARTIFACT, packed: EARTH.packed() })));
  await page.evaluate((lat, lon) => { Gfx.pref = 'high'; Gfx.level = 'high'; window.__st = { p: [] }; EARTH.start(lat, lon, 'Test', (f, t) => { window.__st.p.push([f, t]); }).then(r => window.__st.done = r, e => window.__st.err = String(e && e.stack || e)); }, +(process.env.LAT || 35.6467), +(process.env.LON || 139.6727));
  for (let k = 0; k < +(process.env.N || 20); k++) { await sleep(5000);
    const s = await page.evaluate(() => { const N = [...EARTH.nodes.values()], T = [...EARTH.tiles.values()]; return JSON.stringify({ t: Math.round(performance.now() / 1000), last: window.__st.p.slice(-1)[0], done: !!window.__st.done, err: window.__st.err, jobs: EARTH.jobs.size, doneQ: EARTH.done.length, busy: EARTH.W.map(w => w.busy), nodes: [N.length, N.filter(n => n.st === 1).length, N.filter(n => n.st === 2).length, N.filter(n => n.st === 3).length], tiles: [T.length, T.filter(t => t.st === 1).length, T.filter(t => t.st === 2).length, T.filter(t => t.st === 3).length], spot: EARTH.spot }); }).catch(e => 'eval ' + e.message);
    console.log(s, 'net', JSON.stringify(L.stats)); if (/"done":true|"err":"/.test(s)) break; }
  console.log('errors', JSON.stringify(H.errors.slice(0, 8)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
