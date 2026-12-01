// Round 65: the ground under each real course's bridges against the deck over it: for every bridge (the course's own,
// f.rw) and each road point on it, the roadside strip's land at each column within the deck's width and its parapets
// (out to 0.75 m past the road's edge), how far above the deck's underside (the road's surface less the deck's depth)
// and above the road's surface itself it stands. Anything above the underside shows through the deck as a band of
// ground across the road.
// node harness/deck65.js [OUT.json] [packs, comma separated]   env PAGE
const L = require('./lib46'), fs = require('fs'), path = require('path');
(async () => {
  const OUT = process.argv[2] || 'work/r65/results/deck.json', PAGE = process.env.PAGE || 'work/site64/index.html';
  const packs = (process.argv[3] || 'nordschleife,n24h,gp,spa,inje,turini,bollene_rt,monaco').split(',');
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof rwStageOf === 'function' && typeof buildGround === 'function', { timeout: 240000 }); await new Promise(r => setTimeout(r, 2000));
  const out = { page: PAGE, packs: {} };
  for (const pack of packs) {
    const txt = fs.readFileSync(path.join(path.dirname(PAGE), 'real', pack + '.json'), 'utf8');
    out.packs[pack] = await H.page.evaluate((txt) => {
      if (G.state !== 'menu') toMenu(); const K = rwPackIn(txt), T = rwStageOf(K); rwUseStage(T); pickCar(CARS.find(q => q.id === 'katana_evo')); startRun();
      const TT = G.T, P = TT.pts, S = TT.side, C = S.C, res = [];
      for (const f of TT.feats) { if (f.type !== 'bridge' || !f.rw) continue; let overU = -99, overR = -99, n = 0, at = null;
        for (let i = f.s0; i <= f.s1; i++) { const p = P[i]; if (!p.nb) continue; const hw = p.w / 2, under = p.y - (f.depth || 1.1);
          for (let sd = 0; sd < 2; sd++) for (let c = 0; c < C; c++) { const k = (i * 2 + sd) * C + c, L = Math.abs(S.u[k]); if (L > hw + 0.75) continue; n++;
            const dU = S.y[k] - under, dR = S.y[k] - roadSurfY(TT, i * STEP, (sd ? -1 : 1) * Math.min(L, hw), p.w); if (dU > overU) { overU = dU; at = [i, sd, c, +L.toFixed(2)]; } overR = Math.max(overR, dR); } }
        res.push({ s0: f.s0, s1: f.s1, len: (f.s1 - f.s0) * STEP, depth: f.depth || 1.1, n, overUnder: +overU.toFixed(2), overRoad: +overR.toFixed(2), at }); }
      return res; }, txt);
  }
  out.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6);
  fs.mkdirSync(path.dirname(OUT), { recursive: true }); fs.writeFileSync(OUT, JSON.stringify(out, null, 1));
  for (const [k, v] of Object.entries(out.packs)) console.log(k, JSON.stringify(v));
  console.log('errors', JSON.stringify(out.errors)); await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
