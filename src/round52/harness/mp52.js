// Round 52: Race friends on a real circuit - its laps from one, and a driver watching the race's replay while the others
// go back to the start. Two pages, each in its own browser, from a page server here whose config.js names a race server
// run here from server.js (as mp46.js). The host (A) picks Inje; the lap buttons each course shows; a race of LAPS laps
// (default 1) laid out the same on both pages; both race it a few seconds and are finished there; the other driver (B)
// opens the race's highlights and goes on to the whole replay. Then: whether the race is held for it; the host gathering
// everyone at the start while B still watches; the host racing on its own meanwhile; B closing the replay and being at
// the start with the room; one more race together. OLD=1: a round 51 build (no lap 1, nothing held for the whole replay).
// usage: node mp52.js SITE_DIR SERVER_JS [out.json]
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), http = require('http'), { spawn } = require('child_process');
const THREE_JS = fs.readFileSync(path.join(__dirname, '../node_modules/three/build/three.min.js'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mp3': 'audio/mpeg', '.json': 'application/json' };
const [SITE, SERVER_JS, OUT] = process.argv.slice(2), OLD = !!process.env.OLD, LAPS = +(process.env.LAPS || (OLD ? 3 : 1));
const t0 = Date.now(), log = [], say = s => { const l = ((Date.now() - t0) / 1000).toFixed(1) + 's ' + s; log.push(l); console.log(l); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SHOTS = process.env.SHOTS; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const shot = async (P, name) => { if (!SHOTS) return; try { await P.page.screenshot({ path: path.join(SHOTS, name + '.jpg'), type: 'jpeg', quality: 78 }); } catch (e) { } };

async function raceServer() {
  const RS = '/tmp/rs52'; fs.rmSync(RS, { recursive: true, force: true }); fs.mkdirSync(RS + '/data', { recursive: true });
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

async function startRace(A, B, what) {
  if (B) { await B.page.evaluate(() => { if (!MP.rdy) MP.go(); }); await until(A, () => MP.drivers().some(p => !p.sameTab && p.presence && p.presence.rdy), null, 20000); }
  await A.page.evaluate(() => MP.go());
  const L = B ? [A, B] : [A];
  await Promise.all(L.map(P => until(P, () => MP.phase === 'race' && MP.rc && MP.rc.go, null, 60000)));
  await Promise.all(L.map(P => until(P, () => G.state === 'run' && G.cd != null && G.cd <= 0, null, 40000).catch(() => null))); say(what + ': started');
  await Promise.all(L.map(P => P.page.keyboard.down('ArrowUp'))); await sleep(6000); await Promise.all(L.map(P => P.page.keyboard.up('ArrowUp')));
}

(async () => {
  const RS = await raceServer(); say('race server on ' + RS.port);
  const srv = await pageServer(SITE, RS.port), url = 'http://127.0.0.1:' + srv.address().port + '/', res = { site: SITE, old: OLD, laps: LAPS };
  const [A, B] = await Promise.all([openPage(url, 'host'), openPage(url, 'other')]);
  try {
    for (const P of [A, B]) { await until(P, () => typeof MP !== 'undefined' && typeof MPRW !== 'undefined' && typeof Rally !== 'undefined' && $('#mode_mp'), null, 120000); await P.page.evaluate(() => $('#mode_mp').click()); }
    await Promise.all([until(A, () => MP.avail === true, null, 60000), until(B, () => MP.avail === true, null, 60000)]); say('both connected');
    await A.page.evaluate(() => MP.hostRace()); const code = await A.page.evaluate(() => MP.code); say('race ' + code);
    await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, () => MP.cfg && MPRW.ready(MP.cfg), null, 120000);
    await B.page.evaluate(c => MP.joinCode(c), code); await until(B, () => MP.cfg && MP.cfg.co === 'rw' && MPRW.ready(MP.cfg), null, 120000); say('both have Inje');
    // ---- the laps each course offers, and a lap count taken as the nearest a course can have ----
    res.laps0 = await lapBtns(A); say('Inje, lap buttons ' + JSON.stringify(res.laps0));
    if (!OLD) {
      say('lap 1 button: ' + JSON.stringify(await A.page.evaluate(() => { const b = $('#mp_lp1'); return { dis: b.disabled, hid: b.hidden, host: MP.host, ph: MP.cfg.ph, co: MP.cfg.co, state: G.state, mode: Rally.mode }; })));
      await A.page.evaluate(() => $('#mp_lp1').click()); await until(A, () => MP.cfg.lp === 1, null, 60000); // (the course laid out again for one lap holds the page a few seconds)
      await A.page.evaluate(() => $('#mp_co1').click()); await until(A, () => MP.cfg.co === 'rx', null, 60000); await sleep(600);
      res.lapsRx = await lapBtns(A); res.lapsRxOther = await until(B, () => MP.cfg.co === 'rx', null, 20000).then(() => lapBtns(B)); say('rallycross after 1 lap: host ' + JSON.stringify(res.lapsRx) + ', other ' + JSON.stringify(res.lapsRxOther));
      await A.page.evaluate(() => MPRW.pick(MP, 'p:inje')); await until(A, () => MP.cfg.co === 'rw' && MPRW.ready(MP.cfg), null, 120000);
    }
    await A.page.evaluate(n => { const b = $('#mp_lp' + n); if (b && !b.hidden) b.click(); else MP.setCfg({ lp: n }); }, LAPS);
    await Promise.all([A, B].map(P => until(P, n => MP.cfg && MP.cfg.lp === n && MPRW.ready(MP.cfg) && G.T && G.T.rwRun && G.T.rwRun.laps === n, LAPS, 120000)));
    res.lapsRw = await lapBtns(A); res.sig = [await sig(A), await sig(B)]; say('Inje for ' + LAPS + ': buttons ' + JSON.stringify(res.lapsRw) + '; host ' + JSON.stringify(res.sig[0]) + '; other ' + JSON.stringify(res.sig[1]));
    res.facts = await B.page.evaluate(() => $('#mpFacts').textContent); say('other page: ' + res.facts); await shot(A, '1_host_laps');
    // ---- the race, both finished; the other driver into the highlights, then the whole replay ----
    await startRace(A, B, 'race 1');
    for (const P of [A, B]) await P.page.evaluate(() => finishRun());
    await Promise.all([A, B].map(P => until(P, () => MP.phase === 'done' && G.finShown, null, 30000))); say('both finished: host ' + JSON.stringify(await st(A)) + ' other ' + JSON.stringify(await st(B)));
    await B.page.evaluate(() => Replay.openReel({})); await sleep(1500); const hadReel = await B.page.evaluate(() => !!Replay.reel);
    if (hadReel) await B.page.evaluate(() => Replay.reelFull()); await sleep(500); const tFull = Date.now();
    res.inReplay = await st(B); say('other page in the whole replay (from the highlights: ' + hadReel + '): ' + JSON.stringify(res.inReplay)); await shot(B, '2_other_full_replay');
    // ---- 25 s on: held for it, or everyone sent back? ----
    const seen = []; for (let k = 0; k < 25; k++) { await sleep(1000); const a = await st(A), b = await st(B); seen.push([k + 1, a.ph, a.state, b.state, b.replay ? 1 : 0, b.phase]); }
    res.after25 = { host: await st(A), other: await st(B), seen: seen.filter((s, i) => !i || JSON.stringify(s.slice(1)) !== JSON.stringify(seen[i - 1].slice(1))) };
    say('25 s later: host ' + JSON.stringify(res.after25.host) + '; other ' + JSON.stringify(res.after25.other)); say('as it went ' + JSON.stringify(res.after25.seen));
    if (OLD) throw new Error('done (old build)');
    // ---- the host gathers everyone at the start while the other still watches ----
    const hr0 = res.after25.other.hr; await A.page.evaluate(() => MP.endRace());
    await until(A, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000); await sleep(3000);
    res.gathered = { host: await st(A), other: await st(B), seenFromHost: await A.page.evaluate(() => { const p = MP.drivers().find(q => !q.sameTab); return p ? { ph: p.presence.ph, rv: p.presence.rv, rdy: p.presence.rdy, hw: p.presence.hw } : null; }),
      list: await A.page.evaluate(() => [...document.querySelectorAll('#mpPlayers li')].map(li => li.innerText.replace(/\s+/g, ' '))) };
    say('gathered at the start: host ' + JSON.stringify(res.gathered.host) + '; other ' + JSON.stringify(res.gathered.other) + '; the host sees ' + JSON.stringify(res.gathered.seenFromHost) + ' ' + JSON.stringify(res.gathered.list)); await shot(A, '3_host_room_other_watching'); await shot(B, '4_other_still_watching');
    // ---- the host races on its own meanwhile; the other's replay keeps its cars ----
    await startRace(A, null, 'race 2 (host alone)'); await sleep(1000);
    res.meanwhile = { host: await st(A), other: await st(B), hr0 }; say('meanwhile: host ' + JSON.stringify(res.meanwhile.host) + '; other ' + JSON.stringify(res.meanwhile.other) + ' (its record of the host had ' + hr0 + ' states)');
    // ---- the other closes the replay: at the start, with the race the room is on ----
    await B.page.evaluate(() => Replay.exit()); await sleep(2500); res.closed = await st(B); res.closedList = await B.page.evaluate(() => ({ status: $('#mpStatus').textContent, go: $('#go').textContent }));
    say('replay closed after ' + ((Date.now() - tFull) / 1000).toFixed(0) + ' s in it: ' + JSON.stringify(res.closed) + ' ' + JSON.stringify(res.closedList)); await shot(B, '5_other_back_in_room');
    await A.page.evaluate(() => MP.endRace()); await Promise.all([A, B].map(P => until(P, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000).catch(() => null)));
    res.lobby = { host: await st(A), other: await st(B) }; say('both at the start: ' + JSON.stringify(res.lobby));
    // ---- one more race together, and the replay closed before the room goes back (as before) ----
    await startRace(A, B, 'race 3'); for (const P of [A, B]) await P.page.evaluate(() => finishRun());
    await Promise.all([A, B].map(P => until(P, () => MP.phase === 'done' && G.finShown, null, 30000)));
    await B.page.evaluate(() => Replay.openReel({})); await sleep(4000); await B.page.evaluate(() => Replay.exit()); await sleep(1000); res.race3 = { other: await st(B) }; say('race 3, replay watched and closed: ' + JSON.stringify(res.race3.other));
    await Promise.all([A, B].map(P => until(P, () => MP.phase === 'lobby' && G.state === 'menu', null, 40000).catch(() => null))); res.race3.end = { host: await st(A), other: await st(B) }; say('race 3 over by itself: ' + JSON.stringify(res.race3.end));
    // ---- the host itself watching the whole replay when the race is over (the four minutes up, or gathered): kept in it ----
    await startRace(A, B, 'race 4'); for (const P of [A, B]) await P.page.evaluate(() => finishRun());
    await Promise.all([A, B].map(P => until(P, () => MP.phase === 'done' && G.finShown, null, 30000)));
    await A.page.evaluate(() => Replay.openReel({})); await sleep(1500); if (await A.page.evaluate(() => !!Replay.reel)) await A.page.evaluate(() => Replay.reelFull()); await sleep(1000);
    await A.page.evaluate(() => MP.endRace()); await until(B, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000); await sleep(2000);
    res.hostWatch = { host: await st(A), other: await st(B), otherList: await B.page.evaluate(() => [...document.querySelectorAll('#mpPlayers li')].map(li => li.innerText.replace(/\s+/g, ' '))) };
    say('race 4, the host in the whole replay as it ends: host ' + JSON.stringify(res.hostWatch.host) + '; other ' + JSON.stringify(res.hostWatch.other) + ' ' + JSON.stringify(res.hostWatch.otherList));
    await A.page.evaluate(() => Replay.exit()); await until(A, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000); await sleep(1500); res.hostBack = await st(A); say('host out of the replay: ' + JSON.stringify(res.hostBack));
    await startRace(A, B, 'race 5'); res.race5 = { host: await st(A), other: await st(B) }; say('race 5 under way: ' + JSON.stringify(res.race5));
    await A.page.evaluate(() => MP.endRace()); await Promise.all([A, B].map(P => until(P, () => MP.phase === 'lobby' && G.state === 'menu', null, 30000).catch(() => null)));
  } catch (e) { say((/done \(old/.test(String(e)) ? '' : 'FAILED ') + (e && e.stack || e)); if (!/done \(old/.test(String(e))) res.fail = String(e && e.message || e); for (const P of [A, B]) try { say(P.name + ' ' + JSON.stringify(await st(P))); } catch (e2) { } }
  res.errors = { host: A.errors.slice(0, 8), other: B.errors.slice(0, 8) }; say('errors ' + JSON.stringify(res.errors));
  res.log = log; if (OUT) fs.writeFileSync(OUT, JSON.stringify(res, null, 1));
  await A.browser.close(); await B.browser.close(); srv.close(); RS.child.kill('SIGTERM'); process.exit(0);
})();
