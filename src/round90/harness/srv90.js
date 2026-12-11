// Round 90: the website's race server (server.js as it goes on Render) serving the game with the Shuto network's files.
// A copy of the repository's server.js, page and compressed copies in a new folder (its real/ and voice/ linked), the
// server started there; every file it should send fetched and compared with the repository's (the page, its brotli and
// gzip copies, the courses, shuto_net.json, the land's 173 files, the 172 photographs), HEAD, a repeat with its ETag
// (304) and paths it must refuse (404); then a browser opens the page the server sends and drives a Shuto course,
// the network, the land along it and its photographs loaded from the server.
// usage: node harness/srv90.js REPO [COURSE]   (COURSE: shuto_c1_in when not given)
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), zlib = require('zlib'), crypto = require('crypto'), { spawn } = require('child_process');
const REPO = path.resolve(process.argv[2]), COURSE = process.argv[3] || 'shuto_c1_in';
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const sleep = ms => new Promise(r => setTimeout(r, ms));
function get(port, u, headers = {}, method = 'GET') {
  return new Promise((res, rej) => { const q = http.request({ host: '127.0.0.1', port, path: u, method, headers }, r => { const c = []; r.on('data', d => c.push(d)); r.on('end', () => res({ status: r.statusCode, h: r.headers, body: Buffer.concat(c) })); }); q.on('error', rej); q.end(); });
}
(async () => {
  const RS = fs.mkdtempSync('/tmp/srv90-'), port = 18000 + Math.floor(Math.random() * 2000);
  for (const f of ['server.js', 'index.html', 'index.html.br', 'index.html.gz', 'package.json']) fs.copyFileSync(path.join(REPO, f), path.join(RS, f));
  for (const d of ['real', 'voice']) fs.symlinkSync(path.join(REPO, d), path.join(RS, d));
  fs.symlinkSync(path.join(__dirname, '../node_modules'), path.join(RS, 'node_modules'));
  const child = spawn(process.execPath, [path.join(RS, 'server.js')], { env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: path.join(RS, 'data') }), stdio: ['ignore', 'pipe', 'pipe'] });
  child.stderr.on('data', d => console.log('server err:', String(d).trim().slice(0, 300)));
  for (let k = 0; k < 100; k++) { try { const r = await get(port, '/healthz'); if (r.status === 200) break; } catch (e) { } await sleep(100); }
  const out = { bad: [] }, want = f => sha(fs.readFileSync(path.join(REPO, f)));
  // (the page: plain, brotli, gzip)
  { const p = await get(port, '/', { 'accept-encoding': 'identity' }), b = await get(port, '/', { 'accept-encoding': 'br' }), g = await get(port, '/', { 'accept-encoding': 'gzip' });
    out.page = [sha(p.body) === want('index.html'), b.h['content-encoding'] === 'br' && sha(zlib.brotliDecompressSync(b.body)) === want('index.html'), g.h['content-encoding'] === 'gzip' && sha(zlib.gunzipSync(g.body)) === want('index.html')]; }
  // (every file under real/ the page may ask for: courses and shuto_net.json through their route, the land and photographs through round 90's)
  const files = fs.readdirSync(path.join(REPO, 'real')).filter(f => f.endsWith('.json')).map(f => 'real/' + f)
    .concat(fs.readdirSync(path.join(REPO, 'real/w86')).map(f => 'real/w86/' + f), fs.readdirSync(path.join(REPO, 'real/w88')).map(f => 'real/w88/' + f));
  let same = 0, bytes = 0; const types = {};
  for (const f of files) { const r = await get(port, '/' + f, { 'accept-encoding': 'identity' }); bytes += r.body.length; types[r.h['content-type']] = (types[r.h['content-type']] || 0) + 1;
    if (r.status === 200 && sha(r.body) === want(f)) same++; else out.bad.push(f + ' ' + r.status); }
  out.files = { same, of: files.length, bytes, types };
  // (HEAD, the ETag's 304, and what must be refused)
  { const h = await get(port, '/real/w88/b_0_0.jpg', {}, 'HEAD'), e = h.h.etag, r304 = await get(port, '/real/w88/b_0_0.jpg', { 'if-none-match': e }), w = await get(port, '/real/w86/index.json', {}, 'HEAD');
    out.head = { jpg: [h.status, h.h['content-length'], h.body.length, e], r304: r304.status, w86: [w.status, w.h['content-type'], w.h['content-length']] }; }
  out.refused = {};
  for (const u of ['/real/w88/b_99_99.jpg', '/real/w86/../server.js', '/real/w86/%2e%2e/server.js', '/real/w88/b_0_0.png', '/real/w86/b_0_0.jpg', '/real/w89/b_0_0.jpg', '/real/w86/index.json/x', '/package.json', '/real/w86/']) out.refused[u] = (await get(port, u)).status;
  console.log(JSON.stringify(out));
  // (a browser: the page as the server sends it, a Shuto course driven with the network round it)
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--mute-audio', '--window-size=960,540'] });
  const page = await browser.newPage(); await page.setViewport({ width: 960, height: 540 });
  const errors = [], got = {}; page.on('pageerror', e => errors.push(String(e && e.stack || e).slice(0, 500))); page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR|WebSocket/.test(m.text())) errors.push('console: ' + m.text().slice(0, 300)); });
  page.on('response', r => { const u = r.url(), m = /\/real\/(w86|w88|shuto_net|[a-z0-9_]+\.json)/.exec(u); if (m) { const k = m[1].startsWith('w8') ? m[1] + ' ' + r.status() : u.split('/real/')[1].split('?')[0] + ' ' + r.status(); got[k] = (got[k] || 0) + 1; } });
  await page.setRequestInterception(true);
  page.on('request', q => { const u = q.url(); if (u.startsWith('http://127.0.0.1:' + port)) return q.continue(); if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS }); if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue(); q.abort(); });
  await page.goto('http://127.0.0.1:' + port + '/', { waitUntil: 'load', timeout: 180000 });
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T && typeof startRun === 'function', { timeout: 240000 }); await sleep(800);
  const b = await page.evaluate(async name => { const t0 = performance.now(); const N = await W86.load(); Gfx.pref = 'high'; Gfx.level = 'high'; if (G.state !== 'menu') toMenu();
    const r = await fetch('real/' + name + '.json'); const K = rwPackIn(await rwGunzip(await r.arrayBuffer())); K.preset = name; const T = rwStageOf(K); rwUseStage(T); pickCar(CARS[0]); startRun();
    return { build: typeof SR86_BUILD === 'string' ? SR86_BUILD : null, net: !!N, ways: N && N.ways ? N.ways.length : null, ms: Math.round(performance.now() - t0), w86: K.w86 }; }, COURSE);
  console.log('built', JSON.stringify(b));
  await page.waitForFunction(() => G.state === 'run' || G.state === 'countdown', { timeout: 600000 }); await sleep(500);
  const land = await page.evaluate(async () => { const c = G.car; G.state = 'run'; G.cd = 0;
    for (let k = 0; k < 80; k++) W86.tick(0.05);
    for (let k = 0; k < 3000 && (W86.q.length || W86.job || W86S.q.length || W86S.job || !W86S.idx || !W86S.sq.size); k++) { W86.tick(0.05); if (k % 10 === 0) await new Promise(r => setTimeout(r, 15)); }
    await new Promise(r => setTimeout(r, 6000));
    let n = 0; for (const t of W86S.sq.values()) if (t && t.g) n++;
    const mos = [...W88P.mos].map(([k, M]) => [k, !!(M.mat && M.mat.map && M.mat.map.image), M.mat && M.mat.map && M.mat.map.image ? M.mat.map.image.width : 0]);
    return { idx: !!W86S.idx, squares: n, withPhoto: [...W86S.sq.values()].filter(t => t && t.g && t.ground && t.ground.material.map).length, photos: mos, car: [Math.round(c.x), Math.round(c.z)] }; });
  console.log('land', JSON.stringify(land));
  console.log('fetched', JSON.stringify(got));
  console.log('errors', JSON.stringify(errors.slice(0, 6)));
  await browser.close(); child.kill(); process.exit(out.bad.length || same !== files.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
