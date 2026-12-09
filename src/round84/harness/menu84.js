// Round 84: the Real roads menu's Highways: its button, the courses it lists (with their names in a language), and each
// opened as the menu opens it (fetched from the page's real/ folder, laid out as a stage): no page errors.
// usage: node harness/menu84.js PAGE [lang]
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, LANG] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: 1280, h: 720, offline: true }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(1500);
  const list = await page.evaluate(async (LANG) => { if (LANG && typeof I18N !== 'undefined' && I18N.set) I18N.set(LANG); Rally.setMode('real'); await new Promise(r => setTimeout(r, 400));
    const b = document.querySelector('#real_cat_highway'); if (!b) return { err: 'no button' }; b.click(); await new Promise(r => setTimeout(r, 400));
    const items = [...document.querySelectorAll('#realList button, #realList .rlItem, #realList li')].map(e => e.textContent.trim().slice(0, 80)).filter(Boolean);
    return { button: b.textContent.trim(), pressed: b.getAttribute('aria-pressed'), n: items.length, items: items.slice(0, 20), presets: RW_PRESETS.filter(p => p.cat === 'highway').map(p => p.id), mpv: MP_V }; }, LANG || '');
  console.log(JSON.stringify(list, null, 1));
  const out = [];
  page.on('error', e => { console.log('PAGE CRASH', String(e)); process.exit(2); });
  const want = (process.env.IDS || '').split(',').filter(Boolean);
  for (const id of (list.presets || []).filter(i => !want.length || want.includes(i))) {
    const r = await page.evaluate(async id => { const p = RW_PRESETS.find(q => q.id === id), t0 = performance.now(); const ok = await RealUI.preset(p); for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(r => setTimeout(r, 200));
      const T = G.T, P = T.pts, N = P.length, K = T.real, st = STEP; let g50 = 0, up = 0, iup = 0, dn = 0, ymin = 1e9, ymax = -1e9, nb = 0, nt = 0;
      for (let i = 0; i < N; i++) { const q = P[i], g = rwNat(K, q.x, q.z); ymin = Math.min(ymin, q.y); ymax = Math.max(ymax, q.y); if (q.tag === 'bridge') nb++; if (q.rwtu) nt++; if (q.y - g > up) { up = q.y - g; iup = i; } if (g - q.y > dn) dn = g - q.y;
        const a = Math.round(50 / st); if (i + a < N) g50 = Math.max(g50, Math.abs(P[i + a].y - q.y) / (a * st)); }
      return { id, ok, built: !!(T && T.real && T.real.preset === id), pts: N, km: p.km, look: T.type && T.type.id, rise: Math.round(ymax - ymin), g50: +(g50 * 100).toFixed(1), over: Math.round(up), overAt: +(iup / N).toFixed(3), under: Math.round(dn), bridgeKm: +(nb * st / 1000).toFixed(1), tunnelKm: +(nt * st / 1000).toFixed(1), sea: !!(T.land && T.land.sea), far: !!(K.hzc), hw: T.rwStats && T.rwStats.hw84 ? Object.assign({}, T.rwStats.hw84, { at: undefined }) : null, lm: T.rwStats && T.rwStats.scn ? T.rwStats.scn.landmarks : null, ms: Math.round(performance.now() - t0) }; }, id);
    out.push(r); console.log(JSON.stringify(r)); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
