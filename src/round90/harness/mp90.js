// Round 90: Race Friends on the Earth, as on the game's website. A race server (server.js) and a page server here
// (work/site90, its config.js naming the race server), two browsers (each its own player). The Earth's map servers and
// the route server are answered from the harness's cache (lib89.netFetch: fetched once through the session's proxy).
//  1. The host's page plans a route along the roads (e90Route, OSRM) and sets the race (EarthMP.hostSet, as the map's
//     "Race this route" does); the joiner joins by the code, gets the route from the host's page, builds the Earth.
//  2. Both ready, the host starts: both on the grid, the countdown, both driving; each sees the other.
//  3. The finish: each car put on the route 60 m before the finish line, its progress there, driven on; both finish,
//     the host's page first; the results.
//  4. A cruise from Gletsch: both on its grid, driving, untimed; the host ends it - back in the room, no places.
// usage: node harness/mp90.js SITE_DIR SERVER_JS [out.json]   (env SHOTS: a folder for pictures)
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const L89 = require('./lib89');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const HOSTS = /^https:\/\/(tiles\.mapterhorn\.com|routing\.openstreetmap\.de|s3\.amazonaws\.com\/elevation-tiles-prod|tile\.openstreetmap\.org|nominatim\.openstreetmap\.org|tiles\.overturemaps\.org|tiles\.maps\.eox\.at)\//;
const [SITE, SERVER_JS, OUT] = process.argv.slice(2);
const t0 = Date.now(), log = [], say = s => { const l = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + s; log.push(l); console.log(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SHOTS = process.env.SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const shot = async (P, name) => { if (!SHOTS) return; try { await P.page.screenshot({ path: path.join(SHOTS, name + '.jpg'), type: 'jpeg', quality: 80 }); } catch (e) { } };

async function raceServer() {
  const RS = '/tmp/rs90'; fs.rmSync(RS, { recursive: true, force: true }); fs.mkdirSync(RS + '/data', { recursive: true });
  fs.copyFileSync(SERVER_JS, RS + '/server.js'); for (const f of ['index.html', 'index.html.br', 'index.html.gz']) if (fs.existsSync(path.join(SITE, f))) fs.copyFileSync(path.join(SITE, f), RS + '/' + f); fs.symlinkSync(path.join(__dirname, '../node_modules'), RS + '/node_modules');
  const port = 18000 + Math.floor(Math.random() * 1000);
  const child = spawn(process.execPath, [RS + '/server.js'], { env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: RS + '/data' }), stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', d => say('server: ' + String(d).trim().slice(0, 200))); child.stderr.on('data', d => say('server err: ' + String(d).trim().slice(0, 300)));
  for (let k = 0; k < 50; k++) { try { const r = await fetch('http://127.0.0.1:' + port + '/healthz'); if (r.ok) break; } catch (e) { } await sleep(200); }
  return { port, child };
}
function pageServer(dir, rsPort) {
  dir = path.resolve(dir);
  return new Promise(res => { const s = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
    if (p === '/config.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(`window.SR86_SERVER = 'http://127.0.0.1:${rsPort}';`); }
    const f = path.join(dir, p); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }); s.listen(0, '127.0.0.1', () => res(s)); });
}
async function openPage(url, name, w = 640, h = 360) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 900000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio', `--window-size=${w},${h}`] });
  const page = await browser.newPage(); await page.setViewport({ width: w, height: h });
  const errors = []; page.on('pageerror', e => errors.push(String(e && e.stack || e).slice(0, 600)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push('console: ' + m.text().slice(0, 400)); });
  await page.setRequestInterception(true);
  page.on('request', async q => { const u = q.url();
    if (u.startsWith('http://127.0.0.1:')) return q.continue();
    if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS });
    if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue();
    if (HOSTS.test(u)) { if (q.method() === 'OPTIONS') return q.respond({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, OPTIONS', 'access-control-allow-headers': '*' } });
      const hd = q.headers(), r = await L89.netFetch(u, q.method(), q.postData(), null, hd.range || hd.Range || null); if (!r) return q.abort('failed');
      const h2 = { 'access-control-allow-origin': '*', 'access-control-expose-headers': 'Content-Range, Content-Length, ETag', 'accept-ranges': 'bytes' }; if (r.cr) h2['content-range'] = r.cr;
      return q.respond({ status: r.status, contentType: r.ct, headers: h2, body: r.body }); }
    q.abort(); });
  await page.goto(url, { waitUntil: 'load', timeout: 180000 });
  await page.evaluate(() => { Gfx.pref = 'low'; Gfx.level = 'low'; }); // (two pages on one machine: the lighter setting)
  return { name, browser, page, errors };
}
const until = (P, fn, arg, ms = 60000) => P.page.waitForFunction(fn, { timeout: ms, polling: 300 }, arg);
const into = async P => { await until(P, () => typeof MP !== 'undefined' && typeof EarthMP !== 'undefined' && $('#mode_mp'), null, 180000); await P.page.evaluate(() => $('#mode_mp').click()); await until(P, () => MP.avail === true, null, 60000); };
const look = P => P.page.evaluate(() => { const c = G.car, T = G.T; return { phase: MP.phase, state: G.state, slot: MP.slot, rdy: MP.rdy, ready: !!(MP.cfg && MPRW.ready(MP.cfg)), key: T && T.mpKey, earth: !!(T && T.earth), route: T && T.route ? { kind: T.route.kind, n: T.pts.length, st: T.startIdx, fin: T.finishIdx } : null,
  car: c ? [Math.round(c.x), Math.round(c.z), c.hint | 0] : null, prog: G.prog, fin: G.finished, time: G.time != null ? +G.time.toFixed(2) : null, myFin: MP.myFin, void86: !!G.void86, rivals: [...MP.rivals.values()].map(r => r.pose ? [Math.round(r.pose.x), Math.round(r.pose.z), r.ph] : [null, null, r.ph]), note: ($('#mpRwNote') || {}).textContent || '', cg: MPRW.cgJ || '' }; });
const sig = P => P.page.evaluate(() => { const T = G.T; if (!T || !T.route) return null; const R = x => Math.round(x * 100) / 100; return { n: T.pts.length, st: T.startIdx, fin: T.finishIdx, h: (strHash(JSON.stringify(T.pts.filter((p, i) => i % 10 === 0).map(p => [R(p.x), R(p.z)]))) >>> 0).toString(16), A: [Math.round(EARTH.A.AX), Math.round(EARTH.A.AY)] }; });

(async () => {
  const out = { steps: {} }; const RS = await raceServer(), PS = await pageServer(SITE, RS.port), url = 'http://127.0.0.1:' + PS.address().port + '/';
  const A = await openPage(url, 'host'), B = await openPage(url, 'joiner'); await into(A); await into(B); say('both pages in Race Friends');
  try {
    await A.page.evaluate(() => MP.hostRace()); const code = await A.page.evaluate(() => MP.code); say('room ' + code);
    // 1. the race set: a route planned on the host's page, set as the map's button sets it
    const plan = await A.page.evaluate(async () => { const t = performance.now(), R = await e90Route([46.5627, 8.3604], [46.5612, 8.3341]); await EarthMP.hostSet(MP, { mode: 'race', a: [46.5627, 8.3604, 'Gletsch'], b: [46.5612, 8.3341, ''], route: R }); return { km: +(R.L / 1000).toFixed(2), n: R.ll.length, a: R.a, b: R.b, ms: Math.round(performance.now() - t), cfg: MP.cfg.rw }; });
    say('host planned ' + JSON.stringify(plan).slice(0, 300)); out.steps.plan = plan;
    await B.page.evaluate(c => MP.joinCode(c), code); say('joiner in');
    const tr = Date.now(); await Promise.all([until(A, () => MP.cfg && MPRW.ready(MP.cfg), null, 400000), until(B, () => MP.cfg && MPRW.ready(MP.cfg), null, 400000)]);
    out.steps.laid = { s: Math.round((Date.now() - tr) / 1000), host: await sig(A), joiner: await sig(B) }; say('both laid out ' + JSON.stringify(out.steps.laid));
    await shot(A, 'room_host'); await shot(B, 'room_joiner');
    // 2. the race
    await B.page.evaluate(() => MP.go()); await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 30000); say('joiner ready');
    await A.page.evaluate(() => MP.go()); await Promise.all([until(A, () => MP.phase === 'race', null, 60000), until(B, () => MP.phase === 'race', null, 60000)]); say('both on the grid');
    out.steps.grid = { host: await look(A), joiner: await look(B) }; say('grid ' + JSON.stringify(out.steps.grid).slice(0, 600));
    await Promise.all([until(A, () => G.state === 'run' && G.cd <= 0, null, 90000), until(B, () => G.state === 'run' && G.cd <= 0, null, 90000)]); say('started');
    await Promise.all([A, B].map(P => P.page.keyboard.down('ArrowUp'))); await sleep(5000); await Promise.all([A, B].map(P => P.page.keyboard.up('ArrowUp')));
    await shot(A, 'race_host'); await shot(B, 'race_joiner');
    out.steps.driving = { host: await look(A), joiner: await look(B) }; say('driving ' + JSON.stringify(out.steps.driving).slice(0, 700));
    // 3. the finish: each car 60 m before the line, driven on (the host's first)
    for (const [P, wait] of [[A, 0], [B, 2500]]) { await sleep(wait); await P.page.evaluate(() => { const T = G.T, i = T.finishIdx - 30, p = T.pts[i], c = G.car; Object.assign(c, { x: p.x, z: p.z, psi: p.h, u: 8, v: 0, r: 0, hint: i }); settleCar(c, G.phys, T); setProg(i); G.cut = null; G.camYaw = c.psi; snapCamera(); }); await P.page.keyboard.down('ArrowUp'); }
    await Promise.all([until(A, () => G.finished, null, 60000).catch(() => null), until(B, () => G.finished, null, 60000).catch(() => null)]); await Promise.all([A, B].map(P => P.page.keyboard.up('ArrowUp')));
    await sleep(3000); await shot(A, 'finish_host'); await shot(B, 'finish_joiner');
    out.steps.finish = { host: await look(A), joiner: await look(B), resHost: await A.page.evaluate(() => { const e = $('#mpRes'); return e && !e.hidden ? e.textContent.replace(/\s+/g, ' ').slice(0, 300) : null; }) }; say('finish ' + JSON.stringify(out.steps.finish).slice(0, 800));
    await A.page.evaluate(() => MP.endRace()); await Promise.all([until(A, () => MP.phase === 'lobby', null, 60000), until(B, () => MP.phase === 'lobby', null, 60000)]);
    for (const P of [A, B]) await P.page.evaluate(() => { const e = $('#mpRes'); if (e && !e.hidden) e.hidden = true; if (G.state !== 'menu') toMenu(); }); say('back in the room');
    out.steps.points = await A.page.evaluate(() => MP.cfg && { pt: MP.cfg.pt, lr: MP.cfg.lr });
    // 4. a cruise from Gletsch
    await A.page.evaluate(async () => { await EarthMP.hostSet(MP, { mode: 'cruise', a: [46.5627, 8.3604, 'Gletsch'] }); });
    const tc = Date.now(); await Promise.all([until(A, () => MP.cfg && MPRW.ready(MP.cfg), null, 400000), until(B, () => MP.cfg && MPRW.ready(MP.cfg), null, 400000)]);
    out.steps.cruiseLaid = { s: Math.round((Date.now() - tc) / 1000), host: await sig(A), joiner: await sig(B) }; say('cruise laid out ' + JSON.stringify(out.steps.cruiseLaid));
    await B.page.evaluate(() => { if (!MP.rdy) MP.go(); }); await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 30000);
    await A.page.evaluate(() => MP.go()); await Promise.all([until(A, () => MP.phase === 'race', null, 60000), until(B, () => MP.phase === 'race', null, 60000)]);
    await Promise.all([until(A, () => G.state === 'run' && G.cd <= 0, null, 90000), until(B, () => G.state === 'run' && G.cd <= 0, null, 90000)]); say('cruise under way');
    await Promise.all([A, B].map(P => P.page.keyboard.down('ArrowUp'))); await sleep(5000); await Promise.all([A, B].map(P => P.page.keyboard.up('ArrowUp')));
    await shot(A, 'cruise_host'); await shot(B, 'cruise_joiner');
    out.steps.cruise = { host: await look(A), joiner: await look(B) }; say('cruise ' + JSON.stringify(out.steps.cruise).slice(0, 700));
    await A.page.evaluate(() => MP.endRace()); await Promise.all([until(A, () => MP.phase === 'lobby', null, 60000), until(B, () => MP.phase === 'lobby', null, 60000)]);
    out.steps.cruiseEnd = await A.page.evaluate(() => ({ ph: MP.cfg.ph, lr: MP.cfg.lr })); say('cruise ended ' + JSON.stringify(out.steps.cruiseEnd));
  } catch (e) { say('FAILED: ' + (e && e.message)); out.error = String(e && e.message); try { out.at = { host: await look(A), joiner: await look(B) }; say('at ' + JSON.stringify(out.at).slice(0, 900)); } catch (e2) { } await shot(A, 'fail_host'); await shot(B, 'fail_joiner'); }
  out.errors = { host: A.errors.slice(0, 8), joiner: B.errors.slice(0, 8) }; out.net = L89.stats; out.log = log;
  say('errors ' + JSON.stringify(out.errors).slice(0, 1500));
  if (OUT) fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  await A.browser.close(); await B.browser.close(); PS.close(); RS.child.kill(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
