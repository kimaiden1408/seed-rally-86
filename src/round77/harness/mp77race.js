// Round 77: Race friends as players meet in it - two pages, each its own browser and player, over a race server run here
// (server.js), both in the same car (default the Ballista), contact on. Once the start is given, each page puts its own
// car beside the other's on the road (wheel to wheel, or one front wheel behind the other's rear wheel), both going on
// together, steering a little into each other, as each page's own physics and the network have it. Sampled on each page
// every 50 ms for a few seconds: its own car's height over the ground and its speed up; the most of each for each run.
// node harness/mp77race.js SITE_DIR SERVER_JS [car id]
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const [SITE, SERVER_JS, CAR = 'ballista_v10'] = process.argv.slice(2);
const t0 = Date.now(), say = s => console.log(((Date.now() - t0) / 1000).toFixed(1) + 's ' + s), sleep = ms => new Promise(r => setTimeout(r, ms));
async function raceServer() {
  const RS = '/tmp/rs77'; fs.rmSync(RS, { recursive: true, force: true }); fs.mkdirSync(RS + '/data', { recursive: true }); fs.copyFileSync(SERVER_JS, RS + '/server.js');
  fs.symlinkSync(path.join(__dirname, '../node_modules'), RS + '/node_modules'); for (const f of ['index.html', 'index.html.br', 'index.html.gz']) if (fs.existsSync(path.join(SITE, f))) fs.copyFileSync(path.join(SITE, f), RS + '/' + f); if (fs.existsSync(path.join(SITE, 'real'))) fs.cpSync(path.join(SITE, 'real'), RS + '/real', { recursive: true }); const port = 18000 + Math.floor(Math.random() * 1000);
  const child = spawn(process.execPath, [RS + '/server.js'], { env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: RS + '/data' }), stdio: ['ignore', 'pipe', 'pipe'] });
  child.stderr.on('data', d => say('server err: ' + String(d).trim().slice(0, 200)));
  for (let k = 0; k < 50; k++) { try { const r = await fetch('http://127.0.0.1:' + port + '/healthz'); if (r.ok) break; } catch (e) { } await sleep(200); }
  return { port, child };
}
function pageServer(dir, rsPort) { dir = path.resolve(dir);
  return new Promise(res => { const s = http.createServer((q, r) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
    if (p === '/config.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(`window.SR86_SERVER = 'http://127.0.0.1:${rsPort}';`); }
    const f = path.join(dir, p); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }); s.listen(0, '127.0.0.1', () => res(s)); }); }
async function openPage(url, name) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--window-size=400,260'] });
  const page = await browser.newPage(); await page.setViewport({ width: 400, height: 260 }); const errors = [];
  page.on('pageerror', e => errors.push(String(e && e.stack || e).slice(0, 400))); await page.setRequestInterception(true);
  page.on('request', q => { const u = q.url(); if (u.startsWith('http://127.0.0.1:')) return q.continue(); if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS }); if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue(); q.abort(); });
  await page.goto(url, { waitUntil: 'load', timeout: 180000 }); return { name, browser, page, errors };
}
const until = (P, fn, arg, ms = 60000) => P.page.waitForFunction(fn, { timeout: ms, polling: 250 }, arg);
(async () => {
  const RS = await raceServer(), srv = await pageServer(SITE, RS.port), url = 'http://127.0.0.1:' + srv.address().port + '/'; say('race server ' + RS.port);
  const A = await openPage(url, 'host'), B = await openPage(url, 'joiner');
  for (const P of [A, B]) { await until(P, () => typeof MP !== 'undefined' && typeof Rally !== 'undefined' && $('#mode_mp'), null, 180000); await P.page.evaluate(id => { const S = CARS.find(c => c.id === id); if (S) pickCar(S); }, CAR); await P.page.evaluate(() => $('#mode_mp').click()); await until(P, () => MP.avail === true, null, 60000); }
  // (each page: a log of every blow another page sent that this one took, and every step in which its own car's motion
  // jumped - by its own physics or by a blow)
  for (const P of [A, B]) await P.page.evaluate(() => { window.__ev77 = []; const tb = takeBlow; takeBlow = function (c, S, Jb, pb, dv) { const V0 = c.V.slice(), W0 = c.Wv.slice(), r = tb.apply(this, arguments); const R2 = v => Math.round(v * 100) / 100; if (window.__ev77.length < 200) window.__ev77.push(['blow', Math.round(performance.now()), Jb.map(Math.round), pb.map(R2), R2(dv), c.V.map((v, i) => R2(v - V0[i])), c.Wv.map((v, i) => R2(v - W0[i]))]); return r; };
    const bcs = bodyContacts; bodyContacts = function (c) { const V0 = c.V.slice(); const hs = bcs.apply(this, arguments); if (c === G.car) { const d = Math.hypot(c.V[0] - V0[0], c.V[1] - V0[1], c.V[2] - V0[2]); if (d > 1.5 && window.__ev77.length < 200) { const R2 = v => Math.round(v * 100) / 100; window.__ev77.push(['contacts', Math.round(performance.now()), c.V.map((v, i) => R2(v - V0[i])), V0.map(R2), hs.filter(h => h.rival || h.solid || h.kind === 'tree').slice(0, 6).map(h => [h.kind, R2(h.pen), h.n.map(R2), R2(h.vn0 || 0), Math.round(h.J || 0), h.sv ? h.sv.map(R2) : null, h.rival ? (h.rival.Vp || h.rival.V).map(R2) : null])]); } } return hs; };
    const sc = stepCar; stepCar = function (c) { const V0 = c.V ? c.V.slice() : null, W0 = c.Wv ? c.Wv.slice() : null, r = sc.apply(this, arguments); if (c === G.car && V0 && W0) { const dv = Math.hypot(c.V[0] - V0[0], c.V[1] - V0[1], c.V[2] - V0[2]), dw = Math.hypot(c.Wv[0] - W0[0], c.Wv[1] - W0[1], c.Wv[2] - W0[2]); if ((dv > 2.5 || dw > 3) && window.__ev77.length < 200) { const R2 = v => Math.round(v * 100) / 100; window.__ev77.push(['step', Math.round(performance.now()), c.V.map((v, i) => R2(v - V0[i])), c.Wv.map((v, i) => R2(v - W0[i])), c.rivals ? c.rivals.length : 0, c.w.map(w => [R2(w.pen || 0), Math.round(w.Fz / 1000), R2(w.ov77 || 0)]), (c.ev || []).slice(-4)]); } } return r; }; });
  await A.page.evaluate(() => MP.hostRace()); await until(A, () => MP.code, null, 20000); const code = await A.page.evaluate(() => MP.code); await B.page.evaluate(c => MP.joinCode(c), code); await sleep(3000); say('room ' + code);
  const runs = [['wheel to wheel, gap 0', 0.0, 0, 0.12], ['wheel to wheel, 10 cm into', -0.1, 0, 0.12], ['front wheel behind rear wheel', -0.05, -1, 0.0], ['wheel to wheel, closing fast', 0.15, 0, 0.35]], out = [];
  for (const [name, gap, rel, steer] of runs) {
    await B.page.evaluate(() => MP.go()); await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 30000); await A.page.evaluate(() => MP.go());
    await Promise.all([until(A, () => MP.phase === 'race', null, 60000), until(B, () => MP.phase === 'race', null, 60000)]);
    await Promise.all([A, B].map(P => until(P, () => G.state === 'run' && G.cd != null && G.cd <= 0 && MP.rc && MP.rc.go, null, 90000).catch(() => null)));
    await Promise.all([A, B].map(P => until(P, () => G.car && G.car.rivals && G.car.rivals.length > 0, null, 20000).catch(() => null)));
    // each page puts its own car in its place: the host's on the left, the joiner's on the right (or behind, rel -1)
    const place = (P, side, back) => P.page.evaluate((side, back, gap, rel) => { const c = G.car, T = G.T, S = G.phys || G.spec, K = carSetup(S), H = shellOf(S);
      const i = Math.min(T.pts.length - 40, T.startIdx + 80), p = T.pts[i], wb = S.wb, tw = K.track, half = (tw + (S.tyres ? S.tyres[1] / 1000 : 0.38)) / 2;
      const lat = side * (half + gap / 2), along = back ? -(wb + 0.75) : 0, lx = Math.cos(p.h), lz = -Math.sin(p.h), fx = Math.sin(p.h), fz = Math.cos(p.h);
      c.x = p.x + lx * lat + fx * along; c.z = p.z + lz * lat + fz * along; c.psi = p.h; c.Q = null; c._sync = null; c.u = 0; c.v = 0; c.r = 0; c._yHint = p.y + 1; settleCar(c, S, T);
      const u = back ? 42 : 40; bodySync(c); c.V[0] = fx * u; c.V[2] = fz * u; for (const w of c.w) w.omega = u / wheelOf(S).R; c.u = u; c.hint = i; return { x: c.x, z: c.z, side, lat }; }, side, back, gap, rel);
    const pa = await place(A, rel < 0 ? 0 : -1, false), pb = await place(B, rel < 0 ? 0.92 : 1, rel < 0); // (behind: the joiner's front wheel lined up with the host's rear wheel)
    await Promise.all([A, B].map(P => P.page.evaluate(() => { window.__s77 = { vy: -99, up: -99, n: 0, rv: 0, sp: 0, hist: [], bad: null }; window.__i77 = setInterval(() => { const c = G.car; if (!c || !c.V) return; const S = window.__s77; const R = c.rivals && c.rivals[0], r2 = v => Math.round(v * 100) / 100; S.hist.push([Math.round(performance.now()), r2(c.x), r2(c.yb), r2(c.z), c.V.map(r2), c.Wv.map(r2), R ? [r2(R.x), r2(R.yb), r2(R.z), (R.V || []).map(r2), (R.Vp || []).map(r2), (R.kv || []).map(r2)] : null, (c.blows || []).length]); if (S.hist.length > 60) S.hist.shift(); if (!isFinite(c.x + c.yb + c.z) && !S.bad) { S.bad = S.hist.slice(); } if (!isFinite(c.x + c.yb + c.z)) return; const gy = surfaceY(G.T, locate(G.T, c.x, c.z, c.hint), c.x, c.z);
      S.vy = Math.max(S.vy, c.V[1]); S.up = Math.max(S.up, c.yb - gy); S.sp = Math.max(S.sp, Math.hypot(c.V[0], c.V[1], c.V[2])); S.n++; S.rv = c.rivals ? c.rivals.length : 0; }, 50); })));
    await Promise.all([A, B].map(P => P.page.keyboard.down('ArrowUp')));
    const kA = steer > 0 ? 'ArrowRight' : null, kB = steer > 0 ? 'ArrowLeft' : null; // (into each other)
    for (let t = 0; t < 8; t++) { if (kA) await A.page.keyboard.down(kA); if (kB) await B.page.keyboard.down(kB); await sleep(Math.round(1000 * steer)); if (kA) await A.page.keyboard.up(kA); if (kB) await B.page.keyboard.up(kB); await sleep(Math.round(500 - 1000 * steer * 0.5)); }
    await Promise.all([A, B].map(P => P.page.keyboard.up('ArrowUp')));
    const ra = await A.page.evaluate(() => { clearInterval(window.__i77); return window.__s77; }), rb = await B.page.evaluate(() => { clearInterval(window.__i77); return window.__s77; });
    const keepH = x => { const h = x.hist; delete x.hist; return h; }, hA = keepH(ra), hB = keepH(rb); const evA = await A.page.evaluate(() => { const e = window.__ev77; window.__ev77 = []; return e; }), evB = await B.page.evaluate(() => { const e = window.__ev77; window.__ev77 = []; return e; }); const r = { name, gap, host: ra, joiner: rb, placed: [pa, pb] }; out.push(r); say(JSON.stringify(r)); if (process.env.HIST && (ra.vy > 6 || rb.vy > 6 || ra.sp > 46 || rb.sp > 46 || ra.bad || rb.bad)) { say('host events ' + JSON.stringify(evA)); say('joiner events ' + JSON.stringify(evB)); say('host hist ' + JSON.stringify(ra.bad || hA)); say('joiner hist ' + JSON.stringify(rb.bad || hB)); }
    await A.page.evaluate(() => MP.endRace()); await Promise.all([until(A, () => MP.phase === 'lobby', null, 40000), until(B, () => MP.phase === 'lobby', null, 40000)]).catch(() => null);
    for (const P of [A, B]) await P.page.evaluate(() => { const e = $('#mpRes'); if (e && !e.hidden) e.hidden = true; if (G.state !== 'menu') toMenu(); }); await sleep(2500);
  }
  say('errors host ' + JSON.stringify(A.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3)) + ' joiner ' + JSON.stringify(B.errors.filter(e => !/WebSocket/.test(e)).slice(0, 3)));
  for (const P of [A, B]) await P.browser.close().catch(() => { }); srv.close(); RS.child.kill('SIGTERM'); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
