// Round 89: the Earth worker alone - a land node and a square built round a place; sizes and times
const L = require('./lib89');
(async () => {
  const H = await L.open('work/r89/wtest/index.html', { net: true, offline: !!process.env.OFF }), page = H.page;
  const lat = +(process.env.LAT || 35.6467), lon = +(process.env.LON || 139.6727);
  const r = await page.evaluate(async (lat, lon) => {
    const RE = 6378137, HALF = Math.PI * RE, mx = lon * Math.PI / 180 * RE, my = RE * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)), kB = Math.cos(lat * Math.PI / 180);
    const t = z => [Math.floor((mx + HALF) / (2 * HALF) * 2 ** z), Math.floor((HALF - my) / (2 * HALF) * 2 ** z)];
    const run = (msg) => new Promise(res => { const t0 = performance.now(); W.postMessage(msg); const iv = setInterval(() => { if (window.res[msg.id] || errs.find(e => e.id === msg.id)) { clearInterval(iv); res([window.res[msg.id], performance.now() - t0, errs.find(e => e.id === msg.id)]); } }, 20); });
    const out = {};
    const [x17, y17] = t(17); let [n, ms, er] = await run({ k: 'node', id: 1, z: 17, x: x17, y: y17, n: 64, kB, grade: true });
    out.node17 = er ? er.msg : { ms: Math.round(ms), verts: n.pos.length / 3, tris: n.idx.length / 3, hmin: n.hmin, hmax: n.hmax, ph: n.ph && n.ph.length, img: n.img };
    const [x10, y10] = t(10); [n, ms, er] = await run({ k: 'node', id: 2, z: 10, x: x10, y: y10, n: 32, kB, grade: false });
    out.node10 = er ? er.msg : { ms: Math.round(ms), verts: n.pos.length / 3, hmin: n.hmin, hmax: n.hmax };
    const [x14, y14] = t(14); [n, ms, er] = await run({ k: 'tile', id: 3, x: x14, y: y14, kB, opt: { lamps: true, trees: true, win: true } });
    if (er) out.tile = er.msg; else { const sz = o => o ? { v: o.pos.length / 3, t: o.idx.length / 3 } : null; out.tile = { ms: Math.round(ms), wms: n.ms, road: sz(n.road), jun: sz(n.jun), mark: sz(n.mark), st: sz(n.st), tun: sz(n.tun), bld: sz(n.bld), roof: sz(n.roof), water: sz(n.water), nb: n.nb, trees: n.trees ? n.trees.length / 6 : 0, lamps: n.lamps ? n.lamps.length / 4 : 0, glow: n.glow ? n.glow.length / 4 : 0, ptri: n.ptri.length / 9, walls: n.walls.length / 6, roads: n.roads.length, bridges: n.roads.filter(R => R.kd.some(k => k === 1)).length, tunnels: n.roads.filter(R => R.kd.some(k => k === 2)).length }; }
    [n, ms, er] = await run({ k: 'spot', id: 4, mx, my, kB }); out.spot = er ? er.msg : n;
    return out;
  }, lat, lon);
  console.log(JSON.stringify(r, null, 1)); console.log('net', JSON.stringify(L.stats), 'reqs', H.reqs.length, 'errors', JSON.stringify(H.errors.slice(0, 5)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
