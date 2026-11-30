// Round 60: how big a page's presence in a race room gets - a host's with its settings, and a car built in the
// workshop, dressed - against the race server's cap of 4096 bytes. node harness/size60.js SITE_DIR
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const SITE = path.resolve(process.argv[2]);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json' };
(async () => {
  const srv = await new Promise(res => { const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html'; if (p === '/config.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(''); }
    const f = path.join(SITE, p); if (!f.startsWith(SITE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.listen(0, '127.0.0.1', () => res(s)); });
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--window-size=400,260'] });
  const page = await browser.newPage(); await page.setViewport({ width: 400, height: 260 });
  await page.setRequestInterception(true); page.on('request', q => { const u = q.url(); if (u.startsWith('http://127.0.0.1:')) return q.continue(); if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS }); if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue(); q.abort(); });
  await page.goto('http://127.0.0.1:' + srv.address().port + '/', { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => typeof MP !== 'undefined' && typeof CU_KEYS !== 'undefined' && typeof lkCode !== 'undefined', { timeout: 120000 });
  const r = await page.evaluate(() => {
    const out = {};
    // a look with every slot set off its default: colours, every selection's last option, the texts at their longest
    const L = {}; for (const [k, t, v] of LK_SLOTS) { if (t === 'sel') L[k] = v[v.length - 1]; else if (t === 'on') L[k] = 1; else if (t === 'col') L[k] = '#' + ((Math.random() * 0xffffff) | 0).toString(16).padStart(6, '0'); else if (t === 'txt') L[k] = 'Abcdefghijklmnopqr'.slice(0, k === 'nat' ? 3 : 18); }
    out.lkMax = lkCode(L).length; out.lkSlots = LK_SLOTS.length;
    // a workshop build: the first of the entry list's built over, with that look
    let B = null; try { const S0 = CARS[0]; B = Object.assign({}, cuStockBuild(S0), { body: S0.id }); } catch (e) { out.bErr = String(e); }
    try { const base = cuClean(B) || {}; base.look = lkCode(L); out.cbFull = cuCode(base).length; base.look = ''; out.cbPlain = cuCode(base).length; } catch (e) { out.cbErr = String(e); }
    // a host's settings: a series of 5 with 8 drivers' points and places, an own real course
    const c = MP.defaultCfg(); const ids = Array.from({ length: 8 }, (_, i) => 'u_' + 'x'.repeat(30) + i);
    Object.assign(c, { co: 'rw', rw: { c: 'abcdefghij1234567890abcdefghij12', h: '0123abcd', n: 'Nürburgring Nordschleife with the GP circuit', k: 'loop', z: 5531356, s: 0 }, sr: 5, sn: 3, gr: ids.map((x, i) => 'peer_' + 'y'.repeat(20) + i), cs: ids.map(() => 'stock_car_id_x'), dl: ids.map(() => 12.3), tg: ids.map((x, i) => i % 2), pt: Object.fromEntries(ids.map((x, i) => [x, 40 + i])), pl: Object.fromEntries(ids.map(x => [x, '1234'])), lr: ids.map((x, i) => [x, i + 1, 10]), ko: [], gd: [4.5, 1.9, 1.5] });
    out.cfgPlain = JSON.stringify(MP.defaultCfg()).length; out.cfgBig = JSON.stringify(c).length;
    const peers = Array.from({ length: 7 }, (_, i) => 'peer_' + 'y'.repeat(20) + i);
    const base = { v: MP_V, jt: Date.now(), car: 'cu_abcdef123456', rdy: 0, ph: 'lobby', rr: 1700000000, s: null, p: 0, ft: null, dm: null, pp: 1, ck: Date.now() + 0.5, cs: 12345, ec: Object.fromEntries(peers.map(p => [p, [12345, 120]])), lg: Object.fromEntries(peers.map(p => [p, 123])), as: 'pro', kt: [1, 0], aw: [123, 180, 456, 12, 1, 3, 2, 1], lt: Array.from({ length: 15 }, () => 123.456) };
    out.baseNoCar = JSON.stringify(base).length;
    out.hostPlainCar = JSON.stringify(Object.assign({}, base, { cfg: MP.defaultCfg() })).length;
    out.hostBigCfgLook = JSON.stringify(Object.assign({}, base, { cfg: c, lk: lkCode(L) })).length;
    try { const B2 = cuClean(Object.assign({}, B)); B2.look = lkCode(L); out.hostBigCfgBuild = JSON.stringify(Object.assign({}, base, { cfg: c, cb: cuCode(B2) })).length; } catch (e) { }
    return out;
  });
  console.log(JSON.stringify(r, null, 1)); await browser.close(); srv.close();
})();
