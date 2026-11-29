// Round 53: a Race friends grid of eight on a real circuit (Inje): each place on it as the race puts its car there (two
// abreast, rows 8 m apart behind the line), where it is along the road and across it, how far from the next car, and the
// ground the car is found on against the road as drawn. usage: PAGE=... COURSE=Inje node grid53.js
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site53/index.html', { offline: true, w: 800, h: 600 }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await page.click('#mode_real'); await sleep(1500); const course = process.env.COURSE || 'Inje';
  await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
  await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n) && !$('#busySay').offsetParent, { timeout: 300000 }, course); await sleep(1500);
  const r = await page.evaluate(() => { const T = G.T, M = T.rwLoopM, out = [], keep = { phase: MP.phase, slot: MP.slot, rc: MP.rc, car: G.car };
    try { MP.phase = 'race'; MP.rc = { fm: 'side', gd: null };
      for (let k = 0; k < 8; k++) { MP.slot = k; MP.placeCar(); const c = G.car, I = locate(T, c.x, c.z, c.hint); let b = -1, bd = 1e18; for (let i = 0; i < T.cN; i++) { const p = T.pts[i], d = (p.x - c.x) ** 2 + (p.z - c.z) ** 2; if (d < bd) { bd = d; b = i; } }
        const IR = locate(T, c.x, c.z, b), back = ((T.startIdx % M) - b + M) % M; // (points behind the line)
        out.push({ slot: k, hint: c.hint, canon: b, behind_m: back * STEP, lat: Math.round(I.lat * 10) / 10, ground: Math.round((surfaceY(T, I, c.x, c.z) - surfaceY(T, IR, c.x, c.z)) * 100) / 100, x: Math.round(c.x * 10) / 10, z: Math.round(c.z * 10) / 10 }); } }
    finally { MP.phase = keep.phase; MP.slot = keep.slot; MP.rc = keep.rc; G.car = keep.car; }
    for (let k = 0; k < out.length; k++) { let m = 1e9; for (let j = 0; j < out.length; j++) if (j !== k) m = Math.min(m, Math.hypot(out[j].x - out[k].x, out[j].z - out[k].z)); out[k].nearest_m = Math.round(m * 10) / 10; }
    return out; });
  for (const o of r) console.log(JSON.stringify(o));
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4))); await H.close();
})();
