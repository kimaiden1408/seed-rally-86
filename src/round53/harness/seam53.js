// Round 53: the road's surface as the physics finds it, walked back over the run's first point (20 m behind a circuit's
// line) and on 60 m, in 10 cm steps at the road's middle and 4 m either side, each place found from the last (as a car
// backing away is): the biggest change from one step to the next, beside the road's own grade (a kink) - and the
// run point it was found at. usage: PAGE=... COURSES=Inje,Spa node seam53.js
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site53/index.html', { offline: true, w: 800, h: 600 }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 1 })); }); await page.click('#mode_real'); await sleep(1500);
  for (const course of (process.env.COURSES || 'Inje,Spa').split(',')) {
    await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
    await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n) && !$('#busySay').offsetParent, { timeout: 300000 }, course); await sleep(2000);
    const r = await page.evaluate(() => { const T = G.T, M = T.rwLoopM, c0 = T.startIdx % M, out = {};
      const at = (c, f, lat) => { const A = T.pts[((c % M) + M) % M], B = T.pts[(((c + 1) % M) + M) % M], x = A.x + (B.x - A.x) * f, z = A.z + (B.z - A.z) * f, h = A.h + wrapAngle(B.h - A.h) * f; return [x + Math.cos(h) * lat, z - Math.sin(h) * lat]; };
      for (const lat of [0, -4, 4]) { let hint = T.startIdx, prev = null, worst = { k: 0 }, ris = new Set();
        for (let k = 0; k <= 1000; k++) { const s = 20 - k * 0.1, sp = s / STEP, cc = c0 + Math.floor(sp), f = sp - Math.floor(sp), [x, z] = at(cc, f, lat), I = locate(T, x, z, hint); hint = I.ri; ris.add(I.ri); const y = surfaceY(T, I, x, z);
          if (prev) { const dy = y - prev.y, g = (prev.g + I.grade) / 2 * 0.1, kink = Math.abs(dy + g); if (kink > worst.k) worst = { k: Math.round(kink * 1000) / 10, at: Math.round(s * 10) / 10, ri: I.ri, i: I.i }; }
          prev = { y, g: I.grade }; }
        out['lat' + lat] = { worstCm: worst.k, at: worst.at, ri: worst.ri, i: worst.i, runPoints: [...ris].sort((a, b) => a - b).slice(0, 12) }; }
      return out; });
    console.log(course, JSON.stringify(r));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
