// Round 53: the browser's memory while a stage is driven (COURSE: a real course by name; SEED=1: the Single stage tab's
// stage): its whole size, the script heap, and what the renderer holds, every 3 s. usage: PAGE=... COURSE=Spa node mem53.js
const L = require('./lib46');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const H = await L.open(process.env.PAGE || 'work/site52/index.html', { offline: true, w: 960, h: 640 }), page = H.page;
  await page.waitForFunction(() => typeof RealUI === 'object' && G.T, { timeout: 180000 }); await sleep(1500);
  await page.evaluate(() => { localStorage.setItem('sr86.realopt', JSON.stringify({ snow: false, laps: 1 })); COND.time = 'midday'; COND.wx = 'clear'; COND.dyn = 'fixed'; });
  if (!process.env.SEED) { await page.click('#mode_real'); await sleep(1500);
  const course = process.env.COURSE || 'Spa';
  await page.evaluate(n => { const b = [...document.querySelectorAll('#realList .realPick')].find(e => e.innerText.includes(n)); b.click(); }, course);
  await page.waitForFunction(n => G.T && G.T.real && (G.T.label || '').includes(n) && !$('#busySay').offsetParent, { timeout: 240000 }, course); await sleep(2000);
  } else await sleep(1500);
  const rss = () => { const { execSync } = require('child_process'); return Math.round(+execSync("ps -eo rss,comm | awk '/chrome/ {s+=$1} END {print s}'").toString() / 1024); };
  const m = async tag => { const mm = await page.metrics(); const gl = await page.evaluate(() => { const r = renderer && renderer.info; return r ? { geo: r.memory.geometries, tex: r.memory.textures, prog: r.programs ? r.programs.length : null, calls: r.render.calls } : null; }); console.log(tag, 'rss', rss(), 'MB jsHeap', Math.round(mm.JSHeapUsedSize / 1048576), 'MB', JSON.stringify(gl)); };
  await m('menu');
  await page.click('#go'); await page.waitForFunction(() => G.state === 'run' && G.cd != null && G.cd <= 0, { timeout: 240000 }); await m('start');
  await page.keyboard.down('ArrowUp');
  for (let k = 0; k < 6; k++) { await sleep(3000); await m('drive ' + (k + 1) * 3 + 's'); }
  await page.keyboard.up('ArrowUp'); await sleep(3000); await m('stopped');
  await H.close();
})();
