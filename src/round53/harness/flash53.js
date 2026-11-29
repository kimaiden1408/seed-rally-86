// Round 53: a flashback, after the flashback's copies stopped taking the stage along: a seeded stage and Spa driven a few
// seconds, the flashback opened, rewound a moment and driven on from there; the car where it was then, the stage the
// same stage, and on it goes. usage: PAGE=... node flash53.js
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site53/index.html', { offline: true, w: 900, h: 600 }), page = H.page, out = [];
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  for (const course of ['', 'Spa']) {
    if (course) { await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 1 })); }); await page.click('#mode_real'); await sleep(1500);
      await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
      await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n) && !$('#busySay').offsetParent, { timeout: 240000 }, course); await sleep(1500); }
    await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 });
    await page.keyboard.down('ArrowUp'); await sleep(6000); await page.keyboard.up('ArrowUp');
    const before = await page.evaluate(() => ({ T: G.T.seed, t: Math.round(G.time * 10) / 10, hint: G.car.hint, prog: G.prog, buf: Flash.buf.length, can: Flash.can(), sameT: Flash.buf.length ? (() => { const w = Flash.buf[0].car.w || []; return w.every(x => !x.gJ || !x.gJ.T || x.gJ.T === G.T); })() : null }));
    const opened = await page.evaluate(() => Replay.open(true)); await sleep(800);
    await page.evaluate(() => { Replay.seek(Math.max(Replay.t0, Replay.t1 - 2.5)); }); await sleep(500);
    await page.evaluate(() => Replay.fbGo()); await sleep(500);
    const after = await page.evaluate(() => ({ state: G.state, t: Math.round(G.time * 10) / 10, hint: G.car.hint, prog: G.prog, T: G.T.seed, left: Flash.left }));
    await page.keyboard.down('ArrowUp'); await sleep(3000); await page.keyboard.up('ArrowUp');
    const on = await page.evaluate(() => ({ state: G.state, t: Math.round(G.time * 10) / 10, hint: G.car.hint, prog: G.prog, speed: Math.round(Math.hypot(G.car.u, G.car.v) * 3.6) }));
    out.push({ course: course || 'seeded', before, opened, after, on }); console.log(JSON.stringify(out[out.length - 1]));
    await page.evaluate(() => toMenu()); await sleep(1500);
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5))); await H.close();
})();
