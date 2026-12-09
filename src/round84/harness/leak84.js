// Round 84: what keeps a stage alive after another is opened. Opens course A and keeps weak references to its stage (T),
// its pack (T.real) and its scene group, then opens B and C (and A again), collects garbage, and for each reference still
// alive walks from the page's globals (window, and the script's own top-level names) to find who holds it.
// usage: CARGS="--js-flags=--expose-gc" node harness/leak84.js PAGE A,B,C [names.json]
const L = require('./lib46'), fs = require('fs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const [PAGE, IDS, NAMES] = process.argv.slice(2), names = NAMES ? JSON.parse(fs.readFileSync(NAMES, 'utf8')) : [];
  const H = await L.open(PAGE, { w: 640, h: 360, offline: true }), page = H.page;
  page.on('error', e => { console.log('PAGE CRASH', String(e)); process.exit(2); });
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(1500);
  await page.evaluate(() => Rally.setMode('real'));
  if (process.env.OFF) console.log('off', await page.evaluate(off => off.split(',').map(n => { const was = typeof window[n]; window[n] = function () { return null; }; return n + ':' + was; }).join(' '), process.env.OFF));
  const load = id => page.evaluate(async id => { const p = RW_PRESETS.find(q => q.id === id); await RealUI.preset(p);
    for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(r => setTimeout(r, 100)); await new Promise(r => setTimeout(r, 1200)); return G.T.real.preset; }, id);
  const ids = IDS.split(',');
  console.log('loaded', await load(ids[0]));
  if (process.env.TRACK) await page.evaluate(() => { (new Function('o', '%DebugTrackRetainingPath(o)'))(G.T); });
  await page.evaluate(() => { G.T.__mark84 = new (class OldStageMark84 {})(); window.__lk = { T: new WeakRef(G.T), K: new WeakRef(G.T.real), pts: new WeakRef(G.T.pts), grp: typeof stageGroup !== 'undefined' && stageGroup ? new WeakRef(stageGroup) : null }; });
  for (const id of ids.slice(1)) console.log('loaded', await load(id));
  if (process.env.WAIT) await sleep(+process.env.WAIT);
  if (process.env.PRE) console.log('pre', JSON.stringify(await page.evaluate(src => { try { return String((new Function(src))()); } catch (e) { return 'ERR ' + e; } }, process.env.PRE)));
  { const cdp = await page.target().createCDPSession(); const r = await cdp.send('Runtime.globalLexicalScopeNames'); for (const n of r.names) if (!names.includes(n)) names.push(n); console.log('lexical names', r.names.length); }
  const r = await page.evaluate(async names => {
    gc(); await new Promise(r => setTimeout(r, 300)); gc();
    const alive = {}; for (const k in window.__lk) alive[k] = !!(window.__lk[k] && window.__lk[k].deref());
    const targets = new Map(); for (const k in window.__lk) { const o = window.__lk[k] && window.__lk[k].deref(); if (o) targets.set(o, k); }
    const found = [], seen = new Set([window.__lk]); let visited = 0;
    const roots = [['window', window]]; for (const n of names) { try { const v = (0, eval)(n); if (v && (typeof v === 'object' || typeof v === 'function')) roots.push([n, v]); } catch (e) {} }
    const Q = roots.map(([n, v]) => [v, n, 0]); for (const [v] of Q) seen.add(v);
    let qh = 0; while (qh < Q.length && visited < 6e6 && found.length < 12) {
      const [o, path, d] = Q[qh]; Q[qh++] = null; visited++;
      if (d > 1e6) continue;
      const kids = [];
      try {
        if (o instanceof Map) { let i = 0; for (const [k, v] of o) { kids.push(['<k' + i + '>', k], ['<v' + i + '>', v]); i++; } }
        else if (o instanceof Set) { let i = 0; for (const v of o) kids.push(['<s' + (i++) + '>', v]); }
        if (ArrayBuffer.isView(o) || o instanceof ArrayBuffer) continue;
        if (typeof Node !== 'undefined' && o instanceof Node && o !== document && o !== document.body) { /* DOM: only own expandos */ }
        for (const k of [...Object.getOwnPropertyNames(o), ...Object.getOwnPropertySymbols(o)]) { if (k === '__lk') continue; let v; try { const ds = Object.getOwnPropertyDescriptor(o, k); if (!ds || !('value' in ds)) continue; v = ds.value; } catch (e) { continue; } kids.push([k, v]); }
      } catch (e) { continue; }
      for (const [k, v] of kids) {
        if (!v || (typeof v !== 'object' && typeof v !== 'function')) continue;
        if (targets.has(v)) { found.push(targets.get(v) + ' <= [d' + (d + 1) + '] ' + path + '.' + String(k)); }
        if (seen.has(v)) continue; seen.add(v);
        { let np = path + '.' + String(k); if (np.length > 600) np = np.slice(0, 250) + ' ... ' + np.slice(-300); Q.push([v, np, d + 1]); }
      }
    }
    return { alive, visited, found };
  }, names);
  console.log(JSON.stringify(r, null, 1));
  if (process.env.SNAP) { const cdp = await page.target().createCDPSession(), ws = fs.createWriteStream(process.env.SNAP);
    cdp.on('HeapProfiler.addHeapSnapshotChunk', e => ws.write(e.chunk)); await cdp.send('HeapProfiler.enable');
    await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false, captureNumericValue: false });
    await new Promise(r => ws.end(r)); console.log('snapshot', fs.statSync(process.env.SNAP).size); }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 4)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
