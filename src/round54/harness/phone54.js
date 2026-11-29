// Round 54: the sim HUD on touch screens - a phone on its side, a phone held upright, a tablet on its side - in a
// rallycross race (the place, the laps, the field and the dashboard all showing), the player's car driven by the game's
// driver. For each: a picture, and every panel's box against every touch button's and against each other: any overlap
// is listed (the safe area kept: none may come within the screen's edge margin either).
// usage: PAGE=work/site54/index.html node phone54.js OUTDIR
const L = require('./lib46'), D = require('./drive54'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const OUT = process.argv[2] || 'work/r54/res/phone'; fs.mkdirSync(OUT, { recursive: true });
const SHAPES = [['phone_side', 844, 390, 3], ['phone_upright', 390, 844, 3], ['tablet_side', 1180, 820, 2], ['small_phone_upright', 320, 640, 2]];
// (DESKTOP=1: windows on a computer instead - a narrow one, a short one, a small one - with no touch)
const DESK = [['desktop_narrow', 700, 1000, 1], ['desktop_short', 1200, 480, 1], ['desktop_small', 960, 600, 1], ['desktop_large', 2560, 1440, 1]];
(async () => {
  const out = {};
  const LIST = process.env.DESKTOP ? DESK : SHAPES;
  for (const [name, w, h, dpr] of (process.env.ONLY ? LIST.filter(s => s[0] === process.env.ONLY) : LIST)) {
    const H = await L.open(process.env.PAGE || 'work/site54/index.html', { offline: true, w, h }), page = H.page;
    if (!process.env.DESKTOP) { await page.emulate({ viewport: { width: w, height: h, deviceScaleFactor: dpr, isMobile: true, hasTouch: true, isLandscape: w > h }, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36' });
    await page.reload({ waitUntil: 'load' }); }
    await page.waitForFunction(() => typeof G !== 'undefined' && G.T && typeof SimHud === 'object', { timeout: 180000 }); await sleep(1000);
    const coarse = await page.evaluate(() => matchMedia('(pointer:coarse)').matches);
    await page.evaluate(() => $('#mode_rx').click()); await sleep(2500); await page.waitForFunction(() => G.T && G.T.loop, { timeout: 240000 }); await sleep(800);
    await page.evaluate(() => $('#go').click()); await page.waitForFunction(() => RX.on && RX.me && RX.phase === 'green', { timeout: 240000 }); await D.rx(page); await sleep(9000);
    const r = await page.evaluate(() => { const box = e => { if (!e || !e.getClientRects().length) return null; const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0 ? [b.left, b.top, b.right, b.bottom].map(Math.round) : null; };
      const P = { timing: box($('#simT')), dash: box($('#simD')), field: box($('#simS')), notes: box($('#notes')), grip: box($('#grip')), damage: box($('#dmgHud')), map: box($('#mini')) }, B = {};
      for (const b of document.querySelectorAll('#hud .touch button')) { const x = box(b); if (x) B[b.id || b.dataset.t || b.textContent] = x; }
      const hit = (a, b) => a && b && a[0] < b[2] - 1 && b[0] < a[2] - 1 && a[1] < b[3] - 1 && b[1] < a[3] - 1, over = [];
      const names = Object.keys(P); for (let i = 0; i < names.length; i++) { for (let j = i + 1; j < names.length; j++) if (hit(P[names[i]], P[names[j]])) over.push(names[i] + ' x ' + names[j]); for (const k in B) if (hit(P[names[i]], B[k])) over.push(names[i] + ' x button ' + k); }
      const W = innerWidth, Hh = innerHeight, offScreen = names.filter(k => P[k] && (P[k][0] < 0 || P[k][1] < 0 || P[k][2] > W || P[k][3] > Hh));
      const h = $('#hud').dataset; return { form: h.form, dash: h.dash, ped: h.ped, sb: h.sb, nw: h.nw, hs: UIFit.hs, P, buttons: Object.keys(B).length, over, offScreen }; });
    await page.screenshot({ path: OUT + '/' + name + '.png' });
    out[name] = Object.assign({ w, h, coarse }, r, { errors: H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4) }); console.log(name + ': ' + JSON.stringify({ coarse, form: r.form, dash: r.dash, ped: r.ped, sb: r.sb, nw: r.nw, P: r.P, over: r.over, offScreen: r.offScreen, errors: out[name].errors }));
    await H.close();
  }
  fs.writeFileSync(OUT + '/phone.json', JSON.stringify(out, null, 1));
})();
