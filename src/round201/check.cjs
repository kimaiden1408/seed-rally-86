// Usage from the repo root with Playwright and Chromium installed
// node src/round201/check.cjs
// Use the same local Three.js r128 file that the game loads.
const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const assert = require('node:assert/strict');

async function check() {
  const file = path.resolve(__dirname, '../../index.html');
  const pageBytes = fs.readFileSync(file);
  assert.deepEqual(zlib.gunzipSync(fs.readFileSync(file + '.gz')), pageBytes);
  assert.deepEqual(zlib.brotliDecompressSync(fs.readFileSync(file + '.br')), pageBytes);
  const html = pageBytes.toString();
  const three = fs.readFileSync(path.resolve(__dirname, '../../vendor/three.r128.min.js'));
  // Just the car factory and simulation, with the game's main loop stopped.
  const source = html.replace('\ninit();\n</script>', '\n</script>');
  assert.ok(source !== html);
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--enable-unsafe-swiftshader']
  });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    if (page.routeWebSocket) await page.routeWebSocket('**/*', () => {});
    await page.route('**/*', route => {
      const url = route.request().url();
      if (url.endsWith('/three.r128.min.js')) return route.fulfill({ body: three, contentType: 'application/javascript' });
      if (url === 'https://test.invalid/') return route.fulfill({ body: source, contentType: 'text/html' });
      return route.fulfill({ body: '' });
    });
    await page.goto('https://test.invalid/', {timeout: 90000});
    const audit = fs.readFileSync(path.join(__dirname, 'audit201.js'), 'utf8');
    const rows = [];
    await page.evaluate(() => CarLights.init());
    for (const quality of ['high', 'medium', 'low', 'vlow']) {
      for (const night of [false, true]) {
        const args = JSON.stringify([quality, night]);
        rows.push(...await page.evaluate('(' + audit + ')(' + args + ')'));
      }
    }
    assert.equal(rows.length, 40);
    const expected = fs.readFileSync(path.join(__dirname, 'audit201.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.deepEqual(rows.map(row => row.join(',')), expected);
    console.log('All 40 road configurations match audit201.csv across 32 headings.');
    const {measured: inspect, elevation} = await page.evaluate(exterior);
    console.table(elevation);
    assert.ok(elevation.every(point => point.errorPx < 9), 'Check C107 side profile against the drawing');
    console.log('Side elevation RMS', Math.sqrt(elevation.reduce((sum,p) => sum + p.errorPx**2, 0)/elevation.length).toFixed(2), 'px');
    assert.equal(inspect.length, 30);
    assert.ok(inspect.every(row => row.ok && Number.isFinite(row.measured)));
    console.table(inspect);
    const impact = fs.readFileSync(path.join(__dirname, 'impact201.js'), 'utf8');
    const cases = fs.readFileSync(path.join(__dirname, 'impact201.csv'), 'utf8').trim().split(/\r?\n/).slice(1);
    assert.equal(cases.length, 20);
    for (const line of cases) {
      const [light, scenario, ...expected] = line.split(',');
      const arg = JSON.stringify([light === 'night', scenario]);
      const got = await page.evaluate('(\n' + impact + '\n)(' + arg + ')');
      assert.equal(got[0], 'pass');
      assert.deepEqual(got, expected);
    }
    console.log('All 20 panel and impact cases passed.');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}


function exterior() {
  const S = G.spec = carById('galliot_v8');
  const check = (ok, label) => { if (!ok) throw Error(label); };
  Gfx.level = 'high';
  let measured, elevation;
  for (const night of [false, true]) {
    const m = buildCarMesh(S, false, night);
    try {
      CarLights.glowFor(m);
      const d = carFactory.debugInspectCar(S.id, { car: m, quiet: true });
      check(!d.issues.length, d.issues.join(', '));
      measured = d.landmarks;
      const expected = { head: 2, tail: 2, aux: 4, fog: 0 };
      for (const [name, count] of Object.entries(expected)) {
        const lamps = m.lamps.filter(l => l.kind === name);
        check(lamps.length === count, name);
        for (const {p: [x, y, z]} of lamps) {
          check(lamps.some(l => Math.hypot(l.p[0]+x, l.p[1]-y, l.p[2]-z) < 1e-6), 'unpaired ' + name);
        }
      }
      const segs = lampSegments(m.lamps);
      for (const mode of ['tail', 'stop', 'rev']) {
        check(segs.filter(s => s.g === LAMP_KIND[mode]).length === 2, mode);
      }
      const faces = m._faces.geometry.attributes.position;
      check(faces.array.every(Number.isFinite), 'lamp geometry');
      check(m.panels.every(p => p.hinge && p.latch), 'opening hardware');
      check(m.design.glRows.length === glU201.length, 'loft stations');
      check(m.design.glRows.every(r => r.pts.every(q => q.every(Number.isFinite))), 'shell points');
      check(m.bay.exhaust.tips.length === 2 && m.bay.exhaust.tips.every(p => p[0] > .4), 'paired left outlets');
      // The 925 px wide 450 SLC drawing crop uses the axle centres for
      // scale and the ground plane for height. Only compare shared panels.
      const at = (u, j) => m.design.glRows.find(row => row.u === u).pts.at(j);
      const pixelScale = (697 - 247) / 2815;
      elevation = [
        ['bonnet shut line', 131, 137, at(-729, -1)],
        ['front wing', 247, 126, at(0, 10)],
        ['cowl', 355, 112, at(690, -1)],
        ['windscreen head', 442, 55, at(900, -1)],
        ['A foot', 400, 124, at(937, 11)],
        ['A head', 456, 61, at(937, 12)],
        ['door foot', 554, 122, at(1916, 11)],
        ['door head', 554, 60, at(1916, 12)],
        ['louvre foot', 607, 120, at(2250, 11)],
        ['louvre head', 590, 62, at(2250, 12)],
        ['quarter tip', 656, 117, at(2540, 11)],
        ['roof crown', 542, 48, at(1845, -1)],
        ['rear screen head', 648, 55, at(2619, -1)],
        ['rear screen foot', 743, 117, at(3011, -1)],
        ['boot lip', 851, 127, at(3785, -1)]
      ].map(([feature, x, y, [, height, u]]) => {
        const dx = 247 + u * pixelScale - x, dy = 260 - height * pixelScale - y;
        return {feature, x, y, errorPx: +Math.hypot(dx,dy).toFixed(2)};
      });
    } finally {
      dropCarMesh(m);
    }
  }
  return {measured, elevation};
}
check().catch(error => { console.error(error); process.exitCode = 1; });
