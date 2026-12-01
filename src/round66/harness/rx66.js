// Round 66: a rallycross race against the game's drivers (the player's car driven by the rallycross AI, as modes54),
// every car's air sampled twice a second: the wake at its body (the deficit), its drag and downforce against its figures,
// the push of a nose behind it, how many cars it keeps a path for; and the race: who finished, who went out, page errors.
// usage: PAGE=work/site66/index.html SECS=150 AE=1|solo|0 node harness/rx66.js OUT.json
const L = require('./lib46'), D = require('./drive54'), fs = require('fs'), path = require('path'), sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const OUT = process.argv[2] || 'work/r66/results/rx66.json', SECS = +(process.env.SECS || 150), AE = process.env.AE || '1';
  const H = await L.open(process.env.PAGE || 'work/site66/index.html', { offline: true, w: 960, h: 540 }), page = H.page, res = { ae: AE, samples: [], fin: null };
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof RX === 'object', { timeout: 180000 }); await sleep(1500);
  await page.evaluate(ae => { if (typeof AE66 !== 'undefined') AE66.on = ae === '1' ? true : ae === 'solo' ? 'solo' : false; }, AE);
  await page.click('#mode_rx'); await sleep(2500);
  await page.waitForFunction(() => G.T && G.T.loop, { timeout: 240000 }); await sleep(1500); await page.click('#go');
  await page.waitForFunction(() => RX.on && RX.me && (G.state === 'run' || G.state === 'countdown'), { timeout: 240000 }); await D.rx(page);
  for (let k = 0; k < SECS * 2; k++) { await sleep(500);
    const s = await page.evaluate(() => { const r3 = v => v == null ? null : Math.round(v * 1000) / 1000;
      return { t: r3(RX.t), ph: RX.phase, cars: RX.cars.map(e => { const c = e.c, a = c && c.ae66; return { n: e.me ? 'You' : e.name, car: e.S && e.S.id, v: c ? Math.round(Math.hypot(c.V[0], c.V[2]) * 3.6) : null, d: r3(e.d), lap: e.cross, out: e.out || null, fin: e.fin != null ? r3(e.fin) : null,
        wk: a ? r3(a.wk) : null, dr: a ? r3(a.dr) : null, dl: a ? r3(a.dl) : null, kb: a ? r3(a.kb) : null, near: a ? a.near : null, tr: a ? a.tr.size : null }; }) }; });
    res.samples.push(s); if (k % 20 === 0) console.log(JSON.stringify(s).slice(0, 900));
    if (s.cars.every(c => c.fin != null || c.out)) break; }
  res.fin = await page.evaluate(() => RX.cars.map(e => ({ n: e.me ? 'You' : e.name, fin: e.fin, out: e.out || null, lap: e.cross })));
  res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  // (how much of the race each car spent in another's wake, and its lowest drag ratio)
  const sum = {}; for (const s of res.samples) for (const c of s.cars) { if (s.ph !== 'green') continue; const o = sum[c.n] || (sum[c.n] = { n: 0, wk: 0, wk10: 0, minDr: 9, maxDr: 0, minDl: 9, push: 0 }); o.n++; if (c.wk > 0.02) o.wk++; if (c.wk > 0.1) o.wk10++; if (c.v > 40) { o.minDr = Math.min(o.minDr, c.dr); o.maxDr = Math.max(o.maxDr, c.dr); if (c.dl != null) o.minDl = Math.min(o.minDl, c.dl); } if (c.kb > 0.05) o.push++; }
  res.sum = sum; console.log('summary', JSON.stringify(sum)); console.log('finish', JSON.stringify(res.fin)); console.log('errors', JSON.stringify(res.errors));
  await page.screenshot({ path: OUT.replace(/\.json$/, '.png') });
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(res, null, 1)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
