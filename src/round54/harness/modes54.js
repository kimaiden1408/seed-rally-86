// Round 54: the sim HUD in each kind of event on its own, the player's car driven by the game's own drivers (see
// drive54.js). Every half second the panels are brought up to date there and then and read in the same moment as what
// the game holds, and each figure checked against its own working-out here:
//  rally   - a Full rally's first stage: the place at this point of the stage among the crews (each crew's time here from
//            its run), the field in that order with its gaps, the running delta to the fastest crew; the rally overall
//            live, with a made-up result for an earlier stage.
//  rx      - a rallycross race against the game's drivers: the place, the laps, the field in the race's order, each gap
//            against the same gap from a record of every car's progress every step (how long ago the car ahead was
//            where the one behind is now), the joker, the flags.
//  circuit - a real circuit alone (Inje, two laps): the lap, the sectors, the last and best laps, the running delta and the
//            predicted lap (best plus delta); the car put near the end of its first lap to finish it sooner.
// usage: MODE=rally|rx|circuit PAGE=work/site54/index.html SECS=60 node modes54.js OUTDIR
const L = require('./lib46'), D = require('./drive54'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'work/r54/res/modes'; fs.mkdirSync(OUT, { recursive: true });
const MODE = process.env.MODE || 'rally', SECS = +(process.env.SECS || 60);
// (the panels brought up to date there and then and read, and the figures to check them against worked out in the same
// moment: exp, a function run in the page)
const hudNow = (page, exp) => page.evaluate(src => { RaceInfo.at = 0; SimHud.t5 = 0; SimHud.frame(Math.hypot(G.car.u, G.car.v)); const t = s => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.textContent : null; };
  const s = { pos: t('#simT .st-pos b'), of: t('#simT .st-pos i'), lapL: t('#simT .st-lap small'), lap: t('#simT .st-lap b'), laps: t('#simT .st-lap i'), time: t('#simT .st-time'), d: t('#simT .st-dbar b'), dl: t('#simT .st-dbar small'), sec: [...document.querySelectorAll('#simT .st-sec span')].filter(e => !e.hidden).map(e => e.textContent + (e.className ? '[' + e.className + ']' : '')),
    last: t('#simT .st-last b'), best: t('#simT .st-best b'), pred: t('#simT .st-pred b'), ah: t('#simT .st-ah b'), ahN: t('#simT .st-ah span'), bh: t('#simT .st-bh b'), bhN: t('#simT .st-bh span'), flag: t('#simT .st-flag'), info: t('#simT .st-info'),
    rows: [...document.querySelectorAll('#simS .ss-r')].map(r => r.innerText.replace(/\s+/g, ' ')) };
  return { s, g: src ? (new Function('return (' + src + ')'))()() : null }; }, exp ? exp.toString() : null);
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w: 1280, h: 720 }), page = H.page, res = { mode: MODE, samples: [] };
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof SimHud === 'object' && typeof RealUI === 'object', { timeout: 180000 }); await sleep(1500);
  try {
    if (MODE === 'rally') {
      await page.click('#mode_rally'); await sleep(1500); await page.click('#go'); await sleep(2500);
      for (let k = 0; k < 8 && !(await page.evaluate(() => G.state === 'countdown' || G.state === 'run')); k++) { await page.evaluate(() => { const b = [...document.querySelectorAll('#rally .btns button.go')].find(x => x.offsetParent && !/shakedown/i.test(x.textContent)); if (b) b.click(); }); await sleep(3000); }
      await page.waitForFunction(() => G.state === 'run' && G.rally && Rally.cur && !Rally.cur.shake, { timeout: 240000 }); await D.stage(page, 0.88);
      for (let k = 0; k < SECS * 2; k++) { await sleep(500);
        const { s, g } = await hudNow(page, () => { const cur = Rally.cur, k = G.prog - G.T.startIdx, my = G.time + G.penalty, L = [{ i: 0, t: my }]; for (let i = 1; i < 16; i++) { const t = simAt(cur.sim, i, k); if (t != null) L.push({ i, t }); }
          L.sort((a, b) => a.t - b.t); const me = L.findIndex(r => r.i === 0), d = Rally.delta(); return { k, my: Math.round(my * 100) / 100, pos: me + 1, of: L.length, d, ahead: me > 0 ? my - L[me - 1].t : null, behind: me < L.length - 1 ? L[me + 1].t - my : null,
            names: L.map(r => r.i ? surname(crewName(Rally.st, r.i)) : 'You') }; });
        const ok = k => g.k < 10 || (s.pos === String(g.pos) && s.of === '/' + g.of && (g.d == null || s.d === (g.d < 0 ? '−' : '+') + Math.abs(g.d).toFixed(2)) && (g.ahead == null || s.ah === '+' + Math.max(0, g.ahead).toFixed(1)) && (g.behind == null || s.bh === Math.max(0, g.behind).toFixed(1)));
        res.samples.push({ s, g, ok: ok() }); if (k % 10 === 0) console.log(JSON.stringify({ s: { pos: s.pos, of: s.of, d: s.d, dl: s.dl, ah: s.ah, bh: s.bh, sec: s.sec, info: s.info, rows: s.rows.slice(0, 4) }, g: { k: g.k, pos: g.pos, of: g.of, d: g.d, ahead: g.ahead, behind: g.behind }, ok: ok() })); }
      await page.screenshot({ path: OUT + '/rally.png' });
      // (the rally overall, live: a made-up first-stage result put in, the stage's line read, against the sum here)
      res.overall = await page.evaluate(() => { const st = Rally.st, keep = st.res[0], kc = st.crew.slice(); st.res[0] = { t: Array.from({ length: 16 }, (v, i) => 300 + i * 2.5 + (i === 0 ? 4 : 0)), how: new Array(16).fill('ok') };
        RaceInfo.at = 0; const v = RaceInfo.get(), k = G.prog - G.T.startIdx, my = G.time + G.penalty, rows = standings(st, lastDone(st)), live = [];
        for (const r of rows) { if (r.state !== 'run') continue; const t = r.i ? simAt(Rally.cur.sim, r.i, k) : my; if (t != null) live.push({ i: r.i, t: r.tot + t }); } live.sort((a, b) => a.t - b.t); const p = live.findIndex(r => r.i === 0);
        const want = 'OVERALL P' + (p + 1) + (p > 0 ? ' +' + (live[p].t - live[0].t).toFixed(1) : ''); st.res[0] = keep; st.crew = kc; return { info: v && v.info, want }; });
      console.log('overall ' + JSON.stringify(res.overall));
    } else if (MODE === 'rx') {
      await page.click('#mode_rx'); await sleep(2500);
      await page.waitForFunction(() => G.T && G.T.loop, { timeout: 240000 }); await sleep(1500); await page.click('#go');
      await page.waitForFunction(() => RX.on && RX.me && (G.state === 'run' || G.state === 'countdown'), { timeout: 240000 }); await D.rx(page);
      // (every car's progress at every step of the race, for the gaps worked out here)
      await page.evaluate(() => { window.__trk = new Map(); const o = RX.track; RX.track = function (e, dt) { o.call(this, e, dt); if (this.phase !== 'green') return; let a = window.__trk.get(e.k); if (!a) window.__trk.set(e.k, a = []); a.push([this.t, Math.max(0, e.d)]); }; });
      for (let k = 0; k < SECS * 2; k++) { await sleep(500);
        const { s, g } = await hudNow(page, () => { const O = RX.order(), me = RX.me, i = O.indexOf(me), lead = O[0], tAt = (e, m) => { const a = window.__trk.get(e.k) || []; if (!a.length) return null; if (m <= a[0][1]) { let j = 0; while (j + 1 < a.length && a[j + 1][1] <= a[0][1]) j++; return a[j][0]; } for (let j = 1; j < a.length; j++) if (a[j][1] >= m && a[j - 1][1] < m) { const f = (m - a[j - 1][1]) / (a[j][1] - a[j - 1][1]); return a[j - 1][0] + (a[j][0] - a[j - 1][0]) * f; } return null; };
          const gap = (a, b) => { if (a.fin != null && b.fin != null) return (b.fin + b.pen) - (a.fin + a.pen); const x = Math.min(Math.max(0, a.d), Math.max(0, b.d)), ta = Math.max(0, a.d) <= x + 1e-6 ? RX.t : tAt(a, x), tb = Math.max(0, b.d) <= x + 1e-6 ? RX.t : tAt(b, x); return ta == null || tb == null ? null : tb - ta; };
          return { phase: RX.phase, t: Math.round(RX.t * 10) / 10, pos: i + 1, of: O.length, lap: Math.max(1, Math.min(RX.cfg.laps, me.cross || 1)), laps: RX.cfg.laps, names: O.map(e => e.me ? 'You' : e.name), gaps: O.map(e => gap(lead, e)), ahead: i > 0 ? gap(O[i - 1], me) : null, behind: i < O.length - 1 ? gap(me, O[i + 1]) : null, ylw: RX.ylw, jk: me.jk.n + '/' + me.jk.need, cross: me.cross }; });
        const names = s.rows.map(r => r.replace(/^\d+ /, '').replace(/ ·J.*$/, '').replace(/ (LAP \d+|\+[\d.]+|—|OUT|[\d:.]+)$/, '').replace(/ [\d:.]+$/, '')), gapsShown = s.rows.map(r => { const m = r.match(/\+([\d.]+)$/); return m ? +m[1] : null; });
        const gapDiff = g.gaps.map((x, j) => x == null || gapsShown[j] == null ? null : Math.round((gapsShown[j] - x) * 100) / 100), worst = gapDiff.reduce((m, x) => x == null ? m : Math.max(m, Math.abs(x)), 0);
        const ok = g.phase !== 'green' || (s.pos === String(g.pos) && s.lap === String(g.lap) && names.every((n, j) => n === g.names[j]) && worst <= 0.16);
        res.samples.push({ s, g, gapDiff, ok }); if (k % 8 === 0 || !ok) console.log(JSON.stringify({ s: { pos: s.pos, of: s.of, lap: s.lap, laps: s.laps, ah: s.ah, bh: s.bh, flag: s.flag, info: s.info, d: s.d, last: s.last, best: s.best, rows: s.rows }, g: { phase: g.phase, t: g.t, pos: g.pos, lap: g.lap, gaps: g.gaps.map(x => x == null ? null : Math.round(x * 100) / 100), jk: g.jk, ylw: g.ylw }, gapDiff, ok })); }
      await page.screenshot({ path: OUT + '/rx.png' });
    } else if (MODE === 'circuit') {
      await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 2 })); }); await page.click('#mode_real'); await sleep(1500);
      await page.evaluate(() => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes('Inje')); b.click(); });
      await page.waitForFunction(() => G.T && G.T.real && (G.T.label || '').includes('Inje'), { timeout: 240000 }); await sleep(1500);
      await page.evaluate(() => { const b = $('#real_lp_2'); if (b) b.click(); }); await page.waitForFunction(() => G.T && G.T.rwLaps === 2, { timeout: 240000 }); await sleep(1000);
      await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && RWLap.on, { timeout: 240000 }); await D.stage(page, 0.86);
      const jumpAt = +(process.env.JUMP || 70); let jumped = false;
      for (let k = 0; k < SECS * 2; k++) { await sleep(500);
        if (!jumped && k >= jumpAt * 2) { jumped = true; await page.evaluate(() => { const T = G.T, M = T.rwRun.M, r = T.startIdx + M - 120, S = G.phys || G.spec, kc = G.car, c = makeCar(S, T, r); c.dmg = kc.dmg; c.tyre = kc.tyre; c.es = kc.es; c.brk = kc.brk; c.u = 25; G.car = c; c.hint = r; G.prog = r; G.odoAtProg = G.odo; G.cut = null; window.__ai.a = null; }); console.log('put near the end of lap 1'); }
        const { s, g } = await hudNow(page, () => { const v = RWLap.view(); return { lap: v.lap, laps: v.laps, S: v.S.map(x => (x.v == null ? null : Math.round(x.v * 1000) / 1000) + x.c), last: v.last.v, best: v.best.v, d: v.d, lt: RWLap.lt.map(x => Math.round(x * 1000) / 1000), prog: G.prog - G.T.startIdx, time: RWLap.timeTxt() }; });
        const pr = g.d != null && g.best != null ? g.best + g.d : null, ok = s.lap === String(g.lap) && s.time === g.time && (g.d == null ? s.d == null : s.d === (g.d < 0 ? '−' : '+') + Math.abs(g.d).toFixed(2)) && (pr == null || s.pred === fmtLn(pr)) && (g.last == null || s.last === fmtLn(g.last)) && (g.best == null || s.best === fmtLn(g.best));
        res.samples.push({ s, g, ok }); if (k % 10 === 0 || !ok) console.log(JSON.stringify({ s: { lap: s.lap, laps: s.laps, time: s.time, d: s.d, dl: s.dl, sec: s.sec, last: s.last, best: s.best, pred: s.pred, info: s.info }, g, ok })); }
      await page.screenshot({ path: OUT + '/circuit.png' });
    }
  } catch (e) { console.log('FAILED ' + (e && e.stack || e)); res.fail = String(e && e.message || e); }
  const bad = res.samples.filter(x => !x.ok); res.bad = bad.length; res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 8);
  console.log(JSON.stringify({ mode: MODE, samples: res.samples.length, bad: bad.length, firstBad: bad[0] || null, errors: res.errors }).slice(0, 3000));
  fs.writeFileSync(OUT + '/' + MODE + '.json', JSON.stringify(res, null, 1)); await H.close();
})();
function fmtLn(t) { if (t == null || !isFinite(t)) return '–'; const ms = Math.round(t * 1000), m = Math.floor(ms / 60000), s = ms - m * 60000; return m + ':' + (s < 10000 ? '0' : '') + (s / 1000).toFixed(3); }
