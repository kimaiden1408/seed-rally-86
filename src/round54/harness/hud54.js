// Round 54: the sim HUD in a single stage, as a player sees it: the stage started, driven a while with the throttle held
// (the game's own steering help keeping it on the road), and four times a second what each panel says against what the
// game holds (the speed, the gear, the revs, the time, the tyres and brakes, the place along the stage). Pictures.
// usage: PAGE=work/site54/index.html W=1280 H=720 SECS=20 node hud54.js OUTDIR
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'work/r54/res/hud'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w: +(process.env.W || 1280), h: +(process.env.H || 720) }), page = H.page;
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof SimHud === 'object', { timeout: 180000 }); await sleep(1500);
  if (process.env.CLASSIC) await page.evaluate(() => { Ctl.feel.hud = 'classic'; });
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run', { timeout: 180000 }); await sleep(300);
  await page.evaluate(() => { const o = pollInput; window.pollInput = pollInput = function (dt) { o(dt); if (G.state === 'run' && !G.finished) { inp.throttle = window.__thr == null ? 0.85 : window.__thr; } }; });
  const S = [], secs = +(process.env.SECS || 20);
  for (let k = 0; k < secs * 4; k++) {
    await sleep(250);
    if (k === secs * 2) await page.evaluate(() => { window.__thr = 0; inp.brake = 1; }); // (half way: the brakes on for a moment)
    if (k === secs * 2 + 6) await page.evaluate(() => { window.__thr = null; inp.brake = 0; });
    S.push(await page.evaluate(() => { const c = G.car, t = s => { const e = document.querySelector(s); return e ? e.textContent : null; }, sp = Math.hypot(c.u, c.v) * 3.6;
      return { t: Math.round(G.time * 100) / 100, hud: { time: t('#simT .st-time'), lapL: t('#simT .st-lap small'), lap: t('#simT .st-lap b'), of: t('#simT .st-lap i'), spd: t('#simD .sd-spd b'), gear: t('#simD .sd-gear'), rpm: t('#simD .sd-rpm b'),
          ty: [...document.querySelectorAll('#simD .ty')].map(e => e.querySelector('b').textContent + ' ' + e.querySelector('small').textContent + ' ' + e.className), led: [...document.querySelectorAll('#simD .sd-led i')].map(e => e.className || '.').join(''), chips: t('#simD .sd-chips') },
        game: { spd: Math.round(sp), gear: c.gear, rpm: Math.round(c.rpm), time: fmtT(G.time + G.penalty), ty: c.tyre ? c.tyre.map(q => Math.round(q.T) + ' ' + q.p.toFixed(2)) : null, brk: c.brk ? c.brk.map(Math.round) : null, prog: G.prog - G.T.startIdx, span: G.T.finishIdx - G.T.startIdx, thr: inp.throttle, brake: inp.brake } }; }));
  }
  const vis = await page.evaluate(() => { const r = s => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return e.getClientRects().length ? [Math.round(b.left), Math.round(b.top), Math.round(b.width), Math.round(b.height)] : null; };
    return { hudAttr: $('#hud').dataset.hud, simT: r('#simT'), simD: r('#simD'), simS: r('#simS'), classicTime: r('#time'), classicDash: r('#dashC'), mini: r('#mini'), notes: r('#notes'), grip: r('#grip') }; });
  await page.screenshot({ path: OUT + '/stage.png' });
  // (the numbers on the panels against the game's, where each was read in the same frame)
  let spdOff = 0, gearOff = 0, rpmOff = 0, timeOff = 0, tyOff = 0; for (const s of S) { const h = s.hud, g = s.game; if (h.spd == null) continue;
    if (Math.abs(+h.spd - g.spd) > 1) spdOff++; const gt = g.gear === -1 ? 'R' : g.gear === 0 ? 'N' : String(g.gear); if (h.gear !== gt) gearOff++; if (Math.abs(+h.rpm - g.rpm) > 30) rpmOff++; if (h.time !== g.time) timeOff++;
    if (g.ty) for (let i = 0; i < 4; i++) { const [a, b] = h.ty[i].split(' '), [c, d] = g.ty[i].split(' '); if (Math.abs(parseInt(a) - +c) > 1 || Math.abs(+b - +d) > 0.011) { tyOff++; break; } } }
  const res = { vis, samples: S.length, off: { spdOff, gearOff, rpmOff, timeOff, tyOff }, errors: H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8), first: S[4], mid: S[Math.floor(S.length / 2)], last: S[S.length - 1] };
  console.log(JSON.stringify({ vis, off: res.off, errors: res.errors }, null, 0));
  for (const s of [S[4], S[Math.floor(S.length / 2) + 2], S[S.length - 1]]) console.log(JSON.stringify(s));
  fs.writeFileSync(OUT + '/stage.json', JSON.stringify(Object.assign(res, { S }), null, 1));
  await H.close();
})();
