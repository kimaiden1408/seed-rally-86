// Round 84: memory across course loads in one page. Opens the given presets one after another (as the menu opens them),
// collects garbage after each, and prints the JS heap, the GPU buffers and textures three.js holds, and the page
// process's resident memory, so a stage that leaves things behind shows as a climb.
// usage: CARGS="--js-flags=--expose-gc" node harness/mem84.js PAGE id1,id2,...   (ids repeat to see a second pass)
const L = require('./lib46');
const { execSync } = require('child_process');
const sleep = ms => new Promise(r => setTimeout(r, ms));
function rendererRss() {
  try { const out = execSync("ps -eo rss,args | grep -- '--type=renderer' | grep -v grep", { encoding: 'utf8' });
    return Math.max(...out.trim().split('\n').map(l => +l.trim().split(/\s+/)[0] || 0)) / 1024 | 0; } catch (e) { return -1; }
}
(async () => {
  const [PAGE, IDS] = process.argv.slice(2);
  const H = await L.open(PAGE, { w: 960, h: 540, offline: true }), page = H.page;
  page.on('error', e => { console.log('PAGE CRASH', String(e)); process.exit(2); });
  await page.waitForFunction(() => typeof RealUI === 'object' && typeof G !== 'undefined' && G.T, { timeout: 240000 }); await sleep(1500);
  await page.evaluate(() => Rally.setMode('real'));
  for (const id of IDS.split(',')) {
    const r = await page.evaluate(async id => {
      const p = RW_PRESETS.find(q => q.id === id); if (!p) return { id, err: 'no preset' };
      const t0 = performance.now(), ok = await RealUI.preset(p);
      for (let k = 0; k < 600 && !(G.T && G.T.real && G.T.real.preset === id); k++) await new Promise(r => setTimeout(r, 100));
      await new Promise(r => setTimeout(r, 1500));
      if (typeof gc === 'function') { gc(); await new Promise(r => setTimeout(r, 300)); gc(); }
      const m = performance.memory || {}, ri = (typeof renderer !== 'undefined' && renderer.info) ? renderer.info.memory : {};
      return { id, ok, heapMB: Math.round((m.usedJSHeapSize || 0) / 1048576), geo: ri.geometries, tex: ri.textures, objs: (() => { let n = 0; scene.traverse(() => n++); return n; })(), ms: Math.round(performance.now() - t0) };
    }, id);
    r.rssMB = rendererRss(); console.log(JSON.stringify(r));
  }
  console.log('errors', JSON.stringify(H.errors.filter(e => !/WebSocket/.test(e)).slice(0, 6)));
  await H.close(); process.exit(0);
})().catch(e => { console.error(e); process.exit(1); });
