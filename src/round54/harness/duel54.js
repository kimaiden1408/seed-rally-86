// Round 54: the sim HUD in a super special's duel (twin courses: the other car on the mirror-image course beside), the
// player's car driven by the game's driver: the place of the two, the gap between them against the same gap worked out
// here from a record of both cars' progress every frame (the duel's run as its pace has it), and a picture. Then the
// words in Korean, and the classic HUD chosen from the Controls' Feel page as a player does.
// usage: PAGE=work/site54/index.html node duel54.js OUTDIR
const L = require('./lib46'), D = require('./drive54'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'work/r54/res/duel'; fs.mkdirSync(OUT, { recursive: true });
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w: 1280, h: 720 }), page = H.page, res = { samples: [] };
  await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof SimHud === 'object', { timeout: 180000 }); await sleep(1000);
  try {
    await page.evaluate(() => { const s = $('#selCourse'); s.value = 'sss-twin'; s.dispatchEvent(new Event('change')); });
    await page.waitForFunction(() => G.T && G.T.sss && G.T.sss.kind === 'twin', { timeout: 240000 }); await sleep(1500);
    await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && Duel.on, { timeout: 240000 }); await D.stage(page, 0.9);
    await page.evaluate(() => { window.__rec = []; const u = updateHud; window.updateHud = updateHud = function (sp) { u(sp); if (G.state === 'run' && Duel.on) window.__rec.push([G.time, MP.myM(), Math.max(0, (Duel.at(G.time).k - Duel.R2.startIdx) * STEP)]); }; });
    for (let k = 0; k < 50; k++) { await sleep(500);
      const x = await page.evaluate(() => { const put = Gaps.put; Gaps.put = () => { }; try { RaceInfo.at = 0; SimHud.t5 = 0; SimHud.frame(Math.hypot(G.car.u, G.car.v)); } finally { Gaps.put = put; }
        const t = s => { const e = document.querySelector(s); return e && e.getClientRects().length ? e.textContent : null; }, rec = window.__rec; if (rec.length < 3) return null; const [T, my, du] = rec[rec.length - 1];
        const tAt = (col, m) => { for (let i = 1; i < rec.length; i++) if (rec[i][col] >= m && rec[i - 1][col] < m) { const a = rec[i - 1], b = rec[i], f = (m - a[col]) / (b[col] - a[col]); return a[0] + (b[0] - a[0]) * f; } return null; };
        const ahead = my >= du, tw = ahead ? tAt(1, du) : tAt(2, my), g = tw == null ? null : T - tw;
        return { T: Math.round(T * 10) / 10, my: Math.round(my), duel: Math.round(du), pos: t('#simT .st-pos b'), of: t('#simT .st-pos i'), wantPos: ahead ? 1 : 2, want: g == null ? null : Math.round(g * 1000) / 1000, shown: ahead ? t('#simT .st-bh b') : t('#simT .st-ah b'), d: t('#simT .st-dbar b'), dl: t('#simT .st-dbar small'), rows: [...document.querySelectorAll('#simS .ss-r')].map(e => e.innerText.replace(/\s+/g, ' ')) }; });
      if (x) { x.diff = x.want == null || x.shown == null ? null : Math.round((Math.abs(parseFloat(x.shown.replace('+', ''))) - x.want) * 1000) / 1000; res.samples.push(x); if (k % 8 === 0) console.log(JSON.stringify(x)); } }
    await page.screenshot({ path: OUT + '/duel.png' });
    const S = res.samples.filter(x => x.diff != null && x.want > 0.2); res.posWrong = res.samples.filter(x => x.pos !== String(x.wantPos)).length; res.worst = S.reduce((m, x) => Math.max(m, Math.abs(x.diff)), 0);
    console.log('duel: ' + res.samples.length + ' samples, place wrong in ' + res.posWrong + ', ' + S.length + ' gaps compared, worst difference ' + res.worst.toFixed(3) + ' s');
    // (the words in Korean)
    await page.evaluate(() => I18N.set('ko', true)); await sleep(1500); res.ko = await page.evaluate(() => [...document.querySelectorAll('#simT small, #simD small, #simS .ss-h')].map(e => e.textContent).filter(Boolean));
    console.log('in Korean: ' + JSON.stringify(res.ko)); await page.screenshot({ path: OUT + '/duel_ko.png' }); await page.evaluate(() => I18N.set('en', true)); await sleep(800);
    // (the classic HUD, chosen as a player does: Pause, Controls, Feel, HUD: Classic)
    res.ctl = await page.evaluate(async () => { ControlsUI.open('feel'); await new Promise(r => setTimeout(r, 700)); const row = [...document.querySelectorAll('#ctl .assist[aria-label=HUD] button')], btn = row.find(b => b.dataset.v === 'classic');
      if (!btn) return { rows: row.length }; btn.click(); await new Promise(r => setTimeout(r, 400)); const b2 = [...document.querySelectorAll('#ctl .assist[aria-label=HUD] button')].find(b => b.dataset.v === 'classic');
      const o = { buttons: row.map(b => b.textContent), pressed: b2 && b2.getAttribute('aria-pressed'), feel: Ctl.feel.hud, hud: $('#hud').dataset.hud, saved: (JSON.parse(localStorage.getItem('sr86.ctl') || '{}').feel || {}).hud }; ControlsUI.close(); return o; });
    console.log('classic chosen: ' + JSON.stringify(res.ctl));
  } catch (e) { console.log('FAILED ' + (e && e.stack || e)); res.fail = String(e && e.message || e); }
  res.errors = H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6); console.log('errors ' + JSON.stringify(res.errors));
  fs.writeFileSync(OUT + '/duel.json', JSON.stringify(res, null, 1)); await H.close();
})();
