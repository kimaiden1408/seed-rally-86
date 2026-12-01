// Round 64: every class's tyres through the data sheet: each tyre of TY64_SER parsed as a design (both axles), its
// compound and sheet worked out as the physics will run them, any figure that is not a number, its size as written, its
// diameter, section, tread, masses, rated load, stiffness, grip (dry, wet, gravel, snow), working window, rolling
// resistance and life; and the published figures each is checked against.
// node harness/ty64sheet.js [PAGE] [OUT.json]
const L = require('./lib46'), fs = require('fs');
(async () => {
  const PAGE = process.argv[2] || 'work/site64/index.html', OUT = process.argv[3] || 'work/r64/results/sheet64.json';
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true });
  await H.page.waitForFunction(() => typeof TY64_SER !== 'undefined' && typeof ty61Sheet === 'function' && typeof ty61Peak === 'function', { timeout: 180000 }); await new Promise(r => setTimeout(r, 1500));
  const R = await H.page.evaluate(() => {
    const out = { rows: [], bad: [], counts: { classes: TY64_SER.length, tyres: 0, rub: Object.keys(TY61_RUB).length, pat: Object.keys(TY61_PAT).length, con: Object.keys(TY61_CON).length, whl: Object.keys(TY61_WHL).length } };
    const fin = (o, pre, bad) => { for (const k in o) { const v = o[k]; if (typeof v === 'number' && !isFinite(v)) bad.push(pre + k); else if (v && typeof v === 'object' && !Array.isArray(v) && pre.length < 12) fin(v, pre + k + '.', bad); } };
    for (const [cls, list] of TY64_SER) for (const [nm, f0, r0] of list) { out.counts.tyres++;
      const ax = [f0, r0].map(q => ty61Axle(ty61AxStr(q))); if (!ax[0] || !ax[1]) { out.bad.push(`${cls} / ${nm}: not a design`); continue; }
      const same = ty61AxStr(ax[0]) === ty61AxStr(ax[1]) && ty61AxStr(f0) === ty61AxStr(ax[0]);
      for (let j = 0; j < 2; j++) { const q = ax[j]; if (ty61AxStr(q) !== ty61AxStr(j ? r0 : f0)) out.bad.push(`${cls} / ${nm}: axle ${j} changed on cleaning: ${ty61AxStr(j ? r0 : f0)} -> ${ty61AxStr(q)}`);
        try { const C = ty61Comp(q), S = ty61Sheet(q, C), c = ty61Corner(q), bad = []; fin(S, 'sheet.', bad); fin(C, 'comp.', bad); fin(c, 'corner.', bad);
          const pk = [ty61Peak(q, 'tarmac', 0), ty61Peak(q, 'tarmac', 1), ty61Peak(q, 'gravel', 0), ty61Peak(q, 'snow', 0)]; if (pk.some(v => !isFinite(v))) bad.push('peak');
          if (bad.length) out.bad.push(`${cls} / ${nm} axle ${j}: ${bad.join(' ')}`);
          out.rows.push({ cls, nm, ax: j, dim: S.dim, D: Math.round(S.D * 1000), sec: Math.round(S.sec * 1000), tw: Math.round(S.tw * 1000), mass: +S.mass.toFixed(1), rim: +S.mRim.toFixed(1), LI: Math.round(S.LI / 9.81), Fz0: Math.round(S.Fz0), kz: Math.round(S.kz / 1000), pD: S.pD,
            mu: pk.map(v => +v.toFixed(2)), Cy: Math.round(c.Cy), pkA: +c.pk.toFixed(1), Topt: C.Topt, win: C.win, crr: +(S.crr * 1000).toFixed(1), life: +(S.vol / TY61_VREF / C.wear * TYRE_C.tS.wear).toFixed(2), x64: C.x64 || null, wv: S.wv, circ: Math.round(Math.PI * S.D * 1000), rub: q.rub });
        } catch (e) { out.bad.push(`${cls} / ${nm} axle ${j}: ${String(e).slice(0, 160)}`); }
        if (same && j === 0) { } }
      try { const k = ty61Reg(ax); if (!TYRE_C[k]) out.bad.push(`${cls} / ${nm}: not registered`); } catch (e) { out.bad.push(`${cls} / ${nm}: register ${String(e).slice(0, 120)}`); } }
    // (every round 61 preset still a design)
    out.pre61 = TY61_PRE.filter(p => !ty61Axle(ty61AxStr(p[1])) || (p[2] && !ty61Axle(ty61AxStr(p[2])))).map(p => p[0]);
    return out; });
  // the published figures (see notes/tyres64_research.md): [class starts with, tyre, axle, field, value, tolerance (share)]
  const PUB = [['Formula One, 2022-25', 'C3', 0, 'D', 720, 0.01], ['Formula One, 2022-25', 'C3', 1, 'D', 720, 0.01], ['Formula One, 2026', 'C3', 0, 'D', 705, 0.01], ['Formula One, 2026', 'C3', 1, 'D', 710, 0.01],
    ['Formula 2', 'Hard', 0, 'D', 705, 0.01], ['Formula 3, 2025', 'Hard', 0, 'D', 640, 0.01], ['Formula 3, 2019', 'Hard', 0, 'D', 575, 0.012], ['Formula 3, 2019', 'Hard', 1, 'D', 590, 0.012],
    ['Indy car', 'Primary', 0, 'D', 648, 0.02], ['Indy car', 'Primary', 1, 'D', 686, 0.02], ['Le Mans Hypercar ·', 'Medium', 0, 'D', 710, 0.01], ['Le Mans Hypercar ·', 'Medium', 1, 'D', 710, 0.01],
    ['GT3', 'Slick', 0, 'D', 680, 0.01], ['GT3', 'Slick', 1, 'D', 705, 0.01], ['GT4', 'Slick', 1, 'circ', 2093, 0.015], ['GT4', 'Slick', 1, 'mass', 10.6, 0.15], ['GT4', 'Slick', 1, 'sec', 307, 0.03], ['GT4', 'Slick', 1, 'tw', 283, 0.05], ['TCR', 'Slick', 0, 'D', 660, 0.01],
    ['Stock car, Cup', 'Intermediate oval', 0, 'circ', 2277, 0.01], ['Stock car, Cup', 'Intermediate oval', 0, 'mass', 11.8, 0.15],
    ['Rally1', 'Gravel, hard', 0, 'D', 648, 0.01], ['Rally1', 'Gravel, hard', 0, 'sec', 221, 0.05], ['Rally1', 'Gravel, hard', 0, 'tw', 185, 0.06], ['Rally1', 'Tarmac, hard', 0, 'D', 650, 0.01], ['Rally1', 'Tarmac, hard', 0, 'tw', 210, 0.06],
    ['Rally3', 'Rally4 tarmac, hard', 0, 'D', 600, 0.01], ['Rally3', 'Rally3 tarmac, hard', 0, 'D', 625, 0.012], ['Rallycross', 'Dry', 0, 'D', 640, 0.01],
    ['Top Fuel', 'Fuel slick', 1, 'D', 930, 0.01], ['Top Fuel', 'Fuel slick', 1, 'mass', 21.8, 0.2], ['Top Fuel', 'Fuel slick', 1, 'sec', 554, 0.02], ['Top Fuel', 'Fuel slick', 1, 'tw', 439, 0.03], ['Top Fuel', 'Fuel slick', 1, 'circ', 2921, 0.01],
    ['Formula E', 'All-weather', 0, 'D', 661, 0.01], ['Formula E', 'All-weather', 1, 'D', 709, 0.01]];
  R.pub = PUB.map(([c, n, a, f, v, tol]) => { const r = R.rows.find(x => x.cls.startsWith(c) && x.nm === n && x.ax === a); const got = r ? r[f] : null; return { c, n, a, f, want: v, got, ok: got != null && Math.abs(got - v) <= tol * v }; });
  R.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 5);
  fs.writeFileSync(OUT, JSON.stringify(R, null, 1));
  console.log(JSON.stringify(R.counts), 'bad', R.bad.length, R.bad.slice(0, 12), 'pre61', R.pre61, 'errors', R.errors);
  console.log('published:', R.pub.filter(p => p.ok).length, 'of', R.pub.length, 'within tolerance; out:'); for (const p of R.pub.filter(p => !p.ok)) console.log('  ', JSON.stringify(p));
  const FROM = process.argv[4] || ''; let on = !FROM;
  for (const r of R.rows) { if (!on && r.cls.startsWith(FROM)) on = true; if (!on) continue; if (r.ax === 1 || !R.rows.find(x => x.cls === r.cls && x.nm === r.nm && x.ax === 1 && x.dim === r.dim)) console.log([r.cls.slice(0, 22), r.nm.slice(0, 16), r.ax, r.dim, 'D' + r.D, 'm' + r.mass + '+' + r.rim, 'LI' + r.LI, 'kz' + r.kz, 'mu' + r.mu.join('/'), 'Cy' + r.Cy + '@' + r.pkA, r.Topt + '±' + r.win, 'life' + r.life].join(' | ')); }
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
