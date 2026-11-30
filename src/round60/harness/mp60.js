// (from round 46's mp46.js: its race server, page server, pages and checks)
// Round 46: Race Friends on real roads, as on the game's website. Two pages, each in its own browser (so each is its
// own player), come from a page server here whose config.js names a race server run here from server.js. The host
// picks one of the game's courses, then a course it made (a pack kept on the host's page only), then the circuit with
// a lap count; the other page joins by the race's code, gets each course (its file, or the host's page over the race
// server's signals), lays it out, is ready, and both race it for a few seconds.
// usage: node mp46.js SITE_DIR SERVER_JS USER_PACK.json [preset] [out.json]
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const [SITE, SERVER_JS, PACK, SCEN = 'all', OUT] = process.argv.slice(2); const PRESET = 'nordschleife';
const t0 = Date.now(), log = [], say = s => { const l = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + s; log.push(l); console.log(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SHOTS = process.env.SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const shot = async (P, name) => { if (!SHOTS) return; try { await P.page.screenshot({ path: path.join(SHOTS, name + '.jpg'), type: 'jpeg', quality: 78 }); } catch (e) { } };

async function raceServer() {
  const RS = '/tmp/rs46'; fs.rmSync(RS, { recursive: true, force: true }); fs.mkdirSync(RS + '/data', { recursive: true });
  fs.copyFileSync(SERVER_JS, RS + '/server.js');
  if (process.env.NO_SIG) { let t = fs.readFileSync(RS + '/server.js', 'utf8'); const k = "caps: ['fast', 'sig']"; if (!t.includes(k)) throw new Error('caps not found'); fs.writeFileSync(RS + '/server.js', t.replace(k, 'caps: []')); }
  if (process.env.DEBUG_DROPS) { let t = fs.readFileSync(RS + '/server.js', 'utf8'); const k = "if (budget < 1) { if (++over > 3000) ws.terminate(); return; }";
    if (!t.includes(k)) throw new Error('drop line not found'); t = t.replace(k, "if (budget < 1) { global.__drops = (global.__drops || 0) + 1; if (!global.__dropT) global.__dropT = setInterval(() => { if (global.__drops) { console.log('dropped ' + global.__drops); global.__drops = 0; } }, 1000); if (++over > 3000) ws.terminate(); return; }"); fs.writeFileSync(RS + '/server.js', t); } fs.copyFileSync(path.join(SITE, 'index.html'), RS + '/index.html');
  if (fs.existsSync(path.join(SITE, 'real'))) fs.cpSync(path.join(SITE, 'real'), RS + '/real', { recursive: true });
  fs.symlinkSync(path.join(__dirname, '../node_modules'), RS + '/node_modules');
  const port = 18000 + Math.floor(Math.random() * 1000);
  const child = spawn(process.execPath, [RS + '/server.js'], { env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: RS + '/data' }), stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', d => say('server: ' + String(d).trim())); child.stderr.on('data', d => say('server err: ' + String(d).trim()));
  for (let k = 0; k < 50; k++) { try { const r = await fetch('http://127.0.0.1:' + port + '/healthz'); if (r.ok) break; } catch (e) { } await sleep(200); }
  return { port, child, dir: RS };
}
function pageServer(dir, rsPort) {
  dir = path.resolve(dir);
  return new Promise(res => { const s = http.createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
    if (p === '/config.js') { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end(`window.SR86_SERVER = 'http://127.0.0.1:${rsPort}';`); }
    if (p === '/__pack.json') { r.writeHead(200, { 'content-type': 'application/json' }); return fs.createReadStream(PACK).pipe(r); }
    const f = path.join(dir, p); if (!f.startsWith(dir) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
  }); s.listen(0, '127.0.0.1', () => res(s)); });
}
async function openPage(url, name) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--window-size=400,260'] });
  const page = await browser.newPage(); await page.setViewport({ width: 400, height: 260 });
  const errors = [], delays = []; page.on('pageerror', e => errors.push(String(e && e.stack || e).slice(0, 600))); // (delays: files this page gets late, [re, ms] - a slow connection)
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push('console: ' + m.text().slice(0, 400)); });
  await page.setRequestInterception(true);
  page.on('request', q => { const u = q.url();
    { const d = delays.find(x => x[0].test(u)); if (d) return setTimeout(() => q.continue(), d[1]); }
    if (u.startsWith('http://127.0.0.1:')) return q.continue();
    if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS });
    if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue();
    q.abort(); });
  await page.goto(url, { waitUntil: 'load', timeout: 180000 });
  return { name, browser, page, errors, delays };
}
const until = (P, fn, arg, ms = 60000) => P.page.waitForFunction(fn, { timeout: ms, polling: 250 }, arg);
// (the course as laid out on a page: its points, each to the centimetre, hashed, with its name, length and laps)
const sig = P => P.page.evaluate(() => { const T = G.T, R = x => Math.round(x * 100) / 100; if (!T) return null;
  return { key: T.mpKey, label: T.label, real: !!T.real, n: T.pts.length, cN: T.cN, laps: T.rwRun ? T.rwRun.laps || 0 : 0, kind: T.rwKind || '',
    h: (strHash(JSON.stringify(T.pts.map(p => [R(p.x), R(p.z), R(p.y), R(p.w), p.surf]))) >>> 0).toString(16), notes: T.notes.length }; });
const state = P => P.page.evaluate(() => ({ phase: MP.phase, host: MP.host, state: G.state, cd: G.cd != null ? Math.round(G.cd * 10) / 10 : null, slot: MP.slot, rivals: [...MP.rivals.values()].map(r => ({ ph: r.ph, at: r.at ? 1 : 0, d: G.car ? Math.round(Math.hypot(r.x - G.car.x, r.z - G.car.z)) : null, p: r.p })),
  rdy: MP.rdy, note: ($('#mpNote') || {}).textContent || '', rwNote: ($('#mpRwNote') || {}).textContent || '', go: ($('#go') || {}).textContent || '', car: G.car ? [Math.round(G.car.x), Math.round(G.car.z), Math.round(G.car.hint || 0)] : null }));

async function race(A, B, what) {
  // (the joiner ready, the host starts, both on the grid; the start given; a few seconds driven, each seeing the other)
  await B.page.evaluate(() => MP.go()); const r0 = await B.page.evaluate(() => MP.rdy); say(what + ': joiner ready ' + r0);
  await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 20000); say(what + ': host sees it');
  await A.page.evaluate(() => MP.go());
  await Promise.all([until(A, () => MP.phase === 'race', null, 30000), until(B, () => MP.phase === 'race', null, 30000)]); say(what + ': both on the grid');
  await Promise.all([until(A, () => MP.rc && MP.rc.go, null, 60000), until(B, () => MP.rc && MP.rc.go, null, 60000)]); say(what + ': start given');
  // (both drivers press the throttle once the countdown is over)
  await Promise.all([until(A, () => G.state === 'run' && G.cd != null && G.cd <= 0, null, 40000).catch(() => null), until(B, () => G.state === 'run' && G.cd != null && G.cd <= 0, null, 40000).catch(() => null)]);
  await Promise.all([A, B].map(P => P.page.keyboard.down('ArrowUp'))); await sleep(6000); await Promise.all([A, B].map(P => P.page.keyboard.up('ArrowUp')));
  await shot(A, 'race_' + what.replace(/\W+/g, '_') + '_host'); await shot(B, 'race_' + what.replace(/\W+/g, '_') + '_joiner');
  const sa = await state(A), sb = await state(B); say(what + ': host ' + JSON.stringify(sa)); say(what + ': joiner ' + JSON.stringify(sb));
  await A.page.evaluate(() => MP.endRace());
  await Promise.all([until(A, () => MP.phase === 'lobby', null, 30000), until(B, () => MP.phase === 'lobby', null, 30000)]);
  for (const P of [A, B]) await P.page.evaluate(() => { const e = $('#mpRes'); if (e && !e.hidden) e.hidden = true; if (G.state !== 'menu') toMenu(); });
  await Promise.all([until(A, () => G.state === 'menu', null, 20000), until(B, () => G.state === 'menu', null, 20000)]); say(what + ': back in the race room');
  return { host: sa, joiner: sb };
}


// Round 60: Race Friends on real roads, under the conditions players meet: a driver's page slower than the host's, a
// host who starts as soon as its own page has the course, a host whose presence in the room is near its cap (a car built
// in the workshop and dressed, a long race's lap times), a course the host made fetched by several drivers at once, a
// host's or a driver's page in the background (a phone's: frozen) while a course is on its way, a driver's connection cut
// and made again mid-way, the host changing its mind, a page that fails to lay the course out, a page whose stage is
// replaced behind the menu. For each: whether every driver's page laid the course out and raced, and how long it took.
// node harness/mp60.js SITE_DIR SERVER_JS USER_PACK.json [scenario,...|all] [out.json]
const cdp = async (P, m, a) => { const c = await P.page.target().createCDPSession(); try { return await c.send(m, a || {}); } finally { await c.detach().catch(() => { }); } };
const into = async (P, url) => { await until(P, () => typeof MP !== 'undefined' && typeof MPRW !== 'undefined' && typeof Rally !== 'undefined' && $('#mode_mp'), null, 120000); await P.page.evaluate(() => $('#mode_mp').click()); await until(P, () => MP.avail === true, null, 60000); };
const look = P => P.page.evaluate(() => ({ phase: MP.phase, host: MP.host, rdy: MP.rdy, cw: MP.cw, ready: !!(MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg)), co: MP.cfg ? MP.cfg.co : null, wa: MP.cfg ? MP.cfg.wa || 0 : null, key: G.T && G.T.mpKey, got: MPRW.get ? [MPRW.get.next, MPRW.get.n] : null, lost: MPRW.lost || '', cg: MPRW.cgJ || '', go: ($('#go') || {}).textContent || '', dis: !!($('#go') || {}).disabled, note: ($('#mpRwNote') || {}).textContent || '', status: ($('#mpStatus') || {}).textContent || '', rows: [...document.querySelectorAll('#mpPlayers li small')].map(e => e.textContent), built: G.T ? (G.T.__built === undefined ? null : G.T.__built) : null, st: G.state, slot: MP.slot, bytes: new TextEncoder().encode(JSON.stringify(MP.mine || {})).length, shed: typeof MP60 !== 'undefined' ? MP60.shedN : null, fails: typeof MP60 !== 'undefined' ? MP60.fails : null }));
async function keepBig(P, file, code) { // (a big course kept on the host's page as its own: one of the game's under another code)
  return P.page.evaluate(async (url, code) => { const r = await fetch(url), txt = await r.text(), K = rwPackIn(txt); K.code = code; K.name = 'Big own course'; const t2 = rwPackOut(K); await RealUI.keep(rwPackIn(t2), t2); return { code, n: t2.length }; }, file, code); }
async function waitAll(Ps, cond, ms) { const t = Date.now(); const out = {}; await Promise.all(Ps.map(async P => { try { await until(P, cond, null, ms); out[P.name] = Date.now() - t; } catch (e) { out[P.name] = null; } })); return out; }
const rwReady = () => !!(MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg));
async function endRace(A, Bs) { try { await A.page.evaluate(() => MP.endRace()); } catch (e) { } await sleep(3000);
  for (const P of [A].concat(Bs)) await P.page.evaluate(() => { const e = $('#mpRes'); if (e && !e.hidden) e.hidden = true; if (G.state !== 'menu') toMenu(); }).catch(() => { }); await sleep(1500); }
// (the host's start: who is on the grid once the race is under way, and who watches)
async function startAndSee(A, Bs, ms) { const t = Date.now(); await A.page.evaluate(() => MP.go()); let raceMs = null;
  try { await until(A, () => MP.phase === 'race', null, ms || 240000); raceMs = Date.now() - t; } catch (e) { }
  await sleep(2500); const r = { raceMs }; for (const P of [A].concat(Bs)) r[P.name] = await look(P); r.allRaced = Bs.every(P => r[P.name].phase === 'race' && r[P.name].slot >= 0); return r; }
async function room(open, n, opts) { // (a host and n drivers in one race)
  const A = await open('host'); if (opts && opts.hostCar) await A.page.evaluate(opts.hostCar); await A.page.evaluate(() => MP.hostRace()); const code = await A.page.evaluate(() => MP.code);
  const Bs = []; for (let k = 0; k < n; k++) { const P = await open(n > 1 ? 'j' + (k + 1) : 'joiner'); await P.page.evaluate(c => MP.joinCode(c), code); Bs.push(P); } await sleep(2500); return { A, Bs }; }
async function scenario(name, url, fn) {
  const res = { name }; const t1 = Date.now(); say('== ' + name);
  const Ps = []; const open = async (nm) => { const P = await openPage(url, nm); Ps.push(P); await into(P); return P; };
  try { Object.assign(res, await fn(open)); } catch (e) { res.fail = String(e && e.stack || e).slice(0, 600); say('FAILED ' + res.fail); for (const P of Ps) try { say(P.name + ' ' + JSON.stringify(await look(P))); } catch (e2) { } }
  res.errors = {}; for (const P of Ps) res.errors[P.name] = P.errors.filter(e => !/WebSocket|round 60: (the course could not be laid out|presence)/.test(e)).slice(0, 4);
  for (const P of Ps) await P.browser.close().catch(() => { }); res.s = Math.round((Date.now() - t1) / 1000); say(name + ': ' + JSON.stringify(res)); return res; }
// (a car built in the workshop, dressed in every way the looks allow, driven by the host)
const DRESSED = () => { const S0 = CARS[0], L = {}; for (const [k, t, v] of LK_SLOTS) { if (t === 'sel') L[k] = v[v.length - 1]; else if (t === 'on') L[k] = 1; else if (t === 'col') L[k] = '#3366cc'; else if (t === 'txt') L[k] = 'Abcdefghijklmnopqr'.slice(0, k === 'nat' ? 3 : 18); }
  const S = cuRegister('cu_test60big', Object.assign({}, cuStockBuild(S0), { body: S0.id, look: lkCode(L) }), false); pickCar(S); return cuCode(S.cu).length; };

(async () => {
  const RS = await raceServer(); say('race server on ' + RS.port);
  const srv = await pageServer(SITE, RS.port), url = 'http://127.0.0.1:' + srv.address().port + '/', all = {};
  const want = s => SCEN === 'all' || SCEN.split(',').includes(s);
  // 1. a driver's page eight times slower than the host's (a phone's); the driver presses Ready as soon as it can, and
  // the host starts as soon as its own page has the course (one of the game's, the Nordschleife)
  if (want('slow')) all.slow = await scenario('slow', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); await cdp(B, 'Emulation.setCPUThrottlingRate', { rate: 8 }); B.delays.push([/real\/nordschleife\.json/, 20000]); // (and on a slow connection)
    const t = Date.now(); await A.page.evaluate(() => MPRW.pick(MP, 'p:nordschleife')); await until(A, rwReady, null, 180000); const hostMs = Date.now() - t;
    await sleep(500); await B.page.evaluate(() => MP.go()); const atReady = await look(B); // (Ready, pressed while its page is still getting the course)
    const r = { hostMs, atReady, start: await startAndSee(A, [B]) }; await cdp(B, 'Emulation.setCPUThrottlingRate', { rate: 1 }); await endRace(A, [B]); return r; });
  // 2. the host starts the moment its own page has the course; the driver's page (slower) still getting it, its
  // driver not having pressed anything
  if (want('hold')) all.hold = await scenario('hold', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); await cdp(B, 'Emulation.setCPUThrottlingRate', { rate: 6 }); B.delays.push([/real\/spa\.json/, 25000]); // (and on a slow connection)
    await A.page.evaluate(() => MPRW.pick(MP, 'p:spa')); await until(A, rwReady, null, 180000); const atStart = await look(B);
    const r = { atStart, start: await startAndSee(A, [B]) }; await cdp(B, 'Emulation.setCPUThrottlingRate', { rate: 1 }); await endRace(A, [B]); return r; });
  // 3. a host whose presence is near the room's cap (a car built in the workshop and dressed; a long race's lap times
  // kept on): it picks a real course, then starts
  if (want('big')) all.big = await scenario('big', url, async open => {
    const { A, Bs: [B] } = await room(open, 1, { hostCar: DRESSED }); const cb = await A.page.evaluate(() => (MP.mine.cb || '').length);
    const before = await A.page.evaluate(() => { const b = new TextEncoder().encode(JSON.stringify(MP.mine)).length, n = Math.max(0, Math.floor((4070 - b - 8) / 8)); MP.pub({ lt: Array.from({ length: n }, () => 123.456) }); return { bytes: b, lt: n, after: new TextEncoder().encode(JSON.stringify(MP.mine)).length }; });
    await sleep(1500); const t = Date.now(); await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, rwReady, null, 180000);
    const got = await waitAll([B], rwReady, 90000), hostSees = await look(A), joiner = await look(B);
    let start = null; if (got.joiner != null) { await B.page.evaluate(() => MP.go()); await sleep(1500); start = await startAndSee(A, [B]); await endRace(A, [B]); }
    return { cb, before, joinerReadyMs: got.joiner, hostSees, joiner, start }; });
  // 4. a course the host made (a big one), fetched by two drivers at once
  if (want('three')) all.three = await scenario('three', url, async open => {
    const { A, Bs } = await room(open, 2); const k = await keepBig(A, 'real/n24h.json', 'zzbig000001');
    await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code); const got = await waitAll(Bs, () => MP.cfg && MP.cfg.rw && MP.cfg.rw.c && MPRW.ready(MP.cfg), 300000);
    const r = { size: k.n, readyMs: got, states: {} }; for (const P of Bs) r.states[P.name] = await look(P); return r; });
  // 5. the host's page in the background (a phone's: frozen) for 20 s while a driver gets its course
  if (want('hostbg')) all.hostbg = await scenario('hostbg', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); const k = await keepBig(A, 'real/nordschleife.json', 'zzbig000002'); await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code);
    await until(B, () => MPRW.get && MPRW.get.next > 5, null, 60000); const at = await look(B); await cdp(A, 'Page.setWebLifecycleState', { state: 'frozen' }); await sleep(20000); const mid = await look(B);
    await cdp(A, 'Page.setWebLifecycleState', { state: 'active' }); const got = await waitAll([B], () => MP.cfg && MP.cfg.rw && MP.cfg.rw.c && MPRW.ready(MP.cfg), 240000);
    return { at, mid, afterMs: got.joiner, end: await look(B), host: await look(A) }; });
  // 6. the driver's page in the background for 20 s while it gets the course, then back
  if (want('joinbg')) all.joinbg = await scenario('joinbg', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); const k = await keepBig(A, 'real/nordschleife.json', 'zzbig000003'); await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code);
    await until(B, () => MPRW.get && MPRW.get.next > 5, null, 60000); await cdp(B, 'Page.setWebLifecycleState', { state: 'frozen' }); await sleep(20000); await cdp(B, 'Page.setWebLifecycleState', { state: 'active' });
    const got = await waitAll([B], () => MP.cfg && MP.cfg.rw && MP.cfg.rw.c && MPRW.ready(MP.cfg), 240000); return { afterMs: got.joiner, end: await look(B) }; });
  // 7. the driver's connection to the race server cut mid-way, and made again
  if (want('cut')) all.cut = await scenario('cut', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); const k = await keepBig(A, 'real/nordschleife.json', 'zzbig000004'); await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code);
    await until(B, () => MPRW.get && MPRW.get.next > 5, null, 60000); await B.page.evaluate(() => { const N = window.__webNet; if (N && N.ws) N.ws.close(); });
    const got = await waitAll([B], () => MP.cfg && MP.cfg.rw && MP.cfg.rw.c && MPRW.ready(MP.cfg), 240000); return { afterMs: got.joiner, end: await look(B) }; });
  // 8. the host changing its mind: its own course, then one of the game's, then its own again, a second apart
  if (want('switch')) all.switch = await scenario('switch', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); const k = await keepBig(A, 'real/nordschleife.json', 'zzbig000005'); await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code); await sleep(1000);
    await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await sleep(1000); await A.page.evaluate(v => MPRW.pick(MP, v), 'c:' + k.code);
    const got = await waitAll([A, B], () => MP.cfg && MP.cfg.rw && MP.cfg.rw.c && MPRW.ready(MP.cfg), 240000); return { readyMs: got, end: { host: await look(A), joiner: await look(B) } }; });
  // 9. a driver joining while the host races a real circuit: it watches, gets the course meanwhile, and races the next
  if (want('late')) all.late = await scenario('late', url, async open => {
    const A = await open('host'); await A.page.evaluate(() => MP.hostRace()); const code = await A.page.evaluate(() => MP.code);
    await A.page.evaluate(() => MPRW.pick(MP, 'p:nring_gp')); await until(A, rwReady, null, 180000); await A.page.evaluate(() => MP.go()); await until(A, () => MP.phase === 'race', null, 30000);
    const B = await open('joiner'); await B.page.evaluate(c => MP.joinCode(c), code); await sleep(15000); const during = await look(B);
    await endRace(A, [B]); const got = await waitAll([B], () => MP.phase === 'lobby' && !!(MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg)), 120000); await B.page.evaluate(() => MP.go()); await sleep(1500);
    const r = { during, lobbyMs: got.joiner, start: await startAndSee(A, [B]) }; await endRace(A, [B]); return r; });
  // 10. a driver's page failing to lay the course out (an error thrown while building it): once, then twice
  if (want('fail')) all.fail = await scenario('fail', url, async open => {
    const { A, Bs: [B] } = await room(open, 1);
    await B.page.evaluate(() => { const b0 = window.rwBuild; window.__fails = 1; window.rwBuild = function (T) { T.__built = false; if (window.__fails > 0) { window.__fails--; throw new Error('test: failed to build'); } const r = b0(T); T.__built = true; return r; }; });
    const t = Date.now(); await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, rwReady, null, 180000);
    const once = await waitAll([B], rwReady, 60000), afterOnce = await look(B);
    await B.page.evaluate(() => { window.__fails = 2; }); await A.page.evaluate(() => MPRW.pick(MP, 'p:monaco')); await until(A, rwReady, null, 180000); await sleep(12000);
    const afterTwice = await look(B), hostSees = await look(A), start = await startAndSee(A, [B], 20000); await endRace(A, [B]);
    return { onceMs: once.joiner, afterOnce, afterTwice, hostSees, start }; });
  // 11. a driver's stage behind the menu replaced after its course was laid out (another stage built in its place)
  if (want('replaced')) all.replaced = await scenario('replaced', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, rwReady, null, 180000); const first = await waitAll([B], rwReady, 120000);
    await B.page.evaluate(() => { G.T = null; setSeed('77', { force: true }); }); const t = Date.now(); const again = await waitAll([B], rwReady, 30000);
    return { firstMs: first.joiner, againMs: again.joiner, end: await look(B) }; });
  // (pictures: the race room while the host's start waits - the host's page and the driver's, the driver's course held
  // back 40 s as on a slow connection, its Ready pressed while it comes)
  if (want('pics')) all.pics = await scenario('pics', url, async open => {
    const { A, Bs: [B] } = await room(open, 1); B.delays.push([/real\/spa\.json/, 40000]);
    for (const P of [A, B]) await P.page.setViewport({ width: 1180, height: 860 });
    await A.page.evaluate(() => MPRW.pick(MP, 'p:spa')); await until(A, rwReady, null, 180000); await sleep(1500);
    await B.page.evaluate(() => MP.go()); await sleep(1500); await A.page.evaluate(() => MP.go()); await sleep(2500);
    const dir = process.env.SHOTS || 'work/r60/pics'; fs.mkdirSync(dir, { recursive: true });
    const snap = async (P, f) => { await P.page.evaluate(() => { const e = $('#mpPlayers'); if (e) e.scrollIntoView({ block: 'center' }); }); await sleep(400); await P.page.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 85 }); };
    await snap(A, 'room_host_waiting.jpg'); await snap(B, 'room_driver_getting.jpg');
    const r = { host: await look(A), joiner: await look(B) }; await until(A, () => MP.phase === 'race', null, 120000).catch(() => { }); await sleep(2000); r.start = { host: (await look(A)).phase, joiner: (await look(B)).phase }; return r; });
  if (OUT) fs.writeFileSync(OUT, JSON.stringify({ all, log }, null, 1));
  srv.close(); RS.child.kill('SIGTERM'); process.exit(0);
})();
