'use strict';
// Optional offline Playwright check. Run with node tools/fleet-budgets.cjs.
// CHROMIUM can select a local executable. REPORT writes one CSV row per build.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const levels = ['high', 'medium', 'low', 'vlow'];
const requested = new Set(process.argv.slice(2));
const errors = [];
const report = [['number','car','level','night','headings','min_triangles','max_triangles',
  'min_calls','max_calls','triangle_floor','triangle_limit','call_floor','call_limit','result']];

function measure({id,level,night}) {
  Gfx.level = level;
  const spec = G.spec = carById(id);
  const rig = buildCarMesh(spec, false, night);
  try {
    CarLights.glowFor(rig);
    const f = factoryFor(id);
    const budget = f.designs[id].budget || f.budget;
    const p = profile150(rig.root);
    // A stale visibility mask silently selects the entire source model.
    // Count a missing table even if the authoring mesh is small enough.
    const n = p?.headings?.length || 0;
    const tris = [p?.minTriangles ?? p?.detail?.triangles, p?.worst?.triangles ?? p?.detail?.triangles];
    const calls = [p?.fewest ?? p?.detail?.calls, p?.most ?? p?.detail?.calls];
    const fits = (pair, range) => pair.every(t => Number.isInteger(t) && t >= range[0] && t <= range[1]);
    const result = n !== 32 ? 'missing' : !fits(tris,budget.triangles) ? 'triangles' :
      !fits(calls,budget.drawCalls) ? 'calls' : 'ok';
    return [spec.num,id,level,Number(night),n,...tris,...calls,...budget.triangles,...budget.drawCalls,result];
  } finally {
    dropCarMesh(rig);
  }
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM || undefined,
    args: ['--enable-unsafe-swiftshader','--use-angle=swiftshader','--disable-dev-shm-usage']
  });
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => errors.push(e.message));
    const origin = 'http://localhost/';
    const start = '\ninit();\n</script>';
    const game = fs.readFileSync(path.join(root,'index.html'),'utf8');
    if (!game.includes(start)) throw Error('Cannot locate game entry point');
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url === origin) return route.fulfill({
        body:game.replace(start,'\nCarLights.init();\n</script>'),contentType:'text/html'
      });
      if (url.endsWith('three.r128.min.js')) return route.fulfill({
        path:path.join(root,'vendor/three.r128.min.js'),contentType:'application/javascript'
      });
      return route.fulfill({body:'',contentType:'application/javascript'});
    });
    await page.goto(origin,{waitUntil:'domcontentloaded',timeout:180000});
    const fleet = await page.evaluate(() => CARS.map(({id,num}) => ({id,num})));
    for (const id of requested) {
      if (!fleet.some(c => c.id === id || String(c.num) === id)) throw Error('Unknown car ' + id);
    }
    for (const {id,num} of fleet) {
      if (requested.size && !requested.has(id) && !requested.has(String(num))) continue;
      const issues = [];
      for (const level of levels) for (const night of [false,true]) {
        const row = await page.evaluate(measure, {id,level,night});
        report.push(row);
        if (row.at(-1) !== 'ok') issues.push(row.join(','));
      }
      console.log(num,id,issues.length ? issues.join('\n') : 'ok');
      errors.push(...issues);
    }
    if (report.length < 2) errors.push('Empty vehicle roster');
    if (process.env.REPORT) fs.writeFileSync(process.env.REPORT,report.map(r=>r.join(',')).join('\n')+'\n');
    console.log(report.length-1,'configurations checked,',errors.length,'errors');
    if (errors.length) throw Error(errors.slice(0,5).join('\n'));
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
