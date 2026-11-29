// Round 54: a race's places with friends, on a real course's there-and-back and on a circuit's laps; and the gaps live.
// Two pages, each in its own browser, a race server run here (as mp52.js). 1: La Bollène there and back, each car put on a
// run point and held - one past the turn on its way back, the other still on its way out - and the places on both pages
// (the field, the HUD); 2: Inje over two laps, one car on its second lap and the other near the end of its first; 3: both
// driven by the game's own driver from the grid, one quicker, and each gap the HUD shows against the same gap worked out
// from the page's own record of both cars every frame. OLD=1: a round 53 build (its classic HUD; no live part).
// usage: node mp54.js SITE_DIR SERVER_JS [out.json]
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const [SITE, SERVER_JS, OUT] = process.argv.slice(2), OLD = !!process.env.OLD, LAPS = +(process.env.LAPS || (OLD ? 3 : 1));
const t0 = Date.now(), log = [], say = s => { const l = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + s; log.push(l); console.log(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SHOTS = process.env.SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const shot = async (P, name) => { if (!SHOTS) return; try { await P.page.screenshot({ path: path.join(SHOTS, name + '.jpg'), type: 'jpeg', quality: 78 }); } catch (e) { } };

async function raceServer() {
  const RS = '/tmp/rs54'; fs.rmSync(RS, { recursive: true, force: true }); fs.mkdirSync(RS + '/data', { recursive: true });
  fs.copyFileSync(SERVER_JS, RS + '/server.js'); fs.symlinkSync(path.join(__dirname, '../node_modules'), RS + '/node_modules');
  for (const f of ['index.html', 'index.html.br', 'index.html.gz']) if (fs.existsSync(path.join(SITE, f))) fs.copyFileSync(path.join(SITE, f), RS + '/' + f); // (the page it sends itself)
  if (fs.existsSync(path.join(SITE, 'real'))) fs.cpSync(path.join(SITE, 'real'), RS + '/real', { recursive: true });
  const port = 19000 + Math.floor(Math.random() * 1000);
  const child = spawn(process.execPath, [RS + '/server.js'], { env: Object.assign({}, process.env, { PORT: String(port), DATA_DIR: RS + '/data' }), stdio: ['ignore', 'pipe', 'pipe'] });
  child.stdout.on('data', d => say('server: ' + String(d).trim())); child.stderr.on('data', d => say('server err: ' + String(d).trim()));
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
async function openPage(url, name) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', protocolTimeout: 600000,
    args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--mute-audio', '--window-size=960,640'] });
  const page = await browser.newPage(); await page.setViewport({ width: 960, height: 640 });
  const errors = []; page.on('pageerror', e => errors.push(String(e && e.stack || e).slice(0, 600)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|net::ERR/.test(m.text())) errors.push('console: ' + m.text().slice(0, 400)); });
  await page.setRequestInterception(true);
  page.on('request', q => { const u = q.url();
    if (u.startsWith('http://127.0.0.1:')) return q.continue();
    if (/three(\.min)?\.js/.test(u)) return q.respond({ status: 200, contentType: 'text/javascript', body: THREE_JS });
    if (u.startsWith('data:') || u.startsWith('blob:')) return q.continue();
    q.abort(); });
  await page.goto(url, { waitUntil: 'load', timeout: 180000 });
  return { name, browser, page, errors };
}
const until = (P, fn, arg, ms = 60000) => P.page.waitForFunction(fn, { timeout: ms, polling: 250 }, arg);
const sig = P => P.page.evaluate(() => { const T = G.T, R = x => Math.round(x * 100) / 100; if (!T) return null;
  return { key: T.mpKey, real: !!T.real, n: T.pts.length, laps: T.rwRun ? T.rwRun.laps || 0 : 0, km: Math.round(T.length) / 1000, h: (strHash(JSON.stringify(T.pts.map(p => [R(p.x), R(p.z), R(p.y), R(p.w), p.surf]))) >>> 0).toString(16) }; });
// (where a page stands: its room, the race's settings as it holds them, its screen and replay, the cars it keeps)
const st = P => P.page.evaluate(() => { const r = [...MP.rivals.values()][0];
  return { phase: MP.phase, host: MP.host, ph: MP.cfg && MP.cfg.ph, rd: MP.cfg && MP.cfg.rd, state: G.state, replay: Replay.on, reel: !!Replay.reel, backDue: !!MP.backDue, hw: MP.mine.hw || 0, rv: MP.mine.rv || 0, myPh: MP.mine.ph, rdy: MP.rdy,
    rivals: MP.rivals.size, hr: r && r.hr ? r.hr.length : 0, hold: typeof MP.hlHold === 'function' ? MP.hlHold(Date.now()) : null, res: !($('#mpRes') || { hidden: true }).hidden }; });
const lapBtns = P => P.page.evaluate(() => ({ row: !$('#mpLapRow').hidden, shown: [...document.querySelectorAll('#mpLapRow button')].filter(b => !b.hidden).map(b => b.textContent), on: [...document.querySelectorAll('#mpLapRow button')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.textContent), lp: MP.cfg.lp, co: MP.cfg.co }));


// the race started and its countdown over, on every page given
async function begin(L, what) {
  const [A, B] = L; if (B) { await B.page.evaluate(() => { if (!MP.rdy) MP.go(); }); await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 20000); }
  await A.page.evaluate(() => MP.go());
  await Promise.all(L.map(P => until(P, () => MP.phase === 'race' && MP.rc && MP.rc.go, null, 60000)));
  await Promise.all(L.map(P => until(P, () => G.state === 'run' && G.cd != null && G.cd <= 0, null, 60000))); say(what + ': started');
}
// (each page: a car put on run point r and held there on the handbrake, or let go; the field as the page has it)
const hook = P => P.page.evaluate(() => { const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); if (window.__hold && G.state === 'run') { inp.sp = null; inp.steer = 0; inp.throttle = 0; inp.brake = 0; inp.handbrake = true; } }; });
const put = (P, r) => P.page.evaluate(r => { const T = G.T, S = G.phys || G.spec, k = G.car, c = makeCar(S, T, r); c.dmg = k.dmg; c.tyre = k.tyre; c.es = k.es; c.brk = k.brk; G.car = c; c.hint = r; G.prog = r; G.odoAtProg = G.odo; G.cut = null; window.__hold = true; }, r);
const field = P => P.page.evaluate(() => { const t = s => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.textContent : null; };
  return { me: MP.my, prog: G.prog - G.T.startIdx, rd: G.car.info ? Math.round(G.car.info.rd) : null, dist: G.car.info ? Math.round(G.car.info.dist) : null, F: (MP.F || []).map(f => (f.me ? '*' : '') + f.name + ':' + Math.round(f.m)),
    hud: typeof SimHud === 'object' ? { pos: t('#simT .st-pos b'), of: t('#simT .st-pos i'), lap: t('#simT .st-lap b'), laps: t('#simT .st-lap i'), rows: [...document.querySelectorAll('#simS .ss-r')].map(r => r.innerText.replace(/\s+/g, ' ')),
      ah: t('#simT .st-ah b'), bh: t('#simT .st-bh b') } : { lapPos: t('#lapPos'), stand: [...document.querySelectorAll('#mpStand .mprow, #mpStand .twr')].map(r => r.innerText.replace(/\s+/g, ' ')) } }; });
const placeOf = (f, who) => f.F.findIndex(s => who === 'me' ? s[0] === '*' : s[0] !== '*') + 1;

(async () => {
  const RS = await raceServer(); say('race server on ' + RS.port);
  const srv = await pageServer(SITE, RS.port), url = 'http://127.0.0.1:' + srv.address().port + '/', res = { site: SITE, old: OLD };
  const [A, B] = await Promise.all([openPage(url, 'host'), openPage(url, 'other')]);
  try {
    for (const P of [A, B]) { await until(P, () => typeof MP !== 'undefined' && typeof MPRW !== 'undefined' && typeof Rally !== 'undefined' && $('#mode_mp'), null, 120000); await P.page.evaluate(() => $('#mode_mp').click()); await hook(P); }
    await Promise.all([until(A, () => MP.avail === true, null, 60000), until(B, () => MP.avail === true, null, 60000)]); say('both connected');
    await A.page.evaluate(() => MP.hostRace()); const code = await A.page.evaluate(() => MP.code); say('race ' + code);
    if (!process.env.ONLYLIVE) {
    // ---- 1. a there-and-back: one car past the turn, on its way back; the other still on its way out ----
    await A.page.evaluate(() => MPRW.pick(MP, 'p:bollene_rt')); await until(A, () => MP.cfg && MPRW.ready(MP.cfg), null, 180000);
    await B.page.evaluate(c => MP.joinCode(c), code); await until(B, () => MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg), null, 180000); say('both have La Bollène there and back');
    await begin([A, B], 'there and back');
    const rb = await A.page.evaluate(() => { const T = G.T; for (let r = T.cN; r < T.alf.length; r++) if (T.alf[r] < 0) return r; return null; }), s0 = await A.page.evaluate(() => G.T.startIdx);
    res.rt = { wayBack: rb, start: s0, cases: [] }; say('the way back begins at run point ' + rb);
    for (const [ra, rbb, want] of [[rb + 150, rb - 150, 'host'], [rb - 150, rb + 150, 'other'], [rb + 400, rb + 100, 'host']]) {
      await put(A, ra); await put(B, rbb); await sleep(3500); const fa = await field(A), fb = await field(B);
      const c = { host: ra, other: rbb, want, A: fa, B: fb, hostPlaceOnA: placeOf(fa, 'me'), hostPlaceOnB: placeOf(fb, 'other') }; c.ok = want === 'host' ? c.hostPlaceOnA === 1 && c.hostPlaceOnB === 1 : c.hostPlaceOnA === 2 && c.hostPlaceOnB === 2;
      res.rt.cases.push(c); say('host at ' + ra + ', other at ' + rbb + ': host page ' + JSON.stringify(fa) + '; other page ' + JSON.stringify(fb) + ' -> ' + (c.ok ? 'right' : 'WRONG'));
      await shot(A, 'rt_' + ra + '_host'); }
    await A.page.evaluate(() => MP.endRace()); await Promise.all([A, B].map(P => until(P, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000).catch(() => null)));
    // ---- 2. a circuit of two laps: one car on its second lap, the other near the end of its first ----
    await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, () => MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg), null, 180000);
    await A.page.evaluate(() => { const b = $('#mp_lp2'); if (b && !b.hidden) b.click(); else MP.setCfg({ lp: 2 }); });
    await Promise.all([A, B].map(P => until(P, () => MP.cfg && MP.cfg.lp === 2 && MPRW.ready(MP.cfg) && G.T && G.T.rwRun && G.T.rwRun.laps === 2, null, 180000))); say('both have Inje, 2 laps');
    await begin([A, B], 'circuit');
    const M = await A.page.evaluate(() => G.T.rwRun.M), si = await A.page.evaluate(() => G.T.startIdx); res.lap = { M, start: si, cases: [] };
    for (const [ra, rbb, want] of [[si + M + 100, si + M - 100, 'host'], [si + M - 60, si + M + 60, 'other'], [si + 300, si + 200, 'host']]) {
      await put(A, ra); await put(B, rbb); await sleep(3500); const fa = await field(A), fb = await field(B);
      const c = { host: ra, other: rbb, want, A: fa, B: fb, hostPlaceOnA: placeOf(fa, 'me'), hostPlaceOnB: placeOf(fb, 'other') }; c.ok = want === 'host' ? c.hostPlaceOnA === 1 && c.hostPlaceOnB === 1 : c.hostPlaceOnA === 2 && c.hostPlaceOnB === 2;
      res.lap.cases.push(c); say('host at ' + ra + ', other at ' + rbb + ': host page ' + JSON.stringify(fa) + '; other page ' + JSON.stringify(fb) + ' -> ' + (c.ok ? 'right' : 'WRONG')); }
    await shot(A, 'lap_host'); await shot(B, 'lap_other');
    await A.page.evaluate(() => MP.endRace()); await Promise.all([A, B].map(P => until(P, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000).catch(() => null)));
    } else { await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, () => MP.cfg && MPRW.ready(MP.cfg), null, 180000); await B.page.evaluate(c => MP.joinCode(c), code); await until(B, () => MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg), null, 180000); say('both have Inje'); }
    // ---- 3. the gaps, live: both cars driven by the game's driver from the grid, one quicker; each page's own record of
    // both cars every frame (the race's clock, how far along), the gap worked out from it, against what the HUD says ----
    if (!OLD && !process.env.NOLIVE) {
      await A.page.evaluate(() => { window.__hold = false; }); await B.page.evaluate(() => { window.__hold = false; });
      await begin([A, B], 'live');
      await require('./drive54').stage(A.page, 0.9); await require('./drive54').stage(B.page, 0.72);
      for (const P of [A, B]) await P.page.evaluate(() => { window.__rec = []; const o = updateHud; window.updateHud = updateHud = function (sp) { o(sp); const R = MP.raceNow(), r = [...MP.rivals.values()][0]; if (R != null && r && G.state === 'run') window.__rec.push([R, MP.myM(), MP.along(r)]); }; /* (after the frame's physics, as the HUD's own record is: each car where it is then) */ });
      // (every half second, on each page at one moment: the HUD brought up to date and read, and the gap worked out from the
      // page's own record of both cars every frame - how long ago the car ahead was where the one behind is now)
      const secs = +(process.env.SECS || 40), out = { host: [], other: [] };
      for (let k = 0; k < secs * 2; k++) { await sleep(500);
        for (const P of [A, B]) { const x = await P.page.evaluate(() => { const put = Gaps.put; Gaps.put = () => { }; try { RaceInfo.at = 0; SimHud.t5 = 0; SimHud.frame(Math.hypot(G.car.u, G.car.v)); } finally { Gaps.put = put; } // (the panels redone from the records as they stood at the end of the last frame: no record of this moment between frames)
            const t = s => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.textContent : null; }, rec = window.__rec, r = [...MP.rivals.values()][0]; if (!rec.length || !r) return null; const [R, my, other] = rec[rec.length - 1];
            const tAt = (col, m) => { if (m <= rec[0][col]) return null; for (let i = 1; i < rec.length; i++) if (rec[i][col] >= m && rec[i - 1][col] < m) { const a = rec[i - 1], b = rec[i], f = (m - a[col]) / (b[col] - a[col]); return a[0] + (b[0] - a[0]) * f; } return null; };
            const ahead = my > other, tw = ahead ? tAt(1, other) : tAt(2, my); if (tw == null) return null; const g = R - tw, shown = ahead ? t('#simT .st-bh b') : t('#simT .st-ah b');
            return { R: Math.round(R * 10) / 10, my: Math.round(my), other: Math.round(other), pos: t('#simT .st-pos b'), want: Math.round(g * 1000) / 1000, shown, d: shown == null ? null : Math.round((Math.abs(parseFloat(shown.replace('+', ''))) - g) * 1000) / 1000, rows: [...document.querySelectorAll('#simS .ss-r')].map(e => e.innerText.replace(/\s+/g, ' ')) }; });
          if (x) out[P.name].push(x); } }
      await shot(A, 'live_host'); await shot(B, 'live_other');
      res.live = out;
      // (each page: the HUD's record of each car - its time at each point - against the page's own, every 2 m of the first 300 m)
      for (const P of [A, B]) res['trace_' + P.name] = await P.page.evaluate(() => { const rec = window.__rec, r = [...MP.rivals.values()][0], me = MP.F.find(f => f.me), out = [];
        const tAt = (col, m) => { for (let i = 1; i < rec.length; i++) if (rec[i][col] >= m && rec[i - 1][col] < m) { const a = rec[i - 1], b = rec[i], f = (m - a[col]) / (b[col] - a[col]); return a[0] + (b[0] - a[0]) * f; } return null; };
        for (let m = 2; m <= 300; m += 2) { const h1 = Gaps.at(me.peer, m), r1 = tAt(1, m), h2 = Gaps.at(r.peer, m), r2 = tAt(2, m); out.push([m, h1 == null ? null : +h1.toFixed(3), r1 == null ? null : +r1.toFixed(3), h2 == null ? null : +h2.toFixed(3), r2 == null ? null : +r2.toFixed(3)]); }
        return { first: rec.slice(0, 3), out }; });
      for (const k of ['host', 'other']) { const L = res.live[k].filter(x => x.d != null && x.want > 0.3); const worst = L.reduce((m, x) => Math.max(m, Math.abs(x.d)), 0); say(k + ' page: ' + L.length + ' gaps compared, worst difference ' + worst.toFixed(2) + ' s; e.g. ' + JSON.stringify(L.slice(-3))); res.live[k + 'Worst'] = worst; }
      await A.page.evaluate(() => MP.endRace());
    }
  } catch (e) { say('FAILED ' + (e && e.stack || e)); res.fail = String(e && e.message || e); }
  res.errors = { host: A.errors.slice(0, 8), other: B.errors.slice(0, 8) }; say('errors ' + JSON.stringify(res.errors));
  res.log = log; if (OUT) fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  await A.browser.close(); await B.browser.close(); srv.close(); RS.child.kill('SIGTERM'); process.exit(0);
})();
